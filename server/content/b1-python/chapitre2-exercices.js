'use strict';

/**
 * Exercices du chapitre 2 de « Python B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notions autorisées : Ch.1 + booléens (==, !=, <, <=, >, >=, and, or, not, in),
 * if/elif/else, for/range, while/break/continue, lower/upper.
 * Aucun def, aucune liste, aucun len/sum/split/try.
 * Identifiants historiques conservés : py-c2-e1, py-c2-e2, py-c2-e3.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 2);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'py-c2-e4',
    title: 'Évaluer conditions booléennes et ordre if / elif / else',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.booleens', 'py.if'],
      format: 'Menus fermés',
      context: 'Avant d’écrire vos branchements conditionnels, vous vérifiez l’évaluation des opérateurs booléens et l’effet de l’ordre des tests.',
      given: 'Cas 1 : valeur de (8 >= 10) or (4 < 6).\nCas 2 : valeur de not (5 == 5).\nCas 3 : avec note = 16, que renvoie un bloc qui teste d’abord if note >= 10: print("Passable") puis elif note >= 16: print("Très bien") ?',
      expected: 'Cas 1 et 2 : choisissez True ou False. Cas 3 : choisissez ce que Python affiche réellement.',
      example: 'Pour (3 > 1) and (2 > 5), le premier membre est vrai mais le second est faux, donc l’expression vaut False. Ce cas voisin n’est pas celui évalué.',
      success: 'Les deux verdicts booléens exacts et la sortie produite par la première branche satisfaite.',
      hints: [
        'or renvoie vrai dès qu’au moins un des deux côtés est vrai ; not inverse la valeur logique.',
        'Dans une cascade if / elif / else, Python exécute la première branche vraie et ignore toutes les suivantes.'
      ]
    },
    starter: grid('py-c2-e4', 'Booléens et cascade if/elif', [
      { label: '(8 >= 10) or (4 < 6)', data: ['Quelle valeur booléenne obtient-on ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['True', 'False'] }) },
      { label: 'not (5 == 5)', data: ['Quelle valeur booléenne obtient-on ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['True', 'False'] }) },
      { label: 'note = 16 avec if note >= 10 avant elif note >= 16', data: ['Qu’affiche Python ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Très bien', 'Passable', 'Passable puis Très bien'] }) }
    ]),
    examples: [{ stdin: '(3 > 1) and (2 > 5) vaut False.', expected: 'False' }],
    tests: [
      { label: 'Disjonction or', stdin: 'cas:1', expected: '1' },
      { label: 'Négation not', stdin: 'cas:2', expected: '2' },
      { label: 'Ordre des branches', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1', '2', '2']),
    takeaway: 'En cascade if / elif / else, seule la première branche vraie s’exécute : testez toujours du palier le plus restrictif au plus général.'
  }),

  entry({
    id: 'py-c2-e5',
    title: 'Tracer range(), while, break et continue',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['py.for', 'py.while'],
      format: 'Saisie numérique de trace',
      context: 'Vous déroulez à la main trois petites boucles Python pour prévoir exactement le nombre de tours et la valeur finale.',
      given: 'Cas 1 : combien de valeurs produit range(2, 14, 2) ?\nCas 2 : valeur finale de total après :\n  total = 0\n  for k in range(1, 6):\n      if k == 3:\n          continue\n      total += k\nCas 3 : valeur finale de x après :\n  x = 1\n  while x < 20:\n      if x == 4:\n          break\n      x *= 2',
      expected: 'Saisissez l’entier exact pour chaque cas.',
      example: 'Pour range(1, 6), Python produit 1, 2, 3, 4, 5 : exactement 5 valeurs (la borne 6 est exclue). Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois entiers exacts de la trace.',
      hints: [
        'La borne de fin de range(debut, fin, pas) est toujours exclue : listez les valeurs atteintes avant d’atteindre fin.',
        'continue saute uniquement le reste du tour courant et passe au suivant ; break quitte définitivement la boucle.'
      ]
    },
    starter: grid('py-c2-e5', 'Trace de boucles Python', [
      { label: 'Nombre de valeurs de range(2, 14, 2)', data: ['Combien de valeurs sont produites ?'], widget: 'number' },
      { label: 'Valeur finale de total avec continue quand k == 3', data: ['Saisissez la valeur finale de total :'], widget: 'number' },
      { label: 'Valeur finale de x avec break quand x == 4', data: ['Saisissez la valeur finale de x :'], widget: 'number' }
    ]),
    examples: [{ stdin: 'range(1, 6) produit 5 valeurs.', expected: '5' }],
    tests: [
      { label: 'Nombre de valeurs range', stdin: 'cas:1', expected: '6', mode: 'exact' },
      { label: 'Effet de continue', stdin: 'cas:2', expected: '12', mode: 'exact' },
      { label: 'Effet de break', stdin: 'cas:3', expected: '4', mode: 'exact' }
    ],
    solution: gridSolution(['6', '12', '4']),
    takeaway: 'range exclut sa borne haute ; continue passe au tour suivant sans quitter la boucle, tandis que break l’interrompt immédiatement.'
  }),

  entry({
    id: 'py-c2-e6',
    title: 'Pair ou impair',
    language: 'python',
    contract: {
      level: 'guidé',
      notions: ['concept.booleens', 'py.if'],
      format: 'Éditeur Python',
      context: 'Un programme de contrôle d’accès répartit des billets numérotés vers deux files selon la parité du numéro.',
      given: 'Un entier relatif n lu sur l’entrée standard.',
      expected: 'Affichez « pair » si n est divisible par 2, et « impair » sinon.',
      example: 'Pour n = 14, le programme affiche « pair » ; pour n = 9, il affiche « impair ». Ce cas voisin n’est pas celui évalué.',
      success: 'Le mot exact en minuscules pour tout entier positif, nul ou négatif.',
      hints: [
        'Un entier est pair si le reste de sa division par 2 vaut zéro : utilisez l’opérateur % et la comparaison ==.',
        'Un seul bloc if / else suffit, car un entier qui n’est pas pair est nécessairement impair.'
      ]
    },
    starter: `n = int(input())

# À compléter : afficher "pair" ou "impair".
`,
    examples: [
      { stdin: '14', expected: 'pair', note: '14 % 2 vaut 0.' }
    ],
    tests: [
      { label: 'Zéro est pair', stdin: '0', expected: 'pair' },
      { label: 'Impair positif', stdin: '7', expected: 'impair' },
      { label: 'Pair négatif', stdin: '-8', expected: 'pair' },
      { label: 'Impair négatif', stdin: '-3', expected: 'impair' }
    ],
    solution: `n = int(input())

if n % 2 == 0:
    print("pair")
else:
    print("impair")
`,
    takeaway: 'Le test n % 2 == 0 fonctionne aussi bien pour les entiers positifs, zéro et les négatifs.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'py-c2-e7',
    title: 'Compte à rebours avec while',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.while'],
      format: 'Éditeur Python',
      context: 'Un minuteur de lancement affiche chaque seconde restante d’un entier n jusqu’à 0 inclus à l’aide d’une boucle while.',
      given: 'Un entier n ≥ 0 sur une ligne.',
      expected: 'À l’aide d’une boucle while, affichez les entiers décroissants de n jusqu’à 0 inclus, un par ligne.',
      example: 'Pour n = 3, le programme affiche 3, 2, 1 puis 0 sur quatre lignes. Ce cas voisin n’est pas celui évalué.',
      success: 'Exactement n + 1 lignes décroissantes se terminant par 0.',
      hints: [
        'Tant que n est supérieur ou égal à zéro, affichez n puis décrémentez n de 1.',
        'Vérifiez que la condition d’entrée inclut zéro afin que 0 soit bien affiché avant l’arrêt.'
      ]
    },
    starter: `n = int(input())

# À compléter : boucle while affichant n jusqu'à 0 inclus.
`,
    examples: [
      { stdin: '3', expected: '3\n2\n1\n0', note: 'Décompte complet jusqu’à 0 inclus.' }
    ],
    tests: [
      { label: 'Départ à zéro', stdin: '0', expected: '0' },
      { label: 'Départ à un', stdin: '1', expected: '1\n0' },
      { label: 'Départ à quatre', stdin: '4', expected: '4\n3\n2\n1\n0' }
    ],
    solution: `n = int(input())

while n >= 0:
    print(n)
    n -= 1
`,
    takeaway: 'Dans une boucle while, assurez-vous que la variable testée progresse vers la condition de sortie à chaque tour.'
  }),

  entry({
    id: 'py-c2-e8',
    title: 'Compter les voyelles non accentuées',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.for', 'py.if', 'concept.booleens', 'py.str-case'],
      format: 'Éditeur Python',
      context: 'Un utilitaire d’analyse de texte compte le nombre de voyelles non accentuées (a, e, i, o, u, y, majuscules ou minuscules) dans une phrase saisie.',
      given: 'Une ligne de texte sur l’entrée standard.',
      expected: 'Affichez un entier : le nombre de caractères de la ligne appartenant aux six voyelles non accentuées a, e, i, o, u, y (casse ignorée).',
      example: 'Pour « Bonjour Python », les voyelles non accentuées sont o, o, u, y, o : le programme affiche 5. Ce cas voisin n’est pas celui évalué.',
      success: 'Un entier exact tenant compte des majuscules grâce à .lower(), sans compter les lettres accentuées.',
      hints: [
        'Parcourez chaque caractère de phrase.lower() avec une boucle for.',
        'L’opérateur in permet de tester directement si un caractère figure dans la chaîne "aeiouy".'
      ]
    },
    starter: `phrase = input()

# À compléter : compter les voyelles non accentuées (a, e, i, o, u, y).
`,
    examples: [
      { stdin: 'Bonjour Python', expected: '5', note: 'o, o, u, y, o : 5 voyelles non accentuées.' }
    ],
    tests: [
      { label: 'Tout en majuscules', stdin: 'BONJOUR', expected: '3' },
      { label: 'Lettres accentuées exclues', stdin: 'Été', expected: '0' },
      { label: 'Mot avec y', stdin: 'Rythme', expected: '2' },
      { label: 'Aucune voyelle', stdin: 'bcdfg', expected: '0' }
    ],
    solution: `phrase = input()

compteur = 0
for caractere in phrase.lower():
    if caractere in "aeiouy":
        compteur += 1

print(compteur)
`,
    takeaway: 'for caractere in texte.lower() combiné à l’opérateur in permet de filtrer une chaîne caractère par caractère.'
  }),

  entry({
    id: 'py-c2-e1',
    title: 'Somme des entiers de 1 à n',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.for'],
      format: 'Éditeur Python',
      context: 'Vous calculez la somme des entiers consécutifs de 1 jusqu’à une borne n en accumulant chaque valeur dans une boucle for.',
      given: 'Un entier n ≥ 0 lu sur l’entrée standard.',
      expected: 'Affichez la somme 1 + 2 + … + n à l’aide d’une boucle for et d’un accumulateur.',
      example: 'Pour n = 10, le programme affiche 55. Ce cas voisin n’est pas celui évalué.',
      success: 'La somme entière exacte, y compris 0 lorsque n vaut 0.',
      hints: [
        'La borne de fin de range() n’est jamais atteinte : pour inclure n, allez jusqu’à n + 1.',
        'Initialisez l’accumulateur avant la boucle : s’il est remis à zéro à l’intérieur, il perd les tours précédents.',
        'Étapes : total = 0 ; pour chaque entier i de 1 à n inclus, total += i ; afficher total après la boucle.'
      ]
    },
    starter: `n = int(input())

# À compléter : accumuler les entiers de 1 à n avec une boucle for.
`,
    examples: [
      { stdin: '10', expected: '55', note: '1 + 2 + … + 10 = 55.' }
    ],
    tests: [
      { label: 'Cas limite', stdin: '1', expected: '1' },
      { label: 'Cas nul', stdin: '0', expected: '0' },
      { label: 'Grande valeur', stdin: '100', expected: '5050' }
    ],
    solution: `n = int(input())

total = 0
for i in range(1, n + 1):
    total += i

print(total)
`,
    takeaway: 'Une boucle d’accumulation initialise total = 0 avant d’itérer sur range(1, n + 1).'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'py-c2-e2',
    title: 'Décision d’admission',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['concept.booleens', 'py.if', 'py.for'],
      format: 'Éditeur Python',
      context: 'Un jury d’examen classe automatiquement une série de notes entières en trois décisions : Admis, Rattrapage ou Ajourné.',
      given: 'Un entier n sur la première ligne, suivi de n lignes contenant chacune une note entière.',
      expected: 'Pour chaque note, affichez sur une ligne : « Admis » si note ≥ 10, « Rattrapage » si note est entre 8 et 9 inclus, et « Ajourné » sinon.',
      example: 'Pour 3 notes (12, 9, 5), le programme affiche Admis, puis Rattrapage, puis Ajourné. Ce cas voisin n’est pas celui évalué.',
      success: 'Exactement n lignes contenant la décision exacte (respecter majuscules et accents).',
      hints: [
        'L’ordre des conditions change le résultat : si vous testez les seuils par le haut, commencez par le seuil de 10.',
        'Dans une cascade if / elif / else, la première branche satisfaite prend la main et les suivantes sont ignorées.',
        'Étapes : pour chaque note lue, tester >= 10, puis >= 8 en elif, sinon else — un seul print() par note.'
      ]
    },
    starter: `n = int(input())

for i in range(n):
    note = int(input())
    # À compléter : afficher la bonne décision.
`,
    examples: [
      { stdin: '3\n12\n9\n5', expected: 'Admis\nRattrapage\nAjourné', note: '12 est admis, 9 passe en rattrapage, 5 est ajourné.' }
    ],
    tests: [
      { label: 'Note limite', stdin: '1\n10', expected: 'Admis' },
      { label: 'Deux notes proches', stdin: '2\n8\n7', expected: 'Rattrapage\nAjourné' },
      { label: 'Quatre notes', stdin: '4\n20\n11\n9\n0', expected: 'Admis\nAdmis\nRattrapage\nAjourné' }
    ],
    solution: `n = int(input())

for i in range(n):
    note = int(input())
    if note >= 10:
        print("Admis")
    elif note >= 8:
        print("Rattrapage")
    else:
        print("Ajourné")
`,
    takeaway: 'Ordonnez vos branches if / elif du cas le plus restrictif vers le plus général pour ne jamais masquer un palier.'
  }),

  entry({
    id: 'py-c2-e3',
    title: 'Somme des chiffres d’un nombre',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['py.for', 'py.while', 'py.int'],
      format: 'Éditeur Python',
      context: 'Un algorithme de clé de contrôle calcule la somme de tous les chiffres qui composent un identifiant entier positif ou nul.',
      given: 'Un entier positif ou nul sur une ligne.',
      expected: 'Affichez un seul entier : la somme de tous les chiffres de ce nombre.',
      example: 'Pour 4729, 4 + 7 + 2 + 9 donne 22. Ce cas voisin n’est pas celui évalué.',
      success: 'La somme entière exacte, y compris pour 0.',
      hints: [
        'Deux approches marchent : convertir le nombre en texte avec str() pour parcourir ses caractères, ou extraire le dernier chiffre avec % 10 et réduire par //= 10 dans un while.',
        'Si vous parcourez les caractères de str(nombre), pensez à reconvertir chaque caractère avec int() avant de l’additionner.',
        'Initialisez total = 0 avant la boucle et affichez total une seule fois après la boucle.'
      ]
    },
    starter: `nombre = int(input())

# À compléter : additionner les chiffres du nombre.
`,
    examples: [
      { stdin: '4729', expected: '22', note: '4 + 7 + 2 + 9 = 22.' }
    ],
    tests: [
      { label: 'Zéro', stdin: '0', expected: '0' },
      { label: 'Chiffres identiques', stdin: '999', expected: '27' },
      { label: 'Nombre plus long', stdin: '123456', expected: '21' }
    ],
    solution: `nombre = int(input())

total = 0
for chiffre in str(nombre):
    total += int(chiffre)

print(total)
`,
    takeaway: 'Parcourir str(nombre) avec for ou réduire nombre //= 10 avec while résout la décomposition chiffre par chiffre.'
  })
];

module.exports = exercises;
