'use strict';

/**
 * Chapitre 3 de « Algorithmique B1 » au gabarit V2 (Vague 2).
 * Notation du cours uniquement (Décision 2) : Si/Alors/Sinon Si/Sinon/FinSi, Selon/Faire/FinSelon,
 * ET, OU, NON, ←, Écrire. Préserve F110 (0 ou 1 branche selon Sinon) et F109 (max de 3, première égalité).
 */

const exercises = require('./chapitre3-exercices');

const chapter = {
  template: 2,
  n: 3,
  title: 'Conditions (test alternatif)',
  short: 'Conditions',
  toc: 'Test alternatif simple et double (Si/Sinon), chaînes Sinon Si, choix multiple Selon et opérateurs logiques ET, OU, NON.',
  time: '≈ 2 h 30 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Jusqu’ici, tous nos algorithmes exécutaient toutes leurs instructions du haut vers le bas, sans jamais choisir. ' +
      'Pour décider si un étudiant est <em>Admis</em>, au <em>Rattrapage</em> ou <em>Ajourné</em>, ou si une année est <em>bissextile</em>, ' +
      'un algorithme doit tester une <strong>condition booléenne</strong> et emprunter uniquement le chemin adapté.</p>',
    prereqs: [
      { ref: 'Ch.2 §1', notion: 'kw.booleen', text: 'Une condition produit un <code>Booléen</code> : <code>VRAI</code> ou <code>FAUX</code>.' },
      { ref: 'Ch.2 §3', notion: 'kw.div-mod', text: '<code>MOD</code> permet de tester la divisibilité (ex. <code>n MOD 2 = 0</code> pour un nombre pair).' }
    ]
  },

  objectives: [
    { text: '<strong>écrire</strong> un test alternatif simple (<code>Si…Alors…Fin-Si</code>) et double (<code>Si…Alors…Sinon…Fin-Si</code>) ;', covers: ['q5', 'q7', 'q9', 'algo-c3-e6', 'algo-c3-e2'] },
    { text: '<strong>enchaîner</strong> plusieurs seuils avec <code>Sinon Si</code> en prouvant qu’au plus une branche s’exécute ;', covers: ['q1', 'q2', 'q3', 'algo-c3-e5', 'algo-c3-e1'] },
    { text: '<strong>reconnaître</strong> le complément hors évaluation <code>Selon…Faire…FinSelon</code> pour des valeurs discrètes ;', covers: ['algo-c3-e5', 'algo-c3-e7'] },
    { text: '<strong>combiner</strong> des conditions avec <code>ET</code>, <code>OU</code>, <code>NON</code> en respectant leur priorité.', covers: ['q4', 'q6', 'q8', 'q10', 'algo-c3-e4', 'algo-c3-e3', 'algo-c3-e8'] }
  ],

  blocks: [
    {
      title: 'Le test alternatif simple et double (Si…Alors…Sinon…Fin-Si)',
      notions: ['kw.si', 'concept.conditions'],
      explanation:
        '<p>Une <strong>condition</strong> compare deux valeurs avec <code>=</code>, <code>≠</code> (ou <code>&lt;&gt;</code>), <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code> ' +
        'et renvoie <code>VRAI</code> ou <code>FAUX</code>. Le <strong>test alternatif simple</strong> n’exécute son bloc que si la condition est vraie ; ' +
        'le <strong>test alternatif double</strong> ajoute une branche <code>Sinon</code> exécutée quand la condition est fausse. Dans le support B1, le bloc se ferme par <code>Fin-Si</code> (ou <code>Fin si</code>).</p>' +
        '<div class="pseudo">Algorithme Parite<br>Variables n : Entier<br>Début<br>&nbsp;&nbsp;Lire(n)<br>&nbsp;&nbsp;Si n MOD 2 = 0 Alors<br>&nbsp;&nbsp;&nbsp;&nbsp;Écrire("pair")<br>&nbsp;&nbsp;Sinon<br>&nbsp;&nbsp;&nbsp;&nbsp;Écrire("impair")<br>&nbsp;&nbsp;Fin-Si<br>Fin</div>' +
        '<p><strong>Formes équivalentes acceptées.</strong> L’interpréteur accepte indifféremment <code>Fin-Si</code>, <code>FinSi</code> et <code>Fin Si</code>. ' +
        'Quand une branche ne contient qu’une seule instruction, la forme courte en ligne est aussi acceptée : ' +
        '<code>Si x &gt; 0 Alors Écrire("positif")</code> (dès qu’il y a plusieurs instructions ou des tests imbriqués, la forme en bloc avec <code>Fin-Si</code> évite toute ambiguïté).</p>',
      analogy:
        'un aiguillage de train : le capteur vérifie une condition (voie libre ou occupée) et dirige le train sur une seule des deux voies, jamais sur les deux à la fois.',
      worked: {
        title: 'trouver le maximum de trois entiers en gardant la première position',
        steps: [
          { label: 'Initialisation', before: 'a = 5, b = 5, c = 1', after: 'maximum ← 5, position ← 1' },
          { label: 'Test de b (strict >)', before: '5 > 5 est FAUX', after: 'maximum reste 5, position reste 1 (première occurrence préservée)' },
          { label: 'Test de c', before: '1 > 5 est FAUX', after: 'Résultat : Max : 5 (position 1)' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>=</code> au lieu de <code>←</code> pour modifier une variable, ou utiliser <code>&gt;=</code> au lieu de <code>&gt;</code> quand l’énoncé demande la première position en cas d’égalité.',
        correction: '<code>←</code> affecte une valeur ; <code>=</code> compare deux valeurs dans une condition. Une comparaison stricte <code>&gt;</code> ne remplace le maximum que si le nouveau candidat est strictement plus grand.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« <code>←</code> range, <code>=</code> compare ; <code>FinSi</code> ferme toujours un bloc <code>Si</code>. »',
      practice: ['algo-c3-e6', 'algo-c3-e2']
    },
    {
      title: 'Enchaîner plusieurs cas : Sinon Si',
      notions: ['kw.sinonsi'],
      explanation:
        '<p>Quand il y a plus de deux issues mutuellement exclusives (par exemple <em>Admis</em>, <em>Rattrapage</em>, <em>Ajourné</em>), on utilise <code>Sinon Si</code> :</p>' +
        '<div class="pseudo">Algorithme Verdict<br>Variables note : Entier<br>Début<br>&nbsp;&nbsp;Lire(note)<br>&nbsp;&nbsp;Si note &gt;= 10 Alors<br>&nbsp;&nbsp;&nbsp;&nbsp;Écrire("Admis")<br>&nbsp;&nbsp;Sinon Si note &gt;= 8 Alors<br>&nbsp;&nbsp;&nbsp;&nbsp;Écrire("Rattrapage")<br>&nbsp;&nbsp;Sinon<br>&nbsp;&nbsp;&nbsp;&nbsp;Écrire("Ajourné")<br>&nbsp;&nbsp;Fin-Si<br>Fin</div>' +
        '<p><strong>Règle fondamentale :</strong> dans une chaîne <code>Si … Sinon Si … Sinon</code>, les conditions sont testées dans l’ordre du haut vers le bas et <strong>au maximum une seule branche s’exécute</strong> (la première dont la condition vaut <code>VRAI</code>). ' +
        'S’il n’y a <strong>pas de <code>Sinon</code></strong> et que toutes les conditions sont fausses, <strong>aucune branche ne s’exécute</strong> (zéro branche) et l’exécution continue directement après <code>FinSi</code>.</p>',
      analogy:
        'des tamis empilés du plus gros (mailles les plus larges en haut) au plus fin (en bas) : les plus gros objets sont retenus en premier, et seuls les autres descendent vers les étages suivants.',
      worked: {
        title: 'classer une température (seuils 30 °C puis 20 °C) pour 32, 24 et 13',
        steps: [
          { label: 'temp = 32', before: '32 >= 30 est VRAI', after: 'Écrit "Canicule" et saute directement après Fin-Si.' },
          { label: 'temp = 24', before: '24 >= 30 est FAUX ; 24 >= 20 est VRAI', after: 'Écrit "Doux" et saute après Fin-Si.' },
          { label: 'temp = 13', before: '13 >= 30 FAUX ; 13 >= 20 FAUX → Sinon', after: 'Écrit "Frais".' }
        ]
      },
      pitfall: {
        symptom: 'Tester les seuils dans le mauvais ordre : <code>Si note &gt;= 8</code> avant <code>Sinon Si note &gt;= 10</code>.',
        correction: 'Pour <code>note = 15</code>, <code>15 &gt;= 8</code> est vrai dès la première ligne : l’étudiant serait envoyé au rattrapage ! Placez toujours le seuil le plus exigeant en premier.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Du plus strict au plus large ; première condition vraie gagnante ; sans <code>Sinon</code>, zéro branche peut s’exécuter. »',
      practice: ['algo-c3-e1']
    },
    {
      title: 'Complément (hors évaluation) : le choix multiple Selon…Faire…FinSelon',
      notions: ['kw.selon'],
      explanation:
        '<p><strong>Complément (hors évaluation du support B1).</strong> Lorsque l’on teste l’égalité d’<strong>une seule variable</strong> contre une liste de valeurs fixes (un menu 1..4, un numéro de jour 1..7), la structure <code>Selon</code> est plus lisible qu’une suite de <code>Sinon Si</code> :</p>' +
        '<div class="pseudo">Algorithme Menu<br>Variable choix : Entier<br>Début<br>&nbsp;&nbsp;Lire choix<br>&nbsp;&nbsp;Selon choix Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;1 : Écrire "Ouvrir"<br>&nbsp;&nbsp;&nbsp;&nbsp;2 : Écrire "Enregistrer"<br>&nbsp;&nbsp;&nbsp;&nbsp;Sinon : Écrire "Choix inconnu"<br>&nbsp;&nbsp;FinSelon<br>Fin</div>' +
        '<p>Seul le cas correspondant à la valeur de <code>choix</code> s’exécute ; si aucun cas ne correspond, la branche <code>Sinon :</code> prend le relais (et s’il n’y a pas de <code>Sinon</code>, rien ne s’exécute). ' +
        'En revanche, pour des intervalles comme <code>note &gt;= 10</code> ou des conditions sur plusieurs variables, on garde <code>Si / Sinon Si</code>.</p>',
      analogy:
        'un panneau de boutons d’ascenseur : chaque numéro mène directement à un étage précis, sans poser une question par étage.',
      worked: {
        title: 'suivre un aiguillage Selon sur choix = 2 puis choix = 9',
        steps: [
          { label: 'choix = 2', before: 'Aiguille directement sur le cas 2', after: 'Écrit "Enregistrer" et sort à FinSelon.' },
          { label: 'choix = 9', before: 'Aucun cas ne correspond à 9', after: 'Exécute Sinon : écrit "Choix inconnu".' }
        ]
      },
      pitfall: {
        symptom: 'Oublier la branche <code>Sinon :</code> dans un <code>Selon</code>, ou tenter d’y écrire une inégalité sur deux variables.',
        correction: 'Prévoyez toujours un cas <code>Sinon :</code> pour gérer une saisie hors plage. Utilisez <code>Si / Sinon Si</code> pour les inégalités et conditions composées.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Valeurs fixes d’une même variable → <code>Selon</code> ; intervalles ou plusieurs variables → <code>Si / Sinon Si</code>. »',
      practice: ['algo-c3-e5', 'algo-c3-e7']
    },
    {
      title: 'Conditions composées : ET, OU, NON',
      notions: ['concept.operateurs-logiques'],
      explanation:
        '<p>Les <strong>opérateurs logiques</strong> combinent des conditions booléennes :</p>' +
        '<table><tr><th>A</th><th>B</th><th>A ET B</th><th>A OU B</th><th>NON A</th></tr>' +
        '<tr><td>VRAI</td><td>VRAI</td><td>VRAI</td><td>VRAI</td><td>FAUX</td></tr>' +
        '<tr><td>VRAI</td><td>FAUX</td><td>FAUX</td><td>VRAI</td><td>FAUX</td></tr>' +
        '<tr><td>FAUX</td><td>VRAI</td><td>FAUX</td><td>VRAI</td><td>VRAI</td></tr>' +
        '<tr><td>FAUX</td><td>FAUX</td><td>FAUX</td><td>FAUX</td><td>VRAI</td></tr></table>' +
        '<p><strong>Priorité logique :</strong> <code>NON</code> est prioritaire sur <code>ET</code>, qui est prioritaire sur <code>OU</code>. ' +
        'Dès qu’une expression mélange <code>ET</code> et <code>OU</code> (comme la règle d’une année bissextile : ' +
        '<code>(annee MOD 4 = 0 ET annee MOD 100 ≠ 0) OU (annee MOD 400 = 0)</code>), ajoutez des <strong>parenthèses</strong> pour rendre la lecture sans ambiguïté.</p>',
      analogy:
        'deux serrures sur une porte : <code>ET</code> = deux serrures en série (il faut les deux clés) ; <code>OU</code> = deux portes côte à côte (une seule clé suffit) ; <code>NON</code> = inverser l’état ouvert/fermé.',
      worked: {
        title: 'évaluer (badge = VRAI ET NON bloque) OU invite = VRAI',
        steps: [
          { label: 'badge = VRAI, bloque = VRAI, invite = FAUX', before: 'NON bloque vaut FAUX, donc VRAI ET FAUX vaut FAUX', after: 'FAUX OU FAUX = FAUX → accès refusé.' },
          { label: 'badge = FAUX, bloque = VRAI, invite = VRAI', before: 'Le premier terme vaut FAUX, mais invite vaut VRAI', after: 'FAUX OU VRAI = VRAI → accès autorisé.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>8 &lt;= note &lt;= 10</code> ou <code>note = 8 OU 9</code> comme en français courant.',
        correction: 'Chaque comparaison doit être complète et reliée par un opérateur logique : écrivez <code>note &gt;= 8 ET note &lt;= 10</code> et <code>note = 8 OU note = 9</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Priorité <code>NON</code> &gt; <code>ET</code> &gt; <code>OU</code> ; en mélangeant <code>ET</code> et <code>OU</code>, parenthésez toujours. »',
      practice: ['algo-c3-e4']
    }
  ],

  memo: {
    items: [
      { term: 'Si / Sinon', line: 'Exécute un bloc si la condition vaut VRAI, l’autre (Sinon) si elle vaut FAUX (Fin-Si ou FinSi / Fin Si).', example: 'Si n MOD 2 = 0 Alors … Fin-Si' },
      { term: 'Sinon Si', line: 'Chaîne exclusive : au plus 1 branche tourne (0 sans Sinon). Seuils du plus strict au plus large.', example: 'Si n >= 10 … Sinon Si n >= 8 …' },
      { term: 'Selon (complément)', line: 'Complément hors évaluation : choix multiple sur les valeurs exactes d’une même variable.', example: 'Selon jour Faire 1 : … FinSelon' },
      { term: 'ET / OU / NON', line: 'ET : tout vrai ; OU : au moins un vrai ; NON : inverse. Priorité NON > ET > OU.', example: '(a ET b) OU c' },
      { term: 'Bissextile', line: '(annee MOD 4 = 0 ET annee MOD 100 ≠ 0) OU (annee MOD 400 = 0).', example: '1900 ordinaire, 2000 bissextile' }
    ],
    pitfalls: [
      'Ne jamais écrire 8 <= note <= 10 ni note = 8 OU 9 : répétez la variable.',
      'Dans Sinon Si, tester >= 8 avant >= 10 capture 15 dans la mauvaise branche.',
      'Pour garder la première occurrence d’un maximum en cas d’égalité, utilisez > strict.'
    ]
  },

  questions: [
    {
      stem: 'Au maximum, combien de branches peuvent s’exécuter dans une structure Si … Sinon Si … Sinon ?',
      opts: [
        'Une seule (ou aucune sans Sinon)',
        'Autant de branches qu’il y a de conditions vraies dans toute la chaîne',
        'Toujours deux branches : la première condition vraie puis la branche Sinon',
        'Toutes les branches situées juste après la première condition vraie'
      ],
      answer: 0,
      exp: 'Les branches sont mutuellement exclusives : seule la première condition vraie s’exécute (et aucune s’il n’y a pas de Sinon et que tout est faux).',
      refutations: {
        '1': 'Dès qu’une condition est vraie, les Sinon Si suivants ne sont plus évalués.',
        '2': 'La branche Sinon ne s’exécute que si toutes les conditions précédentes sont fausses.',
        '3': 'À la fin de la branche exécutée, l’algorithme saute directement après FinSi.'
      },
      notions: ['kw.si', 'kw.sinonsi']
    },
    {
      stem: 'Avec x ← 0, qu’affiche : Si x > 2 Alors Écrire "A" Sinon Si x > 1 Alors Écrire "B" FinSi ; Écrire "fin" ?',
      opts: ['A puis fin', 'fin seulement', 'B puis fin', 'Rien du tout'],
      answer: 1,
      exp: '0 > 2 est faux et 0 > 1 est faux : sans Sinon, aucune branche ne s’exécute ; seul Écrire "fin" après FinSi affiche fin.',
      refutations: {
        '0': '0 > 2 est faux, donc "A" ne s’affiche pas.',
        '2': '0 > 1 est faux, donc "B" ne s’affiche pas.',
        '3': 'L’instruction Écrire "fin" est placée après FinSi : elle s’exécute dans tous les cas.'
      },
      notions: ['kw.si', 'kw.sinonsi']
    },
    {
      stem: 'Dans Si note >= 8 Alors Écrire "Rattrapage" Sinon Si note >= 10 Alors Écrire "Admis" FinSi, qu’obtient note = 14 ?',
      opts: ['Admis', 'Rattrapage puis Admis', 'Rattrapage', 'Une erreur de syntaxe'],
      answer: 2,
      exp: '14 >= 8 est testé en premier et vaut VRAI : la branche Rattrapage est prise et note >= 10 n’est jamais testé.',
      refutations: {
        '0': 'La condition note >= 10 arrive trop tard : 14 a déjà satisfait note >= 8.',
        '1': 'Une chaîne Si / Sinon Si n’exécute jamais deux branches à la fois.',
        '3': 'La syntaxe est parfaitement valide ; c’est une erreur de logique dans l’ordre des seuils.'
      },
      notions: ['kw.sinonsi']
    },
    {
      stem: 'Quelle écriture exprime correctement « n est compris entre 10 et 20 inclus » ?',
      opts: [
        'Disjonction large : n >= 10 OU n <= 20',
        'Chaîne incomplète : 10 <= n ET <= 20',
        'Bornes strictes : n > 10 ET n < 20',
        'Conjonction inclusive : n >= 10 ET n <= 20'
      ],
      answer: 3,
      exp: 'Les deux bornes doivent être vérifiées ensemble (ET) et incluses (>= et <=), en répétant la variable n.',
      refutations: {
        '0': 'Avec OU, n’importe quel nombre (comme 5 ou 100) satisferait au moins une des deux inégalités.',
        '1': 'La seconde comparaison <= 20 n’a pas de membre gauche : il faut répéter n.',
        '2': 'Les inégalités strictes > et < excluent les bornes 10 et 20.'
      },
      notions: ['concept.conditions', 'concept.operateurs-logiques']
    },
    {
      stem: 'Quelle différence sépare un test alternatif simple d’un test alternatif double ?',
      opts: [
        'Le test double ajoute une branche Sinon pour le cas faux',
        'Un test simple exige obligatoirement deux blocs Fin-Si',
        'La forme simple s’écrit uniquement avec des entiers pairs',
        'Chaque test double exécute toujours ses deux blocs à la suite'
      ],
      answer: 0,
      exp: 'Un test simple n’a qu’une branche Alors (ignorée si la condition est fausse), alors qu’un test double ajoute une branche Sinon exécutée lorsque la condition vaut FAUX.',
      refutations: {
        '1': 'Un test simple comme un test double se ferme par un seul Fin-Si (ou FinSi).',
        '2': 'Un test alternatif simple accepte n’importe quelle condition booléenne, pas seulement des entiers pairs.',
        '3': 'Dans un test double, une seule des deux branches (Alors ou Sinon) s’exécute, jamais les deux.'
      },
      notions: ['kw.si', 'concept.conditions']
    },
    {
      stem: 'Que vaut l’expression (FAUX ET VRAI) OU (NON FAUX) ?',
      opts: ['FAUX', 'VRAI', '0', 'Une erreur'],
      answer: 1,
      exp: 'FAUX ET VRAI vaut FAUX ; NON FAUX vaut VRAI ; enfin FAUX OU VRAI vaut VRAI.',
      refutations: {
        '0': 'OU vaut VRAI dès que l’un de ses deux côtés (ici NON FAUX) vaut VRAI.',
        '2': 'Un opérateur logique renvoie un Booléen (VRAI ou FAUX), pas un entier.',
        '3': 'Tous les opérandes sont booléens : l’expression est parfaitement valide.'
      },
      notions: ['concept.operateurs-logiques']
    },
    {
      stem: 'Afin de trouver le maximum de a, b, c en gardant la première position lors d’une égalité, quel opérateur de comparaison utiliser entre b et maximum ?',
      opts: ['Supérieur ou égal (>=)', 'Égalité (=)', 'Supérieur strict (>)', 'Différent (≠)'],
      answer: 2,
      exp: 'Avec > strict, si b est égal au maximum courant, la position initiale est conservée.',
      refutations: {
        '0': 'Avec >=, une égalité écraserait la première position par 2.',
        '1': 'Tester = ne mettrait jamais à jour le maximum quand b est plus grand.',
        '3': 'Tester ≠ remplacerait le maximum même lorsque b est plus petit.'
      },
      notions: ['kw.si', 'concept.conditions']
    },
    {
      stem: 'Pourquoi l’année 1900 n’est-elle pas bissextile d’après la règle du calendrier ?',
      opts: [
        'Aucun multiple de 4 ne vaut 1900',
        'Son reste modulo 400 vaut 0 mais pas modulo 4',
        'Sa division par 2 laisse un reste égal à 1',
        'Elle est divisible par 100 sans être divisible par 400'
      ],
      answer: 3,
      exp: '1900 est divisible par 4 et par 100, mais 1900 MOD 400 = 300 ≠ 0 : les deux côtés du OU valent FAUX.',
      refutations: {
        '0': '1900 = 4 × 475 : 1900 est bien divisible par 4.',
        '1': '1900 n’est pas divisible par 400 (1900 = 4 × 400 + 300).',
        '2': '1900 est pair : 1900 MOD 2 = 0.'
      },
      notions: ['concept.operateurs-logiques']
    },
    {
      stem: 'Dans un test alternatif, quelle est la différence entre = et ← ?',
      opts: [
        'Le signe = compare deux valeurs ; la flèche ← affecte',
        'Une flèche ← teste une égalité dans une condition Si',
        'Ces deux symboles sont strictement interchangeables partout',
        'Seule la flèche ← s’utilise à l’intérieur d’un bloc Fin-Si'
      ],
      answer: 0,
      exp: 'En pseudo-code, = sert à comparer deux valeurs dans une condition (renvoie VRAI ou FAUX), tandis que ← range une nouvelle valeur dans une variable.',
      refutations: {
        '1': 'La flèche ← est réservée à l’affectation ; dans une condition Si, l’égalité se teste avec =.',
        '2': 'Les confondre inverse test logique et modification de variable : chaque symbole a un rôle distinct.',
        '3': 'On peut parfaitement écrire d’autres tests Si (avec =) à l’intérieur d’un bloc Si…Fin-Si.'
      },
      notions: ['kw.si', 'concept.conditions']
    },
    {
      stem: 'Quelle est la priorité des trois opérateurs logiques du plus prioritaire au moins prioritaire ?',
      opts: [
        'OU, puis ET, puis NON',
        'NON, puis ET, puis OU',
        'ET, puis OU, puis NON',
        'Ils ont tous la même priorité de droite à gauche'
      ],
      answer: 1,
      exp: 'NON s’applique en premier, puis ET, puis OU ; les parenthèses restent recommandées dès que ET et OU se mélangent.',
      refutations: {
        '0': 'C’est l’ordre inverse : NON est le plus prioritaire et OU le moins prioritaire.',
        '2': 'NON s’applique avant ET et OU, pas en dernier.',
        '3': 'Leurs priorités sont distinctes : sans parenthèses, A OU B ET C signifie A OU (B ET C).'
      },
      notions: ['concept.operateurs-logiques']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez les blocs 1 et 2 (Si/Sinon et ordre des seuils dans Sinon Si).' },
    { cls: 'mid', text: '50–69 % — Revoyez la table de vérité de ET, OU, NON et refaites les exercices guidés.' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez la différence entre > et >= et le choix entre Selon et Sinon Si.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise recherchée — passez au chapitre 4 « Boucles : Pour ».' }
  ],

  flashcards: [
    { q: 'Combien de branches s’exécutent au maximum dans Si…Sinon Si…Sinon ?', a: 'Une seule (et zéro si aucune condition n’est vraie et qu’il n’y a pas de Sinon).' },
    { q: 'Quand choisir Selon plutôt que Si / Sinon Si ?', a: 'Quand on compare une même variable à des valeurs exactes (ex. 1, 2, 3) ; sinon garder Si / Sinon Si.' },
    { q: 'Priorité entre NON, ET et OU ?', a: 'NON > ET > OU ; toujours parenthéser quand on mélange ET et OU.' },
    { q: 'Condition d’une année bissextile ?', a: '(annee MOD 4 = 0 ET annee MOD 100 ≠ 0) OU (annee MOD 400 = 0).' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
