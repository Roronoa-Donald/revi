'use strict';

/**
 * Exercices du chapitre 5 de « Algorithmique B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notation du cours uniquement (Décision 2) : TantQue/Faire/FinTantQue, Répéter/Jusqu'à, SortirDeBoucle, ←, Écrire, Lire.
 * Identifiants historiques conservés : algo-c5-e1, algo-c5-e2, algo-c5-e3 (Syracuse), et algo-c2-e3
 * (Somme des chiffres, déplacé du Ch.2 avec idChapter: 2 car il utilise TantQue).
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 5);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'algo-c5-e4',
    title: 'Choisir entre Pour, TantQue et Répéter…Jusqu’à',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.tantque', 'kw.repeter'],
      format: 'Menus fermés',
      context: 'Trois situations réelles exigent une répétition ; vous choisissez la boucle la plus adaptée avant d’écrire la moindre ligne.',
      given: 'Cas 1 : afficher les carrés des entiers de 1 à 20.\nCas 2 : additionner des achats saisis au clavier jusqu’à ce que le budget soit dépassé (le budget peut être déjà 0 au départ).\nCas 3 : demander un mot de passe au moins une fois et recommencer jusqu’à ce qu’il soit correct.',
      expected: 'Pour chaque cas, choisissez la structure de boucle la plus adaptée dans le menu.',
      example: 'Pour afficher 10 fois un titre, le nombre de tours est fixé d’avance : on choisit Pour. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois choix de boucle exacts.',
      hints: [
        'Si le nombre de tours est connu avant d’entrer dans la boucle, utilisez Pour.',
        'Si la boucle dépend d’une condition : demandez-vous si le corps peut ne jamais s’exécuter (test en entrée) ou s’il doit s’exécuter au moins une fois (test en sortie).'
      ]
    },
    starter: grid('algo-c5-e4', 'Choisir la bonne boucle', [
      { label: 'Carrés des entiers de 1 à 20', data: ['Quelle boucle choisir ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Pour', 'TantQue', 'Répéter…Jusqu’à'] }) },
      { label: 'Additionner jusqu’au budget (0 tour possible)', data: ['Quelle boucle choisir ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Pour', 'TantQue', 'Répéter…Jusqu’à'] }) },
      { label: 'Demander un mot de passe au moins une fois', data: ['Quelle boucle choisir ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Pour', 'TantQue', 'Répéter…Jusqu’à'] }) }
    ]),
    examples: [{ stdin: 'Afficher 10 fois un titre : Pour.', expected: 'Pour' }],
    tests: [
      { label: 'Bornes connues', stdin: 'cas:1', expected: '1' },
      { label: '0 tour possible', stdin: 'cas:2', expected: '2' },
      { label: 'Au moins 1 tour', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1', '2', '3']),
    takeaway: 'Pour = tours connus ; TantQue = 0 tour possible (continue tant que vrai) ; Répéter…Jusqu’à = ≥ 1 tour (s’arrête quand vrai).'
  }),

  entry({
    id: 'algo-c5-e5',
    title: 'Terminaison, boucle infinie et SortirDeBoucle',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.tantque', 'kw.repeter', 'concept.terminaison', 'kw.sortir'],
      format: 'Saisie de trace et menus fermés',
      context: 'Vous vérifiez avant exécution si une boucle se termine, quelle valeur finale elle produit et l’effet de SortirDeBoucle.',
      given: 'Cas 1 : n ← 3 ; TantQue n > 0 Faire n ← n - 1 FinTantQue → combien de tours ?\nCas 2 : n ← 0 ; Répéter n ← n + 2 Jusqu’à n >= 5 → valeur finale de n.\nCas 3 : x ← 5 ; TantQue x > 0 Faire x ← x + 1 FinTantQue → diagnostic.\nCas 4 : i ← 1 ; TantQue i <= 10 Faire Si i = 4 Alors SortirDeBoucle FinSi ; i ← i + 1 FinTantQue → valeur finale de i.',
      expected: 'Cas 1, 2 et 4 : saisissez l’entier exact. Cas 3 : choisissez le diagnostic correct.',
      example: 'Pour n ← 2 ; TantQue n > 0 Faire n ← n - 1 FinTantQue, n passe par 2, 1, 0 : exactement 2 tours. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois entiers exacts et le diagnostic de terminaison.',
      hints: [
        'Cas 2 : Répéter s’arrête dès que la condition après Jusqu’à devient vraie ; listez la valeur de n après chaque addition de 2.',
        'Cas 4 : dès que la condition du Si devient vraie, SortirDeBoucle quitte immédiatement la boucle avant d’exécuter l’instruction suivante.'
      ]
    },
    starter: grid('algo-c5-e5', 'Terminaison et SortirDeBoucle', [
      { label: 'Tours de TantQue n > 0 (départ n = 3)', data: ['Combien de tours sont effectués ?'], widget: 'number' },
      { label: 'Répéter n ← n + 2 Jusqu’à n >= 5 (départ n = 0)', data: ['Quelle est la valeur finale de n ?'], widget: 'number' },
      { label: 'Diagnostic sur x ← 5 ; TantQue x > 0 Faire x ← x + 1', data: ['Quel comportement observe-t-on ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['La boucle s’arrête après 5 tours', 'Boucle infinie : x s’éloigne de la borne 0', 'La boucle ne fait aucun tour'] }) },
      { label: 'Valeur de i après SortirDeBoucle quand i = 4', data: ['Quelle est la valeur finale de i ?'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Pour n = 2 et n ← n - 1 tant que n > 0, il y a 2 tours.', expected: '2' }],
    tests: [
      { label: 'Tours TantQue', stdin: 'cas:1', expected: '3', mode: 'exact' },
      { label: 'Sortie Répéter', stdin: 'cas:2', expected: '6', mode: 'exact' },
      { label: 'Boucle infinie', stdin: 'cas:3', expected: '2' },
      { label: 'SortirDeBoucle à 4', stdin: 'cas:4', expected: '4', mode: 'exact' }
    ],
    solution: gridSolution(['3', '6', '2', '4']),
    takeaway: 'Pour prouver qu’une boucle s’arrête, vérifiez qu’un entier progresse strictement vers la sortie ; SortirDeBoucle quitte la boucle aussitôt.'
  }),

  entry({
    id: 'algo-c5-e6',
    title: 'Compte à rebours avec TantQue',
    language: 'algo',
    contract: {
      level: 'guidé',
      notions: ['kw.tantque'],
      format: 'Éditeur pseudo-code',
      context: 'Un minuteur de lancement affiche le décompte d’un entier n jusqu’à 0 inclus à l’aide d’une boucle TantQue.',
      given: 'Un entier n ≥ 0 lu sur une ligne.',
      expected: 'À l’aide de TantQue n >= 0 Faire, écrivez la valeur de n puis diminuez n de 1 à chaque tour, jusqu’à afficher 0.',
      example: 'Pour n = 3, le programme écrit 3, 2, 1 puis 0 (une valeur par ligne). Ce cas voisin n’est pas celui évalué.',
      success: 'Exactement n + 1 lignes décroissantes de n jusqu’à 0.',
      hints: [
        'TantQue n >= 0 Faire : d’abord Écrire n, puis n ← n - 1.',
        'L’entier n diminue strictement de 1 à chaque tour : la boucle termine toujours en n + 1 tours.'
      ]
    },
    starter: `Algorithme CompteARebours
Variables n : Entier
Début
  Lire(n)
  // À compléter : boucle Tant-que affichant n jusqu'à 0 inclus.
Fin
`,
    examples: [
      { stdin: '3', expected: '3\n2\n1\n0', note: 'Décompte complet jusqu’à 0.' }
    ],
    tests: [
      { label: 'Départ à zéro', stdin: '0', expected: '0' },
      { label: 'Départ à un', stdin: '1', expected: '1\n0' },
      { label: 'Départ à cinq', stdin: '5', expected: '5\n4\n3\n2\n1\n0' }
    ],
    solution: `Algorithme CompteARebours
Variables n : Entier
Début
  Lire(n)
  Tant-que n >= 0 Faire
    Écrire(n)
    n ← n - 1
  Fin-Tantque
Fin
`,
    takeaway: 'Dans un TantQue, n’oubliez jamais l’instruction qui fait progresser la variable testée vers la sortie.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'algo-c5-e7',
    title: 'Saisie contrôlée avec Répéter…Jusqu’à',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.repeter'],
      format: 'Éditeur pseudo-code',
      context: 'Un programme de saisie de notes rejette toute valeur hors de l’intervalle [0 ; 20] et recommence jusqu’à obtenir une note valide.',
      given: 'Une suite d’entiers lus un par ligne ; au moins l’un d’eux est compris entre 0 et 20 inclus.',
      expected: 'À l’aide de Répéter…Jusqu’à, lisez les valeurs et comptez le nombre de saisies jusqu’à lire une note valide (0 ≤ note ≤ 20), puis écrivez sur une ligne la note retenue et le nombre de tentatives séparés par une espace.',
      example: 'Pour la suite -2, 25, 14, la troisième valeur est valide : le programme écrit « 14 3 ». Ce cas voisin n’est pas celui évalué.',
      success: 'La première note valide suivie du nombre total de tentatives effectuées.',
      hints: [
        'Initialisez essais ← 0 avant Répéter.',
        'Dans la boucle : Lire note puis essais ← essais + 1.',
        'La condition d’arrêt après Jusqu’à est note >= 0 ET note <= 20.'
      ]
    },
    starter: `Algorithme SaisieNote
Variables note, essais : Entier
Début
  // À compléter : répéter la lecture et compter les essais jusqu'à 0 <= note <= 20.
Fin
`,
    examples: [
      { stdin: '-2\n25\n14', expected: '14 3', note: 'Deux saisies invalides puis 14 au 3e essai.' }
    ],
    tests: [
      { label: 'Valide du premier coup', stdin: '12', expected: '12 1' },
      { label: 'Borne zéro', stdin: '-5\n0', expected: '0 2' },
      { label: 'Borne vingt', stdin: '21\n30\n-1\n20', expected: '20 4' }
    ],
    solution: `Algorithme SaisieNote
Variables note, essais : Entier
Début
  essais ← 0
  Répéter
    Lire(note)
    essais ← essais + 1
  Jusqu'à note >= 0 ET note <= 20
  Écrire(note, " ", essais)
Fin
`,
    takeaway: 'Répéter…Jusqu’à garantit au moins une saisie et s’arrête dès que la condition de validité devient vraie.'
  }),

  entry({
    id: 'algo-c5-e1',
    title: 'Somme jusqu’au seuil',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.tantque', 'concept.accumulateur'],
      format: 'Éditeur pseudo-code',
      context: 'On ajoute les entiers naturels successifs 1, 2, 3, … jusqu’à atteindre ou dépasser un objectif fixé.',
      given: 'Un entier seuil ≥ 0 lu sur une ligne.',
      expected: 'Tant que la somme est strictement inférieure au seuil, ajoutez l’entier suivant (1, 2, 3, …) ; écrivez ensuite la somme finale et le nombre de termes ajoutés, séparés par une espace.',
      example: 'Pour seuil = 10, 1 + 2 + 3 + 4 = 10 atteint le seuil en 4 termes : le programme écrit « 10 4 ». Ce cas voisin n’est pas celui évalué.',
      success: 'La somme finale et le nombre de termes, y compris « 0 0 » si seuil = 0.',
      hints: [
        'Initialisez somme ← 0 et terme ← 0 avant TantQue somme < seuil Faire.',
        'À chaque tour : terme ← terme + 1 puis somme ← somme + terme.',
        'Écrivez Écrire somme, " ", terme.'
      ]
    },
    starter: `Algorithme SommeSeuil
Variables seuil, somme, terme : Entier
Début
  Lire(seuil)
  // À compléter : ajouter 1, 2, 3... tant que somme < seuil, puis écrire somme et terme.
Fin
`,
    examples: [
      { stdin: '10', expected: '10 4', note: '1 + 2 + 3 + 4 = 10 en 4 termes.' }
    ],
    tests: [
      { label: 'Seuil nul', stdin: '0', expected: '0 0' },
      { label: 'Seuil un', stdin: '1', expected: '1 1' },
      { label: 'Dépassement', stdin: '12', expected: '15 5' }
    ],
    solution: `Algorithme SommeSeuil
Variables seuil, somme, terme : Entier
Début
  Lire(seuil)
  somme ← 0
  terme ← 0
  Tant-que somme < seuil Faire
    terme ← terme + 1
    somme ← somme + terme
  Fin-Tantque
  Écrire(somme, " ", terme)
Fin
`,
    takeaway: 'Quand le critère d’arrêt dépend d’un seuil dynamique (et que 0 tour est possible), TantQue s’impose.'
  }),

  entry({
    id: 'algo-c5-e2',
    title: 'Compter les chiffres',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.tantque', 'kw.div-mod'],
      format: 'Éditeur pseudo-code',
      context: 'Un module de formatage doit connaître le nombre de chiffres d’un entier positif ou nul sans le convertir en texte.',
      given: 'Un entier nombre ≥ 0 lu sur une ligne.',
      expected: 'Comptez le nombre de chiffres de nombre par divisions entières successives par 10 (avec 1 chiffre pour 0) et écrivez ce nombre.',
      example: 'Pour 4729 : 4729 → 472 → 47 → 4 (3 divisions à partir de 1 chiffre de base) : le programme écrit 4. Ce cas voisin n’est pas celui évalué.',
      success: 'Le nombre exact de chiffres, y compris 1 pour 0 et pour tout entier à un chiffre.',
      hints: [
        'Tout entier possède au moins un chiffre : initialisez chiffres ← 1.',
        'TantQue nombre >= 10 Faire : nombre ← nombre DIV 10 et chiffres ← chiffres + 1.'
      ]
    },
    starter: `Algorithme CompterChiffres
Variables nombre, chiffres : Entier
Début
  Lire(nombre)
  // À compléter : compter les chiffres par DIV 10 successifs (attention au cas 0).
Fin
`,
    examples: [
      { stdin: '4729', expected: '4', note: 'Quatre chiffres.' }
    ],
    tests: [
      { label: 'Zéro', stdin: '0', expected: '1' },
      { label: 'Un chiffre', stdin: '7', expected: '1' },
      { label: 'Six chiffres', stdin: '123456', expected: '6' }
    ],
    solution: `Algorithme CompterChiffres
Variables nombre, chiffres : Entier
Début
  Lire(nombre)
  chiffres ← 1
  Tant-que nombre >= 10 Faire
    nombre ← nombre DIV 10
    chiffres ← chiffres + 1
  Fin-Tantque
  Écrire(chiffres)
Fin
`,
    takeaway: 'Initialiser chiffres ← 1 et boucler TantQue nombre >= 10 (ou utiliser Répéter…Jusqu’à nombre = 0) traite 0 proprement.'
  }),

  entry({
    id: 'algo-c5-e8',
    title: 'Dérouler Syracuse à la main',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.syracuse', 'kw.tantque'],
      format: 'Saisie numérique',
      context: 'Avant de programmer la suite de Syracuse, vous calculez ses termes successifs à la main à partir de petits entiers strictement positifs.',
      given: 'Règle : pair → n DIV 2 ; impair → 3 × n + 1.\nCas 1 : partant de n = 5, valeur après 1 étape.\nCas 2 : partant de n = 5, nombre total d’étapes pour atteindre 1.\nCas 3 : partant de n = 1, nombre d’étapes pour atteindre 1.',
      expected: 'Pour chaque cas, saisissez l’entier exact.',
      example: 'Partant de n = 4 : 4 → 2 → 1, soit 2 étapes au total. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois entiers exacts.',
      hints: [
        'Testez d’abord la parité de chaque terme : pair → DIV 2, impair → 3 × n + 1, jusqu’à atteindre 1.',
        'Avant le premier tour de TantQue n ≠ 1 Faire, vérifiez si la condition est déjà fausse ou non.'
      ]
    },
    starter: grid('algo-c5-e8', 'Trace de Syracuse', [
      { label: 'Départ n = 5 : valeur après 1 étape', data: ['Quelle valeur obtient-on après la 1re transition ?'], widget: 'number' },
      { label: 'Départ n = 5 : nombre total d’étapes jusqu’à 1', data: ['Combien d’étapes au total ?'], widget: 'number' },
      { label: 'Départ n = 1 : nombre d’étapes', data: ['Combien d’étapes si n vaut déjà 1 ?'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Pour n = 4 : 4 → 2 → 1 (2 étapes).', expected: '2' }],
    tests: [
      { label: '1re étape depuis 5', stdin: 'cas:1', expected: '16', mode: 'exact' },
      { label: 'Total depuis 5', stdin: 'cas:2', expected: '5', mode: 'exact' },
      { label: 'Départ 1', stdin: 'cas:3', expected: '0', mode: 'exact' }
    ],
    solution: gridSolution(['16', '5', '0']),
    takeaway: 'Syracuse s’arrête en 0 étape pour n = 1 ; pour n = 5, 5 → 16 → 8 → 4 → 2 → 1 demande 5 étapes.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'algo-c2-e3',
    idChapter: 2, // Identifiant historique conservé ; déplacé au Ch.5 car la solution utilise TantQue (Décision 1).
    title: 'Somme des chiffres',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['kw.tantque', 'kw.div-mod', 'concept.accumulateur'],
      format: 'Éditeur pseudo-code',
      context: 'Une clé de contrôle additionne tous les chiffres d’un identifiant entier positif ou nul, quelle que soit sa longueur.',
      given: 'Un entier nombre ≥ 0 lu sur une ligne.',
      expected: 'Extrayez chaque chiffre à l’aide de MOD 10 et DIV 10 dans une boucle TantQue, puis écrivez la somme de tous ses chiffres.',
      example: 'Pour 4729, 4 + 7 + 2 + 9 = 22 : le programme écrit 22. Ce cas voisin n’est pas celui évalué.',
      success: 'La somme exacte des chiffres pour tout entier positif ou nul (0 donne 0).',
      hints: [
        'TantQue nombre > 0 Faire : ajoutez nombre MOD 10 à somme, puis décalez avec nombre ← nombre DIV 10.',
        'nombre diminue strictement à chaque tour et atteint 0 en un nombre fini d’étapes.'
      ]
    },
    starter: `Algorithme SommeChiffres
Variables nombre : Entier
// À compléter : lire nombre, additionner ses chiffres avec Tant-que, MOD 10 et DIV 10, puis écrire la somme.
Début
  Lire(nombre)
Fin
`,
    examples: [
      { stdin: '4729', expected: '22', note: '4 + 7 + 2 + 9 = 22.' }
    ],
    tests: [
      { label: 'Zéro', stdin: '0', expected: '0' },
      { label: 'Chiffres identiques', stdin: '999', expected: '27' },
      { label: 'Nombre plus long', stdin: '123456', expected: '21' }
    ],
    solution: `Algorithme SommeChiffres
Variables nombre, somme : Entier
Début
  Lire(nombre)
  somme ← 0
  Tant-que nombre > 0 Faire
    somme ← somme + nombre MOD 10
    nombre ← nombre DIV 10
  Fin-Tantque
  Écrire(somme)
Fin
`,
    takeaway: 'nombre MOD 10 isole le dernier chiffre et nombre DIV 10 le supprime jusqu’à atteindre 0.'
  }),

  entry({
    id: 'algo-c5-e3',
    title: 'Conjecture de Syracuse',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['kw.tantque', 'concept.syracuse', 'kw.si', 'kw.div-mod'],
      format: 'Éditeur pseudo-code',
      context: 'La suite de Syracuse part d’un entier strictement positif et transforme chaque terme jusqu’à atteindre 1, sans qu’on connaisse à l’avance le nombre d’étapes.',
      given: 'Un entier strictement positif valeur ≥ 1 lu sur une ligne.',
      expected: 'Tant que valeur ≠ 1, si valeur est pair divisez-le par 2 (DIV 2), sinon remplacez-le par 3 × valeur + 1 ; comptez et écrivez le nombre total d’étapes.',
      example: 'Pour 6 : 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 (8 étapes) : le programme écrit 8. Ce cas voisin n’est pas celui évalué.',
      success: 'Le nombre exact d’étapes pour tout entier valeur ≥ 1, y compris lorsque valeur vaut déjà 1.',
      hints: [
        'Prévoyez un compteur d’étapes initialisé avant la boucle conditionnelle TantQue.',
        'À chaque tour, distinguez le cas pair et le cas impair avec MOD 2, mettez à jour valeur, puis incrémentez le compteur d’étapes.'
      ]
    },
    starter: `Algorithme Syracuse
Variables valeur : Entier
// À compléter : lire valeur (>= 1), appliquer la règle tant que valeur ≠ 1 et écrire le nombre d'étapes.
Début
  Lire(valeur)
Fin
`,
    examples: [
      { stdin: '6', expected: '8', note: '6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 : huit étapes.' }
    ],
    tests: [
      { label: 'Déjà un', stdin: '1', expected: '0' },
      { label: 'Deux', stdin: '2', expected: '1' },
      { label: 'Vingt-sept', stdin: '27', expected: '111' }
    ],
    solution: `Algorithme Syracuse
Variables valeur, etapes : Entier
Début
  Lire(valeur)
  etapes ← 0
  Tant-que valeur ≠ 1 Faire
    Si valeur MOD 2 = 0 Alors
      valeur ← valeur DIV 2
    Sinon
      valeur ← 3 * valeur + 1
    Fin-Si
    etapes ← etapes + 1
  Fin-Tantque
  Écrire(etapes)
Fin
`,
    takeaway: 'Syracuse illustre une boucle TantQue dont le nombre de tours est imprévisible avant exécution.'
  })
];

const positioned = exercises.map((ex, idx) => ({ ...ex, position: idx + 1 }));
module.exports = [
  ...positioned.filter(ex => ex.language !== 'analyse'),
  ...positioned.filter(ex => ex.language === 'analyse')
];
