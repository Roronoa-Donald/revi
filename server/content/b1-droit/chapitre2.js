'use strict';

/**
 * Chapitre 2 du cours « Droit B1 » — Les sources et la hiérarchie des normes (gabarit V2).
 * Juridiction : Droit togolais — support « Introduction au Droit » (B1 IT, cdp MILILA 2026).
 * Correction de cohérence : l'abrogation (enseignée au Ch.5) n'est ni évoquée ni testée ici.
 */

const exercises = require('./chapitre2-exercices');

module.exports = {
  n: 2,
  template: 2,
  free: false,
  title: 'Les sources et la hiérarchie des normes',
  short: 'Sources & hiérarchie',
  toc: 'Sources directes (loi, coutume) et indirectes (jurisprudence, doctrine) ; naissance d’une loi ; pyramide des normes.',
  time: '≈ 2 h de travail',

  before: {
    prereqs: [
      {
        ref: 'Chapitre 1',
        notion: 'concept.regle-de-droit',
        text: 'Savoir reconnaître une règle de droit (générale, abstraite, obligatoire et coercitive) et la distinguer d’une mesure individuelle.'
      }
    ],
    why:
      'Sur un même chantier ou dans un même litige, plusieurs textes coexistent : la Constitution, un traité ratifié, une loi votée par le Parlement, un décret ou un arrêté municipal. ' +
      'Ce chapitre explique d’où viennent les règles de droit, à quel moment précis une loi devient obligatoire et quelle norme l’emporte en cas de conflit.'
  },

  objectives: [
    { text: 'Distinguer les sources directes (loi, coutume) des sources indirectes (jurisprudence, doctrine).', covers: ['dr-c2-e4', 'dr-c2-e1', 'dr-c2-q1', 'dr-c2-q2', 'dr-c2-q3', 'dr-c2-q4'] },
    { text: 'Ordonner les quatre étapes qui rendent une loi obligatoire (adoption, promulgation, publication, jour franc) et calculer sa date d’entrée en vigueur.', covers: ['dr-c2-e5', 'dr-c2-e2', 'dr-c2-q5', 'dr-c2-q6', 'dr-c2-q7'] },
    { text: 'Classer un texte dans les quatre blocs de la pyramide des normes et trancher un conflit entre deux normes.', covers: ['dr-c2-e6', 'dr-c2-e3', 'dr-c2-q8', 'dr-c2-q9', 'dr-c2-q10'] }
  ],

  blocks: [
    {
      title: 'Sources directes : la loi et la coutume',
      notions: ['concept.sources-directes'],
      explanation:
        '<p>Les <strong>sources directes</strong> créent directement la règle de droit qui s’impose au juge et aux citoyens. Le support en retient deux :</p>' +
        '<ul>' +
        '<li>La <strong>loi</strong> : texte écrit, général et obligatoire, adopté par le Parlement (l’Assemblée nationale) et promulgué par le Président de la République.</li>' +
        '<li>La <strong>coutume</strong> : règle non écrite née d’une pratique prolongée. Elle suppose deux éléments cumulatifs : un <strong>élément matériel</strong> (répétition constante et répandue d’un usage) et un <strong>élément psychologique</strong> (conviction collective que cette pratique est obligatoire).</li>' +
        '</ul>' +
        '<p>Dans un système juridique codifié, la <strong>loi l’emporte sur la coutume</strong> en cas de contradiction entre les deux.</p>',
      analogy:
        'Dans un atelier, la loi ressemble au manuel officiel affiché au mur par la direction ; la coutume ressemble à une habitude ancienne suivie par tous les artisans parce qu’ils la tiennent pour obligatoire. Si le manuel officiel contredit l’habitude, le manuel l’emporte.',
      worked: {
        title: 'Vérifier si une habitude constitue une coutume juridique',
        steps: [
          {
            label: 'Étape 1 — Tester l’élément matériel',
            before: 'Pratique : sur un marché, les commerçants ne dénigrent jamais la marchandise d’un confrère depuis des décennies.',
            after: 'L’usage est constant, ancien et répandu → élément matériel réuni.'
          },
          {
            label: 'Étape 2 — Tester l’élément psychologique',
            before: 'Question : les commerçants agissent-ils par simple politesse ou avec le sentiment d’une obligation ?',
            after: 'Ils tiennent la pratique pour obligatoire → élément psychologique réuni : c’est une coutume.'
          },
          {
            label: 'Étape 3 — Vérifier la compatibilité avec la loi',
            before: 'Situation : une loi votée par le Parlement contredit une coutume locale.',
            after: 'Dans un système codifié, le juge écarte la coutume contraire et applique la loi.'
          }
        ]
      },
      pitfall: {
        symptom: 'Qualifier de « coutume » une simple habitude de courtoisie ou une pratique isolée suivie par deux personnes seulement.',
        correction: 'Vérifiez toujours les deux éléments cumulatifs : répétition constante et répandue (matériel) ET sentiment d’obligation (psychologique).',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — les deux éléments de la coutume.'
      },
      mnemonic: 'Coutume = <strong>M + P</strong> : <strong>M</strong>atériel (répété) + <strong>P</strong>sychologique (tenu pour obligatoire).',
      practice: []
    },
    {
      title: 'Sources indirectes : jurisprudence et doctrine',
      notions: ['concept.sources-indirectes'],
      explanation:
        '<p>Les <strong>sources indirectes</strong> ne créent pas directement la loi, mais elles l’éclairent, l’interprètent et inspirent son évolution :</p>' +
        '<ul>' +
        '<li>La <strong>jurisprudence</strong> est l’ensemble des décisions concordantes rendues par les juridictions sur une question de droit. Elle interprète la loi et aide à combler ses silences quand un cas précis n’a pas été prévu mot pour mot.</li>' +
        '<li>La <strong>doctrine</strong> rassemble les opinions, ouvrages, chroniques et commentaires des juristes (professeurs de droit, auteurs). Elle influence le législateur et les juges mais ne s’impose jamais à eux.</li>' +
        '</ul>',
      analogy:
        'Si la loi est le texte d’une règle du jeu, la <strong>jurisprudence</strong> est le recueil des décisions concordantes rendues par les arbitres sur des actions délicates, et la <strong>doctrine</strong> correspond aux analyses publiées par les commentateurs spécialistes : utiles pour comprendre, mais jamais obligatoires pour l’arbitre.',
      worked: {
        title: 'Classer deux pièces d’un dossier entre jurisprudence et doctrine',
        steps: [
          {
            label: 'Étape 1 — Un arrêt de justice confirmant une condamnation pour dénigrement',
            before: 'Document : décision rendue par une juridiction sur un litige comparable.',
            after: 'Décision juridictionnelle → jurisprudence (source indirecte).'
          },
          {
            label: 'Étape 2 — La chronique d’un professeur de droit à Aného',
            before: 'Document : article d’analyse signé par un enseignant-chercheur.',
            after: 'Opinion d’un auteur juridique → doctrine (source indirecte, sans force obligatoire).'
          }
        ]
      },
      pitfall: {
        symptom: 'Placer la doctrine (ou une seule chronique de professeur) parmi les sources directes qui lient le juge.',
        correction: 'La doctrine éclaire et critique le droit, mais elle n’est jamais obligatoire ; elle reste une source indirecte, tout comme la jurisprudence.',
        source: 'Erreur récurrente aux évaluations d’introduction au droit.'
      },
      mnemonic: '<strong>Directes = L-C</strong> (Loi, Coutume : créent la règle) ; <strong>Indirectes = J-D</strong> (Jurisprudence, Doctrine : interprètent et inspirent).',
      practice: ['dr-c2-e4', 'dr-c2-e1']
    },
    {
      title: 'Le parcours d’une loi : adoption, promulgation, publication et jour franc',
      notions: ['concept.etablissement-loi'],
      explanation:
        '<p>Une loi ne devient pas obligatoire dès son dépôt. Selon le support (p. 25–27), elle traverse quatre étapes successives :</p>' +
        '<ol>' +
        '<li><strong>Élaboration et adoption</strong> : un texte initié par le gouvernement est un <em>projet de loi</em> ; initié par un ou plusieurs parlementaires (Députés ou Sénateurs), c’est une <em>proposition de loi</em>. Le texte est examiné puis voté par le <strong>Parlement (Assemblée nationale, Sénat)</strong> (support, p. 25).</li>' +
        '<li><strong>Promulgation</strong> : le <strong>Président de la République (Président du Conseil au Togo)</strong> reconnaît le texte adopté par le Parlement comme loi de la République et ordonne son exécution sur toute l’étendue du territoire national (support, p. 26).</li>' +
        '<li><strong>Publication</strong> : la nouvelle loi est portée à la connaissance des citoyens par son insertion au <strong>Journal officiel</strong> ou dans un journal d’annonces légales (support, p. 26).</li>' +
        '<li><strong>Jour franc</strong> : un délai de <strong>24 heures consécutives</strong> s’écoule à compter de la date de parution du Journal officiel. La loi entre définitivement en vigueur le lendemain du jour franc (support, p. 26–27).</li>' +
        '</ol>' +
        '<p>Exemple du support (p. 27) : parution au Journal officiel le <strong>03/09/2025</strong> → jour franc le <strong>04/09/2025</strong> → entrée en vigueur le <strong>05/09/2025</strong>. ' +
        'Passé ce délai, s’applique la maxime <strong>« nul n’est censé ignorer la loi »</strong> : chacun est supposé avoir pris connaissance de son existence.</p>',
      analogy:
        'C’est comme un nouveau règlement d’immeuble : les propriétaires le votent en réunion (adoption), le syndic le signe (promulgation), on l’affiche dans le hall (publication), puis on laisse une journée entière d’affichage (jour franc) avant de l’appliquer le lendemain.',
      worked: {
        title: 'Calculer la date d’entrée en vigueur d’une loi togolaise',
        steps: [
          {
            label: 'Étape 1 — Repérer la date utile',
            before: 'Loi adoptée le 01/09/2025, promulguée le 02/09/2025, parue au Journal officiel le 03/09/2025.',
            after: 'On ignore les dates d’adoption et de promulgation pour le décompte : le délai court à partir de la parution (03/09/2025).'
          },
          {
            label: 'Étape 2 — Poser le jour franc (24 heures)',
            before: 'Parution : 03/09/2025.',
            after: 'Le jour franc est le jour complet suivant : 04/09/2025.'
          },
          {
            label: 'Étape 3 — Lire la date d’entrée en vigueur',
            before: 'Jour franc : 04/09/2025.',
            after: 'Entrée en vigueur : 05/09/2025. À compter de cette date, nul n’est censé ignorer la loi.'
          }
        ]
      },
      pitfall: {
        symptom: 'Faire courir le jour franc à partir du vote au Parlement (Assemblée nationale, Sénat) ou de la promulgation.',
        correction: 'Tant qu’une loi n’est pas publiée au Journal officiel, les citoyens ne peuvent la connaître : le jour franc court toujours depuis la date de parution (support, p. 26–27).',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026), p. 25–27.'
      },
      mnemonic: '<strong>A-P-P-J</strong> : <strong>A</strong>doption (Parlement : Assemblée nationale, Sénat) → <strong>P</strong>romulgation (Président de la République / Président du Conseil) → <strong>P</strong>ublication (Journal officiel) → <strong>J</strong>our franc (24 h) → vigueur le lendemain.',
      practice: ['dr-c2-e5', 'dr-c2-e2']
    },
    {
      title: 'La pyramide et la hiérarchie des normes',
      notions: ['concept.hierarchie-normes'],
      explanation:
        '<p>Toutes les normes juridiques n’ont pas la même force. Elles sont ordonnées dans une <strong>hiérarchie des normes</strong> (pyramide) divisée en quatre blocs, du sommet vers la base :</p>' +
        '<ol>' +
        '<li><strong>Bloc de constitutionnalité</strong> (sommet) : la Constitution (au Togo, Constitution de la Ve République promulguée en 2024).</li>' +
        '<li><strong>Bloc de conventionnalité</strong> : les traités et accords internationaux ratifiés.</li>' +
        '<li><strong>Bloc de légalité</strong> : les lois organiques (qui organisent les pouvoirs publics, comme le statut de la HAAC), les lois ordinaires et les ordonnances.</li>' +
        '<li><strong>Bloc réglementaire</strong> (base) : les règlements pris par le pouvoir exécutif — <strong>décrets</strong> et <strong>arrêtés</strong>.</li>' +
        '</ol>' +
        '<p>Principe fondamental : chaque norme doit être <strong>conforme à la norme qui lui est supérieure</strong>. En cas de conflit entre deux textes de rangs différents, <strong>la norme supérieure l’emporte</strong>.</p>',
      analogy:
        'Imaginez une pyramide de quatre étages : l’étage supérieur fixe le cadre que tous les étages inférieurs doivent respecter. Si un arrêté municipal (rez-de-chaussée) contredit une loi (2e étage), le texte du rez-de-chaussée cède immédiatement devant celui du 2e étage.',
      worked: {
        title: 'Résoudre deux conflits de normes grâce à la pyramide',
        steps: [
          {
            label: 'Étape 1 — Conflit entre un décret et une loi ordinaire',
            before: 'Le décret est au bloc réglementaire (rang 4) ; la loi est au bloc de légalité (rang 3).',
            after: 'Le bloc de légalité est supérieur au bloc réglementaire → la loi l’emporte.'
          },
          {
            label: 'Étape 2 — Conflit entre une loi et un traité international ratifié',
            before: 'La loi est au bloc de légalité (rang 3) ; le traité ratifié est au bloc de conventionnalité (rang 2).',
            after: 'Le bloc de conventionnalité est supérieur au bloc de légalité → le traité l’emporte.'
          },
          {
            label: 'Étape 3 — Conflit entre un traité et la Constitution',
            before: 'La Constitution est au sommet (bloc de constitutionnalité, rang 1).',
            after: 'Aucune norme inférieure ne peut contredire le sommet → la Constitution l’emporte.'
          }
        ]
      },
      pitfall: {
        symptom: 'Placer un décret au-dessus de la loi, ou placer les traités internationaux au-dessus de la Constitution.',
        correction: 'Retenez l’ordre strict du sommet à la base : Constitution > Traités ratifiés > Lois > Règlements (décrets, arrêtés).',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — pyramide des normes.'
      },
      mnemonic: '<strong>C-T-L-R</strong> du haut vers le bas : <strong>C</strong>onstitution, <strong>T</strong>raités, <strong>L</strong>ois, <strong>R</strong>èglements (décrets et arrêtés).',
      practice: ['dr-c2-e6', 'dr-c2-e3']
    }
  ],

  memo: [
    { notion: 'Sources directes', line: 'Créent la règle obligatoire : la loi (écrite, Parlement) et la coutume (usage matériel + croyance obligatoire).', example: 'En conflit, la loi prime sur la coutume' },
    { notion: 'Sources indirectes', line: 'Interprètent et inspirent sans créer la loi : jurisprudence (décisions concordantes) et doctrine (écrits des juristes).', example: 'Arrêt de justice ; chronique d’un professeur' },
    { notion: 'Établissement d’une loi', line: 'Adoption (Parlement) → Promulgation (Président) → Publication (Journal officiel) → Jour franc (24 h).', example: 'Parution 03/09 → jour franc 04/09 → vigueur 05/09' },
    { notion: 'Maxime d’opposabilité', line: 'Passé le jour franc, « nul n’est censé ignorer la loi ».', example: 'L’ignorance invoquée après vigueur est irrecevable' },
    { notion: 'Bloc de constitutionnalité', line: 'Sommet de la pyramide : la Constitution (Togo : Ve République, 2024).', example: 'Prime sur traités, lois et règlements' },
    { notion: 'Bloc de conventionnalité', line: 'Traités et accords internationaux ratifiés.', example: 'Au-dessous de la Constitution, au-dessus des lois' },
    { notion: 'Bloc de légalité', line: 'Lois organiques (ex. HAAC), lois ordinaires et ordonnances.', example: 'Au-dessus du bloc réglementaire' },
    { notion: 'Bloc réglementaire', line: 'Textes pris par le pouvoir exécutif : décrets et arrêtés.', example: 'Doivent respecter lois, traités et Constitution' }
  ],

  qcm: [
    {
      id: 'dr-c2-q1',
      stem: 'Quelles sont les deux sources directes du droit retenues dans le cours ?',
      opts: [
        'La jurisprudence et la doctrine, car elles commentent et publient les jugements.',
        'La loi et la coutume, qui créent directement des règles juridiques.',
        'Les arrêtés municipaux et les chroniques de professeurs d’université.',
        'Les décrets présidentiels et les avis consultatifs des associations.'
      ],
      answer: 1,
      exp: 'La loi (texte voté et promulgué) et la coutume (pratique constante tenue pour obligatoire) sont les deux sources directes.',
      refutations: {
        '0': 'Jurisprudence et doctrine sont des sources indirectes : elles interprètent et inspirent.',
        '2': 'Les chroniques de professeurs relèvent de la doctrine (source indirecte).',
        '3': 'Les avis consultatifs d’associations ne créent pas de règle de droit obligatoire.'
      },
      notions: ['concept.sources-directes']
    },
    {
      id: 'dr-c2-q2',
      stem: 'Quels deux éléments cumulatifs caractérisent une coutume juridique ?',
      opts: [
        'Élément matériel (usage constant) et élément psychologique (obligation).',
        'Un vote majoritaire à l’Assemblée nationale suivi d’une publication au Journal officiel.',
        'Une décision prise par un maire accompagnée d’une chronique de professeur de droit.',
        'Une simple habitude de politesse adoptée ponctuellement par une seule famille.'
      ],
      answer: 0,
      exp: 'La coutume exige à la fois la répétition prolongée (élément matériel) et le sentiment collectif d’obligation (élément psychologique).',
      refutations: {
        '1': 'Vote parlementaire et publication au Journal officiel caractérisent la loi écrite, pas la coutume.',
        '2': 'Arrêté municipal et doctrine sont des notions distinctes de la coutume.',
        '3': 'Une habitude familiale ponctuelle de simple politesse manque de généralité et de caractère obligatoire.'
      },
      notions: ['concept.sources-directes']
    },
    {
      id: 'dr-c2-q3',
      stem: 'Dans un système juridique codifié, quelle source le juge applique-t-il si une coutume locale contredit une loi en vigueur ?',
      opts: [
        'La coutume locale, parce qu’elle est généralement plus ancienne que la loi écrite.',
        'L’opinion majoritaire des auteurs de doctrine publiée la même année.',
        'La loi, qui l’emporte sur la coutume en cas de conflit.',
        'Aucune des deux : le juge renvoie automatiquement le dossier au Parlement.'
      ],
      answer: 2,
      exp: 'En cas de conflit entre la loi et la coutume dans un système codifié, la loi prévaut.',
      refutations: {
        '0': 'L’ancienneté d’un usage ne lui permet pas d’écarter une loi contraire.',
        '1': 'La doctrine est une source indirecte qui ne s’impose pas au juge.',
        '3': 'Le juge tranche le conflit en appliquant la règle prioritaire : la loi.'
      },
      notions: ['concept.sources-directes']
    },
    {
      id: 'dr-c2-q4',
      stem: 'Comment le cours définit-il la doctrine et son autorité devant le juge ?',
      opts: [
        'Un ensemble de décisions de justice qui s’imposent obligatoirement à tous les juges.',
        'Une catégorie particulière de lois organiques réservées aux universités.',
        'Un traité international ratifié qui prime immédiatement sur les lois ordinaires.',
        'Les opinions et écrits des juristes, source indirecte qui influence sans s’imposer.'
      ],
      answer: 3,
      exp: 'La doctrine rassemble les analyses des juristes : elle éclaire et inspire le droit mais ne lie pas le juge.',
      refutations: {
        '0': 'L’ensemble des décisions concordantes des juridictions s’appelle la jurisprudence, pas la doctrine.',
        '1': 'Les lois organiques sont votées par le Parlement pour organiser les pouvoirs publics.',
        '2': 'Les traités internationaux relèvent du bloc de conventionnalité, pas de la doctrine.'
      },
      notions: ['concept.sources-indirectes']
    },
    {
      id: 'dr-c2-q5',
      stem: 'Dans le parcours d’une loi (support, p. 26), quel acte est accompli par le Président de la République (Président du Conseil au Togo) après le vote du Parlement ?',
      opts: [
        'La promulgation, qui reconnaît la loi votée et ordonne son exécution.',
        'L’adoption, qui consiste à débattre et voter les articles de la loi.',
        'La jurisprudence, qui consiste à trancher les premiers litiges sur le texte.',
        'La coutume, qui transforme la loi écrite en usage oral non publié.'
      ],
      answer: 0,
      exp: 'Le Parlement (Assemblée nationale, Sénat) adopte la loi ; le Président de la République (Président du Conseil au Togo) la promulgue ; le Journal officiel la publie (support, p. 25–26).',
      refutations: {
        '1': 'L’adoption est l’acte du Parlement (Assemblée nationale, Sénat), pas de l’autorité de promulgation.',
        '2': 'La jurisprudence émane des juridictions saisies de litiges, non de la promulgation.',
        '3': 'La coutume est une pratique non écrite, distincte du processus législatif.'
      },
      notions: ['concept.etablissement-loi']
    },
    {
      id: 'dr-c2-q6',
      stem: 'Une loi est adoptée le 1er septembre, promulguée le 2 septembre et paraît au Journal officiel le 3 septembre 2025. À quelle date entre-t-elle en vigueur ?',
      opts: [
        'Dès le 2 septembre 2025, au jour de la signature de promulgation.',
        'Aussitôt le 3 septembre 2025, au moment même de son impression officielle.',
        'Le 5 septembre 2025, après l’écoulement du jour franc du 4 septembre.',
        'Seulement le 10 septembre 2025, après une semaine de consultation publique.'
      ],
      answer: 2,
      exp: 'Le jour franc dure 24 heures après la parution (04/09) ; la loi entre en vigueur le lendemain (05/09).',
      refutations: {
        '0': 'La promulgation ne déclenche pas le jour franc : la publication au Journal officiel est indispensable.',
        '1': 'Le jour de parution (03/09) doit être suivi d’un délai de 24 heures (le jour franc du 04/09).',
        '3': 'Le support fixe le délai à un jour franc (24 heures), et non à une semaine.'
      },
      notions: ['concept.etablissement-loi']
    },
    {
      id: 'dr-c2-q7',
      stem: 'Que signifie la maxime « nul n’est censé ignorer la loi » après l’écoulement du jour franc ?',
      opts: [
        'Chaque citoyen doit réussir un examen annuel sur le Journal officiel.',
        'Chacun est réputé connaître la loi et ne peut invoquer son ignorance.',
        'Seuls les avocats et les juges sont tenus de respecter les lois récemment publiées.',
        'Une loi nouvelle ne peut jamais être appliquée tant que le citoyen ne l’a pas signée.'
      ],
      answer: 1,
      exp: 'Passé le jour franc, la loi est opposable à tous : invoquer son ignorance ne dispense pas de la respecter.',
      refutations: {
        '0': 'La maxime est une présomption juridique de connaissance, pas un contrôle scolaire.',
        '2': 'La loi est générale et s’applique à tous les citoyens, pas uniquement aux professionnels du droit.',
        '3': 'L’entrée en vigueur résulte de la publication et du jour franc, jamais d’une signature individuelle.'
      },
      notions: ['concept.etablissement-loi']
    },
    {
      id: 'dr-c2-q8',
      stem: 'Quel ordre respecte exactement la pyramide des normes, du sommet vers la base ?',
      opts: [
        'Traités internationaux, puis Constitution, puis lois, puis décrets et arrêtés.',
        'Au sommet la Constitution, puis les lois, puis les traités, puis les règlements.',
        'Lois ordinaires, puis Constitution, puis décrets, puis traités internationaux.',
        'Constitution, puis traités ratifiés, puis lois, puis règlements (décrets et arrêtés).'
      ],
      answer: 3,
      exp: 'L’ordre descendant est C-T-L-R : Constitution > Traités ratifiés > Lois > Règlements (décrets, arrêtés).',
      refutations: {
        '0': 'La Constitution occupe le sommet absolu de la pyramide, au-dessus des traités.',
        '1': 'Les traités ratifiés (bloc de conventionnalité) se situent au-dessus des lois.',
        '2': 'Les lois ordinaires ne dominent ni la Constitution ni les traités ratifiés.'
      },
      notions: ['concept.hierarchie-normes']
    },
    {
      id: 'dr-c2-q9',
      stem: 'Dans quel bloc de la hiérarchie des normes se rangent une loi organique (ex. statut de la HAAC) et une loi ordinaire ?',
      opts: [
        'Au bloc de légalité, sous les traités et au-dessus des règlements.',
        'Parmi les actes du bloc réglementaire, avec les décrets et les arrêtés.',
        'Tout au sommet, au sein du bloc de constitutionnalité avec la Constitution.',
        'Du côté du bloc de conventionnalité, réservé aux traités internationaux.'
      ],
      answer: 0,
      exp: 'Lois organiques, lois ordinaires et ordonnances composent le bloc de légalité.',
      refutations: {
        '1': 'Le bloc réglementaire regroupe les décrets et arrêtés du pouvoir exécutif.',
        '2': 'Le bloc de constitutionnalité constitue le sommet (la Constitution elle-même).',
        '3': 'Le bloc de conventionnalité rassemble les traités et accords internationaux ratifiés.'
      },
      notions: ['concept.hierarchie-normes']
    },
    {
      id: 'dr-c2-q10',
      stem: 'Un arrêté municipal interdit une activité qu’une loi ordinaire en vigueur autorise expressément. Comment résoudre ce conflit ?',
      opts: [
        'L’arrêté municipal l’emporte parce qu’il est plus proche du terrain local.',
        'La loi ordinaire l’emporte parce que le bloc de légalité est supérieur au bloc réglementaire.',
        'Les deux textes s’annulent mutuellement et aucune règle ne s’applique plus.',
        'C’est la doctrine universitaire qui choisit librement lequel des deux textes appliquer.'
      ],
      answer: 1,
      exp: 'En cas de conflit entre deux normes, la norme supérieure l’emporte : la loi (bloc de légalité) prime sur l’arrêté (bloc réglementaire).',
      refutations: {
        '0': 'La proximité géographique ne renverse jamais la hiérarchie des normes.',
        '2': 'Un texte inférieur contraire n’annule pas la norme supérieure : c’est la norme supérieure qui prévaut.',
        '3': 'La doctrine est une source indirecte et ne tranche pas les conflits de normes.'
      },
      notions: ['concept.hierarchie-normes']
    }
  ],

  flashcards: [
    { q: 'Quelles sont les sources directes et indirectes du droit ?', a: 'Sources directes : loi et coutume. Sources indirectes : jurisprudence (décisions concordantes des juges) et doctrine (écrits des juristes).' },
    { q: 'Quels deux éléments constituent la coutume ?', a: 'Un élément matériel (pratique constante et répandue) et un élément psychologique (croyance en son caractère obligatoire). En conflit, la loi prime.' },
    { q: 'Quelles sont les quatre étapes d’établissement d’une loi (A-P-P-J) ?', a: 'Adoption (Parlement), promulgation (Président), publication (Journal officiel), jour franc (24 h après la parution), puis entrée en vigueur le lendemain.' },
    { q: 'Quel est l’ordre des quatre blocs de la pyramide des normes ?', a: '1. Constitution (constitutionnalité) > 2. Traités ratifiés (conventionnalité) > 3. Lois organiques, ordinaires, ordonnances (légalité) > 4. Décrets et arrêtés (réglementaire).' },
    { q: 'Que fait-on si un décret contredit une loi ?', a: 'La loi l’emporte : chaque norme doit être conforme à celle qui lui est supérieure dans la hiérarchie.' }
  ],

  exercises
};
