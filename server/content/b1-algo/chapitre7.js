'use strict';

/**
 * Chapitre 7 de « Algorithmique B1 » au gabarit V2 (Vague 2).
 * Notation du cours uniquement (Décision 2) : Fonction…Retourner…FinFonction, Procédure…FinProcédure,
 * Longueur, Tableau[1..n], ←, Écrire, Lire.
 * Préserve F113 (réaffectation locale vs modification d'un tableau/liste partagé, portée locale vs globale).
 */

const exercises = require('./chapitre7-exercices');

const chapter = {
  template: 2,
  n: 7,
  title: 'Fonctions et procédures (complément hors programme)',
  short: 'Fonctions & Procédures (complément)',
  toc: 'Complément hors support B1 (non évalué à l’examen) : découpage modulaire, Fonction avec Retourner, Procédure, paramètres, portée locale/globale, tableaux partagés et prédicats.',
  time: '≈ 2 h 30 de travail',
  complement: {
    label: 'Complément hors programme — hors supports B1 Algorithmique',
    detail: 'Les supports enseignants B1 s’arrêtent aux boucles (fascicule 0006). Ce chapitre 7 est proposé comme complément : hors QCM d’évaluation, hors simulateur d’examen et sans case de maîtrise.'
  },

  before: {
    why:
      '<p><strong>Situation.</strong> Dès qu’un algorithme dépasse trente lignes — lire des notes, calculer une moyenne, vérifier si un nombre est premier, afficher un rapport — tout écrire d’un seul bloc devient illisible et oblige à recopier le même code à plusieurs endroits. ' +
      'Découper le problème en <strong>sous-programmes</strong> (<code>Fonction</code> et <code>Procédure</code>) permet d’écrire, tester et réutiliser chaque brique séparément.</p>',
    prereqs: [
      { ref: 'Ch.4 §1–§2', notion: 'kw.pour', text: 'Écrire une boucle <code>Pour</code> bornée et un accumulateur.' },
      { ref: 'Ch.6 §1', notion: 'kw.tableau', text: 'Déclarer et parcourir un tableau <code>T[1..n]</code>.' }
    ]
  },

  objectives: [
    { text: '<strong>écrire</strong> une <code>Fonction</code> qui calcule et renvoie un résultat exploitable avec <code>Retourner</code> ;', covers: ['q1', 'q2', 'algo-c7-e4', 'algo-c7-e1'] },
    { text: '<strong>distinguer</strong> une <code>Fonction</code> (valeur renvoyée) d’une <code>Procédure</code> (action sans valeur de retour) ;', covers: ['q3', 'q4', 'algo-c7-e5', 'algo-c7-e6'] },
    { text: '<strong>distinguer</strong> portée locale et globale, <strong>utiliser</strong> <code>Longueur(T)</code> et <strong>prévoir</strong> l’effet d’une réaffectation locale face à un tableau partagé ;', covers: ['q5', 'q6', 'q7', 'q8', 'algo-c7-e7', 'algo-c7-e2'] },
    { text: '<strong>composer</strong> un prédicat (fonction booléenne) avec une autre fonction ou boucle.', covers: ['q9', 'q10', 'algo-c7-e8', 'algo-c7-e3'] }
  ],

  blocks: [
    {
      title: 'La Fonction : calculer et renvoyer avec Retourner',
      notions: ['kw.fonction'],
      explanation:
        '<p>Une <strong>Fonction</strong> reçoit zéro, un ou plusieurs <strong>paramètres</strong>, effectue un calcul et renvoie une valeur au programme appelant grâce à <code>Retourner</code>. ' +
        'Sitôt <code>Retourner</code> exécuté, la fonction s’arrête immédiatement et son appel est remplacé par la valeur renvoyée.</p>' +
        '<div class="pseudo">Algorithme DemoTriple<br>Variable res : Entier<br><br>Fonction Triple(x : Entier) : Entier<br>Début<br>&nbsp;&nbsp;Retourner 3 * x<br>FinFonction<br><br>Début<br>&nbsp;&nbsp;res ← Triple(4) + Triple(5)<br>&nbsp;&nbsp;Écrire res<br>Fin</div>' +
        '<div class="out">27</div>' +
        '<p><strong>Règle essentielle :</strong> <code>Retourner</code> et <code>Écrire</code> ne font pas la même chose. ' +
        '<code>Écrire</code> affiche sur l’écran mais ne transmet aucune valeur à l’appelant ; <code>Retourner</code> transmet un résultat réutilisable dans une expression (comme <code>Triple(4) + Triple(5)</code>).</p>',
      analogy:
        'une touche de calculatrice scientifique (comme $x^2$ ou $\\sqrt{x}$) : vous fournissez un nombre en entrée, la touche calcule et vous rend le résultat pour que vous puissiez l’additionner aussitôt à autre chose.',
      worked: {
        title: 'suivre res ← Triple(4) + Triple(5)',
        steps: [
          { label: 'Appel Triple(4)', before: 'x reçoit 4', after: 'Retourner 3 * 4 renvoie 12.' },
          { label: 'Appel Triple(5)', before: 'x reçoit 5', after: 'Retourner 3 * 5 renvoie 15.' },
          { label: 'Addition', before: 'res ← 12 + 15', after: 'res vaut 27 ; Écrire res affiche 27.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>Écrire 3 * x</code> à la place de <code>Retourner 3 * x</code> dans une fonction : l’appelant ne reçoit aucune valeur exploitable.',
        correction: 'Une fonction de calcul utilise toujours <code>Retourner</code> ; l’affichage se fait dans le programme principal (ou dans une procédure dédiée).',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Une <code>Fonction</code> calcule et rend une valeur avec <code>Retourner</code> ; <code>Écrire</code> affiche seulement. »',
      practice: ['algo-c7-e4', 'algo-c7-e1']
    },
    {
      title: 'La Procédure : exécuter une action sans valeur de retour',
      notions: ['kw.procedure'],
      explanation:
        '<p>Lorsque le rôle d’un sous-programme est d’<strong>accomplir une action</strong> (afficher un menu, tracer un cadre, modifier une case d’un tableau) sans produire de valeur à affecter, on écrit une <strong>Procédure</strong>. ' +
        'Elle n’indique pas de type de retour, ne contient pas de <code>Retourner valeur</code> et s’appelle comme une <strong>instruction autonome</strong>.</p>' +
        '<div class="pseudo">Algorithme DemoProcedure<br><br>Procédure Saluer(nom : Chaîne)<br>Début<br>&nbsp;&nbsp;Écrire "Bonjour ", nom<br>FinProcédure<br><br>Début<br>&nbsp;&nbsp;Saluer("Ada")<br>&nbsp;&nbsp;Saluer("Alan")<br>Fin</div>' +
        '<div class="out">Bonjour Ada\nBonjour Alan</div>' +
        '<table><tr><th>Critère</th><th>Fonction</th><th>Procédure</th></tr>' +
        '<tr><td>Type de retour</td><td>Oui (<code>: Entier</code>, <code>: Réel</code>, <code>: Booléen</code>…)</td><td>Aucun</td></tr>' +
        '<tr><td>Instruction finale</td><td><code>Retourner expression</code></td><td>Pas de valeur retournée</td></tr>' +
        '<tr><td>Appel</td><td>Dans une expression : <code>r ← Carre(5)</code></td><td>Instruction seule : <code>Saluer("Ada")</code></td></tr></table>',
      analogy:
        'un ordre donné à un assistant (« Imprime ce titre en haut de la page ») : l’action est exécutée directement, sans que l’assistant vous rende un nombre à mettre dans un calcul.',
      worked: {
        title: 'tracer les deux appels Saluer("Ada") puis Saluer("Alan")',
        steps: [
          { label: 'Appel 1', before: 'nom reçoit "Ada"', after: 'Écrit "Bonjour Ada" puis revient juste après Saluer("Ada").' },
          { label: 'Appel 2', before: 'nom reçoit "Alan"', after: 'Écrit "Bonjour Alan" puis termine l’algorithme.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>x ← Saluer("Ada")</code> sur une procédure, ou oublier les parenthèses d’appel.',
        correction: 'Une procédure ne renvoie rien : appelez-la seule sur sa ligne (<code>Saluer("Ada")</code>).',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« <code>Fonction</code> = valeur à récupérer ; <code>Procédure</code> = action autonome à exécuter. »',
      practice: ['algo-c7-e5', 'algo-c7-e6']
    },
    {
      title: 'Portée locale, globale, Longueur(T) et tableau partagé',
      notions: ['concept.portee', 'kw.longueur'],
      explanation:
        '<p>Les variables créées à l’intérieur d’une fonction ou d’une procédure sont <strong>locales</strong> : elles n’existent que pendant cet appel et disparaissent à la fin du sous-programme. ' +
        'Une boucle <code>Pour</code> ou un test <code>Si</code> à l’intérieur d’une fonction <strong>ne crée pas</strong> de nouvelle portée : les variables créées dedans restent visibles dans toute la fonction. ' +
        'À l’inverse, une variable déclarée au niveau du programme principal est <strong>globale</strong> : la modifier depuis une fonction crée un <strong>effet de bord</strong> caché, source fréquente de bogues — on préfère transmettre les données par paramètres.</p>' +
        '<p><strong>Taille d’un tableau reçu :</strong> un paramètre tableau se déclare par son seul nom (ex. <code>Procédure Modifier(liste)</code>). Dans le sous-programme, la fonction prédéfinie <code>Longueur(T)</code> renvoie le nombre d’éléments de <code>T[1..n]</code>, ce qui permet de le parcourir par <code>Pour i De 1 À Longueur(T) Faire</code>.</p>' +
        '<p><strong>Réaffectation locale vs tableau (ou liste) partagé :</strong> un paramètre simple (<code>Entier</code>, <code>Réel</code>, <code>Chaîne</code>, <code>Booléen</code>) est copié (passage par valeur). ' +
        'Pour un tableau passé en paramètre, <strong>réaffecter le nom du paramètre reste une réaffectation locale</strong> sans effet sur l’appelant, mais <strong>modifier une case</strong> (<code>liste[1] ← 42</code>) agit sur le <strong>tableau partagé</strong> (ou liste partagée) et reste <strong>visible par l’appelant</strong> :</p>' +
        '<div class="pseudo">Algorithme DemoPorteeTableau<br><br>Procédure Remplacer(liste)<br>Début<br>&nbsp;&nbsp;Tableau autre[1..1] : Entiers<br>&nbsp;&nbsp;autre[1] ← 99<br>&nbsp;&nbsp;liste ← autre<br>FinProcédure<br><br>Procédure Modifier(liste)<br>Début<br>&nbsp;&nbsp;liste[1] ← 42<br>FinProcédure<br><br>Début<br>&nbsp;&nbsp;Tableau t[1..2] : Entiers<br>&nbsp;&nbsp;t[1] ← 1<br>&nbsp;&nbsp;t[2] ← 2<br>&nbsp;&nbsp;Remplacer(t)<br>&nbsp;&nbsp;Écrire t[1], " ", t[2]<br>&nbsp;&nbsp;Modifier(t)<br>&nbsp;&nbsp;Écrire t[1], " ", t[2]<br>Fin</div>' +
        '<div class="out">1 2\n42 2</div>',
      analogy:
        'une photocopie (pour un paramètre simple : votre camarade annote sa copie sans toucher à votre original) contre un cahier original prêté (pour un tableau : s’il pose un autre cahier sur son bureau, le vôtre reste intact ; s’il écrit sur la page 1 de votre cahier, le changement reste visible quand il vous le rend).',
      worked: {
        title: 'comparer Remplacer(t) et Modifier(t) sur t = [1, 2]',
        steps: [
          { label: 'Remplacer(t)', before: 'liste désigne d’abord t = [1, 2]', after: 'liste ← autre redirige seulement le nom local liste : t reste [1, 2] → écrit "1 2".' },
          { label: 'Modifier(t)', before: 'liste désigne t = [1, 2]', after: 'liste[1] ← 42 modifie la case 1 partagée : t devient [42, 2] → écrit "42 2".' }
        ]
      },
      pitfall: {
        symptom: 'Croire qu’une modification d’un paramètre entier (<code>x ← x + 1</code>) ou une réaffectation locale de tableau (<code>liste ← autre</code>) modifie la variable de l’appelant, ou au contraire abuser des variables globales.',
        correction: 'Pour renvoyer un nouveau résultat, utilisez <code>Retourner</code> ; limitez les variables globales aux rares cas explicitement exigés.',
        source: 'constat d’audit pédagogique F113 (réaffectation locale vs tableau partagé)'
      },
      mnemonic: '« Réaffecter le nom = local ; modifier une case <code>T[i]</code> = visible chez l’appelant ; éviter les globales. »',
      practice: ['algo-c7-e7', 'algo-c7-e2']
    },
    {
      title: 'Prédicats (fonctions booléennes) et composition',
      notions: ['concept.predicat'],
      explanation:
        '<p>Un <strong>prédicat</strong> est une fonction qui renvoie un <code>Booléen</code> (<code>VRAI</code> ou <code>FAUX</code>). ' +
        'Il encapsule un critère métier sous un nom clair (<code>est_positif</code>, <code>est_pair</code>, <code>est_premier</code>) utilisable directement dans un <code>Si</code> ou appelé par une autre fonction (<strong>composition</strong>) :</p>' +
        '<div class="pseudo">Algorithme DemoComposition<br><br>Fonction est_positif(x : Entier) : Booléen<br>Début<br>&nbsp;&nbsp;Retourner x &gt; 0<br>FinFonction<br><br>Fonction compter_positifs(T) : Entier<br>Début<br>&nbsp;&nbsp;c ← 0<br>&nbsp;&nbsp;Pour i De 1 À Longueur(T) Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;Si est_positif(T[i]) Alors c ← c + 1 FinSi<br>&nbsp;&nbsp;FinPour<br>&nbsp;&nbsp;Retourner c<br>FinFonction<br><br>Début<br>&nbsp;&nbsp;Tableau v[1..3] : Entiers<br>&nbsp;&nbsp;v[1] ← -2 ; v[2] ← 5 ; v[3] ← 8<br>&nbsp;&nbsp;Écrire compter_positifs(v)<br>Fin</div>' +
        '<div class="out">2</div>' +
        '<p><strong>Rappel arithmétique :</strong> un entier est <strong>premier</strong> s’il possède <em>exactement deux diviseurs positifs distincts</em> (1 et lui-même) ; ainsi <code>0</code> et <code>1</code> ne sont pas premiers (<code>n &lt; 2 → FAUX</code>), et dès qu’un diviseur entre <code>2</code> et <code>n - 1</code> divise <code>n</code>, une sortie anticipée par <code>Retourner FAUX</code> évite des tours inutiles.</p>',
      analogy:
        'un contrôleur qualité muni d’un tampon « Conforme / Non conforme » : la chaîne d’assemblage lui pose simplement la question et agit selon son oui ou son non, sans savoir comment il effectue ses mesures.',
      worked: {
        title: 'suivre compter_positifs(v) sur v = [-2, 5, 8]',
        steps: [
          { label: 'i = 1 (v[1] = -2)', before: 'est_positif(-2) → -2 > 0 est FAUX', after: 'c reste 0.' },
          { label: 'i = 2 (v[2] = 5)', before: 'est_positif(5) → 5 > 0 est VRAI', after: 'c passe à 1.' },
          { label: 'i = 3 (v[3] = 8)', before: 'est_positif(8) → 8 > 0 est VRAI', after: 'c passe à 2 ; Retourner 2 affiche 2.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>Si est_pair(x) = VRAI Alors</code> ou oublier de renvoyer <code>FAUX</code> pour <code>n < 2</code> dans <code>est_premier(n)</code> (en déclarant 1 premier par erreur).',
        correction: 'Un prédicat vaut déjà <code>VRAI</code> ou <code>FAUX</code> : écrivez directement <code>Si est_pair(x) Alors</code>. Et traitez toujours le cas <code>n < 2</code> en tête de <code>est_premier</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Un prédicat répond par <code>VRAI</code> ou <code>FAUX</code> et se branche directement dans <code>Si</code>. »',
      practice: ['algo-c7-e8', 'algo-c7-e3']
    }
  ],

  memo: {
    items: [
      { term: 'Fonction', line: 'Calcule et renvoie une valeur via Retourner ; appelée dans une expression.', example: 'Fonction Carre(x : Entier) : Entier' },
      { term: 'Procédure', line: 'Exécute une action sans valeur de retour ; appelée seule sur sa ligne.', example: 'Procédure Saluer(nom : Chaîne)' },
      { term: 'Longueur(T)', line: 'Renvoie le nombre d’éléments d’un tableau T[1..n] reçu en paramètre.', example: 'Pour i De 1 À Longueur(T) Faire' },
      { term: 'Portée & tableau', line: 'Variable locale propre à la fonction (une boucle ne crée pas de portée) ; réaffecter un paramètre est local, modifier T[i] modifie le tableau partagé.', example: 'T[1] ← 42 visible par l’appelant' },
      { term: 'Prédicat', line: 'Fonction renvoyant Booléen (VRAI/FAUX), composable dans Si ou une autre fonction.', example: 'Si est_premier(v) Alors … FinSi' }
    ],
    pitfalls: [
      'Confondre Écrire (affiche à l’écran) et Retourner (renvoie une valeur à l’appelant).',
      'Modifier des variables globales sans nécessité crée des effets de bord difficiles à suivre.',
      'Croire que 1 est premier : un nombre premier possède exactement deux diviseurs positifs distincts, donc tout entier < 2 n’est pas premier.'
    ]
  },

  questions: [
    {
      stem: 'Quelle est la différence fondamentale entre Écrire et Retourner dans une fonction ?',
      opts: [
        'Retourner transmet une valeur à l’appelant ; Écrire l’affiche seulement à l’écran',
        'Écrire transmet automatiquement une valeur entière utilisable dans un calcul',
        'Retourner affiche la valeur à l’écran puis poursuit la fin de la fonction',
        'Les deux instructions produisent exactement le même effet pour le programme appelant'
      ],
      answer: 0,
      exp: 'Retourner arrête la fonction et transmet le résultat à l’expression appelante ; Écrire ne fait qu’afficher du texte.',
      refutations: {
        '1': 'Écrire n’envoie aucune valeur au programme appelant : le résultat ne peut pas être réutilisé dans un calcul.',
        '2': 'Retourner n’affiche rien et termine immédiatement l’exécution de la fonction.',
        '3': 'On ne peut pas écrire res ← Carre(3) si Carre se contente d’appeler Écrire.'
      },
      notions: ['kw.fonction']
    },
    {
      stem: 'Que se passe-t-il après l’exécution de Retourner x * 2 à l’intérieur d’une fonction ?',
      opts: [
        'La fonction continue jusqu’à FinFonction',
        'La fonction s’arrête aussitôt et rend la valeur',
        'La fonction recommence depuis sa première ligne',
        'La valeur est perdue si aucun Écrire ne suit'
      ],
      answer: 1,
      exp: 'Retourner interrompt immédiatement la fonction et rend la valeur calculée à l’appelant.',
      refutations: {
        '0': 'Les instructions placées après un Retourner exécuté ne sont jamais atteintes.',
        '2': 'Retourner sort de la fonction ; il ne la relance pas.',
        '3': 'La valeur est justement renvoyée à l’appelant sans avoir besoin d’Écrire.'
      },
      notions: ['kw.fonction']
    },
    {
      stem: 'Comment appelle-t-on correctement une Procédure AfficherLigne(n : Entier) ?',
      opts: [
        'x ← AfficherLigne(5)',
        'Écrire AfficherLigne(5)',
        'AfficherLigne(5)',
        'Retourner AfficherLigne(5)'
      ],
      answer: 2,
      exp: 'Une procédure ne renvoie pas de valeur : elle s’appelle comme une instruction autonome.',
      refutations: {
        '0': 'On ne peut pas affecter le résultat d’une procédure puisqu’elle ne renvoie aucune valeur.',
        '1': 'AfficherLigne ne produit pas de valeur à passer à Écrire.',
        '3': 'Une procédure ne renvoie pas de résultat à retourner.'
      },
      notions: ['kw.procedure']
    },
    {
      stem: 'Quand choisir une Procédure plutôt qu’une Fonction ?',
      opts: [
        'Lorsque le sous-programme doit renvoyer un nombre entier à additionner',
        'Lorsque le sous-programme doit renvoyer VRAI ou FAUX pour un test Si',
        'Lorsque le sous-programme a besoin d’au moins deux paramètres en entrée',
        'Lorsque le sous-programme exécute une action sans valeur à renvoyer'
      ],
      answer: 3,
      exp: 'Une procédure convient aux actions (affichage, modification sur place) sans valeur de retour.',
      refutations: {
        '0': 'Renvoyer un entier pour un calcul exige une Fonction avec Retourner.',
        '1': 'Renvoyer VRAI ou FAUX pour un Si correspond à un prédicat (Fonction booléenne).',
        '2': 'Fonctions comme procédures peuvent accepter autant de paramètres que nécessaire.'
      },
      notions: ['kw.procedure', 'kw.fonction']
    },
    {
      stem: 'Une fonction reçoit une liste (ou un tableau) et modifie une de ses cases (liste[1] ← 42). Quel est l’effet ?',
      opts: [
        'La modification de la case reste visible par le programme appelant après retour',
        'La modification disparaît automatiquement dès que la fonction se termine',
        'L’algorithme déclenche immédiatement une erreur de portée des variables',
        'Seules les variables entières sont modifiées chez l’appelant, pas les cases'
      ],
      answer: 0,
      exp: 'Modifier une case agit sur le tableau partagé avec l’appelant : le changement reste visible après l’appel.',
      refutations: {
        '1': 'C’est une réaffectation du nom du paramètre (liste ← autre) qui reste locale, pas la modification d’une case.',
        '2': 'Modifier une case d’un tableau reçu en paramètre est tout à fait légal.',
        '3': 'C’est l’inverse : un paramètre entier est copié par valeur, tandis qu’un tableau est partagé.'
      },
      notions: ['concept.portee']
    },
    {
      stem: 'Dans Procédure Remplacer(liste), que fait la ligne liste ← autre (où autre est un tableau local) sur le tableau de l’appelant ?',
      opts: [
        'Elle remplace toutes les cases du tableau de l’appelant par celles de autre',
        'Elle ne change pas le tableau de l’appelant : la réaffectation reste locale',
        'Elle vide complètement le tableau de l’appelant en mettant des zéros partout',
        'Elle duplique automatiquement le tableau en variable globale du programme'
      ],
      answer: 1,
      exp: 'Réaffecter le nom du paramètre liste change seulement ce que désigne liste dans la procédure ; le tableau de l’appelant reste intact.',
      refutations: {
        '0': 'Pour modifier le tableau de l’appelant, il faudrait écrire dans ses cases (liste[i] ← …), pas réaffecter liste.',
        '2': 'Aucune case du tableau d’origine n’est touchée.',
        '3': 'Une variable déclarée dans une procédure reste locale et ne devient jamais globale.'
      },
      notions: ['concept.portee']
    },
    {
      stem: 'À quoi sert la fonction prédéfinie Longueur(T) à l’intérieur d’une fonction qui reçoit un tableau T[1..n] ?',
      opts: [
        'À trier automatiquement les éléments de T',
        'À lire la dernière valeur stockée dans T',
        'À obtenir le nombre d’éléments de T',
        'À agrandir T d’une case supplémentaire'
      ],
      answer: 2,
      exp: 'Longueur(T) renvoie le nombre de cases de T, permettant de borner Pour i De 1 À Longueur(T) Faire.',
      refutations: {
        '0': 'Longueur ne modifie ni l’ordre ni le contenu du tableau.',
        '1': 'La dernière valeur est T[Longueur(T)], pas Longueur(T) elle-même.',
        '3': 'La taille d’un tableau est fixe après sa déclaration.'
      },
      notions: ['kw.longueur']
    },
    {
      stem: 'Pourquoi recommande-t-on de limiter l’usage des variables globales dans un programme modulaire ?',
      opts: [
        'Parce qu’une variable globale ne peut jamais contenir un nombre réel',
        'Parce qu’une fonction ne peut jamais lire une variable globale',
        'Parce qu’elles doublent automatiquement le temps d’exécution de chaque boucle',
        'Parce qu’elles créent des effets de bord cachés entre sous-programmes'
      ],
      answer: 3,
      exp: 'Modifier une variable globale depuis plusieurs fonctions crée des effets de bord difficiles à tracer et à tester isolément.',
      refutations: {
        '0': 'Une variable globale accepte n’importe quel type (Entier, Réel, Chaîne, Booléen).',
        '1': 'Une fonction peut justement lire et modifier une variable globale, ce qui crée le risque d’effet de bord.',
        '2': 'Le problème est la lisibilité et la fiabilité du programme, pas une règle de doublement du temps.'
      },
      notions: ['concept.portee']
    },
    {
      stem: 'Quel type de retour caractérise un prédicat comme est_premier(n) ?',
      opts: ['Booléen', 'Entier', 'Chaîne', 'Aucun type'],
      answer: 0,
      exp: 'Un prédicat répond à une question oui/non en renvoyant un Booléen (VRAI ou FAUX).',
      refutations: {
        '1': 'Un Entier servirait à compter ou calculer, pas à exprimer directement vrai/faux.',
        '2': 'Renvoyer du texte comme "oui" empêcherait d’écrire directement Si est_premier(n) Alors.',
        '3': 'Un sous-programme sans type de retour est une Procédure, pas un prédicat.'
      },
      notions: ['concept.predicat']
    },
    {
      stem: 'Que doit renvoyer est_premier(1) ?',
      opts: ['VRAI, car 1 se divise par 1', 'FAUX, car un nombre premier a exactement deux diviseurs', '1, car 1 est l’élément neutre', 'Une erreur d’exécution'],
      answer: 1,
      exp: 'Par définition, un nombre premier possède exactement deux diviseurs positifs distincts (1 et lui-même) : 1 n’en a qu’un seul, donc est_premier(1) vaut FAUX.',
      refutations: {
        '0': '1 n’a qu’un seul diviseur positif (lui-même), pas deux distincts : 1 n’est pas premier.',
        '2': 'est_premier est un prédicat : il renvoie un Booléen (VRAI/FAUX), jamais un entier.',
        '3': 'Le test Si n < 2 Alors Retourner FAUX traite 1 proprement sans erreur.'
      },
      notions: ['concept.predicat']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez les blocs 1 et 2 : distinction Retourner vs Écrire et Fonction vs Procédure.' },
    { cls: 'mid', text: '50–69 % — Retracez DemoPorteeTableau (réaffectation locale vs mutation T[i]) et l’usage de Longueur(T).' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez les cas limites de est_premier (n = 1, n = 2) et calcul_statistiques (n = 1).' },
    { cls: 'top', text: '≥ 95 % — Maîtrise recherchée — passez au chapitre 8 « Tableaux à deux dimensions et chaînes ».' }
  ],

  flashcards: [
    { q: 'Différence entre Fonction et Procédure ?', a: 'Une Fonction calcule et renvoie un résultat via Retourner ; une Procédure exécute une action sans valeur de retour.' },
    { q: 'Réaffectation locale vs modification d’une case d’un tableau reçu en paramètre ?', a: 'Réaffecter le paramètre (liste ← autre) reste local ; modifier une case (liste[1] ← 42) agit sur le tableau partagé et reste visible par l’appelant.' },
    { q: 'Pourquoi limiter les variables globales et quelle est la portée d’une variable locale ?', a: 'Une variable locale vit dans sa fonction (une boucle ne crée pas de portée) ; limiter les globales évite les effets de bord cachés.' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
