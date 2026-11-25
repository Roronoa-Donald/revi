'use strict';

/**
 * Exercices du chapitre 2 de « Algorithmique B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notation du cours uniquement (Décision 2) : ←, Écrire, Lire, Algorithme, Variable, Début, Fin,
 * Entier, Réel, Chaîne, Booléen, DIV, MOD, Formater. Aucun Python, aucun Pascal, aucune boucle ni condition.
 *
 * Identifiants :
 *  - algo-c2-e1 (Permuter deux valeurs) et algo-c2-e2 (Moyenne pondérée) gardent leurs identifiants
 *    et tâches historiques (progression intacte), réécrits au gabarit V2 et en notation du cours.
 *  - algo-c2-e3 (Somme des chiffres, avec TantQue) est déplacé au chapitre 5 (idChapter: 2) dans
 *    server/exercises/b1-algo.js pour respecter la Décision 1 sans casser la progression.
 *  - algo-c2-e8 (Repas et commandes avec remise) et algo-c2-e9 (Découper une durée) reprennent
 *    les exercices retirés du Ch.1 (plan Vague 2, STEP2_PLAN/04_PLAN_PAR_VAGUES.md).
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 2);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'algo-c2-e4',
    title: 'Choisir le type adapté à chaque donnée',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.types', 'kw.booleen'],
      format: 'QCM d’association et menus fermés',
      context: 'Un formulaire d’inscription scolaire enregistre quatre informations différentes : vous choisissez le type de variable qui convient à chacune.',
      given: 'Cas 1 : quatre données à relier à leur type (nombre d’absences, moyenne générale, prénom de l’élève, statut « inscrit » vrai/faux). Cas 2 : la valeur "42" écrite entre guillemets. Cas 3 : une variable estMajeur qui ne peut prendre que VRAI ou FAUX.',
      expected: 'Cas 1 : associez chaque donnée à son type. Cas 2 et 3 : choisissez le type exact dans chaque menu.',
      example: 'Pour le prix en euros 12.50, le type est Réel ; pour un âge entier 19, le type est Entier. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : quatre associations exactes ; cas 2 et 3 : le type exact choisi dans chaque menu.',
      hints: [
        'Un nombre sans virgule est un entier ; un nombre avec partie décimale est un réel.',
        'Les guillemets changent la nature de la valeur : demandez-vous si l’ordinateur la traite comme un nombre ou comme du texte.',
        'Un type dédié représente uniquement une valeur logique à deux états.'
      ]
    },
    starter: grid('algo-c2-e4', 'Choisir le bon type', [
      {
        label: 'Associer quatre données à leur type',
        data: ['Reliez chaque donnée du formulaire au type approprié.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['Nombre d’absences (ex. 3)', 'Moyenne générale (ex. 14.75)', 'Prénom de l’élève (ex. "Awa")', 'Statut inscrit (VRAI ou FAUX)'],
          right: ['Booléen', 'Chaîne', 'Entier', 'Réel']
        })
      },
      {
        label: 'La valeur "42" entre guillemets',
        data: ['Donnée écrite dans le pseudo-code : code ← "42"', 'Quel est le type de cette valeur ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Entier', 'Réel', 'Chaîne', 'Booléen'] })
      },
      {
        label: 'Une variable à deux états',
        data: ['Donnée : estMajeur ← VRAI', 'Quel type faut-il déclarer pour estMajeur ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Entier', 'Booléen', 'Chaîne', 'Réel'] })
      }
    ]),
    examples: [{ stdin: 'Pour la valeur 12.50, le type est Réel.', expected: 'Réel' }],
    tests: [
      { label: 'Quatre types du formulaire', stdin: 'cas:1', expected: '1=3 2=4 3=2 4=1' },
      { label: 'Chiffres entre guillemets', stdin: 'cas:2', expected: '3' },
      { label: 'Variable VRAI/FAUX', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=4 3=2 4=1', '3', '2']),
    takeaway: 'Entier (sans virgule), Réel (décimal), Chaîne (entre guillemets, même des chiffres) et Booléen (VRAI ou FAUX).'
  }),

  entry({
    id: 'algo-c2-e5',
    title: 'Calculer DIV et MOD à la main',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['kw.div-mod', 'concept.division-entiere'],
      format: 'Saisie numérique',
      context: 'Avant d’écrire des algorithmes qui découpent des durées ou des sommes, vous vérifiez votre maîtrise de la division entière DIV et du reste MOD, y compris sur un dividende négatif en quotient plancher.',
      given: 'Quatre expressions :\nCas 1 : 17 DIV 5\nCas 2 : 17 MOD 5\nCas 3 : 3661 DIV 3600\nCas 4 : -7 DIV 4 (convention du quotient plancher utilisée par l’interpréteur)',
      expected: 'Pour chaque cas, saisissez l’entier exact produit par l’opération.',
      example: 'Pour 13 DIV 4, le quotient entier vaut 3 et 13 MOD 4 vaut 1 (car 13 = 4 × 3 + 1). Ce cas voisin n’est pas celui évalué.',
      success: 'Les quatre entiers exacts : quotient de 17 par 5, reste de 17 par 5, quotient de 3661 par 3600 et quotient plancher de -7 par 4.',
      hints: [
        'Pour a ≥ 0 et b > 0, cherchez q et r tels que a = b × q + r avec 0 ≤ r < b.',
        'Pour un dividende négatif en quotient plancher, calculez d’abord le quotient réel exact puis prenez l’entier immédiatement inférieur (vers moins l’infini).'
      ]
    },
    starter: grid('algo-c2-e5', 'Calculer DIV et MOD', [
      { label: '17 DIV 5', data: ['Calculez le quotient entier de 17 par 5.'], widget: 'number' },
      { label: '17 MOD 5', data: ['Calculez le reste de la division entière de 17 par 5.'], widget: 'number' },
      { label: '3661 DIV 3600', data: ['Combien d’heures complètes (3600 s) contient 3661 secondes ?'], widget: 'number' },
      { label: '-7 DIV 4 (quotient plancher)', data: ['Calculez -7 DIV 4 selon la convention du quotient plancher (arrondi vers moins l’infini).'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Pour 13 DIV 4, le résultat est 3.', expected: '3' }],
    tests: [
      { label: '17 DIV 5', stdin: 'cas:1', expected: '3', mode: 'exact' },
      { label: '17 MOD 5', stdin: 'cas:2', expected: '2', mode: 'exact' },
      { label: '3661 DIV 3600', stdin: 'cas:3', expected: '1', mode: 'exact' },
      { label: '-7 DIV 4 quotient plancher', stdin: 'cas:4', expected: '-2', mode: 'exact' }
    ],
    solution: gridSolution(['3', '2', '1', '-2']),
    takeaway: 'DIV donne le quotient entier et MOD le reste ; en quotient plancher, l’arrondi va vers moins l’infini (-7 DIV 4 = -2).'
  }),

  entry({
    id: 'algo-c2-e6',
    title: 'Priorité des opérateurs et affichage formaté',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.expressions', 'kw.formater'],
      format: 'Saisie de trace',
      context: 'Un oubli de parenthèses ou une confusion sur Formater fausse la note affichée sur un bulletin. Vous prédisez le résultat exact de trois expressions.',
      given: 'Trois expressions :\nCas 1 : 2 + 3 × 4\nCas 2 : (2 + 3) × 4\nCas 3 : Formater(13.8, 2)',
      expected: 'Pour chaque cas, saisissez exactement la valeur obtenue.',
      example: 'Pour 1 + 2 × 5, la multiplication passe avant l’addition : on obtient 11. Pour Formater(7.5, 2), on obtient 7.50. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 et 2 : les deux entiers exacts ; cas 3 : la chaîne formatée avec exactement deux chiffres après le point.',
      hints: [
        'La multiplication × (ou *) est prioritaire sur l’addition + ; les parenthèses forcent l’ordre de calcul.',
        'Formater(x, 2) renvoie un texte contenant exactement deux chiffres après le point décimal, en complétant par un zéro si besoin.'
      ]
    },
    starter: grid('algo-c2-e6', 'Priorité et Formater', [
      { label: 'Sans parenthèses', data: ['Expression : 2 + 3 × 4'], widget: 'number' },
      { label: 'Avec parenthèses', data: ['Expression : (2 + 3) × 4'], widget: 'number' },
      { label: 'Affichage à deux décimales', data: ['Expression : Formater(13.8, 2) — saisissez le texte produit sans guillemets.'], widget: 'text' }
    ]),
    examples: [{ stdin: 'Pour Formater(7.5, 2), le résultat est 7.50.', expected: '7.50' }],
    tests: [
      { label: 'Priorité multiplication', stdin: 'cas:1', expected: '14', mode: 'exact' },
      { label: 'Priorité parenthèses', stdin: 'cas:2', expected: '20', mode: 'exact' },
      { label: 'Formater à 2 décimales', stdin: 'cas:3', expected: '13.80', mode: 'exact' }
    ],
    solution: gridSolution(['14', '20', '13.80']),
    takeaway: 'Les parenthèses priment sur ×, /, DIV, MOD, qui priment sur + et − ; Formater(x, 2) garantit exactement deux décimales.'
  }),

  entry({
    id: 'algo-c2-e7',
    title: 'Convertir des minutes en heures et minutes',
    language: 'algo',
    contract: {
      level: 'guidé',
      notions: ['kw.div-mod', 'concept.division-entiere', 'kw.ecrire'],
      format: 'Éditeur pseudo-code',
      context: 'Un lecteur vidéo indique la durée d’un film en minutes totales et doit l’afficher en heures et minutes.',
      given: 'Un entier positif ou nul totalMinutes lu sur une ligne.',
      expected: 'Calculez le nombre d’heures complètes avec DIV 60, le nombre de minutes restantes avec MOD 60, puis écrivez-les au format « H h M min ».',
      example: 'Pour 135 minutes, 135 DIV 60 = 2 et 135 MOD 60 = 15 : le programme écrit « 2 h 15 min ». Ce cas voisin n’est pas celui évalué.',
      success: 'Une seule ligne au format « H h M min » pour toute durée entière positive ou nulle.',
      hints: [
        'Une heure vaut 60 minutes : heures ← totalMinutes DIV 60.',
        'Les minutes restantes après les heures entières sont données par totalMinutes MOD 60.',
        'Écrire concatène sans espace automatique : pensez aux espaces dans les chaînes " h " et " min".'
      ]
    },
    starter: `Algorithme ConvertirMinutes
Variables totalMinutes, heures, minutes : Entier
Début
  Lire(totalMinutes)
  // À compléter : calculer heures et minutes avec DIV et MOD, puis écrire "H h M min".
Fin
`,
    examples: [
      { stdin: '135', expected: '2 h 15 min', note: '135 = 2 × 60 + 15.' }
    ],
    tests: [
      { label: 'Moins d’une heure (59)', stdin: '59', expected: '0 h 59 min' },
      { label: 'Une heure exacte (60)', stdin: '60', expected: '1 h 0 min' },
      { label: 'Zéro minute', stdin: '0', expected: '0 h 0 min' },
      { label: 'Plusieurs heures', stdin: '250', expected: '4 h 10 min' }
    ],
    solution: `Algorithme ConvertirMinutes
Variables totalMinutes, heures, minutes : Entier
Début
  Lire(totalMinutes)
  heures ← totalMinutes DIV 60
  minutes ← totalMinutes MOD 60
  Écrire(heures, " h ", minutes, " min")
Fin
`,
    takeaway: 'DIV 60 extrait les heures complètes et MOD 60 conserve le reste compris entre 0 et 59.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'algo-c2-e1',
    title: 'Permuter deux valeurs',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.permutation', 'kw.variables', 'kw.ecrire'],
      format: 'Éditeur pseudo-code',
      context: 'Deux scores ont été saisis dans le mauvais ordre ; vous devez échanger les contenus des deux variables avant de les afficher.',
      given: 'Deux entiers a et b, chacun sur une ligne.',
      expected: 'Échangez les contenus de a et b à l’aide d’une variable temporaire, puis écrivez a et b sur une même ligne, séparés par une espace.',
      example: 'Pour 3 puis 8, les variables sont permutées et le programme écrit « 8 3 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Une ligne contenant la seconde valeur suivie d’une espace puis de la première valeur.',
      hints: [
        'Une affectation écrase l’ancien contenu : copier directement b dans a ferait perdre la valeur initiale de a.',
        'Utilisez une variable temporaire temp : temp ← a ; a ← b ; b ← temp.',
        'Avec Écrire, placez explicitement une espace entre les deux valeurs : Écrire a, " ", b.'
      ]
    },
    starter: `Algorithme Permutation
Variables a, b, temp : Entier
Début
  Lire(a)
  Lire(b)
  // À compléter : échanger les contenus de a et b, puis les écrire séparés par une espace.
Fin
`,
    examples: [
      { stdin: '3\n8', expected: '8 3', note: 'Les contenus sont échangés : 8 puis 3.' }
    ],
    tests: [
      { label: 'Valeurs égales', stdin: '5\n5', expected: '5 5' },
      { label: 'Négatif', stdin: '-2\n7', expected: '7 -2' },
      { label: 'Zéro', stdin: '0\n9', expected: '9 0' }
    ],
    solution: `Algorithme Permutation
Variables a, b, temp : Entier
Début
  Lire(a)
  Lire(b)
  temp ← a
  a ← b
  b ← temp
  Écrire(a, " ", b)
Fin
`,
    takeaway: 'Permuter deux variables sans perte exige une troisième variable temporaire afin de ne pas écraser une valeur avant de la copier.'
  }),

  entry({
    id: 'algo-c2-e2',
    title: 'Moyenne pondérée',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.types', 'concept.expressions', 'kw.formater'],
      format: 'Éditeur pseudo-code',
      context: 'Un module de B1 combine une note de contrôle continu (40 %) et une note d’examen (60 %) pour produire la moyenne du relevé.',
      given: 'Deux entiers sur 20, un par ligne : la note de contrôle continu, puis la note d’examen.',
      expected: 'Calculez la moyenne pondérée (0.4 × contrôle + 0.6 × examen) dans une variable de type Réel, puis écrivez-la avec exactement deux décimales grâce à Formater.',
      example: 'Pour 12 au contrôle continu et 15 à l’examen, 0.4 × 12 + 0.6 × 15 = 13.8 : le programme écrit « 13.80 ». Ce cas voisin n’est pas celui évalué.',
      success: 'La moyenne pondérée affichée avec exactement deux chiffres après le point décimal.',
      hints: [
        'Déclarez moyenne de type Réel afin de conserver la partie décimale.',
        'Calculez moyenne ← 0.4 * controle + 0.6 * examen.',
        'Écrivez le résultat avec Écrire Formater(moyenne, 2).'
      ]
    },
    starter: `Algorithme MoyennePonderee
Variables controle, examen : Entier
Variables moyenne : Réel
Début
  Lire(controle)
  Lire(examen)
  // À compléter : calculer moyenne et l'écrire avec deux décimales grâce à Formater.
Fin
`,
    examples: [
      { stdin: '12\n15', expected: '13.80', note: '0,4 × 12 + 0,6 × 15 = 13,80.' }
    ],
    tests: [
      { label: 'Notes égales', stdin: '10\n10', expected: '10.00' },
      { label: 'Examen fort', stdin: '0\n20', expected: '12.00' },
      { label: 'Contrôle fort', stdin: '20\n0', expected: '8.00' },
      { label: 'Moyenne décimale', stdin: '11\n14', expected: '12.80' }
    ],
    solution: `Algorithme MoyennePonderee
Variables controle, examen : Entier
Variables moyenne : Réel
Début
  Lire(controle)
  Lire(examen)
  moyenne ← 0.4 * controle + 0.6 * examen
  Écrire(Formater(moyenne, 2))
Fin
`,
    takeaway: 'Une moyenne pondérée s’exprime en Réel et se met en forme à l’affichage avec Formater(moyenne, 2).'
  }),

  entry({
    id: 'algo-c2-e8',
    title: 'Repas et commandes avec remise en pourcentage',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['kw.div-mod', 'concept.division-entiere', 'concept.expressions'],
      format: 'Éditeur pseudo-code',
      context: 'Un restaurant applique une remise en pourcentage sur une commande de repas. La caisse travaille en francs entiers : on arrondit la remise vers le bas avant de la soustraire.',
      given: 'Trois entiers, un par ligne : le prix unitaire d’un repas, la quantité commandée et le taux de remise entier en pourcentage (de 0 à 100).',
      expected: 'Calculez le total plein (prix × quantité), la remise arrondie vers le bas ((total_plein × taux) DIV 100), puis écrivez le net à payer (total_plein − remise).',
      example: 'Pour un prix 1500, une quantité 2 et une remise de 10 %, le total plein est 3000, la remise vaut (3000 × 10) DIV 100 = 300 et le net à payer est 2700. Ce cas voisin n’est pas celui évalué.',
      success: 'Un seul entier : le montant net à payer après déduction de la remise arrondie vers le bas.',
      hints: [
        'Calculez d’abord totalPlein ← prix * quantite.',
        'Multipliez par taux AVANT de faire DIV 100 : (totalPlein * taux) DIV 100 évite de perdre les centaines avant le pourcentage.',
        'Soustrayez ensuite : net ← totalPlein - remise, puis écrivez net.'
      ]
    },
    starter: `Algorithme CommandeRemise
Variables prix, quantite, taux, totalPlein, remise, net : Entier
Début
  Lire(prix)
  Lire(quantite)
  Lire(taux)
  // À compléter : totalPlein, remise arrondie vers le bas avec DIV 100, puis net.
Fin
`,
    examples: [
      { stdin: '1500\n2\n10', expected: '2700', note: 'Total plein 3000, remise 300, net 2700.' }
    ],
    tests: [
      { label: 'Remise nulle (0 %)', stdin: '2500\n3\n0', expected: '7500' },
      { label: 'Une seule unité avec arrondi vers le bas', stdin: '999\n1\n15', expected: '850' },
      { label: 'Moitié prix (50 %)', stdin: '125\n3\n50', expected: '188' },
      { label: 'Commande complète', stdin: '1200\n4\n25', expected: '3600' }
    ],
    solution: `Algorithme CommandeRemise
Variables prix, quantite, taux, totalPlein, remise, net : Entier
Début
  Lire(prix)
  Lire(quantite)
  Lire(taux)
  totalPlein ← prix * quantite
  remise ← (totalPlein * taux) DIV 100
  net ← totalPlein - remise
  Écrire(net)
Fin
`,
    takeaway: 'Pour un pourcentage entier arrondi vers le bas, on multiplie d’abord puis on applique DIV 100 avant de soustraire la remise.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'algo-c2-e9',
    title: 'Découper une durée en heures, minutes et secondes',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['kw.div-mod', 'concept.division-entiere', 'kw.ecrire'],
      format: 'Éditeur pseudo-code',
      context: 'Un chronomètre mesure une course en secondes totales et doit l’afficher en heures, minutes et secondes.',
      given: 'Un entier positif ou nul totalSecondes lu sur une ligne.',
      expected: 'Convertissez totalSecondes en heures, minutes et secondes restantes, puis écrivez le résultat au format « H h M min S s ».',
      example: 'Pour 5025 secondes : 1 heure, 23 minutes et 45 secondes → le programme écrit « 1 h 23 min 45 s ». Ce cas voisin n’est pas celui évalué.',
      success: 'Une seule ligne exactement au format « H h M min S s », y compris aux bornes 59, 60 et 3600.',
      hints: [
        'Une heure contient 3600 secondes : heures ← totalSecondes DIV 3600 et reste ← totalSecondes MOD 3600.',
        'Sur le reste (compris entre 0 et 3599), appliquez DIV 60 pour les minutes et MOD 60 pour les secondes.',
        'Vérifiez les espaces dans Écrire heures, " h ", minutes, " min ", secondes, " s".'
      ]
    },
    starter: `Algorithme DecouperDuree
Variables totalSecondes : Entier
// À compléter : déclarer les variables utiles, lire totalSecondes, calculer et écrire "H h M min S s".
Début
  Lire(totalSecondes)
Fin
`,
    examples: [
      { stdin: '5025', expected: '1 h 23 min 45 s', note: '5025 = 1 × 3600 + 23 × 60 + 45.' }
    ],
    tests: [
      { label: 'Borne 59 secondes', stdin: '59', expected: '0 h 0 min 59 s' },
      { label: 'Borne 60 secondes', stdin: '60', expected: '0 h 1 min 0 s' },
      { label: 'Borne 3600 secondes', stdin: '3600', expected: '1 h 0 min 0 s' },
      { label: 'Durée complète', stdin: '7384', expected: '2 h 3 min 4 s' }
    ],
    solution: `Algorithme DecouperDuree
Variables totalSecondes, heures, reste, minutes, secondes : Entier
Début
  Lire(totalSecondes)
  heures ← totalSecondes DIV 3600
  reste ← totalSecondes MOD 3600
  minutes ← reste DIV 60
  secondes ← reste MOD 60
  Écrire(heures, " h ", minutes, " min ", secondes, " s")
Fin
`,
    takeaway: 'Pour découper en unités emboîtées, on extrait la plus grande unité par DIV et on garde le reste par MOD pour l’étape suivante.'
  }),

  entry({
    id: 'algo-c2-e10',
    title: 'Décomposer un entier à trois chiffres',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['kw.div-mod', 'concept.division-entiere', 'concept.expressions'],
      format: 'Éditeur pseudo-code',
      context: 'Un contrôle de saisie vérifie un code numérique à trois chiffres en extrayant ses centaines, ses dizaines, ses unités et leur somme (sans utiliser de boucle).',
      given: 'Un entier n compris entre 100 et 999 lu sur une ligne.',
      expected: 'Extrayez les centaines, les dizaines et les unités avec DIV et MOD, puis écrivez les trois chiffres séparés par des espaces sur une première ligne et leur somme sur une seconde ligne.',
      example: 'Pour 472, les chiffres sont 4, 7 et 2 et leur somme vaut 13 : le programme écrit « 4 7 2 » puis « 13 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Deux lignes : les trois chiffres séparés par une espace, puis leur somme.',
      hints: [
        'centaines ← n DIV 100 isole le premier chiffre.',
        'dizaines ← (n DIV 10) MOD 10 et unites ← n MOD 10 isolent les deux autres chiffres.',
        'La somme vaut centaines + dizaines + unites.'
      ]
    },
    starter: `Algorithme TroisChiffres
Variables n, centaines, dizaines, unites, somme : Entier
Début
  Lire(n)
  // À compléter : extraire centaines, dizaines, unites, puis écrire les chiffres et leur somme.
Fin
`,
    examples: [
      { stdin: '472', expected: '4 7 2\n13', note: '4 + 7 + 2 = 13.' }
    ],
    tests: [
      { label: 'Centaine ronde', stdin: '100', expected: '1 0 0\n1' },
      { label: 'Chiffres égaux', stdin: '999', expected: '9 9 9\n27' },
      { label: 'Zéro au milieu', stdin: '508', expected: '5 0 8\n13' }
    ],
    solution: `Algorithme TroisChiffres
Variables n, centaines, dizaines, unites, somme : Entier
Début
  Lire(n)
  centaines ← n DIV 100
  dizaines ← (n DIV 10) MOD 10
  unites ← n MOD 10
  somme ← centaines + dizaines + unites
  Écrire(centaines, " ", dizaines, " ", unites)
  Écrire(somme)
Fin
`,
    takeaway: 'DIV 100, (n DIV 10) MOD 10 et MOD 10 décomposent un nombre à trois chiffres en base 10 sans boucle.'
  })
];

// Positions 1..9 dans l'ordre guidé -> semi-guidé -> autonome.
const positioned = exercises.map((ex, idx) => ({ ...ex, position: idx + 1 }));
module.exports = [
  ...positioned.filter(ex => ex.language !== 'analyse'),
  ...positioned.filter(ex => ex.language === 'analyse')
];
