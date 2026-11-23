/**
 * Exercices — Python B1 (INF-1001), 6 chapitres (gabarit V2, Vague 2).
 *
 * Source unique par chapitre : server/content/b1-python/chapitre<N>-exercices.js.
 * Exécution locale dans le navigateur via assets/js/engines/skulpt-worker.js (+ skulpt-vfs.js)
 * et notation serveur CPython 3.
 *
 * Tous les identifiants historiques (py-c1-e1..e3 à py-c6-e1..e3) sont conservés :
 * seul py-c3-e1 (calcul_statistiques sur listes) est déplacé au Ch.4 avec idChapter: 3
 * afin que les listes soient enseignées avant usage (aucune migration de base).
 */
'use strict';

const stripContract = ({ contract, ...entry }) => entry;

const chapitre1 = require('../content/b1-python/chapitre1-exercices').map(stripContract);
const chapitre2 = require('../content/b1-python/chapitre2-exercices').map(stripContract);
const chapitre3 = require('../content/b1-python/chapitre3-exercices').map(stripContract);
const chapitre4 = require('../content/b1-python/chapitre4-exercices').map(stripContract);
const chapitre5 = require('../content/b1-python/chapitre5-exercices').map(stripContract);
const chapitre6 = require('../content/b1-python/chapitre6-exercices').map(stripContract);

// L'ordre du catalogue place un exercice Python exécutable en tête du cours (exigence native-exercise-component).
const ch1Ordered = [
  ...chapitre1.filter(e => e.language === 'python'),
  ...chapitre1.filter(e => e.language !== 'python')
];

module.exports = [
  ...ch1Ordered,
  ...chapitre2,
  ...chapitre3,
  ...chapitre4,
  ...chapitre5,
  ...chapitre6
];
