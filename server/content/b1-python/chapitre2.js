'use strict';

/**
 * Chapitre 2 de « Python B1 » au gabarit V2 (Vague 2).
 * Notions : booléens (==, !=, <, <=, >, >=, and, or, not, in), if/elif/else,
 * for/range, parcours de chaîne, lower/upper, while/break/continue.
 * Préserve F85 (Compter les voyelles : Bonjour Python → 5 avec Y/y, non accentuées, Été → 0, BONJOUR → 3),
 * F87 (QCM « Que fait ce code ? » → -2, « Combien de fois » → 6) et F32.
 */

const exercises = require('./chapitre2-exercices');

const chapter = {
  template: 2,
  n: 2,
  title: 'Structures de contrôle : conditions et boucles',
  short: 'Conditions & boucles',
  toc: 'Expressions booléennes (and, or, not, in), branchements if / elif / else, boucles for et range(), boucles while, break et continue.',
  time: '≈ 2 h 30 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Au chapitre 1, vos programmes exécutaient exactement les mêmes lignes du début à la fin. ' +
      'Pour classer des notes (Admis / Rattrapage / Ajourné), compter des voyelles dans une phrase ou additionner 100 entiers sans recopier 100 lignes, ' +
      'il faut deux leviers : <strong>choisir</strong> une branche selon une condition et <strong>répéter</strong> un bloc automatiquement.</p>',
    prereqs: [
      { ref: 'Ch.1 §1', notion: 'concept.types', text: 'Distinguer <code>int</code>, <code>str</code> et <code>bool</code> (<code>True</code> / <code>False</code>).' },
      { ref: 'Ch.1 §3', notion: 'concept.operateurs', text: 'Utiliser <code>//</code> et <code>%</code> (par exemple pour tester la parité ou extraire un chiffre).' }
    ]
  },

  objectives: [
    { text: '<strong>évaluer</strong> une expression booléenne combinant comparaisons (<code>==</code>, <code>!=</code>, <code>&lt;=</code>), <code>and</code>, <code>or</code>, <code>not</code> et <code>in</code> ;', covers: ['q1', 'q2', 'py-c2-e4', 'py-c2-e6'] },
    { text: '<strong>ordonner</strong> une cascade <code>if / elif / else</code> du cas le plus restrictif au plus général ;', covers: ['q3', 'q4', 'py-c2-e4', 'py-c2-e6', 'py-c2-e2'] },
    { text: '<strong>écrire</strong> une boucle <code>for</code> avec <code>range()</code> ou sur une chaîne (avec <code>.lower()</code>) et un accumulateur ;', covers: ['q5', 'q6', 'q8', 'py-c2-e5', 'py-c2-e8', 'py-c2-e1', 'py-c2-e3'] },
    { text: '<strong>concevoir</strong> une boucle <code>while</code> qui se termine et <strong>distinguer</strong> <code>break</code> de <code>continue</code>.', covers: ['q7', 'q9', 'q10', 'py-c2-e5', 'py-c2-e7'] }
  ],

  blocks: [
    {
      title: 'Expressions booléennes et opérateurs logiques',
      notions: ['concept.booleens'],
      explanation:
        '<p>Une <strong>condition</strong> est une expression dont la valeur vaut <code>True</code> ou <code>False</code>. ' +
        'Elle s’écrit avec les six comparateurs (<code>==</code> égal, <code>!=</code> différent, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>), l’appartenance <code>in</code> dans une chaîne, et les trois opérateurs logiques :</p>' +
        '<ul>' +
        '<li><code>a and b</code> : vrai uniquement si les <strong>deux opérandes sont vrais</strong> ;</li>' +
        '<li><code>a or b</code> : vrai si <strong>au moins un opérande est vrai</strong> ;</li>' +
        '<li><code>not a</code> : <strong>inverse</strong> la valeur booléenne (<code>not True</code> vaut <code>False</code>).</li>' +
        '</ul>' +
        '<p>Attention : <code>=</code> est une <strong>affectation</strong>, tandis que <code>==</code> est un <strong>test d’égalité</strong>. En Python, les comparaisons peuvent aussi s’enchaîner : <code>8 &lt;= note &lt; 10</code> équivaut à <code>note &gt;= 8 and note &lt; 10</code>.</p>',
      analogy:
        'un contrôle à l’entrée d’un examen : <code>carte_etudiant and convocation</code> exige les deux documents à la fois ; <code>carte_id or passeport</code> accepte l’un ou l’autre ; <code>not absent</code> vérifie que la personne est présente.',
      worked: {
        title: 'évaluer (age >= 18) and not (solde < 0) pour age = 20 et solde = 50',
        steps: [
          { label: 'Comparer age >= 18', before: 'age = 20', after: '20 >= 18 vaut True.' },
          { label: 'Évaluer not (solde < 0)', before: 'solde = 50', after: '50 < 0 vaut False, donc not False vaut True.' },
          { label: 'Combiner avec and', before: 'True and True', after: 'Les deux côtés sont vrais → résultat final True.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>x = 5</code> au lieu de <code>x == 5</code> pour comparer (<code>SyntaxError</code> dans un test) ou écrire <code>x == 1 or 2</code> (toujours vrai car <code>2</code> est non nul).',
        correction: 'Utilisez toujours <code>==</code> pour comparer et répétez la variable de chaque côté de <code>or</code> : <code>x == 1 or x == 2</code>.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« Un seul <code>=</code> affecte, deux <code>==</code> interrogent ; <code>and</code> exige tout, <code>or</code> se contente d’un. »',
      practice: []
    },
    {
      title: 'Branchements conditionnels : if, elif, else et indentation',
      notions: ['py.if'],
      explanation:
        '<p>En Python, les blocs sont délimités par <strong>deux-points <code>:</code></strong> suivis d’une <strong>indentation de 4 espaces</strong>. ' +
        'Dans une structure <code>if / elif / else</code>, Python teste les conditions de haut en bas, exécute <strong>uniquement la première branche vraie</strong>, puis saute directement après tout le bloc.</p>' +
        '<pre><code>if note &gt;= 16:\n    mention = "Très bien"\nelif note &gt;= 12:\n    mention = "Bien"\nelif note &gt;= 10:\n    mention = "Passable"\nelse:\n    mention = "Ajourné"</code></pre>' +
        '<p>L’ordre des tests est donc décisif : il faut toujours ranger les paliers du <strong>plus restrictif au plus général</strong> (ici 16, puis 12, puis 10). Si <code>note &gt;= 10</code> était placé en premier, une note de 18 entrerait dedans et ne testerait jamais <code>&gt;= 16</code>.</p>',
      analogy:
        'un tamis à mailles décroissantes ou un guichet prioritaire : une fois qu’un dossier est pris en charge par le premier guichet qui lui convient, il quitte la file et ne passe plus devant les suivants.',
      worked: {
        title: 'classer note = 9 dans la cascade Admis (>=10) / Rattrapage (>=8) / Ajourné',
        steps: [
          { label: 'Test 1 : note >= 10', before: 'note = 9', after: '9 >= 10 est False → passage au elif.' },
          { label: 'Test 2 : note >= 8', before: 'note = 9', after: '9 >= 8 est True → affiche "Rattrapage" et sort du bloc.' },
          { label: 'Branche else', before: 'déjà sorti', after: 'Ignorée : un seul affichage est produit.' }
        ]
      },
      pitfall: {
        symptom: 'Tester <code>if note &gt;= 8:</code> avant <code>elif note &gt;= 10:</code>, ou écrire deux <code>if</code> indépendants au lieu d’un <code>elif</code> (ce qui déclenche deux affichages pour une même note).',
        correction: 'Pour des cas mutuellement exclusifs, utilisez une seule cascade <code>if / elif / else</code> ordonnée du seuil le plus strict au plus large.',
        source: 'constat d’audit F32'
      },
      mnemonic: '« <code>if / elif / else</code> = une seule porte ouverte, la première qui convient — du plus strict au plus large. »',
      practice: ['py-c2-e4', 'py-c2-e6']
    },
    {
      title: 'La boucle for, range() et le parcours de chaînes',
      notions: ['py.for', 'py.str-case'],
      explanation:
        '<p>La boucle <code>for</code> répète un bloc un nombre de fois connu à l’avance, soit sur une suite d’entiers générée par <code>range()</code>, soit sur chaque caractère d’une chaîne de caractères.</p>' +
        '<ul>' +
        '<li><code>range(n)</code> produit <code>0, 1, ..., n - 1</code> (exactement <code>n</code> valeurs) ;</li>' +
        '<li><code>range(debut, fin)</code> produit de <code>debut</code> inclus à <code>fin</code> <strong>exclu</strong> ;</li>' +
        '<li><code>range(debut, fin, pas)</code> avance par sauts de <code>pas</code> (ex. <code>range(2, 10, 2)</code> → <code>2, 4, 6, 8</code>).</li>' +
        '</ul>' +
        '<p>Pour accumuler une somme ou un compte, on initialise une variable <strong>avant</strong> la boucle (<code>total = 0</code>) et on l’enrichit dedans avec <code>total += valeur</code> (raccourci de <code>total = total + valeur</code>). ' +
        'On peut aussi <strong>imbriquer</strong> deux boucles <code>for</code> (une boucle interne exécutée en entier pour chaque tour de la boucle externe : <code>2</code> tours externes × <code>3</code> tours internes = <code>6</code> exécutions). ' +
        'Sur une chaîne, la méthode <code>.lower()</code> (tout en minuscules) renvoie une nouvelle chaîne normalisée, très utile pour comparer sans souci de casse. ' +
        '<em>(Complément hors programme, non évalué : <code>.upper()</code> effectue la conversion inverse en majuscules.)</em></p>' +
        '<div class="item"><div class="item__head"><span class="item__num">Exemple</span><span class="badge">Compter les voyelles</span></div>' +
        '<p>Le programme ci-dessous compte les <strong>voyelles non accentuées</strong> (<code>a, e, i, o, u, y</code>, en incluant <code>Y</code>/<code>y</code>) dans une phrase, sans dépendre des majuscules grâce à <code>.lower()</code>. ' +
        'Dans <code>"Bonjour Python"</code>, les lettres retenues sont <code>o, o, u, y, o</code> (soit 5 voyelles, dont le <code>y</code>). Les lettres accentuées comme <code>É</code> ou <code>é</code> ne figurent pas dans <code>"aeiouy"</code>.</p>' +
        '<pre><code>phrase = "Bonjour Python"\ncompteur = 0\nfor lettre in phrase.lower():\n    if lettre in "aeiouy":\n        compteur += 1\nprint(compteur)</code></pre>' +
        '<div class="out">5</div></div>',
      analogy:
        'un distributeur de tickets numérotés : <code>range(1, 6)</code> imprime les tickets 1, 2, 3, 4 et 5 puis s’arrête juste avant le 6 ; l’accumulateur est la tirelire vide posée sur la table avant d’y glisser chaque pièce.',
      worked: {
        title: 'calculer la somme des entiers de 1 à 4 avec for et range(1, 5)',
        steps: [
          { label: 'Avant la boucle', before: 'total = 0', after: 'L’accumulateur part de zéro.' },
          { label: 'Tours i = 1, 2, 3, 4', before: 'range(1, 5) exclut 5', after: 'total passe successivement à 1, 3, 6 puis 10.' },
          { label: 'Après la boucle', before: 'print(total)', after: 'Affiche 10 une seule fois (hors indentation).' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>range(1, n)</code> en oubliant que <code>n</code> est exclu, ou placer <code>total = 0</code> ou <code>print(total)</code> à l’intérieur de la boucle.',
        correction: 'Pour aller jusqu’à <code>n</code> inclus, écrivez <code>range(1, n + 1)</code> ; initialisez l’accumulateur avant le <code>for</code> et affichez le total après la boucle (désindenté).',
        source: 'erreurs fréquentes en TP B1'
      },
      mnemonic: '« <code>range(a, b)</code> prend <code>a</code> et s’arrête juste avant <code>b</code> : pour inclure <code>n</code>, écrivez <code>n + 1</code>. »',
      practice: ['py-c2-e8', 'py-c2-e1']
    },
    {
      title: 'La boucle while, la terminaison, break et continue',
      notions: ['py.while'],
      explanation:
        '<p>La boucle <code>while condition:</code> répète son bloc <strong>tant que la condition reste vraie</strong>. Elle sert quand on ne connaît pas d’avance le nombre de tours (par exemple diviser un entier par 10 jusqu’à atteindre 0, ou décrémenter jusqu’à un seuil). ' +
        'Si la condition est déjà fausse au départ, le corps s’exécute <strong>0 fois</strong>.</p>' +
        '<p>Pour garantir que la boucle <strong>se termine</strong> (et éviter une boucle infinie), la variable testée doit être initialisée avant le <code>while</code> et modifiée dans le corps pour se rapprocher de la sortie.</p>' +
        '<p>Deux mots-clés contrôlent le déroulement d’une boucle <code>for</code> ou <code>while</code> :</p>' +
        '<ul>' +
        '<li><code>break</code> : sort <strong>immédiatement et définitivement</strong> de la boucle ;</li>' +
        '<li><code>continue</code> : abandonne le reste du <strong>tour courant</strong> et passe directement au tour suivant.</li>' +
        '</ul>' +
        '<pre><code>valeur = 10\nwhile valeur &gt; 0:\n    valeur -= 3\nprint(valeur)   # -2 : la boucle s\'arrête dès que valeur &lt;= 0</code></pre>',
      analogy:
        'vider un seau à la louche : tant qu’il reste de l’eau (<code>while eau &gt; 0</code>), on retire une louche ; si quelqu’un oublie de retirer de l’eau (ou en rajoute), la boucle ne s’arrête jamais. <code>break</code> = poser la louche et partir ; <code>continue</code> = jeter une louche sale et reprendre immédiatement la suivante.',
      worked: {
        title: 'tracer while valeur > 0: valeur -= 3 en partant de valeur = 10',
        steps: [
          { label: 'Tour 1', before: 'valeur = 10 (> 0 : True)', after: 'valeur devient 7.' },
          { label: 'Tours 2 et 3', before: '7 (> 0) puis 4 (> 0)', after: 'valeur passe à 4 puis à 1.' },
          { label: 'Tour 4 et sortie', before: '1 (> 0 : True)', after: 'valeur devient -2 ; le test -2 > 0 est False → arrêt.' }
        ]
      },
      pitfall: {
        symptom: 'Oublier d’actualiser la variable testée dans un <code>while</code> (boucle infinie) ou confondre <code>break</code> et <code>continue</code>.',
        correction: 'Vérifiez à chaque <code>while</code> quelle ligne rapproche la variable de la borne d’arrêt ; souvenez-vous que <code>break</code> casse la boucle alors que <code>continue</code> continue au tour suivant.',
        source: 'constat d’audit F87'
      },
      mnemonic: '« <code>break</code> casse la boucle, <code>continue</code> saute au tour suivant ; <code>while</code> exige un compteur qui bouge vers la sortie. »',
      practice: ['py-c2-e5', 'py-c2-e7']
    }
  ],

  memo: [
    { notion: 'Booléens', line: '==, !=, <, <=, >, >=, in ; and (tous vrais), or (au moins un vrai), not (inverse).', example: '8 <= note < 10' },
    { notion: 'if / elif / else', line: 'Indentation 4 espaces ; première branche vraie exécutée ; du plus strict au plus général.', example: 'if n >= 10: ... elif n >= 8: ...' },
    { notion: 'for / range', line: 'range(a, b, pas) inclut a et exclut b ; accumulateur initialisé avant la boucle.', example: 'for i in range(1, n + 1): total += i' },
    { notion: 'Chaîne & casse', line: 'for c in texte.lower(): parcourt chaque caractère en minuscules.', example: 'if c in "aeiouy":' },
    { notion: 'while / break / continue', line: 'while continue tant que vrai (modifier la variable !). break sort, continue passe au tour suivant.', example: 'while essais > 0: essais -= 1' }
  ],

  qcm: [
    {
      id: 'q1',
      stem: 'Que vaut l’expression <code>(10 &gt; 5) and (3 == 4)</code> ?',
      options: [
        'True, car la première comparaison est vraie',
        'False, car les deux opérandes doivent être vrais',
        'SyntaxError, car les parenthèses sont interdites',
        '0, car False est converti en entier'
      ],
      answer: 1,
      why: 'Avec and, l’expression n’est vraie que si les deux côtés sont vrais ; comme 3 == 4 vaut False, le résultat est False.',
      refutations: {
        A: 'Un seul côté vrai suffit pour or, jamais pour and qui exige les deux.',
        C: 'Les parenthèses autour des comparaisons sont parfaitement valides et recommandées pour la lisibilité.',
        D: 'Une expression avec and sur deux booléens renvoie toujours un bool (True ou False), jamais un entier.'
      }
    },
    {
      id: 'q2',
      stem: 'Quelle expression vérifie que <code>x</code> vaut <code>1</code> ou <code>2</code> sans piège logique ?',
      options: [
        '<code>x == 1 or 2</code>',
        '<code>x = 1 or x = 2</code>',
        '<code>x == 1 or x == 2</code>',
        '<code>x == 1 and x == 2</code>'
      ],
      answer: 2,
      why: 'Il faut répéter la comparaison complète des deux côtés de or : x == 1 or x == 2.',
      refutations: {
        A: 'Python évalue (x == 1) or 2 : si x vaut 1 cela renvoie True, sinon 2 (vrai car non nul) ; la condition est donc toujours vraie.',
        B: 'Un seul signe = est une affectation et provoque une SyntaxError dans une condition.',
        D: 'Un même nombre x ne peut pas valoir 1 et 2 en même temps : cette condition est toujours False.'
      }
    },
    {
      id: 'q3',
      stem: 'On exécute <code>note = 17</code> puis <code>if note &gt;= 10: print("A")</code> suivi de <code>elif note &gt;= 16: print("B")</code>. Qu’affiche Python ?',
      options: [
        'A uniquement',
        'B uniquement',
        'A puis B',
        'Rien du tout'
      ],
      answer: 0,
      why: 'La première branche (note >= 10) est déjà vraie pour 17 : Python affiche A et ignore le elif suivant.',
      refutations: {
        B: 'Pour afficher B, il faudrait tester note >= 16 avant note >= 10 (du plus restrictif au plus général).',
        C: 'elif n’est testé que si le if précédent était faux ; deux branches d’une même cascade ne s’exécutent jamais ensemble.',
        D: '17 >= 10 est vrai, donc au moins la première branche s’exécute.'
      }
    },
    {
      id: 'q4',
      stem: 'Quelle différence y a-t-il entre un <code>elif</code> et un deuxième <code>if</code> indépendant ?',
      options: [
        'Aucune : Python exécute toujours les deux blocs dans tous les cas',
        'elif exige obligatoirement une boucle for englobante pour fonctionner',
        'Un deuxième if est évalué même si le premier était déjà vrai',
        'elif ne peut comparer que des chaînes de caractères, jamais des entiers'
      ],
      answer: 2,
      why: 'Deux if successifs sont indépendants et testés chacun leur tour, tandis qu’un elif est ignoré dès que le if précédent est vrai.',
      refutations: {
        A: 'Avec elif, seule la première branche vraie est exécutée ; le comportement diffère donc totalement.',
        B: 'if / elif / else fonctionne partout, avec ou sans boucle autour.',
        D: 'elif accepte n’importe quelle expression booléenne, sur des entiers, flottants ou chaînes.'
      }
    },
    {
      id: 'q5',
      stem: 'Quelles valeurs produit <code>range(1, 5)</code> ?',
      options: [
        '0, 1, 2, 3, 4',
        '1, 2, 3, 4, 5',
        '1, 2, 3, 4',
        '2, 3, 4, 5'
      ],
      answer: 2,
      why: 'range(debut, fin) inclut debut (1) et exclut fin (5), produisant exactement 1, 2, 3, 4.',
      refutations: {
        A: '0, 1, 2, 3, 4 est produit par range(5) (ou range(0, 5)), qui commence à 0.',
        B: 'La borne haute 5 est exclue en Python ; pour l’inclure il faut écrire range(1, 6).',
        D: 'Le départ 1 est toujours inclus ; il n’est jamais sauté.'
      }
    },
    {
      id: 'q6',
      stem: 'Combien de fois ce programme affiche-t-il <code>abc</code> ?<pre><code>for i in range(2):\n    for j in range(3):\n        print("abc")</code></pre>',
      options: [
        '5',
        '6',
        '3',
        '2'
      ],
      answer: 1,
      why: 'La boucle externe fait 2 tours (0, 1) et, pour chacun, la boucle interne fait 3 tours (0, 1, 2) : 2 × 3 = 6 affichages.',
      refutations: {
        A: 'Les boucles imbriquées se multiplient (2 × 3 = 6), elles ne s’additionnent pas (2 + 3 = 5).',
        C: '3 correspondrait à une seule exécution de la boucle interne, en oubliant les 2 tours externes.',
        D: '2 correspondrait uniquement au nombre de tours de la boucle externe.'
      }
    },
    {
      id: 'q7',
      stem: 'Que fait ce code ?<pre><code>valeur = 10\nwhile valeur &gt; 0:\n    valeur -= 3</code></pre>',
      options: [
        'Cette boucle provoque une boucle infinie car 10 n’est pas divisible par 3',
        'Cette boucle s’arrête exactement quand valeur vaut 0 après trois tours',
        'Cette boucle ne fait aucun tour car valeur est positif au départ',
        'Cette boucle s\'arrête dès que valeur ≤ 0 (valeur finale -2)'
      ],
      answer: 3,
      why: 'valeur prend successivement 10, 7, 4, 1 puis -2 ; dès que valeur ≤ 0, la condition valeur > 0 devient False et la boucle s’arrête.',
      refutations: {
        A: 'La condition teste > 0 et non != 0 : passer en négatif (-2) rend bien la condition fausse et arrête la boucle.',
        B: '10 - 3 - 3 - 3 vaut 1 (encore > 0), donc un quatrième tour s’exécute et amène valeur à -2.',
        C: 'Au départ 10 > 0 est vrai, donc le corps de la boucle s’exécute bien quatre fois.'
      }
    },
    {
      id: 'q8',
      stem: 'Que fait <code>for lettre in "Été".lower():</code> quand on teste <code>if lettre in "aeiouy":</code> ?',
      options: [
        'Il compte 0 voyelle car les lettres accentuées ne sont pas dans "aeiouy"',
        'Il compte 2 voyelles car .lower() retire automatiquement tous les accents',
        'Il lève une erreur car "É" n’est pas une lettre ASCII standard',
        'Il compte 3 voyelles car la chaîne contient trois caractères au total'
      ],
      answer: 0,
      why: '.lower() transforme "Été" en "été" en conservant les accents ; ni "é" ni "t" ne figurent dans "aeiouy", donc le compteur reste à 0.',
      refutations: {
        B: '.lower() change uniquement la casse (majuscule → minuscule) sans jamais supprimer les accents.',
        C: 'Python 3 gère nativement Unicode : les caractères accentués ne provoquent aucune erreur.',
        D: 'La lettre "t" est une consonne et les "é" ne sont pas dans la chaîne de référence "aeiouy".'
      }
    },
    {
      id: 'q9',
      stem: 'Dans une boucle <code>for k in range(1, 6):</code>, que fait <code>continue</code> quand <code>k == 3</code> ?',
      options: [
        'Il quitte définitivement la boucle sans traiter 4 ni 5',
        'Il saute la fin du tour 3 et passe directement à k = 4',
        'Il recommence la boucle depuis le début à k = 1',
        'Il met le programme en pause en attendant une saisie clavier'
      ],
      answer: 1,
      why: 'continue interrompt uniquement l’itération en cours et passe aussitôt à la valeur suivante de la boucle (k = 4).',
      refutations: {
        A: 'Quitter définitivement la boucle est le rôle de break, pas de continue.',
        C: 'continue ne réinitialise jamais le parcours : il avance directement au tour suivant.',
        D: 'Attendre une saisie clavier est le rôle de input(), pas de continue.'
      }
    },
    {
      id: 'q10',
      stem: 'Pourquoi cette boucle ne se termine-t-elle jamais ?<pre><code>x = 5\nwhile x &gt; 0:\n    x += 1</code></pre>',
      options: [
        'Parce que Python interdit d’utiliser += à l’intérieur d’un while',
        'Parce que x commence à 5 au lieu de commencer à 0',
        'Parce que x s’éloigne de 0 au lieu de diminuer vers la sortie',
        'Parce que la boucle while exige toujours un mot-clé break explicite'
      ],
      answer: 2,
      why: 'x augmente (5, 6, 7…) donc x > 0 reste toujours vrai : aucune progression vers la borne de sortie n’a lieu.',
      refutations: {
        A: '+= est parfaitement autorisé dans un while ; c’est le sens de variation qui pose problème.',
        B: 'Partir de 5 ne bloque rien : avec x -= 1, la boucle s’arrêterait proprement en 5 tours.',
        D: 'Un while s’arrête naturellement dès que sa condition devient fausse, sans avoir besoin de break.'
      }
    }
  ],

  exercises,

  flashcards: [
    { q: 'Comment fonctionnent and, or et not ?', a: '<code>and</code> est vrai si les deux opérandes vrais ; <code>or</code> est vrai s’il y a au moins un vrai ; <code>not</code> inverse le booléen.' },
    { q: 'Pourquoi l’ordre des conditions dans if / elif compte-t-il ?', a: 'Python exécute le bloc du premier test vrai et ignore la suite : il faut donc ranger les paliers du plus restrictif au plus général.' },
    { q: 'Quelles valeurs produit range(debut, fin) ?', a: 'Tous les entiers de <code>debut</code> inclus jusqu’à <code>fin - 1</code> (la borne haute est toujours exclue).' },
    { q: 'Différence entre break et continue ?', a: '<code>break</code> quitte immédiatement et définitivement la boucle ; <code>continue</code> saute la fin du tour courant et passe au tour suivant.' }
  ],

  mastery: [
    'Je construis des conditions exactes avec ==, !=, and, or, not et in sans confondre = et ==.',
    'J’ordonne mes branches if / elif / else du cas le plus restrictif au plus général.',
    'J’écris des boucles for avec range() ou sur des chaînes (.lower()) et un accumulateur bien initialisé.',
    'Je garantis la terminaison de mes boucles while et j’emploie break / continue à bon escient.'
  ]
};

module.exports = chapter;
