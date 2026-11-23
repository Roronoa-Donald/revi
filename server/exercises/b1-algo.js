/**
 * Exercices — Algorithmique (B1), 10 chapitres (gabarit V2, Vague 2).
 *
 * Source unique par chapitre : server/content/b1-algo/chapitre<N>-exercices.js.
 * Notation du cours uniquement (Décision 2) : pseudo-code (←, tableaux T[1..n] en base 1,
 * Écrire, Lire, Échanger, Selon, Procédure, Sinon Si, DIV, MOD, Longueur, Formater, Abs).
 * Exécution locale dans le navigateur via assets/js/engines/pseudo-code-engine.js.
 */

const chapitre1 = require('../content/b1-algo/chapitre1-exercices');
const chapitre2 = require('../content/b1-algo/chapitre2-exercices').map(({ contract, ...entry }) => entry);
const chapitre3 = require('../content/b1-algo/chapitre3-exercices').map(({ contract, ...entry }) => entry);
const chapitre4 = require('../content/b1-algo/chapitre4-exercices').map(({ contract, ...entry }) => entry);
const chapitre5 = require('../content/b1-algo/chapitre5-exercices').map(({ contract, ...entry }) => entry);
const chapitre6 = require('../content/b1-algo/chapitre6-exercices').map(({ contract, ...entry }) => entry);
const chapitre7 = require('../content/b1-algo/chapitre7-exercices').map(({ contract, ...entry }) => entry);
const chapitre8 = require('../content/b1-algo/chapitre8-exercices').map(({ contract, ...entry }) => entry);
const chapitre9 = require('../content/b1-algo/chapitre9-exercices').map(({ contract, ...entry }) => entry);
const chapitre10 = require('../content/b1-algo/chapitre10-exercices').map(({ contract, ...entry }) => entry);

module.exports = [
  // Module 1 — Introduction à l'algorithmique : source unique server/content/b1-algo/chapitre1-exercices.js
  // (contrat pédagogique + catalogue ; ids algo-c1-e4..e12, anciens e1..e3 retirés : voir aliases.js).
  ...chapitre1,

  // Module 2 — Variables, types, affectation, DIV et MOD : source unique server/content/b1-algo/chapitre2-exercices.js
  // (ids algo-c2-e1..e2 conservés, algo-c2-e4..e10 nouveaux dont remise e8 et durée e9 repris du Ch.1).
  ...chapitre2,

  // Module 3 — Conditions (test alternatif) : source unique server/content/b1-algo/chapitre3-exercices.js
  // (ids algo-c3-e1..e3 conservés avec leurs mêmes tâches, algo-c3-e4..e8 nouveaux).
  ...chapitre3,

  // Module 4 — Boucles Pour : source unique server/content/b1-algo/chapitre4-exercices.js
  // (ids algo-c4-e1..e3 conservés avec leurs mêmes tâches, algo-c4-e4..e8 nouveaux).
  ...chapitre4,

  // Module 5 — Boucles TantQue et Répéter : source unique server/content/b1-algo/chapitre5-exercices.js
  // (ids algo-c5-e1..e3 et algo-c2-e3 [idChapter: 2] conservés, algo-c5-e4..e7 nouveaux).
  ...chapitre5,

  // Module 6 — Tableaux à une dimension : source unique server/content/b1-algo/chapitre6-exercices.js
  // (ids algo-c6-e1..e3 conservés avec leurs mêmes tâches, algo-c6-e4..e8 nouveaux).
  ...chapitre6,

  // Module 7 — Fonctions et procédures : source unique server/content/b1-algo/chapitre7-exercices.js
  // (ids algo-c7-e1..e3 conservés avec leurs mêmes tâches, algo-c7-e4..e8 nouveaux).
  ...chapitre7,

  // Module 8 — Matrices et chaînes : source unique server/content/b1-algo/chapitre8-exercices.js
  // (ids algo-c8-e1..e3 conservés avec leurs mêmes tâches, algo-c8-e4..e8 nouveaux).
  ...chapitre8,

  // Module 9 — Tri à bulles, recherche dichotomique, récursivité : source unique server/content/b1-algo/chapitre9-exercices.js
  // (ids algo-c9-e1 [F117], algo-c9-e2, algo-c9-e3 [F116] conservés avec leurs mêmes tâches, algo-c9-e4..e8 nouveaux).
  ...chapitre9,

  // Module 10 — Synthèse et conception : source unique server/content/b1-algo/chapitre10-exercices.js
  // (ids algo-c10-e1 [F206], algo-c10-e2, algo-c10-e3 [F118] conservés avec leurs mêmes tâches, algo-c10-e4..e8 nouveaux).
  ...chapitre10
];
