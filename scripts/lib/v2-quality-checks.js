'use strict';

/**
 * Contrôles qualité V2 automatisés (section 4 — défauts récurrents attrapés avant le relecteur) :
 *   1. Exemple résolu distinct des exercices : échec si un exemple résolu (`block.worked`) partage
 *      un nom propre ou un nombre avec un exercice du même chapitre.
 *   2. Amorces de QCM distinctes : échec si deux options d'une même question commencent par les
 *      mêmes mots.
 *   3. Fuites anti-triche : `check-test-leaks.js` doit rester à 0 HIGH.
 *   4. Exercices analyse : réponses fermées (select/assoc/order) ou champ numérique (`number`), et
 *      pour les saisies texte restantes : pas d'attendu multi-axes, ≤ 3 mots, variantes `||` déclarées
 *      (sauf `mode: 'exact'`).
 */

const { checkExercise } = require('../check-test-leaks');
const LabWidgets = require('../../assets/js/lab-widgets');

// Mots capitalisés qui ne sont pas des noms propres d'entités d'un cas pratique (mots grammaticaux,
// institutions génériques, technologies ou noms de la discipline enseignée).
const DEFAULT_IGNORE_PROPER = new Set([
  // Articles / mots-outils / débuts de segments fréquents
  'Le', 'La', 'Les', 'Un', 'Une', 'Des', 'Du', 'De', 'Ce', 'Cet', 'Cette', 'Ces',
  'Pour', 'Dans', 'Sur', 'Avec', 'Sans', 'Par', 'Mais', 'Donc', 'Or', 'Ni', 'Car',
  'Oui', 'Non', 'Il', 'Elle', 'On', 'Nous', 'Vous', 'Ils', 'Elles', 'Qui', 'Que',
  'Quel', 'Quelle', 'Quels', 'Quelles', 'En', 'Au', 'Aux', 'Si', 'Son', 'Sa', 'Ses',
  'Tout', 'Toute', 'Tous', 'Toutes', 'Chaque', 'Aucun', 'Aucune', 'Selon', 'Avant',
  'Après', 'Entre', 'Sous', 'Chez', 'Vers', 'Plus', 'Moins', 'Très', 'Bien', 'Faux', 'Vrai',
  // Libellés structurels
  'Étape', 'Question', 'Cas', 'Exemple', 'Dossier', 'Litige', 'Article', 'Chapitre',
  'Bloc', 'Partie', 'Section', 'Niveau', 'Option', 'Commande', 'Sortie', 'Entrée', 'Résultat',
  // Mois et jours
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre',
  'Octobre', 'Novembre', 'Décembre', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi',
  'Samedi', 'Dimanche',
  // Termes génériques de discipline / institutions / technologies
  'Togo', 'Togolais', 'Togolaise', 'République', 'Constitution', 'Parlement', 'Assemblée',
  'Sénat', 'Président', 'État', 'Cour', 'Tribunal', 'Tribunaux', 'Suprême', 'Appel',
  'Conseil', 'Supérieur', 'Magistrature', 'Code', 'Journal', 'Officiel', 'Première',
  'Instance', 'Travail', 'Police', 'Ministère', 'Public', 'Droit', 'Loi', 'Décret',
  'Arrêté', 'FCFA', 'OHADA', 'CIMA', 'HAAC', 'CSM', 'TPI',
  'Linux', 'Unix', 'Debian', 'Ubuntu', 'Red', 'Hat', 'Python', 'Bash', 'Shell', 'Systemd',
  'Journald', 'Docker', 'Windows', 'Java', 'React', 'SQL', 'PostgreSQL', 'Kernel', 'Space',
  'User', 'Ring', 'Virtual', 'File', 'System', 'Physical', 'Volume', 'Group', 'Logical',
  'Extents', 'Copy', 'Write', 'Read', 'Execute', 'Private', 'Cgroups', 'Namespaces',
  'Policy', 'Routing', 'Bridge', 'Killer', 'Audit', 'Pluggable', 'Authentication', 'Modules',
  'Algorithme', 'Début', 'Fin', 'Variables', 'Constantes', 'Lire', 'Écrire', 'Afficher',
  'Sinon', 'FinSi', 'Pour', 'FinPour', 'TantQue', 'FinTantQue', 'Répéter', 'Jusqu',
  'Fonction', 'Procédure', 'Retourner', 'Tableau', 'Entier', 'Réel', 'Chaîne', 'Booléen',
  'Montesquieu', 'Carbonnier', 'Cornu', 'Torvalds', 'Stallman', 'Thompson', 'Ritchie',
  // Termes techniques Windows Server / Active Directory / Hyper-V
  'Client', 'Server', 'Manager', 'Core', 'Desktop', 'Experience', 'Standard', 'Datacenter',
  'Essentials', 'Storage', 'Spaces', 'Direct', 'Active', 'Directory', 'Domain', 'Controller',
  'Controllers', 'Print', 'Spooler', 'Update', 'PowerShell', 'Telnet', 'Defender', 'BitLocker',
  'Framework', 'Service', 'Services', 'Local', 'Site', 'Global', 'Universal', 'Catalog',
  'Security', 'Distribution', 'Control', 'Full', 'Modify', 'Write', 'List', 'Delegate', 'Wizard',
  'Account', 'Accounts', 'Attribute', 'Editor', 'Environment', 'Policy', 'Override', 'Block',
  'Inheritance', 'Enforced', 'Computer', 'Configuration', 'Roaming', 'Profile', 'Folder',
  'Redirection', 'Logon', 'Event', 'Viewer', 'Log', 'Hyper', 'Switch', 'External', 'Internal',
  'Private', 'Internet', 'Dynamic', 'Memory', 'Fixed', 'Differencing', 'Checkpoint', 'Checkpoints',
  'Snapshot', 'Snapshots', 'Export', 'Import', 'Register', 'Live', 'Migration', 'Nothing',
  'Backup', 'Failover', 'Clustering', 'Hardware', 'Data', 'Execution', 'Prevention',
  'Second', 'Level', 'Address', 'Translation', 'Firmware', 'Requirements', 'Yes', 'Enabled',
  'Host', 'Network', 'Ethernet', 'Remote'
]);

function stripHtml(raw, { dropCode = false } = {}) {
  let s = String(raw || '');
  if (dropCode) {
    s = s.replace(/<(code|pre)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');
    s = s.replace(/`[^`]*`/g, ' ');
  }
  return s
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
}

/**
 * Extrait les noms propres candidats d'un texte en prose :
 *  - mots capitalisés précédés d'un titre (M., Mme, Mlle, Me, Dr, Maître, SARL, SA, SAS) ;
 *  - mots capitalisés au milieu d'une phrase (précédés d'une lettre minuscule + espace/virgule,
 *    éventuellement avec « d' » ou « l' »), hors liste d'exclusion.
 */
function extractProperNouns(raw, opts = {}) {
  const ignore = new Set(DEFAULT_IGNORE_PROPER);
  for (const w of opts.ignoreProperNouns || []) ignore.add(w);
  const txt = stripHtml(raw, { dropCode: true });
  const found = new Set();

  // Après un titre ou une forme sociale (même en début de phrase)
  const titleRe = /(?<![\p{L}\p{N}_])(?:M\.|Mme|Mlle|Me|Dr|Maître|SARL|SA|SAS)\s+([\p{Lu}][\p{Ll}\p{Lu}-]{2,})(?![\p{L}\p{N}_])/gu;
  for (const m of txt.matchAll(titleRe)) {
    if (!ignore.has(m[1])) found.add(m[1]);
  }

  // En milieu de phrase (précédé d'une minuscule + espace ou virgule + espace, évent. d'/l')
  const midRe = /(?<=[\p{Ll}][,\s]+(?:d[’']|l[’'])?)([\p{Lu}][\p{Ll}]{2,}(?:-[\p{Lu}][\p{Ll}]{2,})?)(?![\p{L}\p{N}_])/gu;
  for (const m of txt.matchAll(midRe)) {
    if (!ignore.has(m[1])) found.add(m[1]);
  }

  return found;
}

/**
 * Extrait les nombres significatifs d'un texte (dates JJ/MM/AAAA, grands nombres français avec
 * séparateur de milliers, entiers/décimaux >= 10), en neutralisant les numéros purement structurels
 * (Étape 1, Question 2, Cas 3, Q1, L2, Ch. 4, article 2, 1er/2e).
 */
function extractNumbers(raw, opts = {}) {
  const ignore = new Set((opts.ignoreNumbers || []).map(String));
  let txt = stripHtml(raw, { dropCode: false });
  txt = txt.replace(/(?<![\p{L}\p{N}_])(?:Étape|Cas|Question|Chapitre|Ch\.|Bloc|article|art\.?|al\.?|n°|N°)\s*[\d-]+/giu, ' ');
  txt = txt.replace(/(?<![\p{L}\p{N}_])[QLV]\d+(?![\p{L}\p{N}_])/g, ' ');
  txt = txt.replace(/(?<![\p{L}\p{N}_])\d+(?:er|ère|e|ème)(?![\p{L}\p{N}_])/giu, ' ');

  const found = new Set();
  // Dates complètes JJ/MM/AAAA
  for (const m of txt.matchAll(/(?<![\d/])\d{1,2}\/\d{1,2}\/\d{2,4}(?![\d/])/g)) {
    if (!ignore.has(m[0])) found.add(m[0]);
  }
  txt = txt.replace(/(?<![\d/])\d{1,2}\/\d{1,2}\/\d{2,4}(?![\d/])/g, ' ');

  // Nombres avec séparateurs de milliers (ex. 150 000 -> 150000)
  for (const m of txt.matchAll(/(?<!\d)\d{1,3}(?:[\s\u00a0\u202f]\d{3})+(?!\d)/g)) {
    const norm = m[0].replace(/[\s\u00a0\u202f]/g, '');
    if (!ignore.has(norm)) found.add(norm);
  }
  txt = txt.replace(/(?<!\d)\d{1,3}(?:[\s\u00a0\u202f]\d{3})+(?!\d)/g, ' ');

  // Autres nombres >= 10 (entiers ou décimaux, y compris les années 2024, ports 8080, PID 4120, etc.)
  for (const m of txt.matchAll(/(?<![\p{L}\d_.])\d+(?:[.,]\d+)?(?![\p{L}\d_.])/gu)) {
    const norm = m[0].replace(',', '.');
    const val = Number(norm);
    if (Number.isFinite(val) && val >= 10 && !ignore.has(norm)) {
      found.add(norm);
    }
  }
  return found;
}

/**
 * Contrôle 1 : vérifie qu'aucun exemple résolu du chapitre ne partage de nom propre ni de nombre
 * avec un exercice du même chapitre.
 */
function checkWorkedDistinctFromExercises(chapter, exercises, opts = {}) {
  const violations = [];
  const blocks = (chapter && Array.isArray(chapter.blocks)) ? chapter.blocks : [];
  const exList = Array.isArray(exercises) ? exercises : [];

  for (let bi = 0; bi < blocks.length; bi++) {
    const b = blocks[bi];
    if (!b || !b.worked) continue;
    const workedTitle = b.worked.title || `Bloc ${bi + 1}`;
    const workedText = [
      b.worked.title || '',
      ...((b.worked.steps || []).flatMap((s) => [
        String(s.label || '').replace(/^Étape\s+\d+\s*[—–:-]?\s*/i, ''),
        s.before || '',
        s.after || ''
      ]))
    ].join('\n');

    const wProps = extractProperNouns(workedText, opts);
    const wNums = extractNumbers(workedText, opts);

    for (const ex of exList) {
      const c = ex.contract || {};
      const exText = [
        ex.title || '',
        c.context || '',
        c.given || '',
        c.expected || '',
        c.example || '',
        c.success || '',
        (!c.context && !c.given) ? (ex.brief || '') : ''
      ].join('\n');

      const eProps = extractProperNouns(exText, opts);
      const eNums = extractNumbers(exText, opts);

      for (const prop of wProps) {
        if (eProps.has(prop)) {
          violations.push({
            kind: 'proper-noun',
            token: prop,
            workedBlock: workedTitle,
            exerciseId: ex.id || '?'
          });
        }
      }
      for (const num of wNums) {
        if (eNums.has(num)) {
          violations.push({
            kind: 'number',
            token: num,
            workedBlock: workedTitle,
            exerciseId: ex.id || '?'
          });
        }
      }
    }
  }

  return { ok: violations.length === 0, violations };
}

/**
 * Normalise le début d'une option QCM en liste de mots minuscules sans balises HTML ni ponctuation initiale.
 */
function optionLeadingWords(opt) {
  const clean = stripHtml(opt, { dropCode: false })
    .replace(/^[«"'`(\[\s]+/, '')
    .trim();
  return clean
    .toLowerCase()
    .split(/[\s,;:()«»"'`’/]+/)
    .filter(Boolean);
}

/**
 * Contrôle 2 : échec si deux options d'une même question QCM commencent par les mêmes mots
 * (les 2 premiers mots identiques, ou le mot unique identique pour une option d'un seul mot).
 */
function checkQcmOptionOpenings(questions) {
  const violations = [];
  const qs = Array.isArray(questions) ? questions : ((questions && questions.questions) || []);

  for (const q of qs) {
    const id = (q && q.id) || '?';
    const opts = Array.isArray(q && q.options) ? q.options : ((q && q.opts) || []);
    const seen = new Map();
    for (let i = 0; i < opts.length; i++) {
      const words = optionLeadingWords(opts[i]);
      if (!words.length) continue;
      const prefix = words.length >= 2 ? (words[0] + ' ' + words[1]) : words[0];
      if (seen.has(prefix)) {
        violations.push({
          questionId: id,
          prefix,
          optionA: seen.get(prefix),
          optionB: i
        });
      } else {
        seen.set(prefix, i);
      }
    }
  }

  return { ok: violations.length === 0, violations };
}

/**
 * Contrôle 3 : exécute le détecteur `check-test-leaks.js` sur les exercices du chapitre et exige 0 HIGH.
 */
function checkNoHighLeaks(exercises) {
  const high = [];
  const warn = [];
  for (const ex of exercises || []) {
    const findings = checkExercise(ex);
    for (const f of findings) {
      if (f.severity === 'HIGH') high.push(f);
      else warn.push(f);
    }
  }
  return { ok: high.length === 0, high, warn };
}

const CLOSED_ANALYSE_WIDGETS = new Set(['select', 'assoc', 'order']);
const NUMERIC_EXPECTED_RE = /^[+-]?\d+(?:[.,]\d+)?$/;
const EXACT_NUMERIC_EXPECTED_RE = /^[+-]?\d+(?:\.\d+)?$/;

/**
 * Extrait les cas `[Cas N ...]` d'un starter d'exercice `analyse` avec leur directive `# @widget:<type>`.
 */
function parseAnalyseCasesFromStarter(starter) {
  const cases = [];
  const lines = String(starter || '').split(/\r?\n/);
  let current = null;
  for (const line of lines) {
    const casMatch = line.match(/^\[(?:Cas|Question)\s+(\d+)(?:[^\r\n]*)\]\s*$/i);
    if (casMatch) {
      current = { index: Number(casMatch[1]), widget: null, widgetLine: null };
      cases.push(current);
      continue;
    }
    if (current && !current.widget) {
      const wMatch = line.match(/^#\s*@widget:([a-zA-Z0-9_-]+)/);
      if (wMatch) {
        current.widget = wMatch[1].toLowerCase();
        current.widgetLine = line.trim();
      }
    }
  }
  return cases;
}

function validateClosedWidgetExpected(directive, expectedRaw) {
  const exp = String(expectedRaw == null ? '' : expectedRaw).trim();
  if (!exp) return 'attendu vide pour widget @widget:' + directive.type;
  const spec = directive.spec || {};
  if (directive.type === 'order') {
    const n = Array.isArray(spec.items) ? spec.items.length : 0;
    const parts = exp.split(/\s+/);
    const valid = parts.length === n && new Set(parts).size === n &&
      parts.every((p) => /^[1-9]\d*$/.test(p) && Number(p) <= n);
    if (!valid) {
      return `attendu « ${exp} » incompatible avec @widget:order (attendu : permutation 1..${n} séparée par espaces)`;
    }
    return null;
  }
  if (directive.type === 'assoc') {
    const nl = Array.isArray(spec.left) ? spec.left.length : 0;
    const nr = Array.isArray(spec.right) ? spec.right.length : 0;
    const allowNone = spec.allowNone !== false;
    const parts = exp.split(/\s+/);
    const valid = parts.length === nl && parts.every((p, i) => {
      const m = /^(\d+)=(\d+|-)$/.exec(p);
      if (!m || Number(m[1]) !== i + 1) return false;
      if (m[2] === '-') return allowNone;
      return /^[1-9]\d*$/.test(m[2]) && Number(m[2]) <= nr;
    });
    if (!valid) {
      return `attendu « ${exp} » incompatible avec @widget:assoc (attendu : 1=k ... ${nl}=k)`;
    }
    return null;
  }
  if (directive.type === 'select') {
    const opts = Array.isArray(spec.options) ? spec.options : [];
    const valid = spec.value === 'index'
      ? (/^[1-9]\d*$/.test(exp) && Number(exp) <= opts.length)
      : opts.includes(exp);
    if (!valid) {
      return `attendu « ${exp} » incompatible avec @widget:select (${spec.value === 'index' ? `indice 1..${opts.length}` : 'texte exact d’une option'})`;
    }
    return null;
  }
  return null;
}

/**
 * Contrôle 4 : pour tout exercice `language === 'analyse'`, chaque cas doit utiliser un widget
 * fermé (`select`, `assoc`, `order`) conforme à `LabWidgets`, un champ numérique (`number`) avec attendu
 * purement numérique, ou une saisie texte courte (<= 3 mots, sans attendu multi-axes, avec variantes `||`
 * déclarées sauf `mode: 'exact'`).
 */
function checkAnalyseCases(exercises) {
  const violations = [];
  for (const ex of exercises || []) {
    if (!ex || ex.language !== 'analyse') continue;
    const exId = ex.id || '?';
    const cases = parseAnalyseCasesFromStarter(ex.starter);
    const byIndex = new Map(cases.map((c) => [c.index, c]));
    const tests = Array.isArray(ex.tests) ? ex.tests : [];

    for (let ti = 0; ti < tests.length; ti++) {
      const t = tests[ti] || {};
      const stdinMatch = String(t.stdin || '').match(/^(?:cas|q|question):(\d+)$/i);
      const casNum = stdinMatch ? Number(stdinMatch[1]) : (ti + 1);
      const caseInfo = byIndex.get(casNum) || cases[ti] || { index: casNum, widget: null, widgetLine: null };
      const widget = caseInfo.widget;
      const expectedRaw = String(t.expected == null ? '' : t.expected);
      const isExact = t.mode === 'exact' || t.comparator === 'exact';

      if (widget && CLOSED_ANALYSE_WIDGETS.has(widget)) {
        const parsed = LabWidgets.parseDirective(caseInfo.widgetLine || '');
        if (!parsed || parsed.error) {
          violations.push({
            kind: 'widget-invalid',
            exerciseId: exId,
            cas: casNum,
            expected: expectedRaw,
            detail: `directive @widget:${widget} invalide : ${(parsed && parsed.error) || 'absente'}`
          });
          continue;
        }
        const specErrs = LabWidgets.validateSpec(parsed.type, parsed.spec);
        if (specErrs.length) {
          violations.push({
            kind: 'widget-invalid',
            exerciseId: exId,
            cas: casNum,
            expected: expectedRaw,
            detail: `spécification @widget:${widget} invalide : ${specErrs.join(' ; ')}`
          });
          continue;
        }
        const mismatch = validateClosedWidgetExpected(parsed, expectedRaw);
        if (mismatch) {
          violations.push({
            kind: 'widget-expected-mismatch',
            exerciseId: exId,
            cas: casNum,
            expected: expectedRaw,
            detail: mismatch
          });
        }
        continue;
      }

      const variants = isExact
        ? (expectedRaw.trim() ? [expectedRaw.trim()] : [])
        : expectedRaw.split('||').map((v) => v.trim()).filter(Boolean);

      if (widget === 'number') {
        const re = isExact ? EXACT_NUMERIC_EXPECTED_RE : NUMERIC_EXPECTED_RE;
        if (!variants.length || variants.some((v) => !re.test(v))) {
          violations.push({
            kind: 'number-invalid',
            exerciseId: exId,
            cas: casNum,
            expected: expectedRaw,
            detail: `widget @number${isExact ? ' (exact)' : ''} avec attendu invalide « ${expectedRaw} »`
          });
        }
        continue;
      }

      if (!variants.length) {
        violations.push({
          kind: 'no-variants',
          exerciseId: exId,
          cas: casNum,
          expected: expectedRaw,
          detail: 'attendu vide en saisie texte'
        });
        continue;
      }

      for (const v of variants) {
        const hasMultiAxes =
          /[\r\n]/.test(v) ||
          /\|/.test(v) ||
          /\s[-–—]\s/.test(v) ||
          /(?<!\d),|,(?!\d)/.test(v) ||
          /;/.test(v) ||
          /\s:\s/.test(v) ||
          /\s\/\s/.test(v);
        if (hasMultiAxes) {
          violations.push({
            kind: 'multi-axes',
            exerciseId: exId,
            cas: casNum,
            expected: expectedRaw,
            detail: `attendu multi-axes ou multiligne « ${v} » (convertir en widget fermé ou champs séparés)`
          });
        }

        const words = v.split(/\s+/).filter(Boolean);
        if (words.length > 3) {
          violations.push({
            kind: 'too-long',
            exerciseId: exId,
            cas: casNum,
            expected: expectedRaw,
            detail: `variante de ${words.length} mots (> 3) « ${v} » (convertir en widget fermé)`
          });
        }
      }

      if (!isExact && variants.length < 2) {
        violations.push({
          kind: 'no-variants',
          exerciseId: exId,
          cas: casNum,
          expected: expectedRaw,
          detail: `saisie texte sans variantes || déclarées « ${expectedRaw} » (déclarer variantes ||, passer en @widget:number ou en mode exact)`
        });
      }
    }
  }
  return { ok: violations.length === 0, violations };
}

/**
 * Exécute les 4 contrôles qualité V2 sur un chapitre complet et ses exercices.
 */
function checkV2ChapterQuality(chapter, exercises, opts = {}) {
  const workedOverlap = checkWorkedDistinctFromExercises(chapter, exercises, opts);
  const qcmList = (chapter && (chapter.qcm || chapter.questions)) || [];
  const qcmOpenings = checkQcmOptionOpenings(qcmList);
  const leaks = checkNoHighLeaks(exercises);
  const analyseCases = checkAnalyseCases(exercises);
  const errors = [];

  for (const v of workedOverlap.violations) {
    errors.push(
      `[exemple-distinct] ${v.kind === 'number' ? 'nombre' : 'nom propre'} partagé « ${v.token} » ` +
      `entre l'exemple résolu « ${v.workedBlock} » et l'exercice ${v.exerciseId}`
    );
  }
  for (const v of qcmOpenings.violations) {
    errors.push(
      `[amorce-qcm] ${v.questionId} : les options ${v.optionA} et ${v.optionB} commencent toutes deux par « ${v.prefix} »`
    );
  }
  for (const f of leaks.high) {
    errors.push(`[fuite-HIGH] ${f.id} (${f.field}) : ${f.detail}`);
  }
  for (const v of analyseCases.violations) {
    const tag = v.kind === 'multi-axes'
      ? 'analyse-multi-axes'
      : v.kind === 'too-long'
        ? 'analyse-trop-long'
        : v.kind === 'number-invalid'
          ? 'analyse-number-invalide'
          : (v.kind === 'widget-invalid' || v.kind === 'widget-expected-mismatch')
            ? 'analyse-widget-invalide'
            : 'analyse-sans-variantes';
    errors.push(`[${tag}] ${v.exerciseId} Cas ${v.cas} : ${v.detail}`);
  }

  return {
    ok: errors.length === 0,
    workedOverlap,
    qcmOpenings,
    leaks,
    analyseCases,
    errors
  };
}

module.exports = {
  DEFAULT_IGNORE_PROPER,
  extractProperNouns,
  extractNumbers,
  optionLeadingWords,
  parseAnalyseCasesFromStarter,
  checkWorkedDistinctFromExercises,
  checkQcmOptionOpenings,
  checkNoHighLeaks,
  checkAnalyseCases,
  checkV2ChapterQuality
};
