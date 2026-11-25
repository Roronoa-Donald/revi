'use strict';

/**
 * Exercices du chapitre 1 de « Algorithmique B1 » (pilote Vague 1) : source UNIQUE (contrat A.5 + catalogue).
 * Voir ../exercise-contract.js pour la forme. Notation du COURS uniquement (Décision 2) : ← pour l'affectation,
 * Écrire pour la sortie, Lire pour l'entrée, structure Algorithme / Variable / Début / Fin. Aucun Python,
 * aucun Pascal, ni DIV/MOD, ni Afficher, ni tableau (chapitre 6).
 *
 * Identifiants : e4 à e12, TOUS nouveaux (décision du propriétaire) : les anciens algo-c1-e1..e3 sont retirés du catalogue et listés dans
 * server/exercises/aliases.js (e1 -> e10 avec report de progression, tâche identique ; e2 et e3 conservés sans report, tâches différentes).
 * Les chapitres 2 à 10 du catalogue (algo-c2-e1…) ne sont pas touchés ici (Vague 2).
 *
 * Deux formats : « pseudo-code » (éditeur, correction par jeux de tests cachés ; moteur :
 * assets/js/engines/pseudo-code-engine.js) et « analyse » (saisie d'une réponse : prédire un affichage, suivre
 * des variables, ordonner des lignes avec le composant « order »).
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 1);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'algo-c1-e4',
    title: 'Remettre une recette et un algorithme en ordre',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.algorithme', 'kw.algorithme', 'kw.ecrire'],
      format: 'Ordre',
      context: 'Une suite d’instructions n’est un algorithme que si ses étapes sont dans le bon ordre. Vous remettez deux listes en ordre : une recette, puis un petit algorithme.',
      given: 'Cas 1 : cinq étapes d’une recette de thé, mélangées. Cas 2 : quatre lignes d’un algorithme qui écrit « Bonjour », mélangées.',
      expected: 'Pour chaque cas, déplacez les lignes avec les boutons jusqu’à obtenir l’ordre d’exécution.',
      example: 'Pour « (1) manger (2) cuisiner (3) acheter », l’ordre est 3, 2, 1. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : la recette se déroule du chauffage de l’eau jusqu’au service. Cas 2 : l’en-tête, le début, l’instruction, puis la fin.',
      hints: [
        'Cas 1 : demandez-vous ce qu’il faut avoir fait avant chaque étape (impossible de verser l’eau avant de l’avoir chauffée).',
        'Cas 2 : un algorithme commence par son nom, puis son début, et se termine par sa fin ; l’instruction se place entre les deux.'
      ]
    },
    starter: grid('algo-c1-e4', 'Remettre en ordre', [
      {
        label: 'Une recette de thé',
        data: ['Remettez les étapes dans l’ordre.'],
        widget: 'order ' + JSON.stringify({ items: [
          'Verser l’eau chaude sur le sachet',
          'Retirer le sachet et servir',
          'Faire chauffer l’eau',
          'Laisser infuser trois minutes',
          'Mettre le sachet dans la tasse'
        ] })
      },
      {
        label: 'Un algorithme',
        data: ['Remettez les lignes dans l’ordre d’écriture de l’algorithme.'],
        widget: 'order ' + JSON.stringify({ items: ['Fin', 'Écrire "Bonjour"', 'Algorithme Salut', 'Début'] })
      }
    ]),
    examples: [{ stdin: 'Pour « (1) manger (2) cuisiner (3) acheter », l’ordre est : 3 2 1.', expected: '3 2 1' }],
    tests: [
      { label: 'Recette de thé', stdin: 'cas:1', expected: '3 5 1 4 2' },
      { label: 'Algorithme', stdin: 'cas:2', expected: '3 4 2 1' }
    ],
    solution: gridSolution(['3 5 1 4 2', '3 4 2 1']),
    takeaway: 'Dans un algorithme comme dans une recette, l’ordre des étapes fait le résultat : en-tête, début, instructions, fin.'
  }),

  entry({
    id: 'algo-c1-e5',
    title: 'Qu’affiche cet algorithme ?',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.algorithme', 'kw.ecrire'],
      format: 'Saisie de trace',
      context: 'Avant d’écrire un algorithme, il faut savoir lire ce que Écrire produit : un texte entre guillemets s’affiche tel quel, un calcul s’affiche par son résultat.',
      given: 'Trois algorithmes d’une instruction chacun :\nCas 1 : Écrire "Bonjour ", "Awa"\nCas 2 : Écrire "2 + 3"\nCas 3 : Écrire 2 + 3',
      expected: 'Pour chaque cas, saisissez exactement ce qui apparaît à l’écran.',
      example: 'Pour Écrire "Salut ", "Tom", l’écran affiche : Salut Tom. Ce cas voisin n’est pas celui évalué.',
      success: 'Trois affichages exacts ; attention aux espaces à l’intérieur des guillemets.',
      hints: [
        'Ce qui est entre guillemets est recopié sans changement, espaces comprises.',
        'Sans guillemets, une expression arithmétique (comme 4 + 1) est évaluée : l’écran affiche le résultat du calcul.'
      ]
    },
    starter: grid('algo-c1-e5', 'Qu’affiche cet algorithme ?', [
      { label: 'Deux textes', data: ['Écrire "Bonjour ", "Awa"', 'Saisissez exactement le texte affiché (sans guillemets).'] },
      { label: 'Un texte qui ressemble à un calcul', data: ['Écrire "2 + 3"', 'Saisissez exactement le texte affiché (sans guillemets).'] },
      { label: 'Un vrai calcul', data: ['Écrire 2 + 3', 'Saisissez l’affichage (le nombre seul).'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Pour Écrire "Salut ", "Tom", l’écran affiche : Salut Tom.', expected: 'Salut Tom' }],
    tests: [
      { label: 'Deux textes', stdin: 'cas:1', expected: 'Bonjour Awa', mode: 'exact' },
      { label: 'Texte qui ressemble à un calcul', stdin: 'cas:2', expected: '2 + 3', mode: 'exact' },
      { label: 'Vrai calcul', stdin: 'cas:3', expected: '5' }
    ],
    solution: gridSolution(['Bonjour Awa', '2 + 3', '5']),
    takeaway: 'Écrire affiche un texte entre guillemets tel quel, et le résultat d’un calcul quand il n’y a pas de guillemets.'
  }),

  entry({
    id: 'algo-c1-e6',
    title: 'Que valent les variables ?',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.variables', 'concept.identificateur'],
      format: 'Saisie numérique séparée par variable',
      context: 'Une variable est une boîte nommée : la flèche ← range dans la boîte de gauche le résultat du calcul de droite. Vous suivez à la main la valeur des boîtes.',
      given: 'Deux suites d’instructions, exécutées de haut en bas :\nSuite 1 (cas 1 et 2) : a ← 5 ; puis b ← a + 2 ; puis a ← b × 2\nSuite 2 (cas 3) : n ← 3 ; puis n ← n + 1 ; puis n ← n × n',
      expected: 'Saisissez le nombre seul attendu dans chaque champ : d’abord a et b de la suite 1 (cas 1 et cas 2), puis n de la suite 2 (cas 3).',
      example: 'Pour x ← 2 puis y ← x × 3, la valeur finale de x est 2 et celle de y est 6. Ce cas voisin n’est pas celui évalué.',
      success: 'Trois champs numériques exacts (un nombre par variable).',
      hints: [
        'Exécutez une ligne à la fois et notez les boîtes après chaque ligne.',
        'Dans n ← n + 1, on lit d’abord n, on calcule, puis on range le résultat dans n : l’ancienne valeur est remplacée.'
      ]
    },
    starter: grid('algo-c1-e6', 'Que valent les variables ?', [
      { label: 'Suite 1 — valeur finale de a', data: ['a ← 5 ; b ← a + 2 ; a ← b × 2', 'Saisissez le nombre seul (valeur finale de a).'], widget: 'number' },
      { label: 'Suite 1 — valeur finale de b', data: ['a ← 5 ; b ← a + 2 ; a ← b × 2', 'Saisissez le nombre seul (valeur finale de b).'], widget: 'number' },
      { label: 'Suite 2 — valeur finale de n', data: ['n ← 3 ; n ← n + 1 ; n ← n × n', 'Saisissez le nombre seul (valeur finale de n).'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Pour x ← 2 puis y ← x × 3, valeur finale de x : 2.', expected: '2' }],
    tests: [
      { label: 'Suite 1 : a', stdin: 'cas:1', expected: '14' },
      { label: 'Suite 1 : b', stdin: 'cas:2', expected: '7' },
      { label: 'Suite 2 : n', stdin: 'cas:3', expected: '16' }
    ],
    solution: gridSolution(['14', '7', '16']),
    takeaway: 'Une affectation remplace l’ancien contenu de la variable : pour suivre une boîte, on exécute ligne par ligne.'
  }),

  entry({
    id: 'algo-c1-e8',
    title: 'Le double d’un nombre',
    language: 'algo',
    contract: {
      level: 'guidé',
      notions: ['kw.algorithme', 'kw.variables', 'kw.lire', 'kw.ecrire'],
      format: 'Éditeur pseudo-code',
      context: 'Votre premier algorithme complet : il demande un nombre, calcule son double, puis l’écrit.',
      given: 'Le programme reçoit un entier n. Les variables n et d sont déjà déclarées et n est déjà lu dans le code de départ.',
      expected: 'Complétez le corps : rangez le double de n dans d avec ←, puis écrivez d avec Écrire.',
      example: 'Pour n = 5, le programme écrit 10. Ce cas voisin n’est pas celui évalué.',
      success: 'Le programme écrit le double de n pour n = 7, n = 0 et n = -4.',
      hints: [
        'Le double de n est n × 2 : le résultat se range dans d avec la flèche.',
        'Après le calcul, une seule instruction Écrire suffit.'
      ]
    },
    starter: 'Algorithme Double\nVariables n, d : Entier\nDébut\n  Lire(n)\n  // À compléter : ranger le double de n dans d, puis écrire d.\nFin\n',
    examples: [{ stdin: '5', expected: '10' }],
    tests: [
      { label: 'Nombre positif', stdin: '7', expected: '14' },
      { label: 'Zéro', stdin: '0', expected: '0' },
      { label: 'Nombre négatif', stdin: '-4', expected: '-8' }
    ],
    solution: 'Algorithme Double\nVariables n, d : Entier\nDébut\n  Lire(n)\n  d ← n × 2\n  Écrire(d)\nFin\n',
    takeaway: 'Entrée, traitement, sortie : Lire donne la valeur, ← la calcule, Écrire la montre.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'algo-c1-e10',
    position: 1, // décision du propriétaire : les trois exercices réécrits ouvrent la liste du chapitre
    title: 'Le rectangle de la cantine',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.algorithme', 'kw.variables', 'kw.lire', 'kw.ecrire'],
      format: 'Éditeur pseudo-code',
      context: 'La cantine veut carreler une salle rectangulaire et a besoin de son aire et de son périmètre.',
      given: 'Le programme reçoit la longueur puis la largeur (entiers, en mètres), une valeur par ligne.',
      expected: 'Calculez l’aire sur une première ligne puis le périmètre sur la seconde, avec les variables déclarées dans le code de départ.',
      example: 'Pour une longueur 5 et une largeur 3, l’aire est 15 (5 × 3) et le périmètre 16 (2 × (5 + 3)) : le programme écrit 15 puis 16. Ce cas voisin n’est pas celui évalué.',
      success: 'Deux lignes : l’aire, puis le périmètre, pour toute longueur et toute largeur entières.',
      hints: [
        'L’aire est le produit des deux dimensions ; le périmètre est le double de leur somme.',
        'Chaque résultat se range dans sa variable avec ←, puis s’écrit sur sa propre ligne.'
      ]
    },
    starter: 'Algorithme Rectangle\nVariables longueur, largeur, aire, perimetre : Entier\nDébut\n  Lire(longueur)\n  Lire(largeur)\n  // À compléter : ranger l\'aire dans aire, le périmètre dans perimetre, puis écrire aire et perimetre.\nFin\n',
    examples: [{ stdin: '5\n3', expected: '15\n16' }],
    tests: [
      { label: 'Carré', stdin: '4\n4', expected: '16\n16' },
      { label: 'Pièce allongée', stdin: '10\n2', expected: '20\n24' },
      { label: 'Une seule rangée', stdin: '1\n7', expected: '7\n16' }
    ],
    solution: 'Algorithme Rectangle\nVariables longueur, largeur, aire, perimetre : Entier\nDébut\n  Lire(longueur)\n  Lire(largeur)\n  aire ← longueur × largeur\n  perimetre ← 2 × (longueur + largeur)\n  Écrire(aire)\n  Écrire(perimetre)\nFin\n',
    takeaway: 'Un algorithme linéaire enchaîne l’entrée (Lire), le traitement (←) et la sortie (Écrire).'
  }),

  entry({
    id: 'algo-c1-e11',
    position: 2,
    title: 'Repas et commandes',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.algorithme', 'kw.variables', 'kw.lire', 'kw.ecrire'],
      format: 'Éditeur pseudo-code',
      context: 'Un restaurant calcule le total d’une commande : le prix de chaque repas multiplié par la quantité, plus des frais de livraison fixes.',
      given: 'Le programme reçoit trois entiers, un par ligne : le prix d’un repas, la quantité commandée, puis les frais de livraison.',
      expected: 'Complétez le corps de l’algorithme, entre Début et Fin : lisez les trois valeurs, calculez le total et écrivez-le.',
      example: 'Pour un prix 2500, une quantité 3 et des frais 300, le total est 7800 (3 × 2500 + 300) : le programme écrit 7800. Ce cas voisin n’est pas celui évalué.',
      success: 'Une seule ligne : le total, pour toute commande entière.',
      hints: [
        'Les quatre variables sont déjà déclarées dans le départ : lisez les trois données avec Lire, rangez le calcul dans total avec ←.',
        'Le total se calcule en une affectation : (prix × quantité) + frais.'
      ]
    },
    starter: 'Algorithme Commande\nVariables prix, quantite, frais, total : Entier\nDébut\n  // À compléter : lire les trois valeurs, calculer le total, l\'écrire.\nFin\n',
    examples: [{ stdin: '2500\n3\n300', expected: '7800' }],
    tests: [
      { label: 'Sans frais', stdin: '1000\n2\n0', expected: '2000' },
      { label: 'Une seule unité', stdin: '500\n1\n150', expected: '650' },
      { label: 'Grosse commande', stdin: '300\n5\n200', expected: '1700' }
    ],
    solution: 'Algorithme Commande\nVariables prix, quantite, frais, total : Entier\nDébut\n  Lire(prix)\n  Lire(quantite)\n  Lire(frais)\n  total ← (prix × quantite) + frais\n  Écrire(total)\nFin\n',
    takeaway: 'Multipliez chaque prix par sa quantité avant d’ajouter les frais fixes : l’ordre des calculs fait le résultat.'
  }),

  entry({
    id: 'algo-c1-e7',
    title: 'Table de trace : une permutation qui échoue',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.trace', 'concept.permutation', 'kw.variables', 'kw.lire'],
      format: 'Saisie numérique séparée par variable',
      context: 'Pour permuter le contenu de deux boîtes, il faut en garder une copie : sans cela, une valeur est perdue. La table de trace le montre.',
      given: 'Trois suites d’instructions :\nSuite 1 (cas 1 et 2, sans copie) : a ← 4 ; b ← 9 ; a ← b ; b ← a\nSuite 2 (cas 3 et 4, avec copie) : a ← 4 ; b ← 9 ; tmp ← a ; a ← b ; b ← tmp\nSuite 3 (cas 5, valeurs lues) : Lire a (l’utilisateur saisit 4) ; Lire b (il saisit 7) ; somme ← a + b ; double ← somme × 2',
      expected: 'Saisissez le nombre seul dans chacun des cinq champs : a puis b pour la permutation sans copie (cas 1 et 2), a puis b pour la permutation avec copie (cas 3 et 4), puis double (cas 5).',
      example: 'Pour x ← 1 ; y ← 2 ; x ← y, la valeur finale de x est 2 et celle de y est 2. Ce cas voisin n’est pas celui évalué.',
      success: 'Cinq champs numériques exacts (un nombre par variable demandée).',
      hints: [
        'Faites une table : une colonne par variable, une ligne par instruction.',
        'Dans a ← b, la valeur de a est remplacée : que contient alors a quand on exécute b ← a ?'
      ]
    },
    starter: grid('algo-c1-e7', 'Table de trace : une permutation qui échoue', [
      { label: 'Permutation sans copie — valeur finale de a', data: ['a ← 4 ; b ← 9 ; a ← b ; b ← a', 'Saisissez le nombre seul (valeur finale de a).'], widget: 'number' },
      { label: 'Permutation sans copie — valeur finale de b', data: ['a ← 4 ; b ← 9 ; a ← b ; b ← a', 'Saisissez le nombre seul (valeur finale de b).'], widget: 'number' },
      { label: 'Permutation avec copie — valeur finale de a', data: ['a ← 4 ; b ← 9 ; tmp ← a ; a ← b ; b ← tmp', 'Saisissez le nombre seul (valeur finale de a).'], widget: 'number' },
      { label: 'Permutation avec copie — valeur finale de b', data: ['a ← 4 ; b ← 9 ; tmp ← a ; a ← b ; b ← tmp', 'Saisissez le nombre seul (valeur finale de b).'], widget: 'number' },
      { label: 'Avec des valeurs lues — valeur finale de double', data: ['Lire a (4) ; Lire b (7) ; somme ← a + b ; double ← somme × 2', 'Saisissez le nombre seul (valeur finale de double).'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Pour x ← 1 ; y ← 2 ; x ← y, valeur finale de x : 2.', expected: '2' }],
    tests: [
      { label: 'Permutation sans copie : a', stdin: 'cas:1', expected: '9' },
      { label: 'Permutation sans copie : b', stdin: 'cas:2', expected: '9' },
      { label: 'Permutation avec copie : a', stdin: 'cas:3', expected: '9' },
      { label: 'Permutation avec copie : b', stdin: 'cas:4', expected: '4' },
      { label: 'Valeurs lues : double', stdin: 'cas:5', expected: '22' }
    ],
    solution: gridSolution(['9', '9', '9', '4', '22']),
    takeaway: 'Sans copie préalable, une affectation écrase une valeur dont on avait encore besoin : la table de trace le révèle.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'algo-c1-e12',
    position: 3,
    title: 'Permuter deux valeurs',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.algorithme', 'kw.variables', 'kw.lire', 'kw.ecrire', 'concept.permutation'],
      format: 'Éditeur pseudo-code',
      context: 'Un classement a mis deux scores dans le mauvais ordre : il faut permuter leur contenu avant de les afficher.',
      given: 'Le programme reçoit deux entiers, un par ligne : a puis b.',
      expected: 'Complétez le corps de l’algorithme, entre Début et Fin : lisez a et b, permutez leur contenu à l’aide d’une troisième variable, puis écrivez a et b, chacun sur sa ligne.',
      example: 'Pour a = 1 et b = 2, le programme écrit 2 puis 1. Ce cas voisin n’est pas celui évalué.',
      success: 'Deux lignes : l’ancienne valeur de b, puis l’ancienne valeur de a, pour toutes valeurs entières.',
      hints: [
        'Relisez l’encadré « piège » de la table de trace dans le cours : une valeur est perdue si elle n’est pas copiée d’abord.',
        'Une variable intermédiaire garde la valeur de a pendant que a reçoit celle de b.'
      ]
    },
    starter: 'Algorithme Permutation\n// À compléter : déclarer les variables, lire a et b, les permuter, écrire a puis b.\nDébut\nFin\n',
    examples: [{ stdin: '1\n2', expected: '2\n1' }],
    tests: [
      { label: 'Deux valeurs différentes', stdin: '4\n9', expected: '9\n4' },
      { label: 'Valeurs égales', stdin: '0\n0', expected: '0\n0' },
      { label: 'Valeur négative', stdin: '-3\n8', expected: '8\n-3' }
    ],
    solution: 'Algorithme Permutation\nVariables a, b, tmp : Entier\nDébut\n  Lire(a)\n  Lire(b)\n  tmp ← a\n  a ← b\n  b ← tmp\n  Écrire(a)\n  Écrire(b)\nFin\n',
    takeaway: 'Pour permuter deux boîtes, une troisième garde la valeur qui serait sinon écrasée.'
  }),

  entry({
    id: 'algo-c1-e9',
    title: 'Reconstituer une table de trace',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.trace', 'kw.variables', 'kw.lire'],
      format: 'Saisie numérique séparée par variable',
      context: 'Un collègue vous donne deux algorithmes sans leur résultat. Vous construisez la table de trace pour le trouver, sans exécuter de machine.',
      given: 'Deux algorithmes avec leurs valeurs lues :\nSuite 1 (cas 1 à 3) : Lire x (6) ; y ← x × x ; x ← y − 5 ; z ← x + y\nSuite 2 (cas 4 à 6) : Lire a (2) ; Lire b (5) ; c ← a ; a ← b ; b ← c + a',
      expected: 'Saisissez le nombre seul dans chacun des six champs : x, y, z pour la suite 1 (cas 1 à 3), puis a, b, c pour la suite 2 (cas 4 à 6).',
      example: 'Pour Lire p (3) ; q ← p + 1 ; p ← q × 2, la valeur finale de p est 8 et celle de q est 4. Ce cas voisin n’est pas celui évalué.',
      success: 'Six champs numériques exacts (un nombre par variable).',
      hints: [
        'Une colonne par variable, une ligne par instruction ; une variable non encore affectée se note ?.',
        'Dans x ← y − 5, on utilise la valeur de y calculée à la ligne précédente.'
      ]
    },
    starter: grid('algo-c1-e9', 'Reconstituer une table de trace', [
      { label: 'Suite 1 — valeur finale de x', data: ['Lire x (6) ; y ← x × x ; x ← y − 5 ; z ← x + y', 'Saisissez le nombre seul (valeur finale de x).'], widget: 'number' },
      { label: 'Suite 1 — valeur finale de y', data: ['Lire x (6) ; y ← x × x ; x ← y − 5 ; z ← x + y', 'Saisissez le nombre seul (valeur finale de y).'], widget: 'number' },
      { label: 'Suite 1 — valeur finale de z', data: ['Lire x (6) ; y ← x × x ; x ← y − 5 ; z ← x + y', 'Saisissez le nombre seul (valeur finale de z).'], widget: 'number' },
      { label: 'Suite 2 — valeur finale de a', data: ['Lire a (2) ; Lire b (5) ; c ← a ; a ← b ; b ← c + a', 'Saisissez le nombre seul (valeur finale de a).'], widget: 'number' },
      { label: 'Suite 2 — valeur finale de b', data: ['Lire a (2) ; Lire b (5) ; c ← a ; a ← b ; b ← c + a', 'Saisissez le nombre seul (valeur finale de b).'], widget: 'number' },
      { label: 'Suite 2 — valeur finale de c', data: ['Lire a (2) ; Lire b (5) ; c ← a ; a ← b ; b ← c + a', 'Saisissez le nombre seul (valeur finale de c).'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Pour Lire p (3) ; q ← p + 1 ; p ← q × 2, valeur finale de p : 8.', expected: '8' }],
    tests: [
      { label: 'Suite 1 : x', stdin: 'cas:1', expected: '31' },
      { label: 'Suite 1 : y', stdin: 'cas:2', expected: '36' },
      { label: 'Suite 1 : z', stdin: 'cas:3', expected: '67' },
      { label: 'Suite 2 : a', stdin: 'cas:4', expected: '5' },
      { label: 'Suite 2 : b', stdin: 'cas:5', expected: '7' },
      { label: 'Suite 2 : c', stdin: 'cas:6', expected: '2' }
    ],
    solution: gridSolution(['31', '36', '67', '5', '7', '2']),
    takeaway: 'Une table de trace, une colonne par variable et une ligne par instruction, donne le résultat sans machine.'
  })
];

// Ordre du catalogue = ordre d'affichage voulu (`position` d'abord, puis le reste dans l'ordre de ce fichier). Le cours est classé
// d'après son premier exercice (tests/native-exercise-component.test.js) : il doit s'ouvrir sur un exercice de code, pas une grille.
module.exports = exercises
  .map((exercise, index) => ({ exercise, index }))
  .sort((a, b) => {
    const pa = Number.isInteger(a.exercise.position) ? a.exercise.position : Infinity;
    const pb = Number.isInteger(b.exercise.position) ? b.exercise.position : Infinity;
    return pa === pb ? a.index - b.index : pa - pb;
  })
  .map(({ exercise }) => exercise);
