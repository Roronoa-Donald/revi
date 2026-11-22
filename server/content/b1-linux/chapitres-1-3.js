/**
 * Chapitres 1 à 3 du cours de Linux B1.
 *
 * Chaque chapitre fournit la matière que `kit.chapter` met en page. Aucun titre
 * <h2> ici : la numérotation est ajoutée au rendu. Les ateliers de code sont injectés par
 * `scripts/generate-code-labs.js` à partir de `server/exercises/b1-linux.js`.
 */
'use strict';

module.exports = [
  /* ==================== Chapitre 1 ==================== */
  // Reconstruit au gabarit V2 (pilote Vague 1) : voir ./chapitre1.js (leçon, QCM) et ./chapitre1-exercices.js (exercices).
  require('./chapitre1'),

  /* ==================== Chapitre 2 ==================== */
  // Reconstruit au gabarit V2 (Vague 2) : voir ./chapitre2.js (leçon, QCM) et ./chapitre2-exercices.js (exercices).
  require('./chapitre2'),

  /* ==================== Chapitre 3 ==================== */
  // Reconstruit au gabarit V2 (Vague 2) : voir ./chapitre3.js (leçon, QCM) et ./chapitre3-exercices.js (exercices).
  // Les leçons historiques que les ateliers lx-c2-e3 et lx-c3-e1..e3 supposent sont dans les sections du chapitre 6 (chapitres-4-6.js).
  require('./chapitre3')
];
