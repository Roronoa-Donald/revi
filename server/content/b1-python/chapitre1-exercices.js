'use strict';

/**
 * Exercices du chapitre 1 de « Python B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notions autorisées : variables, types (int, float, str, bool, None), print, input,
 * conversions (int, float, str, bool), type, opérateurs (+, -, *, /, //, %, **), f-strings.
 * Aucune fonction def, aucun if, aucune boucle, aucune liste.
 * Identifiants historiques conservés : py-c1-e1, py-c1-e2, py-c1-e3.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 1);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'py-c1-e4',
    title: 'Reconnaître les types et les pièges d’écriture',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.types', 'concept.variables', 'py.type'],
      format: 'Grille de saisie et menus fermés',
      context: 'Avant d’écrire vos premiers calculs Python, vous vérifiez que vous distinguez un entier, un flottant, une chaîne et un booléen.',
      given: 'Cas 1 : quatre expressions Python à relier à leur type : 42, 3.14, "42" et True.\nCas 2 : résultat exact de la concaténation "4" + "5" (texte).\nCas 3 : comportement de l’écriture prix = 10,50 en Python.',
      expected: 'Cas 1 : associez chaque valeur à son type exact. Cas 2 : saisissez la chaîne produite (sans guillemets). Cas 3 : choisissez le diagnostic exact.',
      example: 'Pour la valeur "bonjour", le type est str ; pour "1" + "0", la valeur produite est 10 (concaténation de deux textes). Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : quatre associations exactes ; cas 2 : la concaténation exacte ; cas 3 : le type réellement produit par la virgule.',
      hints: [
        'Des guillemets autour de chiffres fabriquent toujours du texte, jamais un nombre.',
        'L’opérateur + entre deux chaînes colle leurs caractères bout à bout sans addition arithmétique.',
        'En Python, le séparateur décimal est le point ; une virgule sépare plusieurs éléments.'
      ]
    },
    starter: grid('py-c1-e4', 'Types et écriture Python', [
      {
        label: 'Associer quatre valeurs à leur type',
        data: ['Reliez chaque valeur à son type Python exact.'],
        widget: 'assoc ' + JSON.stringify({ left: ['42', '3.14', '"42"', 'True'], right: ['str', 'int', 'bool', 'float'] })
      },
      { label: 'Valeur de "4" + "5"', data: ['Saisissez exactement la chaîne obtenue (sans guillemets).'], widget: 'text' },
      {
        label: 'Effet de prix = 10,50 en Python',
        data: ['Que fabrique réellement cette affectation ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Un flottant égal à 10.5',
            'Une erreur TypeError immédiate',
            'Un couple de deux entiers (10, 50) à cause de la virgule'
          ]
        })
      }
    ]),
    examples: [{ stdin: '"1" + "0" vaut "10".', expected: '10' }],
    tests: [
      { label: 'Quatre types de base', stdin: 'cas:1', expected: '1=2 2=4 3=1 4=3' },
      { label: 'Concaténation de chiffres en str', stdin: 'cas:2', expected: '45', mode: 'exact' },
      { label: 'Virgule décimale', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1=2 2=4 3=1 4=3', '45', '3']),
    takeaway: 'Les guillemets créent une chaîne (str), le point sépare les décimales d’un float, et la virgule sépare des éléments.'
  }),

  entry({
    id: 'py-c1-e5',
    title: 'Calculer /, // et % (y compris sur négatifs et flottants)',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.operateurs'],
      format: 'Saisie de valeurs Python',
      context: 'Vous vérifiez votre maîtrise des opérateurs de division Python avant de les employer dans un programme de découpage.',
      given: 'Cas 1 : résultat exact de 19 // 6.\nCas 2 : résultat exact de 19 % 6.\nCas 3 : résultat exact de -5 // 2 (division plancher vers moins l’infini).\nCas 4 : résultat exact de 9.0 // 2 (attention au type flottant).\nCas 5 : résultat exact de 8 / 2 (division décimale).',
      expected: 'Saisissez la valeur exacte renvoyée par Python pour chaque expression (avec .0 quand le résultat est un float).',
      example: 'Pour 11 // 4, Python renvoie 2 ; pour 11 % 4, Python renvoie 3 ; pour 5.0 // 2, Python renvoie 2.0. Ce cas voisin n’est pas celui évalué.',
      success: 'Les cinq résultats exacts dans la notation Python (int ou float selon les opérandes).',
      hints: [
        'Pour deux entiers positifs, // donne le quotient entier et % le reste compris entre 0 et le diviseur exclu.',
        'Sur un négatif, // arrondit toujours vers l’entier immédiatement inférieur (vers moins l’infini), jamais vers zéro.',
        'L’opérateur / renvoie toujours un float, et // renvoie un float dès qu’un des opérandes est un float.'
      ]
    },
    starter: grid('py-c1-e5', 'Opérateurs /, // et %', [
      { label: '19 // 6', data: ['Valeur entière renvoyée par Python (le nombre seul) :'], widget: 'number' },
      { label: '19 % 6', data: ['Reste entier renvoyé par Python (le nombre seul) :'], widget: 'number' },
      { label: '-5 // 2', data: ['Quotient plancher entier (le nombre seul) :'], widget: 'number' },
      { label: '9.0 // 2', data: ['Résultat exact avec le bon type :'], widget: 'text' },
      { label: '8 / 2', data: ['Résultat exact de la division décimale :'], widget: 'text' }
    ]),
    examples: [{ stdin: '11 // 4 = 2 et 5.0 // 2 = 2.0', expected: '2' }],
    tests: [
      { label: 'Quotient entier positif', stdin: 'cas:1', expected: '3', mode: 'exact' },
      { label: 'Reste positif', stdin: 'cas:2', expected: '1', mode: 'exact' },
      { label: 'Division plancher négative', stdin: 'cas:3', expected: '-3', mode: 'exact' },
      { label: 'Division plancher flottante', stdin: 'cas:4', expected: '4.0', mode: 'exact' },
      { label: 'Division décimale', stdin: 'cas:5', expected: '4.0', mode: 'exact' }
    ],
    solution: gridSolution(['3', '1', '-3', '4.0', '4.0']),
    takeaway: 'En Python, / renvoie toujours un float ; // effectue une division plancher et renvoie un float dès qu’un opérande est un float.'
  }),

  entry({
    id: 'py-c1-e6',
    title: 'Badge d’accueil avec input(), int() et print()',
    language: 'python',
    contract: {
      level: 'guidé',
      notions: ['py.input', 'py.int', 'py.print'],
      format: 'Éditeur Python',
      context: 'Un programme d’inscription lit le prénom et l’âge actuel d’un étudiant afin d’imprimer son badge et son âge dans un an.',
      given: 'Deux lignes sur l’entrée standard : d’abord le prénom (texte), puis l’âge actuel (entier positif).',
      expected: 'Affichez exactement une ligne au format « Bonjour <prenom>, dans un an vous aurez <age+1> ans. ».',
      example: 'Pour les entrées « Awa » puis « 19 », le programme affiche « Bonjour Awa, dans un an vous aurez 20 ans. ». Ce cas voisin n’est pas celui évalué.',
      success: 'Une seule ligne respectant exactement la ponctuation, les espaces et l’âge augmenté de 1.',
      hints: [
        'Quelle fonction permet de convertir la seconde ligne lue par input() en entier avant d’ajouter 1 ?',
        'Vous pouvez passer plusieurs arguments séparés par des virgules à print() ou concaténer avec str().'
      ]
    },
    starter: `prenom = input()
age = int(input())

# À compléter : afficher "Bonjour <prenom>, dans un an vous aurez <age+1> ans."
`,
    examples: [
      { stdin: 'Awa\n19', expected: 'Bonjour Awa, dans un an vous aurez 20 ans.', note: 'L’âge est converti en entier puis augmenté de 1.' }
    ],
    tests: [
      { label: 'Étudiant majeur', stdin: 'Lina\n18', expected: 'Bonjour Lina, dans un an vous aurez 19 ans.' },
      { label: 'Étudiant de 21 ans', stdin: 'Kofi\n21', expected: 'Bonjour Kofi, dans un an vous aurez 22 ans.' },
      { label: 'Âge rond', stdin: 'Nadia\n29', expected: 'Bonjour Nadia, dans un an vous aurez 30 ans.' }
    ],
    solution: `prenom = input()
age = int(input())

print("Bonjour " + prenom + ", dans un an vous aurez", age + 1, "ans.")
`,
    takeaway: 'input() renvoie toujours un str : convertissez les nombres avec int() ou float() avant de calculer.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'py-c1-e7',
    title: 'Aire et périmètre d’un rectangle',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.variables', 'concept.operateurs', 'py.input', 'py.int', 'py.print', 'concept.fstrings'],
      format: 'Éditeur Python',
      context: 'Un menuisier saisit les dimensions d’un panneau rectangulaire en mètres pour connaître sa surface et la longueur de bordure nécessaire.',
      given: 'Deux lignes sur l’entrée standard contenant chacune un nombre décimal (float) : la longueur puis la largeur.',
      expected: 'Affichez sur deux lignes : « Aire : <aire> » puis « Périmètre : <perimetre> », chaque valeur formatée avec deux décimales.',
      example: 'Pour 4.5 et 2.0, le programme affiche « Aire : 9.00 » puis « Périmètre : 13.00 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Deux lignes exactement formatées avec deux chiffres après le point décimal.',
      hints: [
        'Quelle fonction de conversion faut-il utiliser pour lire un nombre qui peut contenir une partie décimale ?',
        'Le périmètre vaut 2 * (longueur + largeur) ; utilisez le spécificateur :.2f dans chaque f-string.'
      ]
    },
    starter: `longueur = float(input())
largeur = float(input())

# À compléter : calculer aire et périmètre puis les afficher à 2 décimales.
`,
    examples: [
      { stdin: '4.5\n2.0', expected: 'Aire : 9.00\nPérimètre : 13.00', note: '4.5 × 2.0 = 9.00 et 2 × (4.5 + 2.0) = 13.00.' }
    ],
    tests: [
      { label: 'Carré entier', stdin: '5\n5', expected: 'Aire : 25.00\nPérimètre : 20.00' },
      { label: 'Dimensions décimales', stdin: '3.25\n1.5', expected: 'Aire : 4.88\nPérimètre : 9.50' },
      { label: 'Petit panneau', stdin: '1.2\n0.5', expected: 'Aire : 0.60\nPérimètre : 3.40' }
    ],
    solution: `longueur = float(input())
largeur = float(input())

aire = longueur * largeur
perimetre = 2 * (longueur + largeur)

print(f"Aire : {aire:.2f}")
print(f"Périmètre : {perimetre:.2f}")
`,
    takeaway: 'float(input()) lit un nombre décimal, et :.2f fixe exactement deux décimales à l’affichage.'
  }),

  entry({
    id: 'py-c1-e8',
    title: 'Répartir des pièces en boîtes pleines',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.operateurs', 'py.input', 'py.int', 'py.print'],
      format: 'Éditeur Python',
      context: 'Un magasin range un stock de pièces identiques dans des boîtes de capacité fixe et veut savoir combien de boîtes sont pleines et combien de pièces restent.',
      given: 'Deux entiers sur deux lignes : le nombre total de pièces (≥ 0) puis la capacité d’une boîte (> 0).',
      expected: 'Affichez une seule ligne au format « <boites> boîtes, <reste> restantes ».',
      example: 'Pour 100 pièces et une capacité de 12, le programme affiche « 8 boîtes, 4 restantes ». Ce cas voisin n’est pas celui évalué.',
      success: 'Quotient entier exact et reste exact dans le format demandé.',
      hints: [
        'Quels deux opérateurs Python donnent directement le quotient entier et le reste d’une division ?',
        'Calculez le nombre de boîtes avec // et le reste avec %, puis affichez-les avec print().'
      ]
    },
    starter: `pieces = int(input())
capacite = int(input())

# À compléter : calculer boîtes pleines et pièces restantes.
`,
    examples: [
      { stdin: '100\n12', expected: '8 boîtes, 4 restantes', note: '8 × 12 = 96, il reste 4 pièces.' }
    ],
    tests: [
      { label: 'Division exacte', stdin: '24\n6', expected: '4 boîtes, 0 restantes' },
      { label: 'Moins d’une boîte', stdin: '5\n12', expected: '0 boîtes, 5 restantes' },
      { label: 'Grand stock', stdin: '137\n15', expected: '9 boîtes, 2 restantes' }
    ],
    solution: `pieces = int(input())
capacite = int(input())

boites = pieces // capacite
reste = pieces % capacite

print(boites, "boîtes,", reste, "restantes")
`,
    takeaway: 'La paire (//, %) résout immédiatement tout problème de mise en lots ou de partage euclidien.'
  }),

  entry({
    id: 'py-c1-e1',
    title: 'Conversion Celsius vers Fahrenheit',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.variables', 'concept.operateurs', 'py.input', 'py.int', 'py.print'],
      format: 'Éditeur Python',
      context: 'Un capteur météo transmet une température entière en degrés Celsius ; vous la convertissez en degrés Fahrenheit avec la formule F = C × 9/5 + 32.',
      given: 'Un entier sur une ligne représentant la température en degrés Celsius.',
      expected: 'Calculez la température en degrés Fahrenheit (nombre décimal) et affichez-la avec print().',
      example: 'Pour 25 °C en entrée, le programme affiche 77.0. Ce cas voisin n’est pas celui évalué.',
      success: 'La valeur flottante exacte affichée sur une ligne (comme 77.0 pour 25).',
      hints: [
        'Quel opérateur de division conserve la partie décimale : / ou // ?',
        'En Python, 9 / 5 vaut 1.8 alors que 9 // 5 vaut 1 : utilisez la division décimale dans la formule.',
        'Étapes : lire la température entière avec int(input()), calculer celsius * 9 / 5 + 32, puis afficher le résultat.'
      ]
    },
    starter: `celsius = int(input())

# À compléter : calculer la température en Fahrenheit puis l'afficher.
`,
    examples: [
      { stdin: '25', expected: '77.0', note: '25 °C correspondent à 77.0 °F.' }
    ],
    tests: [
      { label: 'Zéro degré', stdin: '0', expected: '32.0' },
      { label: 'Froid extrême', stdin: '-40', expected: '-40.0' },
      { label: 'Eau bouillante', stdin: '100', expected: '212.0' }
    ],
    solution: `celsius = int(input())
fahrenheit = celsius * 9 / 5 + 32
print(fahrenheit)
`,
    takeaway: 'L’opérateur / produit toujours un float en Python, même quand les deux opérandes sont des entiers.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'py-c1-e2',
    title: 'Moyenne de trois notes, formatée',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['concept.variables', 'concept.operateurs', 'concept.fstrings', 'py.input', 'py.int', 'py.print'],
      format: 'Éditeur Python',
      context: 'Un relevé de contrôle continu comporte trois notes entières sur 20 ; le bulletin exige une moyenne affichée à deux décimales fixes.',
      given: 'Trois lignes sur l’entrée standard, chacune contenant une note entière.',
      expected: 'Calculez la moyenne arithmétique et affichez-la sur une seule ligne avec exactement deux chiffres après le point (par exemple 12.00).',
      example: 'Pour 12, 15 et 9, le programme affiche 12.00. Ce cas voisin n’est pas celui évalué.',
      success: 'Une seule ligne contenant la moyenne exacte formatée avec deux décimales.',
      hints: [
        'Quel opérateur de division conserve une partie décimale et quelles parenthèses sont indispensables autour de la somme ?',
        'L’arrondi se fait au moment de l’affichage : un f-string avec le spécificateur :.2f fixe exactement deux décimales.',
        'Étapes : lire les trois notes, calculer (note1 + note2 + note3) / 3, puis afficher avec un f-string à deux décimales.'
      ]
    },
    starter: `note1 = int(input())
note2 = int(input())
note3 = int(input())

# À compléter : calculer puis afficher la moyenne avec deux décimales.
`,
    examples: [
      { stdin: '12\n15\n9', expected: '12.00', note: '12 + 15 + 9 = 36, et 36 / 3 = 12.00.' }
    ],
    tests: [
      { label: 'Notes identiques', stdin: '10\n10\n10', expected: '10.00' },
      { label: 'Avec un zéro', stdin: '20\n0\n10', expected: '10.00' },
      { label: 'Moyenne non ronde', stdin: '7\n11\n13', expected: '10.33' }
    ],
    solution: `note1 = int(input())
note2 = int(input())
note3 = int(input())

moyenne = (note1 + note2 + note3) / 3
print(f"{moyenne:.2f}")
`,
    takeaway: 'Enchaînez conversion int(), parenthèses autour de la somme, division / puis formatage f"{moyenne:.2f}".'
  }),

  entry({
    id: 'py-c1-e3',
    title: 'Découpage d’une durée',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['concept.variables', 'concept.operateurs', 'py.input', 'py.int', 'py.print'],
      format: 'Éditeur Python',
      context: 'Un chronomètre sportif enregistre une durée totale en secondes ; vous la décomposez en heures, minutes et secondes pour l’affichage au public.',
      given: 'Un entier positif ou nul représentant un nombre total de secondes.',
      expected: 'Affichez la durée décomposée sous la forme « H h M min S s ».',
      example: 'Pour 3723 secondes, la sortie attendue est « 1 h 2 min 3 s ». Ce cas voisin n’est pas celui évalué.',
      success: 'Trois entiers positifs ou nuls séparés par les unités « h », « min » et « s » avec un seul espace de part et d’autre.',
      hints: [
        'Comment trouver le nombre d’heures complètes, puis les secondes qui restent à répartir ?',
        'Le même raisonnement s’applique une deuxième fois pour extraire les minutes du reste de 3600, et le reste par 60 donne les secondes.',
        'Étapes : heures = total // 3600 ; minutes = reste des heures divisé par 60 ; secondes = reste final ; afficher avec les unités.'
      ]
    },
    starter: `total = int(input())

# À compléter : découper la durée en heures, minutes et secondes.
`,
    examples: [
      { stdin: '3723', expected: '1 h 2 min 3 s', note: '1 h 2 min 3 s : 3600 + 120 + 3.' }
    ],
    tests: [
      { label: 'Moins d’une minute', stdin: '59', expected: '0 h 0 min 59 s' },
      { label: 'Pile une heure', stdin: '3600', expected: '1 h 0 min 0 s' },
      { label: 'Plusieurs heures', stdin: '7325', expected: '2 h 2 min 5 s' },
      { label: 'Pile une minute', stdin: '60', expected: '0 h 1 min 0 s' }
    ],
    solution: `total = int(input())

heures = total // 3600
minutes = (total % 3600) // 60
secondes = total % 60

print(heures, "h", minutes, "min", secondes, "s")
`,
    takeaway: 'En Python, la division entière // donne les tranches complètes et le modulo % extrait toujours le reliquat.'
  })
];

module.exports = exercises;
