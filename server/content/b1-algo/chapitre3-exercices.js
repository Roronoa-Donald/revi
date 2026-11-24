'use strict';

/**
 * Exercices du chapitre 3 de « Algorithmique B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notation du cours uniquement (Décision 2) : Si/Alors/Sinon Si/Sinon/FinSi, Selon/Faire/FinSelon,
 * ET, OU, NON, ←, Écrire, Lire. Aucun Python, aucun Pascal, aucune boucle ni tableau.
 * Identifiants historiques algo-c3-e1, algo-c3-e2 (F109), algo-c3-e3 conservés avec leurs mêmes tâches.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 3);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'algo-c3-e4',
    title: 'Évaluer des conditions avec ET, OU et NON',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.conditions', 'concept.operateurs-logiques'],
      format: 'Menus fermés',
      context: 'Un portail d’accès combine plusieurs règles sur l’âge et la possession d’un badge. Vous évaluez quatre expressions booléennes avant de les coder.',
      given: 'Avec age = 19 et badge = FAUX :\nCas 1 : age >= 18 ET badge\nCas 2 : age >= 18 OU badge\nCas 3 : NON badge\nCas 4 : age < 18 OU (age >= 18 ET NON badge)',
      expected: 'Pour chaque cas, choisissez la valeur booléenne produite (VRAI ou FAUX).',
      example: 'Avec x = 5, l’expression (x > 0 ET x < 10) vaut VRAI car les deux parties sont vraies. Ce cas voisin n’est pas celui évalué.',
      success: 'Les quatre verdicts VRAI/FAUX exacts.',
      hints: [
        'ET vaut VRAI uniquement si les DEUX conditions sont vraies ; OU vaut VRAI dès qu’AU MOINS UNE est vraie.',
        'NON inverse la valeur logique : NON FAUX vaut VRAI.'
      ]
    },
    starter: grid('algo-c3-e4', 'Évaluer ET, OU, NON', [
      { label: 'age >= 18 ET badge (age=19, badge=FAUX)', data: ['Quelle est la valeur de cette expression ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['VRAI', 'FAUX'] }) },
      { label: 'age >= 18 OU badge (age=19, badge=FAUX)', data: ['Quelle est la valeur de cette expression ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['VRAI', 'FAUX'] }) },
      { label: 'NON badge (badge=FAUX)', data: ['Quelle est la valeur de cette expression ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['VRAI', 'FAUX'] }) },
      { label: 'age < 18 OU (age >= 18 ET NON badge)', data: ['Avec age=19 et badge=FAUX, que vaut l’expression complète ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['VRAI', 'FAUX'] }) }
    ]),
    examples: [{ stdin: 'Pour x = 5, (x > 0 ET x < 10) vaut VRAI.', expected: 'VRAI' }],
    tests: [
      { label: 'ET avec un faux', stdin: 'cas:1', expected: '2' },
      { label: 'OU avec un vrai', stdin: 'cas:2', expected: '1' },
      { label: 'NON FAUX', stdin: 'cas:3', expected: '1' },
      { label: 'Expression composée', stdin: 'cas:4', expected: '1' }
    ],
    solution: gridSolution(['2', '1', '1', '1']),
    takeaway: 'ET exige tout vrai, OU suffit d’un vrai, NON inverse ; les parenthèses lèvent toute ambiguïté.'
  }),

  entry({
    id: 'algo-c3-e5',
    title: 'Prédire la branche exécutée (Si / Sinon Si / Selon)',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.si', 'kw.sinonsi', 'kw.selon'],
      format: 'Saisie de trace',
      context: 'Vous relisez trois extraits conditionnels avant de les lancer : seul le chemin où la condition est vraie s’exécute.',
      given: 'Cas 1 : x ← 0 ; Si x > 2 Alors Écrire "A" Sinon Si x > 1 Alors Écrire "B" FinSi ; Écrire "fin" (pas de Sinon).\nCas 2 : note ← 15 ; Si note >= 10 Alors Écrire "Pass" Sinon Si note >= 14 Alors Écrire "Bien" Sinon Écrire "Refus" FinSi.\nCas 3 : code ← 3 ; Selon code Faire 1 : Écrire "Nord" ; 2 : Écrire "Sud" ; Sinon : Écrire "Autre" FinSelon.',
      expected: 'Pour chaque cas, saisissez exactement le texte affiché à l’écran.',
      example: 'Pour n ← 5 ; Si n >= 5 Alors Écrire "OK" Sinon Écrire "KO" FinSi, l’écran affiche OK. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois sorties exactes (respecter la casse, sans guillemets).',
      hints: [
        'Cas 1 : sans Sinon, si aucune condition n’est vraie, aucune branche du Si ne s’exécute ; seule l’instruction qui suit FinSi tourne.',
        'Cas 2 : la première condition vraie (15 >= 10) est prise et les Sinon Si suivants ne sont jamais testés.'
      ]
    },
    starter: grid('algo-c3-e5', 'Prédire la branche exécutée', [
      { label: 'Chaîne sans Sinon (x = 0)', data: ['x ← 0 ; Si x > 2 Alors Écrire "A" Sinon Si x > 1 Alors Écrire "B" FinSi ; Écrire "fin" → texte affiché ?'], widget: 'text' },
      { label: 'Ordre des seuils (note = 15)', data: ['note ← 15 ; Si note >= 10 Alors Écrire "Pass" Sinon Si note >= 14 Alors Écrire "Bien" Sinon Écrire "Refus" FinSi → texte affiché ?'], widget: 'text' },
      { label: 'Branche par défaut de Selon (code = 3)', data: ['code ← 3 ; Selon code Faire 1 : Écrire "Nord" ; 2 : Écrire "Sud" ; Sinon : Écrire "Autre" FinSelon → texte affiché ?'], widget: 'text' }
    ]),
    examples: [{ stdin: 'Pour n = 5 et Si n >= 5 Alors Écrire "OK", la sortie est OK.', expected: 'OK' }],
    tests: [
      { label: 'Aucune branche sans Sinon', stdin: 'cas:1', expected: 'fin', mode: 'exact' },
      { label: 'Première branche vraie gagnante', stdin: 'cas:2', expected: 'Pass', mode: 'exact' },
      { label: 'Selon branche Sinon', stdin: 'cas:3', expected: 'Autre', mode: 'exact' }
    ],
    solution: gridSolution(['fin', 'Pass', 'Autre']),
    takeaway: 'Au plus une branche s’exécute dans Si…Sinon Si…Sinon (zéro sans Sinon) ; placez toujours les seuils les plus restrictifs en premier.'
  }),

  entry({
    id: 'algo-c3-e6',
    title: 'Pair ou impair',
    language: 'algo',
    contract: {
      level: 'guidé',
      notions: ['kw.si', 'concept.conditions', 'kw.div-mod'],
      format: 'Éditeur pseudo-code',
      context: 'Un système de distribution sépare les colis numérotés en deux files : numéros pairs à gauche, impairs à droite.',
      given: 'Un entier n lu sur une ligne.',
      expected: 'Si n MOD 2 = 0, écrivez « pair » ; sinon écrivez « impair ».',
      example: 'Pour 14, le reste de 14 par 2 vaut 0 : le programme écrit « pair ». Ce cas voisin n’est pas celui évalué.',
      success: 'Le mot exact « pair » ou « impair » pour tout entier (positif, nul ou négatif).',
      hints: [
        'Un entier est pair lorsque le reste de sa division par 2 vaut 0 : n MOD 2 = 0.',
        'Utilisez Si n MOD 2 = 0 Alors Écrire "pair" Sinon Écrire "impair" FinSi.'
      ]
    },
    starter: `Algorithme PairOuImpair
Variables n : Entier
Début
  Lire(n)
  // À compléter : tester n MOD 2 = 0 et écrire "pair" ou "impair".
Fin
`,
    examples: [
      { stdin: '14', expected: 'pair', note: '14 MOD 2 = 0.' }
    ],
    tests: [
      { label: 'Zéro est pair', stdin: '0', expected: 'pair' },
      { label: 'Impair positif', stdin: '17', expected: 'impair' },
      { label: 'Pair négatif', stdin: '-8', expected: 'pair' },
      { label: 'Impair négatif', stdin: '-3', expected: 'impair' }
    ],
    solution: `Algorithme PairOuImpair
Variables n : Entier
Début
  Lire(n)
  Si n MOD 2 = 0 Alors
    Écrire("pair")
  Sinon
    Écrire("impair")
  Fin-Si
Fin
`,
    takeaway: 'Le test alternatif double Si…Alors…Sinon…FinSi exécute exactement une des deux branches.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'algo-c3-e1',
    title: 'Admis, rattrapage, ajourné',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.si', 'kw.sinonsi', 'concept.conditions'],
      format: 'Éditeur pseudo-code',
      context: 'Le jury de fin de semestre attribue une décision automatique à partir de la note entière sur 20.',
      given: 'Une note entière note lue sur une ligne.',
      expected: 'Écrivez « Admis » si la note vaut au moins 10, « Rattrapage » si elle est comprise entre 8 et 9 inclus, sinon « Ajourné ».',
      example: 'Pour la note 12, la première condition (note >= 10) est vraie : le programme écrit « Admis ». Ce cas voisin n’est pas celui évalué.',
      success: 'Le verdict exact (Admis, Rattrapage ou Ajourné), y compris sur les bornes 10, 9 et 8.',
      hints: [
        'Testez les seuils dans l’ordre décroissant : d’abord note >= 10, puis Sinon Si note >= 8, puis Sinon.',
        'La branche Sinon Si note >= 8 n’est atteinte que si note < 10 : inutile de réécrire ET note <= 9.'
      ]
    },
    starter: `Algorithme DecisionJury
Variables note : Entier
Début
  Lire(note)
  // À compléter : Si note >= 10, Sinon Si note >= 8, Sinon pour écrire Admis, Rattrapage ou Ajourné.
Fin
`,
    examples: [
      { stdin: '12', expected: 'Admis', note: 'Douze vaut au moins dix : admis.' }
    ],
    tests: [
      { label: 'Seuil exact', stdin: '10', expected: 'Admis' },
      { label: 'Borne haute du rattrapage', stdin: '9', expected: 'Rattrapage' },
      { label: 'Borne basse du rattrapage', stdin: '8', expected: 'Rattrapage' },
      { label: 'Juste sous le rattrapage', stdin: '7', expected: 'Ajourné' },
      { label: 'En dessous de tout', stdin: '3', expected: 'Ajourné' }
    ],
    solution: `Algorithme DecisionJury
Variables note : Entier
Début
  Lire(note)
  Si note >= 10 Alors
    Écrire("Admis")
  Sinon Si note >= 8 Alors
    Écrire("Rattrapage")
  Sinon
    Écrire("Ajourné")
  Fin-Si
Fin
`,
    takeaway: 'Tester les seuils dans l’ordre décroissant avec Sinon Si garantit qu’une seule décision s’applique.'
  }),

  entry({
    id: 'algo-c3-e7',
    title: 'Jour de la semaine avec Selon',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.selon'],
      format: 'Éditeur pseudo-code',
      context: 'Un agenda numérique stocke le jour de la semaine sous forme d’un numéro de 1 (Lundi) à 7 (Dimanche) et doit afficher son nom.',
      given: 'Un entier jour lu sur une ligne.',
      expected: 'Utilisez Selon…Faire…FinSelon pour écrire « Lundi » (1), « Mardi » (2), « Mercredi » (3), « Jeudi » (4), « Vendredi » (5), « Samedi » (6), « Dimanche » (7), ou « Invalide » pour toute autre valeur.',
      example: 'Pour 2, le programme écrit « Mardi ». Pour 9, il écrit « Invalide ». Ce cas voisin n’est pas celui évalué.',
      success: 'Le nom exact du jour (première lettre en majuscule) pour 1..7 et « Invalide » hors de cet intervalle.',
      hints: [
        'Structure : Selon jour Faire, puis 1 : Écrire "Lundi", …, et enfin Sinon : Écrire "Invalide" avant FinSelon.',
        'Pensez aux deux-points « : » après chaque numéro et après Sinon.'
      ]
    },
    starter: `Algorithme NomDuJour
Variables jour : Entier
Début
  Lire(jour)
  // À compléter : Selon jour Faire (1 à 7 et Sinon "Invalide") ... FinSelon.
Fin
`,
    examples: [
      { stdin: '2', expected: 'Mardi', note: '2 correspond au mardi.' }
    ],
    tests: [
      { label: 'Premier jour', stdin: '1', expected: 'Lundi' },
      { label: 'Milieu de semaine', stdin: '4', expected: 'Jeudi' },
      { label: 'Dernier jour', stdin: '7', expected: 'Dimanche' },
      { label: 'Hors bornes (0)', stdin: '0', expected: 'Invalide' }
    ],
    solution: `Algorithme NomDuJour
Variables jour : Entier
Début
  Lire(jour)
  Selon jour Faire
    1 : Écrire "Lundi"
    2 : Écrire "Mardi"
    3 : Écrire "Mercredi"
    4 : Écrire "Jeudi"
    5 : Écrire "Vendredi"
    6 : Écrire "Samedi"
    7 : Écrire "Dimanche"
    Sinon : Écrire "Invalide"
  FinSelon
Fin
`,
    takeaway: 'Selon remplace une longue chaîne de Sinon Si lorsque l’on compare une même variable à des valeurs précises.'
  }),

  entry({
    id: 'algo-c3-e2',
    title: 'Le plus grand de trois',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.si', 'concept.conditions'],
      format: 'Éditeur pseudo-code',
      context: 'Trois coureurs ont obtenu un score chacun ; vous devez désigner le meilleur score et le numéro du coureur (1, 2 ou 3) arrivé en tête.',
      given: 'Trois entiers a, b, c, chacun sur une ligne.',
      expected: 'Trouvez le maximum et sa position (1, 2 ou 3) et écrivez exactement au format « Max : 9 (position 2) ». En cas d’égalité, gardez la première position atteinte.',
      example: 'Pour 4, 9 et 2, le maximum vaut 9 en position 2 : le programme écrit « Max : 9 (position 2) ». Ce cas voisin n’est pas celui évalué.',
      success: 'La ligne exacte « Max : v (position p) », y compris avec des entiers négatifs et des égalités en tête.',
      hints: [
        'Partez du premier candidat : maximum ← a et position ← 1 (ne partez jamais de 0, sinon des nombres négatifs échouent).',
        'Utilisez une inégalité STRICTE (b > maximum, puis c > maximum) pour conserver la première position en cas d’égalité.',
        'Écrivez avec Écrire "Max : ", maximum, " (position ", position, ")".'
      ]
    },
    starter: `Algorithme PlusGrandDeTrois
Variables a, b, c, maximum, position : Entier
Début
  Lire(a)
  Lire(b)
  Lire(c)
  // À compléter : trouver maximum et position (première occurrence), puis écrire "Max : v (position p)".
Fin
`,
    examples: [
      { stdin: '4\n9\n2', expected: 'Max : 9 (position 2)', note: 'Neuf est le plus grand, lu en position 2.' }
    ],
    tests: [
      { label: 'Le premier gagne', stdin: '8\n3\n1', expected: 'Max : 8 (position 1)' },
      { label: 'Le dernier gagne', stdin: '1\n2\n9', expected: 'Max : 9 (position 3)' },
      { label: 'Égalité en tête (a = b)', stdin: '7\n7\n2', expected: 'Max : 7 (position 1)' },
      { label: 'Égalité b = c', stdin: '2\n7\n7', expected: 'Max : 7 (position 2)' },
      { label: 'Entiers négatifs égaux', stdin: '-5\n-5\n-8', expected: 'Max : -5 (position 1)' }
    ],
    solution: `Algorithme PlusGrandDeTrois
Variables a, b, c, maximum, position : Entier
Début
  Lire(a)
  Lire(b)
  Lire(c)
  maximum ← a
  position ← 1
  Si b > maximum Alors
    maximum ← b
    position ← 2
  Fin-Si
  Si c > maximum Alors
    maximum ← c
    position ← 3
  Fin-Si
  Écrire("Max : ", maximum, " (position ", position, ")")
Fin
`,
    takeaway: 'Initialiser le maximum au premier élément et tester avec > strict gère les négatifs et conserve la première égalité.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'algo-c3-e3',
    title: 'Année bissextile',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['kw.si', 'concept.operateurs-logiques', 'kw.booleen', 'kw.div-mod'],
      format: 'Éditeur pseudo-code',
      context: 'Un calendrier doit déterminer si une année donnée compte 366 jours (bissextile) ou 365 jours (ordinaire).',
      given: 'Une année entière annee lue sur une ligne.',
      expected: 'Écrivez « bissextile » si l’année est divisible par 4 sans l’être par 100, ou si elle est divisible par 400 ; sinon écrivez « ordinaire ».',
      example: 'Pour 2024 (divisible par 4 et pas par 100), le programme écrit « bissextile ». Ce cas voisin n’est pas celui évalué.',
      success: 'Le mot exact « bissextile » ou « ordinaire », y compris pour les siècles (1900 ordinaire, 2000 bissextile).',
      hints: [
        'Divisible par k se traduit par annee MOD k = 0 ; non divisible par 100 se traduit par annee MOD 100 ≠ 0 (ou <> 0).',
        'Combinez avec parenthèses : (annee MOD 4 = 0 ET annee MOD 100 ≠ 0) OU (annee MOD 400 = 0).'
      ]
    },
    starter: `Algorithme AnneeBissextile
Variables annee : Entier
Variables bissextile : Booléen
Début
  Lire(annee)
  // À compléter : calculer bissextile avec MOD, ET, OU puis écrire "bissextile" ou "ordinaire".
Fin
`,
    examples: [
      { stdin: '2024', expected: 'bissextile', note: '2024 est divisible par 4 et pas par 100.' }
    ],
    tests: [
      { label: 'Siècle non bissextile', stdin: '1900', expected: 'ordinaire' },
      { label: 'Exception du millénaire', stdin: '2000', expected: 'bissextile' },
      { label: 'Année commune', stdin: '2023', expected: 'ordinaire' },
      { label: 'Année bissextile ordinaire', stdin: '2028', expected: 'bissextile' }
    ],
    solution: `Algorithme AnneeBissextile
Variables annee : Entier
Variables bissextile : Booléen
Début
  Lire(annee)
  bissextile ← (annee MOD 4 = 0 ET annee MOD 100 ≠ 0) OU (annee MOD 400 = 0)
  Si bissextile Alors
    Écrire("bissextile")
  Sinon
    Écrire("ordinaire")
  Fin-Si
Fin
`,
    takeaway: 'Pour combiner ET et OU dans une règle métier, les parenthèses rendent la priorité explicite et sûre.'
  }),

  entry({
    id: 'algo-c3-e8',
    title: 'Tarif de bus selon l’âge et la carte',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['kw.si', 'kw.sinonsi', 'concept.operateurs-logiques'],
      format: 'Éditeur pseudo-code',
      context: 'Une compagnie de bus applique un tarif selon l’âge du voyageur et la possession éventuelle d’une carte étudiante (1 = oui, 0 = non).',
      given: 'Deux entiers, un par ligne : age (entier positif ou nul) et carte (1 si carte étudiante, 0 sinon).',
      expected: 'Écrivez le tarif entier : gratuit (0) pour un enfant de moins de 6 ans ; tarif réduit (200) pour tout mineur (moins de 18 ans) ainsi que pour un voyageur de 25 ans ou moins muni d’une carte étudiante ; plein tarif (500) dans tous les autres cas.',
      example: 'Pour 22 ans avec carte (1), le voyageur a au plus 25 ans avec carte : le programme écrit 200. Ce cas voisin n’est pas celui évalué.',
      success: 'Le tarif exact (0, 200 ou 500) sur toutes les frontières d’âge et avec ou sans carte.',
      hints: [
        'Testez d’abord age < 6 (gratuit = 0).',
        'Dans le Sinon Si, regroupez avec des parenthèses : age < 18 OU (age <= 25 ET carte = 1).',
        'Tous les autres cas tombent dans Sinon (500).'
      ]
    },
    starter: `Algorithme TarifBus
Variables age, carte : Entier
Début
  Lire(age)
  Lire(carte)
  // À compléter : afficher 0, 200 ou 500 selon les règles de tarif.
Fin
`,
    examples: [
      { stdin: '22\n1', expected: '200', note: 'Moins de 26 ans avec carte étudiante : tarif réduit 200.' }
    ],
    tests: [
      { label: 'Enfant gratuit', stdin: '5\n0', expected: '0' },
      { label: 'Jeune sans carte (6 ans)', stdin: '6\n0', expected: '200' },
      { label: 'Majeur 18 ans sans carte', stdin: '18\n0', expected: '500' },
      { label: 'Étudiant borne 25 ans', stdin: '25\n1', expected: '200' },
      { label: '26 ans avec carte (plein tarif)', stdin: '26\n1', expected: '500' }
    ],
    solution: `Algorithme TarifBus
Variables age, carte : Entier
Début
  Lire(age)
  Lire(carte)
  Si age < 6 Alors
    Écrire(0)
  Sinon Si age < 18 OU (age <= 25 ET carte = 1) Alors
    Écrire(200)
  Sinon
    Écrire(500)
  Fin-Si
Fin
`,
    takeaway: 'En combinant Sinon Si et opérateurs logiques parenthésés, chaque cas de tarif est couvert sans chevauchement.'
  })
];

const positioned = exercises.map((ex, idx) => ({ ...ex, position: idx + 1 }));
module.exports = [
  ...positioned.filter(ex => ex.language !== 'analyse'),
  ...positioned.filter(ex => ex.language === 'analyse')
];
