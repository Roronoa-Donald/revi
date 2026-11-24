'use strict';

/**
 * Chapitre 10 de « Algorithmique B1 » au gabarit V2 (Vague 2).
 * Notation du cours uniquement (Décision 2) : synthèse complète des chapitres 1 à 9.
 * Préserve F118 (file d'attente à 2 fonctions dans l'AST, lecture dans le principal) et F206 (frontières 10/11 et 50/51).
 */

const exercises = require('./chapitre10-exercices');

const chapter = {
  template: 2,
  n: 10,
  title: 'Synthèse et conception d’algorithmes (complément hors programme)',
  short: 'Synthèse (complément)',
  toc: 'Complément hors support B1 (non évalué à l’examen) : méthode de conception, débogage sur cas limites, traduction de pseudo-code et projet de synthèse.',
  time: '≈ 3 h de travail',
  complement: {
    label: 'Complément hors programme — hors supports B1 Algorithmique',
    detail: 'Les supports enseignants B1 s’arrêtent aux boucles (fascicule 0006). Ce chapitre 10 est proposé comme complément : hors QCM d’évaluation, hors simulateur d’examen et sans case de maîtrise.'
  },

  before: {
    why:
      '<p><strong>Situation.</strong> À l’examen comme en projet, personne ne vous dit « utilisez une boucle <code>Pour</code> et un tableau 1D » : vous recevez un <strong>cahier des charges en français</strong> (facturation à paliers, relevé météo, file d’attente). ' +
      'Ce dernier chapitre assemble tout ce que vous avez appris aux chapitres 1 à 9 en une méthode reproductible : <strong>spécifier, choisir, décomposer, tracer et tester aux bornes</strong>.</p>',
    prereqs: [
      { ref: 'Ch.3–Ch.6', notion: 'kw.sinonsi', text: 'Combiner conditions (<code>Sinon Si</code>), boucles (<code>Pour</code>/<code>TantQue</code>) et tableaux <code>T[1..n]</code> (dont le tri par sélection).' },
      { ref: 'Ch.7 §1–§3', notion: 'kw.fonction', text: 'Découper les calculs en fonctions réutilisables avec <code>Retourner</code> et <code>Longueur(T)</code>.' },
      { ref: 'Ch.8 §1', notion: 'kw.tableau2d', text: 'Organiser des données en deux dimensions dans une matrice <code>M[1..L][1..C]</code>.' },
      { ref: 'Ch.9 §2', notion: 'concept.dichotomie', text: 'Choisir la recherche dichotomique lorsque le tableau est déjà trié.' }
    ]
  },

  objectives: [
    { text: '<strong>analyser</strong> un cahier des charges pour choisir les structures de données et de contrôle adaptées ;', covers: ['q1', 'q2', 'q3', 'algo-c10-e4', 'algo-c10-e7', 'algo-c10-e2'] },
    { text: '<strong>concevoir</strong> un jeu d’essai de cas limites et <strong>corriger</strong> un algorithme défectueux par trace écrite ;', covers: ['q4', 'q5', 'q6', 'q7', 'algo-c10-e5', 'algo-c10-e1'] },
    { text: '<strong>assembler</strong> un programme modulaire complet séparant lecture/affichage dans le principal et calculs dans des fonctions.', covers: ['q8', 'q9', 'q10', 'algo-c10-e6', 'algo-c10-e8', 'algo-c10-e3'] }
  ],

  blocks: [
    {
      title: 'Méthode de conception en quatre étapes',
      notions: ['concept.conception'],
      explanation:
        '<p>Devant un problème neuf, ne vous jetez pas sur le clavier. Suivez toujours la même séquence en <strong>quatre étapes</strong> :</p>' +
        '<ol><li><strong>Entrées et sorties :</strong> listez les types exacts lus par <code>Lire</code>, les préconditions (ex. $n \\ge 1$, tableau trié) et le format exact de <code>Écrire</code> (nombre de décimales, sauts de ligne).</li>' +
        '<li><strong>Exemple à la main :</strong> déroulez un petit jeu de données sur papier pour vérifier que vous avez bien compris l’énoncé.</li>' +
        '<li><strong>Choix des structures :</strong> variable simple, tableau <code>T[1..n]</code> ou matrice <code>M[1..L][1..C]</code> ; <code>Pour</code> (tours connus), <code>TantQue</code> (0 tour possible) ou <code>Répéter…Jusqu’à</code> (≥ 1 tour).</li>' +
        '<li><strong>Écriture et trace :</strong> écrivez le pseudo-code en respectant fidèlement chaque condition d’arrêt, puis vérifiez par trace écrite.</li></ol>' +
        '<table><tr><th>Besoin dans l’énoncé</th><th>Brique à choisir</th></tr>' +
        '<tr><td>Tranches exclusives (ex. paliers de remise)</td><td><code>Si … Sinon Si … Sinon … FinSi</code></td></tr>' +
        '<tr><td>Chercher dans un tableau déjà trié</td><td>Recherche dichotomique (Ch.9)</td></tr>' +
        '<tr><td>Calcul réutilisé ou combiné avec un autre</td><td><code>Fonction</code> avec <code>Retourner</code> (Ch.7)</td></tr>' +
        '<tr><td>Données à deux dimensions (lignes × colonnes)</td><td>Matrice <code>M[1..L][1..C]</code> (Ch.8)</td></tr></table>',
      analogy:
        'construire une maison : on relève d’abord le terrain et le cahier des charges (entrées/sorties), on dessine le plan sur papier (exemple à la main et structures), puis seulement on pose les briques (pseudo-code).',
      worked: {
        title: 'appliquer les 4 étapes à la traduction de « somme des pairs de 1 à n »',
        steps: [
          { label: '1. Entrées / Sorties', before: 'Entrée : entier n ≥ 0', after: 'Sortie : un entier S (0 si n < 2).' },
          { label: '2–3. Exemple + Structures', before: 'n = 4 → 2 + 4 = 6', after: 'Accumulateur S ← 0, compteur i ← 1, TantQue i <= n avec filtre i MOD 2 = 0.' },
          { label: '4. Trace sur n = 4', before: 'i = 1 (impair), 2 (pair → S=2), 3 (impair), 4 (pair → S=6)', after: 'Sortie à i = 5 (> 4) : Écrire S affiche 6.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire le code avant d’avoir vérifié le format de sortie exact (espaces, décimales, ordre des lignes) ou oublier de lire une donnée d’entrée.',
        correction: 'Notez toujours le contrat d’entrée/sortie en 2 lignes en haut de votre brouillon avant d’écrire la première instruction.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« Entrées/Sorties → Exemple à la main → Structures → Code et trace. »',
      practice: ['algo-c10-e4', 'algo-c10-e7', 'algo-c10-e2']
    },
    {
      title: 'Déboguer méthodiquement : cas limites et frontières',
      notions: ['concept.debogage'],
      explanation:
        '<p>Un algorithme qui fonctionne sur un exemple « moyen » peut encore contenir un défaut caché. Un <strong>jeu d’essai rigoureux</strong> vérifie systématiquement <strong>quatre familles de cas limites</strong> :</p>' +
        '<ul><li><strong>Frontières de conditions :</strong> pour « au-delà de 10 articles », testez <em>exactement</em> <code>10</code> et <code>11</code> (repère aussitôt une confusion <code>&gt;</code> vs <code>&gt;=</code>).</li>' +
        '<li><strong>Tailles minimales :</strong> <code>n = 0</code> (somme nulle, 0! = 1) ou <code>n = 1</code> (tableau d’une seule case, 1 personne dans une file), et <code>n = 2</code> (tri de deux éléments inversés).</li>' +
        '<li><strong>Signes et extrêmes :</strong> toutes valeurs négatives (piège <code>maximum ← 0</code>), toutes valeurs égales ou nulles, cible absente ou en première/dernière position.</li>' +
        '<li><strong>Ordre des mises à jour :</strong> dans une boucle, vérifier si une variable est mise à jour avant ou après son utilisation.</li></ul>' +
        '<p>Lorsque le résultat diffère de la valeur attendue, construisez une <strong>table de trace</strong> ligne par ligne sur le plus petit cas qui échoue : la ligne fautive saute aux yeux.</p>',
      analogy:
        'tester un pont avant son ouverture : on ne se contente pas d’y faire passer une voiture légère au milieu, on vérifie la charge maximale, les points d’appui aux extrémités et le vent latéral.',
      worked: {
        title: 'déboguer un tarif « 5 % au-delà de 10 articles, 10 % au-delà de 50 » (prix unitaire = 20)',
        steps: [
          { label: 'Test frontière 10 et 11', before: 'prix = 20 : q = 10 doit payer 200 ; q = 11 doit payer 209 (220 − 11)', after: 'Si le code a écrit quantite >= 10, q = 10 paie 190 → défaut de borne trouvé !' },
          { label: 'Test frontière 50 et 51', before: 'prix = 20 : q = 50 doit payer 950 (5 %) ; q = 51 doit payer 918 (10 %)', after: 'Confirme que quantite > 50 est testé AVANT quantite > 10.' }
        ]
      },
      pitfall: {
        symptom: 'Tester un seul exemple « facile » et modifier des signes au hasard (<code>&gt;</code> en <code>&gt;=</code>) jusqu’à ce que cet exemple passe.',
        correction: 'Testez les deux côtés de chaque frontière (10 et 11, 50 et 51) et déroulez une trace écrite sur le plus petit contre-exemple.',
        source: 'constat d’audit pédagogique F206 (frontières strictes de facturation)'
      },
      mnemonic: '« Toujours tester les deux côtés d’une frontière (10/11, 50/51), les petites tailles (0, 1, 2) et les négatifs. »',
      practice: ['algo-c10-e5', 'algo-c10-e1']
    },
    {
      title: 'Architecture modulaire : séparer entrées/sorties et fonctions de calcul',
      notions: ['concept.synthese-modulaire'],
      explanation:
        '<p>Sur un problème complet (relevé météo, gestion de file d’attente), une bonne <strong>architecture modulaire</strong> suit deux règles simples :</p>' +
        '<ol><li><strong>Le programme principal</strong> gère les entrées/sorties (<code>Lire</code>, remplissage de <code>T[1..n]</code>, <code>Écrire</code>, <code>Formater</code>) et orchestre les appels ;</li>' +
        '<li><strong>Chaque fonction</strong> porte une seule responsabilité de calcul, reçoit ses données en paramètre, utilise <code>Longueur(T)</code> et renvoie son résultat avec <code>Retourner</code> (une fonction peut en appeler une autre pour éviter toute duplication de boucle).</li></ol>' +
        '<div class="pseudo">Algorithme DemoModulaire<br>// Précondition : n ≥ 1 (division par Longueur(T))<br>Variable n, i : Entier<br><br>Fonction somme_tab(T) : Entier<br>Début<br>&nbsp;&nbsp;s ← 0<br>&nbsp;&nbsp;Pour k De 1 À Longueur(T) Faire<br>&nbsp;&nbsp;&nbsp;&nbsp;s ← s + T[k]<br>&nbsp;&nbsp;FinPour<br>&nbsp;&nbsp;Retourner s<br>FinFonction<br><br>Fonction moyenne_tab(T) : Réel<br>Début<br>&nbsp;&nbsp;Retourner somme_tab(T) / Longueur(T)<br>FinFonction<br><br>Début<br>&nbsp;&nbsp;Lire n<br>&nbsp;&nbsp;Tableau T[1..n] : Entiers<br>&nbsp;&nbsp;Pour i De 1 À n Faire Lire T[i] FinPour<br>&nbsp;&nbsp;Écrire somme_tab(T)<br>&nbsp;&nbsp;Écrire Formater(moyenne_tab(T), 2)<br>Fin</div>',
      analogy:
        'un atelier d’horlogerie : l’accueil reçoit la montre et la rend au client (entrées/sorties du principal), chaque établi fabrique un rouage indépendant selon des mesures précises (fonctions pures) sans perturber les autres établis.',
      worked: {
        title: 'vérifier la file d’attente [5, 10, 2] avant de coder',
        steps: [
          { label: 'Personne 1 (durée 5)', before: 'cumul avant passage = 0', after: 'Attend 0 → total = 0 ; puis cumul passe à 0 + 5 = 5.' },
          { label: 'Personne 2 (durée 10)', before: 'cumul avant passage = 5', after: 'Attend 5 → total = 5 ; puis cumul passe à 5 + 10 = 15.' },
          { label: 'Personne 3 (durée 2)', before: 'cumul avant passage = 15', after: 'Attend 15 → total = 20 ; moyenne = 20 / 3 ≈ 6.67 (à 2 décimales).' }
        ]
      },
      pitfall: {
        symptom: 'Tout écrire dans le programme principal en dupliquant la même boucle deux fois, ou mettre <code>Lire</code> / <code>Écrire</code> à l’intérieur d’une fonction de calcul.',
        correction: 'Gardez les lectures/affichages dans le principal, mettez chaque calcul dans sa fonction et faites appeler la première fonction par la seconde (ex. <code>temps_moyen</code> appelle <code>attente_totale</code>).',
        source: 'constat d’audit pédagogique F118 (séparation principal / fonctions de calcul)'
      },
      mnemonic: '« Principal = Lire & Écrire ; Fonctions = calculer & Retourner ; une fonction en réutilise une autre sans dupliquer la boucle. »',
      practice: ['algo-c10-e6', 'algo-c10-e8', 'algo-c10-e3']
    }
  ],

  memo: {
    items: [
      { term: '4 étapes', line: 'Entrées/Sorties → Exemple à la main → Choix des structures → Pseudo-code et trace.', example: 'Ne jamais coder avant de spécifier' },
      { term: 'Frontières', line: 'Tester les deux côtés de chaque seuil (ex. 10 et 11, 50 et 51).', example: '> vs >= détecté aussitôt' },
      { term: 'Cas limites', line: 'n = 0, n = 1, n = 2, valeurs toutes négatives, cible absente ou aux bords.', example: 'maximum ← T[1], jamais 0' },
      { term: 'Entrées/sorties', line: 'Principal = Lire/Écrire/Formater ; Fonctions = calculs purs + Retourner.', example: 'Longueur(T) dans les fonctions' },
      { term: 'Composition', line: 'Une fonction appelle une autre fonction au lieu de dupliquer une boucle.', example: 'temps_moyen → attente_totale' }
    ],
    pitfalls: [
      'Confondre > et >= aux frontières d’un palier (ex. appliquer une remise « au-delà de 10 » dès 10 articles).',
      'Dans une file d’attente, ajouter durees[k] à ecoule AVANT d’ajouter ecoule à total (la 1re personne attendrait sa propre durée !).',
      'Dupliquer la boucle de calcul dans deux fonctions au lieu de composer.'
    ]
  },

  questions: [
    {
      stem: 'Quelle est la première étape recommandée avant d’écrire la moindre ligne de pseudo-code face à un cahier des charges ?',
      opts: [
        'Préciser entrées, préconditions et format exact des sorties',
        'Écrire immédiatement une boucle Pour puis l’adapter par essais',
        'Déclarer dix variables globales pour supprimer les paramètres',
        'Trier toutes les données d’entrée même sans besoin dans l’énoncé'
      ],
      answer: 0,
      exp: 'Clarifier entrées, préconditions et format exact des sorties évite de coder le mauvais problème ou le mauvais format.',
      refutations: {
        '1': 'Choisir une boucle avant d’analyser le problème conduit souvent à des erreurs de structure.',
        '2': 'Les variables globales créent des effets de bord ; on préfère les paramètres.',
        '3': 'Trier sans besoin modifie l’ordre d’origine (ce qui fausserait par exemple une file d’attente !).'
      },
      notions: ['concept.conception']
    },
    {
      stem: 'Pour vérifier si un identifiant figure dans un tableau de 100 000 entiers déjà triés, quelle méthode choisir ?',
      opts: [
        'Un tri par sélection suivi d’un affichage',
        'Une recherche dichotomique dans le tableau trié',
        'Deux boucles Pour imbriquées',
        'Une recherche séquentielle systématique'
      ],
      answer: 1,
      exp: 'Le tableau étant déjà trié, la dichotomie trouve ou exclut la cible en au plus 17 comparaisons (contre 100 000 en séquentiel).',
      refutations: {
        '0': 'Le tableau est déjà trié : le retrier serait inutile et lent.',
        '2': 'Deux boucles imbriquées feraient jusqu’à 10 milliards d’opérations pour une simple recherche.',
        '3': 'La recherche séquentielle fonctionne mais gaspille l’information que le tableau est trié.'
      },
      notions: ['concept.conception']
    },
    {
      stem: 'Dans « TantQue i <= n : Si i MOD 2 = 0 Alors S ← S + i FinSi ; i ← i + 1 » (avec i ← 1 et n ≥ 1), que se passe-t-il si i ← i + 1 est mis DANS le Si ?',
      opts: [
        'L’algorithme calcule deux fois plus vite la somme des pairs',
        'L’algorithme calcule finalement la somme des entiers impairs',
        'Boucle infinie : dès le premier tour à i = 1, i ne change plus',
        'L’algorithme s’arrête proprement mais renvoie toujours zéro'
      ],
      answer: 2,
      exp: 'Au départ i = 1 : 1 MOD 2 = 0 est faux, donc i ← i + 1 ne s’exécute jamais et i reste bloqué à 1.',
      refutations: {
        '0': 'Le programme ne se termine même pas dès que n >= 1.',
        '1': 'Aucune addition n’a lieu pour i = 1, et la boucle reste coincée à i = 1.',
        '3': 'Comme i = 1 <= n reste vrai indéfiniment, la boucle ne s’arrête jamais.'
      },
      notions: ['concept.conception', 'concept.debogage']
    },
    {
      stem: 'Un tarif accorde 5 % « au-delà de 10 articles » et 10 % « au-delà de 50 articles ». Quelles quantités tester en priorité pour valider les bornes ?',
      opts: [
        'Seulement 25 et 100',
        'Seulement 1 et 2',
        'Uniquement des multiples de 100',
        '10, 11, 50 et 51'
      ],
      answer: 3,
      exp: 'Tester juste sur chaque seuil (10 et 50) et juste au-dessus (11 et 51) détecte immédiatement toute erreur entre > et >=.',
      refutations: {
        '0': '25 et 100 sont loin des frontières : une faute quantite >= 10 passerait inaperçue.',
        '1': '1 et 2 ne testent que la première tranche (0 % de remise).',
        '2': 'Des multiples de 100 ne testent que la dernière tranche (10 %).'
      },
      notions: ['concept.debogage']
    },
    {
      stem: 'Dans la facturation à paliers (> 50 → 10 %, > 10 → 5 %), que se passe-t-il si on teste Si quantite > 10 AVANT Sinon Si quantite > 50 ?',
      opts: [
        'Au-delà de 50 articles, la première branche reste active (5 %)',
        'Les commandes de exactement 10 articles reçoivent 10 % par erreur',
        'Les deux branches s’exécutent l’une après l’autre (15 % de remise)',
        'Le programme déclenche immédiatement une erreur de syntaxe'
      ],
      answer: 0,
      exp: 'Comme 60 > 10 est déjà vrai, la première branche est prise et la branche > 50 n’est jamais atteinte.',
      refutations: {
        '1': 'Pour quantite = 10, 10 > 10 est faux : la commande tombe dans le Sinon (0 %).',
        '2': 'Dans une cascade Si…Sinon Si, au maximum une seule branche s’exécute.',
        '3': 'La syntaxe est valide : c’est une erreur de logique due à l’ordre des conditions.'
      },
      notions: ['concept.debogage']
    },
    {
      stem: 'Quel cas limite révèle aussitôt un algorithme de maximum qui a initialisé maximum ← 0 ?',
      opts: [
        'Un tableau contenant des valeurs positives ou nulles [0, 5, 10]',
        'Un tableau contenant uniquement des valeurs négatives : [-9, -3, -5]',
        'Un tableau déjà trié en ordre strictement croissant [1, 2, 3]',
        'Un tableau contenant des doublons strictement positifs [4, 4, 4]'
      ],
      answer: 1,
      exp: 'Si toutes les valeurs sont négatives, aucune n’est > 0, donc l’algorithme renvoie 0 à tort au lieu de -3.',
      refutations: {
        '0': 'Sur [0, 5, 10], 10 > 0 remplace bien 0 et masque le défaut.',
        '2': 'Sur [1, 2, 3], 3 > 0 masque également le défaut.',
        '3': 'Sur [4, 4, 4], 4 > 0 masque le défaut.'
      },
      notions: ['concept.debogage']
    },
    {
      stem: 'Quand un algorithme renvoie un mauvais résultat sur un grand jeu de données, quelle démarche de débogage est la plus efficace ?',
      opts: [
        'Changer plusieurs opérateurs au hasard puis relancer le grand jeu',
        'Tout effacer et réécrire intégralement sans relire l’ancien code',
        'Isoler un petit cas précis qui échoue et faire sa trace pas à pas',
        'Ajouter plusieurs variables globales pour observer le total'
      ],
      answer: 2,
      exp: 'Isoler un petit contre-exemple (2 ou 3 éléments) et dérouler la table de trace localise exactement la première variable fausse.',
      refutations: {
        '0': 'Modifier au hasard peut masquer un bogue sur un cas tout en cassant les autres.',
        '1': 'Sans comprendre la cause du défaut, on risque de reproduire la même erreur.',
        '3': 'Les variables globales compliquent la compréhension au lieu de clarifier la trace.'
      },
      notions: ['concept.debogage']
    },
    {
      stem: 'Dans une architecture modulaire propre, où place-t-on les instructions Lire et Écrire ?',
      opts: [
        'À l’intérieur de chaque fonction de calcul, même purement utilitaire',
        'Uniquement dans la fonction qui calcule et formate la moyenne',
        'Nulle part : un algorithme bien conçu ne lit jamais au clavier',
        'Dans le programme principal, en gardant les fonctions pures'
      ],
      answer: 3,
      exp: 'Garder Lire/Écrire dans le principal permet de réutiliser et tester chaque fonction de calcul indépendamment.',
      refutations: {
        '0': 'Mélanger Lire/Écrire dans une fonction de calcul empêche de la réutiliser dans une autre fonction.',
        '1': 'Une fonction de moyenne doit renvoyer un Réel par Retourner, pas lire ni écrire.',
        '2': 'Les programmes interactifs lisent bien leurs entrées dans le principal.'
      },
      notions: ['concept.synthese-modulaire']
    },
    {
      stem: 'Dans la file d’attente, pourquoi faire appeler attente_totale(durees) par temps_moyen(durees) ?',
      opts: [
        'Pour éviter de dupliquer la boucle de calcul',
        'Parce qu’une fonction ne peut jamais contenir de boucle Pour',
        'Parce que Longueur(durees) ne marche que dans une seule fonction',
        'Pour forcer le résultat de la moyenne à devenir un nombre entier'
      ],
      answer: 0,
      exp: 'Réutiliser attente_totale évite de recopier la logique de cumul et assure que les deux fonctions restent toujours cohérentes.',
      refutations: {
        '1': 'attente_totale contient justement une boucle Pour ; c’est la duplication qui est évitée.',
        '2': 'Longueur(durees) s’utilise librement dans toute fonction recevant durees.',
        '3': 'La division / renvoie un Réel, puis Formater(..., 2) dans le principal assure l’affichage à deux décimales.'
      },
      notions: ['concept.synthese-modulaire']
    },
    {
      stem: 'Dans le calcul d’une file d’attente, que se passe-t-il si on ajoute la durée de la personne courante au cumul AVANT d’ajouter ce cumul à l’attente totale ?',
      opts: [
        'Le résultat reste identique car l’addition de deux entiers est commutative',
        'Chaque personne compte sa propre durée dans son attente',
        'L’attente totale calculée devient systématiquement égale à zéro',
        'La boucle provoque immédiatement une erreur d’indice hors bornes'
      ],
      answer: 1,
      exp: 'Si on ajoute durees[k] avant d’accumuler dans total, la 1re personne attend durees[1] au lieu de 0, surestimant le total de la somme des durées.',
      refutations: {
        '0': 'L’ordre entre deux affectations séquentielles qui se lisent l’une l’autre n’est pas commutatif.',
        '2': 'Au contraire, le total est surestimé (strictement plus grand que l’attente réelle).',
        '3': 'Les indices 1..Longueur(durees) restent tous valides ; c’est une erreur de logique.'
      },
      notions: ['concept.synthese-modulaire', 'concept.debogage']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez la méthode en 4 étapes et entraînez-vous à tracer des cas limites (bornes, n = 0, n = 1).' },
    { cls: 'mid', text: '50–69 % — Vérifiez systématiquement les frontières (> vs >=) et l’ordre des affectations dans une boucle.' },
    { cls: 'good', text: '70–94 % — Solide : veillez à bien séparer lecture/affichage dans le principal et calculs dans les fonctions.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise complète du programme B1 d’Algorithmique — passez au simulateur d’examen !' }
  ],

  flashcards: [
    { q: 'Quelles sont les 4 étapes pour concevoir un algorithme à partir d’un cahier des charges ?', a: '1) Entrées, préconditions et format de sorties ; 2) Exemple à la main ; 3) Choix des structures ; 4) Écriture du pseudo-code et trace.' },
    { q: 'Quels cas limites tester systématiquement avant de valider un algorithme ?', a: 'Les deux côtés de chaque frontière (ex. 10/11, 50/51), les petites tailles (0, 1, 2), les négatifs et l’absence de cible.' },
    { q: 'Comment organiser un programme modulaire complet ?', a: 'Le principal gère Lire/Écrire/Formater ; chaque fonction porte un calcul pur avec Retourner et réutilise les autres fonctions sans dupliquer les boucles.' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
