'use strict';

/**
 * Exercices du chapitre 5 de « Python B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notions autorisées : Ch.1-4 + persistance, open/with (r, w, a, encoding), read/write/readlines,
 * rstrip/strip, CSV texte (split(",")), module json (dump, load, dumps, loads).
 * Aucun try/except (enseigné au Ch.6).
 * Identifiants historiques conservés : py-c5-e1, py-c5-e2, py-c5-e3.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 5);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'py-c5-e4',
    title: 'Modes d’ouverture, bloc with et nettoyage de fin de ligne',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.persistance', 'py.open', 'concept.nettoyage-lignes'],
      format: 'Grille d’association, menu fermé et saisie',
      context: 'Avant d’écrire sur fichier, vous vérifiez le rôle de chaque mode d’ouverture, l’intérêt de with et le comportement exact de int() sur une ligne contenant \\n.',
      given: 'Cas 1 : reliez les modes "r", "w" et "a" à leur effet.\nCas 2 : quel est l’avantage principal de with open(...) as f: par rapport à un simple f = open(...) ?\nCas 3 : que renvoie l’expression Python int("Awa, 14\\n".split(",")[1]) ?',
      expected: 'Cas 1 : associez chaque mode à son rôle. Cas 2 : choisissez la réponse exacte. Cas 3 : saisissez l’entier produit par Python.',
      example: 'Pour int(" 42\\n"), Python ignore les espaces et le saut de ligne autour des chiffres et renvoie 42. Ce cas voisin n’est pas celui évalué.',
      success: 'Trois modes correctement associés, rôle exact de with et entier exact renvoyé par int().',
      hints: [
        'Un mode lit un fichier existant, un autre écrase et repart de zéro, le troisième écrit à la fin sans effacer.',
        'Le gestionnaire de contexte with garantit une opération indispensable dès que l’on quitte le bloc indenté.',
        'int() accepte naturellement les espaces et le saut de ligne \\n autour des chiffres.'
      ]
    },
    starter: grid('py-c5-e4', 'Modes, with et fin de ligne', [
      {
        label: 'Rôle des modes "r", "w" et "a"',
        data: ['Associez chaque mode à son comportement exact.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['Mode "r"', 'Mode "w"', 'Mode "a"'],
          right: ['Écrit en écrasant le contenu existant', 'Ajoute à la fin sans effacer', 'Lit un fichier existant']
        })
      },
      {
        label: 'Rôle de with open(...) as f:',
        data: ['Que garantit le mot-clé with à la sortie du bloc ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Il trie automatiquement les lignes du fichier',
            'Il ferme automatiquement le fichier même en cas d’erreur',
            'Il empêche toute écriture dans le fichier'
          ]
        })
      },
      { label: 'Résultat de int("Awa, 14\\n".split(",")[1])', data: ['Saisissez l’entier produit par Python :'], widget: 'number' }
    ]),
    examples: [{ stdin: 'int(" 42\\n") renvoie 42.', expected: '42' }],
    tests: [
      { label: 'Modes r, w, a', stdin: 'cas:1', expected: '1=3 2=1 3=2' },
      { label: 'Fermeture par with', stdin: 'cas:2', expected: '2' },
      { label: 'Conversion int avec \\n', stdin: 'cas:3', expected: '14', mode: 'exact' }
    ],
    solution: gridSolution(['1=3 2=1 3=2', '2', '14']),
    takeaway: 'with ferme toujours le fichier ; "w" écrase, "a" ajoute, "r" lit ; int() tolère les espaces et \\n autour d’un entier.'
  }),

  entry({
    id: 'py-c5-e5',
    title: 'Distinguer CSV, JSON et les fonctions du module json',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.csv', 'py.json'],
      format: 'Menus fermés et association',
      context: 'Vous choisissez le format de stockage adapté et la bonne fonction de lecture/écriture fichier (CSV et module json).',
      given: 'Cas 1 : associez json.dump(obj, f), json.load(f) et f.readline() à leur rôle.\nCas 2 : vous devez sauvegarder un dictionnaire imbriqué (avec listes et booléens) pour le recharger à l’identique en Python : quel format choisir ?\nCas 3 : dans un fichier CSV où la première ligne est "produit,prix", comment ignorer cet en-tête avant de sommer les prix ?',
      expected: 'Cas 1 : trois associations exactes. Cas 2 et 3 : choisissez la bonne option dans chaque menu.',
      example: 'Pour un simple tableau de deux colonnes (nom, âge) sans imbrication, un fichier tabulaire séparé par virgules suffit. Ce cas voisin n’est pas celui évalué.',
      success: 'Trois fonctions associées et les deux choix exacts.',
      hints: [
        'Pour le module json sur fichier ouvert, distinguez l’écriture (dump) de la lecture (load) ; readline() lit une seule ligne d’un fichier texte.',
        'Demandez-vous quel format du cours conserve directement les structures imbriquées et les types numériques ou booléens.'
      ]
    },
    starter: grid('py-c5-e5', 'CSV et module json', [
      {
        label: 'Trois fonctions essentielles sur fichiers',
        data: ['Associez chaque fonction à son rôle exact.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['json.dump(obj, f)', 'json.load(f)', 'f.readline()'],
          right: [
            'Lit un objet Python depuis un fichier JSON ouvert',
            'Lit une seule ligne d’un fichier texte (utile pour sauter un en-tête)',
            'Écrit un objet Python au format JSON dans un fichier ouvert'
          ]
        })
      },
      {
        label: 'Format adapté pour un dictionnaire avec listes et booléens',
        data: ['Quel format conserve directement types et imbrications ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Texte brut non structuré', 'CSV plat', 'JSON'] })
      },
      {
        label: 'Ignorer la ligne d’en-tête d’un CSV',
        data: ['Quelle méthode simple saute la première ligne avant une boucle for ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Ouvrir le fichier en mode "w" avant de le lire',
            'Lire la première ligne avec f.readline() (ou slice lignes[1:]) avant de parcourir le reste',
            'Appeler int() sur la ligne d’en-tête'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Pour un tableau plat à deux colonnes, le format CSV suffit.', expected: 'CSV' }],
    tests: [
      { label: 'Fonctions json et fichier', stdin: 'cas:1', expected: '1=3 2=1 3=2' },
      { label: 'Choix du format JSON', stdin: 'cas:2', expected: '3' },
      { label: 'Saut de l’en-tête CSV', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=1 3=2', '3', '2']),
    takeaway: 'json.dump(obj, f) écrit dans un fichier ouvert, json.load(f) le recharge ; JSON préserve dictionnaires, listes et types.'
  }),

  entry({
    id: 'py-c5-e6',
    title: 'Écrire et relire un fichier texte simple',
    language: 'python',
    contract: {
      level: 'guidé',
      notions: ['py.open', 'concept.nettoyage-lignes'],
      format: 'Éditeur Python',
      context: 'Vous enregistrez des messages reçus sur l’entrée standard dans un fichier message.txt, puis vous relisez le fichier pour compter les lignes et afficher la première.',
      given: 'Un entier n ≥ 1, suivi de n lignes de texte non vides.',
      expected: 'Écrivez les n lignes dans message.txt (mode "w", encodage "utf-8", suivies chacune de \\n), puis rouvrez message.txt en mode "r" et affichez le nombre de lignes sur une première ligne, suivi de la première ligne nettoyée de son \\n final.',
      example: 'Pour 2 lignes (« Bonjour », « Python »), le programme affiche 2 puis Bonjour. Ce cas voisin n’est pas celui évalué.',
      success: 'Nombre exact de lignes relues puis texte exact de la première ligne.',
      hints: [
        'Utilisez deux blocs with open("message.txt", ..., encoding="utf-8") as f: successifs : le premier en "w", le second en "r".',
        'Utilisez .strip() pour retirer le saut de ligne final (et les éventuels blancs superflus aux bords).'
      ]
    },
    starter: `n = int(input())
messages = []
for i in range(n):
    messages.append(input())

# À compléter : écrire messages dans message.txt, puis relire et afficher le nombre et la première ligne.
`,
    examples: [
      { stdin: '2\nBonjour\nPython', expected: '2\nBonjour', note: 'Deux lignes écrites et relues ; première ligne « Bonjour ».' }
    ],
    tests: [
      { label: 'Une seule ligne', stdin: '1\nSalut', expected: '1\nSalut' },
      { label: 'Trois lignes', stdin: '3\nun\ndeux\ntrois', expected: '3\nun' },
      { label: 'Phrase avec espaces', stdin: '2\nPremier message\nSecond message', expected: '2\nPremier message' }
    ],
    solution: `n = int(input())
messages = []
for i in range(n):
    messages.append(input())

with open("message.txt", "w", encoding="utf-8") as f:
    for msg in messages:
        f.write(msg + "\\n")

lignes = []
with open("message.txt", "r", encoding="utf-8") as f:
    for ligne in f:
        lignes.append(ligne.strip())

print(len(lignes))
print(lignes[0])
`,
    takeaway: 'with open(..., "w", encoding="utf-8") écrit puis ferme ; relire avec for ligne in f: et strip() récupère chaque ligne sans \\n final.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'py-c5-e7',
    title: 'Exploiter un fichier CSV avec en-tête',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.open', 'concept.csv', 'concept.nettoyage-lignes'],
      format: 'Éditeur Python',
      context: 'Un export de caisse au format CSV contient une ligne d’en-tête suivie de lignes « produit,prix » ; vous l’enregistrez dans produits.csv puis vous le relisez pour calculer le montant total.',
      given: 'Un entier n ≥ 1, suivi d’une ligne d’en-tête (« produit,prix »), puis de n lignes « nom,prix » (prix entier).',
      expected: 'Écrivez toutes les lignes (en-tête compris) dans produits.csv, rouvrez le fichier en lecture, ignorez la ligne d’en-tête, puis affichez la somme entière des prix.',
      example: 'Pour 2 articles (en-tête puis « stylo,3 » et « cahier,7 »), le programme affiche 10. Ce cas voisin n’est pas celui évalué.',
      success: 'Somme exacte des prix lus depuis produits.csv, sans tenter de convertir l’en-tête.',
      hints: [
        'Après avoir rouvert produits.csv en lecture, appelez une fois f.readline() pour consommer la ligne d’en-tête avant la boucle for ligne in f:.',
        'Découpez chaque ligne de données avec .split(",") et convertissez le champ d’indice 1 avec int().'
      ]
    },
    starter: `n = int(input())
entete = input()
lignes = []
for i in range(n):
    lignes.append(input())

# À compléter : écrire l'en-tête et les lignes dans produits.csv, relire en sautant l'en-tête et sommer les prix.
`,
    examples: [
      { stdin: '2\nproduit,prix\nstylo,3\ncahier,7', expected: '10', note: '3 + 7 = 10 ; la ligne produit,prix est ignorée.' }
    ],
    tests: [
      { label: 'Un seul article', stdin: '1\nproduit,prix\nregle,5', expected: '5' },
      { label: 'Trois articles', stdin: '3\nproduit,prix\ncle,12\ncable,8\nsouris,25', expected: '45' },
      { label: 'Prix avec zéro', stdin: '2\nproduit,prix\nbonus,0\necran,120', expected: '120' }
    ],
    solution: `n = int(input())
entete = input()
lignes = []
for i in range(n):
    lignes.append(input())

with open("produits.csv", "w", encoding="utf-8") as f:
    f.write(entete + "\\n")
    for ligne in lignes:
        f.write(ligne + "\\n")

total = 0
with open("produits.csv", "r", encoding="utf-8") as f:
    f.readline()
    for ligne in f:
        ligne_propre = ligne.strip()
        if ligne_propre:
            champs = ligne_propre.split(",")
            total += int(champs[1])

print(total)
`,
    takeaway: 'Dans un CSV avec en-tête, f.readline() saute la première ligne et split(",") sépare les colonnes de chaque ligne suivante.'
  }),

  entry({
    id: 'py-c5-e8',
    title: 'Sauvegarder et recharger une fiche dans un fichier JSON',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.open', 'py.json', 'py.dict'],
      format: 'Éditeur Python',
      context: 'Vous archivez la fiche d’un étudiant dans fiche.json avec json.dump() puis vous la rechargez avec json.load().',
      given: 'Deux lignes : un nom d’étudiant (str) puis sa note entière (int).',
      expected: 'Construisez le dictionnaire {"nom": nom, "note": note}, enregistrez-le dans fiche.json avec json.dump(), rechargez-le dans un nouveau dictionnaire avec json.load(), puis affichez « <nom> : <note>/20 » à partir du dictionnaire rechargé.',
      example: 'Pour « Awa » et « 17 », le programme affiche « Awa : 17/20 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Chaîne reformatée exacte issue du dictionnaire reconstruit par json.load().',
      hints: [
        'Importez json en tête de fichier : écrivez dans fiche.json avec with open("fiche.json", "w", encoding="utf-8") as f: json.dump(fiche, f), puis relisez en mode "r" avec json.load(f).',
        'Accédez aux clés "nom" et "note" du dictionnaire rechargé pour construire l’affichage final avec un f-string.'
      ]
    },
    starter: `import json

nom = input()
note = int(input())

# À compléter : construire le dict, sauvegarder dans fiche.json avec json.dump puis relire avec json.load, et afficher "<nom> : <note>/20".
`,
    examples: [
      { stdin: 'Awa\n17', expected: 'Awa : 17/20', note: 'Sauvegardé dans fiche.json puis rechargé en dictionnaire.' }
    ],
    tests: [
      { label: 'Note moyenne', stdin: 'Tom\n12', expected: 'Tom : 12/20' },
      { label: 'Note maximale', stdin: 'Lina\n20', expected: 'Lina : 20/20' },
      { label: 'Note nulle', stdin: 'Paul\n0', expected: 'Paul : 0/20' }
    ],
    solution: `import json

nom = input()
note = int(input())

fiche = {"nom": nom, "note": note}
with open("fiche.json", "w", encoding="utf-8") as f:
    json.dump(fiche, f)

with open("fiche.json", "r", encoding="utf-8") as f:
    rechargee = json.load(f)

print(f"{rechargee['nom']} : {rechargee['note']}/20")
`,
    takeaway: 'json.dump(obj, f) et json.load(f) assurent l’aller-retour entre un dictionnaire Python et un fichier JSON.'
  }),

  entry({
    id: 'py-c5-e1',
    title: 'Écrire puis relire un fichier',
    language: 'python',
    contract: {
      level: 'semi-guidé',
      notions: ['py.open', 'concept.nettoyage-lignes', 'py.str-split'],
      format: 'Éditeur Python',
      context: 'Vous archivez les notes d’un groupe dans notes.txt, puis vous relisez ce fichier pour vérifier le nombre d’entrées et calculer la moyenne.',
      given: 'Un entier n ≥ 1, suivi de n lignes de la forme « nom note ».',
      expected: 'Écrivez ces lignes dans notes.txt (mode "w", UTF-8), puis relisez le fichier et affichez le nombre de lignes écrites sur une première ligne, puis la moyenne des notes avec deux décimales sur la seconde.',
      example: 'Pour 2 lignes (« Jean 15 », « Marie 18 »), le programme affiche 2 puis 16.50. Ce cas voisin n’est pas celui évalué.',
      success: 'Nombre exact de lignes et moyenne exacte formatée à deux décimales.',
      hints: [
        'Le mode d’ouverture décide de tout : "w" crée ou écrase un fichier pour écrire, "r" l’ouvre ensuite en lecture.',
        'Une ligne relue peut se terminer par un saut de ligne ; séparez les champs avec .split() avant de convertir la note.',
        'Étapes : écrire chaque ligne suivie de \\n dans le fichier en mode écriture, rouvrir en lecture, ignorer les lignes vides, puis compter les lignes et sommer les notes converties en entiers.'
      ]
    },
    starter: `n = int(input())

lignes = []
for i in range(n):
    lignes.append(input())

# À compléter : écrire les lignes dans notes.txt, puis les relire et calculer compte et moyenne.
`,
    examples: [
      { stdin: '2\nJean 15\nMarie 18', expected: '2\n16.50', note: 'Deux lignes écrites, moyenne 16.50.' }
    ],
    tests: [
      { label: 'Une seule ligne', stdin: '1\nPaul 12', expected: '1\n12.00' },
      { label: 'Trois lignes', stdin: '3\nA 1\nB 2\nC 3', expected: '3\n2.00' },
      { label: 'Notes identiques', stdin: '2\nX 9\nY 9', expected: '2\n9.00' }
    ],
    solution: `n = int(input())

lignes = []
for i in range(n):
    lignes.append(input())

with open("notes.txt", "w", encoding="utf-8") as fichier:
    for ligne in lignes:
        fichier.write(ligne + "\\n")

total = 0
compte = 0
with open("notes.txt", "r", encoding="utf-8") as fichier:
    for ligne in fichier:
        ligne = ligne.strip()
        if not ligne:
            continue
        compte += 1
        total += int(ligne.split()[1])

print(compte)
print(f"{total / compte:.2f}")
`,
    takeaway: 'Utilisez with open(..., encoding="utf-8") pour garantir la fermeture automatique du fichier avant de le relire.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'py-c5-e2',
    title: 'Ajouter sans effacer',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['py.open', 'concept.nettoyage-lignes'],
      format: 'Éditeur Python',
      context: 'Un journal d’activité est initialisé avec un premier lot d’événements, puis complété par un second lot sans effacer l’historique.',
      given: 'Un entier n ≥ 1 puis n lignes initiales ; ensuite un entier m ≥ 0 puis m lignes à ajouter.',
      expected: 'Écrivez les n premières lignes dans journal.txt (mode "w"), ajoutez les m suivantes sans effacer (mode "a"), puis relisez journal.txt et affichez le nombre total de lignes non vides suivi de la dernière ligne.',
      example: 'Pour 1 ligne (« premier ») puis 1 ajout (« second »), le programme affiche 2 puis second. Ce cas voisin n’est pas celui évalué.',
      success: 'Nombre total exact (y compris quand m = 0) et contenu exact de la dernière ligne.',
      hints: [
        'Le mode "w" repart d’un fichier vide ; le mode "a" se positionne à la fin pour ajouter sans rien effacer.',
        'Ignorez une éventuelle ligne vide en fin de fichier lors de la relecture ; l’indice [-1] donne la dernière ligne de la liste.'
      ]
    },
    starter: `n = int(input())
premieres = []
for i in range(n):
    premieres.append(input())

# À compléter : écrire en "w", lire m et les ajouts, ajouter en "a", puis relire et afficher total et dernière ligne.
`,
    examples: [
      { stdin: '1\npremier\n1\nsecond', expected: '2\nsecond', note: 'Deux lignes au total, la dernière est « second ».' }
    ],
    tests: [
      { label: 'Deux puis une', stdin: '2\na\nb\n1\nc', expected: '3\nc' },
      { label: 'Une puis deux', stdin: '1\nx\n2\ny\nz', expected: '3\nz' },
      { label: 'Aucun ajout', stdin: '1\nseul\n0', expected: '1\nseul' }
    ],
    solution: `n = int(input())
premieres = []
for i in range(n):
    premieres.append(input())

with open("journal.txt", "w", encoding="utf-8") as fichier:
    for ligne in premieres:
        fichier.write(ligne + "\\n")

m = int(input())
suivantes = []
for i in range(m):
    suivantes.append(input())

with open("journal.txt", "a", encoding="utf-8") as fichier:
    for ligne in suivantes:
        fichier.write(ligne + "\\n")

lignes = []
with open("journal.txt", "r", encoding="utf-8") as fichier:
    for ligne in fichier:
        ligne = ligne.strip()
        if ligne:
            lignes.append(ligne)

print(len(lignes))
print(lignes[-1])
`,
    takeaway: 'Le mode "w" écrase un fichier existant alors que le mode "a" ajoute en fin de fichier.'
  }),

  entry({
    id: 'py-c5-e3',
    title: 'Sauvegarde au format JSON',
    language: 'python',
    contract: {
      level: 'autonome',
      notions: ['py.open', 'py.json', 'py.dict', 'py.dict-methods', 'py.str-split', 'py.len'],
      format: 'Éditeur Python',
      context: 'Vous sauvegardez un dictionnaire d’étudiants et de notes dans un fichier notes.json, puis vous rechargez ce fichier pour en extraire des statistiques.',
      given: 'Un entier n ≥ 1, suivi de n lignes de la forme « nom note » (noms distincts, notes entières).',
      expected: 'Construisez un dictionnaire {nom: note}, écrivez-le dans notes.json avec json.dump(), rechargez-le depuis notes.json avec json.load(), puis affichez le nombre d’entrées sur une première ligne et la note maximale sur la seconde.',
      example: 'Pour 2 entrées (« Jean 15 », « Marie 18 »), le programme affiche 2 puis 18. Ce cas voisin n’est pas celui évalué.',
      success: 'Nombre exact d’entrées et note maximale exacte lues depuis le dictionnaire rechargé par json.load().',
      hints: [
        'Enchaînez deux blocs with successifs (écriture puis lecture) en appelant les fonctions fichier du module json (sans suffixe s).',
        'Après relecture, exploitez directement le dictionnaire Python reconstruit pour obtenir sa taille et la plus grande de ses valeurs.'
      ]
    },
    starter: `import json

n = int(input())

# À compléter : construire le dictionnaire, sauvegarder dans notes.json, relire puis afficher len et max.
`,
    examples: [
      { stdin: '2\nJean 15\nMarie 18', expected: '2\n18', note: 'Deux entrées relues, la meilleure note est 18.' }
    ],
    tests: [
      { label: 'Une entrée', stdin: '1\nPaul 12', expected: '1\n12' },
      { label: 'Trois entrées', stdin: '3\nA 1\nB 20\nC 3', expected: '3\n20' },
      { label: 'Notes proches', stdin: '2\nP 11\nQ 12', expected: '2\n12' },
      { label: 'Notes identiques distinctes', stdin: '2\nAlice 15\nBob 15', expected: '2\n15' }
    ],
    solution: `import json

n = int(input())

notes = {}
for i in range(n):
    morceaux = input().split()
    notes[morceaux[0]] = int(morceaux[1])

with open("notes.json", "w", encoding="utf-8") as fichier:
    json.dump(notes, fichier)

with open("notes.json", "r", encoding="utf-8") as fichier:
    relues = json.load(fichier)

print(len(relues))
print(max(relues.values()))
`,
    takeaway: 'json.dump() et json.load() sauvegardent et restaurent fidèlement dictionnaires et listes Python dans un fichier.'
  })
];

module.exports = exercises;
