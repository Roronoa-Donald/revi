'use strict';

/**
 * Exercices du chapitre 3 de « Python B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notions autorisées : Ch.1-2 + def, return, paramètres (positionnels, nommés, par défaut),
 * portée locale/globale (UnboundLocalError), builtins (len, abs, round, min, max), module math.
 * Aucune liste (Ch.4), aucun try/except (Ch.6), aucune expression ternaire.
 * Identifiants historiques conservés : py-c3-e2, py-c3-e3.
 * (py-c3-e1 calcul_statistiques utilise des listes : déplacé au Ch.4 avec idChapter: 3.)
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 3);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'py-c3-e4',
    title: 'Distinguer return, print, valeur par défaut et UnboundLocalError',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['py.def', 'concept.parametres', 'concept.portee'],
      format: 'Menus fermés et saisie',
      context: 'Vous relisez trois courts extraits avec fonctions pour prévoir leur comportement sans exécuter le code.',
      given: 'Cas 1 : def doubler(x): print(x * 2) puis r = doubler(5) → que vaut r ?\nCas 2 : def saluer(nom, prefixe="Bonjour"): return prefixe + " " + nom → que renvoie saluer("Awa") ?\nCas 3 : compteur = 0 au niveau global, puis def inc(): compteur = compteur + 1 et appel inc() → que fait Python ?',
      expected: 'Cas 1 et 3 : choisissez la réponse exacte dans le menu. Cas 2 : saisissez la chaîne renvoyée (sans guillemets).',
      example: 'Pour def triple(n): return n * 3, l’appel triple(4) renvoie 12 (et non None car return est présent). Ce cas voisin n’est pas celui évalué.',
      success: 'Les deux diagnostics exacts et la chaîne exacte renvoyée avec le paramètre par défaut.',
      hints: [
        'Une fonction qui affiche avec print() sans instruction return renvoie une valeur spéciale d’absence.',
        'Quand un paramètre par défaut n’est pas fourni à l’appel, Python utilise la valeur indiquée dans def.',
        'Réaffecter un nom dans une fonction le rend local à cette fonction : le lire avant de lui donner une valeur locale échoue.'
      ]
    },
    starter: grid('py-c3-e4', 'return, défaut et portée', [
      {
        label: 'Valeur de r après def doubler(x): print(x * 2) ; r = doubler(5)',
        data: ['Que contient la variable r ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['10', 'None', '"10"'] })
      },
      { label: 'Retour de saluer("Awa") avec prefixe="Bonjour"', data: ['Saisissez la chaîne renvoyée (sans guillemets) :'], widget: 'text' },
      {
        label: 'Effet de compteur = compteur + 1 dans une fonction sans paramètre',
        data: ['Que se passe-t-il à l’appel inc() ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'compteur global passe à 1 silencieusement',
            'Python lève UnboundLocalError',
            'compteur devient None'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'triple(4) renvoie 12.', expected: '12' }],
    tests: [
      { label: 'Fonction sans return', stdin: 'cas:1', expected: '2' },
      { label: 'Paramètre par défaut', stdin: 'cas:2', expected: 'Bonjour Awa', mode: 'exact' },
      { label: 'Erreur de portée locale', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['2', 'Bonjour Awa', '2']),
    takeaway: 'print affiche sans renvoyer (retour None) ; réaffecter un nom dans def le rend local et déclenche UnboundLocalError si on le lit avant.'
  }),

  entry({
    id: 'py-c3-e5',
    title: 'Tracer appels de fonctions, portée locale et builtins',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['py.def', 'concept.portee', 'py.len'],
      format: 'Saisie numérique de trace',
      context: 'Vous suivez l’exécution de trois appels combinant portée locale, valeur de retour et fonctions intégrées.',
      given: 'Cas 1 : n = 20 ; def g(n): n = n + 7 ; return n ; r = g(4) → que vaut n au niveau global après l’appel ?\nCas 2 : avec la même fonction g, que vaut r ?\nCas 3 : que renvoie max(len("Code"), abs(-7)) ?',
      expected: 'Saisissez l’entier exact pour chacun des trois cas.',
      example: 'Si a = 2 et def h(a): return a * 10, alors h(5) renvoie 50 et a global reste 2. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois entiers exacts.',
      hints: [
        'Un paramètre de fonction est une variable locale : le modifier dans def ne change pas une variable globale homonyme.',
        'Évaluez d’abord len("Code") puis abs(-7), et retenez la plus grande des deux valeurs avec max().'
      ]
    },
    starter: grid('py-c3-e5', 'Trace de fonctions et builtins', [
      { label: 'Valeur de n global après r = g(4)', data: ['Saisissez la valeur de n global :'], widget: 'number' },
      { label: 'Valeur renvoyée r = g(4)', data: ['Saisissez la valeur de r :'], widget: 'number' },
      { label: 'Résultat de max(len("Code"), abs(-7))', data: ['Saisissez l’entier obtenu :'], widget: 'number' }
    ]),
    examples: [{ stdin: 'h(5) renvoie 50 et a global reste 2.', expected: '50' }],
    tests: [
      { label: 'n global inchangé', stdin: 'cas:1', expected: '20', mode: 'exact' },
      { label: 'Retour de g(4)', stdin: 'cas:2', expected: '11', mode: 'exact' },
      { label: 'max, len et abs', stdin: 'cas:3', expected: '7', mode: 'exact' }
    ],
    solution: gridSolution(['20', '11', '7']),
    takeaway: 'Les paramètres et variables créés dans une fonction sont locaux : ils n’écrasent jamais les variables globales de même nom.'
  }),

  entry({
    id: 'py-c3-e6',
    title: 'Écrire et appeler la fonction carre(n)',
    language: 'python',
    contract: {
      level: 'guidé',
      notions: ['py.def'],
      format: 'Éditeur Python',
      context: 'Vous isolez le calcul du carré d’un entier dans une fonction réutilisable qui renvoie son résultat par return.',
      given: 'Un entier relatif n lu sur l’entrée standard.',
      expected: 'Complétez la fonction carre(n) pour qu’elle renvoie n * n (sans print dans la fonction). Le programme principal affiche le résultat renvoyé.',
      example: 'Pour n = 6, carre(6) renvoie 36 et le programme affiche 36. Ce cas voisin n’est pas celui évalué.',
      success: 'Le carré exact pour tout entier positif, nul ou négatif.',
      hints: [
        'Quelle instruction transmet la valeur calculée à l’appelant au lieu de simplement l’afficher ?',
        'Dans carre(n), renvoyez directement n * n (ou n ** 2) ; le print() est déjà écrit dans le programme principal.'
      ]
    },
    starter: `def carre(n):
    # À compléter : renvoyer le carré de n avec return.
    pass


valeur = int(input())
print(carre(valeur))
`,
    examples: [
      { stdin: '6', expected: '36', note: '6 × 6 = 36.' }
    ],
    tests: [
      { label: 'Zéro', stdin: '0', expected: '0' },
      { label: 'Entier négatif', stdin: '-7', expected: '49' },
      { label: 'Entier positif', stdin: '12', expected: '144' }
    ],
    solution: `def carre(n):
    return n * n


valeur = int(input())
print(carre(valeur))
`,
    takeaway: 'Une fonction pure calcule et renvoie son résultat avec return ; l’appelant choisit ensuite d’afficher ou de réutiliser cette valeur.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'py-c3-e7',
    title: 'Calculer un prix TTC avec taux par défaut',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.def', 'concept.parametres'],
      format: 'Éditeur Python',
      context: 'Un module de facturation calcule le prix TTC d’un article avec un taux de TVA par défaut de 20 % (0.20), tout en permettant de passer un taux réduit.',
      given: 'Deux lignes : un prix hors taxes (float), puis un code de TVA entier (1 pour le taux normal par défaut, 2 pour le taux réduit de 5.5 %, soit 0.055).',
      expected: 'Écrivez prix_ttc(ht, taux=0.20) qui renvoie ht * (1 + taux). Appelez prix_ttc(ht) si le code vaut 1, et prix_ttc(ht, 0.055) sinon, puis affichez le résultat à deux décimales.',
      example: 'Pour ht = 100.0 et code = 1, le programme affiche 120.00 ; pour code = 2, il affiche 105.50. Ce cas voisin n’est pas celui évalué.',
      success: 'Le prix TTC exact formaté avec deux décimales dans les deux régimes de TVA.',
      hints: [
        'Dans le corps de prix_ttc, renvoyez le prix hors taxes multiplié par (1 + taux).',
        'Dans le programme principal, utilisez if code == 1: pour appeler avec un seul argument (taux par défaut), sinon passez 0.055, puis formatez à deux décimales avec :.2f.'
      ]
    },
    starter: `def prix_ttc(ht, taux=0.20):
    # À compléter : renvoyer le prix toutes taxes comprises.
    pass


ht = float(input())
code = int(input())
# À compléter : appeler prix_ttc selon code et afficher à 2 décimales.
`,
    examples: [
      { stdin: '100\n1', expected: '120.00', note: 'Taux par défaut 20 % : 100 × 1.20 = 120.00.' }
    ],
    tests: [
      { label: 'Taux normal par défaut', stdin: '80\n1', expected: '96.00' },
      { label: 'Taux réduit 5.5 %', stdin: '200\n2', expected: '211.00' },
      { label: 'Prix décimal taux normal', stdin: '12.5\n1', expected: '15.00' }
    ],
    solution: `def prix_ttc(ht, taux=0.20):
    return ht * (1 + taux)


ht = float(input())
code = int(input())
if code == 1:
    total = prix_ttc(ht)
else:
    total = prix_ttc(ht, 0.055)

print(f"{total:.2f}")
`,
    takeaway: 'Un paramètre par défaut rend un argument optionnel tout en gardant un comportement standard explicite.'
  }),

  entry({
    id: 'py-c3-e8',
    title: 'Longueur de l’hypoténuse avec le module math',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.def', 'py.math'],
      format: 'Éditeur Python',
      context: 'Un outil de géométrie calcule la longueur de l’hypoténuse d’un triangle rectangle à partir de ses deux côtés perpendiculaires grâce au théorème de Pythagore.',
      given: 'Deux nombres décimaux positifs a et b sur deux lignes.',
      expected: 'Complétez hypotenuse(a, b) à l’aide de la fonction racine carrée du module math pour renvoyer la racine carrée de a² + b² ; le programme principal affiche le résultat à deux décimales.',
      example: 'Pour a = 3 et b = 4, l’hypoténuse vaut 5.00. Ce cas voisin n’est pas celui évalué.',
      success: 'La longueur exacte formatée avec deux décimales.',
      hints: [
        'Le module math est déjà importé : utilisez sa fonction de racine carrée (préfixée par math.).',
        'Calculez d’abord la somme des carrés des deux côtés, passez-la à la racine carrée, puis renvoyez le résultat.'
      ]
    },
    starter: `import math


def hypotenuse(a, b):
    # À compléter : renvoyer la longueur de l'hypoténuse.
    return 0.0


a = float(input())
b = float(input())
print(f"{hypotenuse(a, b):.2f}")
`,
    examples: [
      { stdin: '3\n4', expected: '5.00', note: '√(9 + 16) = 5.00.' }
    ],
    tests: [
      { label: 'Triangle 5-12-13', stdin: '5\n12', expected: '13.00' },
      { label: 'Triangle isocèle unité', stdin: '1\n1', expected: '1.41' },
      { label: 'Côtés décimaux', stdin: '1.5\n2.0', expected: '2.50' }
    ],
    solution: `import math


def hypotenuse(a, b):
    return math.sqrt(a * a + b * b)


a = float(input())
b = float(input())
print(f"{hypotenuse(a, b):.2f}")
`,
    takeaway: 'import math donne accès aux fonctions mathématiques standards comme math.sqrt, math.floor et math.ceil.'
  }),

  entry({
    id: 'py-c3-e9',
    title: 'Maximum de trois nombres sans max()',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.def', 'py.if'],
      format: 'Éditeur Python',
      context: 'Pour entraîner votre logique conditionnelle dans une fonction, vous déterminez le plus grand de trois entiers sans appeler la fonction intégrée max().',
      given: 'Trois entiers relatifs a, b et c sur trois lignes.',
      expected: 'Écrivez maximum_trois(a, b, c) qui renvoie le plus grand des trois entiers (sans utiliser max()), puis affichez le résultat.',
      example: 'Pour 4, 9 et 2, la fonction renvoie 9. Ce cas voisin n’est pas celui évalué.',
      success: 'Le plus grand entier exact, y compris lorsque tous les nombres sont négatifs ou égaux.',
      hints: [
        'Initialisez une variable locale meilleur = a, puis comparez-la successivement à b puis à c.',
        'Initialiser meilleur à 0 échouerait si les trois entiers étaient négatifs : partez toujours de a.'
      ]
    },
    starter: `def maximum_trois(a, b, c):
    # À compléter : renvoyer le plus grand des trois entiers sans max().
    pass


a = int(input())
b = int(input())
c = int(input())
print(maximum_trois(a, b, c))
`,
    examples: [
      { stdin: '4\n9\n2', expected: '9', note: '9 est le plus grand des trois.' }
    ],
    tests: [
      { label: 'Trois négatifs', stdin: '-12\n-5\n-20', expected: '-5' },
      { label: 'Trois égaux', stdin: '7\n7\n7', expected: '7' },
      { label: 'Maximum en dernier', stdin: '1\n3\n15', expected: '15' }
    ],
    solution: `def maximum_trois(a, b, c):
    meilleur = a
    if b > meilleur:
        meilleur = b
    if c > meilleur:
        meilleur = c
    return meilleur


a = int(input())
b = int(input())
c = int(input())
print(maximum_trois(a, b, c))
`,
    takeaway: 'Initialiser le maximum candidat sur le premier argument garantit un résultat exact même sur des valeurs négatives.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'py-c3-e2',
    title: 'Division sécurisée par condition',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['py.def', 'py.if'],
      format: 'Éditeur Python',
      context: 'Une calculatrice vérifie avant de diviser que le dénominateur n’est pas nul, afin de renvoyer un message propre au lieu de faire planter le programme.',
      given: 'Deux entiers a et b lus sur deux lignes.',
      expected: 'Complétez diviser(a, b) pour qu’elle renvoie la chaîne « erreur » si b vaut 0, et le quotient décimal a / b sinon.',
      example: 'Pour 10 et 2, la fonction renvoie 5.0 ; pour 5 et 0, elle renvoie « erreur ». Ce cas voisin n’est pas celui évalué.',
      success: 'Le quotient flottant exact quand b ≠ 0 et le mot « erreur » quand b vaut 0, sans aucune erreur d’exécution.',
      hints: [
        'Vérifiez si le diviseur est nul avant de tenter la division afin d’empêcher l’opération interdite.',
        'Un premier return placé dans la branche de garde quitte immédiatement la fonction : le calcul de la division qui suit ne s’exécute que pour un diviseur non nul.'
      ]
    },
    starter: `def diviser(a, b):
    # À compléter : renvoyer "erreur" si b vaut 0, sinon a / b.
    pass


a = int(input())
b = int(input())
print(diviser(a, b))
`,
    examples: [
      { stdin: '10\n2', expected: '5.0', note: 'Division normale : 5.0.' }
    ],
    tests: [
      { label: 'Division décimale', stdin: '1\n4', expected: '0.25' },
      { label: 'Diviseur nul', stdin: '7\n0', expected: 'erreur' },
      { label: 'Numérateur nul', stdin: '0\n5', expected: '0.0' }
    ],
    solution: `def diviser(a, b):
    if b == 0:
        return "erreur"
    return a / b


a = int(input())
b = int(input())
print(diviser(a, b))
`,
    takeaway: 'Une garde en début de fonction (if b == 0: return "erreur") protège le calcul et évite l’arrêt brutal du programme.'
  }),

  entry({
    id: 'py-c3-e3',
    title: 'est_premier — sujet d’examen',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['py.def', 'py.if', 'py.for'],
      format: 'Éditeur Python',
      context: 'Vous écrivez une fonction booléenne de test de primalité qui interrompt sa recherche dès le premier diviseur trouvé.',
      given: 'Un entier positif n lu sur une ligne.',
      expected: 'Écrivez est_premier(n) qui renvoie True si n est premier et False sinon. Le programme principal affiche « oui » ou « non ».',
      example: 'Pour n = 17, la fonction renvoie True et le programme affiche « oui ». Ce cas voisin n’est pas celui évalué.',
      success: 'Réponse exacte pour 1 (non premier), 2 (premier), les nombres premiers et les nombres composés.',
      hints: [
        'Tout entier strictement inférieur à 2 (y compris 1) n’est pas premier : traitez ce cas en premier avec un return False.',
        'Parcourez les diviseurs candidats à partir de 2 : dès que n % diviseur == 0, renvoyez False immédiatement.',
        'Si la boucle se termine sans avoir trouvé aucun diviseur, renvoyez True après la boucle.'
      ]
    },
    starter: `def est_premier(n):
    # À compléter : renvoyer True si n est premier, False sinon.
    pass


n = int(input())
# À compléter : appeler est_premier(n) et afficher "oui" ou "non".
`,
    examples: [
      { stdin: '17', expected: 'oui', note: '17 n’a aucun diviseur autre que 1 et lui-même.' }
    ],
    tests: [
      { label: 'Un, cas particulier', stdin: '1', expected: 'non' },
      { label: 'Plus petit premier', stdin: '2', expected: 'oui' },
      { label: 'Grand premier', stdin: '97', expected: 'oui' },
      { label: 'Nombre composé', stdin: '100', expected: 'non' }
    ],
    solution: `def est_premier(n):
    if n < 2:
        return False
    for diviseur in range(2, n):
        if n % diviseur == 0:
            return False
    return True


n = int(input())
if est_premier(n):
    print("oui")
else:
    print("non")
`,
    takeaway: 'Un return anticipé dès le premier diviseur trouvé sort à la fois de la boucle et de la fonction.'
  })
];

module.exports = exercises;
