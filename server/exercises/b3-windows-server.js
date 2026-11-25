/**
 * Exercices d'Administration Windows et Windows Server 2 (B3) — 18 grilles d'analyse sourcées V2 (3 chapitres × 6 exercices).
 *
 * Support unique : COURS_B3/SEMESTRE I/Windows_server/ (Support de cours Module 1 .pdf, Module 2.pdf, Module 3.pdf).
 * Les 18 anciens exercices non sourcés (`ws3-c1-e1` à `ws3-c6-e3`) ont été archivés dans
 * `server/content/b3-windows-server/archive-non-sources/exercices/` et inscrits sans report dans `server/exercises/aliases.js`.
 */
'use strict';

const stripContract = ({ contract, ...entry }) => entry;

module.exports = [
  ...require('../content/b3-windows-server/chapitre1-exercices').map(stripContract),
  ...require('../content/b3-windows-server/chapitre2-exercices').map(stripContract),
  ...require('../content/b3-windows-server/chapitre3-exercices').map(stripContract)
];
