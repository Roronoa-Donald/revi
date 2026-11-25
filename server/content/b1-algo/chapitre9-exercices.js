'use strict';

/**
 * Exercices du chapitre 9 de « Algorithmique B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notation du cours uniquement (Décision 2) : Tableau[1..n], Échanger, SortirDeBoucle, Abs, Fonction récursive, ←, Écrire, Lire.
 * Identifiants historiques algo-c9-e1 (F117), algo-c9-e2, algo-c9-e3 (F116) conservés avec leurs mêmes tâches.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 9);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'algo-c9-e4',
    title: 'Tracer le tri à bulles pas à pas',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.tri-bulles'],
      format: 'Menus fermés et champ numérique',
      context: 'Vous déroulez le tri à bulles (avec réduction de la zone comparée et drapeau d’arrêt anticipé) sur de petits tableaux avant de le coder.',
      given: 'Cas 1 : sur T[1..4] = [4, 2, 7, 1], contenu complet du tableau après la passe 1.\nCas 2 : à partir du résultat de la passe 1, contenu complet du tableau après la passe 2.\nCas 3 : sur le tableau déjà trié [1, 3, 5, 9], combien de passages effectue le tri à bulles avec arrêt anticipé ?',
      expected: 'Cas 1 et Cas 2 : choisissez l’état du tableau dans la liste. Cas 3 : saisissez le nombre seul.',
      example: 'Sur [3, 1, 2], la passe 1 compare (3,1) → échange [1,3,2], puis (3,2) → échange [1,2,3]. Ce cas voisin n’est pas celui évalué.',
      success: 'Les deux états intermédiaires exacts et le nombre de passages sur tableau déjà trié.',
      hints: [
        'Lors d’une passe, comparez chaque paire voisine T[i] et T[i + 1] de gauche à droite et échangez dès que T[i] > T[i + 1].',
        'Sur un tableau déjà trié, le premier passage vérifie toutes les paires sans effectuer d’échange, puis le drapeau met fin au tri.'
      ]
    },
    starter: grid('algo-c9-e4', 'Trace du tri à bulles', [
      {
        label: 'Tableau [4, 2, 7, 1] après passe 1',
        data: ['Choisissez l’état complet du tableau après la passe 1 :'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            '[2, 4, 7, 1]',
            '[2, 4, 1, 7]',
            '[1, 2, 4, 7]',
            '[4, 2, 1, 7]'
          ]
        })
      },
      {
        label: 'Tableau [4, 2, 7, 1] après passe 2',
        data: ['À partir du résultat de la passe 1, choisissez l’état du tableau après la passe 2 :'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            '[1, 2, 4, 7]',
            '[2, 4, 1, 7]',
            '[2, 1, 4, 7]',
            '[2, 1, 7, 4]'
          ]
        })
      },
      { label: 'Passages sur [1, 3, 5, 9] (arrêt anticipé)', data: ['Saisissez le nombre seul de passages :'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Sur [3, 1, 2], après passe 1 : [1, 2, 3].', expected: '[1, 2, 3]' }],
    tests: [
      { label: 'Après passe 1', stdin: 'cas:1', expected: '2' },
      { label: 'Après passe 2', stdin: 'cas:2', expected: '3' },
      { label: 'Déjà trié', stdin: 'cas:3', expected: '1', mode: 'exact' }
    ],
    solution: gridSolution(['2', '3', '1']),
    takeaway: 'À chaque passage du tri à bulles, le plus grand élément de la zone restante remonte en fin de zone ; sans échange, le tri s’arrête.'
  }),

  entry({
    id: 'algo-c9-e5',
    title: 'Dérouler une recherche dichotomique en base 1',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.dichotomie'],
      format: 'Saisie numérique',
      context: 'On cherche la cible 19 dans le tableau trié T[1..7] = [3, 7, 11, 15, 19, 23, 27] avec gauche ← 1, droite ← 7 et milieu ← (gauche + droite) DIV 2.',
      given: 'Tableau trié T[1..7] = [3, 7, 11, 15, 19, 23, 27], cible = 19 :\nCas 1 : valeur du premier indice milieu calculé.\nCas 2 : nouvelle valeur de la borne gauche après cette première comparaison.\nCas 3 : valeur du deuxième indice milieu calculé sur la nouvelle zone [gauche..7].',
      expected: 'Pour chaque cas, saisissez l’entier exact.',
      example: 'Sur T[1..5] = [2, 6, 10, 14, 18], le premier milieu est (1 + 5) DIV 2 = 3 (valeur 10). Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois indices exacts de la trace dichotomique.',
      hints: [
        'Au premier tour, calculez (gauche + droite) DIV 2 puis comparez T[milieu] à 19.',
        'Si T[milieu] < cible, gauche avance juste après milieu ; recalculez ensuite (gauche + droite) DIV 2 sur ce nouvel intervalle.'
      ]
    },
    starter: grid('algo-c9-e5', 'Trace de la recherche dichotomique', [
      { label: 'Premier indice milieu pour [1..7]', data: ['T[1..7] = [3, 7, 11, 15, 19, 23, 27], cible = 19 — indice milieu = (1 + 7) DIV 2 :'], widget: 'number' },
      { label: 'Nouvelle borne gauche après le 1er test', data: ['T[milieu] < 19 sur [1..7] — nouvelle borne gauche :'], widget: 'number' },
      { label: 'Deuxième indice milieu calculé', data: ['Sur la nouvelle zone [gauche..7] — indice milieu au 2e tour :'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Sur [1..5], premier milieu = (1 + 5) DIV 2 = 3.', expected: '3' }],
    tests: [
      { label: 'Premier milieu', stdin: 'cas:1', expected: '4', mode: 'exact' },
      { label: 'Nouvelle borne gauche', stdin: 'cas:2', expected: '5', mode: 'exact' },
      { label: 'Deuxième milieu', stdin: 'cas:3', expected: '6', mode: 'exact' }
    ],
    solution: gridSolution(['4', '5', '6']),
    takeaway: 'La dichotomie divise la zone [gauche..droite] par deux à chaque comparaison en excluant milieu dès qu’il diffère de la cible.'
  }),

  entry({
    id: 'algo-c9-e6',
    title: 'Cas de base, Abs(a) et terminaison récursive',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.recursivite', 'kw.abs'],
      format: 'Saisie numérique et menu fermé',
      context: 'Vous vérifiez l’évaluation d’appels récursifs simples, le rôle de Abs(a) sur un entier négatif et la condition d’arrêt d’une fonction récursive.',
      given: 'On considère Fact(n) (Fact(1) = 1, Fact(n) = n × Fact(n − 1)) et pgcd(a, b) (si b = 0 retourner Abs(a), sinon pgcd(b, a MOD b)).\nCas 1 : valeur renvoyée par Fact(4).\nCas 2 : valeur renvoyée par pgcd(-12, 0).\nCas 3 : que provoque une fonction récursive qui s’appelle elle-même sans cas de base ?',
      expected: 'Cas 1 et 2 : entiers exacts. Cas 3 : choisissez le diagnostic exact dans le menu.',
      example: 'Fact(3) vaut 3 × 2 × 1 = 6 ; Abs(-5) vaut 5. Ce cas voisin n’est pas celui évalué.',
      success: 'Les deux entiers exacts et le diagnostic de terminaison.',
      hints: [
        'Déroulez la descente des appels jusqu’au cas de base, puis remontez les multiplications.',
        'Abs(a) renvoie toujours une valeur positive ou nulle, quel que soit le signe de a.'
      ]
    },
    starter: grid('algo-c9-e6', 'Récursivité et Abs(a)', [
      { label: 'Valeur de Fact(4)', data: ['Entier :'], widget: 'number' },
      { label: 'Valeur de pgcd(-12, 0)', data: ['Entier :'], widget: 'number' },
      { label: 'Fonction récursive sans cas de base', data: ['Quel comportement observe-t-on ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Elle renvoie automatiquement 0', 'Définition circulaire : appels infinis jusqu’au débordement de pile', 'Elle exécute un seul appel puis s’arrête'] }) }
    ]),
    examples: [{ stdin: 'Fact(3) = 6 ; Abs(-5) = 5.', expected: '6' }],
    tests: [
      { label: 'Fact(4)', stdin: 'cas:1', expected: '24', mode: 'exact' },
      { label: 'pgcd(-12, 0)', stdin: 'cas:2', expected: '12', mode: 'exact' },
      { label: 'Sans cas de base', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['24', '12', '2']),
    takeaway: 'Une fonction récursive exige un cas de base terminal et un argument entier qui se rapproche strictement de ce cas à chaque appel.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'algo-c9-e7',
    title: 'Somme récursive de 1 à n',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.recursivite'],
      format: 'Éditeur pseudo-code',
      context: 'Vous écrivez votre première fonction récursive (sans boucle) : la somme des entiers de 1 à n définie par somme(0) = 0 et somme(n) = n + somme(n − 1).',
      given: 'Un entier n (0 ≤ n ≤ 100) lu sur une ligne.',
      expected: 'Complétez la fonction récursive somme_rec(k : Entier) : Entier (sans aucune boucle), puis le principal lit n et écrit somme_rec(n).',
      example: 'Pour n = 4, 4 + 3 + 2 + 1 + 0 = 10 : le programme écrit 10. Ce cas voisin n’est pas celui évalué.',
      success: 'La somme exacte pour tout entier n ≥ 0, y compris au cas de base.',
      hints: [
        'Écrivez en premier le cas de base : lorsque k = 0, la somme vaut 0.',
        'Dans le cas général, renvoyez k ajouté au résultat de l’appel récursif sur k − 1.'
      ]
    },
    starter: `Algorithme SommeRecursive
Variable n : Entier

Fonction somme_rec(k : Entier) : Entier
Début
  // À compléter : cas de base (k = 0), puis appel récursif sans boucle.
  Retourner -1
FinFonction

Début
  Lire n
  Écrire somme_rec(n)
Fin
`,
    examples: [
      { stdin: '4', expected: '10', note: '1 + 2 + 3 + 4 = 10.' }
    ],
    tests: [
      { label: 'Cas de base zéro', stdin: '0', expected: '0' },
      { label: 'Un', stdin: '1', expected: '1' },
      { label: 'Dix', stdin: '10', expected: '55' },
      { label: 'Cinquante', stdin: '50', expected: '1275' }
    ],
    solution: `Algorithme SommeRecursive
Variable n : Entier

Fonction somme_rec(k : Entier) : Entier
Début
  Si k = 0 Alors
    Retourner 0
  FinSi
  Retourner k + somme_rec(k - 1)
FinFonction

Début
  Lire n
  Écrire somme_rec(n)
Fin
`,
    takeaway: 'Le schéma récursif type commence par tester le cas de base, puis combine la valeur courante avec un appel sur un problème strictement plus petit.'
  }),

  entry({
    id: 'algo-c9-e1',
    title: 'Tri à bulles',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.tri-bulles', 'kw.echanger'],
      format: 'Éditeur pseudo-code',
      context: 'Vous implémentez le tri à bulles optimisé : réduction d’une case de la zone à comparer après chaque passe et arrêt anticipé dès qu’une passe ne fait aucun échange.',
      given: 'Un entier n ≥ 1, puis n entiers (un par ligne) stockés dans Tableau T[1..n] : Entiers.',
      expected: 'Triez T[1..n] en ordre croissant par la méthode des bulles : répétez des passages qui échangent les paires voisines mal ordonnées. Après chaque passage, réduisez d’une case la partie encore à comparer. Arrêtez dès qu’un passage n’échange rien ou que cette partie compte au plus une case. Écrivez les valeurs triées sur une ligne (séparées par une espace), puis le nombre de passages effectués sur la ligne suivante.',
      example: 'Pour 5 valeurs [5, 2, 8, 1, 9], le programme écrit « 1 2 5 8 9 » puis « 4 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Les valeurs triées sur la 1re ligne et le nombre exact de passages sur la 2e ligne (y compris pour un tableau déjà trié ou inversé).',
      hints: [
        'Maintenez un drapeau booléen a_trier (initialisé à VRAI), une borne limite ← n et un compteur passages ← 0 ; bouclez tant que a_trier ET limite > 1.',
        'Au début de chaque passage, passez a_trier à FAUX, comparez chaque voisin T[i] et T[i + 1] jusqu’à limite − 1, échangez avec Échanger et remettez a_trier à VRAI en cas d’échange.',
        'En fin de passage, décrémentez limite de 1 et incrémentez passages de 1.'
      ]
    },
    starter: `Algorithme TriBulles
Variable n, i : Entier
Début
  Lire n
  Tableau T[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire T[i]
  FinPour
  // À compléter : tri à bulles avec arrêt anticipé et réduction de la borne,
  // puis affichage des valeurs sur une ligne et du nombre de passages sur la suivante.
Fin
`,
    examples: [
      { stdin: '5\n5\n2\n8\n1\n9', expected: '1 2 5 8 9\n4', note: 'Quatre passages pour trier cinq valeurs.' }
    ],
    tests: [
      { label: 'Déjà trié, un passage', stdin: '4\n1\n2\n3\n4', expected: '1 2 3 4\n1' },
      { label: 'Ordre inverse', stdin: '4\n4\n3\n2\n1', expected: '1 2 3 4\n3' },
      { label: 'Trois éléments', stdin: '3\n2\n3\n1', expected: '1 2 3\n2' }
    ],
    solution: `Algorithme TriBulles
Variable n, i, limite, passages : Entier
Variable a_trier : Booléen
Début
  Lire n
  Tableau T[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire T[i]
  FinPour
  passages ← 0
  a_trier ← VRAI
  limite ← n
  TantQue a_trier ET limite > 1 Faire
    a_trier ← FAUX
    Pour i De 1 À limite - 1 Faire
      Si T[i] > T[i + 1] Alors
        Échanger T[i] et T[i + 1]
        a_trier ← VRAI
      FinSi
    FinPour
    limite ← limite - 1
    passages ← passages + 1
  FinTantQue
  Pour i De 1 À n Faire
    Si i > 1 Alors Écrire " " (sans saut de ligne)
    Écrire T[i] (sans saut de ligne)
  FinPour
  Écrire ""
  Écrire passages
Fin
`,
    takeaway: 'Combiner le drapeau d’arrêt anticipé et la réduction limite ← limite - 1 évite les passes superflues dès que le tableau est trié.'
  }),

  entry({
    id: 'algo-c9-e2',
    title: 'Recherche dichotomique',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.dichotomie', 'kw.sortir'],
      format: 'Éditeur pseudo-code',
      context: 'Dans un index déjà trié par ordre croissant, vous recherchez une cible en divisant la zone de recherche par deux à chaque étape.',
      given: 'Un entier n ≥ 1, puis n entiers triés en ordre croissant (un par ligne), puis une valeur cible.',
      expected: 'Implémentez la recherche dichotomique sur T[1..n] avec les bornes gauche ← 1 et droite ← n ; écrivez la position (de 1 à n) où la cible apparaît, ou « absent ».',
      example: 'Pour [2, 5, 8, 12, 20] et cible 12, le programme écrit 4. Ce cas voisin n’est pas celui évalué.',
      success: 'La position exacte (1..n) aux bornes comme au milieu, ou « absent » si la cible ne figure pas dans le tableau.',
      hints: [
        'Bouclez TantQue gauche <= droite Faire et calculez milieu ← (gauche + droite) DIV 2.',
        'Comparez T[milieu] à cible : égalité (mémoriser/écrire puis SortirDeBoucle), trop petit (avancer gauche à milieu + 1) ou trop grand (reculer droite à milieu − 1).',
        'Si la boucle se termine sans avoir trouvé la cible, écrivez « absent ».'
      ]
    },
    starter: `Algorithme RechercheDichotomique
Variable n, i, cible : Entier
Début
  Lire n
  Tableau T[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire T[i]
  FinPour
  Lire cible
  // À compléter : recherche dichotomique sur T[1..n] (gauche ← 1, droite ← n),
  // écrire la position (1..n) ou "absent".
Fin
`,
    examples: [
      { stdin: '5\n2\n5\n8\n12\n20\n12', expected: '4', note: '12 se trouve en position 4.' }
    ],
    tests: [
      { label: 'Premier élément', stdin: '4\n1\n3\n5\n7\n1', expected: '1' },
      { label: 'Absent (entre deux)', stdin: '4\n1\n3\n5\n7\n4', expected: 'absent' },
      { label: 'Dernier élément', stdin: '5\n2\n4\n6\n8\n10\n10', expected: '5' }
    ],
    solution: `Algorithme RechercheDichotomique
Variable n, i, cible, gauche, droite, milieu, position : Entier
Début
  Lire n
  Tableau T[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire T[i]
  FinPour
  Lire cible
  position ← 0
  gauche ← 1
  droite ← n
  TantQue gauche <= droite Faire
    milieu ← (gauche + droite) DIV 2
    Si T[milieu] = cible Alors
      position ← milieu
      SortirDeBoucle
    Sinon Si T[milieu] < cible Alors
      gauche ← milieu + 1
    Sinon
      droite ← milieu - 1
    FinSi
  FinTantQue
  Si position = 0 Alors
    Écrire "absent"
  Sinon
    Écrire position
  FinSi
Fin
`,
    takeaway: 'La dichotomie exige un tableau trié ; mettre à jour gauche ← milieu + 1 ou droite ← milieu − 1 garantit que la taille de la zone diminue strictement.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'algo-c9-e8',
    title: 'Somme récursive des chiffres d’un entier',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['concept.recursivite', 'kw.div-mod'],
      format: 'Éditeur pseudo-code',
      context: 'Au chapitre 5, vous avez additionné les chiffres d’un entier avec une boucle TantQue. Vous reformulez le même problème sous forme purement récursive.',
      given: 'Un entier n ≥ 0 lu sur une ligne.',
      expected: 'Écrivez une fonction récursive somme_chiffres(k : Entier) : Entier (sans aucune boucle) qui renvoie la somme des chiffres décimaux de k, puis écrivez son résultat.',
      example: 'Pour 4729, 4 + 7 + 2 + 9 = 22 : le programme écrit 22. Ce cas voisin n’est pas celui évalué.',
      success: 'La somme exacte des chiffres pour tout entier positif ou nul, y compris à un seul chiffre.',
      hints: [
        'Que vaut la somme des chiffres d’un entier k qui ne comporte qu’un seul chiffre ?',
        'Comment séparer le dernier chiffre de k du reste de ses chiffres à l’aide de la division entière (Ch.2) ?'
      ]
    },
    starter: `Algorithme SommeChiffresRec
Variable n : Entier

Fonction somme_chiffres(k : Entier) : Entier
Début
  // À compléter : cas de base puis appel récursif (sans boucle).
  Retourner -1
FinFonction

Début
  Lire n
  Écrire somme_chiffres(n)
Fin
`,
    examples: [
      { stdin: '4729', expected: '22', note: '4 + 7 + 2 + 9 = 22.' }
    ],
    tests: [
      { label: 'Zéro', stdin: '0', expected: '0' },
      { label: 'Un chiffre', stdin: '8', expected: '8' },
      { label: 'Trois chiffres identiques', stdin: '999', expected: '27' },
      { label: 'Six chiffres', stdin: '123456', expected: '21' }
    ],
    solution: `Algorithme SommeChiffresRec
Variable n : Entier

Fonction somme_chiffres(k : Entier) : Entier
Début
  Si k < 10 Alors
    Retourner k
  FinSi
  Retourner (k MOD 10) + somme_chiffres(k DIV 10)
FinFonction

Début
  Lire n
  Écrire somme_chiffres(n)
Fin
`,
    takeaway: 'À chaque appel, k DIV 10 diminue strictement vers un entier à un chiffre, garantissant la terminaison récursive.'
  }),

  entry({
    id: 'algo-c9-e3',
    title: 'Récursivité — puissance et PGCD',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['concept.recursivite', 'kw.abs'],
      format: 'Éditeur pseudo-code',
      context: 'Vous écrivez deux fonctions récursives classiques (sans boucle dans leur corps) et veillez à traiter correctement tous les cas limites, y compris zéro et les entiers négatifs.',
      given: 'Quatre entiers lus (base, exposant, a, b) dans les bornes |base| ≤ 10, 0 ≤ exposant ≤ 15 et |a|, |b| ≤ 1000000000000 (profondeur de récursion modérée).',
      expected: 'Complétez les fonctions récursives puissance(base, exposant) et pgcd(a, b) (algorithme d’Euclide, résultat positif ou nul y compris pour les entiers négatifs ; conventions puissance(0, 0) = 1 et pgcd(0, 0) = 0). Le principal affiche les deux résultats sur deux lignes.',
      example: 'Pour base = 2, exposant = 10, a = 48 et b = 36, le programme écrit 1024 puis 12. Ce cas voisin n’est pas celui évalué.',
      success: 'Les deux résultats exacts, y compris aux bornes maximales, pour exposant = 0, a ou b négatifs et le couple nul.',
      hints: [
        'Pour puissance, quel exposant permet de répondre sans nouvel appel, et comment ramener un exposant supérieur vers ce cas ?',
        'Pour pgcd, assurez-vous que le cas d’arrêt intercepte b = 0 avant tout reste de division et garantit un résultat non négatif quel que soit le signe des entrées.'
      ]
    },
    starter: `Algorithme PuissanceEtPgcd
Variable base, exposant, a, b : Entier

Fonction puissance(base : Entier, exposant : Entier) : Entier
Début
  // À compléter : cas de base puis appel récursif (aucune boucle).
  Retourner -1
FinFonction

Fonction pgcd(a : Entier, b : Entier) : Entier
Début
  // À compléter : algorithme d'Euclide récursif, résultat >= 0 même pour des entiers négatifs.
  Retourner -1
FinFonction

Début
  Lire base, exposant, a, b
  Écrire puissance(base, exposant)
  Écrire pgcd(a, b)
Fin
`,
    examples: [
      { stdin: '2\n10\n48\n36', expected: '1024\n12', note: '2 puissance 10 = 1024 ; PGCD(48, 36) = 12.' }
    ],
    tests: [
      { label: 'Exposant nul et PGCD égal', stdin: '5\n0\n7\n7', expected: '1\n7' },
      { label: 'Bornes maximales', stdin: '10\n15\n1000000000000\n-1000000000000', expected: '1000000000000000\n1000000000000' },
      { label: 'Base négative, entier négatif et zéro', stdin: '-2\n3\n-8\n0', expected: '-8\n8' },
      { label: 'Second entier négatif', stdin: '2\n3\n48\n-36', expected: '8\n12' },
      { label: 'Deux entiers négatifs', stdin: '2\n3\n-48\n-36', expected: '8\n12' },
      { label: 'Puissance zéro et deux zéros', stdin: '0\n0\n0\n0', expected: '1\n0' },
      { label: 'PGCD un', stdin: '3\n4\n999999999989\n2', expected: '81\n1' }
    ],
    solution: `Algorithme PuissanceEtPgcd
Variable base, exposant, a, b : Entier

Fonction puissance(base : Entier, exposant : Entier) : Entier
Début
  Si exposant = 0 Alors
    Retourner 1
  FinSi
  Retourner base * puissance(base, exposant - 1)
FinFonction

Fonction pgcd(a : Entier, b : Entier) : Entier
Début
  Si b = 0 Alors
    Retourner Abs(a)
  FinSi
  Retourner pgcd(b, a MOD b)
FinFonction

Début
  Lire base, exposant, a, b
  Écrire puissance(base, exposant)
  Écrire pgcd(a, b)
Fin
`,
    takeaway: 'Toute fonction récursive repose sur un cas de base terminal (exposant = 0 ou b = 0 avec Abs(a)) et une réduction stricte vers ce cas.'
  })
];

const positioned = exercises.map((ex, idx) => ({ ...ex, position: idx + 1 }));
module.exports = [
  ...positioned.filter(ex => ex.language !== 'analyse'),
  ...positioned.filter(ex => ex.language === 'analyse')
];
