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

const fs = require('fs');
const path = require('path');

const LEGACY_META = [
  { n: 2, title: 'Variables, types et affectation', short: 'Variables & DIV/MOD', toc: 'Types Entier, Réel, Chaîne, Booléen, affectation, division entière DIV et reste MOD, permutation.' },
  { n: 3, title: 'Conditions (test alternatif)', short: 'Conditions', toc: 'Si…Alors…Sinon, Sinon Si, Selon…FinSelon et opérateurs logiques ET, OU, NON.' },
  { n: 4, title: 'Boucles : Pour', short: 'Boucle Pour', toc: 'Compteur borné Pour…De…À, pas, accumulateurs et boucles imbriquées.' },
  { n: 5, title: 'Boucles : TantQue et Répéter', short: 'TantQue & Répéter', toc: 'Boucles conditionnelles, terminaison, boucle infinie et conjecture de Syracuse.' },
  { n: 6, title: 'Tableaux à une dimension', short: 'Tableaux 1D', toc: 'Déclaration Tableau[1..n], parcours, somme, maximum, recherche séquentielle et tri par sélection.' },
  { n: 7, title: 'Fonctions et procédures', short: 'Fonctions & Procédures', toc: 'Découpage modulaire, Fonction avec Retourner, Procédure, paramètres et portée.' },
  { n: 8, title: 'Tableaux à deux dimensions et chaînes', short: 'Matrices & Chaînes', toc: 'Matrices 2D, double boucle, diagonales et parcours de chaînes de caractères.' },
  { n: 9, title: 'Algorithmes classiques : tris, dichotomie, récursivité', short: 'Tris & Récursivité', toc: 'Tri à bulles, recherche dichotomique, récursivité simple, factorielle et PGCD.' },
  { n: 10, title: 'Synthèse et conception d’algorithmes', short: 'Synthèse', toc: 'Concevoir, tracer, corriger et assembler un algorithme complet à partir d’un cahier des charges.' }
];

const chapitres = [require('./b1-algo/chapitre1')];
for (const meta of LEGACY_META) {
  const modPath = path.join(__dirname, 'b1-algo', `chapitre${meta.n}.js`);
  if (fs.existsSync(modPath)) chapitres.push(require(modPath));
  else chapitres.push(meta);
}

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

  chapters: chapitres.map(ch => ({ n: ch.n, title: ch.title })),

  render(kit) {
    return pages.render(kit, course, chapitres);
  }
};

module.exports = course;
