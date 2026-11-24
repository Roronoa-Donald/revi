'use strict';

/**
 * Chapitre 1 de « Veille Technologique B3 » au gabarit V2.
 * Source unique : VEILLE TECHNOLOGIQUE.pdf (Yan NYAKU, Décembre 2025), pages PDF 1 à 13.
 */

const exercises = require('./chapitre1-exercices');

const chapter = {
  template: 2,
  n: 1,
  title: 'Fondements, formes et types de veille',
  short: 'Fondements & typologie',
  toc: 'Définition, enjeux et 5 objectifs de la veille technologique (p. 4–6), 6 catégories d’acteurs (p. 7), veille passive/active et fréquences (p. 8–11), dimensions réactive/proactive et 5 veilles sectorielles (p. 12–13).',
  time: '≈ 2 h de travail',
  free: true,

  before: {
    why:
      '<p><strong>Situation.</strong> Dans les métiers de l’informatique et du digital, une technologie adoptée sans observation préalable peut devenir obsolète avant même la mise en production, ' +
      'ou laisser un concurrent prendre une longueur d’avance. Avant de déployer des outils ou d’organiser une cellule de veille, il faut poser le vocabulaire exact du support de cours ' +
      '(<em>VEILLE TECHNOLOGIQUE.pdf</em>, p. 1–13) : ce qu’est la veille, qui la pratique, comment distinguer posture passive ou active, fréquence et type de veille sectorielle.</p>',
    prereqs: []
  },

  objectives: [
    { text: '<strong>définir</strong> la veille et la veille technologique, et relier une décision d’entreprise à ses enjeux et à ses cinq objectifs (p. 4–6) ;', covers: ['q1', 'q2', 'q3', 'vt3-c1-e4', 'vt3-c1-e9'] },
    { text: '<strong>identifier</strong> les six catégories d’acteurs qui pratiquent la veille selon leur rôle (p. 7) ;', covers: ['q4', 'q5', 'vt3-c1-e4'] },
    { text: '<strong>distinguer</strong> veille passive et veille active, ainsi que les fréquences ponctuelle, périodique et permanente grâce à la matrice croisée (p. 8–11) ;', covers: ['q6', 'q7', 'q8', 'q9', 'vt3-c1-e5', 'vt3-c1-e7', 'vt3-c1-e8', 'vt3-c1-e9'] },
    { text: '<strong>qualifier</strong> une démarche selon sa dimension (réactive ou proactive) et son type sectoriel (technologique, concurrentielle, juridique, commerciale ou sociétale, p. 12–13).', covers: ['q10', 'q11', 'q12', 'vt3-c1-e5', 'vt3-c1-e6', 'vt3-c1-e8', 'vt3-c1-e9'] }
  ],

  blocks: [
    {
      title: 'Définition, enjeux et cinq objectifs de la veille technologique (p. 4–6)',
      notions: ['concept.definition-veille'],
      explanation:
        '<p><strong>Définition de la veille (p. 4).</strong> Le terme renvoie à la garde, la surveillance, le contrôle et la vérification. ' +
        'Dans une organisation, la <strong>veille</strong> est un moyen de <strong>collecter et traiter de l’information</strong> pour asseoir les initiatives de l’entreprise ' +
        'et vérifier que toutes les conditions sont réunies avant d’approuver une décision. ' +
        'La <strong>veille technologique</strong> désigne l’ensemble des activités consistant à se tenir informé des innovations dans le secteur technologique (p. 4).</p>' +
        '<p><strong>Enjeux stratégiques (p. 5).</strong> La veille ne concerne pas uniquement une cellule dédiée : elle alimente aussi les services marketing, commercial et financier autour de cinq enjeux :</p>' +
        '<ul>' +
        '<li>disposer d’un socle d’informations stratégiques fiables et mises à jour en permanence ;</li>' +
        '<li>mieux connaître son environnement, les innovations de son secteur et les relations qui le composent ;</li>' +
        '<li>observer l’existant et s’en inspirer pour innover à son tour (repérer un manque, un besoin ou une amélioration) ;</li>' +
        '<li><strong>identifier les signaux faibles</strong> avant les concurrents afin de réagir de façon rapide et agile ;</li>' +
        '<li>faire des choix plus éclairés et (re)définir ses <strong>orientations stratégiques</strong>.</li>' +
        '</ul>' +
        '<p><strong>Les cinq objectifs opérationnels (p. 6).</strong> La veille technologique aide concrètement l’entreprise à : ' +
        '(1) déterminer les autres entreprises du même secteur et leur fonctionnement, ' +
        '(2) repérer les acteurs (concurrents, partenaires, investisseurs, fournisseurs) et leurs interactions, ' +
        '(3) les situer géographiquement, ' +
        '(4) vérifier l’<strong>évolution des normes</strong>, ' +
        '(5) détecter les grandes tendances et anticiper les prochaines avancées.</p>',
      analogy:
        'la vigie placée en haut du mât d’un navire : elle ne se contente pas de regarder l’horizon par curiosité ; elle repère tôt les récifs (menaces), les courants favorables (tendances) et les autres navires (acteurs) pour que le capitaine ajuste le cap à temps.',
      worked: {
        title: 'relier une initiative d’atelier de céramique connectée aux enjeux et objectifs',
        steps: [
          { label: 'Situation observée', before: 'Un atelier de poterie envisage d’acheter des fours pilotés à distance.', after: 'Avant de décider, l’équipe collecte des informations sur la sécurité électrique et les fabricants.' },
          { label: 'Enjeu mobilisé', before: 'Vérifier les conditions avant d’investir', after: 'Asseoir la décision sur un socle fiable et repérer un signal faible (nouvelle norme thermique à venir).' },
          { label: 'Objectifs couverts', before: 'Cartographier le marché des fours', after: 'Repérer les fournisseurs, les situer géographiquement et vérifier l’évolution des normes.' }
        ]
      },
      pitfall: {
        symptom: 'Réduire la veille technologique à une simple lecture d’actualités réservée à l’équipe informatique.',
        correction: 'Le support (p. 5) insiste sur le fait que la veille est un outil d’aide à la décision qui irrigue aussi les services marketing, commercial et financier.',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 4–5'
      },
      mnemonic: '« Collecter et traiter avant de décider : repérer les entreprises, leurs acteurs, leurs lieux, leurs normes et leurs tendances. »',
      practice: []
    },
    {
      title: 'Qui fait de la veille ? Les six catégories d’acteurs (p. 7)',
      notions: ['concept.acteurs-veille'],
      explanation:
        '<p>La veille technologique n’est pas l’apanage des grandes entreprises privées. Le support (p. 7) recense <strong>six catégories d’acteurs</strong> qui exercent une veille pour des finalités distinctes selon leur secteur et leurs besoins :</p>' +
        '<table><tr><th>Acteur (p. 7)</th><th>Exemples d’objectifs propres</th></tr>' +
        '<tr><td><strong>Les entreprises et les organisations</strong></td><td>Anticiper les innovations, surveiller le marché et sécuriser leurs décisions stratégiques.</td></tr>' +
        '<tr><td><strong>Les professionnels de l’information</strong></td><td>Collecter, qualifier, organiser et diffuser l’information pour des clients ou des services internes.</td></tr>' +
        '<tr><td><strong>Les collectivités territoriales</strong></td><td>Suivre les évolutions utiles au territoire (infrastructures, services publics locaux, attractivité).</td></tr>' +
        '<tr><td><strong>Les pouvoirs politiques et les décideurs</strong></td><td>Éclairer les politiques publiques, la réglementation et les choix souverains.</td></tr>' +
        '<tr><td><strong>Les chercheurs</strong></td><td>Suivre l’état de l’art scientifique, les publications et les pistes de recherche émergentes.</td></tr>' +
        '<tr><td><strong>Les particuliers</strong></td><td>Maintenir leurs compétences à jour, nourrir leur culture technique ou préparer un projet personnel.</td></tr></table>',
      analogy:
        'un même bulletin météo lu par six publics différents : un agriculteur, un maire, un marin, un organisateur de festival, un climatologue et un randonneur regardent le même ciel mais n’en tirent pas la même décision.',
      worked: {
        title: 'distinguer l’acteur derrière une démarche de veille sur la mobilité fluviale',
        steps: [
          { label: 'Navettes électriques sur un fleuve', before: 'Une région étudie des bornes de recharge sur ses quais publics.', after: 'Acteur : collectivité territoriale (aménagement local).' },
          { label: 'Étude sur les batteries lithium-fer', before: 'Un laboratoire universitaire suit les articles académiques.', after: 'Acteur : chercheurs (état de l’art scientifique).' },
          { label: 'Synthèse documentaire', before: 'Un archiviste spécialisé prépare une revue sectorielle pour des clients.', after: 'Acteur : professionnel de l’information.' }
        ]
      },
      pitfall: {
        symptom: 'Confondre les collectivités territoriales (échelon local/régional) avec les pouvoirs politiques nationaux, ou oublier que les particuliers pratiquent aussi la veille.',
        correction: 'Appuyez-vous sur les six libellés exacts de la page 7 : entreprises/organisations, professionnels de l’information, collectivités territoriales, pouvoirs politiques et décideurs, chercheurs, particuliers.',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 7'
      },
      mnemonic: '« Deux privés (entreprises, particuliers), deux publics (collectivités, pouvoirs politiques), deux spécialistes (pros de l’info, chercheurs). »',
      practice: ['vt3-c1-e4']
    },
    {
      title: 'Veille passive vs active et fréquences de veille (p. 8–11)',
      notions: ['concept.passive-active', 'concept.frequences-veille'],
      explanation:
        '<p><strong>Deux postures : passive ou active (p. 8).</strong></p>' +
        '<table><tr><th>Critère</th><th>Veille passive (p. 8)</th><th>Veille active (p. 8)</th></tr>' +
        '<tr><td>Objectif</td><td>Rester informé sur l’actualité culturelle ou technologique, <strong>sans objectif précis</strong> ni cadre fixe.</td><td>Répond à un <strong>projet</strong> et à des <strong>objectifs définis</strong> ; permet de produire du contenu sur un thème précis.</td></tr>' +
        '<tr><td>Nature &amp; effort</td><td>Activité continue et itérative, <strong>non conjoncturelle</strong> ; simple récolte d’informations générales <strong>non triées</strong> (exhaustivité impossible).</td><td>Se construit dans le temps, <strong>prend plus de temps</strong>, exige des <strong>outils adaptés</strong> et s’appuie sur résultats de recherche et publications.</td></tr>' +
        '<tr><td>Organisation</td><td>Sans cadre fixe ni projet structuré.</td><td><strong>Travail collaboratif</strong> en équipe ou individuel.</td></tr></table>' +
        '<p><strong>Trois fréquences (p. 9).</strong></p>' +
        '<ul>' +
        '<li><strong>Veille ponctuelle :</strong> dresse un état des lieux à un moment précis, dans un contexte donné (analyse de l’existant, proche d’une <strong>étude de marché</strong>).</li>' +
        '<li><strong>Veille périodique :</strong> suit la périodicité des sources sur des sujets établis (bilans, articles de presse, comptes rendus).</li>' +
        '<li><strong>Veille permanente :</strong> capte en continu les <strong>signaux faibles</strong> et les alertes dans tout l’environnement de l’entreprise.</li>' +
        '</ul>' +
        '<p><strong>Matrice croisée du support (p. 11).</strong> Comme la veille passive n’est <strong>pas conjoncturelle</strong> (p. 8), elle ne peut jamais être ponctuelle :</p>' +
        '<table><tr><th>Fréquence</th><th>Veille passive</th><th>Veille active</th></tr>' +
        '<tr><td><strong>Veille ponctuelle</strong></td><td>Non (case vide)</td><td><strong>Oui (×)</strong></td></tr>' +
        '<tr><td><strong>Veille périodique</strong></td><td><strong>Oui (×)</strong></td><td><strong>Oui (×)</strong></td></tr>' +
        '<tr><td><strong>Veille permanente</strong></td><td><strong>Oui (×)</strong></td><td><strong>Oui (×)</strong></td></tr></table>',
      analogy:
        'feuilleter un magazine chaque mois dans une salle d’attente (veille passive périodique : pas d’objectif précis, informations générales) contre mener une enquête ciblée avant d’acheter un terrain précis (veille active ponctuelle : projet défini, état des lieux daté).',
      worked: {
        title: 'qualifier deux pratiques d’une boulangerie artisanale selon posture et fréquence',
        steps: [
          { label: 'Cas A : état des lieux avant l’achat d’un pétrin', before: 'Besoin daté pour un investissement unique, comparaison ciblée des modèles', after: 'Posture : veille active (projet défini). Fréquence : veille ponctuelle (état des lieux à un moment précis, compatible uniquement avec la veille active d’après la matrice croisée).' },
          { label: 'Cas B : suivi continu des alertes sanitaires', before: 'Surveillance sans interruption des rappels de farine et signaux d’alerte', after: 'Fréquence : veille permanente ; posture active si elle s’appuie sur des outils dédiés et un objectif qualité défini.' }
        ]
      },
      pitfall: {
        symptom: 'Croire qu’une veille passive peut être ponctuelle, ou qu’une veille passive permet une couverture exhaustive.',
        correction: 'La page 8 précise explicitement qu’une veille passive est « non conjoncturelle » et ne peut être exhaustive ; la matrice page 11 laisse la case (Ponctuelle × Passive) vide.',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 8 et p. 11'
      },
      mnemonic: '« Ponctuelle = Active seule ; Périodique et Permanente = Passive ou Active. »',
      practice: ['vt3-c1-e7']
    },
    {
      title: 'Dimensions réactive / proactive et les cinq types de veille sectorielle (p. 12–13)',
      notions: ['concept.types-sectoriels'],
      explanation:
        '<p><strong>Deux dimensions d’action (p. 12–13).</strong> Tout type de veille sectorielle peut s’exercer selon une <strong>dimension réactive</strong> (réagir aux évolutions déjà apparues dans l’environnement) ' +
        'ou une <strong>dimension proactive</strong> (anticiper les évolutions avant qu’elles ne s’imposent).</p>' +
        '<p><strong>Les cinq types de veille sectorielle (p. 12–13).</strong></p>' +
        '<table><tr><th>Type de veille</th><th>Objet précis dans le support</th></tr>' +
        '<tr><td><strong>Veille technologique</strong> (p. 12)</td><td>Observation et analyse de l’information scientifique, technique et technologique, et de son impact économique, commercial et financier, pour détecter les menaces et saisir les opportunités de développement.</td></tr>' +
        '<tr><td><strong>Veille concurrentielle</strong> (p. 12)</td><td>Mouvements des entreprises concurrentes : campagnes de recrutement ou de communication, stratégie, politique tarifaire, nouveaux produits/services, partenariats.</td></tr>' +
        '<tr><td><strong>Veille juridique ou réglementaire</strong> (p. 12)</td><td>Évolution régulière de la législation ; manière dont les textes sont discutés, délais d’entrée en application et influences de groupes de pression.</td></tr>' +
        '<tr><td><strong>Veille commerciale</strong> (p. 13)</td><td>Environnement commercial : surveillance des clients, des prospects (clients potentiels) et des fournisseurs, notamment lors de la promotion de nouveaux produits.</td></tr>' +
        '<tr><td><strong>Veille sociétale</strong> (p. 13)</td><td>Renseignements socio-économiques, politiques et socioculturels : mœurs, mentalités, comportements des consommateurs, environnement, mouvements sociaux.</td></tr></table>',
      analogy:
        'cinq tableaux de bord dans le cockpit d’un avion : un écran surveille les moteurs (technologique), un autre les appareils voisins (concurrentielle), un autre les règles de l’espace aérien (juridique), un autre les passagers et le carburant (commerciale), et le dernier la météo extérieure (sociétale).',
      worked: {
        title: 'classer trois signaux observés par une coopérative viticole',
        steps: [
          { label: 'Baisse de prix d’un domaine voisin', before: 'Un concurrent revoit sa grille tarifaire et lance une campagne publicitaire.', after: 'Veille concurrentielle (politique tarifaire et communication d’un concurrent).' },
          { label: 'Débat parlementaire sur l’étiquetage nutritionnel', before: 'Un projet de loi est en discussion avant son délai d’application.', after: 'Veille juridique ou réglementaire, dimension proactive si le domaine anticipe l’adaptation.' },
          { label: 'Montée de la demande de boissons sans alcool', before: 'Évolution des comportements de consommation et des mentalités.', after: 'Veille sociétale (comportements des consommateurs et mœurs).' }
        ]
      },
      pitfall: {
        symptom: 'Confondre veille commerciale (clients, prospects, fournisseurs) et veille concurrentielle (stratégie, prix, recrutements et partenariats des concurrents).',
        correction: 'Regardez qui est observé : si la cible est un concurrent (ses tarifs, ses offres, ses recrutements), c’est de la veille concurrentielle (p. 12) ; si la cible est un client, un prospect ou un fournisseur, c’est de la veille commerciale (p. 13).',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 12–13'
      },
      mnemonic: '« Cinq cibles sectorielles : technique (technologique), rivaux (concurrentielle), lois (juridique), clients/fournisseurs (commerciale), société/mœurs (sociétale). »',
      practice: ['vt3-c1-e5', 'vt3-c1-e6', 'vt3-c1-e8', 'vt3-c1-e9']
    }
  ],

  memo: {
    items: [
      { term: 'Veille (p. 4–5)', line: 'Collecter et traiter l’information pour asseoir les décisions, capter les signaux faibles et orienter la stratégie.', example: 'Socle fiable pour marketing, commercial, finance et IT' },
      { term: '5 objectifs (p. 6)', line: 'Entreprises du secteur, acteurs et interactions, situation géographique, évolution des normes, grandes tendances.', example: 'Cartographier concurrents et normes avant projet' },
      { term: '6 acteurs (p. 7)', line: 'Entreprises/organisations, professionnels de l’information, collectivités, pouvoirs politiques, chercheurs, particuliers.', example: 'Chaque acteur veille selon ses besoins propres' },
      { term: 'Passive vs Active (p. 8)', line: 'Passive : sans objectif précis, non triée, non conjoncturelle. Active : projet défini, outils adaptés, produit du contenu.', example: 'Active = travail en équipe ou individuel construit' },
      { term: 'Fréquences & matrice (p. 9–11)', line: 'Ponctuelle (Active seule), Périodique (Passive/Active), Permanente (Passive/Active, signaux faibles).', example: 'Ponctuelle = état des lieux type étude de marché' },
      { term: '5 veilles sectorielles (p. 12–13)', line: 'Technologique, concurrentielle, juridique/réglementaire, commerciale, sociétale — en mode réactif ou proactif.', example: 'Client/fournisseur = commerciale ; rival = concurrentielle' }
    ],
    pitfalls: [
      'Une veille passive n’est jamais ponctuelle (non conjoncturelle, matrice p. 11) et jamais exhaustive (p. 8).',
      'Ne pas confondre veille concurrentielle (rivaux) et veille commerciale (clients, prospects, fournisseurs).',
      'La veille technologique ne sert pas que l’IT : elle éclaire aussi les services marketing, commercial et financier (p. 5).'
    ]
  },

  questions: [
    {
      stem: 'Selon la page 4 du support, quelle est la finalité première de la veille dans une entreprise ?',
      opts: [
        'Remplacer définitivement les services marketing, commercial et financier par un outil automatisé',
        'Archiver tous les courriels internes sans jamais les analyser ni les partager aux décideurs',
        'Collecter et traiter l’information pour asseoir les initiatives et vérifier les conditions d’une décision',
        'Publier des campagnes publicitaires quotidiennes pour augmenter les ventes à court terme'
      ],
      answer: 2,
      exp: 'Page 4 : la veille consiste à collecter et traiter l’information pour asseoir les initiatives de l’entreprise et vérifier que toutes les conditions sont réunies avant d’approuver une décision.',
      refutations: {
        '0': 'La page 5 indique au contraire que la veille alimente les services marketing, commercial et financier sans les remplacer.',
        '1': 'Collecter sans traiter ni restituer ne permet pas d’éclairer une décision.',
        '3': 'La publicité relève de la communication commerciale, pas de la définition de la veille.'
      },
      notions: ['concept.definition-veille']
    },
    {
      stem: 'Parmi les enjeux de la veille (p. 5), quel avantage procure l’identification des signaux faibles ?',
      opts: [
        'Réagir de façon rapide et agile avant les concurrents',
        'Supprimer tout besoin de mise à jour des informations stratégiques',
        'Garantir une veille passive totalement exhaustive du secteur',
        'Éviter toute collaboration entre les services de l’entreprise'
      ],
      answer: 0,
      exp: 'Page 5 : identifier les signaux faibles avant les concurrents permet à l’entreprise de réagir de façon rapide et agile.',
      refutations: {
        '1': 'Les informations stratégiques doivent au contraire être mises à jour en permanence (p. 5).',
        '2': 'Le support précise page 8 qu’il est impossible de réaliser une veille passive exhaustive.',
        '3': 'La veille concerne l’ensemble des services stratégiques (marketing, commercial, financier, p. 5).'
      },
      notions: ['concept.definition-veille']
    },
    {
      stem: 'Lequel de ces éléments fait partie des cinq objectifs opérationnels listés en page 6 ?',
      opts: [
        'Rédiger le code source des produits des entreprises partenaires',
        'Vérifier l’évolution des normes et détecter les grandes tendances',
        'Fixer les salaires des équipes commerciales du secteur',
        'Bloquer l’accès public aux comptes rendus techniques concurrents'
      ],
      answer: 1,
      exp: 'Les objectifs 4 et 5 de la page 6 sont explicitement : vérifier l’évolution des normes et détecter les grandes tendances, voire anticiper les prochaines avancées.',
      refutations: {
        '0': 'La veille observe les acteurs et les tendances ; elle ne produit pas le code des partenaires.',
        '2': 'La politique salariale interne ne figure pas dans les cinq objectifs de la page 6.',
        '3': 'La veille observe l’environnement légalement sans bloquer l’accès aux documents techniques.'
      },
      notions: ['concept.definition-veille']
    },
    {
      stem: 'Un laboratoire universitaire suit les articles académiques d’un domaine émergent. À quelle catégorie d’acteurs (p. 7) appartient-il ?',
      opts: [
        'Les collectivités territoriales locales',
        'Des particuliers en formation libre',
        'Les pouvoirs politiques et décideurs',
        'Les chercheurs du domaine académique'
      ],
      answer: 3,
      exp: 'Page 7 : les chercheurs constituent l’une des six catégories d’acteurs pratiquant la veille technologique.',
      refutations: {
        '0': 'Les collectivités territoriales gèrent un territoire (commune, département, région), pas un laboratoire de recherche.',
        '1': 'Un laboratoire universitaire agit dans un cadre de recherche scientifique, pas à titre de simple particulier.',
        '2': 'Les pouvoirs politiques et décideurs portent l’action publique et législative, distincte des chercheurs.'
      },
      notions: ['concept.acteurs-veille']
    },
    {
      stem: 'Lequel de ces profils appartient aussi aux six catégories d’acteurs qui pratiquent la veille selon la page 7 ?',
      opts: [
        'Uniquement les directions générales des groupes cotés en Bourse',
        'Les particuliers, comme les collectivités ou les chercheurs',
        'Exclusivement les éditeurs de logiciels antivirus et pare-feu',
        'Les seules administrations fiscales chargées du contrôle budgétaire'
      ],
      answer: 1,
      exp: 'La page 7 recense six acteurs : entreprises et organisations, professionnels de l’information, collectivités territoriales, pouvoirs politiques et décideurs, chercheurs et particuliers.',
      refutations: {
        '0': 'La veille n’est pas réservée aux grands groupes cotés ; six catégories d’acteurs sont recensées en page 7.',
        '2': 'Les acteurs de la veille dépassent largement un segment logiciel particulier et englobent six profils distincts.',
        '3': 'Les collectivités, professionnels de l’information, chercheurs, entreprises et particuliers pratiquent aussi la veille.'
      },
      notions: ['concept.acteurs-veille']
    },
    {
      stem: 'Quelle affirmation décrit exactement la veille passive d’après la page 8 ?',
      opts: [
        'Un dispositif conjoncturel cadré par un projet précis et des outils dédiés',
        'Un travail d’équipe limité à une étude de marché ponctuelle et exhaustive',
        'Une production structurée de contenus stratégiques sur un thème unique',
        'Une récolte continue d’informations générales non triées, sans objectif précis'
      ],
      answer: 3,
      exp: 'Page 8 : la veille passive est continue et itérative, non conjoncturelle, sans objectif ni cadre précis, et se contente de récolter des informations générales non triées.',
      refutations: {
        '0': 'Un projet précis et des outils adaptés caractérisent la veille active, pas la veille passive.',
        '1': 'La veille passive n’est ni conjoncturelle (ponctuelle) ni exhaustive (p. 8 et p. 11).',
        '2': 'Produire du contenu sur un thème précis est une propriété explicite de la veille active (p. 8).'
      },
      notions: ['concept.passive-active']
    },
    {
      stem: 'D’après la matrice croisée de la page 11, quelle combinaison est absente (case vide) ?',
      opts: [
        'Croiser la fréquence ponctuelle avec une posture passive',
        'Associer une fréquence périodique à une posture passive',
        'Une veille permanente associée à une posture active',
        'Combiner la fréquence périodique avec une posture active'
      ],
      answer: 0,
      exp: 'Sur la matrice de la page 11, seule la case (Veille ponctuelle × Passive) est vide : la veille passive n’est pas conjoncturelle (p. 8), donc une veille ponctuelle est toujours active.',
      refutations: {
        '1': 'La veille périodique est cochée (×) en Passive et en Active sur la matrice page 11.',
        '2': 'La veille permanente est cochée (×) en Passive comme en Active sur la matrice page 11.',
        '3': 'La veille périodique active est bien cochée (×) en page 11.'
      },
      notions: ['concept.passive-active', 'concept.frequences-veille']
    },
    {
      stem: 'Quelle fréquence de veille (p. 9) se rapproche le plus d’une étude de marché en dressant un état des lieux à un moment donné ?',
      opts: [
        'Un suivi permanent en continu',
        'Une fréquence périodique mensuelle',
        'La veille ponctuelle (état daté)',
        'Une posture passive sans cadre'
      ],
      answer: 2,
      exp: 'Page 9 : la veille ponctuelle dresse un état des lieux à un moment précis dans un contexte donné et se rapproche d’une étude de marché.',
      refutations: {
        '0': 'La veille permanente sert à capter en continu les signaux faibles et alertes, pas un cliché unique.',
        '1': 'La veille périodique suit la périodicité de sources établies (bilans, presse, comptes rendus).',
        '3': 'La veille passive est une posture non conjoncturelle, jamais un état des lieux ponctuel.'
      },
      notions: ['concept.frequences-veille']
    },
    {
      stem: 'Quelle fréquence de veille (p. 9) est conçue pour capter les signaux faibles et les alertes dans tout l’environnement de l’entreprise ?',
      opts: [
        'Un suivi ponctuel à date fixe',
        'Une simple revue annuelle isolée',
        'Un audit unique de fin de projet',
        'La veille permanente en continu'
      ],
      answer: 3,
      exp: 'Page 9 : la veille permanente permet de capter les signaux faibles et les alertes dans l’ensemble de l’environnement de l’entreprise.',
      refutations: {
        '0': 'La veille ponctuelle photographie l’existant à un instant précis et laisse passer les alertes ultérieures.',
        '1': 'Une revue annuelle ponctuelle ne capte pas les alertes au fil de l’eau.',
        '2': 'Un audit de fin de projet intervient trop tard pour capter un signal faible en amont.'
      },
      notions: ['concept.frequences-veille']
    },
    {
      stem: 'Quelle différence distingue une dimension proactive d’une dimension réactive (p. 12–13) ?',
      opts: [
        'Le mode réactif anticipe le futur alors que le mode proactif attend les faits',
        'Une posture proactive anticipe les évolutions tandis que la réactive y répond après coup',
        'L’approche proactive ne s’applique jamais à la veille juridique ou sociétale',
        'Seule la démarche réactive utilise des sources d’information sur le secteur'
      ],
      answer: 1,
      exp: 'Pages 12–13 : chaque type de veille peut être réactif (réaction aux évolutions de l’environnement) ou proactif (anticipation des évolutions).',
      refutations: {
        '0': 'Les définitions sont inversées : anticiper relève de la dimension proactive.',
        '2': 'Le support précise que chaque type de veille sectorielle peut s’exercer en dimension réactive ou proactive.',
        '3': 'Les deux dimensions s’appuient sur la collecte et l’analyse d’informations du secteur.'
      },
      notions: ['concept.types-sectoriels']
    },
    {
      stem: 'Une entreprise surveille les campagnes de recrutement, la politique tarifaire et les nouveaux partenariats de ses rivaux. De quel type de veille (p. 12) s’agit-il ?',
      opts: [
        'La veille concurrentielle ciblée',
        'Veille commerciale sur les clients',
        'Surveillance sociétale sur les mœurs',
        'Contrôle juridique et réglementaire'
      ],
      answer: 0,
      exp: 'Page 12 : la veille concurrentielle suit les mouvements des concurrents (recrutement, communication, stratégie, politique tarifaire, nouveaux produits/services, partenariats).',
      refutations: {
        '1': 'La veille commerciale (p. 13) porte sur les clients, prospects et fournisseurs, pas sur les concurrents.',
        '2': 'La veille sociétale (p. 13) observe les mœurs, mentalités, comportements des consommateurs et mouvements sociaux.',
        '3': 'La veille juridique (p. 12) suit l’évolution de la législation et des délais d’application des textes.'
      },
      notions: ['concept.types-sectoriels']
    },
    {
      stem: 'Observer les délais d’entrée en application d’un texte de loi et l’influence de groupes de pression relève de quel type de veille (p. 12) ?',
      opts: [
        'Veille commerciale sur les prospects',
        'Analyse concurrentielle sur les prix',
        'Veille juridique ou réglementaire',
        'Suivi sociétal des modes culturelles'
      ],
      answer: 2,
      exp: 'Page 12 : la veille juridique ou réglementaire suit l’évolution de la législation, la manière dont les textes sont discutés, leurs délais d’application et l’influence des groupes de pression.',
      refutations: {
        '0': 'Les prospects et fournisseurs relèvent de la veille commerciale (p. 13), pas des textes de loi.',
        '1': 'La politique tarifaire des concurrents relève de la veille concurrentielle (p. 12).',
        '3': 'Bien que la veille sociétale englobe des facteurs politiques généraux, les textes de loi et leurs délais d’application relèvent explicitement de la veille juridique (p. 12).'
      },
      notions: ['concept.types-sectoriels']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez les blocs 1 à 4 (p. 4–13) : matrice passive/active × fréquences et les 5 veilles sectorielles.' },
    { cls: 'mid', text: '50–69 % — Revoyez la différence entre veille concurrentielle et commerciale, et pourquoi la veille passive n’est pas ponctuelle.' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez les 6 catégories d’acteurs et les 5 objectifs opérationnels (p. 6–7).' },
    { cls: 'top', text: '≥ 95 % — Maîtrise acquise — passez au chapitre 2 « Méthodologie de veille : du besoin à la restitution ».' }
  ],

  flashcards: [
    { q: 'Définition de la veille technologique (p. 4) ?', a: 'Ensemble des activités consistant à se tenir informé des innovations dans le secteur technologique pour asseoir les décisions.' },
    { q: 'Quels sont les 6 acteurs de la veille (p. 7) ?', a: 'Entreprises/organisations, professionnels de l’information, collectivités territoriales, pouvoirs politiques et décideurs, chercheurs, particuliers.' },
    { q: 'Pourquoi la case (Veille ponctuelle × Passive) est-elle vide (p. 8 et 11) ?', a: 'Parce que la veille passive est non conjoncturelle et sans objectif précis ; une veille ponctuelle (état des lieux daté) est toujours active.' },
    { q: 'Différence entre veille concurrentielle (p. 12) et veille commerciale (p. 13) ?', a: 'Concurrentielle : rivaux (prix, recrutements, communication, partenariats). Commerciale : clients, prospects et fournisseurs.' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
