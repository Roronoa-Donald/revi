'use strict';

/**
 * Exercices du chapitre 4 de « Algorithmique B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notation du cours uniquement (Décision 2) : Pour/De/À/Pas/Faire/FinPour, Si, ←, Écrire, Lire.
 * Identifiants historiques algo-c4-e1, algo-c4-e2, algo-c4-e3 conservés avec leurs mêmes tâches.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 4);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'algo-c4-e4',
    title: 'Combien de tours fait une boucle Pour ?',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.pour'],
      format: 'Saisie numérique',
      context: 'Avant de lancer une boucle Pour, vous comptez à la main combien de fois son corps s’exécute, bornes comprises.',
      given: 'Quatre en-têtes de boucle :\nCas 1 : Pour i De 1 À 5 Faire\nCas 2 : Pour i De 3 À 8 Faire\nCas 3 : Pour i De 10 À 2 Pas -2 Faire\nCas 4 : Pour i De 5 À 2 Faire (pas par défaut +1)',
      expected: 'Pour chaque cas, saisissez le nombre exact de tours effectués.',
      example: 'Pour i De 2 À 4 Faire parcourt 2, 3, 4 : exactement 3 tours (4 − 2 + 1). Ce cas voisin n’est pas celui évalué.',
      success: 'Les quatre nombres de tours exacts, bornes et sens du pas pris en compte.',
      hints: [
        'Avec le pas par défaut +1 et debut ≤ fin, le nombre de tours vaut fin − debut + 1.',
        'Avec un pas négatif, listez les valeurs successives prises par le compteur jusqu’à la borne d’arrivée incluse.',
        'Comparez toujours la borne de départ à la borne d’arrivée par rapport au signe du pas avant d’entrer dans la boucle.'
      ]
    },
    starter: grid('algo-c4-e4', 'Compter les tours de Pour', [
      { label: 'Pour i De 1 À 5 Faire', data: ['Combien de tours sont effectués ?'], widget: 'number' },
      { label: 'Pour i De 3 À 8 Faire', data: ['Combien de tours sont effectués ?'], widget: 'number' },
      { label: 'Pour i De 10 À 2 Pas -2 Faire', data: ['Combien de tours sont effectués ?'], widget: 'number' },
      { label: 'Pour i De 5 À 2 Faire (pas +1)', data: ['Combien de tours sont effectués ?'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Pour i De 2 À 4 Faire effectue 3 tours.', expected: '3' }],
    tests: [
      { label: '1 à 5', stdin: 'cas:1', expected: '5', mode: 'exact' },
      { label: '3 à 8', stdin: 'cas:2', expected: '6', mode: 'exact' },
      { label: '10 à 2 pas -2', stdin: 'cas:3', expected: '5', mode: 'exact' },
      { label: '5 à 2 pas +1 (zéro tour)', stdin: 'cas:4', expected: '0', mode: 'exact' }
    ],
    solution: gridSolution(['5', '6', '5', '0']),
    takeaway: 'Les deux bornes de Pour sont incluses : de a à b (pas +1), il y a b − a + 1 tours (et 0 si a > b).'
  }),

  entry({
    id: 'algo-c4-e5',
    title: 'Tracer un accumulateur et des boucles imbriquées',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.accumulateur', 'concept.boucles-imbriquees'],
      format: 'Saisie numérique',
      context: 'Vous déroulez trois petites boucles à la main pour vérifier l’effet de l’initialisation d’un accumulateur et le nombre de tours d’une double boucle.',
      given: 'Cas 1 : s ← 0 ; Pour i De 1 À 4 Faire s ← s + i FinPour → valeur finale de s.\nCas 2 : p ← 0 ; Pour i De 1 À 4 Faire p ← p * i FinPour → valeur finale de p.\nCas 3 : c ← 0 ; Pour i De 1 À 3 Faire Pour j De 1 À 4 Faire c ← c + 1 FinPour FinPour → valeur finale de c.',
      expected: 'Pour chaque cas, saisissez l’entier final obtenu.',
      example: 'Pour s ← 0 ; Pour i De 1 À 3 Faire s ← s + i FinPour, s vaut 1 + 2 + 3 = 6. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois valeurs entières finales exactes.',
      hints: [
        'Cas 2 : calculez p * i dès le premier tour à partir de la valeur initiale donnée pour p.',
        'Cas 3 : la boucle interne (4 tours) s’exécute intégralement pour chacun des 3 tours de la boucle externe.'
      ]
    },
    starter: grid('algo-c4-e5', 'Tracer accumulateur et double boucle', [
      { label: 'Somme de 1 à 4 (s ← 0)', data: ['s ← 0 ; Pour i De 1 À 4 Faire s ← s + i FinPour — valeur finale de s :'], widget: 'number' },
      { label: 'Produit avec p ← 0', data: ['p ← 0 ; Pour i De 1 À 4 Faire p ← p * i FinPour — valeur finale de p :'], widget: 'number' },
      { label: 'Double boucle 3 × 4', data: ['c ← 0 ; Pour i De 1 À 3 Faire Pour j De 1 À 4 Faire c ← c + 1 FinPour FinPour — valeur finale de c :'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Somme de 1 à 3 : s = 6.', expected: '6' }],
    tests: [
      { label: 'Somme 1..4', stdin: 'cas:1', expected: '10', mode: 'exact' },
      { label: 'Produit absorbé par 0', stdin: 'cas:2', expected: '0', mode: 'exact' },
      { label: 'Double boucle 3×4', stdin: 'cas:3', expected: '12', mode: 'exact' }
    ],
    solution: gridSolution(['10', '0', '12']),
    takeaway: 'Une somme s’initialise à 0, un produit à 1 ; deux boucles imbriquées de m et n tours exécutent le corps m × n fois.'
  }),

  entry({
    id: 'algo-c4-e6',
    title: 'Afficher les entiers de 1 à n',
    language: 'algo',
    contract: {
      level: 'guidé',
      notions: ['kw.pour', 'kw.ecrire'],
      format: 'Éditeur pseudo-code',
      context: 'Vous écrivez votre première boucle Pour pour numéroter les lignes d’un bon de commande de 1 jusqu’à n.',
      given: 'Un entier n ≥ 1 lu sur une ligne.',
      expected: 'Affichez chaque entier de 1 à n, un nombre par ligne, à l’aide d’une boucle Pour.',
      example: 'Pour n = 3, le programme écrit 1, puis 2, puis 3 (une valeur par ligne). Ce cas voisin n’est pas celui évalué.',
      success: 'Exactement n lignes contenant les entiers consécutifs de 1 à n.',
      hints: [
        'Les variables n et i sont déjà déclarées ; il reste à écrire la boucle après Lire n.',
        'Écrivez Pour i De 1 À n Faire, Écrire i, puis FinPour.'
      ]
    },
    starter: `Algorithme Compter
Variables n, i : Entier
Début
  Lire(n)
  // À compléter : boucle Pour de 1 à n qui écrit i à chaque tour.
Fin
`,
    examples: [
      { stdin: '3', expected: '1\n2\n3', note: 'Les entiers de 1 à 3, un par ligne.' }
    ],
    tests: [
      { label: 'Un seul entier', stdin: '1', expected: '1' },
      { label: 'Six entiers', stdin: '6', expected: '1\n2\n3\n4\n5\n6' },
      { label: 'Sept entiers', stdin: '7', expected: '1\n2\n3\n4\n5\n6\n7' }
    ],
    solution: `Algorithme Compter
Variables n, i : Entier
Début
  Lire(n)
  Pour i ← 1 à n faire
    Écrire(i)
  Fin-Pour
Fin
`,
    takeaway: 'Pour i De 1 À n Faire parcourt exactement les entiers 1, 2, …, n en incrémentant i automatiquement.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'algo-c4-e1',
    title: 'Table de multiplication',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.pour', 'kw.ecrire'],
      format: 'Éditeur pseudo-code',
      context: 'Un outil d’entraînement au calcul mental affiche la table de multiplication complète d’un entier donné.',
      given: 'Un entier n lu sur une ligne.',
      expected: 'Affichez les dix produits de 1 à 10, une ligne par produit, exactement sous la forme « n x i = r ».',
      example: 'Pour n = 3, les premières lignes sont « 3 x 1 = 3 », « 3 x 2 = 6 », jusqu’à « 3 x 10 = 30 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Les dix lignes exactes de 1 à 10, avec les espaces autour de « x » et « = ».',
      hints: [
        'La boucle parcourt i de 1 à 10 inclus : Pour i De 1 À 10 Faire.',
        'Écrire concatène sans espace automatique : écrivez Écrire n, " x ", i, " = ", n * i.'
      ]
    },
    starter: `Algorithme TableMultiplication
Variables n, i : Entier
Début
  Lire(n)
  // À compléter : afficher les dix produits de 1 à 10 au format "n x i = r".
Fin
`,
    examples: [
      { stdin: '3', expected: '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30', note: 'La table de trois, de 1 à 10.' }
    ],
    tests: [
      { label: 'Table de 2', stdin: '2', expected: '2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n2 x 4 = 8\n2 x 5 = 10\n2 x 6 = 12\n2 x 7 = 14\n2 x 8 = 16\n2 x 9 = 18\n2 x 10 = 20' },
      { label: 'Table de 7', stdin: '7', expected: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70' },
      { label: 'Cas nul', stdin: '0', expected: '0 x 1 = 0\n0 x 2 = 0\n0 x 3 = 0\n0 x 4 = 0\n0 x 5 = 0\n0 x 6 = 0\n0 x 7 = 0\n0 x 8 = 0\n0 x 9 = 0\n0 x 10 = 0' }
    ],
    solution: `Algorithme TableMultiplication
Variables n, i : Entier
Début
  Lire(n)
  Pour i ← 1 à 10 faire
    Écrire(n, " x ", i, " = ", n * i)
  Fin-Pour
Fin
`,
    takeaway: 'La boucle Pour borne clairement les itérations quand le nombre de répétitions (ici 10) est connu d’avance.'
  }),

  entry({
    id: 'algo-c4-e2',
    title: 'Somme des entiers de 1 à n',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.pour', 'concept.accumulateur'],
      format: 'Éditeur pseudo-code',
      context: 'Vous calculez la somme cumulée des entiers naturels de 1 à n à l’aide d’un accumulateur dans une boucle Pour.',
      given: 'Un entier n ≥ 0 lu sur une ligne.',
      expected: 'Initialisez un accumulateur somme à 0, ajoutez chaque entier i de 1 à n dans une boucle Pour, puis écrivez somme.',
      example: 'Pour n = 10, 1 + 2 + … + 10 = 55 : le programme écrit 55. Ce cas voisin n’est pas celui évalué.',
      success: 'La somme exacte, y compris 0 lorsque n = 0.',
      hints: [
        'Initialisez somme ← 0 AVANT la boucle Pour.',
        'Dans la boucle Pour i De 1 À n Faire, mettez à jour somme ← somme + i.',
        'Lorsque n = 0, la boucle fait 0 tour et somme reste à 0.'
      ]
    },
    starter: `Algorithme SommeEntiers
Variables n, i, somme : Entier
Début
  Lire(n)
  // À compléter : initialiser somme, accumuler de 1 à n, puis écrire somme.
Fin
`,
    examples: [
      { stdin: '10', expected: '55', note: '1 + 2 + … + 10 = 55.' }
    ],
    tests: [
      { label: 'Cas nul', stdin: '0', expected: '0' },
      { label: 'Un seul terme', stdin: '1', expected: '1' },
      { label: 'Grande valeur', stdin: '100', expected: '5050' }
    ],
    solution: `Algorithme SommeEntiers
Variables n, i, somme : Entier
Début
  Lire(n)
  somme ← 0
  Pour i ← 1 à n faire
    somme ← somme + i
  Fin-Pour
  Écrire(somme)
Fin
`,
    takeaway: 'Toute boucle de sommation s’initialise à 0 avant Pour afin de conserver un résultat correct même si n = 0.'
  }),

  entry({
    id: 'algo-c4-e7',
    title: 'Compter les multiples de 3 entre 1 et n',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.pour', 'concept.accumulateur', 'kw.si', 'kw.div-mod'],
      format: 'Éditeur pseudo-code',
      context: 'Un inventaire contrôle combien de numéros de lot compris entre 1 et n sont divisibles par 3.',
      given: 'Un entier n ≥ 0 lu sur une ligne.',
      expected: 'Parcourez les entiers de 1 à n avec Pour, incrémentez un compteur chaque fois que i MOD 3 = 0, puis écrivez le compteur.',
      example: 'Pour n = 10, les multiples de 3 sont 3, 6 et 9 : le programme écrit 3. Ce cas voisin n’est pas celui évalué.',
      success: 'Le nombre exact de multiples de 3 compris entre 1 et n (0 si n < 3).',
      hints: [
        'Initialisez compteur ← 0 avant la boucle.',
        'À l’intérieur de Pour i De 1 À n Faire, testez Si i MOD 3 = 0 Alors compteur ← compteur + 1 FinSi.'
      ]
    },
    starter: `Algorithme CompterMultiples3
Variables n, i, compteur : Entier
Début
  Lire(n)
  // À compléter : compter combien d'entiers entre 1 et n sont multiples de 3.
Fin
`,
    examples: [
      { stdin: '10', expected: '3', note: '3, 6 et 9 : trois multiples de 3.' }
    ],
    tests: [
      { label: 'Aucun multiple (2)', stdin: '2', expected: '0' },
      { label: 'Borne exacte (9)', stdin: '9', expected: '3' },
      { label: 'Zéro', stdin: '0', expected: '0' },
      { label: 'Vingt', stdin: '20', expected: '6' }
    ],
    solution: `Algorithme CompterMultiples3
Variables n, i, compteur : Entier
Début
  Lire(n)
  compteur ← 0
  Pour i ← 1 à n faire
    Si i MOD 3 = 0 Alors
      compteur ← compteur + 1
    Fin-Si
  Fin-Pour
  Écrire(compteur)
Fin
`,
    takeaway: 'Un compteur filtré combine une boucle Pour, un test Si et un accumulateur incrémenté de 1.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'algo-c4-e3',
    title: 'Factorielle',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['kw.pour', 'concept.accumulateur'],
      format: 'Éditeur pseudo-code',
      context: 'En combinatoire, le nombre de façons d’ordonner n objets est la factorielle n! = 1 × 2 × … × n, avec la convention 0! = 1.',
      given: 'Un entier n (0 ≤ n ≤ 18) lu sur une ligne.',
      expected: 'Calculez n! dans une boucle Pour à l’aide d’un accumulateur multiplicatif, puis écrivez le résultat.',
      example: 'Pour n = 5, 1 × 2 × 3 × 4 × 5 = 120 : le programme écrit 120. Ce cas voisin n’est pas celui évalué.',
      success: 'La valeur exacte de n!, y compris 1 pour n = 0 et n = 1, jusqu’à n = 18.',
      hints: [
        'L’élément neutre de la multiplication est 1, jamais 0.',
        'Si produit ← 1 avant Pour i De 1 À n Faire, alors pour n = 0 la boucle fait 0 tour et produit vaut 1.'
      ]
    },
    starter: `Algorithme Factorielle
Variables n : Entier
// À compléter : déclarer les variables utiles, lire n, calculer n! avec Pour, écrire le résultat.
Début
  Lire(n)
Fin
`,
    examples: [
      { stdin: '5', expected: '120', note: '1 × 2 × 3 × 4 × 5 = 120.' }
    ],
    tests: [
      { label: 'Cas zéro', stdin: '0', expected: '1' },
      { label: 'Un', stdin: '1', expected: '1' },
      { label: 'Six', stdin: '6', expected: '720' },
      { label: 'Borne maximale', stdin: '18', expected: '6402373705728000' }
    ],
    solution: `Algorithme Factorielle
Variables n, i, produit : Entier
Début
  Lire(n)
  produit ← 1
  Pour i ← 1 à n faire
    produit ← produit * i
  Fin-Pour
  Écrire(produit)
Fin
`,
    takeaway: 'Un accumulateur multiplicatif s’initialise impérativement à 1, ce qui gère aussi naturellement le cas 0! = 1.'
  }),

  entry({
    id: 'algo-c4-e8',
    title: 'Dessiner un rectangle d’étoiles',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['kw.pour', 'concept.boucles-imbriquees'],
      format: 'Éditeur pseudo-code',
      context: 'Vous affichez une grille rectangulaire composée d’étoiles « * » à l’aide de deux boucles Pour imbriquées.',
      given: 'Deux entiers strictement positifs, un par ligne : L (nombre de lignes) et C (nombre de colonnes).',
      expected: 'Écrivez L lignes contenant chacune exactement C caractères « * » (sans espace entre les étoiles).',
      example: 'Pour L = 2 et C = 4, le programme écrit deux lignes de quatre étoiles : « **** » puis « **** ». Ce cas voisin n’est pas celui évalué.',
      success: 'Exactement L lignes de C étoiles chacune.',
      hints: [
        'La boucle externe parcourt les lignes (Pour i De 1 À L Faire) ; à chaque ligne, réinitialisez ligne ← "".',
        'La boucle interne (Pour j De 1 À C Faire) ajoute une étoile : ligne ← ligne + "*".',
        'Après la boucle interne, écrivez ligne avec Écrire ligne.'
      ]
    },
    starter: `Algorithme RectangleEtoiles
Variables L, C : Entier
// À compléter : lire L et C puis afficher L lignes de C étoiles avec deux boucles Pour imbriquées.
Début
  Lire(L)
  Lire(C)
Fin
`,
    examples: [
      { stdin: '2\n4', expected: '****\n****', note: '2 lignes de 4 étoiles.' }
    ],
    tests: [
      { label: 'Une seule étoile', stdin: '1\n1', expected: '*' },
      { label: 'Carré 3×3', stdin: '3\n3', expected: '***\n***\n***' },
      { label: 'Rectangle vertical 4×2', stdin: '4\n2', expected: '**\n**\n**\n**' }
    ],
    solution: `Algorithme RectangleEtoiles
Variables L, C, i, j : Entier
Variables ligne : Chaîne
Début
  Lire(L)
  Lire(C)
  Pour i ← 1 à L faire
    ligne ← ""
    Pour j ← 1 à C faire
      ligne ← ligne + "*"
    Fin-Pour
    Écrire(ligne)
  Fin-Pour
Fin
`,
    takeaway: 'Dans des boucles imbriquées, toute variable propre à une ligne (ici ligne ← "") doit être réinitialisée dans la boucle externe.'
  })
];

const positioned = exercises.map((ex, idx) => ({ ...ex, position: idx + 1 }));
module.exports = [
  ...positioned.filter(ex => ex.language !== 'analyse'),
  ...positioned.filter(ex => ex.language === 'analyse')
];
