'use strict';

/**
 * Chapitre 3 de « Python B1 » au gabarit V2 (Vague 2).
 * Notions : def, return vs print, docstrings, paramètres positionnels/nommés/par défaut,
 * piège valeur par défaut mutable (F90), portée locale/globale et UnboundLocalError,
 * builtins (len, abs, round, min, max) et module math.
 * Préserve F90 (box « Valeur par défaut mutable » avec None explicite + QCM def f(items=[])).
 */

const exercises = require('./chapitre3-exercices');

const chapter = {
  template: 2,
  n: 3,
  title: 'Fonctions : modularité, portée et modules standard',
  short: 'Fonctions & portée',
  toc: 'Définir et appeler (def, return vs print, docstrings), paramètres par défaut et piège mutable, portée locale/globale et UnboundLocalError, builtins et module math.',
  time: '≈ 2 h 30 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Dès qu’un programme répète le même calcul à trois endroits (une TVA, un test de primalité, une distance), recopier le code multiplie les risques d’erreur : si la règle change, un oubli crée un bug silencieux. ' +
      'Une <strong>fonction</strong> regroupe un calcul sous un nom unique : on l’écrit une fois, on la teste, puis on l’appelle partout.</p>',
    prereqs: [
      { ref: 'Ch.1 §1', notion: 'concept.variables', text: 'Affecter des variables et connaître la valeur <code>None</code>.' },
      { ref: 'Ch.2 §2', notion: 'py.if', text: 'Écrire des conditions <code>if / elif / else</code>.' },
      { ref: 'Ch.2 §3', notion: 'py.for', text: 'Écrire des boucles <code>for</code> avec <code>range()</code>.' }
    ]
  },

  objectives: [
    { text: '<strong>définir</strong> une fonction avec <code>def</code>, une docstring et <code>return</code>, en distinguant <code>return</code> de <code>print()</code> ;', covers: ['q1', 'q2', 'q3', 'py-c3-e4', 'py-c3-e6', 'py-c3-e9', 'py-c3-e2', 'py-c3-e3'] },
    { text: '<strong>utiliser</strong> paramètres positionnels, nommés et valeurs par défaut, et éviter le piège des valeurs par défaut mutables grâce à <code>None</code> ;', covers: ['q4', 'q5', 'py-c3-e4', 'py-c3-e7'] },
    { text: '<strong>expliquer</strong> la portée locale/globale d’une variable et diagnostiquer une erreur <code>UnboundLocalError</code> ;', covers: ['q6', 'q7', 'q8', 'py-c3-e4', 'py-c3-e5'] },
    { text: '<strong>appeler</strong> les fonctions intégrées (<code>len</code>, <code>abs</code>, <code>round</code>, <code>min</code>, <code>max</code>) et le module standard <code>math</code>.', covers: ['q9', 'q10', 'py-c3-e5', 'py-c3-e8'] }
  ],

  blocks: [
    {
      title: 'Définir, documenter et renvoyer : def et return vs print',
      notions: ['py.def'],
      explanation:
        '<p>Une fonction se déclare avec <code>def nom(parametres):</code>, une éventuelle <strong>docstring</strong> entre triples guillemets décrivant son rôle, puis un bloc indenté. ' +
        'L’instruction <code>return valeur</code> <strong>interrompt immédiatement la fonction</strong> et renvoie le résultat à l’appelant.</p>' +
        '<pre><code>def aire_rectangle(longueur, largeur):\n    """Renvoie l\'aire d\'un rectangle."""\n    return longueur * largeur\n\nsurface = aire_rectangle(4, 3)\nprint(surface)   # 12</code></pre>' +
        '<p><strong>Différence fondamentale entre <code>return</code> et <code>print</code> :</strong> <code>print()</code> affiche sur l’écran mais ne renvoie rien ; une fonction sans <code>return</code> (ou atteignant sa fin sans rencontrer <code>return</code>) renvoie automatiquement <strong><code>None</code></strong>. ' +
        'On ne peut donc pas réutiliser dans un calcul le résultat d’une fonction qui se contente de faire <code>print()</code>.</p>',
      analogy:
        'un cuisinier en cuisine : <code>print()</code> crie le nom du plat à travers le passe-plat sans rien poser sur le plateau (le client reçoit <code>None</code>) ; <code>return</code> pose réellement l’assiette sur le plateau pour qu’on puisse s’en servir.',
      worked: {
        title: 'comparer une fonction avec print et une fonction avec return',
        steps: [
          { label: 'Version avec print', before: 'def f(x): print(x * 2)', after: 'r = f(5) affiche 10 à l’écran, mais r reçoit None.' },
          { label: 'Calcul impossible', before: 'r + 1', after: 'None + 1 lève TypeError car f n’a rien renvoyé.' },
          { label: 'Version avec return', before: 'def g(x): return x * 2', after: 'r = g(5) stocke 10 ; r + 1 vaut bien 11.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>print(resultat)</code> à la place de <code>return resultat</code> et voir apparaître <code>None</code> dans le programme principal.',
        correction: 'Dans une fonction de calcul, terminez par <code>return resultat</code> ; réservez <code>print()</code> au programme principal.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« <code>print</code> montre à l’humain, <code>return</code> donne au programme ; sans <code>return</code>, Python rend <code>None</code>. »',
      practice: ['py-c3-e6', 'py-c3-e9', 'py-c3-e2', 'py-c3-e3']
    },
    {
      title: 'Paramètres positionnels, nommés et valeurs par défaut',
      notions: ['concept.parametres'],
      explanation:
        '<p>On peut passer des arguments <strong>par position</strong> (<code>prix_ttc(100, 0.055)</code>) ou <strong>par nom</strong> (<code>prix_ttc(ht=100, taux=0.055)</code>). ' +
        'Une <strong>valeur par défaut</strong> dans l’en-tête rend un paramètre optionnel ; tous les paramètres avec valeur par défaut doivent être placés <strong>après</strong> les paramètres obligatoires.</p>' +
        '<pre><code>def prix_ttc(ht, taux=0.20):\n    return ht * (1 + taux)\n\nprint(prix_ttc(100))         # 120.0 (taux par défaut)\nprint(prix_ttc(100, 0.055))  # 105.5 (taux explicite)</code></pre>' +
        '<div class="box box--pitfall"><div class="box__title">Valeur par défaut mutable</div>' +
        '<p>En Python, une valeur par défaut est évaluée <strong>une seule fois</strong> lors de la définition <code>def</code>, jamais recréée à chaque appel. ' +
        'Il ne faut donc jamais utiliser un objet modifiable (comme une collection, vue en détail au Ch.4) en valeur par défaut : tous les appels se partageraient le même objet. ' +
        'La règle sûre consiste à utiliser <strong><code>None</code> par défaut</strong> et à tester <strong>explicitement</strong> <code>if cible is None:</code> (et jamais <code>if not cible:</code>, qui écraserait une liste vide volontairement fournie).</p>' +
        '<pre><code>def ajouter(element, cible=None):\n    if cible is None:\n        cible = []\n    cible.append(element)\n    return cible</code></pre></div>',
      analogy:
        'un formulaire de commande pré-rempli : la case « TVA = 20 % » évite de la ressaisir à chaque client, mais si le même bloc-notes était agrafé au formulaire pour tous les clients, chacun lirait les lignes écrites par le précédent ; mettre <code>None</code> équivaut à prendre une feuille neuve uniquement quand le client n’apporte pas la sienne.',
      worked: {
        title: 'suivre prix_ttc(ht, taux=0.20) sur deux appels',
        steps: [
          { label: 'Appel prix_ttc(50)', before: 'taux omis', after: 'Python lie ht = 50 et taux = 0.20 → renvoie 60.0.' },
          { label: 'Appel prix_ttc(50, 0.055)', before: 'taux fourni', after: 'Python lie ht = 50 et taux = 0.055 → renvoie 52.75.' },
          { label: 'Appel nommé', before: 'prix_ttc(taux=0.10, ht=80)', after: 'Les noms lèvent toute ambiguïté d’ordre → renvoie 88.0.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>def f(items=[]):</code> ou remplacer <code>if cible is None:</code> par <code>if not cible:</code> (qui ignore une liste vide passée par l’appelant).',
        correction: 'Utilisez toujours <code>None</code> comme valeur par défaut et testez explicitement <code>is None</code>.',
        source: 'erreurs classiques de programmation Python'
      },
      mnemonic: '« Défaut immuable (nombre, chaîne, <code>None</code>), jamais un conteneur mutable ; test explicite <code>is None</code>. »',
      practice: ['py-c3-e7']
    },
    {
      title: 'Portée locale, portée globale et UnboundLocalError',
      notions: ['concept.portee'],
      explanation:
        '<p>Une variable créée à l’intérieur d’une fonction est <strong>locale</strong> : elle naît à l’appel et disparaît au <code>return</code>. ' +
        'Une variable définie hors de toute fonction est <strong>globale</strong>. Modifier un paramètre ou une variable locale ne change jamais une variable globale de même nom.</p>' +
        '<p><strong>Pourquoi survient <code>UnboundLocalError</code> ?</strong> À la compilation de la fonction, Python repère tous les noms qui reçoivent une affectation (<code>=</code>, <code>+=</code>) dans le corps et les classe comme <strong>locaux</strong> pour toute la fonction. ' +
        'Si vous écrivez <code>compteur = compteur + 1</code> dans une fonction sans passer <code>compteur</code> en paramètre, Python considère <code>compteur</code> comme local, tente de le lire à droite avant de lui avoir donné une valeur, et lève <strong><code>UnboundLocalError</code></strong>.</p>' +
        '<pre><code>compteur = 0\n\ndef mauvais():\n    compteur = compteur + 1   # UnboundLocalError !\n\ndef bon(compteur):\n    return compteur + 1\n\ncompteur = bon(compteur)      # 1 : propre, sans effet de bord</code></pre>',
      analogy:
        'un tableau blanc privé dans chaque salle de TP (la portée locale) face au panneau d’affichage du couloir (la portée globale) : écrire un nom sur votre tableau blanc ne modifie pas le panneau du couloir, et vouloir lire sur votre tableau une valeur que vous n’y avez pas encore écrite provoque <code>UnboundLocalError</code>.',
      worked: {
        title: 'suivre x global = 10 pendant l’appel f(3)',
        steps: [
          { label: 'Avant l’appel', before: 'x global = 10', after: 'Définition : def f(x): x = x + 5 ; return x.' },
          { label: 'Pendant f(3)', before: 'x local = 3', after: 'x local devient 8 ; x global reste intact à 10.' },
          { label: 'Après y = f(3)', before: 'x local détruit', after: 'y vaut 8 et x global vaut toujours 10.' }
        ]
      },
      pitfall: {
        symptom: 'Tenter d’incrémenter une variable globale dans une fonction (<code>total += 1</code>) et obtenir <code>UnboundLocalError: cannot access local variable</code>.',
        correction: 'Passez la valeur en paramètre et renvoyez la nouvelle valeur avec <code>return</code> : <code>total = ajouter(total, 1)</code>.',
        source: 'erreurs fréquentes de portée en TP B1'
      },
      mnemonic: '« Une fonction reçoit par paramètres et rend par <code>return</code> : si elle affecte un nom, ce nom est local. »',
      practice: ['py-c3-e4']
    },
    {
      title: 'Fonctions intégrées et module standard math',
      notions: ['py.len', 'py.math'],
      explanation:
        '<p>Python fournit des fonctions intégrées prêtes à l’emploi (<em>builtins</em>) sans aucun import : <code>len(chaine)</code> (longueur d’une chaîne), <code>abs(x)</code> (valeur absolue), <code>round(x, n)</code> (arrondi numérique), <code>min(a, b, ...)</code> et <code>max(a, b, ...)</code>.</p>' +
        '<p>Pour les fonctions mathématiques avancées, on charge le module standard <code>math</code> avec <code>import math</code> (disponible aussi bien en Python classique que dans le navigateur via Skulpt) :</p>' +
        '<pre><code>import math\n\nprint(math.sqrt(25))     # 5.0 (racine carrée, toujours float)\nprint(math.floor(3.9))   # 3   (entier inférieur)\nprint(math.ceil(3.1))    # 4   (entier supérieur)</code></pre>' +
        '<p>Notez que <code>math.sqrt(n)</code> exige <code>n &gt;= 0</code> (un nombre négatif lève une erreur <code>ValueError</code>, que vous apprendrez à intercepter au Ch.6).</p>',
      analogy:
        'une boîte à outils de base sur l’établi (les <em>builtins</em> comme <code>len</code> et <code>abs</code>, accessibles sans rien ouvrir) complétée par une mallette spécialisée qu’on ouvre au besoin avec <code>import math</code>.',
      worked: {
        title: 'calculer l’hypoténuse d’un triangle de côtés 3 et 4',
        steps: [
          { label: 'Charger math', before: 'import math', after: 'math.sqrt est disponible.' },
          { label: 'Somme des carrés', before: 'a = 3, b = 4', after: 'a * a + b * b = 9 + 16 = 25.' },
          { label: 'Racine carrée', before: 'math.sqrt(25)', after: 'Renvoie 5.0 (float).' }
        ]
      },
      pitfall: {
        symptom: 'Appeler <code>sqrt(9)</code> sans avoir écrit <code>import math</code> ni préfixé <code>math.sqrt(9)</code> (<code>NameError</code>).',
        correction: 'Placez <code>import math</code> en haut du fichier et écrivez <code>math.sqrt(...)</code>.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« Builtins sans import (<code>len</code>, <code>abs</code>, <code>min</code>, <code>max</code>) ; <code>import math</code> pour <code>math.sqrt</code>. »',
      practice: ['py-c3-e5', 'py-c3-e8']
    }
  ],

  memo: [
    { notion: 'def & return', line: 'def f(params): ... return val. Sans return (ou avec print seul), la fonction renvoie None.', example: 'def carre(n): return n * n' },
    { notion: 'Paramètres par défaut', line: 'Placés après les obligatoires. Jamais de valeur par défaut mutable : utiliser None + if x is None.', example: 'def prix_ttc(ht, taux=0.20):' },
    { notion: 'Portée & UnboundLocalError', line: 'Toute variable affectée dans def est locale ; la lire avant affectation lève UnboundLocalError.', example: 'x = inc(x) (paramètre + return)' },
    { notion: 'Builtins', line: 'len("abc")=3 · abs(-4)=4 · round(3.141, 2)=3.14 · min/max sur plusieurs nombres.', example: 'len("Python") → 6' },
    { notion: 'Module math', line: 'import math : math.sqrt(x) (x >= 0, renvoie float), math.floor(x), math.ceil(x).', example: 'math.sqrt(25) → 5.0' }
  ],

  qcm: [
    {
      id: 'q1',
      stem: 'Que vaut <code>res</code> après <code>def afficher_double(x): print(x * 2)</code> suivi de <code>res = afficher_double(4)</code> ?',
      options: [
        '8',
        'None',
        '"8"',
        'NameError'
      ],
      answer: 1,
      why: 'print() affiche 8 à l’écran mais ne renvoie rien ; sans instruction return, une fonction Python renvoie toujours None.',
      refutations: {
        A: '8 est affiché dans la console par print(), mais n’est pas renvoyé à la variable res.',
        C: 'Aucune chaîne "8" n’est renvoyée ; la valeur de retour par défaut est l’objet None.',
        D: 'La fonction et le paramètre x sont bien définis : aucune erreur NameError ne se produit.'
      }
    },
    {
      id: 'q2',
      stem: 'Dans une fonction, que fait Python juste après avoir exécuté une instruction <code>return</code> ?',
      options: [
        'Il termine immédiatement l’exécution de la fonction',
        'Il continue d’exécuter les lignes restantes dans le corps',
        'Il affiche automatiquement la valeur renvoyée à l’écran',
        'Il redémarre la fonction avec la valeur renvoyée en argument'
      ],
      answer: 0,
      why: 'return renvoie la valeur à l’appelant et quitte aussitôt la fonction : les lignes situées après ne sont jamais exécutées.',
      refutations: {
        B: 'Toutes les instructions situées après un return exécuté sont ignorées (code mort).',
        C: 'return transmet la valeur à l’appelant sans rien afficher ; seul print() affiche.',
        D: 'return ne rappelle jamais la fonction ; il rend la main au code qui l’a appelée.'
      }
    },
    {
      id: 'q3',
      stem: 'Dans une fonction qui teste si un entier <code>n</code> est premier, pourquoi traite-t-on d’abord les valeurs <code>n &lt; 2</code> avant la boucle ?',
      options: [
        'Parce que Python interdit d’utiliser range() avec un entier inférieur à 2',
        'Parce que 0, 1 et les entiers négatifs ne sont pas premiers par définition',
        'Parce que l’opérateur modulo % échoue dès que le dividende vaut 1',
        'Parce que toute fonction booléenne doit renvoyer False avant toute boucle'
      ],
      answer: 1,
      why: 'Un nombre premier a exactement deux diviseurs positifs distincts (1 et lui-même) : 1, 0 et les négatifs ne vérifient pas cette définition.',
      refutations: {
        A: 'range(2, 1) fonctionne sans erreur et produit simplement une séquence vide (0 tour).',
        C: '1 % 2 vaut 1 sans aucune erreur ; ce n’est pas un problème d’opérateur.',
        D: 'Rien n’impose ce schéma en général ; ici c’est la définition mathématique qui l’exige.'
      }
    },
    {
      id: 'q4',
      stem: 'Pourquoi <code>def f(items=[]): return items</code> est-il un piège classique en Python ?',
      options: [
        'Parce que Python refuse toute valeur par défaut sur le premier paramètre',
        'Parce que les crochets vides provoquent une SyntaxError dans une signature',
        'Parce que la même valeur par défaut est partagée entre les appels',
        'Parce que return ne peut pas renvoyer un paramètre reçu en entrée'
      ],
      answer: 2,
      why: 'La valeur par défaut est créée une seule fois à la définition de f : toute modification persiste et est partagée entre les appels successifs.',
      refutations: {
        A: 'Un premier paramètre peut très bien avoir une valeur par défaut si les suivants en ont aussi.',
        B: 'La syntaxe est totalement valide pour l’interpréteur Python ; le piège est logique à l’exécution.',
        D: 'Une fonction peut parfaitement renvoyer l’un de ses paramètres directement.'
      }
    },
    {
      id: 'q5',
      stem: 'Quelle signature de fonction Python est syntaxiquement VALIDE ?',
      options: [
        '<code>def calcul(taux=0.20, ht):</code>',
        '<code>def calcul(ht, taux=0.20):</code>',
        '<code>def calcul(a=1, b, c=3):</code>',
        '<code>def calcul(ht=100, remise):</code>'
      ],
      answer: 1,
      why: 'Les paramètres avec valeur par défaut doivent toujours être placés après les paramètres obligatoires.',
      refutations: {
        A: 'Un paramètre sans valeur par défaut (ht) ne peut jamais suivre un paramètre avec défaut (taux=0.20).',
        C: 'b est sans défaut après a=1, ce qui déclenche une SyntaxError dès la définition.',
        D: 'remise est obligatoire mais placé après ht=100 : Python rejette cette signature.'
      }
    },
    {
      id: 'q6',
      stem: 'On exécute <code>x = 10</code> puis <code>def modif(x): x = 99</code> puis <code>modif(x)</code>. Que vaut <code>x</code> global ensuite ?',
      options: [
        '99',
        'None',
        '0',
        '10'
      ],
      answer: 3,
      why: 'Le paramètre x dans modif est une variable locale distincte : lui affecter 99 ne modifie pas la variable globale x qui reste 10.',
      refutations: {
        A: '99 n’existe que dans le paramètre local x pendant l’appel, puis disparaît à la sortie.',
        B: 'La fonction renvoie None, mais cela n’écrase pas la variable globale x.',
        C: 'Rien dans ce code ne met la variable globale x à zéro.'
      }
    },
    {
      id: 'q7',
      stem: 'Quelle situation provoque une erreur <code>UnboundLocalError</code> dans une fonction ?',
      options: [
        'Lire une variable globale sans jamais la réaffecter dans la fonction',
        'Passer un entier en argument à une fonction qui attend un flottant',
        'Lire une variable puis la réaffecter dans la même fonction sans l’avoir initialisée localement',
        'Oublier de mettre une docstring entre triples guillemets sous def'
      ],
      answer: 2,
      why: 'La présence d’une affectation classe le nom comme local ; le lire avant son initialisation locale (ex. n = n + 1) lève UnboundLocalError.',
      refutations: {
        A: 'Lire une variable globale sans jamais l’affecter dans def est autorisé et ne lève pas UnboundLocalError.',
        B: 'Python est à typage dynamique : un int est accepté sans lever UnboundLocalError.',
        D: 'La docstring est une bonne pratique facultative : son absence ne provoque jamais d’erreur.'
      }
    },
    {
      id: 'q8',
      stem: 'Quelle est la façon recommandée pour qu’une fonction fasse évoluer un score du programme principal ?',
      options: [
        'Passer le score en paramètre, renvoyer le nouveau score avec return et le réaffecter',
        'Écrire score += 10 dans la fonction sans paramètre ni mot-clé particulier',
        'Afficher le nouveau score avec print() dans la fonction pour mettre à jour la mémoire',
        'Recopier toute la fonction à chaque endroit où le score doit augmenter'
      ],
      answer: 0,
      why: 'Passer la valeur en paramètre et renvoyer le résultat par return évite les effets de bord cachés et rend la fonction testable.',
      refutations: {
        B: 'score += 10 dans une fonction sans paramètre déclenche directement une UnboundLocalError.',
        C: 'print() écrit sur l’écran mais ne modifie aucune variable en mémoire.',
        D: 'Recopier du code annule tout l’intérêt de la modularité apportée par les fonctions.'
      }
    },
    {
      id: 'q9',
      stem: 'Que renvoie <code>len("Bonjour")</code> ?',
      options: [
        '6',
        '8',
        '5',
        '7'
      ],
      answer: 3,
      why: 'La chaîne "Bonjour" contient exactement 7 caractères (B-o-n-j-o-u-r).',
      refutations: {
        A: '6 serait le dernier indice (car l’indexation commence à 0), pas la longueur.',
        B: 'Les guillemets délimitent la chaîne dans le code ; ils ne comptent pas dans sa longueur.',
        C: 'Il y a 7 lettres dans "Bonjour", pas 5.'
      }
    },
    {
      id: 'q10',
      stem: 'Après <code>import math</code>, que renvoie <code>math.sqrt(16)</code> (valeur et type) ?',
      options: [
        '4 (int)',
        '4.0 (float)',
        '8.0 (float)',
        '16.0 (float)'
      ],
      answer: 1,
      why: 'math.sqrt() calcule la racine carrée et renvoie systématiquement un flottant (float) : math.sqrt(16) vaut 4.0.',
      refutations: {
        A: 'Même pour un carré parfait comme 16, math.sqrt() renvoie toujours un float (4.0), jamais un int.',
        C: '8.0 est la moitié de 16 (16 / 2), pas sa racine carrée.',
        D: '16.0 est le nombre lui-même converti en float, pas sa racine carrée.'
      }
    }
  ],

  exercises,

  flashcards: [
    { q: 'Que renvoie une fonction sans instruction return ?', a: 'Elle renvoie automatiquement <code>None</code> (même si elle contient des <code>print()</code>).' },
    { q: 'Pourquoi ne jamais mettre de valeur par défaut mutable (ex. def f(x=[])) ?', a: 'La valeur par défaut est évaluée une seule fois au moment du <code>def</code> et partagée entre tous les appels ; utilisez <code>None</code> et testez <code>if x is None:</code>.' },
    { q: 'Qu’est-ce qui déclenche UnboundLocalError ?', a: 'Lire une variable puis la réaffecter (<code>n = n + 1</code>) dans une fonction sans l’avoir reçue en paramètre ni initialisée localement.' },
    { q: 'Quelle valeur et quel type renvoie math.sqrt(9) ?', a: '<code>3.0</code> de type <code>float</code> (nécessite <code>import math</code> en tête de script).' }
  ],

  mastery: [
    'Je sais écrire une fonction avec def, docstring et return, sans la confondre avec print().',
    'J’utilise des paramètres par défaut immuables (et None + is None pour éviter le piège mutable).',
    'Je distingue portée locale et globale et j’évite UnboundLocalError en passant les données par paramètres et return.',
    'J’utilise les builtins (len, abs, min, max, round) et import math (math.sqrt, floor, ceil).'
  ]
};

module.exports = chapter;
