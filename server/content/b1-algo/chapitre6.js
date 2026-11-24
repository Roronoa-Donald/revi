'use strict';

/**
 * Chapitre 6 de « Algorithmique B1 » au gabarit V2 (Vague 2).
 * Notation du cours uniquement (Décision 2) : Tableau T[1..n] : Entiers (indices à partir de 1),
 * Échanger T[a] et T[b], Pour/FinPour, SortirDeBoucle, ←, Écrire. Préserve F112 et F205.
 */

const exercises = require('./chapitre6-exercices');

const chapter = {
  template: 2,
  n: 6,
  title: 'Tableaux à une dimension (complément hors programme)',
  short: 'Tableaux 1D (complément)',
  toc: 'Complément hors support B1 (non évalué à l’examen) : déclaration Tableau[1..n], parcours (somme, maximum), Échanger, recherche séquentielle et tri par sélection.',
  time: '≈ 3 h de travail',
  complement: {
    label: 'Complément hors programme — hors supports B1 Algorithmique',
    detail: 'Les supports enseignants B1 s’arrêtent aux boucles (fascicule 0006). Ce chapitre 6 est proposé comme complément : hors QCM d’évaluation, hors simulateur d’examen et sans case de maîtrise.'
  },

  before: {
    why:
      '<p><strong>Situation.</strong> Pour stocker 3 notes, trois variables <code>n1</code>, <code>n2</code>, <code>n3</code> suffisent. ' +
      'Pour stocker les 200 notes d’une promotion, les parcourir, trouver la meilleure, chercher une valeur ou les trier par ordre croissant, il est impossible de créer 200 noms différents : ' +
      'on regroupe toutes les valeurs de même type sous un seul nom dans un <strong>tableau</strong> indexé de <code>1</code> à <code>n</code>.</p>',
    prereqs: [
      { ref: 'Ch.4 §1', notion: 'kw.pour', text: 'Parcourir tous les indices de <code>1</code> à <code>n</code> avec <code>Pour i De 1 À n Faire</code>.' },
      { ref: 'Ch.4 §3', notion: 'concept.boucles-imbriquees', text: 'Imbriquer deux boucles <code>Pour</code> à compteurs distincts (pour le tri par sélection).' },
      { ref: 'Ch.5 §3', notion: 'kw.sortir', text: 'Quitter une boucle dès qu’un élément est trouvé grâce à <code>SortirDeBoucle</code>.' }
    ]
  },

  objectives: [
    { text: '<strong>déclarer</strong>, <strong>remplir</strong> et <strong>indexer</strong> un tableau <code>T[1..n]</code> en base 1 sans dépasser ses bornes ;', covers: ['q1', 'q2', 'q3', 'algo-c6-e4', 'algo-c6-e6'] },
    { text: '<strong>parcourir</strong> un tableau pour compter, sommer ou trouver le maximum (initialisé à <code>T[1]</code>) ;', covers: ['q4', 'q5', 'algo-c6-e7', 'algo-c6-e1'] },
    { text: '<strong>implémenter</strong> la recherche séquentielle avec arrêt anticipé et gestion de l’absence ;', covers: ['q6', 'q7', 'algo-c6-e5', 'algo-c6-e2'] },
    { text: '<strong>trier</strong> un tableau par sélection à l’aide de l’instruction <code>Échanger</code>.', covers: ['q8', 'q9', 'q10', 'algo-c6-e8', 'algo-c6-e3'] }
  ],

  blocks: [
    {
      title: 'Déclarer, remplir et parcourir un tableau T[1..n]',
      notions: ['kw.tableau', 'concept.parcours-tableau'],
      explanation:
        '<p>Un <strong>tableau à une dimension</strong> rassemble <code>n</code> cases contiguës de <strong>même type</strong>, repérées par leur <strong>indice</strong>. ' +
        'Dans la notation de ce cours, les indices démarrent à <strong>1</strong> et vont jusqu’à <strong><code>n</code></strong> : <code>Tableau T[1..n] : Entiers</code> (ou <code>Réels</code>, <code>Chaînes</code>). ' +
        'Accéder à <code>T[0]</code> ou <code>T[n + 1]</code> provoque une erreur d’indice hors limites.</p>' +
        '<div class="pseudo">Algorithme SommeMax<br>Variable n, i, somme, maximum : Entier<br>Début<br>&nbsp;&nbsp;Lire n<br>&nbsp;&nbsp;Tableau T[1..n] : Entiers<br>&nbsp;&nbsp;Pour i De 1 À n Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;Lire T[i]<br>&nbsp;&nbsp;FinPour<br>&nbsp;&nbsp;somme ← 0<br>&nbsp;&nbsp;maximum ← T[1]<br>&nbsp;&nbsp;Pour i De 1 À n Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;somme ← somme + T[i]<br>&nbsp;&nbsp;&nbsp;&nbsp;Si T[i] &gt; maximum Alors maximum ← T[i] FinSi<br>&nbsp;&nbsp;FinPour<br>&nbsp;&nbsp;Écrire somme, " ", maximum<br>Fin</div>' +
        '<p><strong>Règle essentielle pour le maximum (ou le minimum) :</strong> sur un tableau non vide ($n \\ge 1$), initialisez toujours <code>maximum ← T[1]</code>, <strong>jamais</strong> à 0, sinon un tableau composé uniquement d’entiers négatifs renverrait 0 à tort.</p>',
      analogy:
        'une rangée de casiers numérotés de 1 à <code>n</code> dans un vestiaire : tous ont le même format, le numéro sur la porte est l’indice (<code>i</code>) et ce qui se trouve dedans est la valeur (<code>T[i]</code>).',
      worked: {
        title: 'trouver le maximum du tableau négatif T[1..3] = [-8, -3, -10]',
        steps: [
          { label: 'Initialisation', before: 'T = [-8, -3, -10]', after: 'maximum ← T[1] = -8 (jamais 0 !).' },
          { label: 'i = 2 (T[2] = -3)', before: '-3 > -8 est VRAI', after: 'maximum ← -3.' },
          { label: 'i = 3 (T[3] = -10)', before: '-10 > -3 est FAUX', after: 'maximum reste -3 (exact).' }
        ]
      },
      pitfall: {
        symptom: 'Initialiser <code>maximum ← 0</code> ou confondre l’indice <code>i</code> avec la valeur <code>T[i]</code> (ex. écrire <code>somme ← somme + i</code> au lieu de <code>somme ← somme + T[i]</code>).',
        correction: 'Partez toujours de <code>T[1]</code> pour un maximum/minimum. Rappelez-vous : <code>i</code> est le numéro du casier, <code>T[i]</code> est son contenu.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« <code>i</code> = numéro de la porte ; <code>T[i]</code> = ce qui est derrière la porte ; le maximum part toujours de <code>T[1]</code>. »',
      practice: ['algo-c6-e4', 'algo-c6-e6', 'algo-c6-e7', 'algo-c6-e1']
    },
    {
      title: 'Échanger deux cases et chercher une valeur (recherche séquentielle)',
      notions: ['kw.echanger', 'concept.recherche-sequentielle'],
      explanation:
        '<p><strong>Échanger deux variables ou deux cases.</strong> Pour alléger les algorithmes de tri, la notation du cours fournit l’instruction <code>Échanger a et b</code> (qui remplace les trois lignes <code>temp ← a ; a ← b ; b ← temp</code>), applicable directement à deux cases d’un tableau : <code>Échanger T[i] et T[j]</code>.</p>' +
        '<p><strong>Recherche séquentielle.</strong> Pour chercher la première occurrence d’une <code>cible</code> dans un tableau quelconque <code>T[1..n]</code>, on examine les cases de 1 à <code>n</code>. ' +
        'On initialise une sentinelle <code>position ← 0</code> (impossible pour un indice valide 1..n) ; dès que <code>T[i] = cible</code>, on enregistre <code>position ← i</code> et on quitte avec <code>SortirDeBoucle</code>.</p>' +
        '<div class="pseudo">position ← 0<br>Pour i De 1 À n Faire<br>&nbsp;&nbsp;Si T[i] = cible Alors<br>&nbsp;&nbsp;&nbsp;&nbsp;position ← i<br>&nbsp;&nbsp;&nbsp;&nbsp;SortirDeBoucle<br>&nbsp;&nbsp;FinSi<br>FinPour</div>' +
        '<p>Dans le meilleur cas (cible en case 1), 1 comparaison suffit ; dans le pire cas (cible en fin de tableau ou absente), il faut <strong><code>n</code> comparaisons</strong> (complexité linéaire $O(n)$).</p>',
      analogy:
        'chercher un livre sur une étagère en désordre : on lit les tranches une par une depuis la gauche et on s’arrête dès qu’on le voit ; s’il n’y est pas, on ne peut en être sûr qu’après avoir regardé jusqu’au tout dernier livre.',
      worked: {
        title: 'chercher 20 dans T[1..5] = [10, 20, 30, 20, 50]',
        steps: [
          { label: 'i = 1', before: 'T[1] = 10 ≠ 20', after: 'position reste 0.' },
          { label: 'i = 2', before: 'T[2] = 20 = 20', after: 'position ← 2 puis SortirDeBoucle : on ne regarde pas T[4] = 20, la première occurrence (2) est préservée.' }
        ]
      },
      pitfall: {
        symptom: 'Oublier <code>SortirDeBoucle</code> (ce qui écrase <code>position</code> par la <em>dernière</em> occurrence au lieu de la première), ou écrire <code>Sinon Écrire "absent"</code> à l’intérieur de la boucle.',
        correction: 'On ne conclut « absent » qu’<strong>après</strong> <code>FinPour</code>, lorsque <code>position = 0</code>. <code>SortirDeBoucle</code> garantit la première occurrence.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« <code>position ← 0</code> avant ; <code>SortirDeBoucle</code> dès trouvé ; “absent” seulement après <code>FinPour</code>. »',
      practice: ['algo-c6-e5', 'algo-c6-e2']
    },
    {
      title: 'Le tri par sélection',
      notions: ['concept.tri-selection'],
      explanation:
        '<p>Le <strong>tri par sélection</strong> range <code>T[1..n]</code> en ordre croissant en faisant grandir une zone déjà triée à gauche. ' +
        'Pour chaque position <code>depart</code> de <code>1</code> à <code>n - 1</code> :</p>' +
        '<ol><li>on cherche l’indice <code>imin</code> du plus petit élément dans la zone non triée <code>[depart..n]</code> ;</li>' +
        '<li>on exécute <code>Échanger T[depart] et T[imin]</code>.</li></ol>' +
        '<div class="pseudo">Pour depart De 1 À n - 1 Faire<br>&nbsp;&nbsp;imin ← depart<br>&nbsp;&nbsp;Pour i De depart + 1 À n Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;Si T[i] &lt; T[imin] Alors<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;imin ← i<br>&nbsp;&nbsp;&nbsp;&nbsp;FinSi<br>&nbsp;&nbsp;FinPour<br>&nbsp;&nbsp;Échanger T[depart] et T[imin]<br>FinPour</div>' +
        '<p>La boucle externe s’arrête à <code>n - 1</code> : une fois les $n - 1$ plus petits éléments placés en <code>1..n-1</code>, le dernier élément en <code>T[n]</code> est forcément le plus grand. ' +
        'Si l’on s’arrêtait à <code>n - 2</code>, un tableau de 2 éléments <code>[5, 1]</code> ne ferait aucun échange et resterait non trié ! ' +
        'Pour afficher les éléments sur une seule ligne, la notation du cours permet <code>Écrire T[i] (sans saut de ligne)</code>.</p>',
      analogy:
        'classer une rangée de cartes posées côte à côte sur la table : on repère la plus petite carte de toute la rangée et on l’<strong>échange</strong> avec celle actuellement en 1re position ; puis on repère la plus petite parmi les cartes restantes et on l’<strong>échange</strong> avec la 2e, jusqu’à l’avant-dernière.',
      worked: {
        title: 'trier T[1..4] = [5, 2, 8, 1] par sélection',
        steps: [
          { label: 'depart = 1', before: 'Minimum dans [1..4] : T[4] = 1 (imin = 4)', after: 'Échanger T[1] et T[4] → [1, 2, 8, 5].' },
          { label: 'depart = 2', before: 'Minimum dans [2..4] : T[2] = 2 (imin = 2)', after: 'Échanger T[2] et T[2] → [1, 2, 8, 5].' },
          { label: 'depart = 3 (= n - 1)', before: 'Minimum dans [3..4] : T[4] = 5 (imin = 4)', after: 'Échanger T[3] et T[4] → [1, 2, 5, 8] (trié !).' }
        ]
      },
      pitfall: {
        symptom: 'Arrêter la boucle externe à <code>n - 2</code> (ce qui oublie les deux dernières cases), ou échanger à l’intérieur de la boucle interne au lieu de garder seulement <code>imin</code>.',
        correction: 'La boucle externe va bien de <code>1</code> à <code>n - 1</code> (inclus), et l’unique <code>Échanger T[depart] et T[imin]</code> se place <strong>après</strong> la boucle interne.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Sélection = <code>depart</code> de <code>1</code> à <code>n - 1</code>, un seul <code>Échanger</code> par passe, après la recherche de <code>imin</code>. »',
      practice: ['algo-c6-e8', 'algo-c6-e3']
    }
  ],

  memo: {
    items: [
      { term: 'Déclaration', line: 'Tableau T[1..n] : Entiers (ou Réels, Chaînes). Indices valides : 1 à n inclus.', example: 'T[1] premier, T[n] dernier' },
      { term: 'Maximum', line: 'Sur un tableau non vide (n ≥ 1), partir de maximum ← T[1], jamais de 0.', example: 'Si T[i] > maximum Alors…' },
      { term: 'Échanger', line: 'Permute deux variables ou deux cases de tableau en une instruction.', example: 'Échanger T[depart] et T[imin]' },
      { term: 'Recherche séq.', line: 'position ← 0 ; parcourir 1..n ; SortirDeBoucle dès T[i] = cible. Pire cas : n comparaisons.', example: 'Si position = 0 → "absent"' },
      { term: 'Tri sélection', line: 'Pour depart de 1 à n − 1, trouver imin dans [depart..n], puis Échanger T[depart] et T[imin].', example: 'n − 1 passes, 1 échange/passe' }
    ],
    pitfalls: [
      'Accéder à T[0] ou T[n + 1] sur T[1..n] provoque une erreur hors bornes.',
      'Initialiser maximum ← 0 échoue dès que le tableau ne contient que des nombres négatifs.',
      'Écrire "absent" dans un Sinon à l’intérieur de la boucle affiche "absent" à chaque case différente.'
    ]
  },

  questions: [
    {
      stem: 'Dans Tableau notes[1..8] : Entiers, quel est l’indice du premier élément et celui du dernier ?',
      opts: ['1 et 8', '0 et 7', '0 et 8', '1 et 7'],
      answer: 0,
      exp: 'Un tableau déclaré [1..8] est indexé de 1 (premier élément) à 8 (dernier élément).',
      refutations: {
        '1': '0..7 correspondrait à une indexation partant de zéro, pas à la déclaration [1..8] du cours.',
        '2': 'De 0 à 8 inclus, il y aurait 9 cases et non 8.',
        '3': '7 est l’avant-dernier indice : la 8e case porte bien l’indice 8.'
      },
      notions: ['kw.tableau']
    },
    {
      stem: 'Que produit l’accès à T[0] ou T[n + 1] sur Tableau T[1..n] : Entiers ?',
      opts: [
        'La valeur 0 est renvoyée automatiquement',
        'Une erreur d’indice hors limites',
        'Le tableau s’agrandit tout seul d’une case',
        'Le programme lit la case T[1] par défaut'
      ],
      answer: 1,
      exp: 'Seuls les indices entiers de 1 à n existent dans T[1..n] ; tout autre indice déclenche une erreur hors limites.',
      refutations: {
        '0': 'Un indice invalide ne renvoie jamais 0 silencieusement.',
        '2': 'Un tableau a une taille fixe n définie à sa déclaration.',
        '3': 'Le moteur ne remplace pas un indice hors bornes par 1.'
      },
      notions: ['kw.tableau']
    },
    {
      stem: 'Quelle boucle affiche un tableau T[1..n] du dernier élément au premier ?',
      opts: [
        'Pour i De 1 À n Faire Écrire T[i] FinPour',
        'Pour i De n À 1 Faire Écrire T[i] FinPour (sans Pas)',
        'Pour i De n À 1 Pas -1 Faire Écrire T[i] FinPour',
        'Pour i De n - 1 À 0 Pas -1 Faire Écrire T[i] FinPour'
      ],
      answer: 2,
      exp: 'Avec Pas -1, i décroît de n jusqu’à 1 inclus et parcourt exactement toutes les cases à l’envers.',
      refutations: {
        '0': 'Cette boucle affiche le tableau dans l’ordre normal, du premier au dernier.',
        '1': 'Sans Pas -1, le pas par défaut +1 fait 0 tour dès que n > 1.',
        '3': 'Cette boucle oublie T[n] et tente d’accéder à T[0] hors limites.'
      },
      notions: ['concept.parcours-tableau']
    },
    {
      stem: 'Pourquoi initialise-t-on maximum ← T[1] au lieu de maximum ← 0 pour chercher le maximum d’un tableau non vide ?',
      opts: [
        'Parce que 0 n’est pas un nombre entier autorisé dans un tableau',
        'Parce que T[1] est toujours garanti d’être le plus grand élément',
        'Parce qu’on ne peut pas affecter 0 avant d’entrer dans Pour',
        'Parce que 0 serait faux si toutes les valeurs sont négatives'
      ],
      answer: 3,
      exp: 'Si T = [-5, -2, -9], partir de 0 laisserait maximum à 0 (absent du tableau) au lieu de -2.',
      refutations: {
        '0': '0 est bien un Entier valide ; le défaut est logique, pas de type.',
        '1': 'T[1] est seulement un premier candidat provisoire, mis à jour si une case suivante le dépasse.',
        '2': 'On initialise très bien somme ← 0 avant Pour ; seul le maximum doit partir d’un élément réel du tableau.'
      },
      notions: ['concept.parcours-tableau']
    },
    {
      stem: 'Dans une boucle qui additionne les éléments de T[1..n], que calcule par erreur somme ← somme + i ?',
      opts: [
        'La somme des indices 1..n au lieu des valeurs',
        'La somme exacte de toutes les valeurs stockées dans le tableau T',
        'Le nombre total d’éléments strictement positifs dans le tableau',
        'Le produit cumulé de toutes les valeurs stockées dans le tableau'
      ],
      answer: 0,
      exp: 'i est l’indice (le numéro de case), pas son contenu : pour sommer les valeurs, il faut écrire somme ← somme + T[i].',
      refutations: {
        '1': 'T n’est même pas lu dans somme ← somme + i.',
        '2': 'Pour compter des éléments positifs, il faudrait un test Si T[i] > 0 et un + 1.',
        '3': 'L’opérateur utilisé est +, jamais *.'
      },
      notions: ['concept.parcours-tableau']
    },
    {
      stem: 'Dans la recherche séquentielle de la première occurrence, que se passe-t-il si on oublie SortirDeBoucle ?',
      opts: [
        'L’algorithme provoque immédiatement une boucle infinie',
        'En cas de doublons, position retient la dernière occurrence',
        'L’algorithme répond systématiquement « absent » à la fin',
        'L’algorithme s’arrête systématiquement après la première case'
      ],
      answer: 1,
      exp: 'Sans SortirDeBoucle, la boucle continue jusqu’à n et écrase position chaque fois que la cible réapparaît.',
      refutations: {
        '0': 'Une boucle Pour de 1 à n se termine toujours après n tours.',
        '2': 'Si la cible existe, position est bien mise à jour, mais potentiellement écrasée plus loin.',
        '3': 'Au contraire, sans SortirDeBoucle elle va toujours jusqu’à la dernière case.'
      },
      notions: ['concept.recherche-sequentielle']
    },
    {
      stem: 'Dans un tableau de 50 éléments non triés, combien de comparaisons fait la recherche séquentielle si la cible est absente ?',
      opts: ['1 comparaison', '25 comparaisons', '50 comparaisons', '0 comparaison'],
      answer: 2,
      exp: 'Le tableau n’étant pas trié, il faut inspecter toutes les 50 cases avant d’être certain que la cible est absente.',
      refutations: {
        '0': '1 comparaison est le meilleur cas (cible trouvée en case 1).',
        '1': '25 est une moyenne en cas de présence, pas le cas où la cible est absente.',
        '3': 'Il faut au moins parcourir le tableau pour savoir ce qu’il contient.'
      },
      notions: ['concept.recherche-sequentielle']
    },
    {
      stem: 'Dans le tri par sélection de T[1..n], quel est l’effet de l’instruction Échanger T[depart] et T[imin] ?',
      opts: [
        'Elle efface le contenu de T[depart] et le remplace par 0',
        'Elle décale toutes les cases du tableau d’un cran vers la droite',
        'Elle trie d’un seul coup toute la partie restante du tableau',
        'Elle permute directement les contenus des deux cases'
      ],
      answer: 3,
      exp: 'Échanger permute proprement les valeurs contenues aux indices depart et imin.',
      refutations: {
        '0': 'Aucune valeur n’est perdue ni remplacée par 0 : les deux valeurs échangent leur place.',
        '1': 'Seules les deux cases depart et imin changent de contenu.',
        '2': 'Chaque échange ne place définitivement qu’un seul élément (en T[depart]).'
      },
      notions: ['kw.echanger', 'concept.tri-selection']
    },
    {
      stem: 'Dans le tri par sélection de T[1..n], pourquoi la boucle externe s’arrête-t-elle à n − 1 et pas à n − 2 ?',
      opts: [
        'Pour ordonner aussi les deux dernières cases T[n − 1] et T[n]',
        'Parce que la case T[n] n’existe pas dans un tableau de taille n',
        'Parce qu’on a besoin de n passes complètes pour trier n éléments',
        'Parce que l’instruction Échanger ne fonctionne pas sur l’indice 1'
      ],
      answer: 0,
      exp: 'S’arrêter à n − 2 laisserait T[n − 1] et T[n] potentiellement inversés (ex. sur [5, 1], 0 passe serait faite !).',
      refutations: {
        '1': 'En base 1, T[n] est bien la dernière case du tableau.',
        '2': 'n − 1 passes suffisent : quand n − 1 éléments sont placés, le n-ième est automatiquement le plus grand.',
        '3': 'Échanger fonctionne sur n’importe quelle paire d’indices valides de 1 à n.'
      },
      notions: ['concept.tri-selection']
    },
    {
      stem: 'Dans le tri par sélection, combien d’échanges sont effectués au total pour un tableau de taille n ?',
      opts: ['Exactement 1 échange', 'n − 1 échanges (un par passe)', 'n × n échanges', 'Aucun échange si n est pair'],
      answer: 1,
      exp: 'La boucle externe fait n − 1 tours et exécute un seul Échanger à la fin de chaque tour.',
      refutations: {
        '0': 'Il faut un échange par passe (sauf optimisation), pas un seul pour tout le tableau.',
        '2': 'n × n est de l’ordre du nombre de comparaisons des deux boucles imbriquées, pas du nombre d’échanges : un seul Échanger par passe donne n − 1 échanges.',
        '3': 'La parité de n n’a aucun rapport avec le nombre d’échanges.'
      },
      notions: ['concept.tri-selection']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez le bloc 1 : déclaration T[1..n], différence entre indice i et valeur T[i], et maximum ← T[1].' },
    { cls: 'mid', text: '50–69 % — Retracez une recherche séquentielle avec doublons et une passe de tri par sélection.' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez les bornes n − 1 du tri par sélection et le cas limite n = 1.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise recherchée — passez au chapitre 7 « Fonctions et procédures ».' }
  ],

  flashcards: [
    { q: 'Quels sont les indices valides de Tableau T[1..n] : Entiers ?', a: 'De 1 (premier élément) à n (dernier élément) ; T[0] et T[n + 1] sont hors bornes.' },
    { q: 'Pourquoi initialiser maximum ← T[1] et jamais à 0 ?', a: 'Si tous les éléments sont négatifs, 0 serait plus grand que tous les éléments et fausserait le résultat.' },
    { q: 'Principe du tri par sélection en base 1 ?', a: 'Pour depart de 1 à n − 1, chercher l’indice imin du minimum dans [depart..n], puis Échanger T[depart] et T[imin].' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
