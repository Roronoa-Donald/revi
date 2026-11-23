'use strict';

/**
 * Chapitre 4 du cours « Droit B1 » — La personnalité juridique (gabarit V2).
 * Juridiction : Droit togolais — support « Introduction au Droit » (B1 IT, cdp MILILA 2026).
 * Révisé après relecture A.6 : exemples résolus entièrement distincts des études de cas,
 * retrait de « sauf faute détachable », amorces QCM distinctes et ordre non cyclique.
 */

const exercises = require('./chapitre4-exercices');

module.exports = {
  n: 4,
  template: 2,
  free: false,
  title: 'La personnalité juridique',
  short: 'Personnalité juridique',
  toc: 'Personnes physiques et personnes morales ; naissance, décès, enfant simplement conçu ; absence et disparition.',
  time: '≈ 2 h de travail',

  before: {
    prereqs: [
      {
        ref: 'Chapitre 1',
        notion: 'concept.droits-subjectifs',
        text: 'Savoir que les droits subjectifs sont des prérogatives reconnues à un sujet de droit.'
      },
      {
        ref: 'Chapitre 1',
        notion: 'concept.branches-du-droit',
        text: 'Distinguer droit public et droit privé pour classer les personnes morales.'
      }
    ],
    why:
      'Lorsqu’une succession s’ouvre alors qu’un enfant est encore à naître, qu’un cousin n’a plus donné signe de vie depuis six ans et qu’un oncle a disparu en mer, qui peut hériter ? Et lorsqu’une société signe un bail, qui s’engage : la société ou son gérant personnellement ? ' +
      'Tout repose sur une notion centrale : la personnalité juridique.'
  },

  objectives: [
    { text: 'Définir la personnalité juridique et dater son point de départ (naissance) et sa fin (décès) pour les personnes physiques.', covers: ['dr-c4-e4', 'dr-c4-e2', 'dr-c4-q1', 'dr-c4-q2', 'dr-c4-q3'] },
    { text: 'Appliquer l’exception de l’enfant simplement conçu dans un litige successoral ou d’assurance.', covers: ['dr-c4-e4', 'dr-c4-e3', 'dr-c4-q4', 'dr-c4-q5'] },
    { text: 'Distinguer l’absence (sans nouvelles 5 ans) de la disparition (corps introuvable, décès probable).', covers: ['dr-c4-e5', 'dr-c4-e2', 'dr-c4-q6', 'dr-c4-q7'] },
    { text: 'Classer les personnes morales entre droit public et droit privé et expliquer l’autonomie de leur patrimoine.', covers: ['dr-c4-e6', 'dr-c4-e1', 'dr-c4-q8', 'dr-c4-q9', 'dr-c4-q10'] }
  ],

  blocks: [
    {
      title: 'La personnalité juridique et les personnes physiques',
      notions: ['concept.personnalite-juridique'],
      explanation:
        '<p>La <strong>personnalité juridique</strong> est l’<strong>aptitude à être titulaire de droits et soumis à des obligations</strong>. ' +
        'Elle est reconnue à deux catégories de sujets de droit : les <strong>personnes physiques</strong> (tout être humain) et les <strong>personnes morales</strong> (les groupements reconnus par la loi).</p>' +
        '<p>Pour la <strong>personne physique</strong>, la personnalité juridique s’acquiert à la <strong>naissance</strong> (à condition que l’enfant naisse <em>vivant et viable</em> : un enfant né sans vie n’acquiert pas la personnalité juridique) et se perd au <strong>décès</strong>. ' +
        'Elle ne dépend donc pas de la majorité : un nouveau-né a déjà la personnalité juridique.</p>',
      analogy:
        'Imaginez la personnalité juridique comme une « carte d’existence juridique » ouverte automatiquement le jour de la naissance vivante et viable et clôturée au décès : elle permet déjà d’être propriétaire ou héritier bien avant l’âge de 18 ans.',
      worked: {
        title: 'Dater le début et la fin de la personnalité à Dapaong',
        steps: [
          {
            label: 'Étape 1 — Naissance d’un enfant vivant et viable',
            before: 'Une fille naît vivante et viable à la clinique de Dapaong le 14 août 2024.',
            after: 'Sa personnalité juridique commence dès sa naissance : le 14/08/2024 (sans attendre ses 18 ans).'
          },
          {
            label: 'Étape 2 — Décès d’une aïeule',
            before: 'La grand-mère décède à l’hôpital régional le 22 novembre 2024.',
            after: 'Sa personnalité juridique prend fin à son décès : le 22/11/2024.'
          }
        ]
      },
      pitfall: {
        symptom: 'Croire que la personnalité juridique s’acquiert seulement à la majorité (18 ans).',
        correction: 'La personnalité juridique naît avec l’être humain dès la naissance vivante et viable ; c’est seulement l’exercice autonome de certains actes qui attend la majorité (vu au chapitre 6).',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — point de départ de la personnalité.'
      },
      mnemonic: '<strong>N-D</strong> : <strong>N</strong>aissance (vivante et viable) → début ; <strong>D</strong>écès → fin.',
      practice: []
    },
    {
      title: 'L’exception de l’enfant simplement conçu',
      notions: ['concept.enfant-concu'],
      explanation:
        '<p>Par exception au principe de la naissance, le point de départ de la personnalité juridique peut être repoussé à la <strong>date présumée de la conception</strong>, mais uniquement <strong>dans l’intérêt de l’enfant</strong> et à condition qu’il naisse ensuite <em>vivant et viable</em>.</p>' +
        '<p>Cas type du support : un père décède alors que son épouse est enceinte. La loi admet que l’<strong>enfant simplement conçu</strong> possédait déjà la personnalité juridique dès sa conception afin de <strong>recueillir la succession</strong> de son père ou de <strong>bénéficier d’une assurance</strong> contractée par celui-ci.</p>' +
        '<p>Cette exception ne joue jamais contre l’enfant (elle est strictement limitée à son intérêt).</p>',
      analogy:
        'C’est comme garder une chaise réservée autour de la table familiale pour un bébé déjà attendu : s’il naît vivant et viable, sa part d’héritage lui a été réservée depuis sa conception.',
      worked: {
        title: 'Résoudre un partage d’héritage à Tsévié avec un enfant à naître',
        steps: [
          {
            label: 'Étape 1 — Vérifier la date de conception par rapport au décès',
            before: 'Un agriculteur de Tsévié décède en mars 2024 en laissant deux enfants majeurs et un bébé conçu en novembre 2023, né vivant et viable en juillet 2024.',
            after: 'L’enfant était déjà conçu avant le décès de son père et est né vivant et viable.'
          },
          {
            label: 'Étape 2 — Vérifier l’intérêt de l’enfant et répartir la part des enfants',
            before: 'Recueillir sa part dans la masse de 15 000 000 FCFA revenant aux enfants est-il dans son intérêt ? Oui.',
            after: 'Sa personnalité remonte à la conception pour cette succession : la masse est partagée en trois parts égales de 5 000 000 FCFA.'
          }
        ]
      },
      pitfall: {
        symptom: 'Affirmer que l’enfant simplement conçu a la personnalité juridique dans tous les cas, même s’il naît sans vie ou contre son intérêt.',
        correction: 'Deux verrous cumulatifs : l’exception joue uniquement <strong>dans l’intérêt de l’enfant</strong> (succession, assurance) et à condition qu’il <strong>naisse vivant et viable</strong>.',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — exception de l’enfant simplement conçu.'
      },
      mnemonic: 'Conception = <strong>2 verrous</strong> : dans son <strong>Intérêt</strong> + né <strong>Vivant et viable</strong>.',
      practice: ['dr-c4-e4', 'dr-c4-e3']
    },
    {
      title: 'Quand le décès est incertain : absence et disparition',
      notions: ['concept.absence-disparition'],
      explanation:
        '<p>Lorsque le décès ne peut pas être constaté directement, le code civil distingue deux situations bien différentes :</p>' +
        '<ul>' +
        '<li>L’<strong>absence</strong> : la personne a quitté son domicile et est restée <strong>sans nouvelles pendant un délai relativement long (05 ans)</strong> (support « Introduction au Droit », p. 47), sans qu’on sache si elle est vivante ou morte. C’est une <strong>situation d’attente</strong> : sa personnalité juridique subsiste jusqu’à la déclaration d’absence.</li>' +
        '<li>La <strong>disparition</strong> : le corps n’a pu être retrouvé, mais le <strong>décès est probable</strong> au regard des circonstances accidentelles (naufrage, accident d’avion). Elle ouvre la voie à une <strong>présomption de décès</strong>.</li>' +
        '</ul>',
      analogy:
        'Un voyageur parti travailler à l’étranger qui ne donne plus de nouvelles depuis longtemps laisse un doute total (il peut vivre ailleurs : c’est l’<strong>absence</strong>). Un passager pris dans un accident aérien en mer sans que le corps soit retrouvé rend le décès hautement probable (c’est la <strong>disparition</strong>).',
      worked: {
        title: 'Qualifier deux cas d’incertitude à Kpalimé',
        steps: [
          {
            label: 'Étape 1 — Frère parti au Ghana sans nouvelles depuis sept ans',
            before: 'Aucune circonstance accidentelle connue ; délai supérieur à 5 ans sans nouvelles.',
            after: 'Décès incertain, situation d’attente → absence.'
          },
          {
            label: 'Étape 2 — Technicien à bord d’un avion écrasé dont le corps reste introuvable',
            before: 'Corps introuvable, mais circonstance accidentelle rendant le décès probable.',
            after: 'Présomption de décès probable → disparition.'
          }
        ]
      },
      pitfall: {
        symptom: 'Employer « disparition » au sens courant du langage quotidien pour quelqu’un qui a simplement quitté son domicile sans donner de nouvelles.',
        correction: 'En droit, « sans nouvelles sans accident » (5 ans) = <strong>absence</strong> ; « corps introuvable + accident rendant le décès probable » = <strong>disparition</strong>.',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026), p. 47 — absence (05 ans) vs disparition.'
      },
      mnemonic: '<strong>A = Attente</strong> (Absence : sans nouvelles 5 ans, doute) ; <strong>D = Décès probable</strong> (Disparition : naufrage, crash, corps introuvable).',
      practice: ['dr-c4-e5', 'dr-c4-e2']
    },
    {
      title: 'Les personnes morales : droit public, droit privé et patrimoine propre',
      notions: ['concept.personnes-morales'],
      explanation:
        '<p>La <strong>personne morale</strong> est tout groupement d’individus pourvu d’une possibilité d’expression collective pour la défense d’intérêts licites, dignes d’être reconnus et protégés par la loi. On distingue deux familles :</p>' +
        '<ul>' +
        '<li><strong>Personnes morales de droit public</strong> : régies par le droit public — l’État, les collectivités publiques (communes), les établissements publics (par exemple une université publique).</li>' +
        '<li><strong>Personnes morales de droit privé</strong> : régies par le droit privé — les sociétés commerciales (ex. SARL), les entreprises privées, les associations à caractère désintéressé (même déclarées en préfecture ou reconnues d’utilité publique) et les fondations.</li>' +
        '</ul>' +
        '<p>Effet majeur : la personne morale dispose de son <strong>patrimoine propre, distinct de celui de ses membres</strong>. Elle contracte, possède et plaide en son propre nom : un contrat régulier signé au nom de la société engage la société elle-même sur son patrimoine propre, et non personnellement son gérant.</p>',
      analogy:
        'Une société SARL a sa propre caisse, son propre nom et son propre compte en banque, séparés du portefeuille personnel de son fondateur : si la société achète un camion, c’est la société qui est propriétaire et débitrice.',
      worked: {
        title: 'Classer quatre parties devant le tribunal d’Atakpamé',
        steps: [
          {
            label: 'Étape 1 — Une couturière agissant en son nom personnel',
            before: 'Mme Dede Mensah, être humain.',
            after: 'Personne physique.'
          },
          {
            label: 'Étape 2 — Le ministère de l’Agriculture',
            before: 'Service de l’État régi par le droit public.',
            after: 'Personne morale de droit public.'
          },
          {
            label: 'Étape 3 — Une coopérative commerciale privée et une fondation culturelle',
            before: 'Deux groupements privés disposant de leur propre patrimoine.',
            after: 'Deux personnes morales de droit privé.'
          }
        ]
      },
      pitfall: {
        symptom: 'Classer une association parmi les personnes morales de droit public parce qu’elle est déclarée en préfecture ou reconnue d’utilité publique.',
        correction: 'Une association reste toujours une personne morale de <strong>droit privé</strong>, même déclarée en préfecture ou reconnue d’utilité publique.',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — classification des personnes morales.'
      },
      mnemonic: '<strong>E-C-É = Public</strong> (État, Collectivités, Établissements publics) ; <strong>S-A-F = Privé</strong> (Sociétés, Associations, Fondations).',
      practice: ['dr-c4-e6', 'dr-c4-e1']
    }
  ],

  memo: [
    { notion: 'Personnalité juridique', line: 'Aptitude à être titulaire de droits et soumis à des obligations.', example: 'Reconnue aux personnes physiques et morales' },
    { notion: 'Personne physique', line: 'Tout être humain : acquise à la naissance (vivante et viable), perdue au décès.', example: 'Un enfant né sans vie n’en a pas' },
    { notion: 'Enfant simplement conçu', line: 'Exception : personnalité remontée à la conception, uniquement dans son intérêt et s’il naît vivant et viable.', example: 'Succession ou assurance du père décédé' },
    { notion: 'Absence', line: 'Personne partie sans nouvelles pendant un long délai (5 ans) : situation d’attente, décès incertain.', example: 'Personnalité subsiste jusqu’à la déclaration d’absence' },
    { notion: 'Disparition', line: 'Corps introuvable mais décès probable vu les circonstances accidentelles.', example: 'Naufrage, accident d’avion → présomption de décès' },
    { notion: 'Personne morale publique', line: 'Collectivités publiques et établissements publics régis par le droit public.', example: 'État, commune du Golfe 1, Université publique' },
    { notion: 'Personne morale privée', line: 'Groupements régis par le droit privé.', example: 'Société commerciale (SARL), association, fondation' },
    { notion: 'Patrimoine propre', line: 'La personne morale a un patrimoine distinct de celui de ses membres.', example: 'Elle contracte et plaide en son nom' }
  ],

  qcm: [
    {
      id: 'dr-c4-q1',
      stem: 'Comment le cours définit-il exactement la personnalité juridique ?',
      opts: [
        'La possession d’une carte d’identité nationale délivrée à dix-huit ans.',
        'L’aptitude à être titulaire de droits et soumis à des obligations.',
        'Le droit réservé aux majeurs de voter aux élections nationales.',
        'Une réputation morale reconnue à un commerçant sur son marché.'
      ],
      answer: 1,
      exp: 'Définition du support : la personnalité juridique est l’aptitude à être titulaire de droits et soumis à des obligations.',
      refutations: {
        '0': 'Un document administratif d’identité prouve l’état civil mais ne crée pas la personnalité juridique.',
        '2': 'Le droit de vote est un droit subjectif lié à la majorité, non la définition de la personnalité juridique.',
        '3': 'La réputation morale n’est pas l’aptitude juridique à détenir des droits et obligations.'
      },
      notions: ['concept.personnalite-juridique']
    },
    {
      id: 'dr-c4-q2',
      stem: 'À quel moment la personne physique acquiert-elle en principe la personnalité juridique ?',
      opts: [
        'Au jour de son dix-huitième anniversaire, date de la majorité légale.',
        'Lors de l’ouverture de son premier compte bancaire personnel.',
        'À la naissance, à condition que l’enfant naisse vivant et viable.',
        'Dès qu’elle signe son premier contrat de travail ou de bail.'
      ],
      answer: 2,
      exp: 'En principe, la personnalité juridique s’acquiert à la naissance vivante et viable (un enfant né sans vie n’en a pas).',
      refutations: {
        '0': 'Un nouveau-né possède déjà la personnalité juridique sans attendre la majorité.',
        '1': 'Un compte bancaire suppose déjà la personnalité juridique et ne la fait pas naître.',
        '3': 'La personnalité juridique précède largement la signature des premiers contrats.'
      },
      notions: ['concept.personnalite-juridique']
    },
    {
      id: 'dr-c4-q3',
      stem: 'Quel événement met normalement fin à la personnalité juridique d’une personne physique ?',
      opts: [
        'Le décès de la personne physique.',
        'Son déménagement durable hors de sa commune d’origine.',
        'La dissolution du mariage prononcée par un tribunal.',
        'Une perte d’emploi salarié dans une entreprise privée.'
      ],
      answer: 0,
      exp: 'Pour la personne physique, la personnalité juridique commence à la naissance et s’éteint au décès.',
      refutations: {
        '1': 'Changer de domicile ne retire aucunement la personnalité juridique.',
        '2': 'Le divorce modifie le lien matrimonial, pas la personnalité juridique des époux.',
        '3': 'La perte d’emploi ne fait pas disparaître l’aptitude à avoir des droits et obligations.'
      },
      notions: ['concept.personnalite-juridique']
    },
    {
      id: 'dr-c4-q4',
      stem: 'Dans quelles conditions la personnalité d’un enfant simplement conçu peut-elle remonter à la date présumée de sa conception ?',
      opts: [
        'Toujours, même contre son intérêt et même s’il naît sans vie.',
        'Seulement si le père a rédigé un arrêté municipal avant son décès.',
        'Après que l’enfant a atteint l’âge de cinq ans révolus.',
        'Dans son intérêt (succession, assurance) et s’il naît vivant et viable.'
      ],
      answer: 3,
      exp: 'L’exception de l’enfant simplement conçu joue seulement dans son intérêt et à condition qu’il naisse vivant et viable.',
      refutations: {
        '0': 'Un enfant né sans vie n’acquiert jamais la personnalité, et l’exception ne joue que dans son intérêt.',
        '1': 'Un père particulier ne prend pas d’arrêté municipal ; l’exception vient directement de la loi.',
        '2': 'L’exception s’applique dès la naissance vivante et viable, sans attendre cinq ans.'
      },
      notions: ['concept.enfant-concu']
    },
    {
      id: 'dr-c4-q5',
      stem: 'Un père décède en mars en laissant deux enfants majeurs et un bébé conçu quatre mois plus tôt, qui naît vivant et viable en juillet. Que se passe-t-il pour la succession ?',
      opts: [
        'Les deux enfants majeurs se partagent seuls l’intégralité de la succession.',
        'Toute la succession reste bloquée cinq ans comme en cas d’absence.',
        'L’enfant né en juillet recueille bien sa part avec ses deux aînés.',
        'La commune recueille automatiquement l’ensemble de l’héritage.'
      ],
      answer: 2,
      exp: 'Conçu avant le décès et né vivant et viable, l’enfant bénéficie de l’exception dans son intérêt et vient au partage avec ses aînés.',
      refutations: {
        '0': 'Écarter un enfant déjà conçu au décès viole l’exception prévue dans son intérêt.',
        '1': 'L’absence concerne une personne partie sans nouvelles, pas un enfant né vivant et viable.',
        '3': 'En présence d’héritiers (les trois enfants), la commune ne recueille pas la succession.'
      },
      notions: ['concept.enfant-concu']
    },
    {
      id: 'dr-c4-q6',
      stem: 'Quelle situation correspond juridiquement à l’absence selon le cours ?',
      opts: [
        'Le départ du domicile sans nouvelles depuis cinq ans, décès incertain.',
        'Un naufrage certain où le corps n’est pas retrouvé mais où le décès est probable.',
        'Tout salarié qui manque une journée de travail sans justificatif médical.',
        'Cet accusé qui refuse de comparaître devant le Tribunal de Première Instance.'
      ],
      answer: 0,
      exp: 'L’absence vise la personne partie sans nouvelles pendant un délai long (5 ans) : situation d’attente où le décès reste incertain.',
      refutations: {
        '1': 'Un naufrage avec corps introuvable et décès probable relève de la disparition, pas de l’absence.',
        '2': 'Une absence professionnelle d’une journée relève du droit du travail, pas du statut de la personnalité.',
        '3': 'Ne pas se présenter à une audience n’a rien à voir avec l’absence au sens du code civil.'
      },
      notions: ['concept.absence-disparition']
    },
    {
      id: 'dr-c4-q7',
      stem: 'Un passager est emporté lors d’un accident d’avion en mer et son corps reste introuvable. Quelle qualification juridique retenir ?',
      opts: [
        'L’absence, exigeant d’attendre cinq ans sans nouvelles avant toute démarche.',
        'Une simple mesure individuelle signée par la mairie du littoral.',
        'La disparition, car les circonstances accidentelles rendent le décès probable.',
        'Toute personne morale de droit public créée à la suite de l’accident.'
      ],
      answer: 2,
      exp: 'Corps introuvable + circonstances accidentelles rendant le décès probable (naufrage, crash) = disparition (présomption de décès).',
      refutations: {
        '0': 'L’absence suppose un départ sans nouvelles et sans circonstance accidentelle expliquant un décès probable.',
        '1': 'Une mesure individuelle est un acte administratif nominatif, pas une qualification de l’état des personnes.',
        '3': 'Un événement accidentel ne transforme jamais une personne physique en personne morale.'
      },
      notions: ['concept.absence-disparition']
    },
    {
      id: 'dr-c4-q8',
      stem: 'Parmi ces quatre entités, laquelle est une personne morale de droit public ?',
      opts: [
        'La société commerciale Sotratex SARL immatriculée au registre du commerce.',
        'Une fondation privée d’aide à la scolarité des jeunes filles.',
        'Toute association de commerçantes déclarée en préfecture.',
        'Un établissement public tel que l’Université de Kara.'
      ],
      answer: 3,
      exp: 'Collectivités publiques (État, communes) et établissements publics (universités publiques) sont des personnes morales de droit public.',
      refutations: {
        '0': 'Une société commerciale (SARL) est une personne morale de droit privé.',
        '1': 'Une fondation privée relève des personnes morales de droit privé.',
        '2': 'Une association relève toujours du droit privé, même déclarée en préfecture.'
      },
      notions: ['concept.personnes-morales']
    },
    {
      id: 'dr-c4-q9',
      stem: 'Comment classer une association déclarée en préfecture ou reconnue d’utilité publique ?',
      opts: [
        'Parmi les personnes morales de droit public dès son enregistrement.',
        'C’est une personne morale de droit privé.',
        'On la classe comme personne physique représentée par son président.',
        'Il s’agit d’un groupement dépourvu de toute personnalité juridique.'
      ],
      answer: 1,
      exp: 'Les associations sont des personnes morales de droit privé, même reconnues d’utilité publique ou déclarées en préfecture.',
      refutations: {
        '0': 'La déclaration en préfecture ou l’utilité publique ne fait pas basculer une association dans le droit public.',
        '2': 'Une association est un groupement (personne morale), non un être humain (personne physique).',
        '3': 'Une association régulièrement déclarée jouit bien de la personnalité morale.'
      },
      notions: ['concept.personnes-morales']
    },
    {
      id: 'dr-c4-q10',
      stem: 'Quelle conséquence directe découle du patrimoine propre d’une société commerciale (personne morale) ?',
      opts: [
        'Aucun contrat ne peut être signé ni plaidé au nom de la société.',
        'Les biens de la société sont automatiquement confondus avec ceux des salariés.',
        'Seul l’État paierait les factures d’une société commerciale privée.',
        'Un contrat régulier engage la société elle-même, non son gérant personnellement.'
      ],
      answer: 3,
      exp: 'Dotée d’un patrimoine distinct de celui de ses membres, la personne morale contracte, paie et plaide en son propre nom.',
      refutations: {
        '0': 'Au contraire, la personnalité morale lui permet précisément de contracter et de plaider en son nom.',
        '1': 'Le patrimoine de la personne morale est propre et séparé de celui de ses membres et salariés.',
        '2': 'Une société commerciale privée répond de ses dettes sur son propre patrimoine, pas sur le budget de l’État.'
      },
      notions: ['concept.personnes-morales']
    }
  ],

  flashcards: [
    { q: 'Définir la personnalité juridique.', a: 'Aptitude à être titulaire de droits et soumis à des obligations, reconnue aux personnes physiques et morales.' },
    { q: 'Quand commence et finit la personnalité de la personne physique ?', a: 'Elle commence à la naissance (enfant vivant et viable) et se perd au décès.' },
    { q: 'Quelle est l’exception de l’enfant simplement conçu ?', a: 'Sa personnalité peut remonter à la conception uniquement dans son intérêt (succession ou assurance du père décédé) et s’il naît vivant et viable.' },
    { q: 'Quelle différence entre absence et disparition ?', a: 'Absence : sans nouvelles depuis 5 ans, décès incertain (attente). Disparition : corps introuvable mais décès probable (naufrage, crash → présomption de décès).' },
    { q: 'Quelles sont les deux familles de personnes morales ?', a: 'Droit public (État, communes, établissements publics) et droit privé (sociétés commerciales, associations, fondations) — chacune avec son patrimoine propre.' }
  ],

  exercises
};
