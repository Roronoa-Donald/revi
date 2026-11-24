'use strict';

/**
 * Chapitre 1 de « Algorithmique B1 » au gabarit V2 (migré depuis le pilote Vague 1 vers le générateur).
 * Notation du cours uniquement (Décision 2) : ←, Écrire, Lire, Variable, Algorithme, Début, Fin.
 */

const exercises = require('./chapitre1-exercices');
const qcmData = require('./chapitre1-qcm.json');

const Q_NOTIONS = [
  ['concept.algorithme'],
  ['concept.algorithme'],
  ['kw.variables'],
  ['kw.ecrire'],
  ['concept.identificateur'],
  ['kw.variables', 'concept.trace'],
  ['kw.lire'],
  ['kw.variables'],
  ['concept.trace'],
  ['concept.algorithme']
];

const chapter = {
  template: 2,
  n: 1,
  title: 'Introduction à l’algorithmique',
  short: 'Introduction',
  toc: 'Définition, propriétés, premier algorithme (Écrire, variables, affectation ←, Lire) et table de trace.',
  time: '≈ 2 h de travail',
  free: true,

  before: {
    why:
      '<p><strong>Situation.</strong> Vous devez expliquer à quelqu’un qui n’a jamais préparé de thé comment infuser une tasse de thé pas à pas, ' +
      'sans jamais laisser place à l’interprétation : quelle quantité d’eau verser, à quelle température chauffer, combien de minutes laisser infuser. ' +
      'C’est exactement l’algorithmique : décrire une méthode de résolution de façon <em>précise</em>, <em>finie</em> et <em>non ambiguë</em>, ' +
      'avant de l’écrire avec la notation de ce cours, le <strong>pseudo-code</strong>.</p>',
    prereqs: []
  },

  objectives: [
    { text: '<strong>définir</strong> un algorithme et ses quatre propriétés (finitude, non-ambiguïté, effectivité, généralité) ;', covers: ['q1', 'q2', 'q10', 'algo-c1-e4'] },
    { text: '<strong>écrire</strong> un premier algorithme qui affiche un message (<code>Algorithme</code>, <code>Début</code>, <code>Fin</code>, <code>Écrire</code>) ;', covers: ['q4', 'algo-c1-e4', 'algo-c1-e5'] },
    { text: '<strong>déclarer</strong> des variables, choisir un identificateur valide et ranger une valeur avec <code>←</code> ;', covers: ['q3', 'q5', 'q8', 'algo-c1-e6'] },
    { text: '<strong>faire lire</strong> une donnée avec <code>Lire</code> et écrire un algorithme complet : entrée, traitement, sortie ;', covers: ['q7', 'algo-c1-e8', 'algo-c1-e10', 'algo-c1-e11', 'algo-c1-e12'] },
    { text: '<strong>dérouler</strong> un algorithme à la main dans une table de trace.', covers: ['q6', 'q9', 'algo-c1-e7', 'algo-c1-e9'] }
  ],

  blocks: [
    {
      title: 'Qu’est-ce qu’un algorithme ?',
      notions: ['concept.algorithme'],
      explanation:
        '<p><strong>Définition.</strong> Un algorithme est une suite <em>finie</em> et <em>ordonnée</em> d’instructions <em>non ambiguës</em> qui, ' +
        'appliquée à des données d’entrée, produit un résultat attendu en un temps fini.</p>' +
        '<table><tr><th>Propriété</th><th>Ce qu’elle signifie</th></tr>' +
        '<tr><td>Fini</td><td>Il se termine obligatoirement après un nombre fini d’étapes.</td></tr>' +
        '<tr><td>Non ambigu</td><td>Chaque instruction n’admet qu’une seule interprétation possible.</td></tr>' +
        '<tr><td>Effectif</td><td>Chaque étape est concrètement réalisable par l’exécutant.</td></tr>' +
        '<tr><td>Général</td><td>Il résout toute une classe de problèmes (ex. l’aire de <em>n’importe quel</em> rectangle), pas un seul cas particulier.</td></tr></table>' +
        '<p>Une recette écrite en français reste ambiguë. Pour qu’un ordinateur l’exécute, on l’écrit dans une notation précise, le <strong>pseudo-code</strong>. ' +
        'C’est la notation de tout ce cours ; elle s’apprend instruction par instruction. Ce chapitre traite la <strong>séquence</strong> (des instructions l’une après l’autre) ; ' +
        'le test alternatif viendra au chapitre 3 et les boucles aux chapitres 4 et 5.</p>',
      analogy:
        'une recette de thé précise : des ingrédients (les données d’entrée), des étapes ordonnées (les instructions), une tasse prête (la sortie). ' +
        '« Chauffer un certain temps » est ambigu ; « porter l’eau à 90 °C puis infuser 3 minutes » est non ambigu.',
      worked: {
        title: 'juger si une consigne est un algorithme valide',
        steps: [
          { label: 'Consigne proposée', before: '« Cuire les pâtes jusqu’à ce qu’elles soient bonnes. »', after: 'On examine chaque propriété.' },
          { label: 'Test de non-ambiguïté', before: '« bonnes » dépend du goût de chacun', after: 'Deux personnes agissent différemment : la consigne est ambiguë.' },
          { label: 'Correction', before: 'Remplacer le critère flou par une mesure', after: '« Cuire 9 minutes dans l’eau bouillante salée, puis égoutter. »' }
        ]
      },
      pitfall: {
        symptom: 'Écrire un algorithme figé sur un seul exemple (ex. calculer seulement pour 5 et 3) au lieu de lire des données.',
        correction: 'Un algorithme général fonctionne pour n’importe quelles valeurs conformes au problème : on lit les données et on calcule à partir de leurs noms.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: 'Quatre questions à poser à toute méthode : s’arrête-t-elle (<strong>fini</strong>), dit-elle une seule chose (<strong>non ambigu</strong>), sait-on faire chaque étape (<strong>effectif</strong>), marche-t-elle pour tous les cas (<strong>général</strong>) ?',
      practice: []
    },
    {
      title: 'Un premier algorithme : en-tête, Début, Fin et Écrire',
      notions: ['kw.algorithme', 'kw.ecrire'],
      explanation:
        '<p>Un algorithme commence par son <strong>en-tête</strong> (le mot <code>Algorithme</code> suivi de son nom), puis son corps, placé entre ' +
        '<code>Début</code> et <code>Fin</code>. Dans le support B1, l’instruction <code>Écrire(…)</code> affiche quelque chose à l’écran.</p>' +
        '<div class="pseudo">Algorithme Bonjour<br>Début<br>&nbsp;&nbsp;Écrire("Bonjour")<br>Fin</div>' +
        '<div class="out">Bonjour</div>' +
        '<p>Ce qui est entre guillemets est un <strong>texte</strong> : il s’affiche tel quel, espaces comprises. Plusieurs éléments séparés par une virgule ' +
        's’affichent les uns à la suite des autres sur la même ligne ; chaque nouvelle instruction <code>Écrire</code> commence une nouvelle ligne. ' +
        'Sans guillemets, une expression comme <code>4 + 1</code> est un <strong>calcul</strong> : c’est son résultat qui s’affiche.</p>' +
        '<div class="pseudo">Algorithme Essai<br>Début<br>&nbsp;&nbsp;Écrire("Salut ", "Tom")<br>&nbsp;&nbsp;Écrire("4 + 1")<br>&nbsp;&nbsp;Écrire(4 + 1)<br>Fin</div>' +
        '<div class="out">Salut Tom\n4 + 1\n5</div>' +
        '<p><strong>Formes équivalentes acceptées.</strong> L’interpréteur du cours accepte aussi <code>Écrire "Bonjour"</code> sans parenthèses, ' +
        'ainsi que le synonyme historique <code>Afficher(…)</code> parfois vu dans les diapos d’introduction (la notation retenue dans tout ce cours reste <code>Écrire</code> ; note : <code>Écrire</code> concatène directement ses arguments, tandis qu’<code>Afficher</code> les sépare par une espace).</p>',
      analogy:
        'une lettre officielle : le titre en haut (<code>Algorithme</code>), la formule d’ouverture (<code>Début</code>), le message prononcé à voix haute (<code>Écrire</code>), puis la signature de clôture (<code>Fin</code>).',
      worked: {
        title: 'prédire la sortie de Écrire avec ou sans guillemets',
        steps: [
          { label: 'Ligne 1', before: 'Écrire "4 + 1"', after: 'Des guillemets entourent le tout : l’écran affiche le texte littéral 4 + 1.' },
          { label: 'Ligne 2', before: 'Écrire 4 + 1', after: 'Aucun guillemet : l’ordinateur calcule 4 + 1 et affiche 5.' },
          { label: 'Ligne 3', before: 'Écrire "Total : ", 4 + 1', after: 'Un texte puis un calcul sur la même ligne : Total : 5.' }
        ]
      },
      pitfall: {
        symptom: 'Mettre une expression arithmétique entre guillemets (<code>Écrire "2 + 3"</code>) en s’attendant à voir <code>5</code>.',
        correction: 'Les guillemets figent un texte brut. Pour afficher le résultat d’un calcul, écrivez <code>Écrire 2 + 3</code> sans guillemets.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Guillemets = recopier tel quel ; sans guillemets = calculer d’abord. »',
      practice: ['algo-c1-e4', 'algo-c1-e5']
    },
    {
      title: 'Les variables, les identificateurs et l’affectation ←',
      notions: ['kw.variables', 'concept.identificateur'],
      explanation:
        '<p>Pour retenir une valeur pendant que l’algorithme travaille, on utilise une <strong>variable</strong>. Une <strong>constante</strong>, au contraire, garde la même valeur du début à la fin (comme π).</p>' +
        '<ul>' +
        '<li><strong>Identificateur :</strong> le nom d’une variable ou de l’algorithme. Il est formé de lettres, de chiffres et du tiret bas <code>_</code> uniquement, sans espace ni tiret <code>-</code>, et ne commence jamais par un chiffre : <code>longueur_1</code> est valide, <code>1longueur</code>, <code>ma longueur</code> et <code>longueur-1</code> ne le sont pas.</li>' +
        '<li><strong>Type :</strong> la nature de ce que la boîte contient : <code>Entier</code> (nombre sans virgule : <code>5</code>, <code>-12</code>), <code>Réel</code> (<code>3.14</code>) et <code>Chaîne</code> (du texte).</li>' +
        '<li><strong>Déclaration :</strong> avant <code>Début</code>, la section <code>Variables nom1, nom2 : Type</code> crée les boîtes (et <code>Constantes PI = 3.14</code> déclare une constante immuable).</li>' +
        '</ul>' +
        '<p>La flèche <code>←</code> (<strong>affectation</strong>) calcule d’abord ce qui est à sa <em>droite</em>, puis range le résultat dans la variable à sa <em>gauche</em>. ' +
        'Ce qui était dans la boîte est remplacé : l’ancienne valeur est perdue.</p>' +
        '<div class="pseudo">Algorithme Boites<br>Variables a, b : Entier<br>Début<br>&nbsp;&nbsp;a ← 2<br>&nbsp;&nbsp;b ← a + 6<br>&nbsp;&nbsp;a ← b × 3<br>&nbsp;&nbsp;Écrire(a)<br>&nbsp;&nbsp;Écrire(b)<br>Fin</div>' +
        '<div class="out">24\n8</div>' +
        '<p><strong>Formes équivalentes acceptées.</strong> L’interpréteur accepte indifféremment <code>Variables</code> ou <code>Variable</code>, <code>Constantes</code> ou <code>Constante</code>, ' +
        'et au clavier <code>←</code> peut s’écrire <code>&lt;-</code> (et <code>×</code> s’écrit <code>*</code>). Les parenthèses fixent l’ordre des calculs : <code>2 × (3 + 4)</code> donne 14. Une ligne qui commence par <code>//</code> est un commentaire ignoré à l’exécution.</p>',
      analogy:
        'une boîte étiquetée qui ne contient qu’un seul papier à la fois : l’étiquette est l’identificateur, le papier est la valeur. Glisser un nouveau papier dans la boîte jette l’ancien.',
      worked: {
        title: 'suivre trois affectations successives',
        steps: [
          { label: 'a ← 2', before: 'a = ?, b = ?', after: 'a = 2, b = ?' },
          { label: 'b ← a + 6', before: 'on lit a (2), on calcule 2 + 6 = 8', after: 'a = 2, b = 8' },
          { label: 'a ← b × 3', before: 'on lit b (8), on calcule 8 × 3 = 24 ; l’ancien 2 disparaît', after: 'a = 24, b = 8' }
        ]
      },
      pitfall: {
        symptom: 'Croire que <code>c ← c + 1</code> est impossible ou écrire la flèche à l’envers (<code>2 ← a</code>).',
        correction: 'La flèche va toujours de droite (valeur calculée) vers gauche (variable qui reçoit). Dans <code>c ← c + 1</code>, on lit l’ancienne valeur à droite, on ajoute 1, puis on range le nouveau résultat dans <code>c</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: 'La pointe de la flèche <code>←</code> montre toujours la boîte où l’on range le résultat.',
      practice: ['algo-c1-e6']
    },
    {
      title: 'Lire une donnée : l’algorithme complet',
      notions: ['kw.lire'],
      explanation:
        '<p><code>Lire(x)</code> (forme du support B1 ; la forme sans parenthèses <code>Lire x</code> est également acceptée) attend que l’utilisateur saisisse une valeur au clavier et la range dans la variable <code>x</code>, qui doit avoir été déclarée. ' +
        'Avec <code>Lire</code>, <code>←</code> et <code>Écrire</code>, un algorithme suit toujours le même fil : <strong>entrée</strong> (ce qu’on lit), ' +
        '<strong>traitement</strong> (ce qu’on calcule), <strong>sortie</strong> (ce qu’on écrit).</p>' +
        '<div class="pseudo">Algorithme AireRectangle<br>Variables longueur, largeur, aire : Entier<br>Début<br>&nbsp;&nbsp;Écrire("Longueur ?")<br>&nbsp;&nbsp;Lire(longueur)<br>&nbsp;&nbsp;Écrire("Largeur ?")<br>&nbsp;&nbsp;Lire(largeur)<br>&nbsp;&nbsp;aire ← longueur × largeur<br>&nbsp;&nbsp;Écrire("Aire = ", aire)<br>Fin</div>' +
        '<p>Si l’utilisateur saisit 5 puis 3, l’écran affiche :</p>' +
        '<div class="out">Longueur ?\nLargeur ?\nAire = 15</div>',
      analogy:
        'un distributeur de billets : vous entrez votre montant (<code>Lire</code>), la machine vérifie et calcule (<code>←</code>), puis elle affiche et distribue le résultat (<code>Écrire</code>).',
      worked: {
        title: 'structurer un algorithme qui calcule le triple d’un entier',
        steps: [
          { label: 'Entrée', before: 'Il faut recevoir un entier inconnu à l’avance', after: 'Variables n, resultat : Entier ; Lire(n)' },
          { label: 'Traitement', before: 'Calculer le triple de n', after: 'resultat ← n × 3' },
          { label: 'Sortie', before: 'Afficher le résultat calculé', after: 'Écrire(resultat)' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>Lire("n")</code> avec des guillemets, ou oublier de déclarer la variable avant <code>Début</code>.',
        correction: '<code>Lire</code> attend le nom d’une variable déclarée, sans guillemets : <code>Lire(n)</code> (ou <code>Lire n</code>).',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Toujours dans l’ordre du flux : recevoir (<code>Lire</code>), transformer (<code>←</code>), montrer (<code>Écrire</code>). »',
      practice: ['algo-c1-e8', 'algo-c1-e10', 'algo-c1-e11']
    },
    {
      title: 'La table de trace : dérouler un algorithme à la main',
      notions: ['concept.trace', 'concept.permutation'],
      explanation:
        '<p><strong>Définition.</strong> Dérouler un algorithme instruction par instruction en notant, dans une colonne par variable, la valeur après chaque ligne s’appelle construire sa ' +
        '<strong>table de trace</strong>. Une variable qui n’a pas encore reçu de valeur se note <code>?</code>.</p>' +
        '<div class="pseudo">Algorithme DoubleSomme<br>Variable a, b, somme, doubleSomme : Entier<br>Début<br>&nbsp;&nbsp;Lire a<br>&nbsp;&nbsp;Lire b<br>&nbsp;&nbsp;somme ← a + b<br>&nbsp;&nbsp;doubleSomme ← somme × 2<br>&nbsp;&nbsp;Écrire doubleSomme<br>Fin</div>' +
        '<table><tr><th>Étape exécutée</th><th>a</th><th>b</th><th>somme</th><th>doubleSomme</th><th>Affichage écran</th></tr>' +
        '<tr><td>Après <code>Lire a</code> (saisie 5)</td><td>5</td><td>?</td><td>?</td><td>?</td><td>—</td></tr>' +
        '<tr><td>Après <code>Lire b</code> (saisie 3)</td><td>5</td><td>3</td><td>?</td><td>?</td><td>—</td></tr>' +
        '<tr><td>Après <code>somme ← a + b</code></td><td>5</td><td>3</td><td>8</td><td>?</td><td>—</td></tr>' +
        '<tr><td>Après <code>doubleSomme ← somme × 2</code></td><td>5</td><td>3</td><td>8</td><td>16</td><td>—</td></tr>' +
        '<tr><td>Après <code>Écrire doubleSomme</code></td><td>5</td><td>3</td><td>8</td><td>16</td><td><code>16</code></td></tr></table>' +
        '<p><strong>Piège : une valeur écrasée est perdue.</strong> Vouloir échanger deux boîtes avec <code>x ← y</code> puis <code>y ← x</code> écrase la valeur de <code>x</code> dès la première ligne : ' +
        'pour permuter, il faut une troisième variable <code>copie ← x</code>, puis <code>x ← y</code>, puis <code>y ← copie</code>.</p>',
      analogy:
        'un film passé image par image : au lieu de deviner la fin, on note l’état exact de chaque boîte après chaque instruction.',
      worked: {
        title: 'repérer l’échec de x ← y puis y ← x (départ x = 1, y = 2)',
        steps: [
          { label: 'Départ', before: 'x = 1, y = 2', after: 'Les deux valeurs sont présentes.' },
          { label: 'Après x ← y', before: 'x reçoit la valeur de y (2)', after: 'x = 2, y = 2 (le 1 est perdu !)' },
          { label: 'Après y ← x', before: 'y reçoit la valeur actuelle de x (2)', after: 'x = 2, y = 2 — échec ; une variable copie est indispensable.' }
        ]
      },
      pitfall: {
        symptom: 'Piège : une valeur écrasée est perdue — faire <code>x ← y</code> puis <code>y ← x</code> en croyant que les deux valeurs s’échangent simultanément.',
        correction: 'Les instructions s’exécutent une par une : sauvegardez d’abord <code>x</code> dans une troisième variable (<code>copie ← x</code>, <code>x ← y</code>, <code>y ← copie</code>).',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Pour échanger deux verres pleins, il faut un troisième verre vide. »',
      practice: ['algo-c1-e7', 'algo-c1-e12']
    }
  ],

  memo: {
    items: [
      { term: 'Algorithme', line: 'Suite finie, ordonnée et non ambiguë d’instructions ; 4 propriétés : fini, non ambigu, effectif, général.', example: 'Recette mesurée' },
      { term: 'Structure', line: 'En-tête, déclarations avant Début, instructions entre Début et Fin.', example: 'Algorithme Nom … Début … Fin' },
      { term: 'Écrire', line: 'Affiche un texte entre guillemets tel quel, ou le résultat d’un calcul sans guillemets (Écrire(…) ou Écrire …, Afficher accepté).', example: 'Écrire("Aire = ", a)' },
      { term: 'Variables & ←', line: 'Boîte typée (Entier, Réel, Chaîne) ou constante (Constantes PI = 3.14) ; ← (ou <-) écrase l’ancienne valeur.', example: 'Variables x : Entier ; x ← 5' },
      { term: 'Lire', line: 'Attend une saisie clavier et la range dans la variable déclarée (Lire(x) ou Lire x).', example: 'Lire(longueur)' },
      { term: 'Table de trace', line: 'Une colonne par variable, une ligne par instruction, ? avant première valeur.', example: 'Permuter avec une 3e variable' }
    ],
    pitfalls: [
      'Guillemets autour d’un calcul : Écrire "2 + 3" affiche 2 + 3, pas 5.',
      'Identificateur interdit : pas de chiffre au début, pas d’espace, pas de tiret -.',
      'Écrasement lors d’une permutation : x ← y puis y ← x perd la valeur initiale de x.'
    ]
  },

  questions: qcmData.questions.map((q, idx) => ({
    stem: q.stem,
    opts: q.options,
    answer: q.answer,
    exp: q.exp,
    refutations: q.refutations,
    notions: Q_NOTIONS[idx] || ['concept.algorithme']
  })),

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Notions insuffisamment maîtrisées — reprenez les blocs 2 à 5 pas à pas.' },
    { cls: 'mid', text: '50–69 % — Compréhension partielle — refaites les exercices guidés et la table de trace.' },
    { cls: 'good', text: '70–94 % — Bonne maîtrise — relisez les explications des questions ratées avant d’enchaîner.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise recherchée — passez au chapitre 2 « Variables, types et affectation ».' }
  ],

  flashcards: [
    { q: 'Quelles sont les quatre propriétés d’un algorithme ?', a: 'Fini, non ambigu, effectif et général.' },
    { q: 'Différence entre Écrire "2 + 3" et Écrire 2 + 3 ?', a: 'Avec guillemets : texte littéral 2 + 3. Sans guillemets : résultat du calcul, soit 5.' },
    { q: 'Que fait la flèche ← (affectation) ?', a: 'Elle calcule la droite puis range le résultat dans la variable de gauche (l’ancienne valeur est perdue).' },
    { q: 'Comment échanger x et y sans perdre de valeur ?', a: 'Utiliser une troisième variable : copie ← x ; x ← y ; y ← copie.' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
