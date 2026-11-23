'use strict';

/**
 * Exercices du chapitre 7 de « Algorithmique B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notation du cours uniquement (Décision 2) : Fonction…Retourner…FinFonction, Procédure…FinProcédure,
 * Tableau[1..n], Longueur, Formater, ←, Écrire, Lire.
 * Identifiants historiques algo-c7-e1, algo-c7-e2, algo-c7-e3 conservés avec leurs mêmes tâches.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 7);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'algo-c7-e4',
    title: 'Tracer des appels de fonction avec Retourner',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.fonction'],
      format: 'Saisie numérique',
      context: 'Vous évaluez à la main des expressions qui appellent une petite fonction afin de bien distinguer la valeur renvoyée par Retourner de son utilisation par l’appelant.',
      given: 'On dispose de :\nFonction Double(x : Entier) : Entier → Retourner 2 * x\nFonction AjouterUn(x : Entier) : Entier → Retourner x + 1\nCas 1 : valeur de Double(6).\nCas 2 : valeur de Double(3) + Double(5).\nCas 3 : valeur de Double(AjouterUn(4)).',
      expected: 'Pour chaque cas, saisissez l’entier exact renvoyé.',
      example: 'Double(2) vaut 4, et AjouterUn(Double(2)) vaut AjouterUn(4) = 5. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois entiers exacts calculés par évaluation des appels.',
      hints: [
        'Dans un appel imbriqué comme f(g(4)), évaluez d’abord l’appel intérieur g(4), puis passez son résultat à f.',
        'La valeur de Retourner remplace directement l’appel dans l’expression de l’appelant.'
      ]
    },
    starter: grid('algo-c7-e4', 'Évaluer des appels de fonction', [
      { label: 'Double(6)', data: ['Quelle valeur est renvoyée ?'], widget: 'number' },
      { label: 'Double(3) + Double(5)', data: ['Quelle valeur obtient-on ?'], widget: 'number' },
      { label: 'Double(AjouterUn(4))', data: ['Quelle valeur obtient-on ?'], widget: 'number' }
    ]),
    examples: [{ stdin: 'AjouterUn(Double(2)) = AjouterUn(4) = 5.', expected: '5' }],
    tests: [
      { label: 'Appel simple', stdin: 'cas:1', expected: '12', mode: 'exact' },
      { label: 'Somme de deux appels', stdin: 'cas:2', expected: '16', mode: 'exact' },
      { label: 'Composition d’appels', stdin: 'cas:3', expected: '10', mode: 'exact' }
    ],
    solution: gridSolution(['12', '16', '10']),
    takeaway: 'Une fonction qui utilise Retourner produit une valeur directement réutilisable dans une expression ou un autre appel.'
  }),

  entry({
    id: 'algo-c7-e5',
    title: 'Choisir entre Fonction et Procédure',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.fonction', 'kw.procedure'],
      format: 'Menus fermés',
      context: 'Avant d’écrire un sous-programme, vous décidez s’il doit renvoyer un résultat exploitable (Fonction) ou seulement accomplir une action comme afficher ou modifier un tableau (Procédure).',
      given: 'Cas 1 : calculer l’aire d’un rectangle pour la réutiliser dans un devis.\nCas 2 : afficher trois lignes d’en-tête décoratif sur l’écran.\nCas 3 : déterminer si un entier est pair afin de l’utiliser dans un test Si.',
      expected: 'Pour chaque cas, choisissez le sous-programme adapté dans le menu.',
      example: 'Afficher un message de bienvenue à l’écran ne renvoie aucune valeur à réutiliser : c’est une Procédure. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois choix exacts entre Fonction et Procédure.',
      hints: [
        'Demandez-vous si l’appelant a besoin d’une valeur renvoyée par Retourner pour poursuivre ses calculs.',
        'S’il s’agit seulement d’afficher un texte ou d’exécuter une action sans résultat à affecter, choisissez une Procédure.'
      ]
    },
    starter: grid('algo-c7-e5', 'Fonction ou Procédure ?', [
      { label: 'Calculer une aire réutilisée dans un devis', data: ['Quel sous-programme choisir ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Fonction (avec Retourner)', 'Procédure (sans Retourner)'] }) },
      { label: 'Afficher trois lignes d’en-tête à l’écran', data: ['Quel sous-programme choisir ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Fonction (avec Retourner)', 'Procédure (sans Retourner)'] }) },
      { label: 'Savoir si un entier est pair dans un Si', data: ['Quel sous-programme choisir ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Fonction (avec Retourner)', 'Procédure (sans Retourner)'] }) }
    ]),
    examples: [{ stdin: 'Afficher un message de bienvenue : Procédure.', expected: 'Procédure (sans Retourner)' }],
    tests: [
      { label: 'Aire', stdin: 'cas:1', expected: '1' },
      { label: 'En-tête', stdin: 'cas:2', expected: '2' },
      { label: 'Test pair', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1', '2', '1']),
    takeaway: 'Une Fonction calcule et renvoie un résultat via Retourner ; une Procédure exécute une action sans valeur de retour.'
  }),

  entry({
    id: 'algo-c7-e6',
    title: 'Écrire une procédure d’affichage',
    language: 'algo',
    contract: {
      level: 'guidé',
      notions: ['kw.procedure', 'kw.ecrire'],
      format: 'Éditeur pseudo-code',
      context: 'Pour éviter de recopier les mêmes lignes d’affichage, vous écrivez une procédure AfficherTitre qui encadre un mot de tirets.',
      given: 'Un mot (sans espace) lu sur une ligne.',
      expected: 'Complétez la procédure AfficherTitre(titre : Chaîne) pour qu’elle écrive trois lignes : « --- », puis « titre », puis « --- ». Le programme principal lit le mot et appelle AfficherTitre(mot).',
      example: 'Pour « Menu », la sortie contient trois lignes : « --- », « Menu », « --- ». Ce cas voisin n’est pas celui évalué.',
      success: 'Exactement trois lignes : deux bordures « --- » encadrant le mot lu.',
      hints: [
        'Une procédure ne contient pas de Retourner : elle exécute directement ses instructions Écrire.',
        'Écrivez trois instructions Écrire dans AfficherTitre : "---", puis titre, puis "---".'
      ]
    },
    starter: `Algorithme CadreTitre
Variable mot : Chaîne

Procédure AfficherTitre(titre : Chaîne)
Début
  // À compléter : écrire "---", puis titre, puis "---".
FinProcédure

Début
  Lire mot
  AfficherTitre(mot)
Fin
`,
    examples: [
      { stdin: 'Menu', expected: '---\nMenu\n---', note: 'Trois lignes produites par la procédure.' }
    ],
    tests: [
      { label: 'Mot court', stdin: 'Fin', expected: '---\nFin\n---' },
      { label: 'Chapitre', stdin: 'Fonctions', expected: '---\nFonctions\n---' },
      { label: 'Un caractère', stdin: 'A', expected: '---\nA\n---' }
    ],
    solution: `Algorithme CadreTitre
Variable mot : Chaîne

Procédure AfficherTitre(titre : Chaîne)
Début
  Écrire "---"
  Écrire titre
  Écrire "---"
FinProcédure

Début
  Lire mot
  AfficherTitre(mot)
Fin
`,
    takeaway: 'Une Procédure s’appelle comme une instruction autonome et factorise une séquence d’actions répétitives.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'algo-c7-e1',
    title: 'Une fonction qui renvoie une valeur',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.fonction'],
      format: 'Éditeur pseudo-code',
      context: 'Vous isolez le calcul du carré d’un entier dans une fonction réutilisable, en séparant strictement calcul (dans la fonction) et affichage (dans le programme principal).',
      given: 'Un entier n lu sur une ligne.',
      expected: 'Complétez la fonction carre(x : Entier) : Entier pour qu’elle renvoie le carré de x sans rien écrire. Le programme principal affiche « Carre : <valeur> ».',
      example: 'Pour n = 7, le programme écrit « Carre : 49 ». Ce cas voisin n’est pas celui évalué.',
      success: 'La sortie exacte « Carre : <n*n> » pour des entiers positifs, nuls ou grands.',
      hints: [
        'Une fonction qui calcule utilise Retourner ; c’est le programme principal qui appelle Écrire.',
        'Le carré de x vaut x * x.'
      ]
    },
    starter: `Algorithme CalculCarre
Variable n : Entier

Fonction carre(x : Entier) : Entier
Début
  // À compléter : renvoyer le carré de x (ne pas écrire ici).
  Retourner -1
FinFonction

Début
  Lire n
  Écrire "Carre : ", carre(n)
Fin
`,
    examples: [
      { stdin: '7', expected: 'Carre : 49', note: 'Le carré de 7 vaut 49.' }
    ],
    tests: [
      { label: 'Petit nombre', stdin: '5', expected: 'Carre : 25' },
      { label: 'Zéro', stdin: '0', expected: 'Carre : 0' },
      { label: 'Deux chiffres', stdin: '12', expected: 'Carre : 144' }
    ],
    solution: `Algorithme CalculCarre
Variable n : Entier

Fonction carre(x : Entier) : Entier
Début
  Retourner x * x
FinFonction

Début
  Lire n
  Écrire "Carre : ", carre(n)
Fin
`,
    takeaway: 'Une fonction calcule et renvoie un résultat exploitable ; le programme appelant (ou une procédure) se charge de l’afficher.'
  }),

  entry({
    id: 'algo-c7-e7',
    title: 'Prévoir la portée, Longueur(T) et le tableau partagé',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.portee', 'kw.longueur', 'kw.procedure'],
      format: 'Saisie numérique',
      context: 'Vous tracez l’effet de trois procédures sur un entier et sur un tableau, et vous vérifiez le retour de Longueur(T) sur un tableau reçu en paramètre.',
      given: 'Dans le programme principal : x ← 10, et T[1..4] contient [3, 8, 5, 2].\nCas 1 : on appelle Tripler(x) où Procédure Tripler(a) fait a ← a * 3. Valeur de x après l’appel ?\nCas 2 : on appelle Remplacer(T) où Procédure Remplacer(L) crée un autre tableau [99] et fait L ← autre. Valeur de T[1] après l’appel ?\nCas 3 : on appelle ModifierCase(T) où Procédure ModifierCase(L) fait L[1] ← 50. Valeur de T[1] après l’appel ?\nCas 4 : dans une fonction qui reçoit T, que renvoie Longueur(T) ?',
      expected: 'Pour chaque cas, saisissez l’entier exact.',
      example: 'Si une procédure reçoit un entier a et fait a ← a + 1, la variable d’origine de l’appelant ne change pas (passage par valeur). Ce cas voisin n’est pas celui évalué.',
      success: 'Les quatre valeurs entières exactes.',
      hints: [
        'Modifier un paramètre entier (a ← ...) ou réaffecter le nom du paramètre tableau (L ← ...) reste purement local à la procédure.',
        'Modifier une case du tableau reçu (L[1] ← ...) agit sur le tableau partagé ; Longueur(T) renvoie le nombre total de cases.'
      ]
    },
    starter: grid('algo-c7-e7', 'Portée locale, Longueur et tableau partagé', [
      { label: 'Valeur de x (initialement 10) après Tripler(x)', data: ['Que vaut x dans le principal ?'], widget: 'number' },
      { label: 'Valeur de T[1] (initialement 3) après Remplacer(T)', data: ['Que vaut T[1] dans le principal ?'], widget: 'number' },
      { label: 'Valeur de T[1] après ModifierCase(T)', data: ['Que vaut T[1] dans le principal ?'], widget: 'number' },
      { label: 'Longueur(T) pour T[1..4]', data: ['Quelle valeur renvoie Longueur(T) ?'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Modifier un entier passé en paramètre ne change pas la variable de l’appelant.', expected: 'inchangé' }],
    tests: [
      { label: 'Entier par valeur', stdin: 'cas:1', expected: '10', mode: 'exact' },
      { label: 'Réaffectation locale', stdin: 'cas:2', expected: '3', mode: 'exact' },
      { label: 'Mutation de case partagée', stdin: 'cas:3', expected: '50', mode: 'exact' },
      { label: 'Longueur du tableau', stdin: 'cas:4', expected: '4', mode: 'exact' }
    ],
    solution: gridSolution(['10', '3', '50', '4']),
    takeaway: 'Une réaffectation de paramètre reste locale, modifier une case T[i] agit sur le tableau partagé, et Longueur(T) donne sa taille.'
  }),

  entry({
    id: 'algo-c7-e8',
    title: 'Écrire et réutiliser un prédicat est_pair',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.predicat', 'kw.fonction'],
      format: 'Éditeur pseudo-code',
      context: 'Un filtre isole le test de parité dans une fonction booléenne réutilisable, puis l’appelle pour compter les entiers pairs d’un intervalle.',
      given: 'Un entier n ≥ 0 lu sur une ligne.',
      expected: 'Complétez la fonction booléenne est_pair(x : Entier) : Booléen (renvoie VRAI si x est pair, FAUX sinon), puis comptez dans le principal combien d’entiers entre 1 et n vérifient est_pair(i) et écrivez ce total.',
      example: 'Pour n = 6, les pairs entre 1 et 6 sont 2, 4 et 6 : le programme écrit 3. Ce cas voisin n’est pas celui évalué.',
      success: 'Le nombre exact d’entiers pairs entre 1 et n, y compris aux bornes inférieures où aucun entier pair n’existe.',
      hints: [
        'Dans est_pair(x), testez x MOD 2 = 0 et renvoyez VRAI ou FAUX.',
        'Dans le principal, appelez Si est_pair(i) Alors compteur ← compteur + 1 FinSi.'
      ]
    },
    starter: `Algorithme CompterPairs
Variable n, i, compteur : Entier

Fonction est_pair(x : Entier) : Booléen
Début
  // À compléter : renvoyer VRAI si x est pair, FAUX sinon.
  Retourner FAUX
FinFonction

Début
  Lire n
  // À compléter : compter les i de 1 à n tels que est_pair(i) est VRAI, puis écrire compteur.
Fin
`,
    examples: [
      { stdin: '6', expected: '3', note: '2, 4 et 6 : trois entiers pairs.' }
    ],
    tests: [
      { label: 'Zéro', stdin: '0', expected: '0' },
      { label: 'Un seul entier impair', stdin: '1', expected: '0' },
      { label: 'Impair neuf', stdin: '9', expected: '4' },
      { label: 'Pair vingt', stdin: '20', expected: '10' }
    ],
    solution: `Algorithme CompterPairs
Variable n, i, compteur : Entier

Fonction est_pair(x : Entier) : Booléen
Début
  Retourner x MOD 2 = 0
FinFonction

Début
  Lire n
  compteur ← 0
  Pour i De 1 À n Faire
    Si est_pair(i) Alors
      compteur ← compteur + 1
    FinSi
  FinPour
  Écrire compteur
Fin
`,
    takeaway: 'Un prédicat (fonction renvoyant un Booléen) rend les conditions plus lisibles et directement réutilisables.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'algo-c7-e2',
    title: 'calcul_statistiques — sujet d’examen',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['kw.fonction', 'kw.longueur', 'concept.portee'],
      format: 'Éditeur pseudo-code',
      context: 'Un relevé de notes demande de calculer à la fois la moyenne (division réelle) et la note maximale d’un tableau non vide en un seul parcours dans une fonction.',
      given: 'Un entier n ≥ 1 suivi de n notes entières, lues une par ligne dans Tableau notes[1..n] : Entiers.',
      expected: 'Complétez calcul_statistiques(notes) : Réel pour qu’elle parcoure le tableau (de 1 à Longueur(notes)), mémorise le maximum dans la variable globale maximum et renvoie la moyenne. Le principal affiche la moyenne à 2 décimales suivie d’une espace et du maximum.',
      example: 'Pour 5 notes (12, 15, 14, 9, 18), la sortie est « 13.60 18 ». Ce cas voisin n’est pas celui évalué.',
      success: 'La moyenne formatée à 2 décimales et le maximum exact, y compris sur un tableau d’un seul élément ou de valeurs nulles.',
      hints: [
        'Initialisez le total à 0 et la variable globale maximum au premier élément notes[1].',
        'Utilisez Longueur(notes) pour parcourir le tableau de 1 jusqu’à sa taille, puis renvoyez la division réelle du total par la taille du tableau.'
      ]
    },
    starter: `Algorithme RelevéStatistiques
Variable n, i, maximum : Entier
Variable moyenne : Réel

Fonction calcul_statistiques(notes) : Réel
Début
  // À compléter : un seul parcours de 1 à Longueur(notes), mise à jour de maximum, retour de la moyenne.
  Retourner -1.0
FinFonction

Début
  Lire n
  Tableau notes[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire notes[i]
  FinPour
  moyenne ← calcul_statistiques(notes)
  Écrire Formater(moyenne, 2), " ", maximum
Fin
`,
    examples: [
      { stdin: '5\n12\n15\n14\n9\n18', expected: '13.60 18', note: 'Moyenne 13.60 et maximum 18.' }
    ],
    tests: [
      { label: 'Un seul élément', stdin: '1\n10', expected: '10.00 10' },
      { label: 'Toutes les notes à zéro', stdin: '3\n0\n0\n0', expected: '0.00 0' },
      { label: 'Quatre notes', stdin: '4\n7\n20\n3\n11', expected: '10.25 20' }
    ],
    solution: `Algorithme RelevéStatistiques
Variable n, i, maximum : Entier
Variable moyenne : Réel

Fonction calcul_statistiques(notes) : Réel
Début
  total ← 0
  maximum ← notes[1]
  Pour k De 1 À Longueur(notes) Faire
    total ← total + notes[k]
    Si notes[k] > maximum Alors
      maximum ← notes[k]
    FinSi
  FinPour
  Retourner total / Longueur(notes)
FinFonction

Début
  Lire n
  Tableau notes[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire notes[i]
  FinPour
  moyenne ← calcul_statistiques(notes)
  Écrire Formater(moyenne, 2), " ", maximum
Fin
`,
    takeaway: 'Longueur(T) rend une fonction indépendante de la taille fixe du tableau ; utiliser une variable globale doit rester exceptionnel et documenté.'
  }),

  entry({
    id: 'algo-c7-e3',
    title: 'Fonction booléenne et réutilisation',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['concept.predicat', 'kw.fonction'],
      format: 'Éditeur pseudo-code',
      context: 'Vous décomposez un problème arithmétique en deux fonctions complémentaires : un prédicat de primalité puis un compteur qui l’appelle.',
      given: 'Un entier limite ≥ 1 lu sur une ligne.',
      expected: 'Écrivez est_premier(n : Entier) : Booléen (VRAI si n est premier, FAUX sinon) puis compte_premiers(limite : Entier) : Entier qui renvoie combien de nombres premiers existent entre 2 et limite inclus. Le principal lit limite et écrit compte_premiers(limite).',
      example: 'Pour limite = 10, les nombres premiers sont 2, 3, 5 et 7 : le programme écrit 4. Ce cas voisin n’est pas celui évalué.',
      success: 'Le nombre exact de nombres premiers dans [2 ; limite], y compris pour les plus petites valeurs de limite.',
      hints: [
        'Tout entier strictement inférieur à 2 n’est pas premier ; au-delà, dès qu’un diviseur entre 2 et n − 1 divise n, on peut renvoyer FAUX aussitôt.',
        'Dans compte_premiers, parcourez les candidats de 2 à limite et incrémentez un compteur chaque fois que est_premier(v) vaut VRAI.'
      ]
    },
    starter: `Algorithme CompterPremiers
Variable limite : Entier

Fonction est_premier(n : Entier) : Booléen
Début
  // À compléter : tester si n est premier.
  Retourner FAUX
FinFonction

Fonction compte_premiers(limite : Entier) : Entier
Début
  // À compléter : compter les nombres premiers de 2 à limite en appelant est_premier.
  Retourner -1
FinFonction

Début
  Lire limite
  Écrire compte_premiers(limite)
Fin
`,
    examples: [
      { stdin: '10', expected: '4', note: '2, 3, 5 et 7 sont premiers.' }
    ],
    tests: [
      { label: 'Limite un', stdin: '1', expected: '0' },
      { label: 'Limite deux', stdin: '2', expected: '1' },
      { label: 'Limite cinquante', stdin: '50', expected: '15' }
    ],
    solution: `Algorithme CompterPremiers
Variable limite : Entier

Fonction est_premier(n : Entier) : Booléen
Début
  Si n < 2 Alors
    Retourner FAUX
  FinSi
  Pour d De 2 À n - 1 Faire
    Si n MOD d = 0 Alors
      Retourner FAUX
    FinSi
  FinPour
  Retourner VRAI
FinFonction

Fonction compte_premiers(limite : Entier) : Entier
Début
  compteur ← 0
  Pour v De 2 À limite Faire
    Si est_premier(v) Alors
      compteur ← compteur + 1
    FinSi
  FinPour
  Retourner compteur
FinFonction

Début
  Lire limite
  Écrire compte_premiers(limite)
Fin
`,
    takeaway: 'Isoler un prédicat comme est_premier(n) permet de le tester à part puis de le composer proprement dans compte_premiers.'
  })
];

const positioned = exercises.map((ex, idx) => ({ ...ex, position: idx + 1 }));
module.exports = [
  ...positioned.filter(ex => ex.language !== 'analyse'),
  ...positioned.filter(ex => ex.language === 'analyse')
];
