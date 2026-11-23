/**
 * Contenu du cours « Algorithmique B1 ».
 *
 * Les données de ce cours sont mises en page par `scripts/generate-courses.js`
 * (voir `scripts/course-kit.js`) : aucune page ne doit être éditée à la main dans b1-algo/.
 *
 * Notation du cours uniquement (Décision 2) : pseudo-code (←, indices à partir de 1,
 * Écrire, Lire, Échanger, Selon, Procédure, Sinon Si). Aucun Python ni Pascal.
 */
'use strict';

const chapitres = [
  require('./b1-algo/chapitre1'),
  require('./b1-algo/chapitre2'),
  require('./b1-algo/chapitre3'),
  require('./b1-algo/chapitre4'),
  require('./b1-algo/chapitre5'),
  require('./b1-algo/chapitre6'),
  require('./b1-algo/chapitre7'),
  require('./b1-algo/chapitre8'),
  require('./b1-algo/chapitre9'),
  require('./b1-algo/chapitre10')
];

const pages = require('./b1-algo/pages');

const course = {
  id: 'b1-algo',
  slug: 'al',
  brand: 'Algo B1',
  brandIcon: 'code',

  accent: '#047857',
  accentDeep: '#047857',
  accentSoft: '#ecfaf3',
  accentBorder: 'color-mix(in srgb, #047857 30%, #ffffff)',

  storeKey: 'b1algo:progress',

  title: 'Algorithmique — Penser comme une machine (B1)',
  description:
    'Cours complet d’algorithmique niveau B1 en pseudo-code : variables, affectation, conditions, boucles, tableaux, fonctions, procédures et algorithmes classiques. Théorie, exercices exécutés dans la page, QCM réfutés et examens blancs.',
  lead:
    'Avant de coder dans un langage particulier, on apprend à raisonner : décomposer un problème, choisir les bonnes variables, prouver qu’une boucle s’arrête, dérouler une table de trace. Dix chapitres en pseudo-code exécutable dans la page.',

  sources: 'le support de cours d’Algorithmique B1 et les sujets d’examen 2024–2025',

  pseudoHighlight: true,
  extraCss: [
    '/* Coloration statique (pseudo-highlight.js) : contraste >= 4,5:1 sur --color-bg-subtle, clair et sombre. */',
    '.pseudo:focus-visible { outline: 2px solid var(--al-deep); outline-offset: 2px; }',
    '.pseudo .k { color: #1d4ed8; font-weight: 600; }',
    '.pseudo .t { color: #6d28d9; }',
    '.pseudo .s { color: #047857; }',
    '.pseudo .n { color: #92400e; }',
    '.pseudo .c { color: #6b6560; font-style: italic; }',
    '.pseudo .o { color: #9d174d; }',
    '[data-theme="dark"] .pseudo .k { color: #7491ff; }',
    '[data-theme="dark"] .pseudo .t { color: #d3b8ff; }',
    '[data-theme="dark"] .pseudo .s { color: #6ee7b7; }',
    '[data-theme="dark"] .pseudo .n { color: #fbbf24; }',
    '[data-theme="dark"] .pseudo .c { color: #a8a29e; }',
    '[data-theme="dark"] .pseudo .o { color: #f9a8d4; }'
  ].join('\n'),

  chapters: chapitres.map(ch => ({ n: ch.n, title: ch.title })),

  render(kit) {
    return pages.render(kit, course, chapitres);
  }
};

module.exports = course;
