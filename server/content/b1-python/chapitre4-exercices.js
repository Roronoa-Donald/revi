'use strict';

/**
 * Exercices du chapitre 4 de « Python B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notions autorisées : Ch.1-3 + list, append, sort, sorted, sum, indexation/tranches,
 * split, join, strip, tuple, dict, get, items/keys/values, set.
 * Identifiants historiques conservés : py-c4-e1, py-c4-e2, py-c4-e3,
 * et py-c3-e1 (calcul_statistiques, déplacé du Ch.3 avec idChapter: 3 car il manipule des listes).
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 4);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'py-c4-e4',
    title: 'Choisir la structure, lire [-1] et découper une tranche',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['py.list', 'py.tuple', 'py.dict', 'py.set'],
      format: 'Grille d’association et saisie',
      context: 'Avant d’écrire du code sur des collections, vous choisissez la structure adaptée à chaque besoin et vous vérifiez l’indexation Python.',
      given: 'Cas 1 : reliez quatre besoins à la structure Python la plus adaptée : (1) notes dans l’ordre qu’on peut modifier, (2) coordonnées (x, y) figées, (3) associer chaque prénom à sa moyenne, (4) retenir des identifiants sans doublon.\nCas 2 : avec notes = [12, 15, 9, 18], que vaut notes[-1] ?\nCas 3 : avec mots = ["Jean", "12", "15", "14"], combien d’éléments contient la tranche mots[1:] ?',
      expected: 'Cas 1 : associez chaque besoin à sa structure. Cas 2 et 3 : saisissez l’entier exact.',
      example: 'Pour vals = [10, 20, 30], vals[0] vaut 10 (indexation à partir de 0) et vals[-1] renvoie le dernier élément. Ce cas voisin n’est pas celui évalué.',
      success: 'Quatre associations exactes et les deux entiers exacts.',
      hints: [
        'Comparez chaque besoin selon trois critères : modifiable ou figé, accès par clé ou par position, et unicité stricte des éléments.',
        'L’indice -1 désigne le dernier élément ; la tranche [1:] part de l’indice 1 jusqu’à la fin.'
      ]
    },
    starter: grid('py-c4-e4', 'Structures et indexation', [
      {
        label: 'Choisir entre list, tuple, dict et set',
        data: ['Reliez chaque besoin à la structure Python correspondante.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Notes ordonnées et modifiables',
            'Coordonnées (x, y) figées',
            'Associer un prénom à sa moyenne',
            'Identifiants sans aucun doublon'
          ],
          right: ['tuple', 'dict', 'list', 'set']
        })
      },
      { label: 'Valeur de [12, 15, 9, 18][-1]', data: ['Saisissez l’entier obtenu :'], widget: 'number' },
      { label: 'Longueur de ["Jean", "12", "15", "14"][1:]', data: ['Combien d’éléments contient cette tranche ?'], widget: 'number' }
    ]),
    examples: [{ stdin: '[10, 20, 30][0] vaut 10.', expected: '10' }],
    tests: [
      { label: 'Choix des 4 structures', stdin: 'cas:1', expected: '1=3 2=1 3=2 4=4' },
      { label: 'Indice négatif [-1]', stdin: 'cas:2', expected: '18', mode: 'exact' },
      { label: 'Tranche [1:]', stdin: 'cas:3', expected: '3', mode: 'exact' }
    ],
    solution: gridSolution(['1=3 2=1 3=2 4=4', '18', '3']),
    takeaway: 'list = ordonnée modifiable, tuple = ordonnée figée, dict = clé→valeur, set = éléments uniques ; [-1] lit la fin et [1:] exclut le premier élément.'
  }),

  entry({
    id: 'py-c4-e5',
    title: 'Filtrer les notes admises dans une liste',
    language: 'python',
    contract: {
      level: 'guidé',
      notions: ['py.list', 'py.list-methods'],
      format: 'Éditeur Python',
      context: 'À partir d’une série de notes entières, vous construisez une nouvelle liste contenant uniquement les notes supérieures ou égales à 10.',
      given: 'Un entier n sur la première ligne, suivi de n notes entières.',
      expected: 'Construisez la liste des notes >= 10 (dans l’ordre reçu), puis affichez sa longueur sur une première ligne et la liste sur la seconde.',
      example: 'Pour 4 notes (8, 12, 10, 5), le programme affiche 2 puis [12, 10]. Ce cas voisin n’est pas celui évalué.',
      success: 'Nombre exact d’admis puis affichage Python exact de la liste filtrée.',
      hints: [
        'Créez une liste vide admis = [] avant la boucle, puis ajoutez chaque note valide avec admis.append(note).',
        'Affichez d’abord len(admis) puis admis sur deux lignes séparées.'
      ]
    },
    starter: `n = int(input())
admis = []

# À compléter : lire les n notes, garder celles >= 10 dans admis, puis afficher len(admis) et admis.
`,
    examples: [
      { stdin: '4\n8\n12\n10\n5', expected: '2\n[12, 10]', note: 'Seules 12 et 10 sont supérieures ou égales à 10.' }
    ],
    tests: [
      { label: 'Aucun admis', stdin: '2\n4\n9', expected: '0\n[]' },
      { label: 'Tous admis', stdin: '3\n10\n15\n20', expected: '3\n[10, 15, 20]' },
      { label: 'Mélange', stdin: '5\n14\n7\n10\n9\n18', expected: '3\n[14, 10, 18]' }
    ],
    solution: `n = int(input())
admis = []

for i in range(n):
    note = int(input())
    if note >= 10:
        admis.append(note)

print(len(admis))
print(admis)
`,
    takeaway: 'Le motif liste = [] puis liste.append(x) sous condition filtre proprement une séquence.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'py-c4-e6',
    title: 'Mots uniques triés avec set, sorted et join',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.str-split', 'py.set', 'py.list-methods'],
      format: 'Éditeur Python',
      context: 'Un index de mots-clés nettoie une liste de tags saisis sur une ligne en supprimant les doublons et en les classant par ordre alphabétique.',
      given: 'Une ligne contenant des mots séparés par des espaces (en minuscules).',
      expected: 'Supprimez les doublons, triez les mots par ordre alphabétique, puis affichez-les sur une seule ligne séparés par une virgule suivie d’un espace (", ").',
      example: 'Pour « sql python linux python », le programme affiche « linux, python, sql ». Ce cas voisin n’est pas celui évalué.',
      success: 'Une seule ligne triée sans doublon avec le séparateur « ,  ».',
      hints: [
        'Découpez la ligne avec .split(), supprimez les doublons avec set(), puis triez avec sorted().',
        'Assemblez la liste triée en une seule chaîne grâce à ", ".join(mots_tries).'
      ]
    },
    starter: `ligne = input()

# À compléter : dédoublonner, trier et afficher séparés par ", ".
`,
    examples: [
      { stdin: 'sql python linux python', expected: 'linux, python, sql', note: 'Doublon « python » retiré, ordre alphabétique.' }
    ],
    tests: [
      { label: 'Un seul mot répété', stdin: 'git git git', expected: 'git' },
      { label: 'Déjà uniques mais désordonnés', stdin: 'zola balzac hugo', expected: 'balzac, hugo, zola' },
      { label: 'Plusieurs doublons', stdin: 'b a c a b', expected: 'a, b, c' }
    ],
    solution: `ligne = input()

uniques = sorted(set(ligne.split()))
print(", ".join(uniques))
`,
    takeaway: 'Enchaîner split() → set() → sorted() → join() nettoie et trie un jeu de mots en une ligne lisible.'
  }),

  entry({
    id: 'py-c4-e7',
    title: 'Cumul d’un stock par article avec dict.get()',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.dict', 'py.dict-methods', 'py.str-split'],
      format: 'Éditeur Python',
      context: 'Un entrepôt reçoit plusieurs livraisons mentionnant un nom d’article et une quantité ; vous cumulez le stock total de chaque article dans un dictionnaire.',
      given: 'Un entier n, suivi de n lignes « article quantite », puis une dernière ligne contenant le nom de l’article recherché.',
      expected: 'Cumulez les quantités par article dans un dictionnaire et affichez le stock total de l’article recherché (0 s’il n’a jamais été livré).',
      example: 'Pour 2 livraisons (« stylo 4 », « cahier 2 ») et la recherche « stylo », le programme affiche 4 ; pour « gomme », il affiche 0. Ce cas voisin n’est pas celui évalué.',
      success: 'Quantité cumulée exacte, ou 0 sans KeyError lorsque l’article est absent.',
      hints: [
        'Pour chaque ligne, séparez nom et quantité avec .split() et convertissez la quantité avec int().',
        'Utilisez stock[article] = stock.get(article, 0) + quantite, puis stock.get(cible, 0) pour l’affichage final.'
      ]
    },
    starter: `n = int(input())
stock = {}

# À compléter : cumuler les n livraisons puis lire la cible et afficher son stock.
`,
    examples: [
      { stdin: '2\nstylo 4\ncahier 2\nstylo', expected: '4', note: '4 stylos enregistrés.' }
    ],
    tests: [
      { label: 'Article absent', stdin: '2\nclavier 3\nsouris 5\nwebcam', expected: '0' },
      { label: 'Cumul sur plusieurs lignes', stdin: '3\ncle 5\ncable 3\ncle 7\ncle', expected: '12' },
      { label: 'Une seule livraison', stdin: '1\necran 2\necran', expected: '2' }
    ],
    solution: `n = int(input())
stock = {}

for i in range(n):
    morceaux = input().split()
    article = morceaux[0]
    quantite = int(morceaux[1])
    stock[article] = stock.get(article, 0) + quantite

cible = input()
print(stock.get(cible, 0))
`,
    takeaway: 'dict.get(cle, 0) évite KeyError aussi bien lors du cumul que lors de la consultation d’une clé absente.'
  }),

  entry({
    id: 'py-c3-e1',
    idChapter: 3,
    title: 'calcul_statistiques — sujet d’examen',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.def', 'py.list', 'py.list-methods', 'py.tuple', 'py.len'],
      format: 'Éditeur Python',
      context: 'Dans un sujet d’examen, vous écrivez une fonction qui parcourt une liste de notes une seule fois et renvoie à la fois la moyenne et la note maximale sous forme de tuple.',
      given: 'Un entier n ≥ 1 sur la première ligne, suivi de n notes entières.',
      expected: 'Complétez calcul_statistiques(liste_notes) pour qu’elle renvoie le couple (moyenne, max_note) sans utiliser sum() ni max(). Le programme affiche la moyenne à deux décimales suivie du maximum, séparés par un espace.',
      example: 'Pour 5 notes (12, 15, 14, 9, 18), la sortie est « 13.60 18 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Couple (moyenne, max_note) exact et formaté avec deux décimales pour la moyenne.',
      hints: [
        'Pour renvoyer deux résultats, séparez-les par une virgule après return : Python construit automatiquement un tuple dépaquetable.',
        'Initialisez le maximum candidat avec le premier élément de la liste (liste_notes[0]) avant de parcourir la liste.',
        'Calculez la somme dans la même boucle, puis divisez par len(liste_notes) pour obtenir la moyenne.'
      ]
    },
    starter: `def calcul_statistiques(liste_notes):
    # À compléter : renvoyer le couple (moyenne, max_note) sans sum() ni max().
    return -1.0, -1


n = int(input())
notes = []
for i in range(n):
    notes.append(int(input()))

moyenne, maximum = calcul_statistiques(notes)
print(f"{moyenne:.2f} {maximum}")
`,
    examples: [
      { stdin: '5\n12\n15\n14\n9\n18', expected: '13.60 18', note: 'Moyenne 13.60 et maximum 18.' }
    ],
    tests: [
      { label: 'Un seul élément', stdin: '1\n10', expected: '10.00 10' },
      { label: 'Toutes les notes à zéro', stdin: '3\n0\n0\n0', expected: '0.00 0' },
      { label: 'Quatre notes', stdin: '4\n7\n20\n3\n11', expected: '10.25 20' }
    ],
    solution: `def calcul_statistiques(liste_notes):
    total = 0
    maximum = liste_notes[0]
    for note in liste_notes:
        total += note
        if note > maximum:
            maximum = note
    return total / len(liste_notes), maximum


n = int(input())
notes = []
for i in range(n):
    notes.append(int(input()))

moyenne, maximum = calcul_statistiques(notes)
print(f"{moyenne:.2f} {maximum}")
`,
    takeaway: 'return a, b renvoie un tuple dépaquetable directement par l’appelant (moyenne, maximum = ...).'
  }),

  entry({
    id: 'py-c4-e1',
    title: 'Liste, tri et tuple',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.list', 'py.list-methods', 'py.tuple', 'py.len'],
      format: 'Éditeur Python',
      context: 'Vous construisez une liste filtrée des entiers pairs de 1 à n, vous la triez puis vous la figez en tuple immuable pour la transmettre.',
      given: 'Un entier n ≥ 1 sur une ligne.',
      expected: 'Construisez la liste des nombres pairs de 1 à n inclus, triez-la, convertissez-la en tuple, puis affichez sa longueur sur une première ligne et le tuple sur la seconde.',
      example: 'Pour n = 20, le programme affiche 10 puis (2, 4, 6, 8, 10, 12, 14, 16, 18, 20). Ce cas voisin n’est pas celui évalué.',
      success: 'Longueur exacte puis représentation Python du tuple (y compris () si aucun nombre pair).',
      hints: [
        'Testez la parité avec valeur % 2 == 0 dans une boucle sur range(1, n + 1) et ajoutez chaque pair avec append().',
        'Utilisez sorted() puis tuple() pour figer le résultat ; affichez len(resultat) puis resultat.'
      ]
    },
    starter: `n = int(input())

# À compléter : construire la liste des pairs de 1 à n, la trier, la convertir en tuple.
`,
    examples: [
      { stdin: '20', expected: '10\n(2, 4, 6, 8, 10, 12, 14, 16, 18, 20)', note: 'Dix nombres pairs, du plus petit au plus grand.' }
    ],
    tests: [
      { label: 'Borne basse', stdin: '1', expected: '0\n()' },
      { label: 'Petit intervalle', stdin: '7', expected: '3\n(2, 4, 6)' },
      { label: 'Intermédiaire', stdin: '10', expected: '5\n(2, 4, 6, 8, 10)' }
    ],
    solution: `n = int(input())

pairs = []
for valeur in range(1, n + 1):
    if valeur % 2 == 0:
        pairs.append(valeur)

resultat = tuple(sorted(pairs))
print(len(resultat))
print(resultat)
`,
    takeaway: 'Construisez la liste filtrée, triez-la avec sorted() puis figez-la en tuple().'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'py-c4-e2',
    title: 'Moyennes d’une promotion — sujet d’examen',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['py.list', 'py.str-split', 'py.len', 'concept.fstrings'],
      format: 'Éditeur Python',
      context: 'Un relevé tabulaire contient le nom et les trois notes de chaque étudiant sur une seule ligne ; vous calculez et affichez chaque moyenne.',
      given: 'Un entier n, suivi de n lignes au format « nom note1 note2 note3 ».',
      expected: 'Pour chaque ligne, dans l’ordre reçu, affichez le nom suivi d’un espace et de la moyenne des trois notes formatée à deux décimales.',
      example: 'Pour « Jean 12 15 14 » et « Marie 18 17 19 », le programme affiche « Jean 13.67 » puis « Marie 18.00 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Exactement n lignes au format « nom moyenne » à deux décimales.',
      hints: [
        'Découpez chaque ligne sur les espaces avec .split() : le premier élément est le nom, la tranche [1:] contient les notes en texte.',
        'Convertissez chaque note en entier avec int() avant de les additionner, puis divisez par le nombre de notes.'
      ]
    },
    starter: `n = int(input())

# À compléter : lire chaque ligne, calculer la moyenne et afficher nom + moyenne (2 décimales).
`,
    examples: [
      { stdin: '2\nJean 12 15 14\nMarie 18 17 19', expected: 'Jean 13.67\nMarie 18.00', note: 'Deux lignes lues, deux lignes affichées, dans le même ordre.' }
    ],
    tests: [
      { label: 'Un seul étudiant', stdin: '1\nPaul 10 10 10', expected: 'Paul 10.00' },
      { label: 'Trois étudiants', stdin: '3\nA 20 20 20\nB 0 0 1\nC 9 9 8', expected: 'A 20.00\nB 0.33\nC 8.67' },
      { label: 'Notes hétérogènes', stdin: '2\nZoé 5 20 13\nAli 14 7 12', expected: 'Zoé 12.67\nAli 11.00' }
    ],
    solution: `n = int(input())

for i in range(n):
    morceaux = input().split()
    nom = morceaux[0]
    total = 0
    for valeur in morceaux[1:]:
        total += int(valeur)
    moyenne = total / len(morceaux[1:])
    print(nom, f"{moyenne:.2f}")
`,
    takeaway: 'split() et les tranches [1:] séparent proprement un en-tête textuel des valeurs numériques qui le suivent.'
  }),

  entry({
    id: 'py-c4-e3',
    title: 'Fréquence des mots',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['py.dict', 'py.dict-methods', 'py.str-split', 'py.str-case'],
      format: 'Éditeur Python',
      context: 'Un analyseur lexical compte combien de fois chaque mot apparaît dans une phrase, sans tenir compte de la casse.',
      given: 'Une ligne de texte contenant des mots séparés par des espaces.',
      expected: 'Affichez chaque mot en minuscules suivi d’un espace et de son nombre d’occurrences, un mot par ligne, dans l’ordre de sa première apparition.',
      example: 'Pour « le chat le chien le rat », la sortie est « le 3 », « chat 1 », « chien 1 », « rat 1 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Une ligne par mot distinct, en minuscules, dans l’ordre de première apparition, avec son compteur exact.',
      hints: [
        'Normalisez en minuscules avec .lower() puis découpez en mots avec .split().',
        'Utilisez frequences[mot] = frequences.get(mot, 0) + 1 pour compter sans lever KeyError : en Python 3, le dictionnaire conserve l’ordre d’insertion.'
      ]
    },
    starter: `texte = input()

# À compléter : compter les occurrences de chaque mot en minuscules.
`,
    examples: [
      { stdin: 'le chat le chien le rat', expected: 'le 3\nchat 1\nchien 1\nrat 1', note: 'Le premier mot apparaît trois fois.' }
    ],
    tests: [
      { label: 'Un seul mot répété', stdin: 'python python', expected: 'python 2' },
      { label: 'Trois mots distincts', stdin: 'un deux trois', expected: 'un 1\ndeux 1\ntrois 1' },
      { label: 'Alternance', stdin: 'a b a b a', expected: 'a 3\nb 2' },
      { label: 'Casse mixte', stdin: 'Python PYTHON py', expected: 'python 2\npy 1' }
    ],
    solution: `texte = input()

frequences = {}
for mot in texte.lower().split():
    frequences[mot] = frequences.get(mot, 0) + 1

for mot, nb in frequences.items():
    print(mot, nb)
`,
    takeaway: 'Le motif frequences[mot] = frequences.get(mot, 0) + 1 évite KeyError et préserve l’ordre de première apparition.'
  })
];

module.exports = exercises;
