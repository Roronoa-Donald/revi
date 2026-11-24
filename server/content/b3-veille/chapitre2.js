'use strict';

/**
 * Chapitre 2 de « Veille Technologique B3 » au gabarit V2.
 * Source unique : VEILLE TECHNOLOGIQUE.pdf (Yan NYAKU, Décembre 2025), pages PDF 14 à 19 et 26.
 */

const exercises = require('./chapitre2-exercices');

const chapter = {
  template: 2,
  n: 2,
  title: 'Méthodologie de veille : du besoin à la restitution',
  short: 'Méthodologie (5 étapes)',
  toc: 'Cycle en cinq étapes (p. 14), définition documentée des objectifs (p. 15), sélection des sources et Espacenet (p. 16), acquisition web, tri et analyse stratégique (p. 17–18, 26), restitution interne et knowledge management (p. 19).',
  time: '≈ 2 h de travail',
  free: false,
  lockLabel: 'Réservé B3 et plus',

  before: {
    why:
      '<p><strong>Situation.</strong> Connaître les types et les fréquences de veille (chapitre 1) ne suffit pas à produire une information utile : sans méthode, ' +
      'une équipe accumule des centaines de liens non classés que personne ne lit. Le support de cours (<em>VEILLE TECHNOLOGIQUE.pdf</em>, p. 14–19 et p. 26) ' +
      'décrit un cycle en cinq étapes qui relie les objectifs stratégiques de l’entreprise à la diffusion concrète des analyses.</p>',
    prereqs: [
      { ref: 'Ch.1 §1', notion: 'concept.definition-veille', text: 'Relier les enjeux et les cinq objectifs opérationnels de la veille technologique aux décisions stratégiques (p. 4–6).' },
      { ref: 'Ch.1 §4', notion: 'concept.types-sectoriels', text: 'Distinguer les dimensions réactive/proactive et les cinq types de veille sectorielle (p. 12–13).' }
    ]
  },

  objectives: [
    { text: '<strong>ordonner</strong> les cinq étapes du cycle méthodologique de la veille et formaliser des objectifs alignés sur la stratégie de l’entreprise (p. 14–15) ;', covers: ['q1', 'q2', 'q3', 'vt3-c2-e4', 'vt3-c2-e8', 'vt3-c2-e9'] },
    { text: '<strong>sélectionner</strong> des sources d’information pertinentes (dont les bases de brevets comme Espacenet) et baliser un périmètre actionnable (p. 16) ;', covers: ['q4', 'q5', 'q6', 'vt3-c2-e5', 'vt3-c2-e9'] },
    { text: '<strong>organiser</strong> l’information collectée (trier, stocker, structurer) pour répondre aux cinq questions d’analyse stratégique (p. 17–18, 26) ;', covers: ['q7', 'q8', 'q9', 'vt3-c2-e6', 'vt3-c2-e8', 'vt3-c2-e9'] },
    { text: '<strong>choisir</strong> les modalités de restitution, la fréquence de diffusion et les outils collaboratifs (<em>knowledge management</em>) adaptés à l’organisation (p. 19).', covers: ['q10', 'q11', 'q12', 'vt3-c2-e7', 'vt3-c2-e8', 'vt3-c2-e9'] }
  ],

  blocks: [
    {
      title: 'Cycle en cinq étapes et définition des objectifs de veille (p. 14–15)',
      notions: ['concept.cycle-objectifs'],
      explanation:
        '<p><strong>Le cycle méthodologique (p. 14).</strong> Le support présente une synthèse méthodologique (indiquée comme non exhaustive) organisée en <strong>cinq étapes successives</strong> :</p>' +
        '<ol>' +
        '<li><strong>But (objectifs) de la veille technologique</strong> : définir pourquoi l’on veille et quelles informations clés sont attendues ;</li>' +
        '<li><strong>Sélection de la source d’information</strong> : identifier les sources pertinentes et borner le périmètre ;</li>' +
        '<li><strong>Acquérir l’information via les outils de veille</strong> : collecter efficacement grâce aux outils du web ;</li>' +
        '<li><strong>Synthétiser / Analyser l’information</strong> : trier, stocker, organiser puis dégager un sens stratégique ;</li>' +
        '<li><strong>Restituer l’information</strong> : diffuser les résultats selon des modalités et une fréquence adaptées.</li>' +
        '</ol>' +
        '<p><strong>Formaliser les objectifs dans un document (p. 15).</strong> Qu’il s’agisse de mettre en place une veille ou de la réorganiser, on commence toujours par ' +
        '<strong>recenser ses besoins dans un document</strong> en répondant à deux questions centrales : pour quelles raisons effectue-t-on une veille, et quelles informations clés compte-t-on en retirer ? ' +
        'Le support cite cinq axes d’informations clés possibles :</p>' +
        '<ul>' +
        '<li>informations ciblées sur un <strong>secteur</strong> ou un <strong>métier</strong> ;</li>' +
        '<li>informations en matière de <strong>technologies</strong> ;</li>' +
        '<li>informations sur des <strong>modèles de prix</strong> ;</li>' +
        '<li>informations sur le <strong>plan géographique</strong> ;</li>' +
        '<li>informations par rapport à des <strong>brevets</strong>.</li>' +
        '</ul>' +
        '<p><strong>Alignement stratégique (p. 15).</strong> Ces informations alimentent les stratégies <strong>marketing, commerciale, d’innovation</strong>, etc. ' +
        'Il faut donc clarifier ses objectifs de veille et les aligner explicitement sur les <strong>objectifs stratégiques prioritaires</strong> de l’organisation.</p>',
      analogy:
        'préparer une liste de courses avant d’entrer dans un grand marché : sans liste écrite ni budget clair, on revient avec un panier lourd rempli de produits inutilisables pour le repas prévu.',
      worked: {
        title: 'rédiger le cadrage initial d’une laiterie fromagère équipant ses caves d’affinage',
        steps: [
          { label: 'Besoin documenté', before: 'La laiterie réorganise sa veille avant d’automatiser le suivi hygrométrique de ses caves.', after: 'Elle consigne ses raisons et les informations clés attendues dans un document de cadrage.' },
          { label: 'Axes d’informations clés', before: 'Ne pas tout surveiller à la fois', after: 'Axes retenus : technologies (sondes d’humidité), modèles de prix des équipementiers et brevets de régulation.' },
          { label: 'Alignement stratégique', before: 'Relier la veille à la direction', after: 'Objectifs alignés sur la stratégie d’innovation et de qualité des fromages.' }
        ]
      },
      pitfall: {
        symptom: 'Installer tout de suite des outils de collecte avant d’avoir écrit les objectifs de veille.',
        correction: 'La page 15 place impérativement la définition écrite des objectifs et leur alignement stratégique en étape 1 : sans cap documenté, les outils collectent du volume inutile.',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 14–15'
      },
      mnemonic: '« But, Sources, Acquisition, Synthèse, Restitution : on écrit le cap avant d’ouvrir les robinets. »',
      practice: ['vt3-c2-e4']
    },
    {
      title: 'Sélection des sources d’information et balisage du périmètre (p. 16)',
      notions: ['concept.selection-sources'],
      explanation:
        '<p><strong>Où mettre le projecteur (p. 16).</strong> À partir des objectifs rédigés à l’étape 1, le veilleur détermine où concentrer ses recherches : ' +
        'quels <strong>domaines</strong>, quelles <strong>entreprises clés</strong>, quels <strong>secteurs</strong> et quelles <strong>technologies</strong> observer.</p>' +
        '<p><strong>Les cinq familles de sources recensées (p. 16).</strong> Pour répondre à ces objectifs, le support recense les sources pertinentes suivantes :</p>' +
        '<table><tr><th>Famille de sources (p. 16)</th><th>Apport concret pour la veille</th></tr>' +
        '<tr><td><strong>Revues spécialisées</strong></td><td>Suivi régulier d’un secteur métier et des retours d’expérience professionnels.</td></tr>' +
        '<tr><td><strong>Articles et blogs d’experts</strong></td><td>Analyses rapides, tests terrain et prises de position de spécialistes reconnus.</td></tr>' +
        '<tr><td><strong>Publications scientifiques</strong></td><td>Résultats de recherche avancée et travaux amont avant l’industrialisation.</td></tr>' +
        '<tr><td><strong>Bases de brevets (ex. Espacenet)</strong></td><td>Suivi des dépôts d’inventions techniques, par exemple sur la base de l’Office européen des brevets (<strong>Espacenet</strong>).</td></tr>' +
        '<tr><td><strong>Conférences et salons professionnels</strong></td><td>Démonstrations de nouveautés, échanges directs avec les acteurs et tendances sectorielles.</td></tr>' +
        '</table>' +
        '<p><strong>Baliser le périmètre de recherche (p. 16).</strong> Face à la masse d’informations à traiter, il est indispensable de délimiter clairement ' +
        'son <strong>périmètre de recherche</strong> afin d’extraire les informations les plus pertinentes et véritablement <strong>« actionnables »</strong> pour l’organisation — ' +
        'c’est-à-dire directement mobilisables pour éclairer une décision ou une action.</p>',
      analogy:
        'régler le faisceau d’un projecteur de scène : un faisceau trop large dilue la lumière partout sans rien distinguer ; un faisceau bien cadré éclaire exactement les acteurs utiles à la scène.',
      worked: {
        title: 'sélectionner et borner les sources d’un atelier de menuiserie acoustique',
        steps: [
          { label: 'Projecteur issu des objectifs', before: 'L’atelier cherche des isolants phoniques légers pour cloisons.', after: 'Domaine ciblé : panneaux acoustiques recyclés ; entreprises clés : fabricants de matériaux isolants.' },
          { label: 'Sources retenues', before: 'Recenser des sources variées et fiables', after: 'Revues spécialisées du bois, base de brevets européens et salons professionnels de l’architecture.' },
          { label: 'Périmètre actionnable', before: 'Éviter la surcharge documentaire', after: 'Exclusion des blogs grand public sur la décoration : seules les données techniques exploitables en atelier sont conservées.' }
        ]
      },
      pitfall: {
        symptom: 'Multiplier les sources généralistes en pensant que « plus on collecte, meilleure est la veille ».',
        correction: 'La page 16 rappelle que face à la masse d’informations, la valeur vient d’un périmètre clairement balisé qui privilégie les sources pertinentes et « actionnables ».',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 16'
      },
      mnemonic: '« Cinq sources phares — Revues, Blogs d’experts, Sciences, Brevets Espacenet, Salons — dans un périmètre actionnable. »',
      practice: ['vt3-c2-e5']
    },
    {
      title: 'Acquisition web, organisation et analyse stratégique (p. 17–18, 26)',
      notions: ['concept.analyse-synthese'],
      explanation:
        '<p><strong>Acquérir via les outils du web (p. 17).</strong> La troisième étape s’appuie en majeure partie sur les <strong>outils du web</strong>. ' +
        'Quelques bonnes pratiques et configurations ciblées suffisent à gagner nettement en efficacité (les outils concrets de collecte sont détaillés au chapitre 3).</p>' +
        '<p><strong>Trier, stocker et organiser avant d’analyser (p. 18, 26).</strong> Le support insiste sur un point fondamental : ' +
        '<em>il ne suffit pas de récolter des informations en grand nombre, fiables et à jour</em>. Pour les rendre exploitables par votre service ou votre entreprise, ' +
        'il faut impérativement accomplir trois opérations de traitement : les <strong>trier</strong>, les <strong>stocker</strong> et les <strong>organiser</strong>.</p>' +
        '<p><strong>Donner un sens stratégique par l’analyse et la synthèse (p. 18, 26).</strong> L’analyse et la synthèse transforment une matière brute en éclairage stratégique autour de cinq questions directrices :</p>' +
        '<ul>' +
        '<li><strong>Dynamique sectorielle</strong> : quelle est la dynamique de tel ou tel secteur ?</li>' +
        '<li><strong>Menaces</strong> : quelles sont les menaces existant sur un marché ?</li>' +
        '<li><strong>Opportunités</strong> : quelles sont les opportunités à saisir ?</li>' +
        '<li><strong>Recherche et Développement (R&amp;D)</strong> : le moment est-il opportun pour lancer de nouvelles activités de R&amp;D ?</li>' +
        '<li><strong>Investissements</strong> : quels investissements peuvent être réalisés ?</li>' +
        '</ul>',
      analogy:
        'une bibliothèque universitaire : déposer des cartons de livres fiables dans un couloir ne crée aucun savoir exploitable ; il faut d’abord les trier, les ranger sur des étagères classées, puis rédiger des notes de synthèse pour répondre aux questions des lecteurs.',
      worked: {
        title: 'passer de la collecte brute à l’analyse stratégique pour un fabricant de vélos cargo',
        steps: [
          { label: 'Trier, stocker, organiser', before: 'Plusieurs dizaines d’articles fiables sur les cadres en alliage sont enregistrés en vrac.', after: 'Tri par thème (fournisseurs, matériaux, réglementation), stockage centralisé et classement chronologique.' },
          { label: 'Identifier menace et opportunité', before: 'Lecture croisée des notes organisées', after: 'Menace : tension d’approvisionnement sur l’aluminium. Opportunité : demande croissante de livraison urbaine décarbonée.' },
          { label: 'Éclairer recherche et investissement', before: 'Transformer le constat en piste de décision', after: 'Question posée : est-ce le bon moment pour prototyper un cadre en acier recyclé et investir dans une ligne dédiée ?' }
        ]
      },
      pitfall: {
        symptom: 'Croire que des informations fiables, récentes et nombreuses suffisent à produire une veille pertinente.',
        correction: 'Les pages 18 et 26 affirment explicitement le contraire : sans tri, stockage, organisation puis analyse et synthèse, les informations collectées restent inexploitables à des fins stratégiques.',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 18 et p. 26'
      },
      mnemonic: '« Collecter n’est pas analyser : Trier, Stocker, Organiser pour éclairer Dynamique, Menaces, Opportunités, R&D et Investissements. »',
      practice: ['vt3-c2-e6']
    },
    {
      title: 'Restitution, diffusion interne et outils collaboratifs (p. 19)',
      notions: ['concept.restitution-km'],
      explanation:
        '<p><strong>Divulguer les résultats au sein de l’entreprise (p. 19).</strong> Une analyse qui reste sur le poste du veilleur ne produit aucune valeur. ' +
        'Une fois les analyses réalisées, il faut choisir les <strong>meilleures modalités</strong> et la <strong>fréquence la plus adaptée</strong> ' +
        'selon les besoins spécifiques de l’organisation.</p>' +
        '<p><strong>Quatre modalités de transmission citées par le support (p. 19) :</strong></p>' +
        '<table><tr><th>Modalité de restitution (p. 19)</th><th>Usage typique dans l’organisation</th></tr>' +
        '<tr><td><strong>Réunions informatives avec les services concernés</strong></td><td>Échange ciblé avec une équipe métier (ex. marketing, production, technique) pour discuter d’impacts concrets.</td></tr>' +
        '<tr><td><strong>Présentations en présence des décideurs</strong></td><td>Restitution synthétique orientée arbitrage stratégique (investissements, R&amp;D, positionnement).</td></tr>' +
        '<tr><td><strong>Synthèse rédigée communiquée à l’ensemble de l’entreprise</strong></td><td>Diffusion écrite structurée permettant à tous les collaborateurs de disposer d’une vision partagée.</td></tr>' +
        '<tr><td><strong>Revue de presse partagée</strong></td><td>Sélection régulière d’articles commentés consultable facilement par les équipes.</td></tr>' +
        '</table>' +
        '<p><strong>Outils collaboratifs et gestion des connaissances (p. 19).</strong> Pour gérer conjointement la <strong>collecte</strong>, le <strong>stockage</strong> et la <strong>transmission</strong> ' +
        'des informations, le support recommande d’envisager un logiciel dédié en s’appuyant sur des outils collaboratifs, notamment :</p>' +
        '<ul>' +
        '<li>des <strong>plateformes collaboratives</strong> ;</li>' +
        '<li>des outils de <strong>gestion des connaissances</strong> (<em>knowledge management</em>).</li>' +
        '</ul>',
      analogy:
        'un bulletin météorologique maritime : le prévisionniste n’envoie pas les tableaux bruts des bouées à tout l’équipage ; il remet une synthèse courte au capitaine pour la décision de cap et affiche un bulletin clair à la passerelle pour les quarts.',
      worked: {
        title: 'organiser la restitution d’un réseau de cliniques vétérinaires',
        steps: [
          { label: 'Adapter modalité et fréquence', before: 'Des analyses sur les équipements radiologiques sont prêtes.', after: 'Deux formats choisis selon le public : une revue de presse partagée mensuelle et une présentation trimestrielle aux dirigeants.' },
          { label: 'Échanges ciblés', before: 'Un nouveau protocole d’hygiène intéresse les assistants soignants.', after: 'Organisation d’une réunion informative avec les services concernés.' },
          { label: 'Capitaliser la connaissance', before: 'Éviter que les synthèses se perdent dans des courriels isolés', after: 'Centralisation de la collecte, du stockage et de la transmission sur un outil collaboratif de gestion des connaissances.' }
        ]
      },
      pitfall: {
        symptom: 'Diffuser un seul document identique à tout le monde sans réfléchir ni au format ni à la fréquence.',
        correction: 'La page 19 demande d’adapter à la fois les modalités (réunions, présentations aux décideurs, synthèse écrite, revue de presse) et la fréquence aux besoins propres de chaque organisation.',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 19'
      },
      mnemonic: '« Quatre voies pour restituer — Réunion, Décideurs, Synthèse globale, Revue de presse — capitalisées en knowledge management. »',
      practice: ['vt3-c2-e7', 'vt3-c2-e8', 'vt3-c2-e9']
    }
  ],

  memo: {
    items: [
      { term: 'Cycle en 5 étapes (p. 14)', line: 'But (objectifs) → Sélection des sources → Acquisition via outils → Synthèse/Analyse → Restitution.', example: 'Synthèse méthodologique non exhaustive' },
      { term: 'Cadrage écrit (p. 15)', line: 'Recenser raisons et besoins dans un document : secteur/métier, technologies, modèles de prix, géographie, brevets.', example: 'Alignement sur les objectifs stratégiques prioritaires' },
      { term: '5 sources clés (p. 16)', line: 'Revues spécialisées, blogs d’experts, publications scientifiques, bases de brevets (Espacenet), conférences et salons.', example: 'Baliser le périmètre pour des infos « actionnables »' },
      { term: 'Analyse stratégique (p. 18, 26)', line: 'Trier, stocker et organiser avant d’analyser dynamique sectorielle, menaces, opportunités, R&D et investissements.', example: 'Des données fiables en vrac restent inexploitables' },
      { term: 'Restitution & KM (p. 19)', line: 'Réunions services, présentations décideurs, synthèse globale, revue de presse ; plateformes collaboratives et knowledge management.', example: 'Adapter modalités et fréquence aux besoins internes' }
    ],
    pitfalls: [
      'Ne jamais choisir les outils (étape 3) avant d’avoir recensé ses objectifs dans un document écrit (étape 1, p. 15).',
      'Récolter des informations nombreuses, fiables et à jour ne suffit pas sans tri, stockage, organisation et synthèse (p. 18, 26).',
      'Une analyse non diffusée avec des modalités et une fréquence adaptées n’éclaire aucune décision (p. 19).'
    ]
  },

  questions: [
    {
      stem: 'Quel est l’ordre exact des cinq étapes du cycle méthodologique présenté en page 14 ?',
      opts: [
        'Sélection des sources → But et objectifs → Acquisition → Restitution → Synthèse',
        'But (objectifs) → Sélection de la source → Acquérir via les outils → Synthétiser → Restituer',
        'Acquisition via les outils → Sélection des sources → But et objectifs → Synthèse → Restitution',
        'Restitution → But (objectifs) → Acquisition → Sélection des sources → Synthèse'
      ],
      answer: 1,
      exp: 'La page 14 enchaîne : But (objectifs), Sélection de la source, Acquérir l’information via les outils, Synthétiser/Analyser, puis Restituer.',
      refutations: {
        '0': 'Inverser les deux premières étapes empêche de savoir quelles sources sélectionner, et l’on ne restitue jamais avant d’avoir synthétisé.',
        '2': 'Commencer par acquérir des données avant d’avoir défini ses objectifs produit une collecte désordonnée contraire à la page 14.',
        '3': 'La restitution est l’aboutissement du cycle (étape 5), jamais son point de départ.'
      },
      notions: ['concept.cycle-objectifs']
    },
    {
      stem: 'Selon la page 15, par quelle action concrète commence-t-on lors de la mise en place ou de la réorganisation d’une veille ?',
      opts: [
        'Déterminer ses objectifs en recensant ses besoins dans un document stratégique',
        'Installer immédiatement une dizaine d’outils de collecte sur le poste du veilleur',
        'Diffuser une revue de presse quotidienne avant même d’avoir consulté la direction',
        'Recopier intégralement la liste des sources suivies par le principal concurrent'
      ],
      answer: 0,
      exp: 'La page 15 demande de déterminer ses objectifs en recensant ses besoins dans un document et de les aligner sur les objectifs stratégiques prioritaires.',
      refutations: {
        '1': 'Les outils interviennent à l’étape 3 (p. 17), après le cadrage des objectifs et la sélection des sources.',
        '2': 'Diffuser une revue de presse relève de la restitution finale (étape 5, p. 19), pas du démarrage.',
        '3': 'Les objectifs de veille doivent refléter les stratégies propres à l’organisation (marketing, commerciale, innovation), pas celles d’un tiers.'
      },
      notions: ['concept.cycle-objectifs']
    },
    {
      stem: 'Parmi les pistes ci-dessous, laquelle fait partie des cinq axes d’informations clés cités en page 15 pour préciser ses objectifs ?',
      opts: [
        'La répartition des congés annuels au sein des équipes de support interne',
        'Les modèles de prix, le plan géographique et les dépôts de brevets',
        'Le suivi comptable des notes de frais des commerciaux en déplacement',
        'L’inventaire matériel des postes informatiques amortis par le siège'
      ],
      answer: 1,
      exp: 'La page 15 liste cinq axes : secteur/métier, technologies, modèles de prix, plan géographique et brevets.',
      refutations: {
        '0': 'La planification interne des congés est une donnée RH opérationnelle étrangère aux axes de veille de la page 15.',
        '2': 'Le contrôle des notes de frais relève de la comptabilité interne, non des axes de veille technologique.',
        '3': 'L’inventaire du parc amorti est une gestion patrimoniale interne distincte des cinq axes externes cités en page 15.'
      },
      notions: ['concept.cycle-objectifs']
    },
    {
      stem: 'Quel exemple concret de base de brevets le support cite-t-il en page 16 ?',
      opts: [
        'Une encyclopédie participative généraliste ouverte à tout public',
        'Un réseau social grand public dédié au partage de courtes vidéos',
        'Un moteur de comparaison de tarifs hôteliers européens',
        'Espacenet, la base de l’Office européen des brevets'
      ],
      answer: 3,
      exp: 'La page 16 mentionne explicitement les bases de brevets, « comme celle de l’Office européen des brevets (Espacenet) ».',
      refutations: {
        '0': 'Une encyclopédie généraliste ne recense pas les dépôts officiels de brevets techniques.',
        '1': 'Un réseau social vidéo n’est pas une base de brevets citée à l’étape 2 de sélection des sources.',
        '2': 'Un comparateur tarifaire ne couvre ni la propriété industrielle ni les inventions brevetées.'
      },
      notions: ['concept.selection-sources']
    },
    {
      stem: 'Pourquoi la page 16 recommande-t-elle de baliser clairement son périmètre de recherche ?',
      opts: [
        'Pour interdire définitivement l’usage de toute publication scientifique ou conférence',
        'Extraire face à la masse d’informations les plus pertinentes et « actionnables »',
        'Limiter durablement toute la veille à un seul site web pendant l’année entière',
        'Augmenter au maximum le volume brut de pages enregistrées sans aucun filtre'
      ],
      answer: 1,
      exp: 'Face à la masse d’informations à traiter, baliser le périmètre permet d’extraire les données les plus pertinentes et « actionnables » (p. 16).',
      refutations: {
        '0': 'Au contraire, la page 16 cite explicitement les publications scientifiques et les conférences parmi les sources pertinentes.',
        '2': 'Baliser le périmètre ne signifie pas se limiter à une source unique, mais cibler les sources utiles aux objectifs.',
        '3': 'Accumuler un volume maximal sans filtre produit précisément la surcharge que le balisage cherche à éviter.'
      },
      notions: ['concept.selection-sources']
    },
    {
      stem: 'Laquelle de ces combinaisons regroupe uniquement des sources explicitement citées en page 16 ?',
      opts: [
        'Revues spécialisées, blogs d’experts, publications scientifiques, brevets et salons',
        'Rumeurs anonymes de forums, prospectus commerciaux et agendas personnels',
        'Uniquement les journaux télévisés du soir et discussions informelles de couloir',
        'Exclusivement les factures fournisseurs archivées et les bulletins de paie internes'
      ],
      answer: 0,
      exp: 'Ce sont les cinq familles de sources énumérées mot pour mot en page 16 du support.',
      refutations: {
        '1': 'Aucune de ces sources non vérifiées ou privées ne figure dans la liste méthodologique de la page 16.',
        '2': 'La page 16 privilégie des sources professionnelles et scientifiques ciblées, jamais les seules rumeurs ou journaux généralistes.',
        '3': 'Les pièces comptables ou bulletins de paie sont des documents de gestion interne, pas des sources de veille technologique.'
      },
      notions: ['concept.selection-sources']
    },
    {
      stem: 'Que précise la page 17 à propos de l’étape d’acquisition (« Les outils de veille ») ?',
      opts: [
        'La veille technologique exclut totalement Internet pour privilégier le papier',
        'Aucun paramétrage n’est utile car tous les outils rendent les mêmes résultats',
        'Elle repose surtout sur les outils web, optimisés par de bonnes configurations',
        'Un logiciel payant remplace automatiquement objectifs, analyse et restitution'
      ],
      answer: 2,
      exp: 'La page 17 indique que la veille s’appuie en majeure partie sur les outils du web et que quelques bonnes pratiques et configurations permettent de gagner en efficacité.',
      refutations: {
        '0': 'Le support affirme l’inverse : les outils du web forment la majeure partie du dispositif d’acquisition.',
        '1': 'Des configurations adaptées sont justement présentées comme le levier de gain d’efficacité.',
        '3': 'Les outils servent à l’acquisition (étape 3) et ne remplacent ni le cadrage stratégique ni l’analyse humaine.'
      },
      notions: ['concept.analyse-synthese']
    },
    {
      stem: 'D’après les pages 18 et 26, quelles trois opérations sont indispensables après avoir récolté des informations fiables et à jour ?',
      opts: [
        'Les imprimer en triple exemplaire, les archiver sans étiquette et les verrouiller',
        'Publier aussitôt les liens bruts sur un site public sans aucun commentaire interne',
        'Conserver les fichiers sans lecture pendant un an avant de relancer la collecte',
        'Trier, stocker et organiser ces informations pour les rendre exploitables'
      ],
      answer: 3,
      exp: 'Les pages 18 et 26 énoncent qu’il est essentiel de trier, stocker et organiser les informations pour les rendre exploitables.',
      refutations: {
        '0': 'Archiver sur papier sans classement empêche toute exploitation collective ou recherche ultérieure.',
        '1': 'Diffuser des informations brutes sans analyse ni protection ne répond à aucun besoin stratégique.',
        '2': 'Attendre un an fait perdre l’actualité des informations et bloque toute réactivité.'
      },
      notions: ['concept.analyse-synthese']
    },
    {
      stem: 'Quelle question fait partie des finalités stratégiques de l’analyse et de la synthèse (p. 18 et p. 26) ?',
      opts: [
        'Calculer le taux d’absentéisme mensuel des équipes de maintenance interne',
        'Évaluer le coût unitaire de renouvellement du parc d’imprimantes du siège',
        'Déterminer si le moment est opportun pour la R&D ou quels investissements mener',
        'Contrôler le respect des horaires de livraison des fournitures de bureau'
      ],
      answer: 2,
      exp: 'Les pages 18 et 26 citent la dynamique d’un secteur, les menaces, les opportunités, le lancement de R&D et les investissements.',
      refutations: {
        '0': 'L’absentéisme interne relève du pilotage des ressources humaines, pas de l’analyse de veille technologique.',
        '1': 'Le renouvellement courant de matériel bureautique ne figure pas parmi les questions stratégiques de la page 18.',
        '3': 'Le suivi logistique des fournitures de bureau est hors du périmètre de la veille technologique stratégique.'
      },
      notions: ['concept.analyse-synthese']
    },
    {
      stem: 'Selon la page 19, sur quels critères choisit-on comment diffuser les résultats d’une veille dans l’entreprise ?',
      opts: [
        'En adaptant les modalités et la fréquence aux besoins spécifiques de l’organisation',
        'Uniquement selon la préférence personnelle du veilleur, sans consulter les équipes',
        'En imposant obligatoirement une réunion générale quotidienne à toute l’entreprise',
        'En réservant systématiquement les résultats au seul service informatique interne'
      ],
      answer: 0,
      exp: 'La page 19 invite à se demander quelles sont les meilleures modalités et la fréquence la plus adaptée selon les besoins spécifiques de l’organisation.',
      refutations: {
        '1': 'Une restitution efficace dépend des besoins des destinataires, pas des habitudes isolées d’une seule personne.',
        '2': 'Une réunion quotidienne générale serait disproportionnée ; la fréquence doit rester adaptée aux besoins réels.',
        '3': 'La veille éclaire plusieurs services et décideurs (p. 5 et p. 19), jamais uniquement le service informatique.'
      },
      notions: ['concept.restitution-km']
    },
    {
      stem: 'Laquelle de ces modalités de transmission est citée en page 19 pour informer les décideurs ?',
      opts: [
        'Des discussions informelles improvisées sans aucun support de synthèse préparé',
        'L’envoi d’une archive brute contenant tous les liens collectés sans commentaire',
        'La suppression des analyses dès la fin de la collecte pour libérer l’espace disque',
        'Des présentations en présence des décideurs (avec synthèses ou revues de presse)'
      ],
      answer: 3,
      exp: 'La page 19 cite explicitement les présentations en présence des décideurs, aux côtés des réunions informatives, synthèses rédigées et revues de presse partagées.',
      refutations: {
        '0': 'Des échanges improvisés sans analyse formalisée ne garantissent ni rigueur ni mémorisation des arbitrages.',
        '1': 'Une liste brute de liens impose aux décideurs le travail de tri et de synthèse que le veilleur devait réaliser.',
        '2': 'Supprimer les analyses détruit la valeur de la démarche et interdit toute gestion des connaissances.'
      },
      notions: ['concept.restitution-km']
    },
    {
      stem: 'Quelles deux catégories d’outils collaboratifs la page 19 cite-t-elle pour gérer la collecte, le stockage et la transmission ?',
      opts: [
        'Les logiciels de facturation électronique et les progiciels de paie mensuelle',
        'Les outils de suivi de tickets incidents et les superviseurs de bande passante',
        'Les plateformes collaboratives et les outils de gestion des connaissances (KM)',
        'Les tableurs locaux non partagés et les sauvegardes individuelles hors réseau'
      ],
      answer: 2,
      exp: 'La page 19 recommande de se tourner vers des plateformes collaboratives et des outils de gestion des connaissances (knowledge management).',
      refutations: {
        '0': 'Les outils comptables et de paie ne gèrent pas le cycle collecte-stockage-transmission d’une veille d’entreprise.',
        '1': 'Les outils d’exploitation réseau surveillent des pannes techniques mais ne capitalisent pas des analyses de veille.',
        '3': 'Des fichiers isolés hors réseau bloquent le partage collectif et le stockage structuré.'
      },
      notions: ['concept.restitution-km']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez le cycle en cinq étapes (p. 14–19) : cadrage écrit, cinq sources clés et opérations de tri/analyse.' },
    { cls: 'mid', text: '50–69 % — Revoyez la différence entre collecter (étape 3) et trier/stocker/analyser (étape 4), ainsi que les quatre modalités de restitution.' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez les cinq questions stratégiques (p. 18, 26) et le rôle du knowledge management (p. 19).' },
    { cls: 'top', text: '≥ 95 % — Maîtrise acquise — passez au chapitre 3 « Outils de collecte et mise en place d’un dispositif de veille ».' }
  ],

  flashcards: [
    {
      q: 'Quelles sont les 5 étapes du cycle méthodologique de la veille (p. 14) ?',
      a: '1. But (objectifs) → 2. Sélection de la source → 3. Acquisition via les outils → 4. Synthèse / Analyse → 5. Restitution.'
    },
    {
      q: 'Quels 5 axes d’informations clés guident la définition des objectifs (p. 15) ?',
      a: 'Secteur/métier, technologies, modèles de prix, plan géographique et brevets — alignés sur les objectifs stratégiques prioritaires.'
    },
    {
      q: 'Quelles sont les 5 familles de sources pertinentes citées en page 16 ?',
      a: 'Revues spécialisées, articles et blogs d’experts, publications scientifiques, bases de brevets (ex. Espacenet de l’OEB), conférences et salons professionnels.'
    },
    {
      q: 'Quelles opérations rendent exploitable une collecte fiable, et quelles 5 questions éclaire l’analyse (p. 18, 26) ?',
      a: 'Opérations : trier, stocker, organiser. Questions : dynamique d’un secteur, menaces, opportunités, lancement de R&D, investissements.'
    },
    {
      q: 'Quelles sont les 4 modalités de restitution et les 2 familles d’outils collaboratifs citées en page 19 ?',
      a: 'Modalités : réunions informatives, présentations aux décideurs, synthèse rédigée à toute l’entreprise, revue de presse partagée. Outils : plateformes collaboratives et gestion des connaissances (knowledge management).'
    }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
