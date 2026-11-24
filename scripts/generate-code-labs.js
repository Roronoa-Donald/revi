#!/usr/bin/env node
/**
 * Injection des ateliers de code dans les chapitres des cours à atelier.
 *
 * Pourquoi un générateur : les ateliers d'un cours partagent la même structure,
 * et la moindre divergence entre la fiche d'exercice (server/exercises) et la
 * page servie produirait un atelier injouable. Une source unique, un rendu
 * unique — pour tous les cours.
 *
 * Le cours et ses caractéristiques (dossier, nombre de chapitres, préfixe des
 * identifiants) viennent de `server/exercises/course-config.js` : ajouter un
 * cours se limite donc à y déclarer une entrée et à fournir son catalogue.
 *
 * Ce que le script fait, et refait à l'identique, pour chaque cours :
 *   1. retire le bloc déjà généré (repéré par ses marqueurs) ;
 *   2. régénère le bloc à partir du catalogue serveur ;
 *   3. renumérote les titres <h2> du chapitre pour rester cohérent ;
 *   4. garantit la présence de la feuille de style et du script de l'atelier ;
 *   5. ajoute le lien « Atelier » dans la navigation des pages du cours.
 *
 * Aucun test de correction n'est écrit ici : ils restent dans server/exercises.
 *
 * Usage :
 *   node scripts/generate-code-labs.js            applique
 *   node scripts/generate-code-labs.js --check    vérifie, ne modifie rien
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const START = '<!-- code-labs:start -->';
const END = '<!-- code-labs:end -->';

const CHECK = process.argv.includes('--check');

const CSS_LINK = '<link rel="stylesheet" href="/assets/css/code-lab.css">';
const SCRIPT_TAG = '<script src="/assets/js/code-lab.js" defer></script>';
const SPRITE = '/assets/img/ui-icons.svg';

const LEVELS = {
  n1: 'Niveau 1 — Acquisition',
  n2: 'Niveau 2 — Application',
  n3: 'Niveau 3 — Raisonnement',
  n4: 'Niveau 4 — Examen',
  n5: 'Niveau 5 — Challenge'
};

const exercises = require('../server/exercises');
const courseConfig = require('../server/exercises/course-config');
const { isGradingSuspended, suspensionMessage, gradingSuspensionMessage } = require('../server/exercises/grading-policy');
const { getLanguage } = require('../server/services/execution/languages');
const { richHtml } = require('./course-kit');

// ========================
// Utilitaires de rendu
// ========================

function escText(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escAttr(value) {
  return escText(value)
    .replace(/"/g, '&quot;')
    .replace(/\r?\n/g, '&#10;');
}

/** Contenu d'un <script type="text/plain"> : la seule séquence interdite est la balise de fermeture. */
function escRawText(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/<\/(script)/gi, '<\\/$1');
}

function renderHint(value) {
  const parts = String(value).split('`');
  if (parts.length % 2 === 0) return escText(value);
  return parts.map((part, index) => index % 2 ? '<code>' + escText(part) + '</code>' : escText(part)).join('');
}

function icon(name) {
  return '<svg class="ic" aria-hidden="true" focusable="false"><use href="' + SPRITE + '#i-' + name + '"></use></svg>';
}

function languageLabel(id) {
  const lang = getLanguage(id);
  return lang ? lang.label : String(id || '');
}

// ========================
// Bloc d'un atelier
// ========================

const NUMBER_WORDS = {
  1: 'Un indice',
  2: 'Deux indices',
  3: 'Trois indices',
  4: 'Quatre indices',
  5: 'Cinq indices'
};

function renderLab(exercise, index) {
  const example = exercise.examples[0] || { stdin: '', expected: '' };
  const isAnalyse = exercise.language === 'analyse';
  const gradingSuspended = isGradingSuspended(exercise.course, exercise.id);

  const head =
    '  <div class="lab__head">\n' +
    '    <h3 class="lab__title">Exercice ' + (index + 1) + ' — ' + escText(exercise.title) + '</h3>\n' +
    '    <div class="lab__meta">\n' +
    '      <span class="lab__lang">' + icon(isAnalyse ? 'book' : 'terminal') + ' ' + escText(languageLabel(exercise.language)) + '</span>\n' +
    (isAnalyse ? '      <span class="lab__formative">Formative</span>\n' : '') +
    (gradingSuspended ? '      <span class="lab__training">Entraînement, non noté</span>\n' : '') +
    '      <span class="badge badge--' + exercise.level + '">' + LEVELS[exercise.level] + '</span>\n' +
    '    </div>\n' +
    '  </div>\n';

  const isTerminal = exercise.language === 'shell-sim';
  const sample = isTerminal
    ? '    <div class="lab__sample">\n' +
      '      <div class="lab__sample-part"><b>Exemple de session (cas voisin)</b><pre>' + escText(example.expected) + '</pre></div>\n' +
      '    </div>\n'
    :
    '    <div class="lab__sample">\n' +
    '      <div class="lab__sample-part"><b>' + (isAnalyse ? 'Cas d’exemple' : 'Entrée du programme') + '</b><pre>' +
        escText(example.stdin === '' ? '(aucune)' : example.stdin) + '</pre></div>\n' +
    (isAnalyse ? '' : '      <div class="lab__sample-part"><b>Sortie attendue</b><pre>' + escText(example.expected) + '</pre></div>\n') +
    '    </div>\n' +
    (!isAnalyse && example.note ? '    <p class="lab__note">' + escText(example.note) + '</p>\n' : '');

  const nHints = Array.isArray(exercise.hints) ? exercise.hints.length : 0;
  const hintsTitle = (NUMBER_WORDS[nHints] || (nHints + ' indices')) + (nHints === 1 ? ', rédigé en mots' : ', rédigés en mots');

  const hints =
    '    <details class="lab__hints">\n' +
    '      <summary>' + icon('lightbulb') + ' ' + hintsTitle + '</summary>\n' +
    '      <ol>\n' +
    exercise.hints.map(hint => '        <li>' + renderHint(hint) + '</li>').join('\n') + '\n' +
    '      </ol>\n' +
    '    </details>\n';

  const body =
    '  <div class="lab__body">\n' +
    (isAnalyse ? '    <p class="lab__formative-notice" id="' + escAttr(exercise.id) + '-formative-notice">Cette vérification est une aide à l’apprentissage : elle ne donne pas de note et ne valide pas les acquis.</p>\n' : '') +
    '    <p class="lab__goal"><strong>Objectif :</strong> ' + renderHint(exercise.goal || '') + '</p>\n' +
    (gradingSuspended ? '    <p class="lab__note" id="' + escAttr(exercise.id) + '-grading-notice">' + escText(gradingSuspensionMessage(exercise.course, exercise.id)) + '</p>\n' : '') +
    '    <div class="lab__brief">' + richHtml(exercise.brief) + '</div>\n' +
    sample +
    hints +
    '  </div>\n';

  const isComplement = exercises.isComplementExercise(exercise);
  return (
    '<div class="lab" id="' + escAttr(exercise.id) + '" data-lab\n' +
    '     data-exercise="' + escAttr(exercise.id) + '"\n' +
    (isComplement ? '     data-complement="1"\n' : '') +
    (gradingSuspended ? '     data-grading-suspended="1"\n' : '') +
    (exercise.preview ? '     data-preview="' + escAttr(exercise.preview) + '"\n' : '') +
    '     data-language="' + escAttr(exercise.language) + '"\n' +
    // Machine propre à l'exercice (terminal simulé) : informations visibles de l'élève (utilisateur, fichiers), jamais d'attendu.
    (exercise.language === 'shell-sim' && exercise.machine ? '     data-machine="' + escAttr(JSON.stringify(exercise.machine)) + '"\n' : '') +
    '     data-height="300"\n' +
    '     data-stdin="' + escAttr(example.stdin) + '">\n' +
    '  <script type="text/plain" data-lab-starter>' + escRawText(exercise.starter) + '</script>\n' +
    head +
    body +
    '</div>\n'
  );
}

/** Chapitre reconstruit au gabarit V2 : le registre notions.json le déclare `migrated`. */
function isMigratedChapter(courseId, chapter) {
  const registry = require('./lib/notions-registry');
  if (!registry.hasRegistry(courseId)) return false;
  const reg = registry.loadRegistry(courseId);
  return Boolean(reg && reg.migrated && reg.migrated[String(chapter)] === true);
}

/** Ordre d'affichage d'un chapitre : `position` explicite d'abord (croissant), puis les autres par identifiant (tri naturel). */
function byDisplayOrder(a, b) {
  const hasA = Number.isInteger(a.position);
  const hasB = Number.isInteger(b.position);
  if (hasA && hasB) return a.position - b.position;
  if (hasA !== hasB) return hasA ? -1 : 1;
  return a.id.localeCompare(b.id, 'fr', { numeric: true });
}

/** Ateliers historiques d'un cours (registre `legacy`) : scripts conservés tels quels, sans le contrat des exercices reconstruits. */
function legacyExerciseIds(courseId) {
  const registry = require('./lib/notions-registry');
  if (!registry.hasRegistry(courseId)) return new Set();
  const reg = registry.loadRegistry(courseId);
  return new Set(reg && reg.legacy && Array.isArray(reg.legacy.exercises) ? reg.legacy.exercises : []);
}

function renderSection(courseId, chapter) {
  const list = exercises.listExercises()
    .filter(exercise => exercise.course === courseId && exercise.chapter === chapter)
    .sort(byDisplayOrder);

  const allAnalyse = list.length > 0 && list.every(exercise => exercise.language === 'analyse');
  const sectionSuspended = list.length > 0 && list.every(exercise => exercise.language !== 'analyse' &&
    isGradingSuspended(exercise.course, exercise.id));
  const partialSuspension = !isGradingSuspended(courseId) &&
    !sectionSuspended && list.some(exercise => isGradingSuspended(exercise.course, exercise.id));

  const migrated = isMigratedChapter(courseId, chapter);
  const legacyIds = legacyExerciseIds(courseId);
  const hasLegacy = list.some(exercise => legacyIds.has(exercise.id));
  // La promesse « du plus guidé au plus autonome » n'est faite que si elle est vraie dans l'ordre d'affichage (identifiants triés) :
  // les niveaux n1 < n2 < n3 ne doivent jamais reculer. Sinon la phrase renvoie au niveau affiché sur chaque exercice.
  const levelRanks = list.map(exercise => Number(String(exercise.level).replace(/\D/g, '')));
  const progressiveLevels = levelRanks.length > 0 && levelRanks.every(rank => Number.isInteger(rank)) &&
    levelRanks.every((rank, index) => index === 0 || rank >= levelRanks[index - 1]);
  const intro = migrated
    ? '  <p class="lead">' + (progressiveLevels
      ? 'Les exercices de ce chapitre vont du plus guidé au plus autonome'
      : 'Les exercices de ce chapitre sont de niveaux variés (le niveau est indiqué sur chacun)') +
      ' et se font directement dans la page. ' +
      (hasLegacy
        ? 'Les exercices du terminal et des grilles donnent le contexte, la donnée, l’attendu, un exemple voisin et le critère de réussite. ' +
          'Les ateliers historiques, placés à la fin, sont des scripts Bash à l’énoncé plus court : ils emploient des constructions (lecture d’entrée, tests, boucles) que ce chapitre n’enseigne pas.'
        : 'Chaque énoncé donne le contexte, la donnée, l’attendu, un exemple voisin et le critère de réussite.') + '</p>\n' +
      (allAnalyse
        ? '  <p>La validation compare vos réponses aux attendus des cas affichés ; elle ne vérifie pas votre capacité à traiter toutes les situations. ' +
          'Les grilles d’analyse sont formatives : la vérification aide à apprendre, elle ne donne pas de note.</p>\n'
        : '  <p>Les exercices de saisie, d’ordre, d’association et de menus sont formatifs : la vérification aide à apprendre, elle ne donne pas de note. ' +
          'Ceux du terminal simulé contrôlent la sortie et les commandes réellement tapées.</p>\n')
    : isGradingSuspended(courseId)
    ? '  <p class="lead">' + escText(suspensionMessage) + ' Les énoncés et les exemples restent disponibles.</p>\n'
    : sectionSuspended
    ? '  <p class="lead">La correction automatique des exercices de cette section est temporairement suspendue. Les énoncés et les exemples restent disponibles.</p>\n'
    : allAnalyse
    ? '  <p class="lead">Ces trois études de cas se réalisent directement dans la page. Complétez chaque grille d’analyse à partir des données du cas, puis lancez la validation pour vérifier vos réponses critère par critère.</p>\n' +
      '  <p>La validation compare vos réponses aux attendus des cas affichés ; elle ne vérifie pas votre capacité à traiter toutes les situations.</p>\n' +
      '  <p>En cas d’hésitation, le bouton <strong>Obtenir une aide formative générale</strong> fournit un conseil identique pour toutes les grilles, sans transmettre de réponse attendue ni utiliser le tuteur IA.</p>\n'
    : '  <p class="lead">Ces trois exercices se font dans la page. L’éditeur du navigateur exécute le code\n' +
      '  et la validation fait tourner des jeux de tests indépendants :\n' +
      '  réussir l’exemple affiché ne suffit donc pas, il faut traiter le cas général.</p>\n' +
      '  <p>En cas d’erreur, le bouton <strong>Expliquer mon erreur</strong> interroge le tuteur : il décrit ce qui\n' +
      '  s’est passé et par où chercher, sans jamais écrire le code de la solution — c’est le principe de l’exercice.</p>\n';

  const isComplementSection = exercises.isComplementChapter(courseId, chapter);
  return (
    START + '\n' +
    '  <div id="exercices"' + (isComplementSection ? ' data-complement="1"' : '') + '>\n' +
    // Numéro de remplissage : la renumérotation du chapitre le réécrit.
    (allAnalyse ? '  <h2>0. Études de cas &amp; applications pratiques</h2>\n' : '  <h2>0. Exercices de code</h2>\n') +
    (isComplementSection
      ? '  <p><strong>Complément hors maîtrise :</strong> ces exercices sont proposés pour s’entraîner librement ; ils ne comptent ni dans la progression ni dans l’évaluation.</p>\n'
      : '') +
    intro +
    (partialSuspension ? '  <p>La validation est suspendue pour les exercices signalés ci-dessous.</p>\n' : '') +
    list.map((exercise, index) => renderLab(exercise, index)).join('\n') +
    '  </div>\n' +
    '  ' + END + '\n'
  );
}

// ========================
// Transformation d'un chapitre
// ========================

function stripGenerated(html) {
  const pattern = new RegExp('\\n?[ \\t]*' + START + '[\\s\\S]*?' + END + '\\n?', 'g');
  return html.replace(pattern, '\n');
}

function renumber(html) {
  let counter = 0;
  return html.replace(/<h2>(\d+)\.\s/g, () => '<h2>' + (++counter) + '. ');
}

function ensureAssets(html) {
  if (!html.includes(CSS_LINK)) {
    html = html.replace('</head>', '  ' + CSS_LINK + '\n</head>');
  }
  if (!html.includes(SCRIPT_TAG)) {
    html = html.replace('</body>', SCRIPT_TAG + '\n</body>');
  }
  return html;
}

function transformChapter(html, courseId, chapter) {
  let out = stripGenerated(html);

  const hasExercises = exercises.listExercises()
    .some(exercise => exercise.course === courseId);
  if (!hasExercises) {
    return ensureAssets(out);
  }

  // Gabarit V2 (A.3 : exercices APRÈS le QCM) : le chapitre porte un marqueur, la section est insérée avant lui.
  const v2Marker = '<!-- labs-anchor -->';
  const anchor = /  <h2>\d+\.\s*QCM/;
  if (out.includes(v2Marker)) {
    out = out.replace(v2Marker, match => renderSection(courseId, chapter) + match);
  } else {
    if (!anchor.test(out)) {
      throw new Error(`${courseId}/${chapter} : ancre QCM introuvable`);
    }
    out = out.replace(anchor, match => renderSection(courseId, chapter) + match);
  }

  out = renumber(out);
  out = ensureAssets(out);
  return out;
}

// ========================
// Navigation
// ========================

function ensureAtelierLink(html, href, label) {
  if (/href="[^"]*atelier\.html"/.test(html)) return html;
  const afterExercices = /(<a href="[^"]*exercices\/exercices\.html">Exercices<\/a>)/;
  if (afterExercices.test(html)) {
    return html.replace(afterExercices, '$1\n    <a href="' + href + '">' + label + '</a>');
  }
  const afterSommaire = /(<a href="[^"]*sommaire\.html">Sommaire<\/a>)/;
  if (afterSommaire.test(html)) {
    return html.replace(afterSommaire, '$1\n    <a href="' + href + '">' + label + '</a>');
  }
  return html;
}

function finalizeChapter(html, courseId, chapter) {
  return ensureAtelierLink(transformChapter(html, courseId, chapter), '../atelier.html', 'Atelier');
}

function finalizePage(html, href) {
  return ensureAssets(ensureAtelierLink(html, href, 'Atelier'));
}

const EXTRA_PAGES = [
  ['index.html', 'atelier.html'],
  ['sommaire.html', 'atelier.html'],
  ['chapitres/cartes.html', '../atelier.html'],
  ['chapitres/formules.html', '../atelier.html'],
  ['chapitres/simulateur-examen.html', '../atelier.html'],
  ['exercices/exercices.html', '../atelier.html'],
  ['atelier.html', 'atelier.html']
];

// ========================
// Exécution (ligne de commande uniquement)
// ========================

if (require.main === module) {
const changes = [];
const problems = [];

function write(file, content) {
  if (/\.html$/i.test(file)) content = require('./course-kit').escapeUnknownTags(content);
  if (CHECK) {
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content) {
      problems.push(path.relative(ROOT, file));
    }
    return;
  }
  const current = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  if (current === content) return;
  fs.writeFileSync(file, content, 'utf8');
  changes.push(path.relative(ROOT, file));
}

let total = 0;
let processedCourses = 0;

for (const [courseId, config] of Object.entries(courseConfig)) {
  const courseDir = path.join(ROOT, config.dir);
  const chapterDir = path.join(courseDir, config.chapterDir);

  if (!fs.existsSync(courseDir)) {
    problems.push(`${courseId} : dossier introuvable (${config.dir})`);
    continue;
  }
  processedCourses++;

  // 1. Chapitres
  for (let chapter = 1; chapter <= config.chapters; chapter++) {
    const file = path.join(chapterDir, `chapitre${chapter}.html`);
    if (!fs.existsSync(file)) {
      problems.push(`${config.dir}/chapitre${chapter}.html introuvable`);
      continue;
    }
    const html = fs.readFileSync(file, 'utf8');
    let out = transformChapter(html, courseId, chapter);
    out = ensureAtelierLink(out, '../atelier.html', 'Atelier');
    write(file, out);
  }

  // 2. Navigation et ressources des autres pages du cours
  for (const [relative, href] of EXTRA_PAGES) {
    const file = path.join(courseDir, relative);
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, 'utf8');
    write(file, ensureAssets(ensureAtelierLink(html, href, 'Atelier')));
  }

  total += exercises.listExercises().filter(exercise => exercise.course === courseId).length;
}

if (CHECK) {
  if (problems.length) {
    console.error(`[!!] ateliers désynchronisés (${problems.length}) :`);
    for (const file of problems) console.error(`     ${file}`);
    process.exit(1);
  }
  console.log(`[ok] ateliers à jour (${total} exercices, ${processedCourses} cours)`);
} else {
  console.log(`[ok] ${changes.length} fichier(s) mis à jour — ${total} exercices sur ${processedCourses} cours`);
  for (const file of changes) console.log(`     ${file}`);
}

if (problems.length && !CHECK) {
  for (const problem of problems) console.error(`[!!] ${problem}`);
  process.exit(1);
}
}

module.exports = {
  transformChapter,
  ensureAssets,
  ensureAtelierLink,
  finalizeChapter,
  finalizePage,
  renderSection,
  renderLab,
  START,
  END
};
