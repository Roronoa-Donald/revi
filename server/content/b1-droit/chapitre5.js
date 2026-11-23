'use strict';

/**
 * Chapitre 5 du cours « Droit B1 » — L'application de la loi dans le temps (gabarit V2).
 * Juridiction : Droit togolais — support « Introduction au Droit » (B1 IT, cdp MILILA 2026) + art. 2 Code civil.
 * Révisé après relecture A.6 : exemples résolus distincts des études de cas, retrait de « nullité » (Ch.6),
 * exemples légaux non contractuels au bloc 3, précision « pour l'avenir » pour l'office du juge,
 * vraie analogie bloc 3, amorces QCM distinctes et ordre non cyclique.
 */

const exercises = require('./chapitre5-exercices');

module.exports = {
  n: 5,
  template: 2,
  free: false,
  title: 'L’application de la loi dans le temps',
  short: 'Loi dans le temps',
  toc: 'Application dans l’espace et jour franc ; non-rétroactivité (art. 2 Code civil) ; effet immédiat ; abrogation expresse et tacite.',
  time: '≈ 2 h de travail',

  before: {
    prereqs: [
      {
        ref: 'Chapitre 2',
        notion: 'concept.etablissement-loi',
        text: 'Savoir dater l’entrée en vigueur d’une loi à partir de sa parution au Journal officiel et du jour franc de 24 heures.'
      }
    ],
    why:
      'Une loi nouvelle modifie une redevance, plafonne un tarif ou réforme des autorisations administratives : que deviennent les situations déjà achevées, celles encore en cours et les articles anciens non cités ? ' +
      'Ce chapitre donne la méthode complète pour trancher un conflit de lois dans le temps et identifier une abrogation.'
  },

  objectives: [
    { text: 'Calculer avec rigueur la date d’entrée en vigueur d’une loi (parution au Journal officiel + jour franc) et situer l’application dans l’espace.', covers: ['dr-c5-e4', 'dr-c5-e1', 'dr-c5-q1', 'dr-c5-q2'] },
    { text: 'Appliquer le principe de non-rétroactivité (article 2 du Code civil) aux situations éteintes avant la loi nouvelle.', covers: ['dr-c5-e4', 'dr-c5-e2', 'dr-c5-q3', 'dr-c5-q4', 'dr-c5-q5'] },
    { text: 'Appliquer l’effet immédiat de la loi nouvelle aux situations en cours et aux situations nées après son entrée en vigueur.', covers: ['dr-c5-e5', 'dr-c5-e2', 'dr-c5-q6', 'dr-c5-q7'] },
    { text: 'Distinguer abrogation expresse et abrogation tacite et délimiter leurs effets pour l’avenir.', covers: ['dr-c5-e6', 'dr-c5-e3', 'dr-c5-q8', 'dr-c5-q9', 'dr-c5-q10'] }
  ],

  blocks: [
    {
      title: 'Application dans l’espace, publication et calcul du jour franc',
      notions: ['concept.vigueur-loi-temps'],
      explanation:
        '<p>L’<strong>application de la loi dans l’espace</strong> pose peu de difficultés en introduction au droit : la loi s’applique sur l’ensemble du <strong>territoire national</strong>. ' +
        'Les véritables difficultés juridiques naissent de l’<strong>application de la loi dans le temps</strong>, quand une loi nouvelle remplace ou modifie une loi ancienne.</p>' +
        '<p>Première étape indispensable avant toute analyse dans le temps : fixer la date exacte d’entrée en vigueur de la loi nouvelle. ' +
        'Une fois promulguée, la loi est publiée au Journal officiel et n’entre en vigueur qu’après le <strong>jour franc</strong> (délai de <strong>24 heures</strong> suivant la parution). ' +
        'Exemple du support : parution le 03/09/2025 → jour franc le 04/09/2025 → entrée en vigueur le 05/09/2025. Passé ce délai, <strong>« nul n’est censé ignorer la loi »</strong>.</p>',
      analogy:
        'Avant de savoir quels coureurs doivent respecter une nouvelle règle de course, il faut d’abord noter l’heure exacte du coup de sifflet qui la met en marche : ici, c’est la date de parution plus un jour franc.',
      worked: {
        title: 'Poser la ligne de partage temporelle d’une loi fictive sur les marchés',
        steps: [
          {
            label: 'Étape 1 — Ignorer les dates d’adoption et de promulgation pour le calcul',
            before: 'Loi fictive adoptée le 02/03/2025, promulguée le 09/03/2025, publiée au Journal officiel le 14/03/2025.',
            after: 'Seule la date de parution au Journal officiel (14/03/2025) déclenche le jour franc.'
          },
          {
            label: 'Étape 2 — Calculer jour franc et vigueur',
            before: 'Parution le 14/03/2025.',
            after: 'Jour franc (24 h) : 15/03/2025 → Entrée en vigueur : 16/03/2025.'
          }
        ]
      },
      pitfall: {
        symptom: 'Calculer l’entrée en vigueur à partir du jour de la promulgation ou appliquer la loi dès le jour même de sa parution.',
        correction: 'Comptez toujours trois dates successives : parution (J) → jour franc de 24 h (J+1) → entrée en vigueur (J+2).',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — entrée en vigueur et jour franc.'
      },
      mnemonic: '<strong>J = Parution, J+1 = Jour franc (24 h), J+2 = Vigueur</strong> — ligne de partage pour toute analyse dans le temps.',
      practice: ['dr-c5-e1']
    },
    {
      title: 'La non-rétroactivité de la loi nouvelle (article 2 du Code civil)',
      notions: ['concept.non-retroactivite'],
      explanation:
        '<p>L’<strong>article 2 du Code civil</strong> pose le principe qui gouverne le conflit de lois dans le temps : ' +
        '<em>« la loi ne dispose que pour l’avenir ; elle n’a point d’effet rétroactif »</em>.</p>' +
        '<p>En vertu de la <strong>non-rétroactivité</strong>, la loi nouvelle <strong>ne s’applique pas aux situations juridiques nées antérieurement et qui ont fini de produire tous leurs effets</strong> (situations <strong>éteintes</strong>) avant son entrée en vigueur. ' +
        'Ainsi, une taxe déjà acquittée et quittancée avant la réforme ou une procédure jugée définitivement en dernier ressort avant cette date restent régies par la <strong>loi ancienne</strong> : on ne peut ni rouvrir le dossier définitif ni exiger un remboursement rétroactif.</p>',
      analogy:
        'Si un tournoi change le barème de points à partir de dimanche, on ne recalcule pas le score des matchs déjà terminés le samedi : ce qui est terminé reste acquis sous l’ancienne règle.',
      worked: {
        title: 'Identifier deux situations protégées par la non-rétroactivité (cas fictif)',
        steps: [
          {
            label: 'Étape 1 — Redevances de pêche acquittées en 2023 et 2024',
            before: 'Une loi nouvelle entrée en vigueur le 16/03/2025 modifie le montant d’une redevance de pêche ; celles de 2023 et 2024 sont déjà réglées et quittancées.',
            after: 'Situations éteintes avant le 16/03/2025 → loi ancienne : aucun remboursement rétroactif.'
          },
          {
            label: 'Étape 2 — Contestation fiscale jugée définitivement en janvier 2025',
            before: 'Un litige sur la redevance 2023 a été tranché en dernier ressort le 20/01/2025.',
            after: 'Situation éteinte avant le 16/03/2025 → la loi nouvelle ne peut pas rouvrir cette décision.'
          }
        ]
      },
      pitfall: {
        symptom: 'Faire remonter une loi nouvelle plus favorable sur des situations déjà définitivement achevées avant sa vigueur.',
        correction: 'Une situation juridique entièrement achevée (éteinte) avant la date d’entrée en vigueur reste gouvernée par la loi ancienne (article 2 du Code civil).',
        source: 'Article 2 du Code civil et support « Introduction au Droit » (cdp MILILA 2026).'
      },
      mnemonic: '<strong>Art. 2 = Sens unique vers l’avenir</strong> : le passé éteint reste verrouillé sous la loi ancienne.',
      practice: ['dr-c5-e4']
    },
    {
      title: 'L’effet immédiat sur les situations en cours et les situations nouvelles',
      notions: ['concept.effet-immediat'],
      explanation:
        '<p>La non-rétroactivité ne fige pas tout : elle s’accompagne d’une seconde règle tirée du même article 2 du Code civil, l’<strong>effet immédiat de la loi nouvelle</strong>.</p>' +
        '<p>Selon l’<strong>effet immédiat</strong>, la loi nouvelle s’applique :</p>' +
        '<ul>' +
        '<li>à toutes les <strong>situations créées postérieurement</strong> à son entrée en vigueur (situations nouvelles) ;</li>' +
        '<li>et aux <strong>situations en cours</strong> au jour de son entrée en vigueur (nées avant mais n’ayant pas fini de produire leurs effets).</li>' +
        '</ul>' +
        '<p>Méthode de qualification en trois cases : <strong>éteinte</strong> (→ loi ancienne), <strong>en cours</strong> (→ loi nouvelle), <strong>née après</strong> (→ loi nouvelle).</p>',
      analogy:
        'Dans une bibliothèque municipale, un nouveau règlement entré en vigueur lundi ne modifie pas les livres rendus la semaine précédente, mais s’applique aussitôt aux emprunts commencés vendredi et non encore clôturés ainsi qu’à tous les nouveaux emprunts de la semaine.',
      worked: {
        title: 'Statuer sur trois dossiers administratifs autour du 16 mars 2025 (cas fictif)',
        steps: [
          {
            label: 'Étape 1 — Permis délivré et expiré en février 2025',
            before: 'Situation totalement achevée avant la vigueur du 16/03/2025.',
            after: 'Situation éteinte → loi ancienne.'
          },
          {
            label: 'Étape 2 — Demande de renouvellement déposée le 12 mars et toujours en instruction le 16 mars',
            before: 'N’a pas fini de produire ses effets au 16/03/2025.',
            after: 'Situation en cours → effet immédiat de la loi nouvelle.'
          },
          {
            label: 'Étape 3 — Nouvelle demande déposée le 25 mars 2025',
            before: 'Situation créée après le 16/03/2025.',
            after: 'Situation nouvelle → effet immédiat de la loi nouvelle.'
          }
        ]
      },
      pitfall: {
        symptom: 'Croire que la non-rétroactivité maintient les situations en cours sous la loi ancienne.',
        correction: 'Seules les situations <strong>éteintes</strong> restent sous la loi ancienne ; les situations <strong>en cours</strong> comme les nouvelles passent sous la loi nouvelle (effet immédiat).',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — non-rétroactivité et effet immédiat.'
      },
      mnemonic: '<strong>« Éteint, ancienne ; en cours ou nouveau, nouvelle »</strong>.',
      practice: ['dr-c5-e5', 'dr-c5-e2']
    },
    {
      title: 'La disparition des textes : abrogation expresse et abrogation tacite',
      notions: ['concept.abrogation'],
      explanation:
        '<p>Une loi reste obligatoire tant qu’elle n’a pas disparu par <strong>abrogation</strong>. L’<strong>abrogation</strong> est l’<strong>anéantissement pour l’avenir des effets d’une loi</strong> : elle met fin à sa force obligatoire, sans effacer les effets passés régulièrement produits.</p>' +
        '<p>Le cours distingue deux formes d’abrogation :</p>' +
        '<ul>' +
        '<li><strong>Abrogation expresse</strong> : le texte nouveau déclare explicitement la disparition de l’ancien (« sont abrogées les dispositions de la loi du… »).</li>' +
        '<li><strong>Abrogation tacite (ou implicite)</strong> : le texte nouveau contient une disposition <strong>incompatible</strong> avec l’ancienne, sans la citer expressément.</li>' +
        '</ul>' +
        '<p>Une disposition ni visée ni contredite par la loi nouvelle <strong>conserve sa force obligatoire</strong>. À l’inverse, pour l’avenir (et pour tout litige né après son abrogation), le juge ne peut plus fonder sa décision sur une disposition abrogée, même si le texte figure encore matériellement dans un recueil ancien. Les situations déjà achevées avant l’abrogation restent toutefois régies par l’ancienne loi (non-rétroactivité).</p>',
      analogy:
        'Remplacer un règlement d’accès se fait de deux façons : soit la nouvelle affiche écrit noir sur blanc « l’ancien règlement est supprimé » (<strong>abrogation expresse</strong>), soit elle fixe « ouverture à 8 h » sans mentionner l’ancienne règle de 7 h : les deux horaires étant incompatibles, l’ancien est effacé de fait (<strong>abrogation tacite</strong>). Les entrées validées hier à 7 h restent acquises.',
      worked: {
        title: 'Analyser trois articles d’une loi fictive de 2018 sur les marchés face à une réforme de 2025',
        steps: [
          {
            label: 'Étape 1 — Article 7 (horaire de fermeture à 18 h) visé par « est abrogé l’article 7 de la loi de 2018 »',
            before: 'La loi nouvelle énonce explicitement la suppression.',
            after: 'Article 7 abrogé par abrogation expresse.'
          },
          {
            label: 'Étape 2 — Article 12 (badge renouvelable chaque année) face au nouvel article 5 (badge valable trois ans)',
            before: 'L’article 12 n’est pas cité, mais deux durées différentes pour le même badge sont incompatibles.',
            after: 'Article 12 abrogé par abrogation tacite.'
          },
          {
            label: 'Étape 3 — Article 20 (affichage obligatoire des prix) ni cité ni contredit',
            before: 'Aucune mention et aucune incompatibilité dans la loi nouvelle.',
            after: 'Article 20 non abrogé : il reste en vigueur.'
          }
        ]
      },
      pitfall: {
        symptom: 'Croire qu’un article ancien reste en vigueur tant que la loi nouvelle ne le cite pas par son numéro, ou croire que l’abrogation efface le passé.',
        correction: 'Une incompatibilité suffit pour l’<strong>abrogation tacite</strong>, sans citation explicite ; et toute abrogation vaut uniquement <strong>pour l’avenir</strong> (les effets passés régulièrement produits restent acquis).',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — abrogation expresse et tacite.'
      },
      mnemonic: '<strong>E-T-A</strong> : <strong>E</strong>xpresse (écrite), <strong>T</strong>acite (incompatible), <strong>A</strong>venir seulement (passé acquis).',
      practice: ['dr-c5-e6', 'dr-c5-e3']
    }
  ],

  memo: [
    { notion: 'Application dans l’espace', line: 'Pose peu de difficultés : la loi s’applique sur le territoire national.', example: 'Les vrais conflits portent sur le temps' },
    { notion: 'Entrée en vigueur', line: 'Parution au Journal officiel + jour franc (24 h) → vigueur le lendemain.', example: 'Parution 14/03 → jour franc 15/03 → vigueur 16/03' },
    { notion: 'Article 2 du Code civil', line: '« La loi ne dispose que pour l’avenir ; elle n’a point d’effet rétroactif. »', example: 'Fonde non-rétroactivité et effet immédiat' },
    { notion: 'Non-rétroactivité', line: 'La loi nouvelle ne touche pas les situations éteintes avant son entrée en vigueur.', example: 'Redevances déjà quittancées ; litige jugé définitivement' },
    { notion: 'Effet immédiat', line: 'La loi nouvelle régit les situations nouvelles ET les situations en cours.', example: 'Éteint → ancienne ; en cours / nouveau → nouvelle' },
    { notion: 'Abrogation expresse', line: 'Le texte nouveau déclare explicitement mettre fin à l’ancien texte.', example: '« Sont abrogées les dispositions de… »' },
    { notion: 'Abrogation tacite', line: 'Disposition nouvelle incompatible avec l’ancienne, sans la citer.', example: 'Durée d’un badge portée d’un an à trois ans sans citer l’ancien article' },
    { notion: 'Effet de l’abrogation', line: 'Anéantit la force obligatoire pour l’avenir ; effets passés réguliers acquis.', example: 'Inapplicable pour les faits postérieurs à l’abrogation' }
  ],

  qcm: [
    {
      id: 'dr-c5-q1',
      stem: 'Comment le cours caractérise-t-il l’application de la loi dans l’espace par rapport à son application dans le temps ?',
      opts: [
        'Hors de la capitale, aucune loi nationale ne pourrait s’appliquer.',
        'Sur le territoire national, l’espace pose peu de difficulté face au temps.',
        'Dans le temps, toute loi serait rétroactive et supprimerait tout conflit.',
        'Seule la coutume orale réglerait les questions d’espace et de temps.'
      ],
      answer: 1,
      exp: 'Le support indique que l’application dans l’espace pose peu de problème (territoire national), contrairement au conflit de lois dans le temps.',
      refutations: {
        '0': 'La loi nationale s’applique sur tout le territoire national, pas uniquement dans la capitale.',
        '2': 'Au contraire, c’est le temps qui soulève les difficultés, et la loi n’a pas d’effet rétroactif.',
        '3': 'Les règles d’application de la loi dans le temps reposent sur l’article 2 du Code civil.'
      },
      notions: ['concept.vigueur-loi-temps']
    },
    {
      id: 'dr-c5-q2',
      stem: 'Une loi fictive est promulguée le 9 mars et publiée au Journal officiel le 14 mars 2025. À quelle date entre-t-elle en vigueur ?',
      opts: [
        'Dès le 10 mars 2025, au lendemain de la signature de promulgation.',
        'Aussitôt le 14 mars 2025, à l’heure de sa parution au Journal officiel.',
        'Seulement le 23 mars 2025, après neuf jours de délai de consultation.',
        'Le 16 mars 2025, après l’écoulement du jour franc du 15 mars.'
      ],
      answer: 3,
      exp: 'Parution le 14/03/2025 → jour franc (24 h) le 15/03/2025 → entrée en vigueur le 16/03/2025.',
      refutations: {
        '0': 'Le jour franc court à partir de la parution au Journal officiel, pas de la promulgation.',
        '1': 'Il faut laisser s’écouler le jour franc de 24 heures (le 15 mars) avant l’entrée en vigueur.',
        '2': 'Le délai légal du cours est d’un jour franc (24 h), pas de neuf jours.'
      },
      notions: ['concept.vigueur-loi-temps']
    },
    {
      id: 'dr-c5-q3',
      stem: 'Quel texte énonce : « La loi ne dispose que pour l’avenir ; elle n’a point d’effet rétroactif » ?',
      opts: [
        'L’article 2 du Code civil.',
        'Un arrêté municipal pris pour réguler les marchés locaux.',
        'Cette loi N° 2019-015 sur les juridictions spécialisées uniquement.',
        'Une simple chronique doctrinale sans valeur obligatoire.'
      ],
      answer: 0,
      exp: 'C’est l’article 2 du Code civil qui pose le principe de non-rétroactivité de la loi.',
      refutations: {
        '1': 'Un arrêté municipal appartient au bloc réglementaire et ne fonde pas ce principe général.',
        '2': 'La loi N° 2019-015 porte sur le Code de l’organisation judiciaire (chapitre 3).',
        '3': 'Il s’agit d’une disposition légale expresse (article 2 du Code civil), pas de doctrine.'
      },
      notions: ['concept.non-retroactivite']
    },
    {
      id: 'dr-c5-q4',
      stem: 'Une loi nouvelle abaissant une taxe entre en vigueur le 16 mars 2025. Les taxes de 2024 ont toutes été réglées et quittancées en janvier 2025. Quelle loi les régit ?',
      opts: [
        'La loi nouvelle, qui obligerait l’administration à rembourser 2024.',
        'Aucune des deux lois, car la réforme effacerait les anciennes quittances.',
        'L’ancienne loi, car ces situations étaient éteintes avant la vigueur.',
        'Une coutume locale du quartier qui remplacerait les deux textes.'
      ],
      answer: 2,
      exp: 'Les taxes déjà réglées et quittancées sont des situations éteintes avant l’entrée en vigueur : elles restent sous la loi ancienne.',
      refutations: {
        '0': 'Exiger un remboursement sur des situations déjà achevées rendrait la loi nouvelle rétroactive.',
        '1': 'La loi nouvelle n’efface pas les effets régulièrement achevés sous la loi ancienne.',
        '3': 'Dans un système codifié, la coutume n’écarte pas la règle de l’article 2 du Code civil.'
      },
      notions: ['concept.non-retroactivite']
    },
    {
      id: 'dr-c5-q5',
      stem: 'Un litige fiscal a été jugé définitivement en dernier ressort en janvier 2025. Une loi nouvelle entre en vigueur en mars 2025. Peut-elle rouvrir ce litige ?',
      opts: [
        'Oui, toute loi nouvelle oblige les tribunaux à rejuger les affaires des deux années précédentes.',
        'Non, le litige définitivement jugé est une situation éteinte (non-rétroactivité).',
        'Seulement si l’une des parties préfère le contenu de la loi nouvelle.',
        'Uniquement sur autorisation écrite signée par le maire de la commune.'
      ],
      answer: 1,
      exp: 'Une affaire jugée définitivement avant la loi nouvelle est une situation éteinte : la non-rétroactivité empêche de la rouvrir.',
      refutations: {
        '0': 'La loi ne dispose que pour l’avenir et ne remet pas en cause les jugements définitifs antérieurs.',
        '2': 'La préférence d’une partie ne crée jamais d’effet rétroactif.',
        '3': 'La séparation des pouvoirs interdit à un maire de rouvrir une décision de justice.'
      },
      notions: ['concept.non-retroactivite']
    },
    {
      id: 'dr-c5-q6',
      stem: 'À quelles situations s’applique la loi nouvelle en vertu de son effet immédiat ?',
      opts: [
        'Exclusivement aux situations entièrement éteintes avant sa publication.',
        'Seulement aux personnes morales de droit public, jamais aux particuliers.',
        'À tout le passé, y compris les faits déjà achevés depuis dix ans.',
        'Aux situations nouvelles et aux situations en cours au jour de sa vigueur.'
      ],
      answer: 3,
      exp: 'Par effet immédiat, la loi nouvelle régit les situations nouvelles (nées après) et les situations en cours.',
      refutations: {
        '0': 'Les situations éteintes avant l’entrée en vigueur restent au contraire sous la loi ancienne.',
        '1': 'La loi est générale et s’applique aux situations en cours et nouvelles de tous les sujets concernés.',
        '2': 'Appliquer la loi nouvelle au passé achevé violerait directement la non-rétroactivité.'
      },
      notions: ['concept.effet-immediat']
    },
    {
      id: 'dr-c5-q7',
      stem: 'Une loi nouvelle entre en vigueur le 20 avril. Une demande administrative a été déposée le 12 avril et reste en cours d’instruction le 20 avril. Quelle règle appliquer ?',
      opts: [
        'Celle de la loi nouvelle, par effet immédiat sur une situation en cours.',
        'L’ancienne loi, parce que la demande a été déposée huit jours plus tôt.',
        'Aucune règle : le dossier est suspendu jusqu’à la fin de l’année civile.',
        'Un simple accord oral entre l’agent administratif et le demandeur.'
      ],
      answer: 0,
      exp: 'Une situation née avant la loi nouvelle mais encore en cours au jour de son entrée en vigueur passe sous la loi nouvelle (effet immédiat).',
      refutations: {
        '1': 'Seules les situations déjà éteintes avant le 20 avril restent sous la loi ancienne.',
        '2': 'Une situation en cours n’est pas suspendue : la loi nouvelle la régit immédiatement.',
        '3': 'Le conflit de lois dans le temps se règle par l’article 2 du Code civil, non par un accord oral.'
      },
      notions: ['concept.effet-immediat']
    },
    {
      id: 'dr-c5-q8',
      stem: 'Comment reconnaît-on une abrogation expresse ?',
      opts: [
        'Aucun juge n’a cité le texte ancien pendant toute une année civile.',
        'Une disposition nouvelle crée une contradiction sans citer l’ancien texte.',
        'Le nouveau texte déclare noir sur blanc la fin des dispositions anciennes.',
        'Un juge de première instance déclare seul que la loi lui paraît trop ancienne.'
      ],
      answer: 2,
      exp: 'L’abrogation est expresse lorsque le texte nouveau l’énonce noir sur blanc (« sont abrogées les dispositions de… »).',
      refutations: {
        '0': 'Le simple silence ou non-usage temporaire n’est pas une abrogation expresse.',
        '1': 'Une contradiction sans citation explicite correspond à l’abrogation tacite, pas expresse.',
        '3': 'Un juge applique la loi en vigueur et ne peut pas décider seul d’abroger une loi.'
      },
      notions: ['concept.abrogation']
    },
    {
      id: 'dr-c5-q9',
      stem: 'Une loi fictive de 2018 fixait la validité d’un badge professionnel à 1 an (art. 12). Une loi de 2025 la fixe à 3 ans sans citer l’article 12. Qu’advient-il de l’article 12 ?',
      opts: [
        'Toute la loi de 2025 devient invalide faute d’avoir cité l’article 12.',
        'L’article 12 reste pleinement applicable tant que son numéro n’est pas écrit.',
        'Les deux durées s’appliquent en alternance une année sur deux.',
        'Une abrogation tacite opère par incompatibilité entre les deux durées.'
      ],
      answer: 3,
      exp: 'Deux durées contraires pour un même titre sont incompatibles : il y a abrogation tacite (implicite) de l’ancien article.',
      refutations: {
        '0': 'Une loi ancienne ne peut pas invalider la loi nouvelle qui la remplace.',
        '1': 'L’abrogation tacite opère par simple incompatibilité, même sans citer l’ancien numéro d’article.',
        '2': 'Deux règles incompatibles ne coexistent pas en alternance : la nouvelle abroge tacitement l’ancienne.'
      },
      notions: ['concept.abrogation']
    },
    {
      id: 'dr-c5-q10',
      stem: 'Quel est l’effet précis de l’abrogation d’une loi dans le temps ?',
      opts: [
        'Tous les effets passés régulièrement produits sous l’ancienne loi sont effacés.',
        'La force obligatoire cesse pour l’avenir ; les effets passés réguliers demeurent acquis.',
        'Le texte abrogé se transforme automatiquement en coutume obligatoire.',
        'Chaque juge reste libre d’appliquer encore la loi abrogée aux litiges futurs.'
      ],
      answer: 1,
      exp: 'L’abrogation met fin à la force obligatoire de la loi pour l’avenir ; les effets passés régulièrement produits restent acquis et le juge ne l’applique plus aux faits futurs.',
      refutations: {
        '0': 'L’abrogation ne vaut que pour l’avenir : elle ne détruit pas le passé régulièrement accompli.',
        '2': 'Un texte abrogé perd sa force obligatoire et ne devient pas une coutume.',
        '3': 'Pour des faits postérieurs à l’abrogation, le juge ne peut plus fonder sa décision sur le texte abrogé.'
      },
      notions: ['concept.abrogation']
    }
  ],

  flashcards: [
    { q: 'Quelle est la formule exacte de l’article 2 du Code civil ?', a: '« La loi ne dispose que pour l’avenir ; elle n’a point d’effet rétroactif. »' },
    { q: 'Quelle règle régit les trois types de situations dans le temps ?', a: 'Éteinte avant l’entrée en vigueur → loi ancienne (non-rétroactivité). En cours ou née après → loi nouvelle (effet immédiat).' },
    { q: 'Comment distinguer abrogation expresse et abrogation tacite ?', a: 'Expresse : le texte nouveau déclare explicitement abroger l’ancien. Tacite : une disposition nouvelle incompatible avec l’ancienne suffit, sans la citer.' },
    { q: 'Qu’advient-il d’un article ancien ni cité ni contredit par une réforme ?', a: 'Il n’est pas abrogé et conserve sa force obligatoire.' },
    { q: 'Quelle est la portée temporelle de l’abrogation ?', a: 'Elle met fin à la force obligatoire pour l’avenir seulement ; les effets passés régulièrement produits restent acquis.' }
  ],

  exercises
};
