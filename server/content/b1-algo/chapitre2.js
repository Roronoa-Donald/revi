'use strict';

/**
 * Chapitre 2 de « Algorithmique B1 » au gabarit V2 (Vague 2).
 * Notation du cours uniquement (Décision 2) : pseudo-code (←, Écrire, Lire, DIV, MOD, Booléen, Formater).
 * Préserve F108 (conventions vers zéro vs moins l'infini, égalité a = b*q + r) et l'exigence reportée
 * du pilote (quotient plancher -7 DIV 4, convention de remise arrondie vers le bas avant soustraction).
 */

const exercises = require('./chapitre2-exercices');

const chapter = {
  template: 2,
  n: 2,
  title: 'Variables, types, affectation, DIV et MOD',
  short: 'Variables & DIV/MOD',
  toc: 'Types Entier, Réel, Chaîne, Booléen, priorité des opérateurs, Formater, division entière DIV, reste MOD et permutation.',
  time: '≈ 2 h 30 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Au chapitre 1, vous avez calculé l’aire d’un rectangle et le total simple d’une commande. ' +
      'Mais dès qu’une caisse doit appliquer une <strong>remise en pourcentage</strong>, calculer une <strong>moyenne à deux décimales</strong> ' +
      'ou découper un chronomètre en <strong>heures, minutes et secondes</strong>, les quatre opérations ordinaires ne suffisent plus : ' +
      'il faut choisir le bon <strong>type</strong>, maîtriser la <strong>division entière</strong> (<code>DIV</code> et <code>MOD</code>) et ' +
      'savoir formater un résultat réel.</p>',
    prereqs: [
      { ref: 'Ch.1 §2', notion: 'kw.ecrire', text: 'Afficher du texte et des résultats de calculs avec <code>Écrire</code>.' },
      { ref: 'Ch.1 §3', notion: 'kw.variables', text: 'Déclarer une variable avant <code>Début</code> et lui ranger une valeur avec <code>←</code>.' },
      { ref: 'Ch.1 §4', notion: 'kw.lire', text: 'Lire une donnée au clavier avec <code>Lire</code>.' },
      { ref: 'Ch.1 §5', notion: 'concept.trace', text: 'Suivre l’évolution de chaque variable dans une table de trace.' }
    ]
  },

  objectives: [
    { text: '<strong>choisir</strong> le type adapté (<code>Entier</code>, <code>Réel</code>, <code>Chaîne</code>, <code>Booléen</code>) et déclarer une constante (<code>Constantes</code>) ;', covers: ['q1', 'q2', 'q4', 'algo-c2-e4'] },
    { text: '<strong>évaluer</strong> une expression en respectant les priorités (complément hors évaluation : <code>Formater</code>) ;', covers: ['q3', 'q7', 'q8', 'algo-c2-e6', 'algo-c2-e2'] },
    { text: '<strong>calculer</strong> un reste avec <code>MOD</code> (complément hors évaluation : <code>DIV</code> et conventions sur les négatifs) ;', covers: ['q5', 'q6', 'algo-c2-e5', 'algo-c2-e7'] },
    { text: '<strong>appliquer</strong> le reste <code>MOD</code> (et le complément <code>DIV</code>) pour décomposer une durée ou un nombre ;', covers: ['q9', 'algo-c2-e8', 'algo-c2-e9', 'algo-c2-e10'] },
    { text: '<strong>permuter</strong> deux variables sans perte de valeur à l’aide d’une variable temporaire.', covers: ['q10', 'algo-c2-e1'] }
  ],

  blocks: [
    {
      title: 'Les quatre types de base : Entier, Réel, Chaîne et Booléen',
      notions: ['concept.types', 'kw.booleen'],
      explanation:
        '<p>En algorithmique, chaque variable a un <strong>type</strong> déclaré avant <code>Début</code> dans la section <code>Variables</code> (la forme singulière <code>Variable</code> est aussi acceptée). Le type fixe les valeurs permises et les opérations autorisées :</p>' +
        '<table><tr><th>Type</th><th>Valeurs possibles</th><th>Exemples</th></tr>' +
        '<tr><td><code>Entier</code></td><td>Nombres entiers positifs, négatifs ou nuls</td><td><code>0</code>, <code>42</code>, <code>-7</code></td></tr>' +
        '<tr><td><code>Réel</code></td><td>Nombres décimaux (point décimal dans le code)</td><td><code>3.14</code>, <code>-0.5</code>, <code>12.0</code></td></tr>' +
        '<tr><td><code>Chaîne</code></td><td>Suite de caractères entre guillemets</td><td><code>"Awa"</code>, <code>"42"</code>, <code>""</code></td></tr>' +
        '<tr><td><code>Booléen</code></td><td>Exactement deux valeurs logiques</td><td><code>VRAI</code>, <code>FAUX</code></td></tr></table>' +
        '<p><strong>Constantes (support B1).</strong> Une valeur fixe durant toute l’exécution se déclare avant <code>Début</code> avec <code>Constantes PI = 3.14</code> (formes équivalentes acceptées : <code>Constante</code> au singulier, bloc multi-lignes ou <code>←</code>). Tenter de modifier une constante après sa déclaration provoque une erreur.</p>' +
        '<div class="pseudo">Algorithme AireDisque<br>Constantes PI = 3.14<br>Variables r, aire : Réel<br>Début<br>&nbsp;&nbsp;Lire(r)<br>&nbsp;&nbsp;aire ← PI * r * r<br>&nbsp;&nbsp;Écrire(aire)<br>Fin</div>' +
        '<p>Attention : <code>"42"</code> (entre guillemets) est une <code>Chaîne</code> de deux caractères, pas un <code>Entier</code>. ' +
        'Le type <code>Booléen</code> servira dès le chapitre 3 pour décider quelles instructions exécuter.</p>',
      analogy:
        'quatre formats de casiers dans un entrepôt : un casier à billes entières (<code>Entier</code>), une éprouvette graduée (<code>Réel</code>), ' +
        'une boîte à étiquettes textuelles (<code>Chaîne</code>) et un simple interrupteur allumé/éteint (<code>Booléen</code> : <code>VRAI</code> ou <code>FAUX</code>).',
      worked: {
        title: 'déclarer les variables d’une fiche étudiant',
        steps: [
          { label: 'Âge : 19 ans', before: 'Nombre sans virgule', after: 'Variable age : Entier' },
          { label: 'Moyenne : 14.25', before: 'Nombre décimal', after: 'Variable moyenne : Réel' },
          { label: 'Nom : "Kofi" et admis : oui/non', before: 'Un texte et un état binaire', after: 'Variable nom : Chaîne ; Variable admis : Booléen (admis ← VRAI)' }
        ]
      },
      pitfall: {
        symptom: 'Déclarer une moyenne ou un prix avec centimes en <code>Entier</code>, ou confondre <code>"VRAI"</code> (chaîne) avec <code>VRAI</code> (booléen).',
        correction: 'Dès qu’une partie décimale peut exister, déclarez <code>Réel</code>. Les constantes booléennes <code>VRAI</code> et <code>FAUX</code> s’écrivent sans guillemets.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: 'Quatre questions pour choisir le type : faut-il <strong>compter</strong> (<code>Entier</code>), <strong>mesurer</strong> avec décimales (<code>Réel</code>), <strong>nommer</strong> du texte (<code>Chaîne</code>) ou <strong>trancher</strong> <code>VRAI</code>/<code>FAUX</code> (<code>Booléen</code>) ?',
      practice: ['algo-c2-e4']
    },
    {
      title: 'Expressions, priorités et formatage des réels (Formater)',
      notions: ['concept.expressions', 'kw.formater'],
      explanation:
        '<p>Une <strong>expression</strong> combine variables, constantes et opérateurs pour produire une valeur. L’ordre d’évaluation suit la priorité mathématique :</p>' +
        '<ol><li>les <strong>parenthèses</strong> <code>( … )</code> d’abord ;</li>' +
        '<li>la multiplication <code>*</code> (ou <code>×</code>), la division réelle <code>/</code>, <code>DIV</code> et <code>MOD</code> (de gauche à droite) ;</li>' +
        '<li>l’addition <code>+</code> et la soustraction <code>-</code> (de gauche à droite).</li></ol>' +
        '<p><strong>Complément (hors évaluation du support B1) :</strong> pour afficher un nombre réel avec un nombre précis de chiffres après le point (par exemple deux décimales sur une note ou un prix), ' +
        'l’interpréteur du cours propose le prédéfini <code>Formater(valeur, nbDecimales)</code> : <code>Formater(13.8, 2)</code> renvoie le texte <code>"13.80"</code>.</p>' +
        '<div class="pseudo">Algorithme Bulletin<br>Variables cc, ex : Entier<br>Variables moy : Réel<br>Début<br>&nbsp;&nbsp;cc ← 12<br>&nbsp;&nbsp;ex ← 15<br>&nbsp;&nbsp;moy ← 0.4 * cc + 0.6 * ex<br>&nbsp;&nbsp;Écrire(Formater(moy, 2))<br>Fin</div>' +
        '<div class="out">13.80</div>',
      analogy:
        'une calculatrice scientifique puis une imprimante de tickets : l’expression calcule le nombre exact en mémoire, et <code>Formater</code> décide combien de chiffres imprimer sur le ticket.',
      worked: {
        title: 'calculer (8 + 16) / 2 contre 8 + 16 / 2',
        steps: [
          { label: 'Sans parenthèses : 8 + 16 / 2', before: 'La division est prioritaire sur +', after: '16 / 2 = 8, puis 8 + 8 = 16 (faux pour une moyenne !)' },
          { label: 'Avec parenthèses : (8 + 16) / 2', before: 'Les parenthèses imposent la somme d’abord', after: '24 / 2 = 12 (moyenne exacte)' },
          { label: 'Priorité du produit : 3 + 5 * 2', before: 'La multiplication passe avant +', after: '5 * 2 = 10, puis 3 + 10 = 13' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>moyenne ← a + b / 2</code> sans parenthèses autour de <code>a + b</code>.',
        correction: 'La division <code>/</code> étant prioritaire sur <code>+</code>, seul <code>b</code> est divisé par 2. Écrivez toujours <code>(a + b) / 2</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Parenthèses, puis produits/divisions, puis additions/soustractions ; <code>Formater</code> agit à l’affichage, jamais au milieu d’un calcul. »',
      practice: ['algo-c2-e6', 'algo-c2-e2']
    },
    {
      title: 'Division entière (DIV) et reste (MOD)',
      notions: ['kw.div-mod', 'concept.division-entiere'],
      explanation:
        '<p>La division réelle <code>7 / 2</code> vaut <code>3.5</code>. Le support B1 utilise l’opérateur <code>MOD</code> pour obtenir le <strong>reste</strong> d’une division entière (ex. <code>n MOD 2 = 0</code> pour tester la parité). ' +
        '<strong>Complément (hors évaluation du support B1) :</strong> l’interpréteur propose aussi <code>DIV</code> pour le <strong>quotient entier</strong> :</p>' +
        '<ul><li><code>a DIV b</code> donne le quotient entier de <code>a</code> par <code>b</code> (avec $b \\neq 0$) ;</li>' +
        '<li><code>a MOD b</code> donne le reste associé.</li></ul>' +
        '<p>Pour tout dividende $a \\ge 0$ et tout diviseur $b > 0$, ils vérifient l’égalité fondamentale :</p>' +
        '<p>$$a = b \\times (a \\text{ DIV } b) + (a \\text{ MOD } b) \\qquad \\text{avec } 0 \\le (a \\text{ MOD } b) < b$$</p>' +
        '<p><strong>Conventions sur les entiers négatifs (à connaître).</strong> Dès que le dividende est négatif, deux conventions existent selon les systèmes et sujets d’examen :</p>' +
        '<table><tr><th>Convention</th><th>Direction de l’arrondi</th><th>Exemple <code>-7 DIV 3</code> et <code>-7 MOD 3</code></th><th>Exemple <code>-7 DIV 4</code> et <code>-7 MOD 4</code></th></tr>' +
        '<tr><td>Troncature <strong>vers zéro</strong></td><td>Supprime la partie décimale</td><td><code>-7 div 3 = -2</code> et <code>-7 mod 3 = -1</code></td><td><code>-7 div 4 = -1</code> et <code>-7 mod 4 = -3</code></td></tr>' +
        '<tr><td><strong>Quotient plancher</strong> (vers <strong>moins l’infini</strong>)</td><td>Entier immédiatement inférieur ($\\lfloor a/b \\rfloor$)</td><td><code>-7 DIV 3 = -3</code> et <code>-7 MOD 3 = 2</code></td><td><code>-7 DIV 4 = -2</code> et <code>-7 MOD 4 = 1</code></td></tr></table>' +
        '<p><strong>Convention de l’interpréteur du cours : quotient plancher (<code>-7 DIV 4 = -2</code>).</strong> Dans notre interpréteur de pseudo-code, ' +
        '<code>DIV</code> calcule le quotient plancher (arrondi vers moins l’infini) et <code>MOD</code> garde le signe du diviseur : <code>-7 DIV 4</code> vaut <code>-2</code> ' +
        'et <code>-7 MOD 4</code> vaut <code>1</code> (on vérifie : $4 \\times (-2) + 1 = -7$). Pour les nombres positifs, les deux conventions coïncident toujours.</p>' +
        '<div class="pseudo">Algorithme DivisionNegative<br>Variable a : Entier<br>Début<br>&nbsp;&nbsp;a ← -7<br>&nbsp;&nbsp;Écrire a DIV 3, " ", a MOD 3<br>&nbsp;&nbsp;Écrire a DIV 4, " ", a MOD 4<br>Fin</div>' +
        '<div class="out">-3 2\n-2 1</div>' +
        '<p><strong>Convention de remise entière.</strong> Pour calculer une remise de <code>taux</code> % sur un montant entier, <strong>on arrondit la remise vers le bas avant de la soustraire</strong> : ' +
        '<code>remise ← (totalPlein * taux) DIV 100</code>, puis <code>net ← totalPlein - remise</code>.</p>',
      analogy:
        'pour des entiers positifs, ranger des œufs dans des boîtes de 6 : avec 17 œufs, <code>17 DIV 6 = 2</code> donne les boîtes complètes et <code>17 MOD 6 = 5</code> les œufs restants (pour les négatifs en quotient plancher, pensez plutôt à une droite graduée où l’on recule jusqu’à l’entier immédiatement à gauche).',
      worked: {
        title: 'répartir 37 billes par sachets de 8 et vérifier -9 DIV 4',
        steps: [
          { label: 'Sachets complets (DIV)', before: '37 billes par paquets de 8', after: '37 DIV 8 = 4 sachets complets (4 × 8 = 32)' },
          { label: 'Billes restantes (MOD)', before: '37 - 32 = 5', after: '37 MOD 8 = 5 (vérification : 8 × 4 + 5 = 37 et 0 <= 5 < 8)' },
          { label: 'Quotient plancher négatif', before: '-9 / 4 = -2.25', after: 'Vers moins l’infini : -9 DIV 4 = -3 et -9 MOD 4 = 3 (car 4 × (-3) + 3 = -9)' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>(totalPlein DIV 100) * taux</code> au lieu de <code>(totalPlein * taux) DIV 100</code>, ou diviser par 0.',
        correction: 'Diviser d’abord par 100 jette les unités et dizaines avant de multiplier (pour 99 F et 50 %, 99 DIV 100 donnerait 0 !). Multipliez toujours avant d’appliquer <code>DIV 100</code>, et vérifiez que le diviseur n’est jamais nul.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« <strong>DIV</strong> = combien de paquets complets ; <strong>MOD</strong> = ce qui déborde du dernier paquet. »',
      practice: ['algo-c2-e5', 'algo-c2-e7', 'algo-c2-e8']
    },
    {
      title: 'Décomposer en cascade et permuter deux variables',
      notions: ['concept.permutation', 'kw.div-mod', 'concept.division-entiere'],
      explanation:
        '<p>Deux motifs reviennent dans presque tous les algorithmes de base :</p>' +
        '<ul><li><strong>Décomposer une durée (ou un nombre) :</strong> on extrait la plus grande unité par <code>DIV</code>, on conserve le reste par <code>MOD</code>, puis on recommence sur ce reste. ' +
        'Pour des secondes : <code>heures ← total DIV 3600</code>, <code>reste ← total MOD 3600</code>, <code>minutes ← reste DIV 60</code>, <code>secondes ← reste MOD 60</code>. ' +
        'Vérifiez toujours les bornes <strong>59</strong> (<code>0 h 0 min 59 s</code>), <strong>60</strong> (<code>0 h 1 min 0 s</code>) et <strong>3600</strong> (<code>1 h 0 min 0 s</code>).</li>' +
        '<li><strong>Permuter deux variables sans perte :</strong> comme chaque affectation écrase l’ancienne valeur (<code>a ← b</code> efface aussitôt le contenu initial de <code>a</code>), ' +
        'échanger deux variables exige une troisième variable temporaire <code>temp</code> : on sauvegarde <code>a</code> dans <code>temp</code>, on copie <code>b</code> dans <code>a</code>, puis on recopie <code>temp</code> dans <code>b</code>.</li></ul>' +
        '<div class="pseudo">Algorithme Permuter<br>Variable a, b, temp : Entier<br>Début<br>&nbsp;&nbsp;a ← 3<br>&nbsp;&nbsp;b ← 8<br>&nbsp;&nbsp;temp ← a<br>&nbsp;&nbsp;a ← b<br>&nbsp;&nbsp;b ← temp<br>&nbsp;&nbsp;Écrire a, " ", b<br>Fin</div>' +
        '<div class="out">8 3</div>',
      analogy:
        'rendre la monnaie avec des billets de 100, puis de 10, puis des pièces de 1 (<code>DIV</code> prend les gros billets, <code>MOD</code> garde le reste) ; ' +
        'et pour permuter deux variables, échanger le contenu de deux verres pleins (eau et jus) en utilisant un troisième verre vide (<code>temp</code>).',
      worked: {
        title: 'emballer 75 œufs en plateaux de 12 puis boîtes de 4',
        steps: [
          { label: 'Plateaux de 12', before: 'total = 75', after: 'plateaux ← 75 DIV 12 = 6 ; reste ← 75 MOD 12 = 3' },
          { label: 'Boîtes de 4 sur le reste', before: 'reste = 3', after: 'boites ← 3 DIV 4 = 0' },
          { label: 'Œufs isolés', before: 'reste = 3', after: 'isoles ← 3 MOD 4 = 3 → 6 plateaux, 0 boîte, 3 œufs' }
        ]
      },
      pitfall: {
        symptom: 'Calculer <code>minutes ← total DIV 60</code> au lieu de <code>reste DIV 60</code> : pour 3665 s, cela donne 61 minutes au lieu de 1 !',
        correction: 'Après avoir extrait les heures avec <code>DIV 3600</code>, travaillez impérativement sur le reste <code>total MOD 3600</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Gros paquets d’abord (<code>DIV 3600</code>), puis reste (<code>MOD 3600</code>), puis paquets moyens (<code>DIV 60</code>), puis miettes (<code>MOD 60</code>) ; pour permuter, toujours un 3e verre vide. »',
      practice: ['algo-c2-e1', 'algo-c2-e9', 'algo-c2-e10']
    }
  ],

  memo: {
    items: [
      { term: '4 types & Constantes', line: 'Entier, Réel, Chaîne, Booléen (VRAI / FAUX) ; Constantes PI = 3.14 déclare une valeur immuable.', example: 'Constantes PI = 3.14 ; Variables ok : Booléen' },
      { term: 'Priorités', line: 'Parenthèses > *, /, MOD (et complément DIV) > +, -. Mettre des parenthèses en cas de doute.', example: '(a + b) / 2' },
      { term: 'Formater (complément)', line: 'Complément hors évaluation : Formater(x, k) met un réel en forme avec k chiffres après le point.', example: 'Formater(13.8, 2) → 13.80' },
      { term: 'MOD (et complément DIV)', line: 'Reste MOD (support B1) et quotient entier DIV (complément) : a = b × (a DIV b) + (a MOD b), 0 ≤ r < b.', example: '17 MOD 5 = 2 ; 17 DIV 5 = 3' },
      { term: 'Négatifs', line: 'Troncature vers zéro (-7 div 3 = -2, mod = -1) vs quotient plancher vers -∞ (-7 DIV 4 = -2, MOD = 1).', example: 'Interpréteur : quotient plancher' },
      { term: 'Remise & durée', line: 'Remise : (total * taux) DIV 100 (arrondi bas). Durée : DIV 3600, MOD 3600, DIV 60, MOD 60.', example: '3665 s → 1 h 1 min 5 s' },
      { term: 'Permutation', line: 'Troisième variable temporaire indispensable pour ne pas écraser une valeur.', example: 'temp ← a ; a ← b ; b ← temp' }
    ],
    pitfalls: [
      '"42" entre guillemets est une Chaîne, pas un Entier.',
      'a + b / 2 divise seulement b par 2 ; écrivez (a + b) / 2.',
      'Pour une remise, multipliez avant DIV 100 ; pour une durée, appliquez DIV 60 sur le reste MOD 3600.'
    ]
  },

  questions: [
    {
      stem: 'Quel type choisir pour stocker la moyenne d’un élève susceptible de valoir 13.75 ?',
      opts: ['Réel', 'Entier', 'Chaîne', 'Booléen'],
      answer: 0,
      exp: 'Un nombre avec partie décimale se représente par le type Réel.',
      refutations: {
        '1': 'Un Entier ne stocke que des nombres sans virgule : il ne peut pas représenter 13.75.',
        '2': 'Une Chaîne stocke du texte : on ne peut pas faire directement des calculs arithmétiques dessus.',
        '3': 'Un Booléen ne prend que deux valeurs (VRAI ou FAUX), pas une note chiffrée.'
      },
      notions: ['concept.types']
    },
    {
      stem: 'Quelle est la différence entre la valeur VRAI et la valeur "VRAI" ?',
      opts: [
        'Aucune : les guillemets sont toujours facultatifs en pseudo-code',
        'Sans guillemets, VRAI est un Booléen ; "VRAI" est une Chaîne de quatre caractères',
        'VRAI désigne une variable non déclarée alors que "VRAI" est un Entier',
        'Les deux écritures sont invalides car le pseudo-code n’accepte que des nombres'
      ],
      answer: 1,
      exp: 'Sans guillemets, VRAI est une constante booléenne ; entre guillemets, "VRAI" est un simple texte.',
      refutations: {
        '0': 'Les guillemets changent le type : tout ce qu’ils entourent devient une Chaîne de caractères.',
        '2': 'VRAI est une constante logique du langage, et "VRAI" est une Chaîne, jamais un Entier.',
        '3': 'Le pseudo-code manipule quatre types de base : Entier, Réel, Chaîne et Booléen.'
      },
      notions: ['kw.booleen', 'concept.types']
    },
    {
      stem: 'Que vaut l’expression 10 + 14 / 2 ?',
      opts: ['12', '24', '17', '7'],
      answer: 2,
      exp: 'La division est prioritaire sur l’addition : 14 / 2 = 7, puis 10 + 7 = 17.',
      refutations: {
        '0': '12 serait le résultat de (10 + 14) / 2 avec des parenthèses autour de la somme.',
        '1': '24 est seulement la somme 10 + 14 sans aucune division.',
        '3': '7 est seulement le résultat de 14 / 2, sans ajouter 10.'
      },
      notions: ['concept.expressions']
    },
    {
      stem: 'Dans le support B1, que garantit une déclaration Constantes PI = 3.14 avant Début ?',
      opts: [
        'Une nouvelle affectation PI ← 4 reste autorisée',
        'Son identificateur ne fonctionne que pour des entiers',
        'La valeur 3.14 est enregistrée comme une Chaîne',
        'Sa valeur 3.14 reste fixe durant toute l’exécution'
      ],
      answer: 3,
      exp: 'Une constante déclarée dans la section Constantes conserve sa valeur initiale du début à la fin du programme : toute réaffectation est refusée.',
      refutations: {
        '0': 'À la différence d’une variable, une constante ne peut pas être réaffectée dans le corps de l’algorithme.',
        '1': 'Une constante peut contenir un Réel (3.14), un Entier, une Chaîne ou un Booléen.',
        '2': '3.14 est écrit sans guillemets : c’est une valeur numérique de type Réel, pas une Chaîne.'
      },
      notions: ['concept.types']
    },
    {
      stem: 'On répartit 23 élèves par équipes de 4. Que vaut le reste 23 MOD 4 ?',
      opts: [
        '3 élèves restants',
        '5 équipes entières',
        '4 élèves par groupe',
        '0 élève restant'
      ],
      answer: 0,
      exp: '23 = 4 × 5 + 3 avec 0 ≤ 3 < 4 : l’opérateur MOD renvoie le reste de la division entière, soit 3.',
      refutations: {
        '1': '5 correspond au nombre d’équipes complètes (le quotient), pas au reste renvoyé par MOD.',
        '2': '4 est le diviseur (la taille d’une équipe), et un reste est toujours strictement inférieur au diviseur.',
        '3': 'Le reste vaudrait 0 uniquement si 23 était un multiple exact de 4, ce qui est faux (4 × 5 = 20).'
      },
      notions: ['kw.div-mod', 'concept.division-entiere']
    },
    {
      stem: 'Quelle expression vaut 0 si et seulement si l’entier n est un multiple de 5 ?',
      opts: ['n / 5', 'n MOD 5', '5 MOD n', 'n - 5'],
      answer: 1,
      exp: 'Un entier n est multiple de 5 exactement lorsque le reste de sa division par 5 (n MOD 5) est nul.',
      refutations: {
        '0': 'n / 5 donne le quotient réel (ex. 10 / 5 = 2, jamais 0 pour un multiple non nul).',
        '2': '5 MOD n inverse dividende et diviseur : pour n = 10, 5 MOD 10 vaut 5 et non 0.',
        '3': 'n - 5 vaut 0 uniquement pour n = 5, pas pour les autres multiples comme 10 ou 15.'
      },
      notions: ['kw.div-mod', 'concept.division-entiere']
    },
    {
      stem: 'Que vaut l’expression (4 + 6) * 3 - 2 en respectant les priorités opératoires ?',
      opts: ['20', '22', '28', '10'],
      answer: 2,
      exp: 'Les parenthèses s’évaluent d’abord (4 + 6 = 10), puis la multiplication (10 * 3 = 30), puis la soustraction (30 - 2 = 28).',
      refutations: {
        '0': '20 serait obtenu en évaluant 4 + 6 * 3 - 2 sans les parenthèses autour de 4 + 6.',
        '1': '22 résulte de 4 + 6 * 3 sans tenir compte des parenthèses ni du - 2 final.',
        '3': '10 correspond à (4 + 6) * (3 - 2), comme si la soustraction était entre parenthèses.'
      },
      notions: ['concept.expressions']
    },
    {
      stem: 'Un étudiant écrit moy ← a + b / 2 avec a = 12 et b = 8. Quelle valeur obtient moy ?',
      opts: [
        '10 (la moyenne exacte)',
        '20 (la somme sans division)',
        '4 (uniquement la moitié de b)',
        '16 (seul b est divisé par 2)'
      ],
      answer: 3,
      exp: 'Sans parenthèses, la division / est prioritaire sur + : b / 2 vaut 4, puis 12 + 4 donne 16 au lieu de 10.',
      refutations: {
        '0': 'Pour obtenir 10, il faut ajouter des parenthèses autour de la somme : (a + b) / 2.',
        '1': '20 ignore complètement la division par 2 pourtant présente dans l’expression.',
        '2': '4 est uniquement le résultat partiel de b / 2, avant l’addition avec a = 12.'
      },
      notions: ['concept.expressions']
    },
    {
      stem: 'Une course dure 135 secondes. Que vaut 135 MOD 60 pour obtenir les secondes restantes après les minutes complètes ?',
      opts: [
        '15 secondes restantes',
        '2 minutes complètes',
        '75 secondes au total',
        '60 secondes par minute'
      ],
      answer: 0,
      exp: '135 = 2 × 60 + 15 : après 2 minutes complètes (120 secondes), il reste 15 secondes.',
      refutations: {
        '1': '2 est le nombre de minutes complètes, pas le reste de secondes renvoyé par MOD 60.',
        '2': '75 ne retire qu’une seule minute (135 - 60) alors que 135 contient deux minutes entières.',
        '3': 'Le reste modulo 60 est toujours strictement inférieur à 60 (compris entre 0 et 59).'
      },
      notions: ['kw.div-mod', 'concept.division-entiere']
    },
    {
      stem: 'Avec a = 4 et b = 9, quelle suite d’instructions échange correctement a et b ?',
      opts: [
        'Écrasement direct : a ← b ; b ← a',
        'Sauvegarde puis échange : temp ← a ; a ← b ; b ← temp',
        'Double copie de a : temp ← a ; b ← a ; a ← temp',
        'Lecture avant initialisation : a ← temp ; temp ← b ; b ← a'
      ],
      answer: 1,
      exp: 'On sauvegarde d’abord a dans temp (4), on écrase a par b (9), puis on recopie temp (4) dans b.',
      refutations: {
        '0': 'Sans variable temporaire, a ← b écrase 4 et les deux variables finissent à 9.',
        '2': 'b ← a écrase 9 par 4 : la valeur 9 est définitivement perdue.',
        '3': 'temp n’a pas encore de valeur au début : a ← temp écrase 4 par une valeur indéfinie.'
      },
      notions: ['concept.permutation']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez les blocs 1 à 3 : les quatre types, la priorité des opérateurs et le couple DIV/MOD.' },
    { cls: 'mid', text: '50–69 % — Refaites les exercices guidés sur DIV/MOD et vérifiez les bornes 59, 60 et 3600.' },
    { cls: 'good', text: '70–94 % — Solide : relisez la distinction entre troncature vers zéro et quotient plancher.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise recherchée — passez au chapitre 3 « Conditions (test alternatif) ».' }
  ],

  flashcards: [
    { q: 'Quels sont les quatre types de base en pseudo-code ?', a: 'Entier, Réel, Chaîne et Booléen (VRAI / FAUX).' },
    { q: 'Quelle égalité relie dividende a, diviseur b, quotient q et reste r (a ≥ 0, b > 0) ?', a: 'a = b × (a DIV b) + (a MOD b), avec 0 ≤ (a MOD b) < b.' },
    { q: 'Différence entre troncature vers zéro et quotient plancher sur un négatif ?', a: 'Vers zéro : -7 div 3 = -2, -7 mod 3 = -1. Quotient plancher (vers moins l’infini, interpréteur du cours) : -7 DIV 3 = -3, -7 MOD 3 = 2 (et -7 DIV 4 = -2).' },
    { q: 'Comment calculer une remise entière de taux % arrondie vers le bas ?', a: 'remise ← (totalPlein * taux) DIV 100, puis net ← totalPlein - remise.' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
