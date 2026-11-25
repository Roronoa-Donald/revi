'use strict';

/**
 * Exercices du chapitre 5 de « Droit B1 » (Vague 2) — L'application de la loi dans le temps.
 * 100 % `language: 'analyse'`, droit togolais + art. 2 Code civil.
 * Révisé après relecture A.6 : suppression de toutes les fuites dans e4/e5/e6/e3, retrait de « nullité » (Ch.6),
 * précision « faits postérieurs » pour le juge, correction jour de semaine 10/06/2026 (mercredi), mention (loi fictive).
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');

const entry = (spec) => contractEntry(spec, 5);

const exercises = [
  /* ---------- 1. Guidé : non-rétroactivité & fondement légal ---------- */
  entry({
    id: 'dr-c5-e4',
    position: 1,
    title: 'Appliquer l’espace, la non-rétroactivité et son fondement légal',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.vigueur-loi-temps', 'concept.non-retroactivite'],
      format: 'Grille de menus fermés et saisie courte',
      context: 'Vous vérifiez les principes qui encadrent l’application de la loi dans l’espace et la protection des situations achevées avant une réforme.',
      given: 'Cas 1 : portée de l’application de la loi dans l’espace.\nCas 2 : loi applicable à une redevance déjà acquittée et quittancée avant l’entrée en vigueur d’une réforme.\nCas 3 : numéro de l’article du Code civil qui énonce la non-rétroactivité (un chiffre).',
      expected: 'Cas 1 et Cas 2 : choisissez l’option exacte. Cas 3 : saisissez le nombre seul (numéro d’article).',
      example: 'Exemple voisin (non évalué) : un match terminé avant le changement de barème conserve son score initial.',
      success: 'Deux choix exacts et numéro d’article exact.',
      hints: [
        'Relisez la première règle du chapitre : sur quel espace s’applique la loi nationale ?',
        'Demandez-vous si une situation entièrement achevée avant la réforme peut être remise en cause par le nouveau texte.',
        'Retrouvez dans le bloc 2 le numéro exact de l’article du Code civil qui commence par « La loi ne dispose que pour l’avenir ».'
      ]
    },
    starter: grid('dr-c5-e4', 'Espace et non-rétroactivité', [
      {
        label: 'Application de la loi dans l’espace',
        data: ['Quel est le principe d’application de la loi dans l’espace ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'La loi s’applique sur l’ensemble du territoire national',
            'La loi ne s’applique que dans la région où elle a été imprimée',
            'Chaque commune choisit si elle applique la loi nationale'
          ]
        })
      },
      {
        label: 'Situation éteinte avant la loi nouvelle',
        data: ['Une redevance a été intégralement réglée et quittancée avant l’entrée en vigueur d’une loi nouvelle. Quelle loi la régit ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'La loi nouvelle, de façon rétroactive',
            'La loi ancienne, en vertu de la non-rétroactivité',
            'Aucune loi : la quittance est annulée'
          ]
        })
      },
      {
        label: 'Article du Code civil fondant la non-rétroactivité',
        data: ['Quel est le numéro de l’article du Code civil qui énonce « la loi ne dispose que pour l’avenir » ? Saisissez le nombre seul.'],
        widget: 'number'
      }
    ]),
    examples: [{ stdin: 'Match terminé avant un nouveau barème', expected: 'score initial conservé' }],
    tests: [
      { label: 'Application dans l’espace', stdin: 'cas:1', expected: '1' },
      { label: 'Sort d’une situation éteinte', stdin: 'cas:2', expected: '2' },
      { label: 'Numéro d’article du Code civil', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1', '2', '2']),
    takeaway: 'Article 2 du Code civil : la loi s’applique sur le territoire national et n’a pas d’effet rétroactif sur les situations éteintes.'
  }),

  /* ---------- 2. Guidé : antérieure achevée vs créée postérieurement ---------- */
  entry({
    id: 'dr-c5-e5',
    position: 2,
    title: 'Classer les situations : non-rétroactivité ou effet immédiat',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.non-retroactivite', 'concept.effet-immediat'],
      format: 'Grille d’appariement et choix fermé',
      context: 'Une loi nouvelle entre en vigueur le 10 du mois. Selon le support (p. 30), vous orientez deux situations administratives et vérifiez les deux principes issus de l’article 2 du Code civil.',
      given: 'Cas 1 : associer deux situations (née le 2 et achevée le 8 ; créée le 12 après la vigueur) à la loi applicable.\nCas 2 : nom du principe qui soumet une situation créée postérieurement à la loi nouvelle.\nCas 3 : portée de la non-rétroactivité sur une situation déjà achevée avant la vigueur.',
      expected: 'Cas 1 : deux associations exactes. Cas 2 et Cas 3 : choisissez la bonne option.',
      example: 'Exemple voisin (non évalué) : à la bibliothèque, un nouveau règlement entré en vigueur lundi ne modifie pas les emprunts déjà terminés la semaine précédente.',
      success: 'Deux associations exactes et deux choix corrects.',
      hints: [
        'Comparez chaque situation à la date d’entrée en vigueur (le 10) selon le support (p. 30).',
        'Relisez le bloc 3 pour retrouver le nom du principe qui régit les situations créées postérieurement.',
        'Vérifiez si la situation née le 2 avait fini de produire tous ses effets avant le 10.'
      ]
    },
    starter: grid('dr-c5-e5', 'Situations achevées et situations nouvelles', [
      {
        label: 'Associer chaque situation (loi nouvelle en vigueur le 10)',
        data: ['Reliez chaque situation à la règle qui lui est applicable (support, p. 30).'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Situation née le 2 et achevée le 8',
            'Situation créée le 12 (après l’entrée en vigueur)'
          ],
          right: [
            'Loi nouvelle (effet immédiat)',
            'Loi ancienne (non-rétroactivité)'
          ]
        })
      },
      {
        label: 'Nom de la règle pour une situation créée après la vigueur',
        data: ['En vertu de quelle règle la loi nouvelle s’applique-t-elle aux situations créées postérieurement à son entrée en vigueur ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'L’effet immédiat de la loi nouvelle',
            'L’abrogation tacite',
            'La rétroactivité intégrale'
          ]
        })
      },
      {
        label: 'Diagnostic sur la non-rétroactivité',
        data: ['La loi nouvelle peut-elle remettre en cause une situation née antérieurement et ayant fini de produire tous ses effets avant sa vigueur ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Oui, dès lors que la loi nouvelle paraît plus favorable',
            'Non, la non-rétroactivité protège les situations antérieures achevées'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Emprunt terminé avant le changement de règlement', expected: 'situation achevée conservée' }],
    tests: [
      { label: 'Deux situations autour du 10', stdin: 'cas:1', expected: '1=2 2=1' },
      { label: 'Principe pour une situation nouvelle', stdin: 'cas:2', expected: '1' },
      { label: 'Portée de la non-rétroactivité', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=2 2=1', '1', '2']),
    takeaway: 'Née antérieurement et achevée → loi ancienne (non-rétroactivité) ; créée postérieurement → loi nouvelle (effet immédiat, support p. 30).'
  }),

  /* ---------- 3. Semi-guidé : abrogation expresse et tacite ---------- */
  entry({
    id: 'dr-c5-e6',
    position: 3,
    title: 'Reconnaître une abrogation expresse, tacite ou absente',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.abrogation'],
      format: 'Grille d’appariement et menus fermés',
      context: 'Vous vérifiez que vous savez classer les trois issues d’une réforme législative (abrogation expresse, abrogation tacite, maintien en vigueur) et situer l’effet de l’abrogation dans le temps.',
      given: 'Cas 1 : trois situations législatives à relier à leur issue juridique.\nCas 2 : sort des effets passés régulièrement produits avant une abrogation.\nCas 3 : pouvoir du juge pour des faits postérieurs à l’abrogation lorsque l’ancien texte reste imprimé dans un vieux code.',
      expected: 'Cas 1 : trois associations exactes. Cas 2 et Cas 3 : choisissez la réponse exacte.',
      example: 'Exemple voisin (non évalué) : remplacer une heure d’ouverture de 7 h par 8 h sur une nouvelle affiche supprime de fait l’ancien horaire pour l’avenir.',
      success: 'Trois issues correctement identifiées et deux diagnostics exacts.',
      hints: [
        'Pour le cas 1, demandez-vous dans chaque situation si l’ancien texte est cité explicitement, contredit implicitement, ou laissé intact.',
        'Pour le cas 2, relisez la troisième lettre du repère E-T-A sur ce que l’abrogation touche ou préserve.',
        'Pour le cas 3, demandez-vous si l’impression matérielle dans un vieux livre prolonge la force obligatoire d’une loi pour l’avenir.'
      ]
    },
    starter: grid('dr-c5-e6', 'Abrogation expresse, tacite et portée', [
      {
        label: 'Associer chaque cas de réforme à son issue',
        data: ['Reliez chaque cas à l’issue correspondante.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'La loi nouvelle écrit « est abrogé l’article 4 de la loi ancienne »',
            'La loi nouvelle fixe une règle incompatible sans citer l’ancien article',
            'La loi nouvelle ne mentionne ni ne contredit l’article 9'
          ],
          right: [
            'Article maintenu en vigueur',
            'Abrogation tacite (implicite)',
            'Abrogation expresse'
          ]
        })
      },
      {
        label: 'Sort des effets passés régulièrement produits',
        data: ['Lorsqu’une loi est abrogée, que deviennent les effets passés régulièrement produits avant son abrogation ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Ils restent acquis : l’abrogation ne met fin à la force obligatoire que pour l’avenir',
            'Ils sont automatiquement effacés de manière rétroactive',
            'Ils doivent tous être rejugés par le Parlement'
          ]
        })
      },
      {
        label: 'Texte abrogé encore imprimé dans un ancien code',
        data: ['Pour juger des faits postérieurs à l’abrogation, le juge peut-il encore appliquer un article abrogé toujours imprimé dans un vieux livre de code ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Oui, tant que l’éditeur n’a pas réimprimé le livre',
            'Non, sa force obligatoire a cessé pour l’avenir et le juge applique le droit en vigueur'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Nouvelle affiche d’horaire 8 h remplaçant 7 h', expected: 'ancien horaire supprimé pour l’avenir' }],
    tests: [
      { label: 'Trois issues d’une réforme', stdin: 'cas:1', expected: '1=3 2=2 3=1' },
      { label: 'Effets passés avant abrogation', stdin: 'cas:2', expected: '1' },
      { label: 'Article abrogé dans un vieux recueil', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=2 3=1', '1', '2']),
    takeaway: 'Expresse (énoncée) ou tacite (incompatible), l’abrogation met fin à la force obligatoire du texte pour l’avenir ; les effets passés réguliers demeurent acquis.'
  }),

  /* ---------- 4. Semi-guidé (ID historique dr-c5-e1) ---------- */
  entry({
    id: 'dr-c5-e1',
    position: 4,
    title: 'La loi des registres du commerce',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.vigueur-loi-temps'],
      format: 'Étude de cas togolaise fictive — 5 questions',
      context: 'Dans un cas pratique fictif, une loi « portant modernisation des registres du commerce » est adoptée le 5 mai 2025, promulguée le 15 mai 2025, puis publiée au Journal officiel de la République togolaise le jeudi 22 mai 2025. Vous complétez le dossier législatif et statuez sur l’objection d’une commerçante.',
      given: 'Chronologie du texte (loi fictive) :\n' +
        'Adoption par l’Assemblée nationale : 05/05/2025.\n' +
        'Promulgation par le Président de la République : 15/05/2025.\n' +
        'Parution au Journal officiel : jeudi 22/05/2025.\n' +
        'Objection : le 26 mai 2025, une commerçante d’Adawlato conteste la loi nouvelle en invoquant son ignorance.',
      expected: 'Q1 : sélectionnez l’événement qui fait courir le délai du jour franc. Q2 : durée en heures du jour franc (le nombre seul). Q3 : date du jour franc (JJ/MM/AAAA). Q4 : date d’entrée en vigueur (JJ/MM/AAAA). Q5 : l’argument d’ignorance le 26 mai est-il recevable ? (Oui ou Non).',
      example: 'Exemple voisin (loi fictive sur les taxis de Lomé, non évalué) : pour une publication le mercredi 10/06/2026, le jour franc tombe le 11/06/2026 et la vigueur commence le 12/06/2026.',
      success: 'Point de départ, durée, deux dates exactes et réponse sur la recevabilité validés.',
      hints: [
        'Relisez la règle d’entrée en vigueur : ni le vote ni la promulgation ne déclenchent le jour franc.',
        'Comptez J (parution le 22/05/2025) → J+1 (jour franc) → J+2 (entrée en vigueur).',
        'Pour Q5, comparez le 26 mai à la date de vigueur trouvée à Q4 et appliquez la maxime d’opposabilité.'
      ]
    },
    starter:
      '# Exercice — La loi des registres du commerce\n' +
      '# Dates au format JJ/MM/AAAA (par exemple 15/03/2024).\n\n' +
      '[Question 1 — Le point de départ du jour franc]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Le vote à l’Assemblée nationale', 'La promulgation par le Président', 'La parution au Journal officiel'] }) + '\nA_COMPLETER\n\n' +
      '[Question 2 — Durée en heures du jour franc (le nombre seul)]\n# @widget:number\nA_COMPLETER\n\n' +
      '[Question 3 — Date du jour franc]\nA_COMPLETER\n\n' +
      '[Question 4 — Date d’entrée en vigueur]\nA_COMPLETER\n\n' +
      '[Question 5 — Recevabilité de l’ignorance de la loi]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Parution le mercredi 10/06/2026',
        expected: 'jour franc le 11/06/2026 → entrée en vigueur le 12/06/2026'
      }
    ],
    tests: [
      { label: 'Question 1 — Le point de départ du jour franc', stdin: 'q:1', expected: '3' },
      { label: 'Question 2 — Durée en heures du jour franc', stdin: 'q:2', expected: '24' },
      { label: 'Question 3 — Date du jour franc', stdin: 'q:3', expected: '23/05/2025||23/5/2025||23/05||23 mai 2025' },
      { label: 'Question 4 — Date d’entrée en vigueur', stdin: 'q:4', expected: '24/05/2025||24/5/2025||24/05||24 mai 2025' },
      { label: 'Question 5 — Recevabilité de l’ignorance de la loi', stdin: 'q:5', expected: 'Non' }
    ],
    solution:
      '[Question 1 — Le point de départ du jour franc]\n3\n\n' +
      '[Question 2 — Durée en heures du jour franc]\n24\n\n' +
      '[Question 3 — Date du jour franc]\n23/05/2025\n\n' +
      '[Question 4 — Date d’entrée en vigueur]\n24/05/2025\n\n' +
      '[Question 5 — Recevabilité de l’ignorance de la loi]\nNon',
    takeaway: 'Le jour franc (24 h) court depuis la parution (22/05/2025) : jour franc le 23/05/2025, vigueur le 24/05/2025. Le 26/05, nul n’est censé ignorer la loi.'
  }),

  /* ---------- 5. Semi-guidé (ID historique dr-c5-e2) ---------- */
  entry({
    id: 'dr-c5-e2',
    position: 5,
    title: 'Le plafonnement d’une taxe mensuelle à Tsévié',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.vigueur-loi-temps', 'concept.non-retroactivite', 'concept.effet-immediat'],
      format: 'Étude de cas togolaise fictive — 6 questions',
      context: 'Dans ce cas pratique pédagogique (loi fictive portant sur un régime légal sans contrat privé), Mme Sika Alipo acquitte chaque mois depuis avril 2022 une taxe légale d’occupation du domaine public communal de 350 000 FCFA à Tsévié. Une loi nouvelle publiée au Journal officiel le vendredi 6 décembre 2024 plafonne cette taxe mensuelle à 300 000 FCFA.',
      given: 'État du dossier fiscal au 15 décembre 2024 :\n' +
        'Taxes d’avril 2022 à novembre 2024 : toutes payées et quittancées (dernière quittance le 30/11/2024).\n' +
        'Nouvelle demande d’occupation déposée le 15 décembre 2024 pour les échéances à partir de janvier 2025.\n' +
        'Litige sur une pénalité de 2022 : jugé définitivement en dernier ressort le 10 mai 2024.',
      expected: 'Q1 : date d’entrée en vigueur de la loi (JJ/MM/AAAA). Q2 : qualification des taxes payées jusqu’en novembre 2024 (éteintes ou nouvelles ?). Q3 : qualification de la demande créée le 15 décembre 2024 (éteinte ou nouvelle ?). Q4 : montant mensuel maximum dû à partir de janvier 2025 (le nombre seul en FCFA, sans espace ni unité). Q5 et Q6 : sélectionnez Oui ou Non.',
      example: 'Exemple voisin (Aného, non évalué) : pour une taxe légale de 200 000 FCFA plafonnée à 150 000 FCFA par une loi publiée le 01/03/2026 (vigueur le 03/03/2026), les échéances déjà quittancées restent sous l’ancienne règle et les demandes créées après la vigueur passent au nouveau plafond.',
      success: 'Date de vigueur, qualifications des deux séries de situations (antérieure achevée vs créée après), plafond chiffré et réponses aux deux questions de non-rétroactivité validés.',
      hints: [
        'Posez d’abord la date de vigueur à partir de la parution du 06/12/2024 (J → J+1 → J+2).',
        'Pour Q2 et Q3, comparez chaque date à la date de vigueur trouvée à Q1 (support, p. 30).',
        'Pour Q5 et Q6, demandez-vous si rouvrir un jugement définitif ou rembourser des taxes quittancées reviendrait à faire rétroagir la loi.'
      ]
    },
    starter:
      '# Exercice — Le plafonnement d’une taxe mensuelle à Tsévié\n' +
      '# Date au format JJ/MM/AAAA ; montant : le nombre seul en FCFA sans espace.\n\n' +
      '[Question 1 — Date d’entrée en vigueur de la loi nouvelle]\nA_COMPLETER\n\n' +
      '[Question 2 — Nature des taxes payées jusqu’en novembre 2024]\nA_COMPLETER\n\n' +
      '[Question 3 — Nature de la demande créée le 15 décembre 2024]\nA_COMPLETER\n\n' +
      '[Question 4 — Montant mensuel maximum à partir de janvier 2025 (le nombre seul)]\n# @widget:number\nA_COMPLETER\n\n' +
      '[Question 5 — Réouverture possible du litige jugé en mai 2024]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n\n' +
      '[Question 6 — Remboursement du trop-perçu antérieur]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Cas fictif d’Aného : taxe légale plafonnée de 200 000 à 150 000 FCFA, loi publiée le 01/03/2026.',
        expected: 'vigueur le 03/03/2026 ; ancien acquis, futur au plafond 150 000'
      }
    ],
    tests: [
      { label: 'Question 1 — Date d’entrée en vigueur de la loi nouvelle', stdin: 'q:1', expected: '08/12/2024||8/12/2024||08/12||8 décembre 2024||8 decembre 2024' },
      { label: 'Question 2 — Nature des taxes payées jusqu’en novembre 2024', stdin: 'q:2', expected: 'eteintes||eteinte||situations eteintes||situation eteinte||des situations eteintes||achevees||achevee' },
      { label: 'Question 3 — Nature de la demande créée le 15 décembre 2024', stdin: 'q:3', expected: 'nouvelle||nouvelles||situation nouvelle||une situation nouvelle||posterieure||creee posterieurement' },
      { label: 'Question 4 — Montant mensuel maximum à partir de janvier 2025 (en FCFA)', stdin: 'q:4', expected: '300000' },
      { label: 'Question 5 — Réouverture possible du litige jugé en mai 2024', stdin: 'q:5', expected: 'Non' },
      { label: 'Question 6 — Remboursement du trop-perçu antérieur', stdin: 'q:6', expected: 'Non' }
    ],
    solution:
      '[Question 1 — Date d’entrée en vigueur de la loi nouvelle]\n08/12/2024\n\n' +
      '[Question 2 — Nature des taxes payées jusqu’en novembre 2024]\neteintes\n\n' +
      '[Question 3 — Nature de la demande créée le 15 décembre 2024]\nnouvelle\n\n' +
      '[Question 4 — Montant mensuel maximum à partir de janvier 2025 (en FCFA)]\n300000\n\n' +
      '[Question 5 — Réouverture possible du litige jugé en mai 2024]\nNon\n\n' +
      '[Question 6 — Remboursement du trop-perçu antérieur]\nNon',
    takeaway: 'Vigueur le 08/12/2024. Taxes payées jusqu’en novembre et litige jugé en mai : situations achevées (loi ancienne, ni réouverture ni remboursement). Demande du 15/12/2024 et échéances 2025 : situation nouvelle soumise à la loi nouvelle (plafond 300 000 FCFA, support p. 30).'
  }),

  /* ---------- 6. Autonome (ID historique dr-c5-e3) ---------- */
  entry({
    id: 'dr-c5-e3',
    position: 6,
    title: 'La réforme du transport urbain de Lomé',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.abrogation'],
      format: 'Étude de cas togolaise fictive — 6 questions',
      context: 'Dans ce cas pratique fictif, une loi n° 12 de 2016 régit les taxis-motos à Lomé. Une loi fictive n° 7 de 2025 portant réforme du transport paraît au Journal officiel le 10 janvier 2025 : vous déterminez le sort exact de chacun des trois articles de 2016.',
      given: 'Articles de la loi fictive n° 12 de 2016 :\n' +
        'Article 4 : « les taxis-motos doivent être de couleur jaune ».\n' +
        'Article 9 : « tout conducteur doit être âgé d’au moins 21 ans ».\n' +
        'Article 15 : « l’autorisation d’exercer est délivrée pour deux ans ».\n' +
        'Dispositions de la loi fictive n° 7 de 2025 :\n' +
        'Article 1er : « sont abrogées les dispositions de la loi n° 12 de 2016 relatives à la couleur des véhicules de transport ».\n' +
        'Article 3 : « l’autorisation d’exercer le transport urbain est délivrée pour cinq ans » (sans citer l’article 15).',
      expected: 'Q1, Q3 et Q5 : sélectionnez Oui ou Non. Q2 et Q4 : forme de chaque abrogation (« expresse » ou « tacite »). Q6 : sélectionnez la portée temporelle exacte de l’abrogation.',
      example: 'Exemple voisin (kiosques de Kara, non évalué) : une clause qui supprime nommément un ancien article diffère d’un nouvel horaire qui contredit l’ancien sans le citer ; les dispositions intactes survivent.',
      success: 'Le sort des trois articles (Q1 à Q5) et la portée temporelle de l’abrogation (Q6) sont exacts.',
      hints: [
        'Comparez l’article 1er de 2025 (mention directe de la couleur) et l’article 3 de 2025 (deux durées contraires sans mention du numéro 15).',
        'Vérifiez si la loi de 2025 mentionne ou contredit la condition d’âge minimum de 21 ans.',
        'Pour Q6, relisez la lettre A du repère E-T-A sur ce que l’abrogation laisse intact dans le passé.'
      ]
    },
    starter:
      '# Exercice — La réforme du transport urbain de Lomé\n' +
      '# Questions 2 et 4 : répondez strictement par expresse ou tacite.\n\n' +
      '[Question 1 — Le sort de l’article 4]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n\n' +
      '[Question 2 — La nature de la première abrogation]\nA_COMPLETER\n\n' +
      '[Question 3 — Le sort de l’article 15]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n\n' +
      '[Question 4 — La nature de la seconde abrogation]\nA_COMPLETER\n\n' +
      '[Question 5 — Le sort de l’article 9]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n\n' +
      '[Question 6 — La portée de l’abrogation dans le temps]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Uniquement pour l’avenir', 'Rétroactivement sur le passé', 'Uniquement dans la capitale'] }) + '\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Réforme des kiosques de Kara : un article cité, un article contredit, un article inchangé.',
        expected: 'trois issues distinctes (expresse, tacite, survie)'
      }
    ],
    tests: [
      { label: 'Question 1 — Le sort de l’article 4', stdin: 'q:1', expected: 'Oui' },
      { label: 'Question 2 — La nature de la première abrogation', stdin: 'q:2', expected: 'expresse||abrogation expresse||l\'abrogation expresse||l abrogation expresse' },
      { label: 'Question 3 — Le sort de l’article 15', stdin: 'q:3', expected: 'Oui' },
      { label: 'Question 4 — La nature de la seconde abrogation', stdin: 'q:4', expected: 'tacite||abrogation tacite||l\'abrogation tacite||l abrogation tacite' },
      { label: 'Question 5 — Le sort de l’article 9', stdin: 'q:5', expected: 'Non' },
      { label: 'Question 6 — La portée de l’abrogation dans le temps', stdin: 'q:6', expected: '1' }
    ],
    solution:
      '[Question 1 — Le sort de l’article 4]\nOui\n\n' +
      '[Question 2 — La nature de la première abrogation]\nexpresse\n\n' +
      '[Question 3 — Le sort de l’article 15]\nOui\n\n' +
      '[Question 4 — La nature de la seconde abrogation]\ntacite\n\n' +
      '[Question 5 — Le sort de l’article 9]\nNon\n\n' +
      '[Question 6 — La portée de l’abrogation dans le temps]\n1',
    takeaway: 'Article 4 : abrogation expresse. Article 15 : abrogation tacite (incompatibilité 2 ans / 5 ans). Article 9 : non abrogé. Toute abrogation vaut uniquement pour l’avenir.'
  })
];

module.exports = exercises;
