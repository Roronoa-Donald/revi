#!/usr/bin/env node
'use strict';

/**
 * Linter « le cours dicte l'exercice » (W0.5, STEP2_PLAN/01_SOCLE_TECHNIQUE.md §4).
 *
 * Règle : pour un exercice du chapitre k d'un cours ayant un registre notions.json, tout élément
 * extrait de la consigne, du starter, de la solution et des indices doit avoir une notion de
 * chapitre <= k. Sinon : constat { course, exercise, chapter, source, kind, item, taughtAt }.
 *
 * Modes (D-LINT) : chapitre `migrated` => constat bloquant (exit 1) ; ailleurs rapport seul (exit 0),
 * sauf --strict (exit 1). Registre invalide, exception expirée/orpheline/sans raison => exit 1.
 *
 * Lecture seule : le linter n'écrit que le fichier passé à --out.
 *
 * Usage : node scripts/lint-course-dictates-exercise.js [--course <id>] [--fixture <dossier>]
 *                 [--report] [--json] [--strict] [--out <fichier>]
 */

const fs = require('node:fs');
const path = require('node:path');
const notions = require('./lib/notions-registry');
const bash = require('./lib/lint/bash');
const pseudo = require('./lib/lint/pseudo');
const python = require('./lib/lint/python');
const { checkV2ChapterQuality } = require('./lib/v2-quality-checks');

const ROOT = path.resolve(__dirname, '..');

// Langage d'exercice (catalogue) -> langage du registre.
// « shell-sim » (terminal simulé, Vague 1) : mêmes commandes et options que bash, contrôlées contre le même registre.
const LANG_OF = { shell: 'bash', 'shell-sim': 'bash', bash: 'bash', algo: 'pseudo', pseudo: 'pseudo', python: 'python', analyse: 'analyse' };
const SUPPORTED_LANGS = ['bash', 'pseudo', 'python', 'analyse'];
// Mots français génériques d'un seul mot qui apparaissent dans des phrases courantes de consignes `analyse`
// hors de leur acception technique ultérieure (ex. « chaque suppression compte », « une option du menu »).
const MIXED_PROSE_GENERIC = new Set(['compte', 'option', 'options', 'expression', 'expressions', 'chaine', 'chaîne']);
const FORBIDDEN_NAMES = { python: 'Python', pascal: 'Pascal', bash: 'Bash' };
const TEXT_SOURCES = [
  { source: 'brief', pick: (ex) => ex.brief },
  { source: 'goal', pick: (ex) => ex.goal },
  { source: 'hint', pick: (ex) => (Array.isArray(ex.hints) ? ex.hints.join('\n') : ex.hints) },
  { source: 'takeaway', pick: (ex) => ex.takeaway }
];
const CODE_SOURCES = [
  { source: 'starter', pick: (ex) => ex.starter },
  { source: 'solution', pick: (ex) => ex.solution }
];

function decodeHtml(s) {
  return String(s)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&#10;/g, '\n').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
}

/** Découpe un texte de consigne : spans (<code>, <pre>, backticks) et prose restante. */
const NEGATION_BEFORE = /(?:\bsans|\bni|\binterdit(?:e|s)?|\bpas\s+d[eu'’]|\bn['’]?utilis\w*\s+pas|\bne\s+pas\s+utiliser)\s+(?:l[ae']\s*|les\s+|d[eu]\s+|d['’]\s*)?(?:(?:fonctions?|commandes?|instructions?|boucles?|modules?|m[ée]thodes?)\s+)?$/i;

/** Un span cité pour être INTERDIT (« sans <code>sum()</code> ») n'est pas du contenu exigé de l'élève. */
function isNegated(source, offset) {
  return NEGATION_BEFORE.test(source.slice(Math.max(0, offset - 40), offset).replace(/<[^>]+>/g, ''));
}

function textParts(raw) {
  const spans = [];
  const source = String(raw ?? '');
  let rest = source.replace(/<(pre|code)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_m, _tag, inner, offset) => {
    if (!isNegated(source, offset)) spans.push(decodeHtml(inner));
    return ' ';
  });
  rest = rest.replace(/`([^`]+)`/g, (_m, inner, offset) => {
    if (!isNegated(rest, offset)) spans.push(inner);
    return ' ';
  });
  return { spans, prose: decodeHtml(rest) };
}

function registryFile(root, course) {
  return path.join(root, 'server', 'content', course, 'notions.json');
}

/** Cours ayant un registre (sous-dossiers de server/content portant un notions.json), triés. */
function registryCourses(root) {
  const dir = path.join(root, 'server', 'content');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'notions.json')))
    .map((d) => d.name)
    .sort();
}

function readRegistry(root, course) {
  const file = registryFile(root, course);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function isMigrated(reg, chapter) {
  return Boolean(reg && reg.migrated && chapter != null && reg.migrated[String(chapter)] === true);
}

function defaultExercises(root) {
  if (root !== ROOT) return [];
  return require('../server/exercises').listExercises();
}

/** Regroupe les exercices non contrôlés par langage (langage sans extracteur ou cours sans registre). */
function uncoveredOf(exercises) {
  const byLang = new Map();
  for (const ex of exercises) {
    const key = ex.language;
    if (!byLang.has(key)) byLang.set(key, { language: key, exercises: 0, courses: new Set() });
    const entry = byLang.get(key);
    entry.exercises += 1;
    entry.courses.add(ex.course);
  }
  return [...byLang.values()]
    .map((e) => ({ language: e.language, exercises: e.exercises, courses: [...e.courses].sort() }))
    .sort((a, b) => a.language.localeCompare(b.language));
}

/** Unités à analyser pour un exercice : code (starter, solution) et spans/prose de consigne. */
/** Commandes tapées dans une séance affichée « utilisateur@machine:chemin$ commande » (une par ligne). */
function typedCommandsOf(session) {
  return String(session || '').split('\n')
    .map((line) => /^[a-z_][a-z0-9_-]*@[a-z0-9.-]+:[^$#]*[$#] (.*)$/.exec(line))
    .filter(Boolean).map((m) => m[1]);
}

/**
 * Sources propres au terminal simulé : la séance de l'exemple visible, les commandes attendues par les tests « par état »
 * (state.expectCmds) et les commandes autorisées de la machine. Tout ce que l'élève peut voir ou devoir taper doit être enseigné.
 */
function terminalUnitsOf(ex) {
  const units = [];
  (ex.examples || []).forEach((example, i) => {
    const typed = typedCommandsOf(example && example.expected);
    if (typed.length) units.push({ exercise: ex.id, source: 'example', kind: 'code', text: typed.join('\n') });
  });
  (ex.tests || []).forEach((test) => {
    const cmds = test && test.state && Array.isArray(test.state.expectCmds) ? test.state.expectCmds : [];
    if (cmds.length) units.push({ exercise: ex.id, source: 'state', kind: 'code', text: cmds.join('\n') });
  });
  // Commandes autorisées : machine de l'exercice, de chaque test et de chaque exemple (toutes visibles ou exécutées).
  const machines = [ex.machine].concat((ex.tests || []).map((t) => t && t.machine), (ex.examples || []).map((e) => e && e.machine));
  const allow = [...new Set(machines.flatMap((m) => (m && Array.isArray(m.allow) ? m.allow : [])))];
  if (allow.length) units.push({ exercise: ex.id, source: 'machine', kind: 'code', text: allow.join('\n') });
  return units;
}

function unitsOf(ex, exLang, primaryLang) {
  const units = [];
  const mixedAnalyse = exLang === 'analyse' && primaryLang !== 'analyse';
  if (ex.language === 'shell-sim') units.push(...terminalUnitsOf(ex));
  for (const { source, pick } of CODE_SOURCES) {
    const raw = pick(ex);
    if (typeof raw === 'string' && raw.trim()) {
      units.push({ exercise: ex.id, source, kind: mixedAnalyse ? 'prose' : 'code', text: raw, lang: exLang });
    }
  }
  for (const { source, pick } of TEXT_SOURCES) {
    const raw = pick(ex);
    if (typeof raw !== 'string' || !raw.trim()) continue;
    const parts = textParts(raw);
    parts.spans.forEach((text) => units.push({ exercise: ex.id, source, kind: 'span', text, lang: exLang }));
    if ((exLang === 'bash' || exLang === 'analyse') && parts.prose.trim()) {
      units.push({ exercise: ex.id, source, kind: 'prose', text: parts.prose, lang: exLang });
    }
  }
  return units;
}

function escapeTermRe(term) {
  const esc = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]");
  const allCaps = term === term.toUpperCase() && /[A-ZÀ-ÖØ-Þ]/.test(term);
  // Autorise un point final de phrase (ex. « /etc/sudoers. », « visudo. ») tout en bloquant les extensions (.py, .conf).
  return new RegExp('(?<![\\p{L}\\p{N}/._-])' + esc + '(?![\\p{L}\\p{N}/_-]|\\.[A-Za-z0-9_])', allCaps ? 'gu' : 'giu');
}

function extractAnalyseConcepts(text, reg) {
  const src = String(text || '');
  const found = [];
  const seen = new Set();
  for (const n of (reg && reg.notions) || []) {
    for (const term of n.match || []) {
      const esc = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]");
      const re = new RegExp('(?<![\\p{L}\\p{N}])' + esc + '(?![\\p{L}\\p{N}])', 'iu');
      if (re.test(src) && !seen.has(term.toLowerCase())) {
        seen.add(term.toLowerCase());
        found.push({ kind: n.kind || 'concept', item: term });
      }
    }
  }
  return found;
}

/**
 * Extraction de concepts du registre pour un exercice `analyse` dans un cours mixte (bash/pseudo/python + analyse) :
 * - ignore les marqueurs synthétiques (`concept:*`, `feature:*`) et les mots français génériques d'un seul mot ;
 * - masque d'abord les termes les plus longs déjà enseignés au chapitre <= courant (ex. « compte root » au Ch.4 avant « compte » au Ch.5) ;
 * - protège les chemins (`/etc/hostname` ne déclenche pas `hostname`).
 */
function extractMixedAnalyseConcepts(text, reg, index, chapter) {
  const terms = [];
  for (const n of (reg && reg.notions) || []) {
    if (n.kind !== 'concept') continue;
    for (const term of n.match || []) {
      if (!term || term.includes(':')) continue;
      const low = term.toLowerCase();
      const allCaps = term === term.toUpperCase() && /[A-ZÀ-ÖØ-Þ]/.test(term);
      if (term.length < 2 || (term.length === 2 && !allCaps) || MIXED_PROSE_GENERIC.has(low)) continue;
      const entry = index.lookup(term);
      const effChapter = entry ? Math.min(entry.chapter, n.chapter) : n.chapter;
      terms.push({ term, kind: 'concept', chapter: effChapter });
    }
  }
  terms.sort((a, b) => b.term.length - a.term.length);
  let masked = String(text || '');
  const found = [];
  const seen = new Set();
  for (const t of terms) {
    const re = escapeTermRe(t.term);
    if (!re.test(masked)) continue;
    if (t.chapter <= chapter) {
      masked = masked.replace(re, ' ');
    } else if (!seen.has(t.term.toLowerCase())) {
      seen.add(t.term.toLowerCase());
      found.push({ kind: t.kind, item: t.term });
    }
  }
  return found;
}

function looksLikePseudoCode(span) {
  const s = String(span || '');
  return /←|\b(?:Algorithme|Constantes?|Variables?|Début|Fin(?:[-\s]?(?:Si|Pour|Tant-?[Qq]ue|Selon|Fonction|Procédure))?|Écrire|Lire|Alors|Sinon|Pour\b.*\b(?:De|←|<-|:=)\b|Tant-?[Qq]ue|Tant\s+que|Répéter|Jusqu['’]à|Selon|Fonction|Procédure|Retourner|Tableau|Échanger|SortirDeBoucle|Formater|Longueur|Abs|Afficher|Booléen|VRAI|FAUX|DIV|MOD)\b/.test(s);
}

/** Ligne autonome de pseudo-code (hors prose française comme « Pour chaque cas… » ou étiquette `[Cas 1]`). */
function isPseudoCodeLine(line) {
  const s = String(line || '').trim();
  if (!s || /^\[/.test(s)) return false;
  return /^(?:Algorithme\s+\w|Constantes?\b|Variables?\b|Début\b|Fin(?:[-\s]?(?:Si|Pour|Tant-?[Qq]ue|Selon|Fonction|Procédure))?\b|Si\b.*\bAlors\b|Sinon(?:\s+Si)?\b|Pour\s+[A-Za-z_]\w*\s+(?:[Dd]e|←|<-|:=)|Tant-?[Qq]ue\b|Tant\s+que\b|Répéter\b|Jusqu['’]à\b|Selon\b.*\bFaire\b|Fonction\s+\w|Procédure\s+\w|Retourner\b|Tableau\s+\w+\s*\[|Écrire(?:\s*\(|\s+["A-Za-z_])|Lire(?:\s*\(|\s+[A-Za-z_])|Échanger\b|SortirDeBoucle\b|[A-Za-z_]\w*(?:\[[^\]]+\])?\s*(?:←|<-|:=))/.test(s);
}

function extractPythonSpanTerms(span, reg) {
  const src = String(span || '');
  const found = [];
  const seen = new Set();
  for (const n of (reg && reg.notions) || []) {
    if (n.kind === 'concept') continue;
    for (const term of n.match || []) {
      if (!term || term.includes(':')) continue;
      const esc = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp('(?<![A-Za-z0-9_])' + esc + '(?![A-Za-z0-9_])');
      if (re.test(src) && !seen.has(term)) {
        seen.add(term);
        found.push({ kind: n.kind || 'command', item: term });
      }
    }
  }
  return found;
}

/** Éléments bruts d'une unité, selon le langage effectif de l'exercice et le langage principal du registre. */
function elementsOf(unit, primaryLang, index, pyResults, reg) {
  const lang = unit.lang || primaryLang;
  if (lang === 'bash') {
    if (unit.kind === 'code') return { elements: bash.extractBashCode(unit.text) };
    if (unit.kind === 'span') return { elements: bash.extractBashSpan(unit.text) };
    return { elements: bash.extractBashProse(unit.text) };
  }
  if (lang === 'pseudo') {
    return { elements: pseudo.extractPseudo(unit.text, { isPhrase: (p) => index.lookup(p) !== null }) };
  }
  if (lang === 'analyse') {
    if (primaryLang === 'analyse') {
      return { elements: extractAnalyseConcepts(unit.text, reg) };
    }
    const elements = [];
    const ch = unit.ex ? unit.ex.chapter : 0;
    if (unit.kind === 'span') {
      if (primaryLang === 'bash') elements.push(...bash.extractBashSpan(unit.text));
      else if (primaryLang === 'pseudo' && looksLikePseudoCode(unit.text)) {
        elements.push(...pseudo.extractPseudo(unit.text, { isPhrase: (p) => index.lookup(p) !== null }));
      } else if (primaryLang === 'python') {
        const pyRes = pyResults.get(unit.uid);
        if (pyRes && pyRes.ok && pyRes.elements.length) {
          elements.push(...pyRes.elements);
        }
        elements.push(...extractPythonSpanTerms(unit.text, reg));
      }
    } else if (primaryLang === 'bash') {
      elements.push(...bash.extractBashProse(unit.text));
    } else if (primaryLang === 'pseudo') {
      // Lignes de pseudo-code en texte brut (ex. starter/solution/énoncé sans <code>) : passer par extractPseudo.
      for (const line of String(unit.text || '').split('\n')) {
        if (isPseudoCodeLine(line)) {
          elements.push(...pseudo.extractPseudo(line, { isPhrase: (p) => index.lookup(p) !== null }));
        }
      }
    }
    elements.push(...extractMixedAnalyseConcepts(unit.text, reg, index, ch));
    return { elements };
  }
  const res = pyResults.get(unit.uid);
  if (!res) return { elements: [] };
  if (!res.ok) return { elements: [], parseError: res.error };
  return { elements: res.elements };
}

/** Candidats à vérifier pour un élément : une option « -la » se décompose en « -l » et « -a » si tous sont connus. */
function candidatesOf(el, index) {
  if (el.kind !== 'option') return [{ item: el.item, kind: el.kind, entry: index.lookup(el.item) }];
  const whole = index.lookup(el.item);
  if (whole || !/^-[A-Za-z]{2,}$/.test(el.flag)) return [{ item: el.item, kind: 'option', entry: whole }];
  const letters = [...el.flag.slice(1)].map((l) => {
    const item = el.cmd + ' -' + l;
    return { item, kind: 'option', entry: index.lookup(item) };
  });
  return letters.every((c) => c.entry) ? letters : [{ item: el.item, kind: 'option', entry: null }];
}

/**
 * Lint d'un cours (registre + exercices de ce cours).
 * @param {string} course
 * @param {{registry?: object, exercises?: Array, root?: string, now?: Date, python?: string}} [opts]
 * @returns {{course, lang, langs, findings, uncovered, errors, unparsed, exceptions, checked}}
 */
function lintCourse(course, opts = {}) {
  const root = opts.root || ROOT;
  const now = opts.now || new Date();
  const errors = [];
  const allExercises = opts.exercises || defaultExercises(root);
  const exercises = allExercises.filter((e) => e.course === course);
  const result = {
    course, lang: null, langs: [], findings: [], uncovered: [], errors, unparsed: [],
    exceptions: { applied: 0, unused: [] }, checked: 0
  };

  let reg = opts.registry;
  if (reg === undefined) {
    try {
      reg = readRegistry(root, course);
    } catch (err) {
      errors.push(course + ' : registre illisible (' + err.message + ')');
      reg = null;
    }
  }
  if (!reg) {
    if (!errors.length) errors.push(course + " : registre absent (server/content/" + course + '/notions.json)');
    result.uncovered = uncoveredOf(exercises);
    return result;
  }

  const exerciseIds = new Set(exercises.map((e) => e.id));
  for (const message of notions.validateRegistry(reg, { now, exerciseIds })) errors.push(course + ' : ' + message);
  if (!Array.isArray(reg.notions)) return result;

  const lang = reg.lang;
  result.lang = lang || null;
  if (!SUPPORTED_LANGS.includes(lang)) {
    errors.push(course + " : langage de registre « " + lang + ' » sans extracteur');
    result.uncovered = uncoveredOf(exercises);
    return result;
  }

  // Cours mixtes : un registre couvre son langage principal, les langages déclarés dans `reg.langs`
  // et systématiquement les exercices `analyse` du cours.
  const courseLangs = new Set([lang, 'analyse']);
  if (Array.isArray(reg.langs)) {
    for (const extra of reg.langs) {
      if (!SUPPORTED_LANGS.includes(extra)) {
        errors.push(course + " : langage déclaré « " + extra + ' » sans extracteur');
      } else {
        courseLangs.add(extra);
      }
    }
  }
  result.langs = [...courseLangs];

  const csIndex = notions.buildIndex(reg, { ci: false });
  const ciIndex = notions.buildIndex(reg, { ci: true });
  const indexForLang = (l) => (l === 'pseudo' || l === 'analyse' ? ciIndex : csIndex);
  const linted = exercises.filter((e) => courseLangs.has(LANG_OF[e.language]));
  result.uncovered = uncoveredOf(exercises.filter((e) => !courseLangs.has(LANG_OF[e.language])));
  result.checked = linted.length;

  // Unités : identifiant unique (utile au lot Python).
  const units = [];
  for (const ex of linted) {
    const exLang = LANG_OF[ex.language];
    unitsOf(ex, exLang, lang).forEach((u, i) => units.push({ ...u, uid: ex.id + '#' + i, ex }));
  }

  let pyResults = new Map();
  const pyUnits = units.filter((u) => u.lang === 'python' || (u.lang === 'analyse' && lang === 'python' && u.kind === 'span'));
  if (pyUnits.length) {
    const batch = pyUnits.map((u) => ({ id: u.uid, code: u.text }));
    const run = python.extractPython(batch, { python: opts.python });
    pyResults = run.results;
    if (run.fatal) errors.push(course + ' : ' + run.fatal);
  }

  // Ateliers historiques (registre `legacy`) : scripts Bash conservés tels quels pour la progression des élèves (identifiants figés), hors
  // programme du chapitre reconstruit. Leurs constats restent RAPPORTÉS (marqués `legacy`) mais ne bloquent pas. Garde-fous : la liste est
  // explicite, motivée, ne désigne que des exercices existants du cours écrits en `shell` (jamais un exercice V2 : terminal simulé ou grille).
  const legacy = new Set();
  if (reg.legacy !== undefined) {
    const list = reg.legacy && Array.isArray(reg.legacy.exercises) ? reg.legacy.exercises : null;
    if (!list || typeof reg.legacy.reason !== 'string' || !reg.legacy.reason.trim()) {
      errors.push(course + ' : « legacy » doit porter une raison et une liste d\'exercices');
    } else {
      for (const id of list) {
        const target = exercises.find((e) => e.id === id);
        if (!target) errors.push(course + ' : atelier historique inconnu « ' + id + ' »');
        else if (target.language !== 'shell') errors.push(course + ' : « ' + id + ' » n\'est pas un atelier Bash (langage ' + target.language + ') : exemption refusée');
        else if (Number.isInteger(target.position) || target.contract) errors.push(course + ' : « ' + id + ' » est un exercice V2 (position ou contrat) : exemption refusée');
        else legacy.add(id);
      }
    }
  }
  const exceptions = Array.isArray(reg.exceptions) ? reg.exceptions : [];
  const usedExceptions = new Set();
  const seen = new Set();
  const forbiddenLangs = (reg.forbidden && Array.isArray(reg.forbidden.languages)) ? reg.forbidden.languages : [];

  for (const unit of units) {
    const ex = unit.ex;
    const migrated = isMigrated(reg, ex.chapter) && !legacy.has(ex.id);
    const unitIndex = indexForLang(unit.lang);
    const { elements, parseError } = elementsOf(unit, lang, unitIndex, pyResults, reg);
    if (parseError) {
      const message = ex.id + ' (' + unit.source + ') : ' + parseError;
      if (migrated && unit.kind === 'code') errors.push(course + ' : non analysable, ' + message);
      else result.unparsed.push({ exercise: ex.id, source: unit.source, message: parseError });
    }
    for (const el of elements) {
      const elIndex = el.kind === 'concept'
        ? ciIndex
        : (unit.lang === 'analyse' ? indexForLang(lang) : unitIndex);
      for (const cand of candidatesOf(el, elIndex)) {
        if (cand.entry && cand.entry.chapter <= ex.chapter) continue;
        const exc = exceptions.find((e) => e && e.exercise === ex.id && e.item === cand.item);
        if (exc) {
          usedExceptions.add(exc);
          continue;
        }
        const dedupKey = ex.id + '|' + unit.source + '|' + cand.item;
        if (seen.has(dedupKey)) continue;
        seen.add(dedupKey);
        result.findings.push({
          course,
          exercise: ex.id,
          chapter: ex.chapter,
          source: unit.source,
          kind: cand.kind,
          item: cand.item,
          // Chapitre sentinelle déclaré (review.sentinelChapter) = notion absente des leçons réelles : « jamais enseigné ».
          taughtAt: cand.entry && cand.entry.chapter !== (reg.review && reg.review.sentinelChapter) ? cand.entry.chapter : null,
          blocking: migrated,
          ...(legacy.has(ex.id) ? { legacy: true } : {})
        });
      }
    }
  }

  // Exercices dans une langue interdite (registre « forbidden »).
  for (const ex of linted) {
    if (!forbiddenLangs.includes(ex.language)) continue;
    result.findings.push({
      course, exercise: ex.id, chapter: ex.chapter, source: 'language', kind: 'langage-interdit',
      item: ex.language, taughtAt: null, blocking: isMigrated(reg, ex.chapter)
    });
  }

  if (forbiddenLangs.length) result.findings.push(...forbiddenPageFindings(root, course, reg, forbiddenLangs));

  for (const exc of exceptions) {
    if (exc && !usedExceptions.has(exc)) result.exceptions.unused.push({ exercise: exc.exercise, item: exc.item });
  }
  result.exceptions.applied = usedExceptions.size;
  return result;
}

function htmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    if (d.name.startsWith('.') || d.name === 'node_modules') continue;
    const full = path.join(dir, d.name);
    if (d.isDirectory()) out.push(...htmlFiles(full));
    else if (d.isFile() && /\.html$/i.test(d.name)) out.push(full);
  }
  return out.sort();
}

/** Pages du cours qui mentionnent ou embarquent un langage interdit (hors <script>). */
function forbiddenPageFindings(root, course, reg, forbiddenLangs) {
  const out = [];
  const seen = new Set();
  const courseDir = path.join(root, course);
  for (const file of htmlFiles(courseDir)) {
    const rel = path.relative(root, file).split(path.sep).join('/');
    const chapterMatch = path.basename(file).match(/^chapitre(\d+)\.html$/i);
    const chapter = chapterMatch ? Number(chapterMatch[1]) : null;
    const text = fs.readFileSync(file, 'utf8').replace(/<script\b[\s\S]*?<\/script>/gi, (m) => m.replace(/[^\n]/g, ' '));
    const lines = text.split('\n');
    lines.forEach((line, i) => {
      for (const lang of forbiddenLangs) {
        const name = FORBIDDEN_NAMES[lang] || lang;
        const patterns = [
          { re: new RegExp('data-language\\s*=\\s*["\']' + lang + '["\']', 'gi'), item: 'data-language="' + lang + '"' },
          { re: new RegExp('\\b' + name + '\\b', 'g'), item: 'mention ' + name }
        ];
        for (const { re, item } of patterns) {
          for (const _m of line.matchAll(re)) {
            const key = rel + '|' + (i + 1) + '|' + item;
            if (seen.has(key)) continue;
            seen.add(key);
            out.push({
              course, exercise: null, chapter, source: 'page', kind: 'langage-interdit', item,
              file: rel, line: i + 1, language: lang, taughtAt: null, blocking: isMigrated(reg, chapter)
            });
          }
        }
      }
    });
  }
  return out;
}

function courseLangsOf(reg) {
  if (!reg || !SUPPORTED_LANGS.includes(reg.lang)) return null;
  const set = new Set([reg.lang, 'analyse']);
  if (Array.isArray(reg.langs)) {
    for (const extra of reg.langs) {
      if (SUPPORTED_LANGS.includes(extra)) set.add(extra);
    }
  }
  return set;
}

/**
 * Lint de tous les cours ayant un registre (ou des cours donnés).
 * La couverture (uncovered) est calculée sur tout le catalogue.
 */
function lintAll(opts = {}) {
  const root = opts.root || ROOT;
  const exercises = opts.exercises || defaultExercises(root);
  const registered = registryCourses(root);
  const courses = opts.courses || registered;
  const per = courses.map((course) => lintCourse(course, { ...opts, root, exercises }));

  const regLangs = new Map(registered.map((c) => {
    let langs = null;
    try { langs = courseLangsOf(readRegistry(root, c)); } catch (_err) { langs = null; }
    return [c, langs];
  }));
  const notLinted = exercises.filter((e) => {
    const langs = regLangs.get(e.course);
    return !(langs && langs.has(LANG_OF[e.language]));
  });
  const catalogueCourses = [...new Set(exercises.map((e) => e.course))];
  return {
    courses: per,
    findings: per.flatMap((r) => r.findings),
    errors: per.flatMap((r) => r.errors),
    unparsed: per.flatMap((r) => r.unparsed.map((u) => ({ course: r.course, ...u }))),
    uncovered: uncoveredOf(notLinted),
    unregistered: catalogueCourses.filter((c) => !regLangs.has(c)).sort(),
    checked: per.reduce((n, r) => n + r.checked, 0)
  };
}

/** Code de sortie : 1 si erreur, constat bloquant (chapitre migré), ou --strict avec constat ; sinon 0. */
function exitCodeOf(result, { strict = false } = {}) {
  if (result.errors.length) return 1;
  if (result.findings.some((f) => f.blocking)) return 1;
  if (strict && result.findings.length) return 1;
  return 0;
}

function formatReport(result, strict) {
  const lines = ['Linter « le cours dicte l\'exercice » (W0.5)', ''];
  for (const r of result.courses) {
    const blocking = r.findings.filter((f) => f.blocking).length;
    lines.push('== ' + r.course + ' (' + (r.lang || '?') + ') : ' + r.checked + ' exercice(s) contrôlé(s), ' +
      r.findings.length + ' constat(s) dont ' + blocking + ' bloquant(s), ' + r.errors.length + ' erreur(s)');
    for (const f of r.findings) {
      const where = f.exercise ? f.exercise + ' ' + f.source : f.file + ':' + f.line;
      const taught = f.taughtAt ? 'enseigné au Ch.' + f.taughtAt : 'jamais enseigné';
      lines.push('  ' + (f.blocking ? '[BLOQUANT] ' : '') + (f.legacy ? '[ATELIER HISTORIQUE] ' : '') + '[ch.' + (f.chapter ?? '-') + '] ' + where + ' : ' +
        f.kind + ' ' + f.item + (f.kind === 'langage-interdit' ? '' : ' (' + taught + ')'));
    }
    for (const e of r.errors) lines.push('  ERREUR : ' + e);
    if (r.exceptions.unused.length) lines.push('  exceptions non utilisées : ' + r.exceptions.unused.length);
  }
  lines.push('', '== Non couverts (exercices non contrôlés, par langage) :');
  for (const u of result.uncovered) lines.push('  ' + u.language + ' : ' + u.exercises + ' exercice(s) (' + u.courses.join(', ') + ')');
  if (result.unregistered.length) lines.push('== Cours sans registre : ' + result.unregistered.join(', '));
  if (result.v2Quality && result.v2Quality.length) {
    lines.push('', '== Contrôles qualité V2 (exemple distinct, amorces QCM, fuites HIGH) :');
    for (const q of result.v2Quality) {
      lines.push('  ' + q.course + ' : ' + q.chapters.length + ' chapitre(s), ' + q.errors.length + ' écart(s)');
      for (const e of q.errors) lines.push('    [BLOQUANT] ' + e);
    }
  }
  if (result.errors.length) lines.push('', 'Erreurs globales : ' + result.errors.length);
  lines.push('', 'Constats : ' + result.findings.length + ' ; exercices contrôlés : ' + result.checked +
    ' ; code de sortie : ' + exitCodeOf(result, { strict }));
  return lines.join('\n') + '\n';
}

/**
 * Contrôles qualité V2 additionnels (section 4) pour un cours donné :
 *   1. Exemples résolus distincts des exercices (noms propres & nombres)
 *   2. Amorces de QCM distinctes
 *   3. 0 fuite HIGH (`check-test-leaks.js`)
 */
function lintV2Quality(course, opts = {}) {
  const root = opts.root || ROOT;
  const dir = path.join(root, 'server', 'content', course);
  const reg = opts.registry || readRegistry(root, course);
  const allExercises = opts.exercises || defaultExercises(root);
  const courseExercises = allExercises.filter((e) => e.course === course);
  const chapters = [];
  const errors = [];

  if (!fs.existsSync(dir)) return { course, chapters, errors, ok: true };
  const files = fs.readdirSync(dir)
    .filter((f) => /^chapitre(\d+)\.js$/.test(f))
    .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));

  for (const f of files) {
    const num = Number(f.match(/\d+/)[0]);
    if (opts.chapter != null && Number(opts.chapter) !== num) continue;
    if (reg && reg.migrated && !isMigrated(reg, num)) continue;
    const chPath = path.join(dir, f);
    delete require.cache[require.resolve(chPath)];
    const ch = require(chPath);
    if (!ch || ch.template !== 2) continue;
    const exPath = path.join(dir, `chapitre${num}-exercices.js`);
    let exs = courseExercises.filter((e) => Number(e.chapter) === num);
    if (!exs.length && fs.existsSync(exPath)) {
      delete require.cache[require.resolve(exPath)];
      exs = require(exPath);
    }
    const q = checkV2ChapterQuality(ch, exs, opts);
    chapters.push({ chapter: num, ...q });
    for (const err of q.errors) errors.push(`Ch.${num} ${err}`);
  }

  return { course, chapters, errors, ok: errors.length === 0 };
}

function parseArgs(argv) {
  const args = { course: null, fixture: null, json: false, report: false, strict: false, v2Checks: false, chapter: null, out: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--course') args.course = argv[++i];
    else if (a === '--fixture') args.fixture = argv[++i];
    else if (a === '--chapter') args.chapter = Number(argv[++i]);
    else if (a === '--out') args.out = argv[++i];
    else if (a === '--json') args.json = true;
    else if (a === '--report') args.report = true;
    else if (a === '--strict') args.strict = true;
    else if (a === '--v2-checks') args.v2Checks = true;
    else throw new Error('option inconnue : ' + a);
  }
  return args;
}

function main(argv) {
  let args;
  try {
    args = parseArgs(argv);
  } catch (err) {
    process.stderr.write(err.message + '\n');
    return 2;
  }
  const root = args.fixture ? path.resolve(args.fixture) : ROOT;
  let exercises;
  if (args.fixture) {
    const file = path.join(root, 'exercises.json');
    exercises = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
  }
  const result = lintAll({ root, exercises, courses: args.course ? [args.course] : undefined });
  if (args.v2Checks) {
    const targetCourses = args.course ? [args.course] : result.courses.map((c) => c.course);
    result.v2Quality = targetCourses.map((c) => lintV2Quality(c, { root, exercises, chapter: args.chapter }));
    for (const q of result.v2Quality) {
      for (const e of q.errors) result.errors.push(`[v2-quality:${q.course}] ${e}`);
    }
  }
  if (args.out) {
    const target = path.resolve(args.out);
    const previousReport = (() => {
      try { return Array.isArray(JSON.parse(fs.readFileSync(target, 'utf8')).findings); } catch (_e) { return false; }
    })();
    if (path.extname(target) !== '.json' || (fs.existsSync(target) && !previousReport)) {
      process.stderr.write('--out : fichier .json inexistant (ou ancien rapport du linter) exigé ; refus d\'écraser ' + target + '\n');
      return 2;
    }
    fs.writeFileSync(target, JSON.stringify(result, null, 2) + '\n');
  }
  process.stdout.write(args.json ? JSON.stringify(result, null, 2) + '\n' : formatReport(result, args.strict));
  return exitCodeOf(result, { strict: args.strict });
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { lintCourse, lintAll, lintV2Quality, exitCodeOf, registryCourses, formatReport, LANG_OF, main };
