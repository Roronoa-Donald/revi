'use strict';

/**
 * Exercices du chapitre 2 de « Veille Technologique B3 » (Vague 2).
 * 100 % format `analyse`, alignés sur VEILLE TECHNOLOGIQUE.pdf (p. 14–19 et p. 26).
 * Identifiants : vt3-c2-e4 à vt3-c2-e9 (vt3-c2-e1..e3 archivés sans report dans aliases.js).
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');
const entry = (spec) => contractEntry(spec, 2);

const exercises = [
  /* ---------- 1. Guidé : cycle en 5 étapes et cadrage des objectifs ---------- */
  entry({
    id: 'vt3-c2-e4',
    position: 1,
    title: 'Ordonner le cycle méthodologique et cadrer les objectifs de veille',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.cycle-objectifs'],
      format: 'Grille de mise en ordre et choix fermés',
      context: 'Vous lancez une démarche de veille dans une entreprise industrielle et appliquez l’enchaînement méthodologique des pages 14 et 15.',
      given: 'Cas 1 : cinq étapes du cycle de veille (p. 14) présentées dans le désordre.\nCas 2 : support recommandé pour formaliser les besoins au démarrage (p. 15).\nCas 3 : nature de l’alignement attendu pour les objectifs de veille (p. 15).',
      expected: 'Cas 1 : rangez les cinq étapes dans l’ordre exact du cycle. Cas 2 et Cas 3 : choisissez la règle conforme au support.',
      example: 'Exemple voisin (non évalué) : avant de comparer des offres de fournisseurs, on rédige la liste des critères attendus.',
      success: 'Ordre exact des cinq étapes au cas 1 et deux choix conformes aux cas 2 et 3.',
      hints: [
        'Partez d’une logique causale (p. 14) : peut-on choisir des sources avant de savoir ce que l’on cherche, ou restituer avant d’avoir synthétisé ?',
        'Relisez la première phrase de la page 15 : sur quel support recense-t-on ses besoins au début ou lors d’une réorganisation ?',
        'Les informations clés collectées alimentent plusieurs stratégies (marketing, commerciale, innovation) : sur quoi aligner les objectifs de veille (p. 15) ?'
      ]
    },
    starter: grid('vt3-c2-e4', 'Cycle méthodologique et objectifs', [
      {
        label: 'Ordonner les cinq étapes du cycle de veille (p. 14)',
        data: ['Placez les cinq étapes dans leur ordre chronologique exact.'],
        widget: 'order ' + JSON.stringify({
          items: [
            'Acquérir l’information via les outils de veille',
            'Restituer l’information',
            'But (objectifs) de la veille technologique',
            'Synthétiser et analyser l’information',
            'Sélection de la source d’information'
          ]
        })
      },
      {
        label: 'Formalisation initiale des besoins (p. 15)',
        data: ['Pour mettre en place ou réorganiser une veille, quelle première action recommande la page 15 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Attendre d’avoir collecté un mois d’articles avant de décider quoi chercher',
            'Déterminer ses objectifs en recensant ses besoins dans un document',
            'Choisir d’abord un logiciel collaboratif puis adapter l’activité au logiciel'
          ]
        })
      },
      {
        label: 'Alignement des objectifs de veille (p. 15)',
        data: ['À quoi les objectifs de veille doivent-ils être alignés pour alimenter efficacement le marketing, le commercial et l’innovation ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Aux objectifs stratégiques prioritaires de l’organisation',
            'Aux sujets les plus commentés sur les médias généralistes du jour',
            'Aux seuls outils déjà installés gratuitement sur le poste de travail'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Cycle complet de cinq étapes ordonnées + deux principes de cadrage.', expected: 'ordre exact + choix conformes' }],
    tests: [
      { label: 'Ordre des cinq étapes du cycle', stdin: 'cas:1', expected: '3 5 1 4 2' },
      { label: 'Recensement documenté des besoins', stdin: 'cas:2', expected: '2' },
      { label: 'Alignement stratégique prioritaire', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['3 5 1 4 2', '2', '1']),
    takeaway: 'Toute démarche de veille suit le cycle en cinq étapes en commençant par documenter ses objectifs et les aligner sur les priorités stratégiques.'
  }),

  /* ---------- 2. Guidé : sélection des sources et périmètre actionnable ---------- */
  entry({
    id: 'vt3-c2-e5',
    position: 2,
    title: 'Qualifier les sources d’information et baliser un périmètre actionnable',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.selection-sources'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Une équipe d’ingénierie robotique prépare son plan de sources (p. 16) afin d’éviter la dispersion documentaire.',
      given: 'Cas 1 : quatre exemples concrets à relier à leur famille de sources (p. 16).\nCas 2 : sens du qualificatif « actionnable » pour une information de veille (p. 16).\nCas 3 : bonne pratique de balisage face à la masse d’informations.',
      expected: 'Cas 1 : associez chaque exemple à sa famille de sources. Cas 2 et Cas 3 : choisissez la réponse fidèle à la page 16.',
      example: 'Exemple voisin (non évalué) : un article évalué par des pairs dans une revue universitaire relève des publications scientifiques.',
      success: 'Quatre associations justes au cas 1 et deux choix exacts aux cas 2 et 3.',
      hints: [
        'Relisez les cinq familles de sources énumérées en page 16 et repérez l’exemple européen cité entre parenthèses.',
        'Relisez la dernière phrase de la page 16 : quel lien fait le support entre pertinence et exploitation par l’organisation ?',
        'Face au volume d’informations décrit en bas de la page 16, comment éviter de se disperser hors des objectifs ?'
      ]
    },
    starter: grid('vt3-c2-e5', 'Sources pertinentes et périmètre', [
      {
        label: 'Associer chaque exemple à sa famille de sources (p. 16)',
        data: ['Reliez chaque source concrète de gauche à la catégorie de la page 16 à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Consulter un dépôt d’invention sur Espacenet (Office européen des brevets)',
            'Assister aux démonstrations d’un congrès annuel de la mécatronique',
            'Lire l’analyse terrain publiée par un architecte système indépendant',
            'Suivre un mensuel professionnel dédié à l’automatisation industrielle'
          ],
          right: [
            'Revues spécialisées',
            'Bases de brevets',
            'Conférences et salons professionnels',
            'Articles et blogs d’experts'
          ]
        })
      },
      {
        label: 'Information « actionnable » (p. 16)',
        data: ['Dans la démarche de sélection des sources (p. 16), que désigne une information « actionnable » ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Une information directement pertinente et exploitable pour orienter les décisions de l’organisation',
            'Une dépêche grand public courte qui ne demande aucune vérification',
            'Un lien enregistré automatiquement sans lien avec les objectifs définis'
          ]
        })
      },
      {
        label: 'Réaction face à la masse d’informations (p. 16)',
        data: ['Votre équipe reçoit trois fois trop de contenus non ciblés. Quelle action est directement conforme à la page 16 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Ajouter encore plus de sites généralistes pour ne rien manquer',
            'Arrêter définitivement la veille sur les brevets et les publications',
            'Baliser clairement le périmètre de recherche à partir des domaines, secteurs et technologies prioritaires'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Article académique relu par des pairs → Publications scientifiques.', expected: 'association exacte' }],
    tests: [
      { label: 'Quatre familles de sources (p. 16)', stdin: 'cas:1', expected: '1=2 2=3 3=4 4=1' },
      { label: 'Sens du terme actionnable', stdin: 'cas:2', expected: '1' },
      { label: 'Balisage du périmètre', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1=2 2=3 3=4 4=1', '1', '3']),
    takeaway: 'La sélection des sources croise cinq familles fiables (dont Espacenet) dans un périmètre balisé pour ne retenir que des informations actionnables.'
  }),

  /* ---------- 3. Semi-guidé : tri, stockage et 5 questions d'analyse ---------- */
  entry({
    id: 'vt3-c2-e6',
    position: 3,
    title: 'Relier une collecte organisée aux questions d’analyse stratégique',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.analyse-synthese'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Après l’acquisition via les outils du web (p. 17), vous transformez des constats bruts en analyse stratégique (p. 18 et p. 26).',
      given: 'Cas 1 : quatre constats issus d’une veille à relier à la question stratégique correspondante (p. 18, 26).\nCas 2 : condition indispensable pour qu’une collecte fiable et nombreuse devienne exploitable.\nCas 3 : rôle exact des configurations d’outils web à l’étape 3 (p. 17).',
      expected: 'Cas 1 : associez chaque constat à la question stratégique qu’il éclaire. Cas 2 et Cas 3 : sélectionnez la règle conforme aux pages 17, 18 et 26.',
      example: 'Exemple voisin (non évalué) : l’arrivée d’un nouveau concurrent à bas coût sur le cœur de métier éclaire la question des menaces sur le marché.',
      success: 'Quatre associations justes au cas 1 et deux choix exacts aux cas 2 et 3.',
      hints: [
        'Relisez les cinq puces identiques des pages 18 et 26 : dynamique d’un secteur, menaces, opportunités, R&D, investissements.',
        'Récolter beaucoup d’informations fiables et à jour ne suffit pas : quelles trois actions précèdent l’analyse ?',
        'En page 17, sur quoi la veille technologique s’appuie-t-elle en majeure partie pour gagner en efficacité ?'
      ]
    },
    starter: grid('vt3-c2-e6', 'Organisation et analyse stratégique', [
      {
        label: 'Associer chaque constat à sa question d’analyse stratégique (p. 18, 26)',
        data: ['Reliez chaque situation observée à gauche à la question stratégique correspondante à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Un besoin client émergent n’est couvert par aucune offre actuelle du secteur',
            'Trois brevets récents rendent possible un prototype interne à court terme',
            'Les commandes du marché des capteurs industriels progressent fortement depuis deux ans',
            'Deux acteurs historiques réduisent brutalement leurs délais grâce à une nouvelle machine'
          ],
          right: [
            'Quelles sont les menaces existant sur un marché ?',
            'Quelle est la dynamique de tel ou tel secteur ?',
            'Quelles sont les opportunités ?',
            'Le moment est-il opportun pour lancer de nouvelles activités de R&D ?'
          ]
        })
      },
      {
        label: 'Rendre une collecte exploitable (p. 18, 26)',
        data: ['Une équipe collecte chaque semaine des dizaines d’articles fiables et récents. Que doit-elle faire avant de pouvoir les exploiter stratégiquement ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Les conserver tels quels dans une messagerie personnelle sans classement',
            'Les trier, les stocker et les organiser, puis les analyser et les synthétiser',
            'Doubler immédiatement le nombre de sites suivis sans traiter les articles déjà reçus'
          ]
        })
      },
      {
        label: 'Étape d’acquisition via le web (p. 17)',
        data: ['Comment la page 17 décrit-elle le rôle des outils dans la troisième étape ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'La veille s’appuie en majeure partie sur les outils du web, dont de bonnes pratiques et configurations améliorent l’efficacité',
            'Les outils du web sont secondaires face aux courriers postaux',
            'Les outils automatisent l’analyse stratégique sans intervention humaine'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Entrée d’un rival agressif sur le marché → Menaces sur le marché.', expected: 'association exacte' }],
    tests: [
      { label: 'Quatre questions stratégiques (p. 18, 26)', stdin: 'cas:1', expected: '1=3 2=4 3=2 4=1' },
      { label: 'Trier, stocker, organiser et synthétiser', stdin: 'cas:2', expected: '2' },
      { label: 'Rôle des outils du web (p. 17)', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=3 2=4 3=2 4=1', '2', '1']),
    takeaway: 'Des informations fiables ne prennent sens stratégique qu’après avoir été triées, stockées, organisées, analysées et synthétisées.'
  }),

  /* ---------- 4. Semi-guidé : restitution et knowledge management ---------- */
  entry({
    id: 'vt3-c2-e7',
    position: 4,
    title: 'Adapter la restitution interne et les outils collaboratifs au public',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.restitution-km'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Vos analyses sont prêtes : vous devez maintenant choisir les modalités de diffusion, la fréquence et les outils de partage (p. 19).',
      given: 'Cas 1 : quatre besoins internes de diffusion à relier à la modalité de transmission citée en page 19.\nCas 2 : fonctions couvertes par un outil collaboratif ou de gestion des connaissances (p. 19).\nCas 3 : deux paramètres à adapter aux besoins spécifiques de l’organisation.',
      expected: 'Cas 1 : associez chaque besoin interne à sa modalité de restitution. Cas 2 et Cas 3 : choisissez l’option exacte.',
      example: 'Exemple voisin (non évalué) : choisir une diffusion trimestrielle plutôt que quotidienne illustre l’ajustement de la fréquence aux besoins de l’organisation (p. 19).',
      success: 'Quatre associations exactes au cas 1 et deux choix exacts aux cas 2 et 3.',
      hints: [
        'Relisez les quatre modalités de transmission de la page 19 en distinguant public visé (service, décideurs, toute l’entreprise) et format.',
        'Relisez la fin de la page 19 : quelles trois grandes fonctions du cycle un logiciel collaboratif dédié permet-il de gérer ensemble ?',
        'Au premier paragraphe de la page 19, deux paramètres sont à adapter aux besoins spécifiques de l’entreprise.'
      ]
    },
    starter: grid('vt3-c2-e7', 'Restitution et partage collaboratif', [
      {
        label: 'Associer chaque besoin interne à sa modalité de restitution (p. 19)',
        data: ['Reliez chaque situation de gauche à la modalité la plus adaptée de la page 19 à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Informer tous les collaborateurs des grandes tendances trimestrielles par un document écrit',
            'Mettre à disposition chaque semaine une sélection d’articles commentés',
            'Débattre d’une évolution technique précise avec le service production concerné',
            'Soumettre un dossier d’arbitrage d’investissement au comité de direction'
          ],
          right: [
            'Présentations en présence des décideurs',
            'Revue de presse partagée',
            'Synthèse rédigée communiquée à l’ensemble de l’entreprise',
            'Réunions informatives avec les services concernés'
          ]
        })
      },
      {
        label: 'Apport des outils de gestion des connaissances (p. 19)',
        data: ['Quelles opérations une plateforme collaborative ou un outil de knowledge management aide-t-il à gérer d’après la page 19 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'La collecte, le stockage et la transmission des informations de veille',
            'Uniquement la facturation des abonnements presse',
            'Uniquement le recrutement de nouveaux veilleurs'
          ]
        })
      },
      {
        label: 'Paramètres de diffusion à ajuster (p. 19)',
        data: ['Quels deux éléments faut-il adapter aux besoins spécifiques de l’organisation lors de la restitution ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'La police de caractères et le nombre de pages maximal',
            'Les meilleures modalités de diffusion et la fréquence la plus adaptée',
            'Le prix des licences et la taille des écrans de salle'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Ajuster le rythme de diffusion à la taille de l’équipe → choix de la fréquence adaptée (p. 19).', expected: 'principe conforme' }],
    tests: [
      { label: 'Quatre modalités de restitution (p. 19)', stdin: 'cas:1', expected: '1=3 2=2 3=4 4=1' },
      { label: 'Collecte, stockage et transmission', stdin: 'cas:2', expected: '1' },
      { label: 'Modalités et fréquence adaptées', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=2 3=4 4=1', '1', '2']),
    takeaway: 'Restituer suppose d’ajuster modalités et fréquence à chaque public, puis de capitaliser via une plateforme collaborative ou un outil de knowledge management.'
  }),

  /* ---------- 5. Autonome : diagnostiquer une méthodologie défaillante ---------- */
  entry({
    id: 'vt3-c2-e8',
    position: 5,
    title: 'Diagnostiquer les ruptures dans un dispositif de veille inefficace',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.cycle-objectifs', 'concept.analyse-synthese', 'concept.restitution-km'],
      format: 'Grille de diagnostic méthodologique (3 cas)',
      context: 'Une PME de logistique frigorifique vous demande pourquoi sa veille actuelle ne produit aucune décision utile malgré un budget d’abonnements conséquent.',
      given: 'Cas 1 : aucun document ne précise pourquoi la veille existe ni quels sujets prioritaires suivre.\nCas 2 : deux cents articles fiables s’empilent chaque mois dans un dossier commun sans classement ni synthèse.\nCas 3 : les analyses ponctuelles restent stockées sur l’ordinateur portable d’un seul analyste.',
      expected: 'Pour chaque dysfonctionnement, identifiez l’étape du cycle rompue et l’action corrective exacte issue des pages 14 à 19.',
      example: 'Exemple voisin (non évalué) : suivre des sites hors sujet sans filtre relève d’une défaillance à l’étape 2 (balisage du périmètre, p. 16).',
      success: 'Trois diagnostics exacts conformes au cycle en cinq étapes.',
      hints: [
        'Comparez chaque symptôme observé aux cinq étapes du cycle méthodologique présenté en page 14 pour identifier celle qui fait défaut.',
        'Au cas 2, relisez le premier paragraphe de la page 18 : la fiabilité et le volume suffisent-ils à rendre une collecte exploitable ?',
        'Au cas 3, reportez-vous à la page 19 : comment éviter qu’une connaissance reste enfermée sur un poste individuel ?'
      ]
    },
    starter: grid('vt3-c2-e8', 'Diagnostic d’un cycle défaillant', [
      {
        label: 'Cas 1 — Absence de cap écrit au démarrage',
        data: ['L’équipe collecte dans toutes les directions sans document de besoins. Quelle étape est rompue et comment y remédier (p. 15) ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Étape 5 (Restitution) : augmenter la fréquence des réunions hebdomadaires de service',
            'Étape 1 (Objectifs) : recenser les besoins dans un document aligné sur la stratégie',
            'Étape 3 (Acquisition) : acheter davantage d’abonnements à des revues généralistes'
          ]
        })
      },
      {
        label: 'Cas 2 — Accumulation d’articles fiables inexploités',
        data: ['Les articles sont fiables et à jour mais personne ne peut en tirer d’orientation. Que manque-t-il selon la page 18 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'L’étape 4 : trier, stocker, organiser les données puis les analyser et synthétiser',
            'Un volume encore plus important d’articles récents pour couvrir tout le secteur',
            'Une suppression automatique de tout article vieux de plus de quarante-huit heures'
          ]
        })
      },
      {
        label: 'Cas 3 — Analyses confinées sur un seul poste',
        data: ['Les rares synthèses produites ne circulent jamais dans l’entreprise. Quelle correction recommande la page 19 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Conserver les synthèses sur un support chiffré individuel pour limiter les risques',
            'Envoyer mensuellement des liens bruts sans fréquence ni modalité précise définie',
            'Mettre en place l’étape 5 : modalités et fréquence adaptées, avec un outil collaboratif (KM)'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Sources hors sujet non bornées → étape 2 (baliser le périmètre, p. 16).', expected: 'diagnostic précis' }],
    tests: [
      { label: 'Correction étape 1 (objectifs documentés)', stdin: 'cas:1', expected: '2' },
      { label: 'Correction étape 4 (tri, organisation, synthèse)', stdin: 'cas:2', expected: '1' },
      { label: 'Correction étape 5 (restitution et KM)', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['2', '1', '3']),
    takeaway: 'Un dispositif échoue dès qu’une seule étape du cycle manque : cadrage écrit, tri/analyse ou restitution partagée.'
  }),

  /* ---------- 6. Autonome : concevoir un cycle complet de veille ---------- */
  entry({
    id: 'vt3-c2-e9',
    position: 6,
    title: 'Concevoir le cycle méthodologique complet d’un éditeur de logiciels médicaux',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.cycle-objectifs', 'concept.selection-sources', 'concept.analyse-synthese', 'concept.restitution-km'],
      format: 'Grille de conception méthodologique (3 cas)',
      context: 'Un éditeur de logiciels d’imagerie dentaire souhaite décider s’il lance un programme de R&D sur la détection assistée et veut bâtir son cycle de veille complet (p. 14–19).',
      given: 'Cas 1 : choix des axes d’informations clés à documenter et des sources primaires à cibler.\nCas 2 : passage des articles collectés à l’éclairage de la décision de R&D et d’investissement.\nCas 3 : dispositif de restitution adapté simultanément au comité de direction et aux équipes produit.',
      expected: 'Pour chaque cas, sélectionnez la conception entièrement fidèle aux pages 15 à 19 du support.',
      example: 'Exemple voisin (non évalué) : avant de lancer une gamme dans un nouveau pays, on combine cadrage géographique (p. 15) et analyse des opportunités/menaces (p. 18).',
      success: 'Trois décisions de conception cohérentes de bout en bout.',
      hints: [
        'Pour une décision technologique avec enjeux de propriété industrielle, quelles sources de la page 16 associer aux publications scientifiques ?',
        'Avant d’évaluer l’opportunité de lancer de nouvelles activités de R&D (p. 18), quelles trois étapes de traitement faut-il assurer ?',
        'Croisez deux modalités de la page 19 : l’une pour les décideurs, l’autre pour les services concernés, avec un outil de capitalisation.'
      ]
    },
    starter: grid('vt3-c2-e9', 'Cycle complet pour un éditeur médical', [
      {
        label: 'Cas 1 — Cadrage (p. 15) et sélection des sources (p. 16)',
        data: ['Quelle combinaison d’axes documentés et de sources est la plus pertinente et actionnable pour ce projet d’imagerie ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Documenter objectifs technologies/brevets/secteur et cibler revues, sciences, Espacenet et salons',
            'Collecter tous les blogs grand public de santé sur Internet sans rédiger d’objectifs préalables',
            'Suivre uniquement les tarifs des mutuelles nationales sans consulter ni brevets ni publications'
          ]
        })
      },
      {
        label: 'Cas 2 — De la collecte à la décision R&D (p. 18, 26)',
        data: ['Après deux mois de collecte web, comment exploiter les informations pour éclairer la décision de R&D et d’investissement ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Transmettre directement l’archive brute des fichiers PDF téléchargés au directeur financier',
            'Ne retenir que les trois articles les plus récents sans étudier les menaces ni opportunités',
            'Trier, stocker et organiser, puis analyser dynamique, menaces, opportunités, R&D et investissements'
          ]
        })
      },
      {
        label: 'Cas 3 — Restitution et capitalisation (p. 19)',
        data: ['Quel dispositif de restitution couvre à la fois les décideurs et les équipes techniques tout en capitalisant les connaissances ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Une discussion orale informelle lors des pauses sans synthèse écrite ni stockage commun',
            'Présentations aux décideurs, réunions avec les services et capitalisation en knowledge management',
            'Un répertoire verrouillé en lecture seule réservé exclusivement au responsable informatique'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Cadrage géographique + analyse menaces/opportunités + synthèse partagée.', expected: 'conception cohérente' }],
    tests: [
      { label: 'Cadrage et sources Espacenet/scientifiques', stdin: 'cas:1', expected: '1' },
      { label: 'Tri, organisation et analyse R&D/investissements', stdin: 'cas:2', expected: '3' },
      { label: 'Restitution différenciée et knowledge management', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1', '3', '2']),
    takeaway: 'La méthodologie fonctionne comme une chaîne continue : objectifs écrits, sources balisées, collecte organisée, analyse stratégique et restitution capitalisée.'
  })
];

module.exports = exercises;
