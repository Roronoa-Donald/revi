/**
 * Exercices de Veille Technologique B3 — 18 grilles d’analyse sourcées V2 (3 chapitres × 6 exercices).
 *
 * Support unique : COURS_B3/SEMESTRE I/veille technologique/VEILLE TECHNOLOGIQUE.pdf (27 pages, Yan NYAKU).
 * Les 18 anciens exercices non sourcés (`vt3-c1-e1` à `vt3-c6-e3`) ont été archivés dans
 * `server/content/b3-veille/archive-non-sources/exercices/` et inscrits sans report dans `server/exercises/aliases.js`.
 */
'use strict';

const stripContract = ({ contract, ...entry }) => entry;

module.exports = [
  ...require('../content/b3-veille/chapitre1-exercices').map(stripContract),
  ...require('../content/b3-veille/chapitre2-exercices').map(stripContract),
  ...require('../content/b3-veille/chapitre3-exercices').map(stripContract)
];
