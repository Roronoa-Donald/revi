'use strict';

/**
 * Exercices du chapitre 6 de « Python B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notions autorisées : Ch.1-5 + familles d'erreurs, lecture de traceback,
 * try/except ciblé/else/finally, raise, débogage méthodique et PEP 8.
 * Identifiants historiques conservés : py-c6-e1, py-c6-e2, py-c6-e3.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 6);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'py-c6-e4',
    title: 'Identifier le type d’exception et la famille d’erreur',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.erreurs'],
      format: 'Grille d’association et menu fermé',
      context: 'Avant d’écrire un bloc try / except ciblé, vous identifiez l’exception exacte que Python lève face à quatre fautes courantes.',
      given: 'Cas 1 : reliez quatre expressions à l’exception qu’elles déclenchent : int("abc"), [10, 20][2], {"a": 1}["z"] et open("inconnu.txt", "r").\nCas 2 : un programme qui additionne 1 à n mais oublie le dernier élément (range(1, n)) s’exécute sans planter et affiche un mauvais nombre : à quelle famille d’erreur appartient ce bug ?',
      expected: 'Cas 1 : associez chaque expression à son exception exacte. Cas 2 : choisissez la famille d’erreur correspondante.',
      example: 'Pour 10 / 0, Python lève ZeroDivisionError (erreur d’exécution). Ce cas voisin n’est pas celui évalué.',
      success: 'Quatre exceptions correctement reliées et famille d’erreur exacte.',
      hints: [
        'Reliez chaque erreur à la nature de l’opération qui échoue : conversion de valeur, accès par indice, recherche par clé ou ouverture de fichier.',
        'Un programme qui tourne jusqu’au bout sans message d’erreur mais produit un faux résultat relève d’une faute dans le raisonnement.'
      ]
    },
    starter: grid('py-c6-e4', 'Exceptions et familles d’erreurs', [
      {
        label: 'Relier quatre expressions à leur exception Python',
        data: ['Associez chaque expression fautive à l’exception levée.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['int("abc")', '[10, 20][2]', '{"a": 1}["z"]', 'open("inconnu.txt", "r")'],
          right: ['KeyError', 'FileNotFoundError', 'ValueError', 'IndexError']
        })
      },
      {
        label: 'Programme qui ne plante pas mais affiche un mauvais résultat',
        data: ['Quelle famille d’erreur correspond à ce comportement ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Erreur de syntaxe (SyntaxError)',
            'Erreur d’exécution (exception)',
            'Erreur logique'
          ]
        })
      }
    ]),
    examples: [{ stdin: '10 / 0 lève ZeroDivisionError.', expected: 'ZeroDivisionError' }],
    tests: [
      { label: 'Quatre exceptions', stdin: 'cas:1', expected: '1=3 2=4 3=1 4=2' },
      { label: 'Erreur logique', stdin: 'cas:2', expected: '3' }
    ],
    solution: gridSolution(['1=3 2=4 3=1 4=2', '3']),
    takeaway: 'SyntaxError bloque avant exécution, une exception interrompt l’exécution, et une erreur logique produit silencieusement un résultat faux.'
  }),

  entry({
    id: 'py-c6-e5',
    title: 'Lire une traceback et cibler except',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.traceback', 'py.try'],
      format: 'Menus fermés',
      context: 'Vous analysez une trace d’erreur Python (traceback) et choisissez la clause de rattrapage la plus propre.',
      given: 'Cas 1 : par quelle partie lit-on d’abord une traceback Python pour connaître immédiatement le type et la cause de l’erreur ?\nCas 2 : pourquoi un bloc « except: » nu (sans nom d’exception) est-il déconseillé ?\nCas 3 : quelle clause d’un bloc try s’exécute systématiquement à la fin, qu’une erreur soit survenue ou non ?',
      expected: 'Choisissez la bonne réponse dans chaque menu.',
      example: 'La clause else d’un bloc try ne s’exécute que si aucune exception n’a été levée. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois choix exacts.',
      hints: [
        'Python affiche d’abord les appels les plus anciens et place le diagnostic final à l’extrémité opposée de la trace.',
        'Demandez-vous ce qu’il advient d’une faute de frappe (NameError) si un except intercepte absolument tout sans filtre.'
      ]
    },
    starter: grid('py-c6-e5', 'Traceback et try/except', [
      {
        label: 'Par où lire une traceback Python en premier ?',
        data: ['Quelle ligne donne immédiatement le type d’exception et le message ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'La toute première ligne « Traceback (most recent call last) »',
            'La dernière ligne tout en bas, puis on remonte vers la ligne de code fautive',
            'Uniquement le nom du fichier en haut de la pile'
          ]
        })
      },
      {
        label: 'Danger d’un « except: » nu sans type d’exception',
        data: ['Quel problème pose un except sans classe d’exception ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Il ralentit la compilation du programme',
            'Il masque des bugs imprévus (faute de frappe, NameError) en les avalant silencieusement',
            'Il est refusé par Python avec une SyntaxError'
          ]
        })
      },
      {
        label: 'Clause exécutée dans tous les cas après try / except',
        data: ['Quel mot-clé s’exécute qu’il y ait eu une exception ou non ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['else', 'raise', 'finally'] })
      }
    ]),
    examples: [{ stdin: 'else ne s’exécute que si le bloc try a réussi sans exception.', expected: 'else' }],
    tests: [
      { label: 'Sens de lecture traceback', stdin: 'cas:1', expected: '2' },
      { label: 'Piège du except nu', stdin: 'cas:2', expected: '2' },
      { label: 'Clause finally', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['2', '2', '3']),
    takeaway: 'Lisez la traceback de bas en haut, ciblez toujours le type d’exception dans except, et réservez finally au nettoyage garanti.'
  }),

  entry({
    id: 'py-c6-e6',
    title: 'Lecture sécurisée d’un fichier avec FileNotFoundError',
    language: 'python',
    contract: {
      level: 'guidé',
      notions: ['py.try', 'py.open'],
      format: 'Éditeur Python',
      context: 'Un utilitaire tente d’ouvrir un fichier de configuration dont la présence n’est pas garantie : s’il existe, il affiche son contenu, sinon il affiche « absent » sans planter.',
      given: 'Deux lignes : un mot de commande (« creer » ou « absent ») suivi du nom du fichier. Si la commande vaut « creer », une troisième ligne contient le texte à écrire dans ce fichier avant la lecture.',
      expected: 'Complétez la fonction lire_ou_absent(nom_fichier) avec try / except FileNotFoundError pour qu’elle renvoie le contenu nettoyé (strip) si le fichier existe, ou « absent » sinon.',
      example: 'Si « config.txt » n’a pas été créé, lire_ou_absent("config.txt") renvoie « absent ». Ce cas voisin n’est pas celui évalué.',
      success: 'Contenu exact lorsque le fichier existe et « absent » sans crash lorsqu’il manque.',
      hints: [
        'Protégez l’ouverture en lecture dans un bloc try et renvoyez le contenu lu nettoyé.',
        'Ajoutez une clause except ciblée sur l’exception de fichier introuvable pour renvoyer la valeur de repli demandée.'
      ]
    },
    starter: `def lire_ou_absent(nom_fichier):
    # À compléter : tenter de lire nom_fichier et renvoyer "absent" si FileNotFoundError.
    pass


action = input()
nom = input()
if action == "creer":
    contenu = input()
    with open(nom, "w", encoding="utf-8") as f:
        f.write(contenu)

print(lire_ou_absent(nom))
`,
    examples: [
      { stdin: 'absent\nconfig.txt', expected: 'absent', note: 'config.txt n’existe pas : FileNotFoundError est interceptée.' }
    ],
    tests: [
      { label: 'Fichier inexistant', stdin: 'absent\ninconnu.txt', expected: 'absent' },
      { label: 'Fichier créé et relu', stdin: 'creer\nregles.txt\nmode=production', expected: 'mode=production' },
      { label: 'Autre fichier absent', stdin: 'absent\nvide.cfg', expected: 'absent' }
    ],
    solution: `def lire_ou_absent(nom_fichier):
    try:
        with open(nom_fichier, "r", encoding="utf-8") as f:
            return f.read().strip()
    except FileNotFoundError:
        return "absent"


action = input()
nom = input()
if action == "creer":
    contenu = input()
    with open(nom, "w", encoding="utf-8") as f:
        f.write(contenu)

print(lire_ou_absent(nom))
`,
    takeaway: 'Cibler except FileNotFoundError autour de with open(...) gère proprement un fichier manquant sans masquer d’autres bugs.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'py-c6-e7',
    title: 'Division protégée contre ValueError et ZeroDivisionError',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.try'],
      format: 'Éditeur Python',
      context: 'Un formulaire transmet deux champs texte censés contenir des entiers à diviser : vous distinguez une saisie non entière d’une division par zéro.',
      given: 'Deux lignes de texte brut sur l’entrée standard (a_txt puis b_txt).',
      expected: 'Tentez de convertir les deux lignes avec int() puis d’afficher a / b à deux décimales (:.2f). Si la conversion échoue (ValueError), affichez « saisie invalide » ; si b vaut 0 (ZeroDivisionError), affichez « division par zero ».',
      example: 'Pour « 10 » et « 4 », le programme affiche « 2.50 » ; pour « abc » et « 2 », « saisie invalide ». Ce cas voisin n’est pas celui évalué.',
      success: 'Quotient à deux décimales ou message exact correspondant à l’exception levée.',
      hints: [
        'Enchaînez deux clauses except distinctes après le même try : except ValueError: et except ZeroDivisionError:.',
        'Effectuez les conversions int() et la division dans le bloc try, puis formatez le résultat avec :.2f.'
      ]
    },
    starter: `a_txt = input()
b_txt = input()

# À compléter : try / except ValueError / except ZeroDivisionError.
`,
    examples: [
      { stdin: '10\n4', expected: '2.50', note: '10 / 4 = 2.50.' }
    ],
    tests: [
      { label: 'Division valide', stdin: '9\n2', expected: '4.50' },
      { label: 'Saisie non entière', stdin: 'dix\n2', expected: 'saisie invalide' },
      { label: 'Division par zéro', stdin: '7\n0', expected: 'division par zero' },
      { label: 'Flottant rejeté par int', stdin: '3.5\n2', expected: 'saisie invalide' }
    ],
    solution: `a_txt = input()
b_txt = input()

try:
    a = int(a_txt)
    b = int(b_txt)
    resultat = a / b
    print(f"{resultat:.2f}")
except ValueError:
    print("saisie invalide")
except ZeroDivisionError:
    print("division par zero")
`,
    takeaway: 'Plusieurs clauses except ciblées permettent de réagir différemment selon la cause exacte de l’incident.'
  }),

  entry({
    id: 'py-c6-e8',
    title: 'Corriger deux erreurs logiques dans une somme des pairs',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.erreurs', 'concept.debogage'],
      format: 'Éditeur Python',
      context: 'Un camarade a écrit une fonction censée additionner tous les entiers pairs de 1 à n inclus, mais elle renvoie systématiquement un résultat faux sans lever d’exception.',
      given: 'Un entier n ≥ 2 sur une ligne.',
      expected: 'Identifiez et corrigez les deux erreurs logiques dans somme_pairs(n) (réinitialisation dans la boucle et borne haute exclue) pour qu’elle renvoie la somme exacte des entiers pairs de 1 à n inclus.',
      example: 'Pour n = 6, les pairs de 1 à 6 sont 2, 4 et 6 : la somme vaut 12. Ce cas voisin n’est pas celui évalué.',
      success: 'Somme exacte des entiers pairs de 1 à n inclus, y compris pour n pair et n impair.',
      hints: [
        'Observez à quel endroit total = 0 est exécuté : à l’intérieur de la boucle, il efface tout à chaque tour.',
        'Vérifiez si range(1, n) inclut bien n lorsque n est pair (ex. n = 6).'
      ]
    },
    starter: `def somme_pairs(n):
    # Ce code contient deux erreurs logiques : repérez-les et corrigez-les.
    total = 0
    for i in range(1, n):
        total = 0
        if i % 2 == 0:
            total += i
    return total


n = int(input())
print(somme_pairs(n))
`,
    examples: [
      { stdin: '6', expected: '12', note: '2 + 4 + 6 = 12.' }
    ],
    tests: [
      { label: 'Borne paire', stdin: '10', expected: '30' },
      { label: 'Borne impaire', stdin: '7', expected: '12' },
      { label: 'Petit pair', stdin: '4', expected: '6' },
      { label: 'Plus petit pair', stdin: '2', expected: '2' }
    ],
    solution: `def somme_pairs(n):
    total = 0
    for i in range(1, n + 1):
        if i % 2 == 0:
            total += i
    return total


n = int(input())
print(somme_pairs(n))
`,
    takeaway: 'Pour déboguer une erreur logique, vérifiez l’emplacement de l’initialisation et testez une borne exacte (cas limite).'
  }),

  entry({
    id: 'py-c6-e1',
    title: 'Réparer une erreur d’indice',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.erreurs', 'concept.traceback', 'concept.debogage'],
      format: 'Éditeur Python',
      context: 'Le programme fourni s’arrête immédiatement avec un IndexError lors de l’affichage de la première et de la dernière note d’une liste.',
      given: 'Un entier n ≥ 1 sur la première ligne, suivi de n notes entières.',
      expected: 'Lisez la traceback produite à l’exécution, trouvez la cause de l’IndexError, corrigez la ligne fautive et affichez « <premiere> - <derniere> ».',
      example: 'Pour 5 notes (12, 15, 14, 9, 18), le programme affiche « 12 - 18 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Affichage exact « premiere - derniere » sans IndexError, y compris pour une liste d’un seul élément.',
      hints: [
        'Les indices d’une liste de taille n vont de 0 à n - 1 : vérifiez quel indice est demandé par notes[len(notes)].',
        'Vous pouvez utiliser soit len(notes) - 1, soit l’indice négatif -1 pour désigner le dernier élément.'
      ]
    },
    starter: `n = int(input())
notes = []
for i in range(n):
    notes.append(int(input()))

# Ce programme se termine anormalement : trouvez pourquoi, puis corrigez.
print(notes[0], "-", notes[len(notes)])
`,
    examples: [
      { stdin: '5\n12\n15\n14\n9\n18', expected: '12 - 18', note: 'La première note est 12, la dernière 18.' }
    ],
    tests: [
      { label: 'Liste d’un élément', stdin: '1\n7', expected: '7 - 7' },
      { label: 'Trois éléments', stdin: '3\n5\n6\n7', expected: '5 - 7' },
      { label: 'Éléments identiques', stdin: '2\n0\n0', expected: '0 - 0' }
    ],
    solution: `n = int(input())
notes = []
for i in range(n):
    notes.append(int(input()))

print(notes[0], "-", notes[len(notes) - 1])
`,
    takeaway: 'Un IndexError provient d’un indice hors [0, len(seq) - 1] : corrigez la borne supérieure ou utilisez [-1].'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'py-c6-e2',
    title: 'Entrées robustes',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['py.try', 'concept.erreurs'],
      format: 'Éditeur Python',
      context: 'Un lot de relevés contient des lignes corrompues (texte ou nombres à virgule) mêlées à des entiers valides ; votre script doit sommer les entiers sans s’interrompre.',
      given: 'Un entier n ≥ 1 sur la première ligne, suivi de n lignes quelconques.',
      expected: 'Additionnez toutes les lignes convertibles en entier par int() et comptez les autres ; affichez la somme sur une première ligne puis le nombre de lignes écartées sur la seconde.',
      example: 'Pour 4 lignes (« 10 », « abc », « 5 », « 3.5 »), le programme affiche 15 puis 2. Ce cas voisin n’est pas celui évalué.',
      success: 'Somme exacte des entiers et nombre exact de lignes rejetées, y compris si toutes sont valides ou toutes invalides.',
      hints: [
        'Toute chaîne qui ne représente pas un entier littéral (y compris un nombre à point décimal) fait échouer la conversion entière.',
        'Protégez chaque conversion dans un try et incrémentez un compteur dédié dans la clause except ciblée.'
      ]
    },
    starter: `n = int(input())

# À compléter : additionner les entiers valides et compter les lignes écartées.
`,
    examples: [
      { stdin: '4\n10\nabc\n5\n3.5', expected: '15\n2', note: '10 et 5 sont valides ; abc et 3.5 sont écartés.' }
    ],
    tests: [
      { label: 'Données toutes valides', stdin: '1\n7', expected: '7\n0' },
      { label: 'Données toutes invalides', stdin: '3\nx\ny\nz', expected: '0\n3' },
      { label: 'Mélange', stdin: '5\n1\n2\n1.5\n3\nok', expected: '6\n2' }
    ],
    solution: `n = int(input())

total = 0
ecartees = 0
for i in range(n):
    valeur = input()
    try:
        total += int(valeur)
    except ValueError:
        ecartees += 1

print(total)
print(ecartees)
`,
    takeaway: 'Valider chaque entrée dans un try / except ValueError garde le flux intact malgré des données corrompues.'
  }),

  entry({
    id: 'py-c6-e3',
    title: 'Valider un argument avec raise et try / except',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['py.try', 'py.math', 'py.def'],
      format: 'Éditeur Python',
      context: 'Vous concevez une fonction mathématique défensive qui refuse explicitement un argument négatif par raise ValueError, puis vous interceptez ce refus côté appelant.',
      given: 'Un entier relatif sur une ligne.',
      expected: 'Complétez racine(n) pour qu’elle lève ValueError("nombre négatif") si n < 0 et renvoie math.sqrt(n) sinon. Dans le programme principal, appelez racine(valeur) dans un try / except ValueError as e : affichez la racine à deux décimales (:.2f), ou le message exact de l’exception (print(e)) si ValueError est levée.',
      example: 'Pour 9, le programme affiche 3.00 ; pour -1, il affiche « nombre négatif ». Ce cas voisin n’est pas celui évalué.',
      success: 'Racine carrée exacte à deux décimales pour n ≥ 0 et message personnalisé « nombre négatif » (levé par votre raise) pour tout entier négatif.',
      hints: [
        'Dans la fonction, vérifiez le signe de l’argument et levez explicitement ValueError avec le message exact demandé avant d’appeler math.sqrt() (sinon Python afficherait son message anglais par défaut).',
        'Dans le programme principal, capturez l’exception avec except ValueError as e: puis affichez print(e).'
      ]
    },
    starter: `import math


def racine(n):
    # À compléter : refuser un nombre négatif avec raise ValueError("nombre négatif"), sinon renvoyer la racine carrée.
    pass


valeur = int(input())
# À compléter : appeler racine(valeur) dans un try / except ValueError as e et afficher le résultat (:.2f) ou print(e).
`,
    examples: [
      { stdin: '9', expected: '3.00', note: 'La racine carrée de 9 vaut 3.00.' }
    ],
    tests: [
      { label: 'Carré parfait', stdin: '16', expected: '4.00' },
      { label: 'Nombre négatif', stdin: '-4', expected: 'nombre négatif' },
      { label: 'Zéro', stdin: '0', expected: '0.00' }
    ],
    solution: `import math


def racine(n):
    if n < 0:
        raise ValueError("nombre négatif")
    return math.sqrt(n)


valeur = int(input())
try:
    print(f"{racine(valeur):.2f}")
except ValueError as e:
    print(e)
`,
    takeaway: 'raise signale une précondition violée dans la fonction ; try / except ciblé décide de la réaction côté appelant.'
  })
];

module.exports = exercises;
