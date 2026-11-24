'use strict';

/**
 * Chapitre 9 de « Algorithmique B1 » au gabarit V2 (Vague 2).
 * Notation du cours uniquement (Décision 2) : Tableau[1..n], Échanger, SortirDeBoucle, Abs, Fonction récursive, ←, Écrire, Lire.
 * Préserve :
 *  - F116 (PGCD non négatif avec Abs(a), pgcd(0, 0) = 0, entiers négatifs)
 *  - F117 (table de trace 4 passages sur [5, 2, 8, 1] + note que la passe de vérification n'est pas obligatoire quand la limite diminue)
 *  - F119 (terminaison récursive : cas de base + diminution stricte)
 *  - tests/pedagogy-b1-core.test.js T4 (Descente des appels / Remontée des résultats sur Fact(3), définition circulaire)
 */

const exercises = require('./chapitre9-exercices');

const chapter = {
  template: 2,
  n: 9,
  title: 'Algorithmes classiques : tris, dichotomie, récursivité (complément hors programme)',
  short: 'Tris & Récursivité (complément)',
  toc: 'Complément hors support B1 (non évalué à l’examen) : tri à bulles avec arrêt anticipé, recherche dichotomique sur tableau trié, récursivité (pile d’appels, factorielle, PGCD).',
  time: '≈ 3 h de travail',
  complement: {
    label: 'Complément hors programme — hors supports B1 Algorithmique',
    detail: 'Les supports enseignants B1 s’arrêtent aux boucles (fascicule 0006). Ce chapitre 9 est proposé comme complément : hors QCM d’évaluation, hors simulateur d’examen et sans case de maîtrise.'
  },

  before: {
    why:
      '<p><strong>Situation.</strong> Au chapitre 6, vous avez découvert la recherche séquentielle (qui examine jusqu’à $n$ cases) et le tri par sélection. ' +
      'Ce chapitre rassemble trois grands classiques que tout informaticien doit savoir dérouler et coder : le <strong>tri à bulles</strong> (avec arrêt anticipé), la <strong>recherche dichotomique</strong> (qui trouve un élément parmi un million en au plus 20 comparaisons sur un tableau trié) et la <strong>récursivité</strong> (une fonction qui s’appelle elle-même sur un sous-problème plus petit).</p>',
    prereqs: [
      { ref: 'Ch.2 §3', notion: 'kw.div-mod', text: 'Calculer un quotient entier <code>DIV</code> et un reste <code>MOD</code>.' },
      { ref: 'Ch.5 §1 & §3', notion: 'kw.tantque', text: 'Écrire une boucle <code>TantQue</code> qui termine et utiliser <code>SortirDeBoucle</code>.' },
      { ref: 'Ch.6 §1–§3', notion: 'kw.echanger', text: 'Parcourir un tableau <code>T[1..n]</code> et utiliser <code>Échanger</code>.' },
      { ref: 'Ch.7 §1', notion: 'kw.fonction', text: 'Écrire une <code>Fonction</code> avec paramètres et <code>Retourner</code>.' }
    ]
  },

  objectives: [
    { text: '<strong>dérouler</strong> et <strong>implémenter</strong> le tri à bulles avec drapeau d’arrêt anticipé et réduction de borne ;', covers: ['q1', 'q2', 'q3', 'algo-c9-e4', 'algo-c9-e1'] },
    { text: '<strong>implémenter</strong> la recherche dichotomique sur un tableau trié <code>T[1..n]</code> et justifier sa précondition ;', covers: ['q4', 'q5', 'q6', 'algo-c9-e5', 'algo-c9-e2'] },
    { text: '<strong>concevoir</strong> et <strong>tracer</strong> (descente et remontée) une fonction récursive qui termine, dont la factorielle et <code>pgcd</code> avec <code>Abs</code>.', covers: ['q7', 'q8', 'q9', 'q10', 'algo-c9-e6', 'algo-c9-e7', 'algo-c9-e8', 'algo-c9-e3'] }
  ],

  blocks: [
    {
      title: 'Le tri à bulles avec arrêt anticipé',
      notions: ['concept.tri-bulles'],
      explanation:
        '<p>Le <strong>tri à bulles</strong> parcourt le tableau de gauche à droite en comparant chaque paire voisine <code>T[i]</code> et <code>T[i + 1]</code> : ' +
        'si <code>T[i] &gt; T[i + 1]</code>, on exécute <code>Échanger T[i] et T[i + 1]</code>. Après chaque passage, le plus grand élément de la zone non triée a « remonté » tout à droite.</p>' +
        '<p>Deux améliorations le rendent beaucoup plus propre : (1) un booléen <code>a_trier</code> stoppe le tri dès qu’un passage complet n’effectue <strong>aucun échange</strong> (le tableau est déjà trié) ; ' +
        '(2) on <strong>réduit la zone comparée d’une case</strong> à chaque passage (<code>limite ← limite - 1</code>) car l’élément arrivé en fin de zone est déjà à sa place définitive.</p>' +
        '<p>Voici la trace sans réduction de borne sur <code>[5, 2, 8, 1]</code> (note : la 4e passe de vérification n’est pas obligatoire lorsque l’on réduit la limite d’une case à chaque passage et que l’on s’arrête dès <code>limite = 1</code>, ce qui donne 3 passages) :</p>' +
        '<table><tr><th>Passe</th><th>Tableau avant</th><th>Échanges</th><th>Tableau après</th></tr>' +
        '<tr><td>1</td><td>5 2 8 1</td><td>(5,2), (8,1)</td><td>2 5 1 8</td></tr>' +
        '<tr><td>2</td><td>2 5 1 8</td><td>(5,1)</td><td>2 1 5 8</td></tr>' +
        '<tr><td>3</td><td>2 1 5 8</td><td>(2,1)</td><td>1 2 5 8</td></tr>' +
        '<tr><td>4 (vérification)</td><td>1 2 5 8</td><td>aucun</td><td>1 2 5 8 (arrêt)</td></tr></table>' +
        '<div class="pseudo">a_trier ← VRAI ; limite ← n ; passages ← 0<br>TantQue a_trier ET limite &gt; 1 Faire<br>&nbsp;&nbsp;a_trier ← FAUX<br>&nbsp;&nbsp;Pour i De 1 À limite - 1 Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;Si T[i] &gt; T[i + 1] Alors<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Échanger T[i] et T[i + 1]<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;a_trier ← VRAI<br>&nbsp;&nbsp;&nbsp;&nbsp;FinSi<br>&nbsp;&nbsp;FinPour<br>&nbsp;&nbsp;limite ← limite - 1<br>&nbsp;&nbsp;passages ← passages + 1<br>FinTantQue</div>',
      analogy:
        'des bulles d’air dans un verre d’eau : à chaque passage, la plus grande valeur encore libre remonte en fin de zone ; si aucune permutation n’a lieu pendant tout un passage, le tableau est stabilisé.',
      worked: {
        title: 'vérifier le nombre de passages sur [2, 5, 6, 9] (déjà trié)',
        steps: [
          { label: 'Passe 1', before: 'a_trier ← FAUX, limite = 4', after: 'Compare (2,5), (5,6), (6,9) : aucun échange → a_trier reste FAUX, passages = 1.' },
          { label: 'Test TantQue', before: 'a_trier vaut FAUX', after: 'Arrêt immédiat après 1 seul passage (au lieu de n − 1).' }
        ]
      },
      pitfall: {
        symptom: 'Oublier de remettre <code>a_trier ← FAUX</code> au début de chaque passage (la boucle ne s’arrête jamais par le drapeau), ou écrire <code>Pour i De 1 À limite</code> (qui accède à <code>T[limite + 1]</code> hors bornes !).',
        correction: 'Réinitialisez <code>a_trier ← FAUX</code> au début de chaque tour de <code>TantQue</code> et bornez la boucle interne à <code>limite - 1</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Bulles = voisins <code>i</code> et <code>i + 1</code> jusqu’à <code>limite - 1</code> ; drapeau à <code>FAUX</code> en début de passe, <code>limite ← limite - 1</code> en fin de passe. »',
      practice: ['algo-c9-e4', 'algo-c9-e1']
    },
    {
      title: 'La recherche dichotomique (sur tableau trié)',
      notions: ['concept.dichotomie'],
      explanation:
        '<p>Lorsque le tableau <code>T[1..n]</code> est <strong>déjà trié en ordre croissant</strong>, il est inutile de tout parcourir. ' +
        'La <strong>recherche dichotomique</strong> maintient un intervalle <code>[gauche..droite]</code> (initialement <code>1..n</code>), examine le milieu <code>milieu ← (gauche + droite) DIV 2</code> et élimine <strong>la moitié</strong> des cases restantes à chaque comparaison :</p>' +
        '<ul><li>si <code>T[milieu] = cible</code> → trouvé à la position <code>milieu</code> ;</li>' +
        '<li>si <code>T[milieu] &lt; cible</code> → la cible ne peut être qu’à droite : <code>gauche ← milieu + 1</code> ;</li>' +
        '<li>sinon (<code>T[milieu] &gt; cible</code>) → la cible ne peut être qu’à gauche : <code>droite ← milieu - 1</code>.</li></ul>' +
        '<div class="pseudo">gauche ← 1 ; droite ← n ; position ← 0<br>TantQue gauche &lt;= droite Faire<br>&nbsp;&nbsp;milieu ← (gauche + droite) DIV 2<br>&nbsp;&nbsp;Si T[milieu] = cible Alors<br>&nbsp;&nbsp;&nbsp;&nbsp;position ← milieu<br>&nbsp;&nbsp;&nbsp;&nbsp;SortirDeBoucle<br>&nbsp;&nbsp;Sinon Si T[milieu] &lt; cible Alors<br>&nbsp;&nbsp;&nbsp;&nbsp;gauche ← milieu + 1<br>&nbsp;&nbsp;Sinon<br>&nbsp;&nbsp;&nbsp;&nbsp;droite ← milieu - 1<br>&nbsp;&nbsp;FinSi<br>FinTantQue</div>' +
        '<p><strong>Efficacité :</strong> comme la taille de la zone est divisée par 2 à chaque tour, pour $n = 1\\,000$ éléments il faut au plus <strong>10 comparaisons</strong> (et au plus 20 pour $1\\,000\\,000$, soit un coût logarithmique $O(\\log_2 n)$). ' +
        '<strong>Précondition absolue :</strong> le tableau <em>doit</em> être trié, sinon la moitié éliminée peut contenir la cible.</p>',
      analogy:
        'chercher un mot dans un dictionnaire papier : vous ouvrez au milieu ; si le mot cherché vient après dans l’ordre alphabétique, vous écartez d’un coup toute la première moitié du livre et recommencez sur la seconde.',
      worked: {
        title: 'chercher 5 (absent) dans T[1..4] = [2, 4, 6, 8]',
        steps: [
          { label: 'Tour 1', before: 'gauche = 1, droite = 4 → milieu = 2 (T[2] = 4)', after: '4 < 5 → gauche ← 3 (zone [3..4]).' },
          { label: 'Tour 2', before: 'gauche = 3, droite = 4 → milieu = 3 (T[3] = 6)', after: '6 > 5 → droite ← 2.' },
          { label: 'Sortie', before: 'gauche = 3 > droite = 2', after: 'Condition gauche <= droite fausse → position reste 0 → "absent".' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>gauche ← milieu</code> ou <code>droite ← milieu</code> (sans <code>+ 1</code> / <code>- 1</code>) : lorsque <code>gauche = droite</code>, l’intervalle ne rétrécit plus et provoque une boucle infinie.',
        correction: 'Comme <code>T[milieu]</code> vient d’être testé et écarté, excluez-le toujours avec <code>milieu + 1</code> ou <code>milieu - 1</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Tableau trié obligatoire ; <code>TantQue gauche &lt;= droite</code> ; exclure le milieu (<code>+ 1</code> / <code>- 1</code>) pour garantir l’arrêt. »',
      practice: ['algo-c9-e5', 'algo-c9-e2']
    },
    {
      title: 'Récursivité : cas de base, pile d’appels et PGCD (Abs)',
      notions: ['concept.recursivite', 'kw.abs'],
      explanation:
        '<p>Une fonction est <strong>récursive</strong> lorsqu’elle s’appelle elle-même dans sa propre définition. ' +
        'Pour éviter une <strong>définition circulaire</strong> infinie qui saturerait la mémoire (pile d’appels), toute fonction récursive doit réunir <strong>deux garanties</strong> :</p>' +
        '<ol><li>un <strong>cas de base</strong> (condition d’arrêt qui renvoie directement une valeur sans nouvel appel) ;</li>' +
        '<li>un <strong>appel récursif sur un argument entier (ou sa valeur absolue) qui diminue strictement</strong> vers ce cas de base (même principe de terminaison qu’au Ch.5).</li></ol>' +
        '<p><strong>Exemple 1 — Factorielle récursive (pour $n \\ge 1$) :</strong> <code>Si n &lt;= 1 Alors Retourner 1 FinSi ; Retourner n * Fact(n - 1)</code>. Voici comment la pile exécute <code>Fact(3)</code> :</p>' +
        '<ul><li><strong>Descente des appels : Fact(3) → 3 * Fact(2) → 3 * (2 * Fact(1))</strong></li>' +
        '<li><strong>Remontée des résultats : Fact(1)=1 → Fact(2)=2 → Fact(3)=6</strong></li></ul>' +
        '<p><strong>Exemple 2 — Algorithme d’Euclide et <code>Abs(a)</code> :</strong> la fonction prédéfinie <code>Abs(a)</code> renvoie la valeur absolue $|a|$ (toujours $\\ge 0$). ' +
        'Pour calculer le plus grand commun diviseur de deux entiers <code>a</code> et <code>b</code> — y compris négatifs ou nuls, avec la convention <code>pgcd(0, 0) = 0</code> — on écrit :</p>' +
        '<div class="pseudo">Algorithme DemoPgcd<br><br>Fonction pgcd(a : Entier, b : Entier) : Entier<br>Début<br>&nbsp;&nbsp;Si b = 0 Alors<br>&nbsp;&nbsp;&nbsp;&nbsp;Retourner Abs(a)<br>&nbsp;&nbsp;FinSi<br>&nbsp;&nbsp;Retourner pgcd(b, a MOD b)<br>FinFonction<br><br>Début<br>&nbsp;&nbsp;Écrire pgcd(42, 18)<br>&nbsp;&nbsp;Écrire pgcd(-14, 0)<br>&nbsp;&nbsp;Écrire pgcd(0, 0)<br>Fin</div>' +
        '<div class="out">6\n14\n0</div>',
      analogy:
        'des poupées russes gigognes : pour compter combien de poupées contient la grande boîte, vous l’ouvrez et ajoutez 1 au nombre de poupées dans la poupée intérieure, jusqu’à tomber sur la plus petite poupée pleine (cas de base) qui ne s’ouvre plus.',
      worked: {
        title: 'tracer pgcd(-42, -18) étape par étape',
        steps: [
          { label: 'Appel 1 : pgcd(-42, -18)', before: '-42 MOD -18 = -6 (quotient plancher : 2 × (-18) + (-6) = -42)', after: 'Appelle pgcd(-18, -6).' },
          { label: 'Appel 2 : pgcd(-18, -6)', before: '-18 MOD -6 = 0', after: 'Appelle pgcd(-6, 0).' },
          { label: 'Appel 3 : cas de base b = 0', before: 'a = -6, b = 0', after: 'Retourner Abs(-6) = 6 (toujours non négatif ; pour (0, 0), Abs(0) = 0).' }
        ]
      },
      pitfall: {
        symptom: 'Oublier le cas de base (définition circulaire infinie), ou écrire <code>Retourner a</code> au lieu de <code>Retourner Abs(a)</code> dans <code>pgcd</code> (ce qui renvoie un PGCD négatif pour <code>pgcd(-14, 0)</code>).',
        correction: 'Placez toujours le cas de base en toute première ligne de la fonction récursive, et appliquez <code>Abs(a)</code> au cas <code>b = 0</code> de <code>pgcd</code>.',
        source: 'constat d’audit pédagogique F116 (PGCD sur négatifs et zéro)'
      },
      mnemonic: '« Récursivité = cas de base d’abord + argument qui diminue strictement vers lui ; <code>pgcd(a, 0) = Abs(a)</code>. »',
      practice: ['algo-c9-e6', 'algo-c9-e7', 'algo-c9-e8', 'algo-c9-e3']
    }
  ],

  memo: {
    items: [
      { term: 'Tri à bulles', line: 'Compare T[i] et T[i + 1] jusqu’à limite − 1 ; drapeau a_trier + limite ← limite - 1.', example: 'Déjà trié → 1 seul passage' },
      { term: 'Dichotomie', line: 'Tableau TRIÉ obligatoire ; milieu ← (gauche + droite) DIV 2 ; gauche ← milieu + 1 ou droite ← milieu − 1.', example: 'Au plus 10 tests pour 1 000 cases' },
      { term: 'Récursivité', line: 'Fonction qui s’appelle elle-même : cas de base terminal + diminution stricte (sinon définition circulaire).', example: 'Fact(3) → 3*Fact(2) → … → 6' },
      { term: 'Abs(a)', line: 'Prédéfini renvoyant la valeur absolue |a| (toujours ≥ 0).', example: 'Abs(-8) = 8 ; Abs(0) = 0' },
      { term: 'PGCD d’Euclide', line: 'Si b = 0 → Abs(a) ; sinon pgcd(b, a MOD b). Convention : pgcd(0, 0) = 0.', example: 'pgcd(-42, -18) = 6' }
    ],
    pitfalls: [
      'Lancer une recherche dichotomique sur un tableau non trié donne des résultats faux.',
      'Écrire gauche ← milieu (sans + 1) dans la dichotomie crée une boucle infinie.',
      'Oublier Abs(a) dans pgcd renvoie un résultat négatif pour des entrées négatives.'
    ]
  },

  questions: [
    {
      stem: 'À quoi sert le drapeau booléen a_trier dans le tri à bulles optimisé ?',
      opts: [
        'À arrêter le tri dès qu’un passage n’a fait aucun échange',
        'À inverser automatiquement l’ordre du tri en ordre décroissant',
        'À doubler la taille du tableau si des doublons sont présents',
        'À éviter toute comparaison entre les éléments voisins T[i] et T[i + 1]'
      ],
      answer: 0,
      exp: 'Si une passe complète ne fait aucun échange, toutes les paires voisines sont déjà ordonnées : le tableau est trié.',
      refutations: {
        '1': 'L’ordre dépend du sens du test (> ou <), pas du drapeau a_trier.',
        '2': 'La taille d’un tableau ne change jamais pendant le tri.',
        '3': 'Le drapeau ne dispense pas de comparer les voisins pendant la passe : il évite seulement les passes suivantes inutiles.'
      },
      notions: ['concept.tri-bulles']
    },
    {
      stem: 'Dans le tri à bulles sur T[1..limite], pourquoi la boucle interne s’arrête-t-elle à limite − 1 ?',
      opts: [
        'Parce que la dernière case T[limite] n’est jamais triée',
        'Parce qu’on compare T[i] avec T[i + 1] (qui vaut T[limite] au dernier tour)',
        'Parce que le tableau est indexé à partir de zéro',
        'Parce qu’on ne peut faire qu’un seul échange par passe'
      ],
      answer: 1,
      exp: 'Quand i = limite − 1, i + 1 vaut limite ; aller jusqu’à i = limite tenterait de lire T[limite + 1] hors bornes.',
      refutations: {
        '0': 'T[limite] est bien comparé lors du tour i = limite − 1.',
        '2': 'En base 1, les indices vont de 1 à limite ; c’est bien l’accès à T[i + 1] qui impose i <= limite - 1.',
        '3': 'Le tri à bulles peut effectuer plusieurs échanges au cours d’une même passe.'
      },
      notions: ['concept.tri-bulles']
    },
    {
      stem: 'Sur un tableau de 50 éléments déjà triés en ordre croissant, combien de passages fait le tri à bulles avec arrêt anticipé ?',
      opts: ['50 passages', '49 passages', '1 passage', '0 passage'],
      answer: 2,
      exp: 'Le premier passage constate qu’aucun échange n’est nécessaire (a_trier reste FAUX) et arrête aussitôt le tri.',
      refutations: {
        '0': 'Sans arrêt anticipé il en faudrait au plus 49, jamais 50.',
        '1': '49 passages est le pire cas (tableau inversé), pas le cas déjà trié.',
        '3': 'Il faut au moins un passage pour vérifier que toutes les paires voisines sont bien ordonnées.'
      },
      notions: ['concept.tri-bulles']
    },
    {
      stem: 'Quelle précondition est indispensable avant de lancer une recherche dichotomique sur T[1..n] ?',
      opts: [
        'Le tableau doit contenir uniquement des entiers positifs',
        'La taille n du tableau doit être une puissance de 2',
        'La valeur cible doit être présente au moins une fois',
        'Le tableau doit être déjà trié'
      ],
      answer: 3,
      exp: 'Éliminer une moitié du tableau après avoir comparé cible à T[milieu] n’est valide que si les valeurs sont ordonnées.',
      refutations: {
        '0': 'La dichotomie fonctionne tout aussi bien avec des entiers négatifs ou nuls, du moment qu’ils sont triés.',
        '1': 'La division entière DIV 2 gère n’importe quelle taille n ≥ 1.',
        '2': 'Si la cible est absente, la boucle s’arrête proprement quand gauche > droite.'
      },
      notions: ['concept.dichotomie']
    },
    {
      stem: 'Dans la recherche dichotomique, si T[milieu] < cible, quelle mise à jour garantit la terminaison ?',
      opts: [
        'gauche ← milieu + 1',
        'gauche ← milieu (sans + 1)',
        'droite ← milieu - 1',
        'droite ← milieu + 1'
      ],
      answer: 0,
      exp: 'Comme T[milieu] < cible, ni milieu ni rien à sa gauche ne peut égaler cible : la zone devient [milieu + 1..droite].',
      refutations: {
        '1': 'Ne pas exclure milieu risque une boucle infinie lorsque gauche = droite.',
        '2': 'Diminuer droite chercherait les valeurs plus petites, alors que cible est plus grande que T[milieu].',
        '3': 'Modifier droite conserve la moitié gauche (valeurs ≤ T[milieu]) au lieu de la moitié droite, et lorsque gauche = droite, droite ← milieu + 1 sort même des bornes du tableau.'
      },
      notions: ['concept.dichotomie']
    },
    {
      stem: 'Environ combien de comparaisons au maximum fait la recherche dichotomique dans un tableau trié de 1 000 éléments ?',
      opts: ['1 000 comparaisons', '10 comparaisons', '500 comparaisons', '100 comparaisons'],
      answer: 1,
      exp: 'On divise la taille par 2 à chaque étape et 2^10 = 1 024 ≥ 1 000 : 10 comparaisons suffisent au pire cas.',
      refutations: {
        '0': '1 000 comparaisons correspond à la recherche séquentielle (pire cas), pas à la dichotomie.',
        '2': '500 correspond à la moyenne d’une recherche séquentielle.',
        '3': 'Chaque étape coupe par 2 (échelle logarithmique), pas par 10.'
      },
      notions: ['concept.dichotomie']
    },
    {
      stem: 'Quelles deux conditions garantissent qu’une fonction récursive se termine ?',
      opts: [
        'Utiliser une boucle Pour et au moins deux variables globales',
        'Afficher chaque appel avec Écrire et retourner un réel',
        'Un cas de base terminal et un argument qui diminue strictement vers lui',
        'Ne jamais prendre de paramètre entier en entrée de la fonction'
      ],
      answer: 2,
      exp: 'Sans cas de base ou sans diminution stricte vers ce cas, les appels forment une définition circulaire infinie.',
      refutations: {
        '0': 'Une fonction récursive remplace la boucle par des appels à elle-même ; les globales ne garantissent pas l’arrêt.',
        '1': 'Afficher ne fait pas progresser l’argument vers un cas d’arrêt.',
        '3': 'Les fonctions récursives utilisent au contraire un paramètre entier qui décroît vers le cas de base.'
      },
      notions: ['concept.recursivite']
    },
    {
      stem: 'Dans l’exécution de Fact(3), dans quel ordre les multiplications s’effectuent-elles ?',
      opts: [
        'Toutes d’un seul coup avant le premier appel récursif',
        'Uniquement pendant la descente, sans jamais remonter de résultat',
        'Elles ne s’exécutent pas car Fact(1) s’arrête sans rien renvoyer',
        'Pendant la remontée des résultats, une fois le cas de base Fact(1) = 1 atteint'
      ],
      answer: 3,
      exp: 'Les appels descendent jusqu’au cas de base Fact(1) = 1, puis les résultats remontent : Fact(2) = 2, Fact(3) = 6.',
      refutations: {
        '0': 'Fact(3) ne peut pas calculer 3 * Fact(2) avant de connaître le résultat de Fact(2).',
        '1': 'La descente empile les appels en attente ; les produits se calculent au retour.',
        '2': 'Fact(1) renvoie justement 1, ce qui débloque toute la remontée.'
      },
      notions: ['concept.recursivite']
    },
    {
      stem: 'Que renvoie pgcd(a, 0) dans la définition retenue en cours ?',
      opts: ['Abs(a)', '0 pour tout entier a', 'a même si a est négatif', 'Une erreur de division par zéro'],
      answer: 0,
      exp: 'Tout entier non nul divise 0, donc le plus grand diviseur commun positif de a et 0 est Abs(a) (et pgcd(0, 0) = 0).',
      refutations: {
        '1': 'Pour a = 8 et b = 0, 8 divise à la fois 8 et 0, donc pgcd(8, 0) vaut 8 et non 0.',
        '2': 'Par définition, le PGCD est toujours positif ou nul : pour a = -8, il faut Abs(-8) = 8.',
        '3': 'Le cas b = 0 est justement traité en tête avant tout calcul de a MOD b.'
      },
      notions: ['concept.recursivite', 'kw.abs']
    },
    {
      stem: 'Que renvoie pgcd(0, 0) selon la convention du cours ?',
      opts: ['1', '0', 'Une erreur fatale', 'Infini'],
      answer: 1,
      exp: 'Avec Si b = 0 Alors Retourner Abs(a), pour a = 0 et b = 0 la fonction renvoie Abs(0) = 0.',
      refutations: {
        '0': 'La convention mathématique et algorithmique standard pose pgcd(0, 0) = 0, pas 1.',
        '2': 'Comme b = 0 est intercepté par le cas de base, aucune division par 0 n’est exécutée.',
        '3': 'Un algorithme renvoie un entier fini : ici Abs(0) = 0.'
      },
      notions: ['concept.recursivite', 'kw.abs']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez les trois mécanismes clés : arrêt anticipé (bulles), exclusion du milieu (dichotomie) et cas de base (récursivité).' },
    { cls: 'mid', text: '50–69 % — Retracez à la main la descente/remontée de Fact(3) et une recherche dichotomique avec cible absente.' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez pgcd sur les couples négatifs et nuls ainsi que le nombre de passages du tri à bulles.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise recherchée — passez au chapitre 10 « Synthèse et conception d’algorithmes ».' }
  ],

  flashcards: [
    { q: 'Quelle est la précondition de la recherche dichotomique et pourquoi exclure milieu ?', a: 'Le tableau doit être trié ; poser gauche ← milieu + 1 ou droite ← milieu − 1 garantit que la zone rétrécit strictement à chaque tour.' },
    { q: 'Quelles deux conditions garantissent l’arrêt d’une fonction récursive ?', a: 'Un cas de base terminal et un argument entier qui diminue strictement vers ce cas de base à chaque appel.' },
    { q: 'Que vaut pgcd(a, 0) (y compris pour a < 0 et a = 0) ?', a: 'Abs(a) — toujours positif ou nul, avec la convention pgcd(0, 0) = 0.' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
