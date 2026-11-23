'use strict';

/**
 * Chapitre 1 de « Python B1 » au gabarit V2 (Vague 2).
 * Notions : Python, variables, types (int, float, str, bool, None), print, input,
 * conversions, type, opérateurs (+, -, *, /, //, %, **), f-strings.
 * Préserve F88 (virgule vs point décimal : prix_ht * 1,18 → tuple),
 * F89 (-3 // 2 = -2, 7.0 // 2 = 3.0, pas de « // tronque »)
 * et les 10 bonnes réponses vérifiées par tests/python-qcm-chapitre1-lot3.test.js.
 */

const exercises = require('./chapitre1-exercices');

const chapter = {
  template: 2,
  n: 1,
  free: true,
  title: 'Environnement, variables, types et opérateurs',
  short: 'Variables & types',
  toc: 'Exécution Python, variables, types de base (int, float, str, bool, None), input/print, conversions, division plancher // et modulo %, f-strings.',
  time: '≈ 2 h de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Vous arrivez en premier TP de programmation : on vous demande d’écrire un petit script qui lit des notes ou des durées au clavier, effectue un calcul fiable et affiche un résultat lisible. ' +
      'Avant les conditions, les boucles ou les fonctions, tout programme Python repose sur quatre briques : <strong>stocker</strong> une valeur dans une variable, <strong>connaître son type</strong>, <strong>calculer</strong> avec le bon opérateur et <strong>afficher</strong> proprement.</p>',
    prereqs: []
  },

  objectives: [
    { text: '<strong>créer</strong> des variables et <strong>identifier</strong> leur type Python (<code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>NoneType</code>) avec <code>type()</code> ;', covers: ['q1', 'q4', 'q5', 'q9', 'py-c1-e4'] },
    { text: '<strong>lire</strong> une saisie clavier avec <code>input()</code>, la <strong>convertir</strong> explicitement (<code>int</code>, <code>float</code>, <code>str</code>) et afficher un résultat avec <code>print()</code> ;', covers: ['q2', 'q3', 'py-c1-e6', 'py-c1-e7'] },
    { text: '<strong>calculer</strong> avec <code>/</code>, <code>//</code> (division plancher) et <code>%</code> (reste), y compris sur les nombres négatifs et les flottants ;', covers: ['q1', 'q7', 'q8', 'py-c1-e5', 'py-c1-e8', 'py-c1-e1', 'py-c1-e3'] },
    { text: '<strong>formater</strong> une sortie avec un f-string (<code>f"{val:.2f}"</code>) sans modifier la valeur en mémoire.', covers: ['q6', 'q10', 'py-c1-e7', 'py-c1-e2'] }
  ],

  blocks: [
    {
      title: 'Variables, affectation et types de base',
      notions: ['concept.python', 'concept.variables', 'concept.types', 'py.type'],
      explanation:
        '<p>Python est un langage <strong>interprété</strong> : l’interpréteur lit votre programme de haut en bas et exécute chaque instruction l’une après l’autre. ' +
        'Imaginez une boîte étiquetée dans laquelle on range une valeur ; plus précisément, une <strong>variable</strong> en Python est un nom (une étiquette) qui pointe vers une valeur stockée en mémoire grâce au signe <code>=</code> (qui signifie « reçoit », et non une égalité mathématique). ' +
        'Le typage est <strong>dynamique</strong> : on ne déclare pas le type d’une variable avant de lui affecter une valeur ; Python le déduit de la valeur et la fonction <code>type(x)</code> permet de le consulter.</p>' +
        '<table><thead><tr><th>Type Python</th><th>Rôle</th><th>Exemples</th><th>Résultat de <code>type()</code></th></tr></thead><tbody>' +
        '<tr><td><code>int</code></td><td>Entier exact (positif, nul ou négatif)</td><td><code>0</code>, <code>42</code>, <code>-7</code></td><td><code>&lt;class \'int\'&gt;</code></td></tr>' +
        '<tr><td><code>float</code></td><td>Nombre à virgule flottante (avec un <strong>point</strong>)</td><td><code>3.14</code>, <code>-0.5</code>, <code>2.0</code></td><td><code>&lt;class \'float\'&gt;</code></td></tr>' +
        '<tr><td><code>str</code></td><td>Chaîne de caractères (entre guillemets simples ou doubles)</td><td><code>"Awa"</code>, <code>\'42\'</code></td><td><code>&lt;class \'str\'&gt;</code></td></tr>' +
        '<tr><td><code>bool</code></td><td>Booléen : exactement <code>True</code> ou <code>False</code> (majuscule obligatoire)</td><td><code>True</code>, <code>False</code></td><td><code>&lt;class \'bool\'&gt;</code></td></tr>' +
        '<tr><td><code>NoneType</code></td><td>Absence volontaire de valeur</td><td><code>None</code></td><td><code>&lt;class \'NoneType\'&gt;</code></td></tr>' +
        '</tbody></table>' +
        '<p>Attention à la <strong>casse</strong> : <code>True</code> et <code>False</code> prennent une majuscule. Écrire <code>ok = false</code> dans un programme neuf cherche une variable nommée <code>false</code> qui n’existe pas et provoque une erreur <code>NameError</code>. Le caractère <code>#</code> introduit un <strong>commentaire</strong> ignoré par Python jusqu’à la fin de la ligne.</p>' +
        '<div class="item"><div class="item__head"><span class="item__num">Attention</span><span class="badge">Virgule vs point décimal</span></div>' +
        '<p>En Python, le séparateur décimal est toujours le <strong>point</strong> (<code>1.18</code>). Si vous écrivez <code>prix_ht = 12.5</code> puis <code>prix_ht * 1,18</code> avec une virgule, ' +
        'Python ne multiplie pas par 1,18 : cette expression produit un tuple (un regroupement ordonné de valeurs, étudié au Ch.4) de deux valeurs <code>(12.5, 18)</code> (car <code>prix_ht * 1</code> vaut <code>12.5</code> et la virgule le sépare de <code>18</code>). ' +
        'Avec un point, <code>prix_ht * 1.18</code> donne bien <code>14.75</code>.</p></div>',
      analogy:
        'des étiquettes collées sur des bocaux en cuisine : le nom de la variable est l’étiquette, la valeur est le contenu du bocal. Réaffecter <code>x = x * 2</code> lit d’abord l’ancien contenu, calcule le nouveau, puis recolle l’étiquette sur le nouveau résultat.',
      worked: {
        title: 'suivre l’évolution de x et vérifier les types',
        steps: [
          { label: 'Ligne 1 : x = 3', before: 'x n’existe pas', after: 'x référence l’entier 3 ; type(x) vaut <class \'int\'>.' },
          { label: 'Ligne 2 : x = x * 2', before: 'x vaut 3', after: 'On évalue d’abord le côté droit (3 * 2 = 6), puis x reçoit 6.' },
          { label: 'Ligne 3 : texte = "42"', before: 'texte n’existe pas', after: 'Les guillemets créent une chaîne : type(texte) vaut <class \'str\'>, pas int.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire une virgule française dans un nombre décimal (<code>taux = 1,18</code>) ou oublier la majuscule d’un booléen (<code>ok = false</code>).',
        correction: 'Utilisez toujours le point décimal (<code>1.18</code>) et la majuscule initiale pour <code>True</code>, <code>False</code> et <code>None</code>.',
        source: 'constat d’audit F88 et erreurs fréquentes de débutants Python'
      },
      mnemonic: '« En Python, le point fait le décimal, les guillemets font le texte, la majuscule fait <code>True</code> / <code>False</code> / <code>None</code>. »',
      practice: ['py-c1-e4']
    },
    {
      title: 'Lire au clavier, convertir et afficher',
      notions: ['py.print', 'py.input', 'py.int'],
      explanation:
        '<p>La fonction <code>print(...)</code> affiche une ou plusieurs valeurs sur la sortie standard (séparées par un espace par défaut). ' +
        'La fonction <code>input()</code> lit une ligne sur l’entrée standard et renvoie <strong>toujours une chaîne de caractères (<code>str</code>)</strong>, même si l’utilisateur tape <code>123</code>.</p>' +
        '<p>Conséquence immédiate : <code>"2" + "3"</code> colle deux textes et produit <code>"23"</code> (concaténation), tandis que <code>15 + "/20"</code> provoque une erreur <code>TypeError</code> car Python refuse d’additionner un entier et une chaîne. ' +
        'Pour calculer avec une donnée saisie, il faut la <strong>convertir explicitement</strong> :</p>' +
        '<pre><code>texte = input()          # ex. "19" (type str)\nage = int(texte)         # 19 (type int)\nprix = float("12.5")     # 12.5 (type float)\netiquette = str(15)      # "15" (type str)\ndrap = bool(1)           # True (0 et "" donnent False)</code></pre>',
      analogy:
        'un formulaire papier : même quand quelqu’un écrit « 19 » au stylo dans une case, c’est de l’encre sur du papier (du texte) tant que la comptable ne le saisit pas comme un nombre dans sa calculatrice (<code>int()</code> ou <code>float()</code>).',
      worked: {
        title: 'additionner deux entiers lus sur deux lignes (entrée : 7 puis 5)',
        steps: [
          { label: 'Lecture brute de a puis b', before: 'Entrée : "7" puis "5"', after: 'a = "7" (str), b = "5" (str) ; a + b donnerait "75" !' },
          { label: 'Conversion int(a) et int(b)', before: 'Deux str', after: 'a = 7 (int), b = 5 (int).' },
          { label: 'print(a + b)', before: '7 + 5 = 12', after: 'Affiche 12 (entier).' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>a = input()</code> puis <code>print(a + 1)</code> (<code>TypeError</code>) ou <code>print(a + b)</code> qui affiche <code>"75"</code> au lieu de <code>12</code>.',
        correction: 'Enveloppez la lecture dès l’affectation : <code>a = int(input())</code> pour un entier, <code>x = float(input())</code> pour un nombre décimal.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« <code>input()</code> = toujours <code>str</code> : on convertit tout de suite (<code>int(input())</code> ou <code>float(input())</code>) avant de calculer. »',
      practice: ['py-c1-e6']
    },
    {
      title: 'Opérateurs arithmétiques : /, // (plancher) et %',
      notions: ['concept.operateurs'],
      explanation:
        '<p>Python distingue trois opérateurs de division et un opérateur de puissance :</p>' +
        '<table><thead><tr><th>Opérateur</th><th>Sens</th><th>Exemples</th><th>Type du résultat</th></tr></thead><tbody>' +
        '<tr><td><code>+</code>, <code>-</code>, <code>*</code>, <code>**</code></td><td>Addition, soustraction, multiplication, puissance</td><td><code>2 ** 3 → 8</code></td><td><code>int</code> si entiers, <code>float</code> si un flottant</td></tr>' +
        '<tr><td><code>/</code></td><td>Division décimale</td><td><code>10 / 2 → 5.0</code>, <code>7 / 2 → 3.5</code></td><td><strong>Toujours <code>float</code></strong></td></tr>' +
        '<tr><td><code>//</code></td><td>Division plancher (arrondie vers moins l’infini)</td><td><code>7 // 2 → 3</code>, <code>-3 // 2 → -2</code>, <code>7.0 // 2 → 3.0</code></td><td><code>int</code> si deux <code>int</code>, <strong><code>float</code> si au moins un <code>float</code></strong></td></tr>' +
        '<tr><td><code>%</code></td><td>Reste (modulo) lié à <code>//</code></td><td><code>17 % 5 → 2</code>, <code>100 % 12 → 4</code></td><td><code>int</code> si deux <code>int</code>, <code>float</code> sinon</td></tr>' +
        '</tbody></table>' +
        '<p><strong>Nuance essentielle sur <code>//</code> :</strong> <code>//</code> effectue une <strong>division plancher</strong> (le plus grand entier inférieur ou égal au quotient exact), et non une simple suppression de décimales. ' +
        'Pour les positifs, <code>7 // 2</code> vaut <code>3</code> (type <code>int</code>). Pour les négatifs, <code>-3 / 2</code> vaut <code>-1.5</code>, donc <code>-3 // 2</code> vaut <strong><code>-2</code></strong> (vers moins l’infini). ' +
        'Enfin, dès qu’un opérande est flottant, le type reste flottant : <code>7.0 // 2</code> vaut <strong><code>3.0</code></strong> (<code>float</code>).</p>' +
        '<p>La priorité usuelle s’applique : <code>**</code> d’abord, puis <code>*</code>, <code>/</code>, <code>//</code>, <code>%</code>, puis <code>+</code> et <code>-</code>. Utilisez des parenthèses dès qu’une somme est divisée : <code>(a + b + c) / 3</code>.</p>',
      analogy:
        'pour des quantités positives, ranger des pommes en cartons de 12 : <code>100 // 12</code> donne le nombre de cartons pleins (<code>8</code>) et <code>100 % 12</code> donne les pommes qui restent sur la table (<code>4</code>). On retrouve toujours <code>8 * 12 + 4 = 100</code>.',
      worked: {
        title: 'décomposer 3723 secondes en heures, minutes et secondes',
        steps: [
          { label: 'Heures complètes', before: 'total = 3723', after: 'heures = 3723 // 3600 → 1 heure.' },
          { label: 'Secondes restantes après les heures', before: 'total % 3600', after: '3723 % 3600 → 123 secondes restantes.' },
          { label: 'Minutes et secondes finales', before: 'reste = 123', after: 'minutes = 123 // 60 → 2 ; secondes = 123 % 60 → 3. Résultat : 1 h 2 min 3 s.' }
        ]
      },
      pitfall: {
        symptom: 'Oublier les parenthèses dans une moyenne (<code>a + b + c / 3</code> ne divise que <code>c</code>) ou croire que <code>-3 // 2</code> vaut <code>-1</code>.',
        correction: 'Encadrez la somme par des parenthèses <code>(a + b + c) / 3</code> et souvenez-vous que <code>//</code> descend toujours vers l’entier inférieur (plancher).',
        source: 'constat d’audit F89'
      },
      mnemonic: '« <code>/</code> = toujours float ; <code>//</code> = plancher (descend) ; <code>%</code> = le reste après les paquets pleins. »',
      practice: ['py-c1-e5', 'py-c1-e8', 'py-c1-e1', 'py-c1-e3']
    },
    {
      title: 'Mettre en forme avec les f-strings',
      notions: ['concept.fstrings'],
      explanation:
        '<p>Un <strong>f-string</strong> (chaîne formatée) est une chaîne précédée de la lettre <code>f</code> : tout ce qui est entre accolades <code>{...}</code> est évalué et converti automatiquement en texte.</p>' +
        '<pre><code>n = 15\nprint(f"{n}/20")               # 15/20\n\npi = 3.14159\nprint(f"{pi:.2f}")             # 3.14\nprint(f"Moyenne : {12:.2f}")   # Moyenne : 12.00</code></pre>' +
        '<p>Le spécificateur <code>:.2f</code> demande un affichage décimal fixe à <strong>2 chiffres après le point</strong> (arrondi à l’affichage, avec zéros de remplissage si besoin : <code>12</code> s’affiche <code>12.00</code>). ' +
        'La variable d’origine en mémoire n’est jamais modifiée par le f-string.</p>',
      analogy:
        'un gabarit d’étiquette imprimée : les trous entre accolades reçoivent les valeurs du jour, et <code>:.2f</code> joue le rôle d’un compteur de caisse qui affiche toujours deux chiffres pour les centimes.',
      worked: {
        title: 'afficher la moyenne de 8, 11 et 15 avec deux décimales',
        steps: [
          { label: 'Somme et division', before: 'notes = 8, 11, 15', after: 'moyenne = (8 + 11 + 15) / 3 → 11.333333333333334.' },
          { label: 'Formatage f-string', before: 'moyenne = 11.3333...', after: 'f"{moyenne:.2f}" produit la chaîne "11.33".' },
          { label: 'Affichage', before: 'print(f"{moyenne:.2f}")', after: 'Affiche exactement 11.33 (et la variable moyenne garde sa précision complète).' }
        ]
      },
      pitfall: {
        symptom: 'Oublier le préfixe <code>f</code> devant les guillemets : <code>print("{n}/20")</code> affiche littéralement <code>{n}/20</code> au lieu de <code>15/20</code>.',
        correction: 'Vérifiez la présence du <code>f</code> collé juste avant le premier guillemet : <code>f"{n}/20"</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« <code>f</code> devant, accolades dedans, <code>:.2f</code> pour les centimes. »',
      practice: ['py-c1-e7', 'py-c1-e2']
    }
  ],

  memo: [
    { notion: 'Variables & types', line: 'Typage dynamique (= affecte) ; int, float (point !), str, bool (True/False), None.', example: 'x = 3 ; type(x) → int' },
    { notion: 'Entrée / sortie', line: 'input() renvoie toujours un str ; convertir avec int() ou float() avant de calculer.', example: 'n = int(input())' },
    { notion: 'Divisions', line: '/ → toujours float ; // → quotient plancher (-3 // 2 = -2, 7.0 // 2 = 3.0) ; % → reste.', example: '100 // 12 = 8 ; 100 % 12 = 4' },
    { notion: 'f-strings', line: 'f"..." évalue les expressions entre accolades ; :.2f affiche 2 décimales fixes.', example: 'f"{3.14159:.2f}" → "3.14"' },
    { notion: 'Pièges', line: 'virgule 1,18 crée un tuple · "2"+"3"="23" · false sans majuscule → NameError · oublier f devant "..."', example: '' }
  ],

  qcm: [
    {
      id: 'q1',
      stem: 'Que vaut <code>type(7 // 2)</code> ?',
      options: [
        '&lt;class \'float\'&gt;',
        '&lt;class \'int\'&gt;',
        '&lt;class \'str\'&gt;',
        '&lt;class \'bool\'&gt;'
      ],
      answer: 1,
      why: 'Entre deux entiers, la division plancher // renvoie un entier (3), donc type(7 // 2) vaut <class \'int\'>.',
      refutations: {
        A: 'float serait obtenu avec 7 / 2 ou 7.0 // 2, pas avec deux opérandes int et //.',
        C: 'str désigne une chaîne de caractères entourée de guillemets, jamais un calcul numérique.',
        D: 'bool ne représente que True ou False, jamais un quotient numérique.'
      }
    },
    {
      id: 'q2',
      stem: 'Résultat de <code>print("2" + "3")</code> ?',
      options: [
        '5',
        '2 + 3',
        '23',
        'TypeError'
      ],
      answer: 2,
      why: 'Entre deux chaînes (str), l’opérateur + concatène les caractères bout à bout : "2" + "3" donne "23".',
      refutations: {
        A: '5 serait le résultat de 2 + 3 sans guillemets (addition de deux entiers).',
        B: 'Python évalue l’opérateur + entre les deux chaînes ; il n’affiche pas le symbole +.',
        D: 'TypeError survient quand on mélange deux types incompatibles comme 2 + "3", pas deux str.'
      }
    },
    {
      id: 'q3',
      stem: 'Que renvoie <code>input()</code> ?',
      options: [
        'Toujours une chaîne de caractères',
        'Un entier si l’utilisateur tape des chiffres',
        'Un flottant dès que la saisie contient un point',
        'Un booléen indiquant si la saisie a réussi'
      ],
      answer: 0,
      why: 'Quelle que soit la saisie clavier, input() retourne systématiquement une chaîne de caractères (str).',
      refutations: {
        B: 'Même si l’utilisateur tape 123, input() renvoie "123" (str) ; il faut appeler int() explicitement.',
        C: 'Python ne convertit jamais automatiquement une saisie en float ; il faut appeler float().',
        D: 'input() renvoie le texte saisi par l’utilisateur, jamais un booléen de statut.'
      }
    },
    {
      id: 'q4',
      stem: 'Dans un nouveau programme où aucun nom n’a été défini, quelle ligne lève une erreur ?',
      options: [
        '<code>x = 42</code>',
        '<code>nom = "Awa"</code>',
        '<code>ok = True</code>',
        '<code>ok = false</code>'
      ],
      answer: 3,
      why: 'Les booléens prennent une majuscule (True/False) ; false en minuscules est interprété comme un nom de variable non défini (NameError).',
      refutations: {
        A: 'Affecter l’entier 42 au nom x est une affectation parfaitement valide en Python.',
        B: 'Affecter une chaîne entre guillemets au nom nom est parfaitement valide en Python.',
        C: 'True avec une majuscule est le mot-clé booléen officiel de Python.'
      }
    },
    {
      id: 'q5',
      stem: 'Après <code>x = 3; x = x * 2</code>, que vaut <code>x</code> ?',
      options: [
        '3',
        '5',
        '6',
        '9'
      ],
      answer: 2,
      why: 'Python évalue d’abord le côté droit x * 2 (3 * 2 = 6), puis réaffecte ce résultat à la variable x.',
      refutations: {
        A: '3 est l’ancienne valeur avant la réaffectation ; x a été mis à jour.',
        B: '5 correspondrait à x + 2, alors que l’opérateur * est une multiplication.',
        D: '9 correspondrait à x * x ou x ** 2, pas à x * 2.'
      }
    },
    {
      id: 'q6',
      stem: 'Qu’affiche <code>print(f"{3.14159:.2f}")</code> ?',
      options: [
        '3.14159',
        '3.14',
        '3.15',
        '3,14'
      ],
      answer: 1,
      why: 'Le spécificateur :.2f affiche le flottant arrondi à exactement deux chiffres après le point : 3.14.',
      refutations: {
        A: '3.14159 serait affiché sans le spécificateur de format :.2f.',
        C: 'Le troisième chiffre après le point est 1 (< 5), donc l’arrondi à deux décimales reste 3.14.',
        D: 'En Python, :.2f affiche toujours un point décimal et jamais une virgule française.'
      }
    },
    {
      id: 'q7',
      stem: 'Quel opérateur donne le reste d’une division ?',
      options: [
        '%',
        '//',
        '-',
        '**'
      ],
      answer: 0,
      why: 'L’opérateur modulo % renvoie le reste de la division entière (par exemple 17 % 5 vaut 2).',
      refutations: {
        B: '// calcule le quotient entier (division plancher), pas le reste.',
        C: '- effectue une soustraction entre deux nombres, pas un reste de division.',
        D: '** calcule une puissance (exponentiation), pas un reste de division.'
      }
    },
    {
      id: 'q8',
      stem: 'Pour un total de 100 pièces réparties en boîtes de 12, combien de boîtes pleines et combien de pièces restantes ?',
      options: [
        '9 boîtes, 8 restantes',
        '8 boîtes, 4 restantes',
        '8 boîtes, 3 restantes',
        '7 boîtes, 16 restantes'
      ],
      answer: 1,
      why: '100 // 12 = 8 boîtes pleines (8 × 12 = 96) et 100 % 12 = 4 pièces restantes.',
      refutations: {
        A: '9 boîtes exigeraient 9 × 12 = 108 pièces, ce qui dépasse le stock de 100.',
        C: '8 × 12 + 3 = 99 pièces : il manquerait une pièce sur les 100.',
        D: 'Avec 16 pièces restantes, on peut encore remplir une boîte complète de 12.'
      }
    },
    {
      id: 'q9',
      stem: 'Quelle affirmation est FAUSSE ?',
      options: [
        'Une variable peut changer de type au cours du programme',
        'type(None) renvoie la classe NoneType en Python',
        'Le type doit être déclaré avant d\'affecter',
        '15 + "/20" provoque une erreur TypeError en Python'
      ],
      answer: 2,
      why: 'Python est à typage dynamique : on n’écrit jamais de déclaration de type avant d’affecter une variable.',
      refutations: {
        A: 'Cette affirmation est vraie : une même variable peut recevoir 3 puis "trois".',
        B: 'Cette affirmation est vraie : None est l’unique valeur du type NoneType.',
        D: 'Cette affirmation est vraie : Python interdit d’additionner directement un int et un str.'
      }
    },
    {
      id: 'q10',
      stem: 'Objectif « afficher la note 15 sur 20 au format "15/20" ». Quelle ligne est correcte si <code>n = 15</code> ?',
      options: [
        '<code>print(n + "/20")</code>',
        '<code>print("{n}/20")</code>',
        '<code>print(n, "/20")</code>',
        '<code>print(f"{n}/20")</code>'
      ],
      answer: 3,
      why: 'Le f-string f"{n}/20" insère la valeur de n collée à /20 sans espace parasite ni erreur de type.',
      refutations: {
        A: 'n est un entier et "/20" est un str : l’opérateur + lève une erreur TypeError.',
        B: 'Sans le préfixe f devant la chaîne, Python affiche littéralement les caractères {n}/20.',
        C: 'print(n, "/20") insère un espace par défaut entre les arguments et affiche "15 /20".'
      }
    }
  ],

  exercises,

  flashcards: [
    { q: 'Différence // et % (et types de //) ?', a: '<code>//</code> donne le quotient plancher (vers moins l’infini : <code>-3 // 2</code> vaut <code>-2</code>) et <code>%</code> donne le reste. Attention au type : <code>7 // 2</code> renvoie un <code>int</code> (<code>3</code>), mais <code>7.0 // 2</code> renvoie un <code>float</code> (<code>3.0</code>).' },
    { q: 'Que renvoie toujours input() ?', a: 'Toujours une chaîne de caractères (<code>str</code>), même si l’utilisateur tape des chiffres : il faut convertir avec <code>int(input())</code> ou <code>float(input())</code>.' },
    { q: 'Pourquoi 12.5 * 1,18 ne multiplie pas par 1,18 ?', a: 'En Python, le séparateur décimal est le point (<code>1.18</code>) ; la virgule sépare des éléments et fabrique un tuple <code>(12.5, 18)</code>.' },
    { q: 'Comment afficher un float à deux décimales fixes ?', a: 'Avec un f-string : <code>print(f"{moyenne:.2f}")</code>. La variable en mémoire garde toute sa précision.' }
  ],

  mastery: [
    'Je sais reconnaître le type d’une valeur (int, float, str, bool, NoneType) et expliquer le piège de la virgule décimale.',
    'Je convertis systématiquement les saisies numériques issues de input() avec int() ou float().',
    'Je maîtrise /, // (division plancher, y compris négatifs et flottants) et %.',
    'J’utilise les f-strings (:.2f) pour formater mes affichages sans erreur de type.'
  ]
};

module.exports = chapter;
