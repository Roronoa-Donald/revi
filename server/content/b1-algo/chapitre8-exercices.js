'use strict';

/**
 * Exercices du chapitre 8 de « Algorithmique B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notation du cours uniquement (Décision 2) : Tableau M[1..L][1..C], Longueur(mot), ←, Écrire, Lire.
 * Identifiants historiques algo-c8-e1, algo-c8-e2, algo-c8-e3 conservés avec leurs mêmes tâches.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 8);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'algo-c8-e4',
    title: 'Lire une case M[i][j] dans une matrice',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.tableau2d'],
      format: 'Saisie numérique',
      context: 'Un tableau de résultats mensuels est rangé dans une matrice M[1..3][1..4] (3 lignes, 4 colonnes) indexée à partir de 1.',
      given: 'Matrice M[1..3][1..4] :\nLigne 1 : 4  9  2  7\nLigne 2 : 6  1  8  5\nLigne 3 : 3  10 11 12\nCas 1 : valeur de M[2][3] (ligne 2, colonne 3).\nCas 2 : valeur de M[3][1] (ligne 3, colonne 1).\nCas 3 : nombre total de cases de M[1..3][1..4].',
      expected: 'Pour chaque cas, saisissez l’entier exact.',
      example: 'Dans cette même grille, M[1][2] désigne la ligne 1, colonne 2, soit 9. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois entiers exacts.',
      hints: [
        'Le premier indice entre crochets désigne toujours la ligne, le second la colonne (tous deux à partir de 1).',
        'Une matrice de L lignes et C colonnes contient L × C cases.'
      ]
    },
    starter: grid('algo-c8-e4', 'Coordonnées dans une matrice 2D', [
      { label: 'Valeur de M[2][3]', data: ['Ligne 2, colonne 3 :'], widget: 'number' },
      { label: 'Valeur de M[3][1]', data: ['Ligne 3, colonne 1 :'], widget: 'number' },
      { label: 'Nombre total de cases de M[1..3][1..4]', data: ['Total de cases :'], widget: 'number' }
    ]),
    examples: [{ stdin: 'M[1][2] = 9 (ligne 1, colonne 2).', expected: '9' }],
    tests: [
      { label: 'M[2][3]', stdin: 'cas:1', expected: '8', mode: 'exact' },
      { label: 'M[3][1]', stdin: 'cas:2', expected: '3', mode: 'exact' },
      { label: 'Nombre de cases', stdin: 'cas:3', expected: '12', mode: 'exact' }
    ],
    solution: gridSolution(['8', '3', '12']),
    takeaway: 'Dans M[i][j], le premier indice i choisit la ligne (1..L) et le second j choisit la colonne (1..C).'
  }),

  entry({
    id: 'algo-c8-e5',
    title: 'Repérer les diagonales d’une matrice carrée',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.tableau2d', 'concept.matrice-diagonale'],
      format: 'Saisie numérique',
      context: 'Sur une matrice carrée d’ordre n (indexée de 1 à n), vous appliquez les relations d’indices de la diagonale principale et de l’anti-diagonale.',
      given: 'Matrice carrée M[1..3][1..3] (n = 3) :\nLigne 1 : 2  4  6\nLigne 2 : 1  5  9\nLigne 3 : 8  3  7\nCas 1 : somme de la diagonale principale (M[i][i] pour i = 1, 2, 3).\nCas 2 : indice de colonne j de l’anti-diagonale à la ligne i = 1 (formule j = n + 1 - i).\nCas 3 : somme de l’anti-diagonale (M[i][n + 1 - i] pour i = 1, 2, 3).',
      expected: 'Pour chaque cas, saisissez l’entier exact.',
      example: 'Sur une matrice 2 × 2 [[1, 3], [4, 2]], la diagonale principale vaut 1 + 2 = 3 et l’anti-diagonale 3 + 4 = 7. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois entiers exacts.',
      hints: [
        'Diagonale principale : additionnez les cases où ligne = colonne (M[1][1], M[2][2], M[3][3]).',
        'Anti-diagonale en base 1 : la somme des deux indices vaut toujours n + 1 (ici 4).'
      ]
    },
    starter: grid('algo-c8-e5', 'Diagonale principale et anti-diagonale', [
      { label: 'Somme de la diagonale principale', data: ['M[1..3][1..3] (lignes 2 4 6 / 1 5 9 / 8 3 7) — somme de M[i][i] :'], widget: 'number' },
      { label: 'Colonne j de l’anti-diagonale pour i = 1 (n = 3)', data: ['Formule j = n + 1 - i pour n = 3 et i = 1 — indice j :'], widget: 'number' },
      { label: 'Somme de l’anti-diagonale', data: ['M[1..3][1..3] (lignes 2 4 6 / 1 5 9 / 8 3 7) — somme de M[i][n + 1 - i] :'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Sur [[1, 3], [4, 2]], diagonale = 3, anti-diagonale = 7.', expected: '3' }],
    tests: [
      { label: 'Diagonale principale', stdin: 'cas:1', expected: '14', mode: 'exact' },
      { label: 'Colonne anti-diagonale i=1', stdin: 'cas:2', expected: '3', mode: 'exact' },
      { label: 'Somme anti-diagonale', stdin: 'cas:3', expected: '19', mode: 'exact' }
    ],
    solution: gridSolution(['14', '3', '19']),
    takeaway: 'En base 1 sur une matrice carrée n × n, la diagonale principale vérifie j = i et l’anti-diagonale vérifie i + j = n + 1.'
  }),

  entry({
    id: 'algo-c8-e6',
    title: 'Somme d’une ligne précise d’une matrice',
    language: 'algo',
    contract: {
      level: 'guidé',
      notions: ['kw.tableau2d'],
      format: 'Éditeur pseudo-code',
      context: 'Dans un tableau de ventes (lignes = magasins, colonnes = trimestres), vous calculez le total d’un seul magasin identifié par son numéro de ligne k.',
      given: 'L et C (dimensions ≥ 1), puis L lignes de C entiers, puis un numéro de ligne k (1 ≤ k ≤ L).',
      expected: 'À partir de la matrice M[1..L][1..C] déjà remplie, parcourez la ligne k de la colonne 1 à C et écrivez la somme de ses éléments.',
      example: 'Pour une matrice 2 × 3 [[1, 2, 3], [10, 20, 30]] et k = 2, la somme de la ligne 2 vaut 60. Ce cas voisin n’est pas celui évalué.',
      success: 'La somme exacte des C éléments de la ligne k.',
      hints: [
        'La ligne k est fixée : une seule boucle Pour sur les colonnes j de 1 à C suffit.',
        'Additionnez chaque case M[k][j] dans un accumulateur initialisé à 0.'
      ]
    },
    starter: `Algorithme SommeLigne
Variable L, C, i, j, k, somme : Entier
Début
  Lire L, C
  Tableau M[1..L][1..C] : Entiers
  Pour i De 1 À L Faire
    Pour j De 1 À C Faire
      Lire M[i][j]
    FinPour
  FinPour
  Lire k
  // À compléter : additionner les C éléments de la ligne k et écrire la somme.
Fin
`,
    examples: [
      { stdin: '2\n3\n1 2 3\n10 20 30\n2', expected: '60', note: 'Ligne 2 : 10 + 20 + 30 = 60.' }
    ],
    tests: [
      { label: 'Première ligne', stdin: '3\n2\n4 5\n1 2\n8 9\n1', expected: '9' },
      { label: 'Dernière ligne', stdin: '3\n2\n4 5\n1 2\n8 9\n3', expected: '17' },
      { label: 'Avec négatifs', stdin: '2\n3\n-5 2 3\n1 1 1\n1', expected: '0' }
    ],
    solution: `Algorithme SommeLigne
Variable L, C, i, j, k, somme : Entier
Début
  Lire L, C
  Tableau M[1..L][1..C] : Entiers
  Pour i De 1 À L Faire
    Pour j De 1 À C Faire
      Lire M[i][j]
    FinPour
  FinPour
  Lire k
  somme ← 0
  Pour j De 1 À C Faire
    somme ← somme + M[k][j]
  FinPour
  Écrire somme
Fin
`,
    takeaway: 'Pour parcourir une seule ligne k d’une matrice, on fixe le premier indice à k et on fait varier la colonne j de 1 à C.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'algo-c8-e1',
    title: 'Somme d’une matrice',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.tableau2d'],
      format: 'Éditeur pseudo-code',
      context: 'Vous totalisez l’ensemble des valeurs numériques d’une grille rectangulaire à L lignes et C colonnes.',
      given: 'Un entier L (lignes), un entier C (colonnes), puis L lignes de C entiers séparés par des espaces.',
      expected: 'Additionnez tous les éléments de M[1..L][1..C] par un double parcours lignes puis colonnes, puis écrivez la somme totale.',
      example: 'Pour la matrice 2 × 3 [[1, 2, 3], [4, 5, 6]], la somme vaut 21. Ce cas voisin n’est pas celui évalué.',
      success: 'La somme exacte de tous les éléments, y compris avec une seule ligne ou des valeurs négatives.',
      hints: [
        'Initialisez un unique accumulateur somme ← 0 avant les deux boucles imbriquées.',
        'La boucle externe parcourt les lignes (1 à L) et la boucle interne parcourt les colonnes (1 à C) en ajoutant M[i][j].'
      ]
    },
    starter: `Algorithme SommeMatrice
Variable L, C, i, j, somme : Entier
Début
  Lire L, C
  Tableau M[1..L][1..C] : Entiers
  Pour i De 1 À L Faire
    Pour j De 1 À C Faire
      Lire M[i][j]
    FinPour
  FinPour
  // À compléter : additionner tous les éléments de M[1..L][1..C] et écrire la somme.
Fin
`,
    examples: [
      { stdin: '2\n3\n1 2 3\n4 5 6', expected: '21', note: '1 + 2 + 3 + 4 + 5 + 6 = 21.' }
    ],
    tests: [
      { label: 'Une ligne', stdin: '1\n4\n5 10 15 20', expected: '50' },
      { label: 'Négatifs', stdin: '2\n2\n-1 1\n2 -2', expected: '0' },
      { label: 'Matrice trois par trois', stdin: '3\n3\n1 1 1\n1 1 1\n1 1 1', expected: '9' }
    ],
    solution: `Algorithme SommeMatrice
Variable L, C, i, j, somme : Entier
Début
  Lire L, C
  Tableau M[1..L][1..C] : Entiers
  Pour i De 1 À L Faire
    Pour j De 1 À C Faire
      Lire M[i][j]
    FinPour
  FinPour
  somme ← 0
  Pour i De 1 À L Faire
    Pour j De 1 À C Faire
      somme ← somme + M[i][j]
    FinPour
  FinPour
  Écrire somme
Fin
`,
    takeaway: 'Le schéma classique pour parcourir une matrice M[1..L][1..C] imbrique une boucle sur les lignes i et une boucle sur les colonnes j.'
  }),

  entry({
    id: 'algo-c8-e7',
    title: 'Indexation et longueur d’une chaîne de caractères',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.chaine-parcours', 'kw.longueur'],
      format: 'Saisie de trace',
      context: 'Dans l’interpréteur du cours, les caractères d’une Chaîne sont indexés de 0 à Longueur(mot) − 1. Vous vérifiez les indices sur un mot concret avant de programmer.',
      given: 'Soit mot ← "ALGO2026" :\nCas 1 : valeur renvoyée par Longueur(mot).\nCas 2 : indice du dernier caractère de mot.\nCas 3 : caractère obtenu par mot[2].',
      expected: 'Cas 1 et 2 : entiers. Cas 3 : une seule lettre majuscule (sans guillemets).',
      example: 'Pour mot ← "CODE", Longueur(mot) vaut 4, mot[0] vaut C et le dernier caractère est à l’indice 3 (E). Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois valeurs exactes.',
      hints: [
        'L’indexation d’une Chaîne démarre à 0 : mot[0] est le 1er caractère, mot[1] le 2e, etc.',
        'L’indice du dernier caractère vaut toujours Longueur(mot) − 1.'
      ]
    },
    starter: grid('algo-c8-e7', 'Indices dans une chaîne', [
      { label: 'Longueur("ALGO2026")', data: ['Nombre de caractères :'], widget: 'number' },
      { label: 'Indice du dernier caractère de "ALGO2026"', data: ['Indice :'], widget: 'number' },
      { label: 'Caractère mot[2] dans "ALGO2026"', data: ['Caractère (sans guillemets) :'], widget: 'text' }
    ]),
    examples: [{ stdin: 'Pour "CODE" : longueur 4, dernier indice 3, mot[0] = C.', expected: '4' }],
    tests: [
      { label: 'Longueur', stdin: 'cas:1', expected: '8', mode: 'exact' },
      { label: 'Dernier indice', stdin: 'cas:2', expected: '7', mode: 'exact' },
      { label: 'Caractère d’indice 2', stdin: 'cas:3', expected: 'G', mode: 'exact' }
    ],
    solution: gridSolution(['8', '7', 'G']),
    takeaway: 'Une chaîne de longueur L a ses caractères aux indices 0, 1, …, L − 1 dans l’interpréteur.'
  }),

  entry({
    id: 'algo-c8-e8',
    title: 'Compter un caractère dans un mot',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.chaine-parcours', 'kw.longueur'],
      format: 'Éditeur pseudo-code',
      context: 'Un analyseur de texte compte combien de fois une lettre donnée apparaît dans un mot.',
      given: 'Un mot (sans espace) sur la première ligne, puis un caractère cible sur la seconde ligne.',
      expected: 'Parcourez mot de l’indice 0 à Longueur(mot) − 1, comptez les occurrences exactes de cible (sensible à la casse), puis écrivez ce nombre.',
      example: 'Dans « ananas », la lettre « a » apparaît 3 fois : le programme écrit 3. Ce cas voisin n’est pas celui évalué.',
      success: 'Le nombre exact d’occurrences (y compris 0 si la lettre est absente).',
      hints: [
        'Initialisez un compteur à 0 avant la boucle Pour sur les indices de 0 à Longueur(mot) − 1.',
        'Comparez chaque caractère mot[i] à cible avec un test Si.'
      ]
    },
    starter: `Algorithme CompterCaractere
Variable mot, cible : Chaîne
Variable i, compteur : Entier
Début
  Lire mot
  Lire cible
  // À compléter : compter combien de fois cible apparaît dans mot, puis écrire compteur.
Fin
`,
    examples: [
      { stdin: 'ananas\na', expected: '3', note: 'Trois lettres a dans ananas.' }
    ],
    tests: [
      { label: 'Absent', stdin: 'bonjour\nz', expected: '0' },
      { label: 'Toutes identiques', stdin: 'aaaa\na', expected: '4' },
      { label: 'Un seul caractère', stdin: 'x\nx', expected: '1' }
    ],
    solution: `Algorithme CompterCaractere
Variable mot, cible : Chaîne
Variable i, compteur : Entier
Début
  Lire mot
  Lire cible
  compteur ← 0
  Pour i De 0 À Longueur(mot) - 1 Faire
    Si mot[i] = cible Alors
      compteur ← compteur + 1
    FinSi
  FinPour
  Écrire compteur
Fin
`,
    takeaway: 'Parcourir une chaîne de 0 à Longueur(mot) − 1 permet de compter, filtrer ou rechercher un caractère comme dans un tableau.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'algo-c8-e2',
    title: 'Diagonale d’une matrice carrée',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['kw.tableau2d', 'concept.matrice-diagonale'],
      format: 'Éditeur pseudo-code',
      context: 'Sur une grille carrée d’ordre n, vous calculez en un seul parcours la somme des deux diagonales sans double boucle inutile.',
      given: 'Un entier n ≥ 1, puis n lignes de n entiers séparés par des espaces.',
      expected: 'Remplissez Tableau M[1..n][1..n] : Entiers, calculez la somme de la diagonale principale puis celle de l’anti-diagonale en une seule boucle, et écrivez ces deux sommes sur deux lignes.',
      example: 'Pour la matrice 3 × 3 [[1, 2, 3], [4, 5, 6], [7, 8, 9]], la diagonale vaut 15 (1+5+9) et l’anti-diagonale vaut 15 (3+5+7). Ce cas voisin n’est pas celui évalué.',
      success: 'Les deux sommes exactes sur deux lignes (y compris pour n = 1 où la cellule unique appartient aux deux diagonales).',
      hints: [
        'Déclarez et lisez d’abord la matrice M[1..n][1..n] avec deux boucles imbriquées de 1 à n.',
        'Une seule boucle sur i de 1 à n suffit ensuite : la diagonale principale est en (i, i) et la colonne de l’anti-diagonale décroît de n à 1 quand i croît de 1 à n.'
      ]
    },
    starter: `Algorithme DiagonalesMatrice
Variable n : Entier
// À compléter : déclarer M[1..n][1..n], la lire, calculer les sommes des deux diagonales et les écrire.
Début
  Lire n
Fin
`,
    examples: [
      { stdin: '3\n1 2 3\n4 5 6\n7 8 9', expected: '15\n15', note: 'Diagonale 1 + 5 + 9 ; anti-diagonale 3 + 5 + 7.' }
    ],
    tests: [
      { label: 'Une seule cellule', stdin: '1\n4', expected: '4\n4' },
      { label: 'Deux par deux', stdin: '2\n1 2\n3 4', expected: '5\n5' },
      { label: 'Diagonales différentes', stdin: '2\n9 1\n1 9', expected: '18\n2' }
    ],
    solution: `Algorithme DiagonalesMatrice
Variable n, i, j, diag, anti : Entier
Début
  Lire n
  Tableau M[1..n][1..n] : Entiers
  Pour i De 1 À n Faire
    Pour j De 1 À n Faire
      Lire M[i][j]
    FinPour
  FinPour
  diag ← 0
  anti ← 0
  Pour i De 1 À n Faire
    diag ← diag + M[i][i]
    anti ← anti + M[i][n + 1 - i]
  FinPour
  Écrire diag
  Écrire anti
Fin
`,
    takeaway: 'En base 1, les deux diagonales d’une matrice carrée n × n se calculent en une seule boucle : M[i][i] et M[i][n + 1 - i].'
  }),

  entry({
    id: 'algo-c8-e3',
    title: 'Inverser une chaîne sans découpage automatique',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['concept.chaine-parcours', 'kw.longueur'],
      format: 'Éditeur pseudo-code',
      context: 'Les chaînes étant immuables, vous reconstruisez un mot à l’envers caractère par caractère par concaténation.',
      given: 'Un mot non vide (sans espace) lu sur une ligne.',
      expected: 'Partez d’une chaîne vide et ajoutez les caractères de mot du dernier (indice Longueur(mot) − 1) au premier (indice 0), puis écrivez la chaîne inversée.',
      example: 'Pour « bonjour », le programme écrit « ruojnob ». Ce cas voisin n’est pas celui évalué.',
      success: 'Le mot inversé exact, y compris pour un mot d’une seule lettre ou un palindrome.',
      hints: [
        'Initialisez une chaîne accumulateur vide "" avant la boucle.',
        'Parcourez les indices à rebours avec un pas de −1 depuis le dernier caractère jusqu’à 0, en concaténant chaque caractère lu.'
      ]
    },
    starter: `Algorithme InverserChaine
Variable mot : Chaîne
// À compléter : déclarer les variables utiles, reconstruire le mot à l'envers et l'écrire.
Début
  Lire mot
Fin
`,
    examples: [
      { stdin: 'bonjour', expected: 'ruojnob', note: 'Le mot lu de droite à gauche.' }
    ],
    tests: [
      { label: 'Un seul caractère', stdin: 'a', expected: 'a' },
      { label: 'Palindrome', stdin: 'kayak', expected: 'kayak' },
      { label: 'Mot long', stdin: 'algorithmique', expected: 'euqimhtirogla' }
    ],
    solution: `Algorithme InverserChaine
Variable mot, inverse : Chaîne
Variable i : Entier
Début
  Lire mot
  inverse ← ""
  Pour i De Longueur(mot) - 1 À 0 Pas -1 Faire
    inverse ← inverse + mot[i]
  FinPour
  Écrire inverse
Fin
`,
    takeaway: 'Une chaîne ne se modifie pas case par case : on la reconstruit dans une nouvelle variable par concaténation au fil d’une boucle.'
  })
];

const positioned = exercises.map((ex, idx) => ({ ...ex, position: idx + 1 }));
module.exports = [
  ...positioned.filter(ex => ex.language !== 'analyse'),
  ...positioned.filter(ex => ex.language === 'analyse')
];
