'use strict';

/**
 * Chapitre 8 de « Algorithmique B1 » au gabarit V2 (Vague 2).
 * Notation du cours uniquement (Décision 2) : Tableau M[1..L][1..C], Longueur(mot), ←, Écrire, Lire.
 * Préserve F114 (bloc autonome initialisant et lisant une matrice 3×4, affiche M[2][3] = 7)
 * et F115 (schéma classique à 2 boucles imbriquées + contre-exemple fonctionnel à 1 seule boucle).
 */

const exercises = require('./chapitre8-exercices');

const chapter = {
  template: 2,
  n: 8,
  title: 'Tableaux à deux dimensions et chaînes (complément hors programme)',
  short: 'Matrices & Chaînes (complément)',
  toc: 'Complément hors support B1 (non évalué à l’examen) : matrices 2D M[1..L][1..C], double boucle vs une boucle, diagonales d’une matrice carrée et parcours de chaînes.',
  time: '≈ 2 h 30 de travail',
  complement: {
    label: 'Complément hors programme — hors supports B1 Algorithmique',
    detail: 'Les supports enseignants B1 s’arrêtent aux boucles (fascicule 0006). Ce chapitre 8 est proposé comme complément : hors QCM d’évaluation, hors simulateur d’examen et sans case de maîtrise.'
  },

  before: {
    why:
      '<p><strong>Situation.</strong> Un emploi du temps (jours × créneaux), un plateau d’échecs (8 × 8), une image en pixels ou un relevé de notes par étudiant et par matière : ' +
      'dès que les données s’organisent en <strong>lignes et colonnes</strong>, un tableau à une dimension ne suffit plus : on passe au <strong>tableau à deux dimensions (matrice)</strong>. ' +
      'Dans le même esprit, une <strong>chaîne de caractères</strong> se parcourt caractère par caractère comme une suite indexée.</p>',
    prereqs: [
      { ref: 'Ch.2 §3', notion: 'kw.div-mod', text: 'Calculer un quotient entier <code>DIV</code> et un reste <code>MOD</code>.' },
      { ref: 'Ch.4 §1 & §3', notion: 'concept.boucles-imbriquees', text: 'Imbriquer deux boucles <code>Pour</code> (et utiliser un pas négatif <code>Pas -1</code>).' },
      { ref: 'Ch.6 §1', notion: 'kw.tableau', text: 'Déclarer et parcourir un tableau 1D <code>T[1..n]</code>.' },
      { ref: 'Ch.7 §3', notion: 'kw.longueur', text: 'Connaître la taille d’une collection avec <code>Longueur(...)</code>.' }
    ]
  },

  objectives: [
    { text: '<strong>déclarer</strong>, <strong>remplir</strong> et <strong>parcourir</strong> une matrice <code>M[1..L][1..C]</code> par deux boucles imbriquées, et <strong>calculer</strong> un accès équivalent en une seule boucle via <code>DIV</code>/<code>MOD</code> ;', covers: ['q1', 'q2', 'q3', 'q4', 'algo-c8-e4', 'algo-c8-e6', 'algo-c8-e1', 'algo-c8-e2'] },
    { text: '<strong>exploiter</strong> les relations d’indices d’une matrice carrée (diagonale principale <code>i = j</code> et anti-diagonale <code>i + j = n + 1</code>) ;', covers: ['q5', 'q6', 'algo-c8-e5', 'algo-c8-e2'] },
    { text: '<strong>parcourir</strong> et <strong>reconstruire</strong> une chaîne de caractères (indices <code>0</code> à <code>Longueur(mot) - 1</code>, immuabilité et concaténation).', covers: ['q7', 'q8', 'q9', 'q10', 'algo-c8-e7', 'algo-c8-e8', 'algo-c8-e3'] }
  ],

  blocks: [
    {
      title: 'Matrices 2D : déclaration, lecture et parcours',
      notions: ['kw.tableau2d'],
      explanation:
        '<p>Une <strong>matrice</strong> de <code>L</code> lignes et <code>C</code> colonnes se déclare <code>Tableau M[1..L][1..C] : Entiers</code> (ou <code>Réels</code>, <code>Chaînes</code>). ' +
        'La case à la ligne <code>i</code> et à la colonne <code>j</code> s’écrit <code>M[i][j]</code> (toujours <strong>ligne d’abord, colonne ensuite</strong>, indices de <code>1</code> à <code>L</code> et de <code>1</code> à <code>C</code>).</p>' +
        '<p><strong>Schéma classique (deux boucles imbriquées) :</strong> la boucle externe parcourt les lignes <code>i</code> de <code>1</code> à <code>L</code>, et la boucle interne parcourt les colonnes <code>j</code> de <code>1</code> à <code>C</code> (<code>L × C</code> cases visitées). ' +
        'Voici un bloc autonome complet qui initialise et lit une matrice 3 × 4 puis affiche <code>M[2][3]</code> :</p>' +
        '<div class="pseudo">Algorithme LectureMatrice3x4<br>Variable i, j : Entier<br>Début<br>&nbsp;&nbsp;Tableau M[1..3][1..4] : Entiers<br>&nbsp;&nbsp;Pour i De 1 À 3 Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;Pour j De 1 À 4 Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Lire M[i][j]<br>&nbsp;&nbsp;&nbsp;&nbsp;FinPour<br>&nbsp;&nbsp;FinPour<br>&nbsp;&nbsp;Écrire M[2][3]<br>Fin</div>' +
        '<p><strong>Attention (contre-exemple à une seule boucle) :</strong> la méthode à deux boucles imbriquées est le schéma <em>classique</em> le plus lisible, mais ce n’est <strong>pas la seule façon</strong> de parcourir une matrice : ' +
        'avec <code>DIV</code> et <code>MOD</code>, <strong>une seule boucle</strong> suffit aussi à visiter les <code>L × C</code> cases :</p>' +
        '<div class="pseudo">Algorithme ParcoursUneBoucle<br>Variable k, lig, col : Entier<br>Début<br>&nbsp;&nbsp;Tableau M[1..2][1..3] : Entiers<br>&nbsp;&nbsp;M[1][1] ← 1 ; M[1][2] ← 2 ; M[1][3] ← 3<br>&nbsp;&nbsp;M[2][1] ← 4 ; M[2][2] ← 5 ; M[2][3] ← 6<br>&nbsp;&nbsp;Pour k De 0 À 2 * 3 - 1 Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;lig ← k DIV 3 + 1<br>&nbsp;&nbsp;&nbsp;&nbsp;col ← k MOD 3 + 1<br>&nbsp;&nbsp;&nbsp;&nbsp;Écrire M[lig][col]<br>&nbsp;&nbsp;FinPour<br>Fin</div>' +
        '<div class="out">1\n2\n3\n4\n5\n6</div>',
      analogy:
        'un immeuble avec <code>L</code> étages et <code>C</code> appartements par étage : pour visiter tous les logements, on monte étage par étage (boucle externe <code>i</code>) et, à chaque étage, on passe devant chaque porte de 1 à <code>C</code> (boucle interne <code>j</code>).',
      worked: {
        title: 'suivre LectureMatrice3x4 sur 1..12 et ParcoursUneBoucle sur k = 4',
        steps: [
          { label: 'LectureMatrice3x4', before: 'Ligne 1 = [1,2,3,4], Ligne 2 = [5,6,7,8], Ligne 3 = [9,10,11,12]', after: 'M[2][3] est la 3e colonne de la 2e ligne : 7.' },
          { label: 'ParcoursUneBoucle (k = 4, C = 3)', before: 'lig ← 4 DIV 3 + 1 = 2 ; col ← 4 MOD 3 + 1 = 2', after: 'Accède à M[2][2] = 5 en une seule boucle.' }
        ]
      },
      pitfall: {
        symptom: 'Inverser ligne et colonne (écrire <code>M[j][i]</code> alors que <code>j</code> va jusqu’à <code>C > L</code> → erreur hors bornes), ou croire qu’il est impossible de parcourir une matrice autrement qu’avec deux boucles.',
        correction: 'Retenez l’ordre <code>M[ligne][colonne]</code> ; utilisez deux boucles imbriquées par clarté, tout en sachant qu’un parcours à une seule boucle via <code>DIV</code>/<code>MOD</code> existe.',
        source: 'constat d’audit F115 (parcours à une boucle) et hypothèse du rédacteur (inversion M[j][i])'
      },
      mnemonic: '« <code>M[ligne][colonne]</code> : <code>i</code> de 1 à <code>L</code>, <code>j</code> de 1 à <code>C</code> — deux boucles par clarté, une seule boucle possible via <code>DIV</code>/<code>MOD</code>. »',
      practice: ['algo-c8-e4', 'algo-c8-e6', 'algo-c8-e1']
    },
    {
      title: 'Matrices carrées : diagonale principale et anti-diagonale',
      notions: ['concept.matrice-diagonale'],
      explanation:
        '<p>Une matrice est <strong>carrée d’ordre <code>n</code></strong> lorsqu’elle possède autant de lignes que de colonnes : <code>Tableau M[1..n][1..n] : Entiers</code>. ' +
        'Ses deux diagonales obéissent à des relations d’indices simples qui évitent d’écrire une double boucle :</p>' +
        '<ul><li><strong>Diagonale principale</strong> (du coin haut-gauche au coin bas-droit) : même ligne et même colonne → <code>M[i][i]</code> pour <code>i</code> de <code>1</code> à <code>n</code>.</li>' +
        '<li><strong>Anti-diagonale</strong> (du coin haut-droit au coin bas-gauche) : en base 1, la somme des deux indices vaut toujours <code>n + 1</code>, donc la colonne vaut <code>n + 1 - i</code> → <code>M[i][n + 1 - i]</code>.</li></ul>' +
        '<div class="pseudo">diag ← 0 ; anti ← 0<br>Pour i De 1 À n Faire<br>&nbsp;&nbsp;diag ← diag + M[i][i]<br>&nbsp;&nbsp;anti ← anti + M[i][n + 1 - i]<br>FinPour</div>',
      analogy:
        'un damier carré : la diagonale principale descend d’un pas à droite à chaque ligne descendue (<code>i, i</code>), tandis que l’anti-diagonale part du coin haut-droit (<code>1, n</code>) et recule d’une colonne à chaque ligne descendue (<code>i, n + 1 - i</code>).',
      worked: {
        title: 'calculer diag et anti sur la matrice 3 × 3 [[1, 2, 10], [4, 5, 6], [7, 8, 9]]',
        steps: [
          { label: 'i = 1', before: 'diag = 0, anti = 0 ; n + 1 - 1 = 3', after: 'diag ← 0 + M[1][1] = 1 ; anti ← 0 + M[1][3] = 10.' },
          { label: 'i = 2', before: 'diag = 1, anti = 10 ; n + 1 - 2 = 2', after: 'diag ← 1 + M[2][2] = 6 ; anti ← 10 + M[2][2] = 15.' },
          { label: 'i = 3', before: 'diag = 6, anti = 15 ; n + 1 - 3 = 1', after: 'diag ← 6 + M[3][3] = 15 ; anti ← 15 + M[3][1] = 22.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>M[i][n - i]</code> en base 1 : pour <code>i = n</code>, <code>n - n = 0</code> déclenche une erreur hors bornes !',
        correction: 'En base 1, la somme <code>ligne + colonne</code> sur l’anti-diagonale vaut <code>n + 1</code> (car <code>1 + n = n + 1</code>), donc l’indice de colonne est bien <code>n + 1 - i</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Base 1 : diagonale = <code>M[i][i]</code> ; anti-diagonale = <code>M[i][n + 1 - i]</code> (une seule boucle). »',
      practice: ['algo-c8-e5', 'algo-c8-e2']
    },
    {
      title: 'Chaînes de caractères : parcours, longueur et reconstruction',
      notions: ['concept.chaine-parcours'],
      explanation:
        '<p>Une <code>Chaîne</code> se consulte caractère par caractère à l’aide des crochets <code>mot[i]</code>, et sa taille est donnée par <code>Longueur(mot)</code>. ' +
        '<strong>Point d’attention important dans l’interpréteur du cours :</strong> alors que les tableaux déclarés <code>T[1..n]</code> commencent à l’indice <code>1</code>, les caractères d’une <code>Chaîne</code> sont indexés de <strong><code>0</code> à <code>Longueur(mot) - 1</code></strong> (par exemple dans <code>"CODE"</code> : <code>mot[0] = "C"</code> et <code>mot[3] = "E"</code>).</p>' +
        '<p><strong>Immuabilité :</strong> on ne peut <em>pas</em> écrire <code>mot[0] ← "M"</code> pour modifier un caractère sur place. ' +
        'Pour transformer ou inverser une chaîne, on part d’une chaîne vide <code>res ← ""</code> et on ajoute chaque caractère par <strong>concaténation</strong> (<code>+</code>) :</p>' +
        '<div class="pseudo">Algorithme DemoChaine<br>Variable mot, res : Chaîne<br>Variable i : Entier<br>Début<br>&nbsp;&nbsp;mot ← "ALGO"<br>&nbsp;&nbsp;res ← ""<br>&nbsp;&nbsp;Pour i De Longueur(mot) - 1 À 0 Pas -1 Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;res ← res + mot[i]<br>&nbsp;&nbsp;FinPour<br>&nbsp;&nbsp;Écrire res<br>Fin</div>' +
        '<div class="out">OGLA</div>',
      analogy:
        'un collier de perles scellé : vous pouvez lire chaque perle une par une et compter combien il y en a (<code>Longueur</code>), mais pour changer l’ordre des perles vous devez enfiler un nouveau collier perle après perle (<code>res ← res + mot[i]</code>).',
      worked: {
        title: 'tracer DemoChaine sur mot = "ALGO" (Longueur = 4)',
        steps: [
          { label: 'Départ', before: 'res = "", indices 3 → 2 → 1 → 0', after: 'i = 3 : mot[3] = "O" → res = "O".' },
          { label: 'i = 2, 1, 0', before: 'mot[2]="G", mot[1]="L", mot[0]="A"', after: 'res devient "OG", puis "OGL", puis "OGLA".' }
        ]
      },
      pitfall: {
        symptom: 'Parcourir une chaîne de <code>1</code> à <code>Longueur(mot)</code> (qui rate le 1er caractère <code>mot[0]</code> et dépasse à droite), ou tenter <code>mot[i] ← "x"</code>.',
        correction: 'Dans l’interpréteur, parcourez toujours une chaîne de <code>0</code> à <code>Longueur(mot) - 1</code> et reconstruisez une nouvelle chaîne par concaténation.',
        source: 'comportement documenté de l’interpréteur du cours'
      },
      mnemonic: '« Chaîne : indices <code>0</code> à <code>Longueur(mot) - 1</code> ; immuable → on reconstruit avec <code>res ← res + mot[i]</code>. »',
      practice: ['algo-c8-e7', 'algo-c8-e8', 'algo-c8-e3']
    }
  ],

  memo: {
    items: [
      { term: 'Matrice 2D', line: 'Tableau M[1..L][1..C] : Entiers. Toujours ligne puis colonne : M[i][j].', example: 'L × C cases au total' },
      { term: 'Parcours matrice', line: 'Méthode classique : 2 boucles Pour imbriquées (i de 1 à L, j de 1 à C) ; 1 seule boucle reste possible avec DIV/MOD.', example: 'k DIV C + 1 ; k MOD C + 1' },
      { term: 'Diagonales (n × n)', line: 'Principale : M[i][i] ; anti-diagonale (base 1) : M[i][n + 1 - i] en une seule boucle.', example: 'Pour i De 1 À n Faire' },
      { term: 'Chaîne (indices)', line: 'Dans l’interpréteur : indices de 0 à Longueur(mot) − 1 ; lecture seule.', example: 'mot[0] premier, mot[Longueur(mot) - 1] dernier' },
      { term: 'Concaténation', line: 'Construire une nouvelle chaîne depuis "" avec +.', example: 'res ← res + mot[i]' }
    ],
    pitfalls: [
      'Confondre M[i][j] (ligne i, colonne j) et M[j][i] provoque des accès hors bornes si L ≠ C.',
      'Écrire M[i][n - i] en base 1 accède à la colonne 0 quand i = n (il faut n + 1 - i).',
      'Modifier mot[i] ← ... directement est interdit : reconstruisez par concaténation.'
    ]
  },

  questions: [
    {
      stem: 'Dans Tableau M[1..4][1..6] : Entiers, que désigne M[3][5] ?',
      opts: [
        'Ligne 3, colonne 5',
        'Ligne 5, colonne 3',
        'La 3e valeur d’une matrice de 5 cases',
        'Un accès hors limites car 5 > 4'
      ],
      answer: 0,
      exp: 'Le premier indice est la ligne (3 ≤ 4) et le second est la colonne (5 ≤ 6) : M[3][5] est parfaitement valide.',
      refutations: {
        '1': 'Le premier crochet désigne toujours la ligne, jamais la colonne.',
        '2': 'Une matrice 4 × 6 comporte 24 cases, pas 5.',
        '3': '5 est un indice de colonne, comparé à C = 6 (et non à L = 4).'
      },
      notions: ['kw.tableau2d']
    },
    {
      stem: 'Combien de cases contient une matrice déclarée Tableau M[1..3][1..5] : Entiers ?',
      opts: ['8 cases', '15 cases', '9 cases', '25 cases'],
      answer: 1,
      exp: 'Une matrice de 3 lignes et 5 colonnes contient 3 × 5 = 15 cases.',
      refutations: {
        '0': '8 = 3 + 5 additionne les dimensions au lieu de les multiplier.',
        '2': '9 correspondrait à une matrice carrée 3 × 3.',
        '3': '25 correspondrait à une matrice carrée 5 × 5.'
      },
      notions: ['kw.tableau2d']
    },
    {
      stem: 'Quelle est la méthode à deux boucles étudiée en cours pour parcourir toute une matrice M[1..L][1..C] ?',
      opts: [
        'Une boucle Pour sur les lignes suivie séparément d’une boucle sur les colonnes',
        'Une boucle TantQue sans jamais utiliser d’indice de colonne',
        'Deux boucles Pour imbriquées (une seule boucle reste aussi possible via DIV et MOD)',
        'Quatre boucles Pour imbriquées afin de couvrir les quatre bords de la matrice'
      ],
      answer: 2,
      exp: 'Le schéma classique imbrique deux boucles Pour (i de 1 à L, j de 1 à C), même si un parcours à une seule boucle via DIV/MOD existe aussi.',
      refutations: {
        '0': 'Deux boucles séparées (non imbriquées) ne visiteraient pas chaque couple (i, j).',
        '1': 'Il faut bien faire varier ligne et colonne pour atteindre toutes les cases.',
        '3': 'Deux dimensions nécessitent au plus deux boucles imbriquées (ou une seule avec DIV/MOD), jamais quatre.'
      },
      notions: ['kw.tableau2d']
    },
    {
      stem: 'Dans le contre-exemple à une seule boucle sur M[1..2][1..3] (Pour k De 0 À 5), que donnent k DIV 3 + 1 et k MOD 3 + 1 pour k = 3 ?',
      opts: ['Ligne 1, colonne 3', 'Ligne 1, colonne 1', 'Ligne 2, colonne 3', 'Ligne 2, colonne 1'],
      answer: 3,
      exp: '3 DIV 3 + 1 = 2 et 3 MOD 3 + 1 = 1 : k = 3 tombe exactement au début de la 2e ligne (M[2][1]).',
      refutations: {
        '0': 'Ligne 1 colonne 3 correspond à k = 2 (2 DIV 3 + 1 = 1, 2 MOD 3 + 1 = 3).',
        '1': 'Ligne 1 colonne 1 correspond à k = 0.',
        '2': 'Ligne 2 colonne 3 correspond à k = 5 (5 DIV 3 + 1 = 2, 5 MOD 3 + 1 = 3).'
      },
      notions: ['kw.tableau2d']
    },
    {
      stem: 'En base 1, sur une matrice carrée M[1..n][1..n], quelle expression accède à la case de l’anti-diagonale à la ligne i ?',
      opts: ['M[i][n + 1 - i]', 'M[i][n - i]', 'M[i][i]', 'M[n][i]'],
      answer: 0,
      exp: 'En base 1, i + j = n + 1 : pour i = 1 on obtient j = n, et pour i = n on obtient j = 1.',
      refutations: {
        '1': 'Pour i = n, n - i vaut 0, qui est hors limites en base 1.',
        '2': 'M[i][i] désigne la diagonale principale, pas l’anti-diagonale.',
        '3': 'M[n][i] parcourt seulement la dernière ligne horizontale de la matrice.'
      },
      notions: ['concept.matrice-diagonale']
    },
    {
      stem: 'Combien de boucles suffisent pour calculer la somme de la diagonale principale d’une matrice carrée n × n ?',
      opts: [
        'Toujours deux boucles imbriquées obligatoires',
        'Une seule boucle Pour i De 1 À n Faire',
        'Autant de boucles que de valeurs négatives',
        'Aucune boucle, une seule addition suffit pour tout n'
      ],
      answer: 1,
      exp: 'Comme j = i sur la diagonale principale, une seule boucle sur i additionne M[i][i] en n tours au lieu de n × n.',
      refutations: {
        '0': 'Deux boucles avec Si i = j parcourent inutilement n × n cases alors que n suffisent.',
        '2': 'Le signe des valeurs n’influe pas sur le nombre de boucles nécessaires.',
        '3': 'Quand n est saisi au clavier, on ne peut pas écrire n additions à la main.'
      },
      notions: ['concept.matrice-diagonale']
    },
    {
      stem: 'Dans l’interpréteur du cours, pour mot ← "SALUT", quels sont les indices du premier et du dernier caractère ?',
      opts: ['1 et 5', '0 et 5', '0 et 4', '1 et 4'],
      answer: 2,
      exp: 'Longueur("SALUT") vaut 5 et les chaînes sont indexées à partir de 0 : premier caractère à 0 ("S"), dernier à 4 ("T").',
      refutations: {
        '0': '1..5 est l’indexation d’un tableau Tableau T[1..5], pas celle d’une Chaîne dans l’interpréteur.',
        '1': 'L’indice 5 vaut Longueur(mot) et dépasse la fin de la chaîne.',
        '3': 'Partir de 1 oublierait la première lettre "S" située en mot[0].'
      },
      notions: ['concept.chaine-parcours']
    },
    {
      stem: 'Que se passe-t-il si on tente d’écrire mot[0] ← "B" sur une variable Chaîne ?',
      opts: [
        'La première lettre de mot devient "B" en place',
        'La lettre "B" est ajoutée automatiquement à la fin de mot',
        'Toute la chaîne mot est effacée et remplacée par "B"',
        'Une erreur se produit car une chaîne est immuable'
      ],
      answer: 3,
      exp: 'Une chaîne ne se modifie pas case par case : il faut construire une nouvelle chaîne par concaténation.',
      refutations: {
        '0': 'Contrairement à un tableau, une chaîne ne permet pas l’affectation sur une case isolée.',
        '1': 'Pour ajouter "B" à la fin, il faut écrire mot ← mot + "B".',
        '2': 'L’instruction échoue avant toute modification de mot.'
      },
      notions: ['concept.chaine-parcours']
    },
    {
      stem: 'Pour inverser mot, quelle boucle parcourt tous ses caractères du dernier au premier ?',
      opts: [
        'Pour i De Longueur(mot) - 1 À 0 Pas -1 Faire',
        'Pour i De Longueur(mot) À 1 Pas -1 Faire',
        'Pour i De 0 À Longueur(mot) - 1 Faire',
        'Pour i De Longueur(mot) - 1 À 0 Faire (sans Pas)'
      ],
      answer: 0,
      exp: 'On part du dernier indice Longueur(mot) − 1 et on descend jusqu’à 0 inclus avec Pas -1.',
      refutations: {
        '1': 'Longueur(mot) est hors bornes et on s’arrêterait avant le premier caractère mot[0].',
        '2': 'Cette boucle lit mot dans l’ordre normal, pas à l’envers.',
        '3': 'Sans Pas -1, la boucle a un pas par défaut +1 et fait 0 tour dès que Longueur(mot) > 1.'
      },
      notions: ['concept.chaine-parcours', 'kw.longueur']
    },
    {
      stem: 'Dans l’inversion d’une chaîne, quelle doit être la valeur initiale de l’accumulateur inverse avant la boucle ?',
      opts: ['0', '"" (chaîne vide)', 'mot', 'Longueur(mot)'],
      answer: 1,
      exp: '"" est l’élément neutre de la concaténation : ajouter les caractères un par un à "" reconstruit le mot inversé.',
      refutations: {
        '0': '0 est un entier, pas l’élément neutre d’une chaîne de caractères.',
        '2': 'Partir de mot garderait tout le mot original devant les caractères inversés.',
        '3': 'Longueur(mot) est un entier, pas une chaîne vide.'
      },
      notions: ['concept.chaine-parcours']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez les blocs 1 et 3 : ordre M[ligne][colonne] et indices 0..Longueur(mot)−1 d’une chaîne.' },
    { cls: 'mid', text: '50–69 % — Revoyez la formule d’anti-diagonale M[i][n + 1 - i] et le parcours à rebours d’une chaîne.' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez les cas limites (matrice 1 × 1, chaîne d’un caractère, lettre absente).' },
    { cls: 'top', text: '≥ 95 % — Maîtrise recherchée — passez au chapitre 9 « Algorithmes classiques : tris, dichotomie, récursivité ».' }
  ],

  flashcards: [
    { q: 'Quelle est la méthode classique pour parcourir une matrice M[1..L][1..C] ?', a: 'Deux boucles Pour imbriquées (i de 1 à L, j de 1 à C) ; mais ce n’est pas unique : une seule boucle suffit aussi avec DIV et MOD.' },
    { q: 'En base 1, quelles sont les formules des deux diagonales d’une matrice carrée n × n ?', a: 'Diagonale principale : M[i][i] ; anti-diagonale : M[i][n + 1 - i] (somme des indices = n + 1).' },
    { q: 'Comment parcourir et transformer une Chaîne dans l’interpréteur ?', a: 'Indices de 0 à Longueur(mot) − 1 ; immuable (pas de mot[i] ← …), on reconstruit depuis "" par concaténation +.' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
