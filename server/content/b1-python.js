/**
 * Contenu du cours « Python B1 ».
 *
 * Les données de ce cours sont mises en page par `scripts/generate-courses.js`
 * (voir `scripts/course-kit.js`) : aucune page ne doit être éditée à la main dans b1-python/.
 *
 * Tous les exercices Python (y compris fichiers texte, CSV et JSON au Ch.5) sont
 * vérifiés en double exécution : CPython 3 et Skulpt (+ VFS/json dans le navigateur).
 */
'use strict';

const chapitres = [
  require('./b1-python/chapitre1'),
  require('./b1-python/chapitre2'),
  require('./b1-python/chapitre3'),
  require('./b1-python/chapitre4'),
  require('./b1-python/chapitre5'),
  require('./b1-python/chapitre6')
];

const pages = require('./b1-python/pages');

const course = {
  id: 'b1-python',
  slug: 'al',
  brand: 'Python B1',
  brandIcon: 'code',

  accent: '#3776ab',
  accentDeep: '#2b5d8a',
  accentSoft: '#eaf2f9',
  accentBorder: 'color-mix(in srgb, #3776ab 30%, #ffffff)',

  storeKey: 'b1py:progress',

  title: 'Python — Programmation B1 (INF-1001)',
  description:
    'Cours complet de Python 3 niveau B1 : variables et types, conditions et boucles, fonctions et portée, listes/tuples/dictionnaires/ensembles, fichiers texte/CSV/JSON et gestion des exceptions. Théorie, exercices exécutés dans la page, QCM réfutés et examens blancs.',
  lead:
    'Six chapitres progressifs pour passer de zéro à des programmes Python 3 fiables et lisibles : types et opérateurs, structures de contrôle, fonctions modulaires, structures de données, fichiers texte/CSV/JSON et débogage.',

  sources: 'le support de cours Python B1 (INF-1001) et la documentation officielle Python 3',

  chapters: chapitres.map(ch => ({ n: ch.n, title: ch.title })),

  render(kit) {
    return pages.render(kit, course, chapitres);
  }
};

module.exports = course;
