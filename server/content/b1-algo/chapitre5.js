'use strict';

/**
 * Chapitre 5 de « Algorithmique B1 » au gabarit V2 (Vague 2).
 * Notation du cours uniquement (Décision 2) : TantQue/FinTantQue, Répéter/Jusqu'à, SortirDeBoucle, ←, Écrire.
 * Préserve F107 (TantQue continue tant que vraie, Répéter s'arrête quand vraie),
 * F111 (Syracuse entier strictement positif, non démontrée pour tous les entiers positifs),
 * F119 (progression entière qui diminue strictement vers une borne, contre-exemple divisé par deux).
 */

const exercises = require('./chapitre5-exercices');

const chapter = {
  template: 2,
  n: 5,
  title: 'Boucles : Tant-que et Répéter',
  short: 'Tant-que & Répéter',
  toc: 'Boucle Tant-que (équivalent TantQue), boucle Répéter…Jusqu’à, terminaison et boucle infinie, conjecture de Syracuse (complément : SortirDeBoucle).',
  time: '≈ 2 h 30 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Au chapitre 4, la boucle <code>Pour</code> supposait que l’on connaissait d’avance le nombre exact de tours. ' +
      'Mais comment redemander un mot de passe jusqu’à ce qu’il soit correct, compter les chiffres d’un entier inconnu ou additionner des termes jusqu’à dépasser un seuil ? ' +
      'On utilise alors une <strong>boucle conditionnelle</strong> : <code>Tant-que</code> (aussi écrite <code>TantQue</code>) ou <code>Répéter…Jusqu’à</code>.</p>',
    prereqs: [
      { ref: 'Ch.2 §3', notion: 'kw.div-mod', text: 'Tester une divisibilité avec <code>MOD</code> (ex. <code>n MOD 2 = 0</code>).' },
      { ref: 'Ch.3 §1', notion: 'concept.conditions', text: 'Écrire et combiner une condition booléenne (<code>=</code>, <code>≠</code>, <code>&lt;</code>, <code>ET</code>, <code>OU</code>).' },
      { ref: 'Ch.4 §1', notion: 'kw.pour', text: 'Reconnaître quand le nombre de tours est fixé d’avance (<code>Pour</code>) par opposition à une condition.' },
      { ref: 'Ch.4 §2', notion: 'concept.accumulateur', text: 'Initialiser un accumulateur ou un compteur avant d’entrer dans la boucle.' }
    ]
  },

  objectives: [
    { text: '<strong>écrire</strong> une boucle <code>Tant-que</code> lorsque le nombre de tours dépend d’une condition et peut être nul ;', covers: ['q1', 'q2', 'q8', 'algo-c5-e4', 'algo-c5-e6', 'algo-c5-e1', 'algo-c5-e2', 'algo-c2-e3'] },
    { text: '<strong>distinguer</strong> la condition de continuation de <code>Tant-que</code> et la condition d’arrêt de <code>Répéter…Jusqu’à</code> ;', covers: ['q1', 'q3', 'q4', 'q5', 'algo-c5-e4', 'algo-c5-e5', 'algo-c5-e7'] },
    { text: '<strong>justifier</strong> qu’une boucle se termine (variant entier décroissant) et diagnostiquer une boucle infinie (complément hors évaluation : <code>SortirDeBoucle</code>) ;', covers: ['q6', 'q7', 'algo-c5-e5'] },
    { text: '<strong>implémenter</strong> un algorithme à arrêt imprévisible comme la conjecture de Syracuse.', covers: ['q9', 'q10', 'algo-c5-e8', 'algo-c5-e3'] }
  ],

  blocks: [
    {
      title: 'La boucle Tant-que : tester avant d’entrer',
      notions: ['kw.tantque'],
      explanation:
        '<p>La boucle du support B1 <code>Tant-que condition faire … Fin-Tantque</code> (ou <code>Fin Tant-que</code>) évalue sa condition <strong>avant</strong> chaque tour. ' +
        'Elle <strong>continue tant que la condition est vraie</strong> et s’arrête dès qu’elle devient fausse. ' +
        'Si la condition est déjà fausse au départ, le corps s’exécute <strong>0 fois</strong>.</p>' +
        '<div class="pseudo">Algorithme Decompte<br>Variables compteur : Entier<br>Début<br>&nbsp;&nbsp;compteur ← 3<br>&nbsp;&nbsp;Tant-que compteur &gt; 0 faire<br>&nbsp;&nbsp;&nbsp;&nbsp;compteur ← compteur - 1<br>&nbsp;&nbsp;Fin-Tantque<br>&nbsp;&nbsp;Écrire(compteur)<br>Fin</div>' +
        '<div class="out">0</div>' +
        '<p><strong>Formes équivalentes acceptées.</strong> L’interpréteur accepte toutes les variantes : <code>Tant-que … faire … Fin-Tantque</code>, <code>Fin Tant-que</code>, <code>Fin-Tant-que</code>, <code>TantQue … Faire … FinTantQue</code> et <code>Tant que … Faire … Fin Tant que</code>.</p>' +
        '<p>Pour que la boucle avance, au moins une variable de la condition doit être <strong>initialisée avant <code>Tant-que</code></strong> et <strong>modifiée dans le corps</strong>.</p>',
      analogy:
        'passer les articles d’un panier en caisse : tant qu’il reste au moins un article dans le panier (<code>condition = VRAI</code>), on le scanne et on le retire ; si le panier est vide dès le départ, on ne scanne rien (0 tour).',
      worked: {
        title: 'tracer Decompte à partir de compteur = 3',
        steps: [
          { label: 'Départ', before: 'compteur = 3', after: '3 > 0 est VRAI → entrée dans le 1er tour.' },
          { label: 'Tours 1, 2, 3', before: 'compteur passe 3 → 2 → 1 → 0', after: 'À chaque tour, le test reste vrai jusqu’à ce que compteur atteigne 0.' },
          { label: 'Sortie', before: '0 > 0 est FAUX', after: 'Sortie de TantQue ; Écrire compteur affiche 0.' }
        ]
      },
      pitfall: {
        symptom: 'Oublier d’initialiser la variable testée avant <code>TantQue</code>, ou oublier de la modifier dans le corps.',
        correction: 'Avant d’écrire <code>TantQue</code>, posez l’état initial de la variable testée ; dans le corps, écrivez l’affectation qui la rapproche de la condition de sortie.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« <code>TantQue</code> teste AVANT : 0 tour possible, continue tant que VRAI. »',
      practice: ['algo-c5-e6', 'algo-c5-e1', 'algo-c5-e2', 'algo-c2-e3']
    },
    {
      title: 'La boucle Répéter…Jusqu’à : tester à la sortie',
      notions: ['kw.repeter'],
      explanation:
        '<p>La boucle <code>Répéter … Jusqu’à condition</code> exécute son corps <strong>d’abord</strong>, puis évalue la condition <strong>à la fin</strong> du tour : ' +
        'elle garantit donc <strong>au moins 1 exécution</strong>. Attention au sens du test (différence fondamentale avec <code>TantQue</code>) : ' +
        '<strong><code>TantQue</code> continue tant que sa condition est vraie, alors que <code>Répéter</code> s’arrête quand sa condition devient vraie</strong>.</p>' +
        '<div class="pseudo">Algorithme MenuValide<br>Variables choix : Entier<br>Début<br>&nbsp;&nbsp;Répéter<br>&nbsp;&nbsp;&nbsp;&nbsp;Écrire("Entrez 1 pour continuer : ")<br>&nbsp;&nbsp;&nbsp;&nbsp;Lire(choix)<br>&nbsp;&nbsp;Jusqu’à choix = 1<br>Fin</div>' +
        '<p>Si l’utilisateur saisit <code>3</code> puis <code>1</code>, la boucle tourne deux fois puis s’arrête dès que <code>choix = 1</code> devient vrai. S’il saisit <code>1</code> dès le début, la boucle tourne une seule fois.</p>',
      analogy:
        'goûter une soupe puis décider d’arrêter de saler : on goûte au moins une fois (corps exécuté en premier) et on répète l’opération <em>jusqu’à</em> ce que l’assaisonnement soit bon (arrêt quand vrai).',
      worked: {
        title: 'suivre MenuValide sur les entrées 3 puis 1',
        steps: [
          { label: 'Tour 1', before: 'Écrit le message, lit choix = 3', after: 'Test choix = 1 est FAUX → on continue.' },
          { label: 'Tour 2', before: 'Écrit le message, lit choix = 1', after: 'Test choix = 1 est VRAI → arrêt immédiat.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire la condition de continuation au lieu de la condition d’arrêt après <code>Jusqu’à</code> (ex. <code>Jusqu’à choix ≠ 1</code>).',
        correction: 'Relisez à voix haute : « Répéter … <em>jusqu’à</em> ce que <code>choix = 1</code> soit vrai ». La condition après <code>Jusqu’à</code> est l’exact opposé de celle d’un <code>TantQue</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« <code>TantQue</code> = continue si VRAI (≥ 0 tour) ; <code>Répéter…Jusqu’à</code> = s’arrête si VRAI (≥ 1 tour). »',
      practice: ['algo-c5-e4', 'algo-c5-e7']
    },
    {
      title: 'Terminaison, boucle infinie et SortirDeBoucle',
      notions: ['concept.terminaison', 'kw.sortir'],
      explanation:
        '<p>Un algorithme doit toujours être <strong>fini</strong> (Ch.1). Pour <strong>garantir l’arrêt</strong> d’une boucle <code>TantQue</code>, on vérifie qu’il existe une quantité <strong>entière</strong> (un <em>variant</em>) ' +
        'qui <strong>diminue strictement d’au moins 1</strong> à chaque tour tout en restant bornée inférieurement (par exemple <code>compteur &gt;= 0</code>).</p>' +
        '<p><strong>Contre-exemple :</strong> un réel strictement positif <strong>divisé par deux</strong> à chaque tour (<code>x ← x / 2</code> avec <code>TantQue x &gt; 0</code>) diminue à chaque étape, mais en mathématiques exactes il reste toujours strictement positif sans jamais atteindre zéro ($1, 1/2, 1/4, \\dots &gt; 0$). ' +
        'Une diminution réelle non bornée par un pas entier ne garantit donc pas l’arrêt.</p>' +
        '<p><strong>Complément (hors évaluation du support B1) — sortie anticipée :</strong> l’instruction <code>SortirDeBoucle</code> interrompt immédiatement la boucle la plus interne qui la contient (utile par exemple pour arrêter une recherche dès qu’un élément est trouvé, Ch.6). On ne l’emploie que dans une boucle.</p>',
      analogy:
        'descendre un escalier marche par marche : on part d’un nombre entier de marches et on en descend au moins une à chaque pas, donc on atteint forcément le rez-de-chaussée ; avancer à chaque pas de la moitié de la distance restante vers un mur ne vous ferait jamais le toucher en théorie.',
      worked: {
        title: 'prouver l’arrêt d’une boucle de déstockage (Tant-que stock > 0 faire)',
        steps: [
          { label: 'Quantité entière', before: 'stock = 8 au début (entier strictement positif)', after: 'Borne inférieure : 0.' },
          { label: 'Décroissance stricte', before: 'stock ← stock - 3 à chaque tour', after: 'Valeurs successives : 8 → 5 → 2 → -1 : stock diminue strictement de 3 (donc d’au moins 1) à chaque tour.' },
          { label: 'Conclusion', before: 'Entier borné en bas qui décroît strictement', after: 'La boucle atteint forcément stock <= 0 en un nombre fini d’étapes (3 tours).' }
        ]
      },
      pitfall: {
        symptom: 'Écrire une boucle dont la variable ne change pas ou part dans le mauvais sens (<code>x ← x + 1</code> dans <code>TantQue x &gt; 0</code>).',
        correction: 'Vérifiez sur un petit exemple (2 ou 3 tours) que la distance entière jusqu’à la borne de sortie diminue strictement à chaque itération.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Un entier qui baisse d’au moins 1 vers un plancher finit toujours par toucher le fond. »',
      practice: ['algo-c5-e5']
    },
    {
      title: 'Exemple complet : la conjecture de Syracuse',
      notions: ['concept.syracuse'],
      explanation:
        '<p>Partons d’un <strong>entier strictement positif</strong> $n \\ge 1$. Tant que $n \\neq 1$, si $n$ est pair on le remplace par $n \\text{ DIV } 2$, sinon par $3n + 1$. ' +
        'La <strong>conjecture de Syracuse</strong> affirme que l’on finit toujours par atteindre 1, mais cette terminaison n’est <strong>pas démontrée pour tous les entiers positifs</strong> à ce jour : ' +
        'c’est pourquoi l’on doit utiliser <code>TantQue</code> et rejeter toute entrée $\\le 0$.</p>' +
        '<div class="pseudo">Algorithme SyracuseComplet<br>Variable n, etapes : Entier<br>Début<br>&nbsp;&nbsp;Lire n<br>&nbsp;&nbsp;Si n &lt;= 0 Alors<br>&nbsp;&nbsp;&nbsp;&nbsp;Écrire "La valeur doit être strictement positive."<br>&nbsp;&nbsp;Sinon<br>&nbsp;&nbsp;&nbsp;&nbsp;etapes ← 0<br>&nbsp;&nbsp;&nbsp;&nbsp;TantQue n ≠ 1 Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Si n MOD 2 = 0 Alors<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;n ← n DIV 2<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sinon<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;n ← 3 * n + 1<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;FinSi<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;etapes ← etapes + 1<br>&nbsp;&nbsp;&nbsp;&nbsp;FinTantQue<br>&nbsp;&nbsp;&nbsp;&nbsp;Écrire etapes<br>&nbsp;&nbsp;FinSi<br>Fin</div>',
      analogy:
        'un vol en montagnes russes (on parle d’ailleurs de « temps de vol ») : l’altitude monte brutalement sur les impairs (<code>3n + 1</code>) puis redescend sur les pairs (<code>n DIV 2</code>), sans qu’aucune formule simple ne prédise la durée du trajet avant de le dérouler.',
      worked: {
        title: 'tracer SyracuseComplet pour n = 8 et pour n = 0',
        steps: [
          { label: 'Entrée invalide n = 0', before: '0 <= 0 est VRAI', after: 'Affiche "La valeur doit être strictement positive." sans entrer dans Tant-que.' },
          { label: 'Entrée n = 8', before: '8 → 4 → 2 → 1', after: '3 transitions : etapes = 3.' }
        ]
      },
      pitfall: {
        symptom: 'Lancer la boucle de Syracuse sur <code>n = 0</code> ou un entier négatif (pour 0, 0 MOD 2 = 0 laisse n = 0 indéfiniment : boucle infinie !).',
        correction: 'Vérifiez toujours la précondition <code>n &gt;= 1</code> (entier strictement positif) avant d’entrer dans la boucle.',
        source: 'comportement standard de la suite de Syracuse'
      },
      mnemonic: '« Syracuse : entier strictement positif (<code>n &gt;= 1</code>) ; pair → <code>DIV 2</code>, impair → <code>3n + 1</code> ; terminaison conjecturée, non démontrée. »',
      practice: ['algo-c5-e8', 'algo-c5-e3']
    }
  ],

  memo: {
    items: [
      { term: 'Tant-que', line: 'Test AVANT : continue tant que la condition est VRAIE ; 0 tour possible (équivalents : TantQue…FinTantQue, Fin Tant-que).', example: 'Tant-que n > 0 faire … Fin-Tantque' },
      { term: 'Répéter…Jusqu’à', line: 'Test APRÈS : s’arrête quand la condition devient VRAIE ; au moins 1 tour.', example: 'Répéter Lire x Jusqu’à x >= 0' },
      { term: 'Terminaison', line: 'Garantie par un entier borné en bas qui diminue strictement d’au moins 1 par tour.', example: 'n ← n - 1 vers 0 (pas x / 2 réel)' },
      { term: 'SortirDeBoucle (complément)', line: 'Complément hors évaluation : quitte immédiatement la boucle englobante la plus proche.', example: 'Si trouve Alors SortirDeBoucle Fin-Si' },
      { term: 'Syracuse', line: 'Entier strictement positif ; pair → DIV 2, impair → 3n + 1 ; conjecture non démontrée.', example: '6 → 8 étapes ; 4 → 2 étapes' }
    ],
    pitfalls: [
      'Inverser la condition de Jusqu’à : Jusqu’à exprime l’ARRÊT, pas la continuation.',
      'Oublier de modifier la variable testée dans TantQue provoque une boucle infinie.',
      'Lancer Syracuse avec n = 0 ou n < 0 entre dans une boucle infinie ou un cycle négatif.'
    ]
  },

  questions: [
    {
      stem: 'Quelle est la différence de comportement entre TantQue et Répéter…Jusqu’à ?',
      opts: [
        'TantQue continue si vrai (≥ 0 tour) ; Répéter s’arrête si vrai (≥ 1 tour)',
        'TantQue tourne toujours au moins une fois tandis que Répéter peut ne faire aucun tour',
        'Les deux structures s’arrêtent exactement lorsque leur condition devient fausse au dernier test',
        'Répéter…Jusqu’à ne s’utilise que lorsque le nombre exact de tours est fixé avant d’entrer'
      ],
      answer: 0,
      exp: 'TantQue teste en entrée (continuation si vrai) ; Répéter teste en sortie (arrêt si vrai, donc au moins un tour).',
      refutations: {
        '1': 'C’est l’inverse : Répéter exécute son corps avant le premier test, pas TantQue.',
        '2': 'Répéter…Jusqu’à s’arrête quand la condition devient VRAIE, pas fausse.',
        '3': 'Un nombre de tours fixé d’avance relève de Pour, pas de Répéter.'
      },
      notions: ['kw.tantque', 'kw.repeter']
    },
    {
      stem: 'Dans TantQue x < 0 Faire x ← x + 1 FinTantQue, combien de tours sont faits si x vaut 5 au départ ?',
      opts: ['5 tours', '0 tour', '1 tour', 'Une boucle infinie'],
      answer: 1,
      exp: '5 < 0 est faux dès le premier test avant l’entrée : le corps ne s’exécute aucune fois.',
      refutations: {
        '0': 'La condition est fausse au départ, la boucle n’entre pas.',
        '2': 'TantQue teste avant le corps : il n’exécute pas de premier tour si la condition est fausse.',
        '3': 'La condition étant fausse immédiatement, la boucle se termine aussitôt.'
      },
      notions: ['kw.tantque']
    },
    {
      stem: 'On veut relire une note tant qu’elle n’est pas comprise entre 0 et 20. Quelle condition d’arrêt placer après Jusqu’à dans Répéter Lire(note) Jusqu’à … ?',
      opts: [
        'Hors plage par OU : note < 0 OU note > 20',
        'Condition impossible : note < 0 ET note > 20',
        'Plage valide incluse : note >= 0 ET note <= 20',
        'Disjonction toujours vraie : note >= 0 OU note <= 20'
      ],
      answer: 2,
      exp: 'Jusqu’à attend la condition d’arrêt (note valide), soit note >= 0 ET note <= 20.',
      refutations: {
        '0': 'C’est la condition de continuation (note invalide) : la boucle s’arrêterait sur une mauvaise note !',
        '1': 'Aucun nombre n’est à la fois < 0 et > 20 : la boucle ne s’arrêterait jamais.',
        '3': 'Tout nombre réel ou entier est soit >= 0 soit <= 20 : la boucle s’arrêterait même sur -5 ou 30.'
      },
      notions: ['kw.repeter']
    },
    {
      stem: 'Combien de fois au minimum le corps d’une boucle Répéter…Jusqu’à s’exécute-t-il ?',
      opts: ['Zéro fois', 'Deux fois', 'Autant que la valeur de départ', 'Une fois'],
      answer: 3,
      exp: 'La condition n’est évaluée qu’après la première exécution du corps : au moins 1 tour est garanti.',
      refutations: {
        '0': 'Zéro tour est possible avec TantQue ou Pour, jamais avec Répéter…Jusqu’à.',
        '1': 'Si la condition est vraie dès la fin du 1er tour, la boucle s’arrête après un seul tour.',
        '2': 'Répéter ne possède pas de compteur automatique lié à une valeur de départ.'
      },
      notions: ['kw.repeter']
    },
    {
      stem: 'Avec choix = 1 dès la première saisie dans Répéter Écrire "Entrez 1" ; Lire choix Jusqu’à choix = 1, combien de fois le message s’affiche-t-il ?',
      opts: ['1 fois', '0 fois', '2 fois', 'Indéfiniment'],
      answer: 0,
      exp: 'Le corps s’exécute une fois, lit 1, puis choix = 1 vaut VRAI et arrête la boucle.',
      refutations: {
        '1': 'Le test a lieu après le corps, donc le premier affichage a toujours lieu.',
        '2': 'La condition d’arrêt étant vraie dès le 1er tour, il n’y a pas de second tour.',
        '3': 'choix = 1 est vrai dès la première lecture, donc la boucle s’arrête tout de suite.'
      },
      notions: ['kw.repeter']
    },
    {
      stem: 'Quelle propriété garantit l’arrêt de la boucle TantQue compteur > 0 Faire … FinTantQue ?',
      opts: [
        'Diviser un réel positif par 2 à chaque tour tant qu’il reste > 0',
        'Faire diminuer un entier d’au moins 1 à chaque tour vers la borne 0',
        'Écrire compteur à chaque tour avec Écrire(compteur)',
        'Vérifier que compteur est pair au départ'
      ],
      answer: 1,
      exp: 'Un entier borné inférieurement par 0 qui diminue strictement d’au moins 1 à chaque tour atteint forcément 0 en un nombre fini d’étapes.',
      refutations: {
        '0': 'En mathématiques exactes, diviser un réel positif par 2 reste toujours > 0 et ne prouve pas la terminaison.',
        '2': 'Écrire une variable ne la modifie pas et ne fait pas progresser vers l’arrêt.',
        '3': 'La parité initiale ne garantit pas que compteur diminue.'
      },
      notions: ['concept.terminaison']
    },
    {
      stem: 'Que produit x ← 1 ; TantQue x > 0 Faire x ← x + 1 FinTantQue ?',
      opts: [
        'Elle s’arrête quand x atteint 10',
        'Elle ne fait aucun tour',
        'Une boucle infinie car x reste toujours strictement positif',
        'Une erreur avant le premier tour'
      ],
      answer: 2,
      exp: 'x part de 1 et augmente à chaque tour (2, 3, 4…) : x > 0 reste toujours vrai.',
      refutations: {
        '0': 'La condition ne mentionne aucune limite à 10.',
        '1': 'Au départ 1 > 0 est vrai, donc la boucle entre bien dans son corps.',
        '3': 'Toutes les instructions sont syntaxiquement valides ; le défaut est une non-terminaison.'
      },
      notions: ['concept.terminaison', 'kw.tantque']
    },
    {
      stem: 'Quand choisit-on une boucle Tant-que plutôt qu’une boucle Pour ?',
      opts: [
        'Lorsqu’on connaît exactement le nombre de tours avant d’entrer',
        'Uniquement pour calculer la somme des n premiers entiers',
        'Pour garantir au moins une exécution même si la condition est fausse',
        'Quand l’arrêt dépend d’une condition et que zéro tour reste possible'
      ],
      answer: 3,
      exp: 'Tant-que s’emploie quand le nombre d’itérations n’est pas fixé d’avance mais piloté par une condition testée avant chaque tour (0 tour possible).',
      refutations: {
        '0': 'Lorsque le nombre de tours est connu avant d’entrer dans la boucle, la boucle Pour est la structure adaptée.',
        '1': 'La somme des n premiers entiers a un nombre de tours connu (n) : on la calcule naturellement avec Pour.',
        '2': 'Garantir au moins une exécution relève de Répéter…Jusqu’à, pas de Tant-que qui teste avant le corps.'
      },
      notions: ['kw.tantque']
    },
    {
      stem: 'À propos de la conjecture de Syracuse, quelle affirmation est exacte ?',
      opts: [
        'Son arrêt n’est pas démontré pour tous les entiers positifs',
        'Elle fonctionne aussi pour n = 0 et atteint directement 1 en une seule étape',
        'Le nombre total d’étapes pour atteindre 1 vaut toujours la moitié de n',
        'Elle s’écrit systématiquement avec une boucle Pour de 1 à n bornes comprises'
      ],
      answer: 0,
      exp: 'Malgré les vérifications informatiques jusqu’à de très grands nombres, aucune preuve générale n’existe encore pour tous les entiers positifs.',
      refutations: {
        '1': 'Pour n = 0, 0 est pair et sa moitié reste 0 : la boucle tourne à l’infini sans jamais atteindre 1.',
        '2': 'Pour n = 27, il faut 111 étapes, bien au-delà de la moitié de 27.',
        '3': 'Le nombre d’étapes n’étant pas connu d’avance, il faut Tant-que, pas Pour.'
      },
      notions: ['concept.syracuse']
    },
    {
      stem: 'Dans la suite de Syracuse, partant de n = 6, quelle est la valeur après deux étapes ?',
      opts: ['16', '10', '3', '5'],
      answer: 1,
      exp: 'Étape 1 : 6 est pair → 6 / 2 = 3. Étape 2 : 3 est impair → 3 × 3 + 1 = 10.',
      refutations: {
        '0': '16 arrive à la 4e étape (6 → 3 → 10 → 5 → 16).',
        '2': '3 est la valeur après 1 seule étape, pas après 2.',
        '3': '5 arrive à la 3e étape (la moitié de 10 vaut 5).'
      },
      notions: ['concept.syracuse']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez les blocs 1 et 2 : sens opposé de la condition entre TantQue et Répéter…Jusqu’à.' },
    { cls: 'mid', text: '50–69 % — Revoyez la preuve de terminaison (entier qui décroît d’au moins 1) et refaites les exercices guidés.' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez le cas limite n = 0 sur CompterChiffres et SommeSeuil.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise recherchée — passez au chapitre 6 « Tableaux à une dimension ».' }
  ],

  flashcards: [
    { q: 'Différence clé entre TantQue et Répéter…Jusqu’à ?', a: 'TantQue teste avant (≥ 0 tour, continue tant que VRAI) ; Répéter teste après (≥ 1 tour, s’arrête quand VRAI).' },
    { q: 'Comment garantir la terminaison d’une boucle TantQue ?', a: 'Montrer qu’un entier borné inférieurement progresse strictement (diminue d’au moins 1) vers la borne d’arrêt à chaque tour.' },
    { q: 'Syracuse : que fait-on et quelle est sa limite ?', a: 'Pour un entier strictement positif n ≥ 1 : pair → n DIV 2, impair → 3n + 1 jusqu’à 1 ; c’est une conjecture (arrêt non démontré en général).' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
