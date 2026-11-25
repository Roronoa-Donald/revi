'use strict';

/**
 * Exercices du chapitre 6 de « Algorithmique B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notation du cours uniquement (Décision 2) : Tableau T[1..n] : Entiers (base 1), Échanger T[i] et T[j],
 * Pour/De/À/Pas/FinPour, Si, SortirDeBoucle, ←, Écrire, Lire. Aucun Python, aucun Pascal.
 * Identifiants historiques conservés : algo-c6-e1 (F112), algo-c6-e2, algo-c6-e3 (F205).
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 6);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'algo-c6-e4',
    title: 'Lire les indices et bornes d’un tableau 1..n',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.tableau', 'concept.parcours-tableau'],
      format: 'Saisie numérique et menu fermé',
      context: 'Un tableau notes déclaré Tableau notes[1..5] : Entiers contient dans l’ordre les cinq valeurs 12, 8, 17, 14, 9. Vous vérifiez l’accès par indice en base 1.',
      given: 'Tableau notes[1..5] = [12, 8, 17, 14, 9] :\nCas 1 : que vaut notes[1] ?\nCas 2 : que vaut notes[4] ?\nCas 3 : quel est l’indice du dernier élément ?\nCas 4 : que se passe-t-il si on lit notes[0] ou notes[6] ?',
      expected: 'Cas 1 à 3 : saisissez l’entier exact. Cas 4 : choisissez le diagnostic correct.',
      example: 'Pour T[1..3] = [10, 20, 30], T[1] vaut 10 et le dernier indice vaut 3. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois entiers exacts et le comportement hors bornes.',
      hints: [
        'Avec Tableau T[1..n], le premier élément est en position 1 et le dernier en position n.',
        'Tout indice < 1 ou > n est hors des limites du tableau.'
      ]
    },
    starter: grid('algo-c6-e4', 'Indices en base 1', [
      { label: 'Valeur de notes[1]', data: ['notes[1..5] = [12, 8, 17, 14, 9]'], widget: 'number' },
      { label: 'Valeur de notes[4]', data: ['notes[1..5] = [12, 8, 17, 14, 9]'], widget: 'number' },
      { label: 'Indice du dernier élément', data: ['Pour Tableau notes[1..5], quel est le plus grand indice valide ?'], widget: 'number' },
      { label: 'Accès à notes[0] ou notes[6]', data: ['Que produit un accès hors de [1..5] ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Renvoie 0 automatiquement', 'Erreur d’indice hors limites', 'Lit le premier élément par défaut'] }) }
    ]),
    examples: [{ stdin: 'Pour T[1..3] = [10, 20, 30], T[1] vaut 10.', expected: '10' }],
    tests: [
      { label: 'Premier élément', stdin: 'cas:1', expected: '12', mode: 'exact' },
      { label: 'Quatrième élément', stdin: 'cas:2', expected: '14', mode: 'exact' },
      { label: 'Dernier indice', stdin: 'cas:3', expected: '5', mode: 'exact' },
      { label: 'Hors limites', stdin: 'cas:4', expected: '2' }
    ],
    solution: gridSolution(['12', '14', '5', '2']),
    takeaway: 'Un tableau T[1..n] s’indexe de 1 (premier élément) à n (dernier élément) ; tout autre indice provoque une erreur.'
  }),

  entry({
    id: 'algo-c6-e5',
    title: 'Tracer Échanger et la recherche séquentielle',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.echanger', 'concept.recherche-sequentielle'],
      format: 'Saisie numérique',
      context: 'Vous vérifiez l’effet de Échanger sur deux cases d’un tableau et le résultat d’une recherche séquentielle avec doublons.',
      given: 'Soit T[1..5] = [15, 7, 22, 7, 30].\nCas 1 : après Échanger T[1] et T[5], que vaut T[1] ?\nCas 2 : quelle position renvoie la recherche séquentielle de la première occurrence de 7 ?\nCas 3 : combien de comparaisons faut-il au maximum pour conclure qu’une valeur est absente d’un tableau de 5 cases ?',
      expected: 'Pour chaque cas, saisissez l’entier exact.',
      example: 'Dans [4, 9, 4], la première occurrence de 4 est en position 1. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois entiers exacts.',
      hints: [
        'Échanger T[1] et T[5] permute le contenu des cases 1 et 5 sans modifier les autres.',
        'La recherche séquentielle s’arrête dès la première correspondance ; si la cible est absente, il faut avoir vérifié toutes les cases.'
      ]
    },
    starter: grid('algo-c6-e5', 'Échanger et recherche séquentielle', [
      { label: 'Valeur de T[1] après Échanger T[1] et T[5]', data: ['Départ : T[1..5] = [15, 7, 22, 7, 30]'], widget: 'number' },
      { label: 'Position de la 1re occurrence de 7', data: ['Dans T[1..5] = [15, 7, 22, 7, 30] (indices 1..5)'], widget: 'number' },
      { label: 'Comparaisons dans le pire cas (cible absente)', data: ['Tableau de 5 éléments : combien de cases faut-il tester ?'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Dans [4, 9, 4], 4 apparaît en premier en position 1.', expected: '1' }],
    tests: [
      { label: 'Après échange', stdin: 'cas:1', expected: '30', mode: 'exact' },
      { label: 'Première occurrence', stdin: 'cas:2', expected: '2', mode: 'exact' },
      { label: 'Pire cas absent', stdin: 'cas:3', expected: '5', mode: 'exact' }
    ],
    solution: gridSolution(['30', '2', '5']),
    takeaway: 'Échanger permute deux cases en une instruction ; la recherche séquentielle examine jusqu’à n cases si la cible est absente.'
  }),

  entry({
    id: 'algo-c6-e6',
    title: 'Afficher un tableau à l’envers',
    language: 'algo',
    contract: {
      level: 'guidé',
      notions: ['kw.tableau', 'concept.parcours-tableau'],
      format: 'Éditeur pseudo-code',
      context: 'Un historique de mesures a été saisi du plus ancien au plus récent dans un tableau ; vous l’affichez dans l’ordre inverse.',
      given: 'Un entier n ≥ 1 sur une première ligne, suivi de n entiers (un par ligne).',
      expected: 'Stockez les n entiers dans Tableau T[1..n] : Entiers, puis affichez-les du dernier au premier (de n à 1), un entier par ligne.',
      example: 'Pour n = 3 et les valeurs 10, 20, 30, le programme écrit 30, puis 20, puis 10. Ce cas voisin n’est pas celui évalué.',
      success: 'Les n valeurs affichées exactement en ordre inverse, une par ligne.',
      hints: [
        'Le tableau T[1..n] est déjà déclaré et rempli dans le squelette : il ne reste qu’à écrire la boucle d’affichage.',
        'Utilisez une boucle Pour qui démarre à n et descend jusqu’à 1 avec un pas négatif.'
      ]
    },
    starter: `Algorithme TableauInverse
Variable n, i : Entier
Début
  Lire n
  Tableau T[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire T[i]
  FinPour
  // À compléter : afficher T[n], T[n-1], ..., T[1], un par ligne.
Fin
`,
    examples: [
      { stdin: '3\n10\n20\n30', expected: '30\n20\n10', note: 'De l’indice 3 à l’indice 1.' }
    ],
    tests: [
      { label: 'Un élément', stdin: '1\n42', expected: '42' },
      { label: 'Quatre éléments', stdin: '4\n5\n2\n9\n1', expected: '1\n9\n2\n5' },
      { label: 'Avec négatifs', stdin: '3\n-3\n0\n7', expected: '7\n0\n-3' }
    ],
    solution: `Algorithme TableauInverse
Variable n, i : Entier
Début
  Lire n
  Tableau T[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire T[i]
  FinPour
  Pour i De n À 1 Pas -1 Faire
    Écrire T[i]
  FinPour
Fin
`,
    takeaway: 'Pour i De n À 1 Pas -1 Faire parcourt un tableau T[1..n] de la fin vers le début.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'algo-c6-e7',
    title: 'Compter les notes au-dessus de la moyenne',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.tableau', 'concept.parcours-tableau'],
      format: 'Éditeur pseudo-code',
      context: 'Un enseignant saisit les n notes d’un devoir dans un tableau et veut savoir combien d’étudiants ont obtenu au moins 10.',
      given: 'Un entier n ≥ 1, puis n entiers (les notes sur 20), un par ligne.',
      expected: 'Remplissez Tableau notes[1..n] : Entiers, comptez combien de cases valent au moins 10, puis écrivez ce total.',
      example: 'Pour 4 notes (8, 12, 10, 15), trois notes valent au moins 10 : le programme écrit 3. Ce cas voisin n’est pas celui évalué.',
      success: 'Le nombre exact d’éléments >= 10 (y compris 0 si aucun).',
      hints: [
        'Initialisez un compteur admis à 0 avant la boucle de parcours.',
        'À chaque tour de 1 à n, comparez la valeur de la case notes[i] au seuil 10 avant d’incrémenter le compteur.'
      ]
    },
    starter: `Algorithme CompterAdmis
Variable n, i, admis : Entier
Début
  Lire n
  Tableau notes[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire notes[i]
  FinPour
  // À compléter : compter combien de notes valent au moins 10 et écrire le résultat.
Fin
`,
    examples: [
      { stdin: '4\n8\n12\n10\n15', expected: '3', note: '12, 10 et 15 valent au moins 10.' }
    ],
    tests: [
      { label: 'Aucun admis', stdin: '3\n4\n9\n7', expected: '0' },
      { label: 'Tous admis', stdin: '3\n10\n14\n20', expected: '3' },
      { label: 'Un seul élément (10)', stdin: '1\n10', expected: '1' }
    ],
    solution: `Algorithme CompterAdmis
Variable n, i, admis : Entier
Début
  Lire n
  Tableau notes[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire notes[i]
  FinPour
  admis ← 0
  Pour i De 1 À n Faire
    Si notes[i] >= 10 Alors
      admis ← admis + 1
    FinSi
  FinPour
  Écrire admis
Fin
`,
    takeaway: 'Un parcours filtré combine Pour i De 1 À n, Si T[i] >= seuil et un compteur initialisé à 0.'
  }),

  entry({
    id: 'algo-c6-e1',
    title: 'Somme et maximum d’un tableau',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.tableau', 'concept.parcours-tableau'],
      format: 'Éditeur pseudo-code',
      context: 'Vous analysez une série de relevés stockés dans un tableau non vide pour obtenir en un seul parcours leur somme et leur plus grande valeur.',
      given: 'Un entier n ≥ 1 (le tableau contient donc au moins une valeur), suivi de n entiers, un par ligne.',
      expected: 'Calculez en un seul parcours la somme et le maximum de T[1..n] (le maximum part du premier élément T[1], jamais de zéro), puis écrivez la somme sur la première ligne et le maximum sur la seconde.',
      example: 'Pour 5 valeurs (12, 15, 14, 9, 18), la somme vaut 68 et le maximum vaut 18 : le programme écrit 68 puis 18. Ce cas voisin n’est pas celui évalué.',
      success: 'Deux lignes exactes (somme puis maximum), y compris lorsque toutes les valeurs sont négatives ou qu’il n’y a qu’un seul élément.',
      hints: [
        'Initialisez somme à 0 et maximum au premier élément T[1] (jamais à 0, sinon des valeurs toutes négatives donneraient un faux maximum 0).',
        'Dans la même boucle de 1 à n, ajoutez T[i] à somme et mettez à jour maximum dès que T[i] le dépasse strictement.'
      ]
    },
    starter: `Algorithme SommeEtMax
Variable n, i, somme, maximum : Entier
Début
  Lire n
  Tableau T[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire T[i]
  FinPour
  // À compléter : un seul parcours pour la somme ET le maximum
  // (le maximum part du premier élément, jamais de zéro).
Fin
`,
    examples: [
      { stdin: '5\n12\n15\n14\n9\n18', expected: '68\n18', note: 'Somme 68, maximum 18.' }
    ],
    tests: [
      { label: 'Trois éléments', stdin: '3\n1\n2\n3', expected: '6\n3' },
      { label: 'Un seul élément', stdin: '1\n7', expected: '7\n7' },
      { label: 'Un seul négatif', stdin: '1\n-9', expected: '-9\n-9' },
      { label: 'Tous négatifs', stdin: '4\n-1\n-2\n-3\n-4', expected: '-10\n-1' }
    ],
    solution: `Algorithme SommeEtMax
Variable n, i, somme, maximum : Entier
Début
  Lire n
  Tableau T[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire T[i]
  FinPour
  somme ← 0
  maximum ← T[1]
  Pour i De 1 À n Faire
    somme ← somme + T[i]
    Si T[i] > maximum Alors
      maximum ← T[i]
    FinSi
  FinPour
  Écrire somme
  Écrire maximum
Fin
`,
    takeaway: 'Initialiser maximum ← T[1] (jamais 0) garantit un résultat exact même si tous les éléments sont négatifs.'
  }),

  entry({
    id: 'algo-c6-e2',
    title: 'Recherche séquentielle',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.tableau', 'concept.recherche-sequentielle', 'kw.sortir'],
      format: 'Éditeur pseudo-code',
      context: 'Un carnet d’identifiants non trié doit retrouver la première position où apparaît une valeur cible.',
      given: 'Un entier n ≥ 1, puis n entiers (un par ligne), puis une valeur cible sur la dernière ligne.',
      expected: 'Parcourez T[1..n] du début à la fin ; dès que T[i] = cible, mémorisez i et quittez la boucle avec SortirDeBoucle. Écrivez la position trouvée (entre 1 et n), ou « absent » si la cible ne figure pas dans le tableau.',
      example: 'Pour [14, 25, 31, 25, 9] et cible 25, la première occurrence est en position 2 : le programme écrit 2. Ce cas voisin n’est pas celui évalué.',
      success: 'La position exacte (1..n) de la première occurrence, ou le mot « absent ».',
      hints: [
        'Utilisez une valeur sentinelle position ← 0 avant la boucle : comme les indices valides partent de 1, 0 signifie « non trouvé ».',
        'Dès qu’une case égale cible, enregistrez son indice et interrompez la boucle pour préserver la première occurrence.',
        'Ce n’est qu’après la boucle que vous décidez d’écrire « absent » ou la position trouvée.'
      ]
    },
    starter: `Algorithme RechercheSequentielle
Variable n, i, cible, position : Entier
Début
  Lire n
  Tableau T[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire T[i]
  FinPour
  Lire cible
  // À compléter : chercher la première occurrence de cible dans T[1..n], écrire sa position ou "absent".
Fin
`,
    examples: [
      { stdin: '5\n14\n25\n31\n25\n9\n25', expected: '2', note: 'La cible 25 apparaît d’abord en position 2.' }
    ],
    tests: [
      { label: 'Premier élément', stdin: '3\n7\n8\n9\n7', expected: '1' },
      { label: 'Doublons (première occurrence)', stdin: '4\n5\n8\n8\n2\n8', expected: '2' },
      { label: 'Absent', stdin: '4\n1\n2\n3\n4\n9', expected: 'absent' },
      { label: 'Dernier élément', stdin: '3\n5\n6\n7\n7', expected: '3' }
    ],
    solution: `Algorithme RechercheSequentielle
Variable n, i, cible, position : Entier
Début
  Lire n
  Tableau T[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire T[i]
  FinPour
  Lire cible
  position ← 0
  Pour i De 1 À n Faire
    Si T[i] = cible Alors
      position ← i
      SortirDeBoucle
    FinSi
  FinPour
  Si position = 0 Alors
    Écrire "absent"
  Sinon
    Écrire position
  FinSi
Fin
`,
    takeaway: 'En base 1, la sentinelle position ← 0 distingue proprement « non trouvé » de tout indice valide (1..n) ; SortirDeBoucle garantit la première occurrence.'
  }),

  entry({
    id: 'algo-c6-e8',
    title: 'Tracer deux passes du tri par sélection',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.tri-selection', 'kw.echanger'],
      format: 'Champ numérique et menus fermés',
      context: 'Avant d’écrire le tri par sélection complet, vous suivez à la main l’état du tableau T[1..4] = [6, 5, 2, 1] lors des deux premières passes.',
      given: 'Tableau de départ T[1..4] = [6, 5, 2, 1] :\nCas 1 : indice imin du minimum trouvé lors de la passe 1 (depart = 1).\nCas 2 : contenu complet du tableau après l’échange de la passe 1.\nCas 3 : contenu complet du tableau après la passe 2 (depart = 2).',
      expected: 'Cas 1 : saisissez le nombre seul (entre 1 et 4). Cas 2 et Cas 3 : choisissez l’état du tableau dans la liste.',
      example: 'Sur [4, 1, 3], la passe 1 trouve le minimum 1 à l’indice 2 et échange T[1] et T[2], donnant [1, 4, 3]. Ce cas voisin n’est pas celui évalué.',
      success: 'L’indice imin exact et les deux états successifs du tableau.',
      hints: [
        'Passe 1 : parcourez les indices de 1 à 4 pour repérer l’indice imin du plus petit élément, puis échangez T[1] et T[imin].',
        'Passe 2 : repartez du tableau obtenu après la passe 1, cherchez le minimum dans [2..4], puis échangez-le avec T[2].'
      ]
    },
    starter: grid('algo-c6-e8', 'Trace du tri par sélection', [
      { label: 'Passe 1 : indice imin du minimum dans [6, 5, 2, 1]', data: ['Saisissez le nombre seul (entre 1 et 4) :'], widget: 'number' },
      {
        label: 'Tableau après échange de la passe 1',
        data: ['Choisissez l’état du tableau après échange de T[1] et T[imin] :'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            '[1, 6, 5, 2]',
            '[1, 5, 2, 6]',
            '[5, 6, 2, 1]',
            '[1, 2, 5, 6]'
          ]
        })
      },
      {
        label: 'Tableau après la passe 2 (depart = 2)',
        data: ['Choisissez l’état du tableau après la passe 2 :'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            '[1, 5, 2, 6]',
            '[1, 2, 6, 5]',
            '[1, 2, 5, 6]',
            '[2, 1, 5, 6]'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Sur [4, 1, 3], après la passe 1 : [1, 4, 3].', expected: '[1, 4, 3]' }],
    tests: [
      { label: 'Indice imin passe 1', stdin: 'cas:1', expected: '4', mode: 'exact' },
      { label: 'État après passe 1', stdin: 'cas:2', expected: '2' },
      { label: 'État après passe 2', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['4', '2', '3']),
    takeaway: 'À chaque passe depart, le tri par sélection place définitivement le minimum de [depart..n] en T[depart] par un seul échange.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'algo-c6-e3',
    title: 'Tri par sélection',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['kw.tableau', 'concept.tri-selection', 'kw.echanger'],
      format: 'Éditeur pseudo-code',
      context: 'Vous triez un tableau d’entiers en ordre croissant par la méthode du tri par sélection : à chaque étape, placer le minimum de la partie non triée à sa position définitive.',
      given: 'Un entier n ≥ 1, puis n entiers (un par ligne).',
      expected: 'Triez T[1..n] en ordre croissant par sélection (en utilisant Échanger T[depart] et T[imin]), puis écrivez les n valeurs triées sur une seule ligne, séparées par une espace.',
      example: 'Pour [5, 2, 8, 1, 9], le tableau trié s’affiche « 1 2 5 8 9 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Une ligne contenant les n entiers en ordre croissant séparés par une espace, y compris pour 2 éléments, tableau déjà trié, inversé ou avec doublons.',
      hints: [
        'Imbriquez deux boucles Pour : la boucle externe fait avancer la frontière depart de 1 jusqu’à l’avant-dernière case (n − 1).',
        'La boucle interne repère seulement l’indice du minimum dans la zone non triée ; l’unique échange a lieu juste après cette boucle.',
        'Pour afficher toutes les valeurs sur une seule ligne, utilisez Écrire … (sans saut de ligne) en ajoutant une espace avant chaque valeur à partir du 2e élément.'
      ]
    },
    starter: `Algorithme TriSelection
Variable n : Entier
// À compléter : déclarer les variables et Tableau T[1..n] : Entiers, lire les n valeurs, trier par sélection puis afficher sur une ligne.
Début
  Lire n
Fin
`,
    examples: [
      { stdin: '5\n5\n2\n8\n1\n9', expected: '1 2 5 8 9', note: 'Cinq valeurs triées : 1 2 5 8 9.' }
    ],
    tests: [
      { label: 'Un seul élément', stdin: '1\n42', expected: '42' },
      { label: 'Deux valeurs à échanger', stdin: '2\n5\n1', expected: '1 5' },
      { label: 'Déjà trié', stdin: '3\n1\n2\n3', expected: '1 2 3' },
      { label: 'Ordre inverse', stdin: '4\n4\n3\n2\n1', expected: '1 2 3 4' },
      { label: 'Doublons', stdin: '5\n3\n1\n3\n1\n2', expected: '1 1 2 3 3' }
    ],
    solution: `Algorithme TriSelection
Variable n, i, depart, imin : Entier
Début
  Lire n
  Tableau T[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire T[i]
  FinPour
  Pour depart De 1 À n - 1 Faire
    imin ← depart
    Pour i De depart + 1 À n Faire
      Si T[i] < T[imin] Alors
        imin ← i
      FinSi
    FinPour
    Échanger T[depart] et T[imin]
  FinPour
  Pour i De 1 À n Faire
    Si i > 1 Alors Écrire " " (sans saut de ligne)
    Écrire T[i] (sans saut de ligne)
  FinPour
  Écrire ""
Fin
`,
    takeaway: 'Le tri par sélection parcourt depart de 1 à n − 1, cherche imin dans [depart..n] et exécute Échanger T[depart] et T[imin].'
  })
];

const positioned = exercises.map((ex, idx) => ({ ...ex, position: idx + 1 }));
module.exports = [
  ...positioned.filter(ex => ex.language !== 'analyse'),
  ...positioned.filter(ex => ex.language === 'analyse')
];
