'use strict';

/**
 * Chapitre 4 de « Algorithmique B1 » au gabarit V2 (Vague 2).
 * Notation du cours uniquement (Décision 2) : Pour…De…À…(Pas)…Faire…FinPour, ←, Écrire, Lire.
 */

const exercises = require('./chapitre4-exercices');

const chapter = {
  template: 2,
  n: 4,
  title: 'Boucles : Pour',
  short: 'Boucle Pour',
  toc: 'Compteur borné Pour i ← a à b faire … Fin-Pour (équivalent Pour…De…À…FinPour), pas positif ou négatif, accumulateurs et boucles imbriquées.',
  time: '≈ 2 h 30 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Afficher les 10 lignes d’une table de multiplication, additionner les 100 premiers entiers ou dessiner une grille de 20 lignes : ' +
      'recopier cent fois la même instruction est impensable, et surtout impossible quand le nombre de répétitions <code>n</code> est saisi par l’utilisateur. ' +
      'Lorsque l’on <strong>connaît le nombre de tours avant d’entrer dans la boucle</strong>, la boucle <code>Pour</code> automatise la répétition.</p>',
    prereqs: [
      { ref: 'Ch.1 §3', notion: 'kw.variables', text: 'Mettre à jour une variable à partir d’elle-même : <code>somme ← somme + i</code>.' },
      { ref: 'Ch.2 §3', notion: 'kw.div-mod', text: 'Tester une divisibilité avec le reste <code>MOD</code> (ex. <code>i MOD 3 = 0</code>).' },
      { ref: 'Ch.3 §1', notion: 'kw.si', text: 'Filtrer certains tours à l’aide d’un test <code>Si…Alors…Fin-Si</code>.' }
    ]
  },

  objectives: [
    { text: '<strong>prévoir</strong> le nombre de tours d’une boucle <code>Pour</code> selon ses bornes et son pas ;', covers: ['q1', 'q2', 'q3', 'algo-c4-e4'] },
    { text: '<strong>écrire</strong> une boucle <code>Pour</code> pour générer une suite ou une table de multiplication ;', covers: ['q4', 'algo-c4-e6', 'algo-c4-e1'] },
    { text: '<strong>initialiser</strong> et <strong>mettre à jour</strong> un accumulateur de somme, de comptage (neutre 0) ou de produit (neutre 1) ;', covers: ['q5', 'q6', 'q7', 'algo-c4-e5', 'algo-c4-e2', 'algo-c4-e7', 'algo-c4-e3'] },
    { text: '<strong>imbriquer</strong> deux boucles <code>Pour</code> en gérant les compteurs distincts et les réinitialisations.', covers: ['q8', 'q9', 'q10', 'algo-c4-e5', 'algo-c4-e8'] }
  ],

  blocks: [
    {
      title: 'La boucle Pour : un compteur borné',
      notions: ['kw.pour'],
      explanation:
        '<p>La boucle <code>Pour</code> fait varier un <strong>compteur</strong> (une variable entière, souvent <code>i</code>) d’une borne de départ à une borne d’arrivée, <strong>toutes deux incluses</strong>. Dans le support B1, elle s’écrit <code>Pour i ← a à b faire … Fin-Pour</code> :</p>' +
        '<div class="pseudo">Algorithme Table3<br>Variables i : Entier<br>Début<br>&nbsp;&nbsp;Pour i ← 1 à 4 faire<br>&nbsp;&nbsp;&nbsp;&nbsp;Écrire("3 x ", i, " = ", 3 * i)<br>&nbsp;&nbsp;Fin-Pour<br>Fin</div>' +
        '<div class="out">3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12</div>' +
        '<p><strong>Formes équivalentes acceptées.</strong> L’interpréteur accepte indifféremment la forme du support (<code>Pour i ← 1 à 4 faire … Fin-Pour</code>, avec <code>&lt;-</code> au clavier) et la variante <code>Pour i De 1 À 4 Faire … FinPour</code> (ou <code>Fin Pour</code>).</p>' +
        '<ul><li><strong>Nombre de tours (pas +1 par défaut) :</strong> de <code>a</code> à <code>b</code> inclus, la boucle fait <code>b - a + 1</code> tours si <code>a &lt;= b</code>, et <strong>0 tour</strong> si <code>a &gt; b</code>.</li>' +
        '<li><strong>Clause <code>Pas</code> :</strong> <code>Pour i ← 10 à 2 Pas -2 faire</code> (ou <code>Pour i De 10 À 2 Pas -2 Faire</code>) parcourt 10, 8, 6, 4, 2 (5 tours).</li>' +
        '<li><strong>Règle d’or :</strong> ne modifiez jamais le compteur <code>i</code> à la main dans le corps de la boucle : <code>Pour</code> s’en charge automatiquement.</li></ul>',
      analogy:
        'un coureur sur une piste d’athlétisme qui sait dès le départ qu’il doit faire exactement <code>n</code> tours : un compteur sur la ligne d’arrivée avance de 1 à chaque tour et l’arrête exactement après le n-ième.',
      worked: {
        title: 'compter les tours de Pour i ← 3 à 6 faire et de Pour i ← 8 à 2 Pas -3 faire',
        steps: [
          { label: 'De 3 à 6 (pas +1)', before: 'a = 3, b = 6', after: 'Valeurs prises : 3, 4, 5, 6 → 6 - 3 + 1 = 4 tours.' },
          { label: 'De 8 à 2 (Pas -3)', before: 'i commence à 8 et diminue de 3', after: 'Valeurs prises : 8, 5, 2 (le suivant serait -1 < 2, arrêt) → 3 tours.' }
        ]
      },
      pitfall: {
        symptom: 'Oublier le « + 1 » en comptant les tours (croire que <code>Pour i ← 3 à 7 faire</code> fait 7 − 3 = 4 tours), ou modifier <code>i ← i + 1</code> dans le corps de <code>Pour</code>.',
        correction: 'Les deux bornes sont incluses : de 3 à 7, les valeurs 3, 4, 5, 6, 7 font 5 tours. Ne modifiez pas le compteur manuellement dans une boucle <code>Pour</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Bornes incluses : de <code>a</code> à <code>b</code> = <code>b − a + 1</code> tours ; <code>Pour</code> gère seul son compteur. »',
      practice: ['algo-c4-e4', 'algo-c4-e6', 'algo-c4-e1']
    },
    {
      title: 'L’accumulateur : somme, compteur et produit',
      notions: ['concept.accumulateur'],
      explanation:
        '<p>Un <strong>accumulateur</strong> est une variable qui conserve un résultat partiel d’un tour de boucle au suivant. ' +
        'Il obéit toujours à trois règles : (1) <strong>initialiser avant la boucle</strong> à son élément neutre, (2) <strong>mettre à jour à chaque tour</strong>, (3) <strong>utiliser après <code>FinPour</code></strong>.</p>' +
        '<table><tr><th>Type d’accumulation</th><th>Élément neutre (avant Pour)</th><th>Mise à jour (dans Pour)</th></tr>' +
        '<tr><td>Somme</td><td><code>somme ← 0</code></td><td><code>somme ← somme + terme</code></td></tr>' +
        '<tr><td>Comptage (avec ou sans <code>Si</code>)</td><td><code>compteur ← 0</code></td><td><code>compteur ← compteur + 1</code></td></tr>' +
        '<tr><td>Produit (ex. factorielle $n!$)</td><td><code>produit ← 1</code></td><td><code>produit ← produit * i</code></td></tr></table>' +
        '<div class="pseudo">Algorithme Factorielle4<br>Variables i, produit : Entier<br>Début<br>&nbsp;&nbsp;produit ← 1<br>&nbsp;&nbsp;Pour i ← 1 à 4 faire<br>&nbsp;&nbsp;&nbsp;&nbsp;produit ← produit * i<br>&nbsp;&nbsp;Fin-Pour<br>&nbsp;&nbsp;Écrire(produit)<br>Fin</div>' +
        '<div class="out">24</div>',
      analogy:
        'une tirelire (pour une somme, elle commence vide à 0) contre un amplificateur de signal (pour un produit, le gain neutre initial est ×1 ; un gain initial ×0 mettrait définitivement le signal à zéro).',
      worked: {
        title: 'tracer produit ← 1 sur Pour i De 1 À 4 Faire produit ← produit * i',
        steps: [
          { label: 'Avant boucle', before: 'produit non initialisé', after: 'produit ← 1 : neutre multiplicatif prêt (et si n = 0, le résultat vaut déjà 1 = 0!).' },
          { label: 'Tours i = 1, 2, 3, 4', before: 'produit = 1', after: '1×1 = 1 → 1×2 = 2 → 2×3 = 6 → 6×4 = 24 : produit vaut 24 après FinPour.' }
        ]
      },
      pitfall: {
        symptom: 'Initialiser un produit à <code>0</code> (tout reste égal à 0) ou placer l’initialisation <code>somme ← 0</code> à l’intérieur de la boucle (qui efface le total à chaque tour).',
        correction: 'Somme et compteur démarrent à <code>0</code>, produit démarre à <code>1</code>, toujours <strong>avant</strong> la ligne <code>Pour</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Neutre avant la boucle : 0 pour ajouter, 1 pour multiplier. »',
      practice: ['algo-c4-e2', 'algo-c4-e7', 'algo-c4-e3']
    },
    {
      title: 'Boucles imbriquées',
      notions: ['concept.boucles-imbriquees'],
      explanation:
        '<p>On peut placer une boucle <code>Pour</code> (la <strong>boucle interne</strong>, compteur <code>j</code>) dans le corps d’une autre boucle <code>Pour</code> (la <strong>boucle externe</strong>, compteur <code>i</code>). ' +
        'À chaque tour de la boucle externe, la boucle interne s’exécute <strong>en entier</strong> : si l’externe fait $L$ tours et l’interne $C$ tours, le corps interne s’exécute $L \\times C$ fois. ' +
        'Pour construire une ligne de texte morceau par morceau, l’opérateur <code>+</code> entre deux <code>Chaîne</code> réalise leur <strong>concaténation</strong> : <code>ligne ← ligne + "*"</code> ajoute une étoile à la fin de <code>ligne</code> (initialisée à la chaîne vide <code>""</code>).</p>' +
        '<div class="pseudo">Algorithme Grille2x3<br>Variables i, j : Entier<br>Variables ligne : Chaîne<br>Début<br>&nbsp;&nbsp;Pour i ← 1 à 2 faire<br>&nbsp;&nbsp;&nbsp;&nbsp;ligne ← ""<br>&nbsp;&nbsp;&nbsp;&nbsp;Pour j ← 1 à 3 faire<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ligne ← ligne + "*"<br>&nbsp;&nbsp;&nbsp;&nbsp;Fin-Pour<br>&nbsp;&nbsp;&nbsp;&nbsp;Écrire(ligne)<br>&nbsp;&nbsp;Fin-Pour<br>Fin</div>' +
        '<div class="out">***\n***</div>' +
        '<p>Deux règles indispensables : utilisez <strong>deux compteurs différents</strong> (<code>i</code> puis <code>j</code>) et réinitialisez dans la boucle externe toute variable propre à une ligne (ici <code>ligne ← ""</code>).</p>',
      analogy:
        'les aiguilles d’une horloge : pour chaque avancée d’une heure (boucle externe <code>i</code>), l’aiguille des minutes (boucle interne <code>j</code>) fait un tour complet de 60 crans.',
      worked: {
        title: 'suivre Grille2x3 pas à pas',
        steps: [
          { label: 'Externe i = 1', before: 'ligne ← ""', after: 'j = 1, 2, 3 ajoutent trois "*" → ligne = "***" → Écrire "***".' },
          { label: 'Externe i = 2', before: 'ligne est remise à ""', after: 'j = 1, 2, 3 reconstruisent "***" → Écrire "***" (sans garder les étoiles de la ligne 1).' }
        ]
      },
      pitfall: {
        symptom: 'Oublier de remettre <code>ligne ← ""</code> au début de chaque tour externe (la 2e ligne affiche 6 étoiles au lieu de 3), ou utiliser le même compteur <code>i</code> pour les deux boucles.',
        correction: 'Choisissez deux noms de compteurs distincts (<code>i</code> et <code>j</code>) et réinitialisez chaque accumulateur local juste avant la boucle interne.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Deux boucles imbriquées = deux compteurs (<code>i</code>, <code>j</code>) ; nombre d’exécutions internes = produit $L \\times C$. »',
      practice: ['algo-c4-e5', 'algo-c4-e8']
    }
  ],

  memo: {
    items: [
      { term: 'Pour…←…à', line: 'Boucle à compteur quand le nombre de tours est connu d’avance ; bornes incluses (formes équivalentes : Pour i De a À b Faire … FinPour / Fin Pour).', example: 'Pour i ← 1 à n faire … Fin-Pour' },
      { term: 'Nombre de tours', line: 'De a à b (pas +1) : b − a + 1 tours si a ≤ b, sinon 0 tour.', example: '3 à 7 → 5 tours ; 5 à 2 → 0 tour' },
      { term: 'Clause Pas', line: 'Permet de sauter des valeurs ou de compter à rebours (pas négatif).', example: 'Pour i De 10 À 2 Pas -2 Faire' },
      { term: 'Accumulateur', line: 'Initialisé AVANT Pour : 0 pour somme/compteur, 1 pour produit (0! = 1).', example: 'produit ← 1 ; produit ← produit * i' },
      { term: 'Imbriquées', line: 'Deux compteurs distincts i et j ; la boucle interne tourne en entier à chaque i (L × C exécutions).', example: 'Grille L lignes × C colonnes' }
    ],
    pitfalls: [
      'Initialiser un produit à 0 fige le résultat à 0.',
      'Initialiser somme ← 0 à l’intérieur de Pour efface l’accumulation à chaque tour.',
      'Oublier ligne ← "" dans la boucle externe rallonge chaque ligne.'
    ]
  },

  questions: [
    {
      stem: 'Combien de tours effectue la boucle Pour i De 4 À 9 Faire ?',
      opts: ['6 tours', '5 tours', '4 tours', '9 tours'],
      answer: 0,
      exp: 'Les deux bornes sont incluses : 4, 5, 6, 7, 8, 9 font 9 − 4 + 1 = 6 tours.',
      refutations: {
        '1': '5 correspond à 9 − 4, en oubliant le + 1 dû aux bornes incluses.',
        '2': '4 est la borne de départ, pas le nombre de tours.',
        '3': '9 serait le nombre de tours en partant de 1, pas en partant de 4.'
      },
      notions: ['kw.pour']
    },
    {
      stem: 'Combien de tours effectue Pour i De 6 À 2 Faire (sans clause Pas) ?',
      opts: ['5 tours', '0 tour', '4 tours', 'Une erreur d’exécution'],
      answer: 1,
      exp: 'Avec le pas par défaut +1, la borne de départ 6 dépasse déjà 2 : le corps ne s’exécute aucune fois.',
      refutations: {
        '0': 'Il faudrait préciser Pas -1 pour compter à rebours de 6 à 2 en 5 tours.',
        '2': 'Sans Pas négatif, le compteur ne décrémente jamais.',
        '3': 'Une boucle Pour dont le début dépasse la fin ne provoque pas d’erreur : elle fait simplement 0 tour.'
      },
      notions: ['kw.pour']
    },
    {
      stem: 'Quelles valeurs successives prend i dans Pour i ← 9 à 3 Pas -3 faire ?',
      opts: ['Uniquement 9 et 6', 'Tous les entiers de 9 à 3', 'Trois valeurs : 9, 6 et 3', 'Quatre valeurs : 9, 6, 3 et 0'],
      answer: 2,
      exp: 'On part de 9 et on retranche 3 tant qu’on reste >= 3 : 9, puis 6, puis 3.',
      refutations: {
        '0': 'La borne d’arrivée 3 est incluse : le tour i = 3 s’exécute bien.',
        '1': 'Ce serait un pas de -1, pas de -3.',
        '3': '0 est strictement inférieur à la borne d’arrivée 3 : la boucle s’est déjà arrêtée.'
      },
      notions: ['kw.pour']
    },
    {
      stem: 'Que faut-il éviter dans le corps d’une boucle Pour i ← 1 à n faire ?',
      opts: [
        'Lire la valeur de i dans un calcul comme i * 2',
        'Écrire la valeur de i avec Écrire(i)',
        'Utiliser un test Si qui dépend de i',
        'Modifier i manuellement par i ← i + 1'
      ],
      answer: 3,
      exp: 'La boucle Pour gère elle-même son compteur : le modifier dans le corps fausse le nombre de tours prévu.',
      refutations: {
        '0': 'Utiliser i en lecture dans une expression est l’usage normal d’un compteur.',
        '1': 'Écrire i ne modifie pas sa valeur et est parfaitement légitime.',
        '2': 'Tester i (par exemple i MOD 3 = 0) ne change pas i et sert à filtrer les tours.'
      },
      notions: ['kw.pour']
    },
    {
      stem: 'On veut calculer le produit 1 × 2 × … × n dans la variable produit. Quelle valeur initiale lui donner avant Pour ?',
      opts: ['L’élément neutre 1', 'Le zéro (0)', 'La borne finale n', 'Aucune initialisation'],
      answer: 0,
      exp: '1 est l’élément neutre de la multiplication et donne directement 0! = 1 lorsque n = 0.',
      refutations: {
        '1': 'Multiplier 0 par n’importe quel i donnerait toujours 0.',
        '2': 'Démarrer à n multiplierait une fois de trop par n et donnerait 0 pour n = 0.',
        '3': 'Sans initialisation, produit vaut ? au premier calcul produit * 1.'
      },
      notions: ['concept.accumulateur']
    },
    {
      stem: 'Que vaut somme après : Pour i ← 1 à 5 faire somme ← 0 ; somme ← somme + i Fin-Pour ?',
      opts: [
        '15 comme pour un cumul normal',
        '5 (seul le dernier tour est conservé)',
        '0 à la sortie de la boucle',
        '1 (seul le premier tour est conservé)'
      ],
      answer: 1,
      exp: 'À chaque tour, somme est remise à 0 juste avant d’ajouter i : au dernier tour (i = 5), somme devient 0 + 5 = 5.',
      refutations: {
        '0': '15 exige que somme ← 0 soit placé avant la boucle pour conserver les additions précédentes.',
        '2': 'Après la remise à 0 du dernier tour, on exécute encore somme ← 0 + 5, donc somme vaut 5.',
        '3': 'Chaque nouveau tour écrase le résultat du tour précédent ; c’est donc le dernier qui reste.'
      },
      notions: ['concept.accumulateur']
    },
    {
      stem: 'Pour n = 0, que donne : produit ← 1 ; Pour i De 1 À n Faire produit ← produit * i FinPour ; Écrire produit ?',
      opts: ['0', 'Une erreur d’exécution', '1', 'Rien ne s’affiche'],
      answer: 2,
      exp: 'Pour i De 1 À 0 fait 0 tour ; produit garde sa valeur initiale 1, qui est exactement 0!.',
      refutations: {
        '0': 'produit n’est jamais multiplié par 0 car la boucle n’entre pas.',
        '1': 'Une boucle Pour dont le début dépasse la fin est valide : elle fait simplement zéro tour.',
        '3': 'L’instruction Écrire produit est hors de la boucle et s’exécute dans tous les cas.'
      },
      notions: ['kw.pour', 'concept.accumulateur']
    },
    {
      stem: 'Dans Pour i De 1 À 4 Faire Pour j De 1 À 5 Faire c ← c + 1 FinPour FinPour (avec c ← 0 au départ), que vaut c à la fin ?',
      opts: ['9', '5', '16', '20'],
      answer: 3,
      exp: 'Les 5 tours de la boucle interne s’exécutent pour chacun des 4 tours de l’externe : 4 × 5 = 20.',
      refutations: {
        '0': '9 = 4 + 5 correspondrait à deux boucles successives, pas imbriquées.',
        '1': '5 est seulement le nombre de tours de la boucle interne pour un seul tour externe.',
        '2': '16 serait 4 × 4, en confondant la borne de j (5) avec celle de i (4).'
      },
      notions: ['concept.boucles-imbriquees']
    },
    {
      stem: 'Dans Grille2x3, que se passe-t-il si on place ligne ← "" AVANT la boucle externe au lieu de dedans ?',
      opts: [
        'Six étoiles s’affichent sur la deuxième ligne au lieu de trois',
        'Les deux lignes affichent trois étoiles comme prévu',
        'Aucune étoile n’apparaît sur la deuxième ligne',
        'La boucle interne ne s’exécute plus au second tour'
      ],
      answer: 0,
      exp: 'Sans réinitialisation au tour i = 2, les trois nouvelles étoiles s’ajoutent aux trois de la ligne 1, donnant "******".',
      refutations: {
        '1': 'La variable ligne conserve son contenu entre deux tours si rien ne la vide.',
        '2': 'Au contraire, elle garde les anciennes étoiles et en accumule trois de plus.',
        '3': 'La boucle interne repart bien de j = 1 à 3 à chaque tour de i.'
      },
      notions: ['concept.boucles-imbriquees']
    },
    {
      stem: 'Pourquoi doit-on utiliser deux compteurs différents (i et j) dans deux boucles Pour imbriquées ?',
      opts: [
        'Un identificateur comme i ne peut apparaître qu’une fois dans tout un algorithme',
        'La boucle interne écraserait le compteur de la boucle externe',
        'La lettre j est réservée exclusivement aux chaînes de caractères',
        'Deux boucles imbriquées comptent toujours en sens opposés'
      ],
      answer: 1,
      exp: 'Si les deux boucles partageaient i, la boucle interne modifierait la valeur de i suivie par la boucle externe.',
      refutations: {
        '0': 'On peut parfaitement réutiliser i dans deux boucles successives (non imbriquées).',
        '2': 'i et j sont tous deux des compteurs entiers ; le choix de la lettre n’impose aucun type.',
        '3': 'Les deux boucles peuvent aussi bien croître que décroître indépendamment.'
      },
      notions: ['concept.boucles-imbriquees']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez les blocs 1 et 2 : bornes incluses de Pour et neutres 0 / 1 d’un accumulateur.' },
    { cls: 'mid', text: '50–69 % — Tracez à la main une boucle avec Pas négatif et une double boucle 2 × 3.' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez le cas limite n = 0 sur somme et factorielle.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise recherchée — passez au chapitre 5 « Boucles : TantQue et Répéter ».' }
  ],

  flashcards: [
    { q: 'Combien de tours fait Pour i De a À b Faire (pas +1) ?', a: 'b − a + 1 tours si a ≤ b ; 0 tour si a > b.' },
    { q: 'Quel élément neutre pour une somme vs un produit ?', a: '0 pour une somme ou un compteur ; 1 pour un produit (0! = 1).' },
    { q: 'Combien d’exécutions du corps interne dans deux boucles Pour imbriquées de L et C tours ?', a: 'L × C exécutions ; chaque boucle doit avoir son propre compteur (i et j).' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
