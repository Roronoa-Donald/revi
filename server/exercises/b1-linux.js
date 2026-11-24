/**
 * Exercices de Linux B1 — 62 exercices sourcés V2 (chapitres 1 à 6 : terminal simulé `shell-sim` + grilles `analyse`).
 *
 * Les 18 ateliers Bash historiques non sourcés (`lx-c1-e1` à `lx-c6-e3`) ont été archivés le 2026-11-24
 * dans `server/content/b1-linux/archive-non-sources/ateliers-bash-historiques.js` et inscrits sans report
 * dans `server/exercises/aliases.js`.
 */

const chapitre1 = require('../content/b1-linux/chapitre1-exercices').map(({ contract, ...entry }) => entry);
const chapitre2 = require('../content/b1-linux/chapitre2-exercices').map(({ contract, ...entry }) => entry);
const chapitre3 = require('../content/b1-linux/chapitre3-exercices').map(({ contract, ...entry }) => entry);
const chapitre4 = require('../content/b1-linux/chapitre4-exercices').map(({ contract, ...entry }) => entry);
const chapitre5 = require('../content/b1-linux/chapitre5-exercices').map(({ contract, ...entry }) => entry);
const chapitre6 = require('../content/b1-linux/chapitre6-exercices').map(({ contract, ...entry }) => entry);

module.exports = [
  ...chapitre1,
  ...chapitre2,
  ...chapitre3,
  ...chapitre4,
  ...chapitre5,
  ...chapitre6
];
