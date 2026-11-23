'use strict';

/**
 * Exercices du chapitre 10 de « Algorithmique B1 » (Vague 2) : source UNIQUE (contrat A.5 + catalogue).
 * Notation du cours uniquement (Décision 2) : Tableau[1..n], Fonction, Longueur, Formater, Sinon Si, TantQue, ←, Écrire, Lire.
 * Identifiants historiques algo-c10-e1 (F206), algo-c10-e2, algo-c10-e3 (F118) conservés avec leurs mêmes tâches.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 10);

const exercises = [
  /* ---------- niveau guidé ---------- */
  entry({
    id: 'algo-c10-e4',
    title: 'Choisir l’architecture adaptée à un cahier des charges',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.conception'],
      format: 'Menus fermés',
      context: 'Avant d’écrire le moindre pseudo-code, vous choisissez la structure algorithmique la plus adaptée à trois besoins issus d’un cahier des charges.',
      given: 'Cas 1 : retrouver rapidement un numéro de dossier dans une liste de 50 000 numéros déjà classés par ordre croissant.\nCas 2 : regrouper un calcul réutilisé à quatre endroits différents du programme (renvoyant un nombre).\nCas 3 : stocker les températures relevées heure par heure pendant 7 jours (7 lignes × 24 colonnes).',
      expected: 'Pour chaque cas, choisissez la brique algorithmique la plus adaptée dans le menu.',
      example: 'Pour redemander un code PIN jusqu’à ce qu’il soit valide, on choisit Répéter…Jusqu’à. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois choix d’architecture exacts.',
      hints: [
        'Tableau déjà trié et recherche rapide → dichotomie ; calcul réutilisable renvoyant une valeur → Fonction.',
        'Des données indexées par deux coordonnées (jour et heure) s’organisent naturellement en matrice 2D.'
      ]
    },
    starter: grid('algo-c10-e4', 'Choix d’architecture', [
      { label: 'Recherche dans 50 000 numéros déjà triés', data: ['Quelle brique choisir ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Recherche séquentielle', 'Recherche dichotomique', 'Tri par sélection'] }) },
      { label: 'Calcul réutilisé à 4 endroits (renvoie un nombre)', data: ['Quelle brique choisir ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Fonction avec Retourner', 'Procédure sans retour', 'Variable globale'] }) },
      { label: 'Températures sur 7 jours × 24 heures', data: ['Quelle structure choisir ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Un seul entier', 'Tableau 1D', 'Matrice 2D M[1..7][1..24]'] }) }
    ]),
    examples: [{ stdin: 'Redemander un code PIN jusqu’à validation : Répéter…Jusqu’à.', expected: 'Répéter…Jusqu’à' }],
    tests: [
      { label: 'Dichotomie', stdin: 'cas:1', expected: '2' },
      { label: 'Fonction', stdin: 'cas:2', expected: '1' },
      { label: 'Matrice 2D', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['2', '1', '3']),
    takeaway: 'Concevoir un algorithme commence toujours par choisir les bonnes structures de données et de contrôle avant d’écrire les instructions.'
  }),

  entry({
    id: 'algo-c10-e5',
    title: 'Débusquer une erreur par table de trace',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.debogage'],
      format: 'Menus fermés',
      context: 'Trois algorithmes presque justes échouent sur un cas limite. Vous identifiez la cause exacte de chaque anomalie sans deviner au hasard.',
      given: 'Cas 1 : un tarif accorde 5 % « au-delà de 10 articles », mais le code écrit Si quantite >= 10 Alors taux ← 5.\nCas 2 : pour calculer le maximum d’un tableau de températures hivernales T[1..n], le code initialise maxi ← 0.\nCas 3 : pour trier T[1..n] par sélection, la boucle externe s’écrit Pour depart De 1 À n - 2 Faire.',
      expected: 'Pour chaque anomalie, choisissez le diagnostic exact dans le menu.',
      example: 'Si un algorithme divise par n sans tester n = 0, le cas limite n = 0 provoque une division par zéro. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois diagnostics exacts.',
      hints: [
        'Testez mentalement chaque code sur une valeur frontière : quantite = 10, un tableau entièrement négatif, ou un tableau de 2 éléments.',
        'Comparez systématiquement la sortie produite par le code fautif avec ce qu’exige l’énoncé sur ce petit cas.'
      ]
    },
    starter: grid('algo-c10-e5', 'Diagnostic d’erreurs sur cas limites', [
      { label: 'Anomalie 1 : Si quantite >= 10 pour « au-delà de 10 »', data: ['Quel défaut produit cette ligne ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Erreur de borne : 10 articles reçoivent 5 % à tort', 'Boucle infinie pour quantite = 10', 'Aucun défaut : >= et > sont identiques'] }) },
      { label: 'Anomalie 2 : maxi ← 0 sur des températures hivernales', data: ['Quel défaut produit cette initialisation ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Le maximum est faux si toutes les températures sont négatives', 'La boucle Pour ne peut pas s’exécuter', 'Erreur d’indice hors bornes'] }) },
      { label: 'Anomalie 3 : Pour depart De 1 À n - 2 Faire (tri sélection)', data: ['Quel défaut produit cette borne ?'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Accès hors bornes à T[n + 1]', 'Les deux dernières cases peuvent rester inversées (ex. n = 2)', 'Le tableau est trié en ordre décroissant'] }) }
    ]),
    examples: [{ stdin: 'Diviser par n sans garde échoue au cas limite n = 0.', expected: 'Division par zéro' }],
    tests: [
      { label: 'Borne stricte', stdin: 'cas:1', expected: '1' },
      { label: 'Maximum négatifs', stdin: 'cas:2', expected: '1' },
      { label: 'Dernière passe oubliée', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1', '1', '2']),
    takeaway: 'Tester aux frontières (bornes exactes, valeurs négatives, petites tailles n = 1 ou 2) révèle la majorité des erreurs de logique.'
  }),

  entry({
    id: 'algo-c10-e6',
    title: 'Tracer une file d’attente avant de la coder',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.debogage', 'concept.synthese-modulaire'],
      format: 'Saisie numérique',
      context: 'Dans une file d’attente, chaque personne attend la somme des durées de traitement de toutes les personnes passées avant elle (la 1re attend 0 minute).',
      given: 'Soit la file de 3 durées [4, 7, 2] minutes :\nCas 1 : temps d’attente de la 2e personne.\nCas 2 : temps d’attente de la 3e personne.\nCas 3 : attente totale cumulée sur l’ensemble des 3 personnes.',
      expected: 'Pour chaque cas, saisissez le nombre entier de minutes.',
      example: 'Pour une file [5, 10], la 1re attend 0 min et la 2e attend 5 min : attente totale = 5 min. Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois durées d’attente exactes en minutes.',
      hints: [
        'La 1re personne n’attend personne (0 min) ; la 2e attend le temps de la 1re ; la 3e attend la somme des durées des deux premières.',
        'L’attente totale additionne les attentes individuelles des trois personnes.'
      ]
    },
    starter: grid('algo-c10-e6', 'Trace manuelle d’une file d’attente', [
      { label: 'Attente de la 2e personne (file [4, 7, 2])', data: ['Minutes :'], widget: 'number' },
      { label: 'Attente de la 3e personne (file [4, 7, 2])', data: ['Minutes :'], widget: 'number' },
      { label: 'Attente totale cumulée (file [4, 7, 2])', data: ['Minutes :'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Pour [5, 10] : attentes 0 et 5, total 5.', expected: '5' }],
    tests: [
      { label: '2e personne', stdin: 'cas:1', expected: '4', mode: 'exact' },
      { label: '3e personne', stdin: 'cas:2', expected: '11', mode: 'exact' },
      { label: 'Attente totale', stdin: 'cas:3', expected: '15', mode: 'exact' }
    ],
    solution: gridSolution(['4', '11', '15']),
    takeaway: 'Dérouler un exemple complet à la main clarifie la relation entre cumul écoulé et total avant d’écrire les fonctions.'
  }),

  /* ---------- niveau semi-guidé ---------- */
  entry({
    id: 'algo-c10-e7',
    title: 'Calculer le total d’un panier avec une fonction',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.conception', 'kw.fonction'],
      format: 'Éditeur pseudo-code',
      context: 'Vous mettez en œuvre la séparation lecture / calcul / affichage en isolant le calcul d’un panier dans une fonction dédiée.',
      given: 'Un entier n ≥ 1, puis n montants entiers stockés dans Tableau prix[1..n] : Entiers, puis une remise fixe entière (en euros, ≥ 0).',
      expected: 'Complétez la fonction total_panier(prix) : Entier qui renvoie la somme des éléments de prix[1..Longueur(prix)]. Le principal lit les données, calcule net ← total_panier(prix) - remise (ramené à 0 si négatif) et écrit net.',
      example: 'Pour 3 articles [15, 20, 10] et une remise de 5, le total vaut 45 et le net vaut 40. Ce cas voisin n’est pas celui évalué.',
      success: 'Le montant net exact (jamais négatif si la remise dépasse le total).',
      hints: [
        'Dans total_panier(prix), parcourez le tableau de 1 à Longueur(prix) avec un accumulateur initialisé à 0.',
        'Dans le principal, après avoir soustrait la remise, ramenez le résultat à 0 s’il devient strictement négatif.'
      ]
    },
    starter: `Algorithme PanierNet
Variable n, i, remise, net : Entier

Fonction total_panier(prix) : Entier
Début
  // À compléter : renvoyer la somme des éléments du tableau prix.
  Retourner -1
FinFonction

Début
  Lire n
  Tableau prix[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire prix[i]
  FinPour
  Lire remise
  // À compléter : appeler total_panier(prix), soustraire remise (plancher 0) et écrire net.
Fin
`,
    examples: [
      { stdin: '3\n15\n20\n10\n5', expected: '40', note: '45 - 5 = 40.' }
    ],
    tests: [
      { label: 'Remise nulle', stdin: '2\n12\n8\n0', expected: '20' },
      { label: 'Remise supérieure au total', stdin: '2\n5\n4\n20', expected: '0' },
      { label: 'Un seul article', stdin: '1\n100\n15', expected: '85' }
    ],
    solution: `Algorithme PanierNet
Variable n, i, remise, net : Entier

Fonction total_panier(prix) : Entier
Début
  somme ← 0
  Pour k De 1 À Longueur(prix) Faire
    somme ← somme + prix[k]
  FinPour
  Retourner somme
FinFonction

Début
  Lire n
  Tableau prix[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire prix[i]
  FinPour
  Lire remise
  net ← total_panier(prix) - remise
  Si net < 0 Alors
    net ← 0
  FinSi
  Écrire net
Fin
`,
    takeaway: 'Séparer la fonction de calcul pure (total_panier) de la règle de plancher et de l’affichage rend chaque brique testable à part.'
  }),

  entry({
    id: 'algo-c10-e1',
    title: 'Corriger l’algorithme de facturation',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.debogage', 'kw.sinonsi'],
      format: 'Éditeur pseudo-code',
      context: 'Un programme de facturation existant applique une remise fixe erronée quelle que soit la quantité. Vous devez corriger ses paliers en respectant strictement les bornes.',
      given: 'Deux entiers lus : prix (prix unitaire) et quantite.',
      expected: 'Calculez le montant brut total ← prix * quantite, puis appliquez les tranches strictes : jusqu’à 10 articles aucune remise (0 %), de 11 à 50 articles 5 %, au-delà de 50 articles 10 %. La remise entière vaut (total * taux) DIV 100 (arrondie vers le bas), puis écrivez le total net à payer.',
      example: 'Pour prix = 200 et quantite = 60, le brut vaut 12000 et la remise de 10 % vaut 1200 : le programme écrit 10800. Ce cas voisin n’est pas celui évalué.',
      success: 'Le montant net exact dans chaque tranche et sur chacune des bornes frontières (10/11 et 50/51).',
      hints: [
        'Déterminez d’abord le taux selon la tranche en testant la borne la plus haute (quantite > 50), puis Sinon Si quantite > 10, puis Sinon 0.',
        'Vérifiez que les comparaisons sont strictes (>) et non larges (>=) aux frontières 10 et 50.'
      ]
    },
    starter: `Algorithme Facturation
Variable prix, quantite, total, taux : Entier
Début
  Lire prix, quantite
  // Version défectueuse : applique toujours 20 % sans tenir compte des paliers.
  total ← prix * quantite
  taux ← 20
  total ← total - (total * taux) DIV 100
  Écrire total
Fin
`,
    examples: [
      { stdin: '200\n60', expected: '10800', note: '12000 avec la remise de 10 % : 10800.' }
    ],
    tests: [
      { label: 'Exactement dix articles', stdin: '100\n10', expected: '1000' },
      { label: 'Onze articles', stdin: '100\n11', expected: '1045' },
      { label: 'Exactement cinquante articles', stdin: '100\n50', expected: '4750' },
      { label: 'Cinquante et un articles', stdin: '100\n51', expected: '4590' },
      { label: 'Petite quantité, pas de remise', stdin: '150\n5', expected: '750' },
      { label: 'Remise intermédiaire', stdin: '100\n20', expected: '1900' },
      { label: 'Grosse quantité', stdin: '50\n100', expected: '4500' }
    ],
    solution: `Algorithme Facturation
Variable prix, quantite, total, taux : Entier
Début
  Lire prix, quantite
  total ← prix * quantite
  Si quantite > 50 Alors
    taux ← 10
  Sinon Si quantite > 10 Alors
    taux ← 5
  Sinon
    taux ← 0
  FinSi
  total ← total - (total * taux) DIV 100
  Écrire total
Fin
`,
    takeaway: 'Tester systématiquement les frontières (10 vs 11, 50 vs 51) détecte immédiatement une confusion entre > et >=.'
  }),

  entry({
    id: 'algo-c10-e2',
    title: 'Du pseudo-code au programme complet',
    language: 'algo',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.conception', 'kw.tantque'],
      format: 'Éditeur pseudo-code',
      context: 'Vous traduisez fidèlement en algorithme exécutable une spécification écrite en pseudo-code compact sur papier.',
      given: 'Un entier n ≥ 0 lu sur une ligne.',
      expected: 'Traduisez exactement : « Lire n ; S ← 0 ; i ← 1 ; TantQue i ≤ n : si i mod 2 = 0 alors S ← S + i ; i ← i + 1 ; FinTantQue ; Écrire S » (somme des entiers pairs de 1 à n).',
      example: 'Pour n = 10, 2 + 4 + 6 + 8 + 10 = 30 : le programme écrit 30. Ce cas voisin n’est pas celui évalué.',
      success: 'La somme exacte des entiers pairs entre 1 et n, y compris pour un n nul ou impair.',
      hints: [
        'Respectez exactement la structure TantQue i <= n Faire et l’incrément i ← i + 1 en dehors du Si.',
        'La parité se teste par i MOD 2 = 0.'
      ]
    },
    starter: `Algorithme SommePairs
Variable n, S, i : Entier
Début
  Lire n
  // À compléter : traduire le pseudo-code donné (TantQue, parité, accumulateur S) puis écrire S.
Fin
`,
    examples: [
      { stdin: '10', expected: '30', note: '2 + 4 + 6 + 8 + 10 = 30.' }
    ],
    tests: [
      { label: 'Cas nul', stdin: '0', expected: '0' },
      { label: 'Impair', stdin: '7', expected: '12' },
      { label: 'Grand n', stdin: '100', expected: '2550' }
    ],
    solution: `Algorithme SommePairs
Variable n, S, i : Entier
Début
  Lire n
  S ← 0
  i ← 1
  TantQue i <= n Faire
    Si i MOD 2 = 0 Alors
      S ← S + i
    FinSi
    i ← i + 1
  FinTantQue
  Écrire S
Fin
`,
    takeaway: 'Traduire une spécification impose de respecter fidèlement la condition d’arrêt, l’emplacement de l’incrément et le format de sortie.'
  }),

  /* ---------- niveau autonome ---------- */
  entry({
    id: 'algo-c10-e8',
    title: 'Synthèse modulaire — relevé de températures',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['concept.synthese-modulaire', 'kw.fonction', 'kw.longueur'],
      format: 'Éditeur pseudo-code',
      context: 'Une station météo stocke n relevés quotidiens (entiers, positifs ou négatifs) et demande deux indicateurs calculés par deux fonctions distinctes.',
      given: 'Un entier n ≥ 1, puis n températures entières (une par ligne).',
      expected: 'Complétez deux fonctions : nb_gel(temps) : Entier (nombre de températures ≤ 0) et moyenne_temp(temps) : Réel (moyenne réelle des températures). Le principal lit Tableau temps[1..n] : Entiers puis affiche nb_gel sur la première ligne et moyenne_temp formatée à 1 décimale sur la seconde.',
      example: 'Pour 4 températures [-2, 0, 5, 3], il y a 2 jours de gel et la moyenne vaut 1.5 : le programme écrit 2 puis 1.5. Ce cas voisin n’est pas celui évalué.',
      success: 'Les deux indicateurs exacts (y compris s’il n’y a aucun jour de gel ou uniquement des températures négatives).',
      hints: [
        'Chaque fonction reçoit le tableau temps et utilise Longueur(temps) pour borner son parcours de 1 à la taille du tableau.',
        'Vérifiez que 0 °C compte bien comme jour de gel (<= 0) et que la moyenne utilise la division réelle /.'
      ]
    },
    starter: `Algorithme ReleveMeteo
Variable n, i : Entier

Fonction nb_gel(temps) : Entier
Début
  // À compléter : compter les valeurs <= 0 dans temps[1..Longueur(temps)].
  Retourner -1
FinFonction

Fonction moyenne_temp(temps) : Réel
Début
  // À compléter : calculer et renvoyer la moyenne réelle de temps.
  Retourner -999.0
FinFonction

Début
  Lire n
  Tableau temps[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire temps[i]
  FinPour
  Écrire nb_gel(temps)
  Écrire Formater(moyenne_temp(temps), 1)
Fin
`,
    examples: [
      { stdin: '4\n-2\n0\n5\n3', expected: '2\n1.5', note: 'Deux températures <= 0, moyenne 1.5.' }
    ],
    tests: [
      { label: 'Aucun gel', stdin: '3\n10\n12\n14', expected: '0\n12.0' },
      { label: 'Tout en gel', stdin: '3\n-4\n-2\n0', expected: '3\n-2.0' },
      { label: 'Un seul relevé', stdin: '1\n-5', expected: '1\n-5.0' }
    ],
    solution: `Algorithme ReleveMeteo
Variable n, i : Entier

Fonction nb_gel(temps) : Entier
Début
  c ← 0
  Pour k De 1 À Longueur(temps) Faire
    Si temps[k] <= 0 Alors
      c ← c + 1
    FinSi
  FinPour
  Retourner c
FinFonction

Fonction moyenne_temp(temps) : Réel
Début
  s ← 0
  Pour k De 1 À Longueur(temps) Faire
    s ← s + temps[k]
  FinPour
  Retourner s / Longueur(temps)
FinFonction

Début
  Lire n
  Tableau temps[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire temps[i]
  FinPour
  Écrire nb_gel(temps)
  Écrire Formater(moyenne_temp(temps), 1)
Fin
`,
    takeaway: 'Décomposer un problème en petites fonctions spécialisées qui exploitent Longueur(T) rend le programme principal lisible en quelques lignes.'
  }),

  entry({
    id: 'algo-c10-e3',
    title: 'Synthèse — gestion d’une file d’attente',
    language: 'algo',
    contract: {
      level: 'autonome',
      notions: ['concept.synthese-modulaire', 'kw.fonction', 'kw.longueur'],
      format: 'Éditeur pseudo-code',
      context: 'Vous assemblez tableau, boucle, accumulateur et composition de fonctions pour analyser une file d’attente (premier arrivé, premier servi).',
      given: 'Un entier n ≥ 1, puis n durées de traitement entières (en minutes) dans l’ordre d’arrivée, lues dans Tableau durees[1..n] : Entiers.',
      expected: 'Utilisez les fonctions attente_totale(durees) et temps_moyen(durees) (qui renvoie un Réel, formaté à deux décimales lors de l’affichage) pour calculer l’attente totale (somme des durées des personnes précédentes, cumulée pour tout le monde) et le temps moyen d’attente avec deux décimales. Affichez l’attente totale (entier) sur une ligne, puis la moyenne sur la suivante. La lecture des durées peut se faire dans le programme principal ; les boucles de calcul doivent se trouver dans les fonctions.',
      example: 'Pour 3 durées [5, 10, 2], les attentes individuelles sont 0, 5 et 15 : total 20 et moyenne 6.67. Ce cas voisin n’est pas celui évalué.',
      success: 'Les deux lignes exactes (attente totale entière puis moyenne à 2 décimales), y compris pour une seule personne ou des durées égales.',
      hints: [
        'Distinguez bien deux quantités pendant le parcours : le temps déjà écoulé avant l’arrivée de la personne courante, et le cumul de toutes les attentes.',
        'Vérifiez sur une file d’une seule personne : elle n’attend personne avant elle (0 minute) ; l’ordre des deux mises à jour dans la boucle est donc décisif.',
        'Pour éviter de dupliquer la boucle, faites appeler la première fonction par la seconde.'
      ]
    },
    starter: `Algorithme FileAttente
Variable n, i : Entier

Fonction attente_totale(durees) : Entier
Début
  // À compléter : chaque personne attend la somme des durées qui la précèdent.
  Retourner -1
FinFonction

Fonction temps_moyen(durees) : Réel
Début
  // À compléter : réutiliser attente_totale, puis diviser par l'effectif.
  Retourner -1.0
FinFonction

Début
  Lire n
  Tableau durees[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire durees[i]
  FinPour
  Écrire attente_totale(durees)
  Écrire Formater(temps_moyen(durees), 2)
Fin
`,
    examples: [
      { stdin: '3\n5\n10\n2', expected: '20\n6.67', note: 'Attentes : 0, 5, 15 → total 20, moyenne 6.67.' }
    ],
    tests: [
      { label: 'Une seule personne', stdin: '1\n7', expected: '0\n0.00' },
      { label: 'Deux personnes', stdin: '2\n4\n6', expected: '4\n2.00' },
      { label: 'Durées égales', stdin: '4\n3\n3\n3\n3', expected: '18\n4.50' }
    ],
    solution: `Algorithme FileAttente
Variable n, i : Entier

Fonction attente_totale(durees) : Entier
Début
  total ← 0
  ecoule ← 0
  Pour k De 1 À Longueur(durees) Faire
    total ← total + ecoule
    ecoule ← ecoule + durees[k]
  FinPour
  Retourner total
FinFonction

Fonction temps_moyen(durees) : Réel
Début
  Retourner attente_totale(durees) / Longueur(durees)
FinFonction

Début
  Lire n
  Tableau durees[1..n] : Entiers
  Pour i De 1 À n Faire
    Lire durees[i]
  FinPour
  Écrire attente_totale(durees)
  Écrire Formater(temps_moyen(durees), 2)
Fin
`,
    takeaway: 'Composer temps_moyen à partir de attente_totale évite toute duplication de boucle et garantit la cohérence des deux indicateurs.'
  })
];

const positioned = exercises.map((ex, idx) => ({ ...ex, position: idx + 1 }));
module.exports = [
  ...positioned.filter(ex => ex.language !== 'analyse'),
  ...positioned.filter(ex => ex.language === 'analyse')
];
