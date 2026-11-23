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
    { text: '<strong>choisir</strong> le type adapté (<code>Entier</code>, <code>Réel</code>, <code>Chaîne</code>, <code>Booléen</code>) pour représenter une donnée ;', covers: ['q1', 'q2', 'algo-c2-e4'] },
    { text: '<strong>évaluer</strong> une expression en respectant les priorités et <strong>formater</strong> un réel avec <code>Formater</code> ;', covers: ['q3', 'q4', 'algo-c2-e6', 'algo-c2-e2'] },
    { text: '<strong>calculer</strong> un quotient entier (<code>DIV</code>) et un reste (<code>MOD</code>) et <strong>distinguer</strong> troncature vers zéro et quotient plancher ;', covers: ['q5', 'q6', 'q7', 'algo-c2-e5', 'algo-c2-e7'] },
    { text: '<strong>appliquer</strong> <code>DIV</code> et <code>MOD</code> pour calculer une remise arrondie vers le bas, découper une durée ou décomposer un entier ;', covers: ['q8', 'q9', 'algo-c2-e8', 'algo-c2-e9', 'algo-c2-e10'] },
    { text: '<strong>permuter</strong> deux variables sans perte de valeur à l’aide d’une variable temporaire.', covers: ['q10', 'algo-c2-e1'] }
  ],

  blocks: [
    {
      title: 'Les quatre types de base : Entier, Réel, Chaîne et Booléen',
      notions: ['concept.types', 'kw.booleen'],
      explanation:
        '<p>En algorithmique, chaque variable a un <strong>type</strong> déclaré avant <code>Début</code>. Le type fixe les valeurs permises et les opérations autorisées :</p>' +
        '<table><tr><th>Type</th><th>Valeurs possibles</th><th>Exemples</th></tr>' +
        '<tr><td><code>Entier</code></td><td>Nombres entiers positifs, négatifs ou nuls</td><td><code>0</code>, <code>42</code>, <code>-7</code></td></tr>' +
        '<tr><td><code>Réel</code></td><td>Nombres décimaux (point décimal dans le code)</td><td><code>3.14</code>, <code>-0.5</code>, <code>12.0</code></td></tr>' +
        '<tr><td><code>Chaîne</code></td><td>Suite de caractères entre guillemets</td><td><code>"Awa"</code>, <code>"42"</code>, <code>""</code></td></tr>' +
        '<tr><td><code>Booléen</code></td><td>Exactement deux valeurs logiques</td><td><code>VRAI</code>, <code>FAUX</code></td></tr></table>' +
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
        '<p>Pour afficher un nombre réel avec un nombre précis de chiffres après le point (par exemple deux décimales sur une note ou un prix), ' +
        'la notation du cours dispose du prédéfini <code>Formater(valeur, nbDecimales)</code> : <code>Formater(13.8, 2)</code> renvoie le texte <code>"13.80"</code>.</p>' +
        '<div class="pseudo">Algorithme Bulletin<br>Variable cc, ex : Entier<br>Variable moy : Réel<br>Début<br>&nbsp;&nbsp;cc ← 12<br>&nbsp;&nbsp;ex ← 15<br>&nbsp;&nbsp;moy ← 0.4 * cc + 0.6 * ex<br>&nbsp;&nbsp;Écrire Formater(moy, 2)<br>Fin</div>' +
        '<div class="out">13.80</div>',
      analogy:
        'une calculatrice scientifique puis une imprimante de tickets : l’expression calcule le nombre exact en mémoire, et <code>Formater</code> décide combien de chiffres imprimer sur le ticket.',
      worked: {
        title: 'calculer (10 + 14) / 2 contre 10 + 14 / 2',
        steps: [
          { label: 'Sans parenthèses : 10 + 14 / 2', before: 'La division est prioritaire sur +', after: '14 / 2 = 7, puis 10 + 7 = 17 (faux pour une moyenne !)' },
          { label: 'Avec parenthèses : (10 + 14) / 2', before: 'Les parenthèses imposent la somme d’abord', after: '24 / 2 = 12' },
          { label: 'Mise en forme à 2 décimales', before: 'Formater(12, 2)', after: '"12.00"' }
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
        '<p>La division réelle <code>7 / 2</code> vaut <code>3.5</code>. En algorithmique, on a souvent besoin du <strong>quotient entier</strong> et du <strong>reste</strong> :</p>' +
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
        title: 'calculer une remise de 15 % sur 999 F et vérifier -7 DIV 4',
        steps: [
          { label: 'Remise entière', before: 'totalPlein = 999, taux = 15', after: 'remise ← (999 * 15) DIV 100 = 14985 DIV 100 = 149 (arrondi vers le bas)' },
          { label: 'Net à payer', before: 'net ← totalPlein - remise', after: 'net = 999 - 149 = 850' },
          { label: 'Quotient plancher négatif', before: '-7 / 4 = -1.75', after: 'Vers moins l’infini : -7 DIV 4 = -2 et -7 MOD 4 = 1 (car 4 × (-2) + 1 = -7)' }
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
        title: 'découper 3665 secondes en heures, minutes et secondes',
        steps: [
          { label: 'Heures', before: 'total = 3665', after: 'heures ← 3665 DIV 3600 = 1 ; reste ← 3665 MOD 3600 = 65' },
          { label: 'Minutes', before: 'reste = 65', after: 'minutes ← 65 DIV 60 = 1' },
          { label: 'Secondes', before: 'reste = 65', after: 'secondes ← 65 MOD 60 = 5 → affichage : 1 h 1 min 5 s' }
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
      { term: '4 types', line: 'Entier (sans virgule), Réel (décimal), Chaîne (texte entre guillemets), Booléen (VRAI / FAUX).', example: 'Variable ok : Booléen' },
      { term: 'Priorités', line: 'Parenthèses > *, /, DIV, MOD > +, -. Mettre des parenthèses en cas de doute.', example: '(a + b) / 2' },
      { term: 'Formater', line: 'Formater(x, k) met un réel en forme avec k chiffres après le point.', example: 'Formater(13.8, 2) → 13.80' },
      { term: 'DIV et MOD', line: 'Quotient entier et reste : a = b × (a DIV b) + (a MOD b), 0 ≤ r < b pour a ≥ 0, b > 0.', example: '17 DIV 5 = 3 ; 17 MOD 5 = 2' },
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
        'VRAI est un Booléen tandis que "VRAI" est une Chaîne de quatre caractères',
        'VRAI est une variable non déclarée alors que "VRAI" est un Entier',
        'Les deux sont invalides car le pseudo-code n’accepte que des nombres'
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
      stem: 'Que produit Écrire Formater(12, 2) ?',
      opts: ['"12" (sans décimale)', '"12.2"', '"14"', '"12.00"'],
      answer: 3,
      exp: 'Formater(valeur, 2) affiche exactement deux chiffres après le point décimal, soit 12.00.',
      refutations: {
        '0': '12 serait affiché par Écrire 12 sans appel à Formater.',
        '1': 'Le second argument 2 indique le nombre de décimales souhaité, pas le chiffre à coller après le point.',
        '2': 'Formater ne fait pas d’addition : il met en forme l’affichage d’un nombre réel.'
      },
      notions: ['kw.formater']
    },
    {
      stem: 'On répartit 23 élèves par groupes de 4. Que valent 23 DIV 4 et 23 MOD 4 ?',
      opts: [
        '5 groupes complets et 3 élèves restants',
        '6 groupes complets et 1 élève restant',
        '4 groupes complets et 7 élèves restants',
        '5.75 groupes et 0 élève restant'
      ],
      answer: 0,
      exp: '23 = 4 × 5 + 3 avec 0 ≤ 3 < 4 : le quotient entier vaut 5 et le reste vaut 3.',
      refutations: {
        '1': '4 × 6 = 24 dépasse 23 : on ne peut pas former 6 groupes complets.',
        '2': 'Un reste doit être strictement inférieur au diviseur 4 : 7 contient encore un groupe de 4.',
        '3': 'DIV renvoie toujours un entier, jamais un nombre décimal comme 5.75.'
      },
      notions: ['kw.div-mod', 'concept.division-entiere']
    },
    {
      stem: 'Selon la convention du quotient plancher (celle de l’interpréteur du cours), que vaut -7 DIV 4 ?',
      opts: ['-1 (entier)', '-2', '2', '-1.75'],
      answer: 1,
      exp: '-7 / 4 = -1,75 ; en arrondissant vers moins l’infini (quotient plancher), on obtient -2.',
      refutations: {
        '0': '-1 correspond à la troncature vers zéro, pas au quotient plancher.',
        '2': 'Le quotient d’un négatif par un positif est négatif, jamais +2.',
        '3': 'DIV produit toujours un Entier ; -1.75 est le résultat de la division réelle /.'
      },
      notions: ['kw.div-mod', 'concept.division-entiere']
    },
    {
      stem: 'En troncature vers zéro, que vaut -7 mod 3 (avec -7 div 3 = -2) ?',
      opts: ['2', '1', '-1', '-2'],
      answer: 2,
      exp: 'On garde l’égalité -7 = 3 × (-2) + (-1) : en troncature vers zéro, le reste vaut -1.',
      refutations: {
        '0': '2 est le reste en quotient plancher (où -7 DIV 3 = -3, car 3 × (-3) + 2 = -7).',
        '1': '3 × (-2) + 1 = -5 ≠ -7 : l’égalité fondamentale n’est pas vérifiée.',
        '3': '-2 est le quotient entier en troncature vers zéro, pas le reste.'
      },
      notions: ['concept.division-entiere']
    },
    {
      stem: 'Un article coûte 99 F avec 50 % de remise arrondie vers le bas. Quelle formule donne la bonne remise entière ?',
      opts: [
        '(99 DIV 100) * 50',
        '99 DIV 50',
        '(99 MOD 100) * 50',
        '(99 * 50) DIV 100'
      ],
      answer: 3,
      exp: '99 × 50 = 4950, puis 4950 DIV 100 = 49 : multiplier avant de diviser évite de perdre les dizaines et unités.',
      refutations: {
        '0': '99 DIV 100 vaut 0 : la remise serait nulle (0 × 50 = 0) au lieu de 49.',
        '1': '99 DIV 50 vaut 1, ce qui calcule combien de fois 50 entre dans 99, pas 50 % de 99.',
        '2': '99 MOD 100 vaut 99, puis multiplié par 50 donne 4950 (100 fois trop grand).'
      },
      notions: ['kw.div-mod', 'concept.expressions']
    },
    {
      stem: 'Pour découper 3665 secondes en heures, minutes et secondes, quelle erreur donne 61 minutes au lieu de 1 ?',
      opts: [
        'Calculer minutes ← 3665 DIV 60 au lieu de (3665 MOD 3600) DIV 60',
        'Calculer heures ← 3665 DIV 3600 au lieu de 3665 MOD 3600',
        'Calculer secondes ← 3665 MOD 60 au lieu de 3665 DIV 60',
        'Utiliser une variable de type Entier pour les minutes'
      ],
      answer: 0,
      exp: '3665 DIV 60 compte aussi les 60 minutes déjà extraites dans l’heure : il faut diviser le reste 3665 MOD 3600 par 60.',
      refutations: {
        '1': '3665 DIV 3600 = 1 heure est bien le calcul correct des heures complètes.',
        '2': '3665 MOD 60 = 5 donne correctement les secondes restantes, jamais 61 minutes.',
        '3': 'Le nombre de minutes dans une durée découpée est bien un Entier compris entre 0 et 59.'
      },
      notions: ['kw.div-mod', 'concept.division-entiere']
    },
    {
      stem: 'Avec a = 4 et b = 9, quelle suite d’instructions échange correctement a et b ?',
      opts: [
        'a ← b ; b ← a',
        'temp ← a ; a ← b ; b ← temp',
        'temp ← a ; b ← a ; a ← temp',
        'a ← temp ; temp ← b ; b ← a'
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
