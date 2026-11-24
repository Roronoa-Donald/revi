'use strict';

/**
 * Catalogue d'exercices du cours `b3-linux` (reconstruit en Vague 2, option b).
 * Source unique : server/content/b3-linux/chapitre{1,2,3}-exercices.js (alignés sur Gestion des utilisateurs - L3.pptx).
 * Les 18 anciens ateliers non sourcés (lx3-c1-e1..lx3-c6-e3) sont retirés dans server/exercises/aliases.js.
 *
 * Un exercice `shell-sim` est placé en tête de l'export (conformément à la convention de `b1-linux`
 * et au test d'architecture `native-exercise-component.test.js`) ; `generate-code-labs.js` trie
 * l'affichage des chapitres par identifiant.
 */
const all = [
  ...require('../content/b3-linux/chapitre1-exercices'),
  ...require('../content/b3-linux/chapitre2-exercices'),
  ...require('../content/b3-linux/chapitre3-exercices')
].map(({ contract, ...entry }) => entry);

const firstSimIdx = all.findIndex((e) => e.language === 'shell-sim');
if (firstSimIdx > 0) {
  const [firstSim] = all.splice(firstSimIdx, 1);
  all.unshift(firstSim);
}

module.exports = all;
