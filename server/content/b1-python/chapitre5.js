'use strict';

/**
 * Chapitre 5 de « Python B1 » au gabarit V2 (Vague 2).
 * Notions : persistance, open() et with, modes r/w/a, encoding="utf-8", read/readline/readlines/write,
 * nettoyage de fin de ligne (rstrip vs strip, F86), format CSV texte, module json (dump, load, dumps, loads).
 * Préserve F86 (int("Jean, 15\n".split(",")[1]) = 15, encadré « Nettoyer les extrémités » avec dernière ligne + rstrip,
 * QCM « Lire un fichier ligne » et « for ligne in f: », box--revision « Résumé essentiel » préservant les blancs).
 */

const exercises = require('./chapitre5-exercices');

const chapter = {
  template: 2,
  n: 5,
  title: 'Fichiers texte, CSV et JSON : persistance des données',
  short: 'Fichiers & JSON',
  toc: 'Mémoire volatile vs fichier persistant, open() et bloc with, modes r/w/a et UTF-8, lecture/nettoyage des lignes (rstrip vs strip), format CSV et module json (dump/load/dumps/loads).',
  time: '≈ 2 h 30 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Dès que votre programme Python s’arrête, toutes les variables, listes et dictionnaires en mémoire vive (RAM) disparaissent. ' +
      'Pour conserver des notes, un journal d’événements ou un carnet de contacts d’une exécution à l’autre, il faut les enregistrer dans un <strong>fichier</strong> (texte brut, CSV ou JSON) puis savoir les relire proprement. ' +
      '<strong>Limites du simulateur navigateur (Skulpt) :</strong> ici, <code>open()</code> écrit dans un système de fichiers virtuel en mémoire (remis à zéro à chaque exécution, sans sauvegarde disque réelle) et le module <code>json</code> couvre le sous-ensemble du cours (<code>dump</code>, <code>load</code>, <code>dumps</code>, <code>loads</code>), contrairement à Python 3 complet sur votre ordinateur.</p>',
    prereqs: [
      { ref: 'Ch.4 §1', notion: 'py.list', text: 'Construire et parcourir une liste (<code>append</code>, <code>[-1]</code>, <code>len</code>).' },
      { ref: 'Ch.4 §2', notion: 'py.str-split', text: 'Découper une chaîne avec <code>.split()</code> et nettoyer les bords avec <code>.strip()</code>.' },
      { ref: 'Ch.4 §4', notion: 'py.dict', text: 'Créer et consulter un dictionnaire (<code>dict</code>, <code>.values()</code>).' }
    ]
  },

  objectives: [
    { text: '<strong>ouvrir</strong>, <strong>écrire</strong> et <strong>relire</strong> un fichier texte en UTF-8 avec <code>with open(...)</code> et les modes <code>"r"</code>, <code>"w"</code> et <code>"a"</code> ;', covers: ['q1', 'q2', 'q3', 'py-c5-e4', 'py-c5-e6', 'py-c5-e1', 'py-c5-e2'] },
    { text: '<strong>nettoyer</strong> les fins de ligne avec discernement (<code>rstrip("\\n")</code> vs <code>strip()</code>) et convertir des champs sans fausse croyance sur <code>int()</code> ;', covers: ['q4', 'q5', 'q6', 'py-c5-e4', 'py-c5-e6', 'py-c5-e1'] },
    { text: '<strong>exploiter</strong> un fichier CSV ligne par ligne (saut d’en-tête, découpage <code>split(",")</code>) ;', covers: ['q7', 'py-c5-e5', 'py-c5-e7'] },
    { text: '<strong>sérialiser</strong> et <strong>recharger</strong> des dictionnaires et listes avec le module standard <code>json</code> (<code>dump</code>, <code>load</code>, <code>dumps</code>, <code>loads</code>).', covers: ['q8', 'q9', 'q10', 'py-c5-e5', 'py-c5-e8', 'py-c5-e3'] }
  ],

  blocks: [
    {
      title: 'Persistance, open(), modes r / w / a et gestionnaire with',
      notions: ['concept.persistance', 'py.open'],
      explanation:
        '<p>Les variables vivent en <strong>RAM</strong> (mémoire volatile : effacée à la fin du programme). Un <strong>fichier</strong> stocke les données de manière <strong>persistante</strong>. ' +
        'En Python, on ouvre toujours un fichier avec <code>with open(chemin, mode, encoding="utf-8") as f:</code> : dès que l’on quitte le bloc indenté, Python <strong>ferme automatiquement le fichier</strong> (même si une erreur survient en cours de route).</p>' +
        '<table><thead><tr><th>Mode</th><th>Sens</th><th>Si le fichier existe déjà</th><th>Si le fichier n’existe pas</th></tr></thead><tbody>' +
        '<tr><td><code>"r"</code></td><td>Lecture (<em>read</em>, défaut)</td><td>Lit depuis le début</td><td>Lève <code>FileNotFoundError</code> (géré au Ch.6)</td></tr>' +
        '<tr><td><code>"w"</code></td><td>Écriture (<em>write</em>)</td><td><strong>Écrase tout le contenu</strong></td><td>Crée un nouveau fichier</td></tr>' +
        '<tr><td><code>"a"</code></td><td>Ajout (<em>append</em>)</td><td>Ajoute à la fin sans effacer</td><td>Crée un nouveau fichier</td></tr>' +
        '</tbody></table>' +
        '<p>Pour écrire, <code>f.write(texte)</code> écrit exactement la chaîne fournie (il n’ajoute pas de saut de ligne automatiquement : il faut écrire <code>"\\n"</code>). Pour lire, on dispose de <code>f.read()</code> (tout le texte), <code>f.readline()</code> (une seule ligne), <code>f.readlines()</code> (liste de lignes) ou mieux, de l’itération directe <code>for ligne in f:</code>.</p>',
      analogy:
        'un cahier papier rangé dans un tiroir : <code>"r"</code> ouvre le cahier pour le lire sans rien gommer ; <code>"w"</code> arrache toutes les pages existantes pour repartir à neuf ; <code>"a"</code> tourne à la dernière page pour écrire à la suite ; et <code>with</code> est le ressort qui referme systématiquement le tiroir quand vous partez.',
      worked: {
        title: 'écrire deux lignes dans journal.txt puis en ajouter une troisième',
        steps: [
          { label: 'Bloc 1 : mode "w"', before: 'journal.txt absent', after: 'f.write("a\\n") puis f.write("b\\n") crée le fichier (2 lignes) et le ferme.' },
          { label: 'Bloc 2 : mode "a"', before: 'journal.txt contient a, b', after: 'f.write("c\\n") ajoute c à la fin sans effacer a ni b.' },
          { label: 'Bloc 3 : mode "r"', before: 'journal.txt contient a, b, c', after: 'for ligne in f: parcourt successivement "a\\n", "b\\n", "c\\n".' }
        ]
      },
      pitfall: {
        symptom: 'Ouvrir un journal existant en mode <code>"w"</code> alors qu’on voulait ajouter des lignes (tout l’historique est effacé) ou oublier <code>"\\n"</code> dans <code>f.write()</code> (tout est collé sur une seule ligne).',
        correction: 'Choisissez <code>"a"</code> pour conserver l’existant et ajoutez explicitement <code>"\\n"</code> à la fin de chaque ligne écrite.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« <code>r</code> = Read (lit), <code>w</code> = Wipe/Write (écrase), <code>a</code> = Append (ajoute) ; toujours sous <code>with</code>. »',
      practice: []
    },
    {
      title: 'Lire ligne par ligne et nettoyer les extrémités sans piège',
      notions: ['concept.nettoyage-lignes'],
      explanation:
        '<p>Quand on parcourt un fichier avec <code>for ligne in f:</code>, une ligne conserve son saut de ligne final <code>"\\n"</code> <strong>s’il est présent</strong> dans le fichier (la dernière ligne d’un fichier peut très bien ne pas contenir de <code>"\\n"</code>).</p>' +
        '<div class="box box--method"><div class="box__title">Nettoyer les extrémités</div>' +
        '<p>La méthode <code>ligne.rstrip("\\n")</code> (ou <code>ligne.rstrip("\\r\\n")</code>) retire uniquement la fin de ligne éventuelle, tout en préservant les espaces volontaires au début ou à la fin du champ — et reste sans danger sur une <strong>dernière ligne sans</strong> saut de ligne final. ' +
        'En revanche, <code>ligne.strip()</code> supprime tous les blancs (espaces, tabulations, <code>\\n</code>) aux deux extrémités : on l’emploie lorsque l’on veut aussi écarter les blancs parasites de bord, pas quand l’indentation ou les espaces de bord ont un sens.</p></div>' +
        '<div class="item"><div class="item__head"><span class="item__num">Vérification</span><span class="badge">int() et les blancs</span></div>' +
        '<p>Que produit <code>int("Jean, 15\\n".split(",")[1])</code> ? Le découpage donne <code>" 15\\n"</code>, et <code>int()</code> ignore nativement les espaces et le saut de ligne autour des chiffres : l’expression renvoie directement l’entier <strong><code>15</code></strong> sans aucune erreur.</p></div>' +
        '<div class="box box--revision"><div class="box__title">Résumé essentiel</div>' +
        '<p>Utilisez <code>rstrip("\\n")</code> pour retirer la seule fin de ligne sans toucher aux espaces significatifs ; n’appelez <code>strip()</code> que lorsque vous souhaitez effectivement supprimer les blancs superflus aux extrémités.</p></div>',
      analogy:
        'découper le bord perforé d’une feuille d’imprimante (<code>rstrip("\\n")</code>) au lieu de rogner toute la marge gauche où l’alignement du texte avait de l’importance (<code>strip()</code>).',
      worked: {
        title: 'extraire nom et note de la ligne "  Jean, 15\\n"',
        steps: [
          { label: 'Découpage brut', before: 'ligne = "  Jean, 15\\n"', after: 'ligne.split(",") donne ["  Jean", " 15\\n"].' },
          { label: 'Conversion de la note', before: 'int(" 15\\n")', after: 'int() ignore espaces et \\n et renvoie 15.' },
          { label: 'Choix pour le nom', before: '"  Jean" vs "Jean"', after: 'rstrip("\\n") garde "  Jean" (blancs préservés) ; strip() donne "Jean" (blancs de bord retirés).' }
        ]
      },
      pitfall: {
        symptom: 'Croire à tort que <code>int(" 15\\n")</code> provoque une erreur, ou appliquer aveuglément <code>.strip()</code> sur des fichiers où les espaces de début de ligne comptent.',
        correction: 'Préférez <code>rstrip("\\n")</code> quand vous ne voulez enlever que le retour à la ligne ; utilisez <code>strip()</code> seulement si les blancs de bord sont indésirables.',
        source: 'erreurs fréquentes en TP B1'
      },
      mnemonic: '« <code>rstrip("\\n")</code> retire la seule fin de ligne ; <code>int()</code> digère déjà espaces et <code>\\n</code>. »',
      practice: ['py-c5-e4', 'py-c5-e6', 'py-c5-e1']
    },
    {
      title: 'Format CSV texte : en-tête et colonnes séparées par virgule',
      notions: ['concept.csv'],
      explanation:
        '<p>Un fichier <strong>CSV</strong> (<em>Comma-Separated Values</em>) stocke un tableau simple en texte brut : une ligne par enregistrement, des colonnes séparées par une virgule (ou un point-virgule). ' +
        'La première ligne est généralement un <strong>en-tête</strong> qui nomme les colonnes (ex. <code>produit,prix</code>) et qu’il faut sauter avant d’additionner des nombres.</p>' +
        '<pre><code>with open("produits.csv", "r", encoding="utf-8") as f:\n    entete = f.readline()       # consomme "produit,prix\\n"\n    total = 0\n    for ligne in f:\n        champs = ligne.rstrip("\\n").split(",")\n        total += int(champs[1])</code></pre>' +
        '<p>Le CSV convient très bien aux tableaux plats (lignes × colonnes), mais ne stocke ni dictionnaires imbriqués ni types (tout est lu sous forme de texte <code>str</code> qu’il faut reconvertir).</p>',
      analogy:
        'un tableau Excel enregistré sans mise en forme : chaque ligne est une rangée, chaque virgule est la barre verticale entre deux colonnes, et la première rangée porte les titres de colonnes qu’on ne met pas dans la somme.',
      worked: {
        title: 'lire un CSV à 2 articles après l’en-tête',
        steps: [
          { label: 'Saut d’en-tête', before: 'f.readline()', after: 'Lit "produit,prix\\n" ; le curseur est maintenant sur la ligne 2.' },
          { label: 'Ligne 2 : "stylo,3\\n"', before: 'rstrip("\\n").split(",")', after: 'champs = ["stylo", "3"] → total += int("3") → 3.' },
          { label: 'Ligne 3 : "cahier,7\\n"', before: 'rstrip("\\n").split(",")', after: 'champs = ["cahier", "7"] → total += int("7") → 10.' }
        ]
      },
      pitfall: {
        symptom: 'Oublier de sauter la ligne d’en-tête et exécuter <code>int("prix")</code>, ce qui déclenche <code>ValueError</code>.',
        correction: 'Appelez <code>f.readline()</code> une fois avant la boucle <code>for ligne in f:</code> pour consommer l’en-tête.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« En CSV : un <code>readline()</code> pour l’en-tête, puis <code>split(",")</code> et <code>int()</code> sur chaque ligne. »',
      practice: ['py-c5-e7']
    },
    {
      title: 'Format JSON et module standard json (dump, load, dumps, loads)',
      notions: ['py.json'],
      explanation:
        '<p>Dès que vos données sont des <strong>dictionnaires</strong>, des <strong>listes</strong> ou des structures imbriquées (avec nombres, booléens et <code>None</code>), le format <strong>JSON</strong> (<em>JavaScript Object Notation</em>) préserve fidèlement la structure et les types. ' +
        'Le module standard <code>import json</code> offre deux paires de fonctions symétriques (entièrement disponibles en Python 3 et dans l’éditeur Skulpt de ce cours) :</p>' +
        '<table><thead><tr><th>Fonction</th><th>Direction</th><th>Cible / source</th></tr></thead><tbody>' +
        '<tr><td><code>json.dump(obj, fichier)</code></td><td>Python → JSON</td><td>Un fichier ouvert en écriture (<code>"w"</code>)</td></tr>' +
        '<tr><td><code>json.load(fichier)</code></td><td>JSON → Python</td><td>Un fichier ouvert en lecture (<code>"r"</code>)</td></tr>' +
        '<tr><td><code>json.dumps(obj)</code></td><td>Python → JSON</td><td>Renvoie une chaîne <code>str</code> (<em>s = string</em>)</td></tr>' +
        '<tr><td><code>json.loads(texte)</code></td><td>JSON → Python</td><td>Reconstruit l’objet Python depuis un <code>str</code></td></tr>' +
        '</tbody></table>' +
        '<pre><code>import json\n\nnotes = {"Jean": 15, "Marie": 18}\nwith open("notes.json", "w", encoding="utf-8") as f:\n    json.dump(notes, f)\n\nwith open("notes.json", "r", encoding="utf-8") as f:\n    relues = json.load(f)\nprint(len(relues), max(relues.values()))   # 2 18</code></pre>',
      analogy:
        'mettre un meuble en kit dans un carton normalisé avec sa notice (<code>json.dump</code>) pour pouvoir le remonter exactement à l’identique plus tard (<code>json.load</code>), avec toutes ses pièces et types conservés (entiers restant des entiers, dictionnaires restant des dictionnaires).',
      worked: {
        title: 'sauvegarder {"Jean": 15, "Marie": 18} dans notes.json puis le relire',
        steps: [
          { label: 'Écriture JSON', before: 'notes = {"Jean": 15, "Marie": 18}', after: 'json.dump(notes, f) écrit {"Jean": 15, "Marie": 18} dans notes.json.' },
          { label: 'Relecture JSON', before: 'relues = json.load(f)', after: 'relues est un vrai dict Python : relues["Marie"] est l’entier 18 (pas "18").' },
          { label: 'Exploitation', before: 'len(relues), max(relues.values())', after: 'Renvoie 2 et 18 directement, sans aucun split() ni int().' }
        ]
      },
      pitfall: {
        symptom: 'Confondre <code>json.dump(obj, f)</code> (fichier) avec <code>json.dumps(obj)</code> (chaîne), ou oublier de passer l’objet fichier en second argument à <code>json.dump</code>.',
        correction: 'Retenez le « s » final : avec <code>s</code> = <em>string</em> (chaîne), sans <code>s</code> = fichier ouvert.',
        source: 'erreurs fréquentes en TP B1 sur le module json'
      },
      mnemonic: '« <code>dump</code> dépose, <code>load</code> recharge ; ajoutez un <code>s</code> (<code>dumps</code>/<code>loads</code>) pour une <em>string</em>. »',
      practice: ['py-c5-e5', 'py-c5-e8', 'py-c5-e3']
    }
  ],

  memo: [
    { notion: 'with open(...)', line: 'with open("f.txt", mode, encoding="utf-8") as f: ferme automatiquement le fichier.', example: 'with open("a.txt", "r", encoding="utf-8") as f:' },
    { notion: 'Modes', line: '"r" lit (erreur si absent) · "w" écrase/crée · "a" ajoute à la fin sans effacer.', example: 'f.write(ligne + "\\n")' },
    { notion: 'Nettoyage & int()', line: 'rstrip("\\n") retire la fin de ligne sans toucher aux blancs utiles ; int(" 15\\n") vaut 15.', example: 'ligne.rstrip("\\n").split(",")' },
    { notion: 'CSV', line: 'f.readline() saute l’en-tête ; split(",") découpe les colonnes (tout est str).', example: 'int(champs[1])' },
    { notion: 'JSON', line: 'import json : dump/load sur fichier ouvert ; dumps/loads sur str. Conserve dict, list et types.', example: 'json.dump(notes, f) ; relues = json.load(f)' }
  ],

  qcm: [
    {
      id: 'q1',
      stem: 'Quel mode d’ouverture ajoute de nouvelles lignes à la fin d’un fichier existant sans effacer son contenu ?',
      options: [
        '"r"',
        '"w"',
        '"a"',
        '"x"'
      ],
      answer: 2,
      why: 'Le mode "a" (append) se place à la fin du fichier existant et y ajoute les nouvelles écritures sans effacer les anciennes.',
      refutations: {
        A: '"r" ouvre en lecture seule : toute tentative de f.write() est refusée.',
        B: '"w" repart d’un fichier vide en écrasant immédiatement tout le contenu précédent.',
        D: '"x" échoue si le fichier existe déjà (création exclusive uniquement).'
      }
    },
    {
      id: 'q2',
      stem: 'Que garantit le bloc <code>with open("notes.txt", "w", encoding="utf-8") as f:</code> à sa sortie ?',
      options: [
        'La fermeture automatique du fichier, même si une erreur survient',
        'La sauvegarde automatique d’une copie de secours avant écriture',
        'La conversion automatique de tous les nombres écrits en texte',
        'L’ajout automatique d’un saut de ligne après chaque f.write()'
      ],
      answer: 0,
      why: 'Le gestionnaire de contexte with appelle automatiquement f.close() dès que l’on sort du bloc indenté, erreur ou non.',
      refutations: {
        B: 'with ne crée aucune copie de sauvegarde ; en mode "w", l’ancien contenu est bel et bien écrasé.',
        C: 'f.write() exige toujours un str : passer un int lève TypeError même avec with.',
        D: 'f.write() n’ajoute jamais "\\n" tout seul ; il faut l’écrire explicitement.'
      }
    },
    {
      id: 'q3',
      stem: 'On exécute successivement <code>f.write("A")</code> puis <code>f.write("B")</code> dans un fichier ouvert en mode <code>"w"</code>. Que contient le fichier ?',
      options: [
        'Deux lignes : A puis B',
        'AB sur une seule ligne',
        'B uniquement (A a été écrasé)',
        'A B séparés par un espace'
      ],
      answer: 1,
      why: 'f.write() écrit exactement les caractères demandés sans ajouter de saut de ligne ni d’espace : on obtient "AB".',
      refutations: {
        A: 'Pour obtenir deux lignes, il faut écrire explicitement "\\n" : f.write("A\\n").',
        C: 'Les deux appels sont dans la même ouverture : le second écrit à la suite du premier, sans l’écraser.',
        D: 'Contrairement à print("A", "B"), f.write() n’insère aucun espace entre deux appels.'
      }
    },
    {
      id: 'q4',
      stem: 'Lire un fichier ligne par ligne : avec <code>ligne = "Jean, 15\\n"</code>, quelle expression renvoie directement l’entier <code>15</code> ?',
      options: [
        '<code>int(ligne.split(",")[0])</code>',
        '<code>ligne.split(",")[1]</code>',
        '<code>int(ligne.split(",")[1])</code>',
        '<code>int(ligne)</code>'
      ],
      answer: 2,
      why: 'ligne.split(",")[1] extrait " 15\\n" et int() ignore naturellement les espaces et le saut de ligne final pour renvoyer 15.',
      refutations: {
        A: 'L’indice 0 correspond au prénom "Jean", qui n’est pas un entier et lève ValueError.',
        B: 'Sans int(), ligne.split(",")[1] reste la chaîne " 15\\n" et non l’entier 15.',
        D: 'ligne entière contient "Jean, 15\\n", qui ne peut pas être convertie en entier par int().'
      }
    },
    {
      id: 'q5',
      stem: 'Dans une boucle <code>for ligne in f:</code>, que peut-on affirmer sur le caractère de fin de ligne <code>\\n</code> ?',
      options: [
        'Python retire automatiquement le \\n de chaque ligne lue',
        'La ligne conserve son \\n final si un saut de ligne est présent dans le fichier',
        'La boucle for ligne in f: ajoute toujours un second \\n en fin de ligne',
        'Seule la toute première ligne du fichier contient un caractère \\n'
      ],
      answer: 1,
      why: 'for ligne in f: conserve le "\\n" tel qu’il existe dans le fichier ; la dernière ligne peut ne pas en avoir si le fichier ne finit pas par un retour ligne.',
      refutations: {
        A: 'Python ne retire jamais "\\n" automatiquement : c’est à vous d’appeler rstrip("\\n") si besoin.',
        C: 'La lecture d’un fichier ne rajoute jamais de caractères absents du fichier.',
        D: 'Toutes les lignes suivies d’un retour ligne dans le fichier conservent leur "\\n", pas seulement la première.'
      }
    },
    {
      id: 'q6',
      stem: 'Pourquoi préférer <code>ligne.rstrip("\\n")</code> à <code>ligne.strip()</code> quand les espaces de début de ligne ont un sens ?',
      options: [
        'Parce que strip() ne fonctionne que sur les nombres entiers',
        'Parce que rstrip("\\n") retire aussi toutes les virgules de la ligne',
        'Parce que strip() modifie le fichier directement sur le disque',
        'Parce que rstrip("\\n") retire la fin de ligne sans toucher aux blancs significatifs'
      ],
      answer: 3,
      why: 'rstrip("\\n") supprime uniquement le retour ligne à droite et laisse intacts les espaces de début ou de fin utiles.',
      refutations: {
        A: 'strip() est une méthode des chaînes de caractères (str), jamais des entiers.',
        B: 'rstrip("\\n") ne retire que le caractère indiqué en argument ("\\n"), jamais les virgules.',
        C: 'Une méthode de str renvoie une nouvelle chaîne en mémoire et ne modifie jamais le fichier.'
      }
    },
    {
      id: 'q7',
      stem: 'Dans un fichier CSV dont la première ligne est <code>nom,prix</code>, que se passe-t-il si on oublie de sauter l’en-tête avant <code>int(champs[1])</code> ?',
      options: [
        'Python convertit "prix" en 0 automatiquement et continue',
        'Python ignore silencieusement toute ligne non numérique',
        'Python lève ValueError car "prix" n’est pas un entier',
        'Python supprime la ligne d’en-tête du fichier CSV'
      ],
      answer: 2,
      why: 'Sur la première ligne, champs[1] vaut "prix" : int("prix") échoue immédiatement avec une erreur ValueError.',
      refutations: {
        A: 'int() ne transforme jamais un mot en 0 ; il signale l’erreur explicitement.',
        B: 'Python n’ignore pas les lignes invalides tout seul : c’est au programmeur de sauter l’en-tête avec readline().',
        D: 'Une lecture en mode "r" ne modifie jamais le contenu du fichier.'
      }
    },
    {
      id: 'q8',
      stem: 'Quelle paire de fonctions du module <code>json</code> lit et écrit directement dans un <strong>fichier ouvert</strong> ?',
      options: [
        '<code>json.dump</code> et <code>json.load</code>',
        '<code>json.dumps</code> et <code>json.loads</code>',
        '<code>json.write</code> et <code>json.read</code>',
        '<code>json.save</code> et <code>json.open</code>'
      ],
      answer: 0,
      why: 'Sans le suffixe s, json.dump(obj, f) écrit dans le fichier f et json.load(f) relit un objet Python depuis le fichier f.',
      refutations: {
        B: 'Le suffixe s désigne string : dumps/loads travaillent sur des chaînes en mémoire, pas sur un fichier ouvert.',
        C: 'Les fonctions json.write et json.read n’existent pas dans la bibliothèque standard Python.',
        D: 'Les fonctions json.save et json.open n’existent pas dans le module json.'
      }
    },
    {
      id: 'q9',
      stem: 'Après <code>json.dump({"Awa": 18}, f)</code> puis relecture par <code>d = json.load(f)</code>, quel est le type de <code>d["Awa"]</code> ?',
      options: [
        'str ("18") qu’il faut reconvertir avec int()',
        'int (18) directement utilisable dans un calcul',
        'list contenant un seul élément [18]',
        'tuple de deux éléments ("Awa", 18)'
      ],
      answer: 1,
      why: 'JSON conserve les types numériques : json.load() reconstruit le dictionnaire avec la valeur 18 directement de type int.',
      refutations: {
        A: 'Contrairement au CSV texte, JSON distingue les nombres (18) des chaînes ("18").',
        C: 'La valeur stockée sous la clé "Awa" était un entier, pas une liste.',
        D: 'd["Awa"] renvoie uniquement la valeur associée à la clé "Awa", pas le couple clé-valeur.'
      }
    },
    {
      id: 'q10',
      stem: 'Que renvoie <code>json.dumps({"a": 1})</code> ?',
      options: [
        'Un dictionnaire Python identique à l’argument',
        'None, après avoir écrit dans un fichier par défaut',
        'Une chaîne de caractères str au format JSON',
        'Une liste de tuples contenant les paires clé-valeur'
      ],
      answer: 2,
      why: 'Le « s » de dumps signifie string : json.dumps() sérialise l’objet Python en une chaîne str JSON (\'{"a": 1}\').',
      refutations: {
        A: 'json.dumps() transforme le dictionnaire en texte str, pas en un second dictionnaire.',
        B: 'C’est json.dump(obj, f) qui écrit dans un fichier et renvoie None ; dumps() renvoie un str.',
        D: 'dumps() renvoie une chaîne de caractères JSON, jamais une liste de tuples.'
      }
    }
  ],

  exercises,

  flashcards: [
    { q: 'Faut-il appeler strip() avant int() sur une ligne lue dans un fichier ?', a: 'Ce n’est <strong>pas nécessaire</strong> : <code>int(" 15\\n")</code> ignore nativement les espaces et le saut de ligne final et renvoie <code>15</code>. Utilisez <code>rstrip("\\n")</code> pour préserver les espaces utiles.' },
    { q: 'Différence entre les modes "r", "w" et "a" de open() ?', a: '<code>"r"</code> lit un fichier existant ; <code>"w"</code> crée ou <strong>écrase</strong> tout le contenu ; <code>"a"</code> ajoute à la fin sans rien effacer.' },
    { q: 'Pourquoi toujours écrire with open(...) as f: ?', a: 'Le bloc <code>with</code> ferme automatiquement le fichier dès la sortie du bloc, même si une erreur survient.' },
    { q: 'Différence entre json.dump/load et json.dumps/loads ?', a: '<code>dump</code>/<code>load</code> travaillent avec un <strong>fichier ouvert</strong> ; <code>dumps</code>/<code>loads</code> (<em>s = string</em>) travaillent avec une <strong>chaîne <code>str</code></strong>.' }
  ],

  mastery: [
    'J’ouvre mes fichiers en UTF-8 avec with open(...) et le bon mode ("r", "w" ou "a").',
    'Je distingue rstrip("\\n") de strip() et je sais que int() accepte espaces et \\n.',
    'Je sais sauter un en-tête CSV avec readline() et découper chaque ligne avec split(",").',
    'J’utilise json.dump / json.load (fichier) et json.dumps / json.loads (chaîne) pour persister des structures.'
  ]
};

module.exports = chapter;
