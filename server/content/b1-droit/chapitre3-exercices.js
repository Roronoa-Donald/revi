'use strict';

/**
 * Exercices du chapitre 3 de « Droit B1 » (Vague 2) — L'organisation judiciaire togolaise.
 * 100 % `language: 'analyse'`, droit togolais (loi N° 2019-015, TPI / Cour d'Appel / Cour Suprême).
 * Révisé après relecture A.6 : suppression des fuites dans dr-c3-e2 / e4 / e5 / e6,
 * vol simple dans dr-c3-e1 Dossier D, distinction juge / magistrat.
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');

const entry = (spec) => contractEntry(spec, 3);

const exercises = [
  /* ---------- 1. Guidé : principes de justice et garanties ---------- */
  entry({
    id: 'dr-c3-e4',
    position: 1,
    title: 'Relier les principes de la justice à leurs garanties',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.service-public-justice', 'concept.separation-egalite'],
      format: 'Grille d’appariement et menus fermés',
      context: 'Vous vérifiez votre maîtrise des principes fondateurs de la justice togolaise avant d’analyser des litiges concrets.',
      given: 'Cas 1 : quatre notions à relier (justice service public, inamovibilité, CSM, article 2 de la Constitution).\nCas 2 : unique situation où une riposte immédiate sans juge est admise.\nCas 3 : sens de la formule de Montesquieu (« le pouvoir arrête le pouvoir »).',
      expected: 'Cas 1 : quatre associations exactes. Cas 2 et Cas 3 : choisissez la réponse correcte.',
      example: 'Exemple voisin (non évalué) : un voisin qui détruit lui-même le mur d’un autre sans décision de justice viole l’interdiction de la justice privée.',
      success: 'Quatre associations justes et deux réponses exactes.',
      hints: [
        'Relisez les deux premiers blocs : distinguez le monopole étatique de juger, la protection des juges contre l’arbitraire et l’égalité constitutionnelle.',
        'L’exception sans juge est strictement encadrée par la loi en cas d’agression immédiate.',
        'Montesquieu a formulé le premier grand principe d’équilibre entre les trois pouvoirs de l’État.'
      ]
    },
    starter: grid('dr-c3-e4', 'Principes et garanties de la justice', [
      {
        label: 'Associer chaque notion à sa fonction',
        data: ['Reliez chaque notion de gauche à son rôle exact à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Service public de la justice',
            'Inamovibilité des juges',
            'Conseil Supérieur de la Magistrature',
            'Article 2 de la Constitution togolaise'
          ],
          right: [
            'Garantit l’égalité de tous devant la loi',
            'Interdit de déplacer ou suspendre arbitrairement un juge',
            'Veille à l’indépendance de la magistrature',
            'Confie la fonction de juger exclusivement à l’État'
          ]
        })
      },
      {
        label: 'Unique riposte immédiate sans juge',
        data: ['Quelle est la seule situation strictement encadrée où un particulier peut riposter sans attendre un juge ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Le recouvrement d’un loyer impayé depuis trois mois',
            'La légitime défense strictement encadrée par la loi',
            'Une décision votée par un comité de quartier'
          ]
        })
      },
      {
        label: 'Principe de Montesquieu',
        data: ['Quel grand principe la formule « le pouvoir arrête le pouvoir » résume-t-elle ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'La séparation des pouvoirs (législatif, exécutif, judiciaire)',
            'Le double degré de juridiction',
            'La hiérarchie des normes'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Voisin qui démolit un mur sans jugement', expected: 'justice privée interdite' }],
    tests: [
      { label: 'Quatre notions et garanties', stdin: 'cas:1', expected: '1=4 2=2 3=3 4=1' },
      { label: 'Exception encadrée sans juge', stdin: 'cas:2', expected: '2' },
      { label: 'Formule de Montesquieu', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=4 2=2 3=3 4=1', '2', '1']),
    takeaway: 'Juger est un service public de l’État, garanti par la séparation des pouvoirs (inamovibilité + CSM) et l’égalité devant la loi.'
  }),

  /* ---------- 2. Guidé : double degré de juridiction ---------- */
  entry({
    id: 'dr-c3-e5',
    position: 2,
    title: 'Maîtriser le double degré de juridiction',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.double-degre'],
      format: 'Grille de menus fermés et saisie courte',
      context: 'Vous vérifiez les règles exactes du double degré de juridiction (finalité, étendue de l’appel, limite du nombre de degrés).',
      given: 'Cas 1 : finalité principale du double degré.\nCas 2 : étendue du contrôle au second degré.\nCas 3 : nombre maximal de degrés qui examinent les faits d’un litige (un chiffre).',
      expected: 'Cas 1 et Cas 2 : choisissez l’option exacte. Cas 3 : saisissez le nombre seul.',
      example: 'Exemple voisin (non évalué) : si un premier juge condamne à 500 000 FCFA, l’appel permet un second examen complet qui peut confirmer ou modifier la somme.',
      success: 'Les deux diagnostics fermés et le chiffre exact sont validés.',
      hints: [
        'Relisez le troisième bloc : pourquoi offre-t-on un second examen à un plaideur insatisfait ?',
        'Demandez-vous si le juge d’appel se borne à vérifier la date du jugement ou s’il reprend tout le fond de l’affaire.',
        'Le nom même du principe indique combien de degrés examinent les faits.'
      ]
    },
    starter: grid('dr-c3-e5', 'Règles du double degré', [
      {
        label: 'Finalité du double degré',
        data: ['À quoi sert principalement le double degré de juridiction ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'À supprimer le premier degré pour gagner du temps',
            'À permettre le rattrapage des erreurs éventuelles des premiers juges',
            'À confier les litiges à des arbitres privés'
          ]
        })
      },
      {
        label: 'Étendue de l’examen au second degré',
        data: ['Lorsqu’un dossier arrive au second degré, que fait la juridiction ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Elle réexamine le litige (faits et droit) et peut modifier la décision',
            'Elle vérifie uniquement les dates et signatures sans relire le litige',
            'Elle rejette automatiquement tout appel d’une entreprise'
          ]
        })
      },
      {
        label: 'Nombre de degrés examinant les faits',
        data: ['Combien de degrés au maximum examinent les faits d’un litige ? Saisissez le nombre seul.'],
        widget: 'number'
      }
    ]),
    examples: [{ stdin: 'Condamnation contestée en appel', expected: 'second examen complet du litige' }],
    tests: [
      { label: 'Finalité du double degré', stdin: 'cas:1', expected: '2' },
      { label: 'Étendue de l’examen en appel', stdin: 'cas:2', expected: '1' },
      { label: 'Nombre maximal de degrés sur les faits', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['2', '1', '2']),
    takeaway: 'Le double degré offre deux examens sur les faits pour corriger d’éventuelles erreurs ; il n’existe pas de troisième instance sur les faits.'
  }),

  /* ---------- 3. Semi-guidé : juridictions togolaises ---------- */
  entry({
    id: 'dr-c3-e6',
    position: 3,
    title: 'Associer chaque juridiction togolaise à son rôle',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.juridictions-togolaises', 'concept.double-degre'],
      format: 'Grille d’appariement et menus fermés',
      context: 'Vous classez les quatre types de juridictions togolaises (Cour Suprême, TPI, juridictions spécialisées, Cour d’Appel) selon leur degré et leur mission.',
      given: 'Cas 1 : quatre juridictions à associer à leur rôle exact.\nCas 2 : matières couvertes par le TPI en premier degré.\nCas 3 : contrôle exercé par la Cour Suprême sur pourvoi.',
      expected: 'Cas 1 : quatre associations exactes. Cas 2 et Cas 3 : choisissez la réponse exacte.',
      example: 'Exemple voisin (non évalué) : une demande de pension alimentaire jamais jugée à Kara relève du 1er degré.',
      success: 'Quatre associations justes et deux réponses exactes.',
      hints: [
        'Appuyez-vous sur le repère TPI → Cour d’Appel → Cour Suprême et distinguez droit commun et compétence ciblée.',
        'Vérifiez dans le cours si le TPI traite seulement le civil ou à la fois le civil et le pénal.',
        'La Cour Suprême ne refait pas l’enquête sur les faits.'
      ]
    },
    starter: grid('dr-c3-e6', 'Carte des juridictions togolaises', [
      {
        label: 'Associer chaque juridiction à sa compétence',
        data: ['Reliez chaque juridiction de gauche à son rôle à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['Cour Suprême', 'Tribunal de Première Instance (TPI)', 'Juridictions spécialisées', 'Cour d’Appel'],
          right: [
            'Compétentes sur des matières déterminées',
            'Juridiction du deuxième degré réexaminant les décisions des TPI',
            'Juge suprême contrôlant le droit (civil, pénal, administratif)',
            'Juridiction de droit commun du premier degré'
          ]
        })
      },
      {
        label: 'Compétence du TPI au premier degré',
        data: ['Quelles affaires le TPI juge-t-il en premier ressort ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Uniquement les affaires civiles',
            'Les affaires civiles comme les affaires pénales',
            'Uniquement les recours contre les décisions d’appel'
          ]
        })
      },
      {
        label: 'Objet du contrôle de la Cour Suprême',
        data: ['Lorsque la Cour Suprême est saisie d’un pourvoi, que contrôle-t-elle ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Uniquement la conformité au droit de la décision attaquée',
            'Uniquement les témoignages de première instance',
            'La validité des arrêtés municipaux non contestés'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Demande de pension alimentaire jamais jugée', expected: 'premier degré → TPI' }],
    tests: [
      { label: 'Quatre juridictions', stdin: 'cas:1', expected: '1=3 2=4 3=1 4=2' },
      { label: 'Matières jugées par le TPI', stdin: 'cas:2', expected: '2' },
      { label: 'Contrôle de la Cour Suprême', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=3 2=4 3=1 4=2', '2', '1']),
    takeaway: 'TPI (1er degré, civil et pénal) → Cour d’Appel (2e degré, réexamen complet) → Cour Suprême (contrôle du droit) ; juridictions spécialisées sur matières déterminées.'
  }),

  /* ---------- 4. Semi-guidé (ID historique dr-c3-e1) ---------- */
  entry({
    id: 'dr-c3-e1',
    position: 4,
    title: 'Quatre dossiers au bureau d’ordre de Lomé',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.juridictions-togolaises', 'concept.double-degre'],
      format: 'Étude de cas togolaise — 5 questions',
      context: 'Le lundi 6 octobre 2025, au bureau d’ordre du palais de justice de Lomé, le greffier reçoit quatre dossiers de droit commun à orienter selon leur degré de juridiction.',
      given: 'Quatre dossiers déposés à Lomé :\n' +
        'Dossier A — Mme Ayélé Dzitri réclame 400 000 FCFA de loyers impayés à son locataire de Tokoin : première demande, le litige n’a jamais été jugé.\n' +
        'Dossier B — La SARL Mawuli Trans, condamnée par le premier juge de Lomé le 3 juin 2025, veut faire réexaminer le litige par la juridiction supérieure.\n' +
        'Dossier C — Après la décision du second degré, une question de droit a été tranchée de façon divergente : une partie veut saisir le juge suprême.\n' +
        'Dossier D — Un vol simple a été commis au marché d’Adawlato : des poursuites pénales sont engagées pour la première fois.',
      expected: 'Questions 1 à 4 : sélectionnez la juridiction compétente à Lomé dans chaque menu. Question 5 : sélectionnez le principe qui permet à un plaideur insatisfait de saisir une juridiction supérieure.',
      example: 'Exemple voisin (bureau d’ordre de Kara, non évalué) : une demande jamais jugée va au 1er degré ; un recours contre ce jugement va au 2e degré ; un pourvoi sur le droit va au juge suprême.',
      success: 'Les quatre juridictions compétentes (Q1 à Q4) et le nom exact du principe (Q5) sont validés.',
      hints: [
        'Vérifiez d’abord si l’affaire a déjà été jugée une fois, deux fois, ou jamais.',
        'Le premier degré de droit commun à Lomé traite aussi bien les affaires civiles (dossier A) que pénales (dossier D).',
        'Pour Q5, repensez au troisième grand principe de l’organisation judiciaire.'
      ]
    },
    starter:
      '# Exercice — Quatre dossiers au bureau d’ordre de Lomé\n' +
      '# Questions 1 à 5 : sélectionnez l’option exacte dans chaque menu.\n\n' +
      '[Question 1 — Juridiction compétente pour le dossier A]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Tribunal de première instance de Lomé (TPI)', 'Cour d’Appel de Lomé', 'Cour Suprême', 'Conseil supérieur de la magistrature'] }) + '\nA_COMPLETER\n\n' +
      '[Question 2 — Juridiction compétente pour le dossier B]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Tribunal de première instance de Lomé (TPI)', 'Cour d’Appel de Lomé', 'Cour Suprême', 'Conseil supérieur de la magistrature'] }) + '\nA_COMPLETER\n\n' +
      '[Question 3 — Juridiction compétente pour le dossier C]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Tribunal de première instance de Lomé (TPI)', 'Cour d’Appel de Lomé', 'Cour Suprême', 'Conseil supérieur de la magistrature'] }) + '\nA_COMPLETER\n\n' +
      '[Question 4 — Juridiction compétente pour le dossier D]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Tribunal de première instance de Lomé (TPI)', 'Cour d’Appel de Lomé', 'Cour Suprême', 'Conseil supérieur de la magistrature'] }) + '\nA_COMPLETER\n\n' +
      '[Question 5 — Le principe du recours au degré supérieur]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Primauté de la coutume locale', 'Double degré de juridiction', 'Séparation des pouvoirs', 'Inamovibilité des juges'] }) + '\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Bureau d’ordre de Kara : affaire neuve → 1er degré ; appel → 2e degré ; pourvoi → juge suprême.',
        expected: 'routage selon le degré'
      }
    ],
    tests: [
      { label: 'Question 1 — Juridiction compétente pour le dossier A', stdin: 'q:1', expected: '1' },
      { label: 'Question 2 — Juridiction compétente pour le dossier B', stdin: 'q:2', expected: '2' },
      { label: 'Question 3 — Juridiction compétente pour le dossier C', stdin: 'q:3', expected: '3' },
      { label: 'Question 4 — Juridiction compétente pour le dossier D', stdin: 'q:4', expected: '1' },
      { label: 'Question 5 — Le principe du recours au degré supérieur', stdin: 'q:5', expected: '2' }
    ],
    solution:
      '[Question 1 — Juridiction compétente pour le dossier A]\n1\n\n' +
      '[Question 2 — Juridiction compétente pour le dossier B]\n2\n\n' +
      '[Question 3 — Juridiction compétente pour le dossier C]\n3\n\n' +
      '[Question 4 — Juridiction compétente pour le dossier D]\n1\n\n' +
      '[Question 5 — Le principe du recours au degré supérieur]\n2',
    takeaway: 'Dossiers A et D (jamais jugés, civil et pénal) : TPI de Lomé. Dossier B (appel) : Cour d’Appel de Lomé. Dossier C (pourvoi) : Cour Suprême. Principe : double degré de juridiction.'
  }),

  /* ---------- 5. Semi-guidé (ID historique dr-c3-e2) ---------- */
  entry({
    id: 'dr-c3-e2',
    position: 5,
    title: 'Affaire Adjo contre Kodjo : le parcours judiciaire d’un litige civil',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.double-degre', 'concept.juridictions-togolaises'],
      format: 'Étude de cas togolaise — 6 questions',
      context: 'En février 2024, M. Tetteh Adjo et son voisin M. Yao Kodjo, tous deux particuliers domiciliés à Lomé, entrent en litige civil à propos d’un prêt d’argent entre particuliers resté impayé. Le dossier traverse plusieurs degrés de juridiction de droit commun entre mars 2024 et février 2025.',
      given: 'Chronologie du dossier civil :\n' +
        '15 mars 2024 — La juridiction de droit commun du premier degré à Lomé condamne M. Kodjo à rembourser 1 200 000 FCFA à M. Adjo.\n' +
        '20 février 2025 — Saisie de l’appel, la Cour d’Appel de Lomé reprend l’entier dossier et ramène la condamnation à 800 000 FCFA.\n' +
        '25 février 2025 — M. Kodjo demande à son avocat « une troisième instance pour faire rejuger les faits une dernière fois ».',
      expected: 'Répondez aux 6 questions : Q1, Q2, Q4, Q5 et Q6 dans les menus fermés ; Q3 nom de la juridiction compétente pour l’étape suivante.',
      example: 'Exemple voisin (Kpalimé, non évalué) : un litige passe par le 1er degré, puis un second examen complet au 2e degré, avant un ultime contrôle juridique au sommet.',
      success: 'Les six réponses décrivent sans erreur le rôle de chaque juridiction et les limites du double degré.',
      hints: [
        'Pour Q1, identifiez la juridiction togolaise de droit commun du 1er degré à Lomé ; pour Q2, choisissez ce que la Cour d’Appel fait du litige.',
        'Au-delà du second degré, une seule juridiction existe au sommet : elle ne revoit plus les faits.',
        'Pour Q6, relisez dans le cours le bénéfice concret du second examen face aux décisions des premiers juges.'
      ]
    },
    starter:
      '# Exercice — Affaire Adjo contre Kodjo : le parcours judiciaire d’un litige civil\n' +
      '# Lisez la chronologie ci-dessus, puis répondez à chaque question.\n\n' +
      '[Question 1 — La juridiction du premier degré]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Tribunal de première instance de Lomé (TPI)', 'Cour d’Appel de Lomé', 'Cour Suprême'] }) + '\nA_COMPLETER\n\n' +
      '[Question 2 — Le rôle de la Cour d’Appel]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Contrôler uniquement la forme sans relire les faits', 'Réexaminer entièrement le litige (faits et droit)', 'Promulguer une nouvelle loi'] }) + '\nA_COMPLETER\n\n' +
      '[Question 3 — La juridiction de l’étape suivante]\nA_COMPLETER\n\n' +
      '[Question 4 — L’existence d’une troisième instance sur les faits]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n\n' +
      '[Question 5 — Ce que contrôle la juridiction suivante]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Les faits seuls sans les règles', 'Uniquement le droit (l’application de la loi)', 'Les motifs moraux des parties'] }) + '\nA_COMPLETER\n\n' +
      '[Question 6 — L’utilité du double degré]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Supprimer tout recours possible', 'Permettre de rattraper les erreurs éventuelles des premiers juges', 'Accélérer l’exécution sans examen'] }) + '\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Litige à Kpalimé passant par le 1er degré, l’appel, puis un pourvoi.',
        expected: 'deux regards sur le fond, puis contrôle juridique uniquement'
      }
    ],
    tests: [
      { label: 'Question 1 — La juridiction du premier degré', stdin: 'q:1', expected: '1' },
      { label: 'Question 2 — Le rôle de la Cour d’Appel', stdin: 'q:2', expected: '2' },
      { label: 'Question 3 — La juridiction de l’étape suivante', stdin: 'q:3', expected: 'cour supreme||la cour supreme||haute juridiction' },
      { label: 'Question 4 — L’existence d’une troisième instance sur les faits', stdin: 'q:4', expected: 'Non' },
      { label: 'Question 5 — Ce que contrôle la juridiction suivante', stdin: 'q:5', expected: '2' },
      { label: 'Question 6 — L’utilité du double degré', stdin: 'q:6', expected: '2' }
    ],
    solution:
      '[Question 1 — La juridiction du premier degré]\n1\n\n' +
      '[Question 2 — Le rôle de la Cour d’Appel]\n2\n\n' +
      '[Question 3 — La juridiction de l’étape suivante]\ncour supreme\n\n' +
      '[Question 4 — L’existence d’une troisième instance sur les faits]\nNon\n\n' +
      '[Question 5 — Ce que contrôle la juridiction suivante]\n2\n\n' +
      '[Question 6 — L’utilité du double degré]\n2',
    takeaway: 'TPI de Lomé (1er degré) → Cour d’Appel (réexamine le litige) → Cour Suprême (vérifie seul le droit, pas de 3e instance sur les faits). Utilité du double degré : rattraper les erreurs des premiers juges.'
  }),

  /* ---------- 6. Autonome (ID historique dr-c3-e3) ---------- */
  entry({
    id: 'dr-c3-e3',
    position: 6,
    title: 'La bailleuse d’Atakpamé et la justice privée',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.service-public-justice', 'concept.separation-egalite'],
      format: 'Étude de cas togolaise — 6 questions',
      context: 'Le samedi 8 février 2025, à Atakpamé, M. Tetteh Kpodé doit 150 000 FCFA de loyers à sa bailleuse, Mme Ama Tchandi. Excédée, elle force le cadenas de l’appartement avec deux neveux et emporte le téléviseur et le réfrigérateur. Le soir même, au comité de quartier, un ancien propose que le comité juge désormais les litiges du quartier et impose ses décisions.',
      given: 'Faits du 8 février 2025 à Atakpamé :\n' +
        '1. Saisie forcée des appareils du locataire par la bailleuse sans décision de justice.\n' +
        '2. Proposition d’un comité de quartier de rendre des jugements obligatoires entre habitants.\n' +
        '3. Rappel des garanties d’indépendance de la justice étatique (Montesquieu, statut des juges, organe gardien).',
      expected: 'Répondez aux 6 questions : Q1, Q3, Q5 et Q6 dans les menus fermés ; Q2 titulaire de la fonction de juger (un mot) ; Q4 garantie interdisant de déplacer ou suspendre arbitrairement un juge (un mot).',
      example: 'Exemple voisin (Dapaong, non évalué) : un voisin qui abat de nuit un mur empiétant sur son terrain agit hors du service public de la justice et s’expose à des poursuites.',
      success: 'Les six réponses identifient exactement la maxime, le titulaire du pouvoir de juger, le statut du comité de quartier et les trois garanties d’indépendance.',
      hints: [
        'Relisez le premier bloc pour la maxime fondamentale interdisant la justice privée et l’institution qui détient le monopole de juger.',
        'Un groupe local peut tenter une conciliation amiable, jamais imposer des jugements contraignants.',
        'Relisez le repère S-I-C-E pour retrouver la garantie personnelle des juges, l’organe gardien et le nom du principe de Montesquieu.'
      ]
    },
    starter:
      '# Exercice — La bailleuse d’Atakpamé et la justice privée\n' +
      '# Lisez le cas complet ci-dessus, puis répondez à chaque question dans son bloc.\n\n' +
      '[Question 1 — La maxime violée]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Nul ne peut se faire justice à soi-même', 'La coutume l’emporte sur la loi écrite', 'Nul n’est censé ignorer la loi'] }) + '\nA_COMPLETER\n\n' +
      '[Question 2 — Le titulaire de la fonction de juger]\nA_COMPLETER\n\n' +
      '[Question 3 — Le pouvoir du comité de quartier]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n\n' +
      '[Question 4 — La garantie des juges contre l’arbitraire]\nA_COMPLETER\n\n' +
      '[Question 5 — L’organe gardien de l’indépendance]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Le ministère du Commerce', 'Le Conseil supérieur de la magistrature (CSM)', 'Le bureau d’ordre du TPI', 'Le comité de quartier'] }) + '\nA_COMPLETER\n\n' +
      '[Question 6 — Le nom du principe de Montesquieu]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['La hiérarchie des normes', 'La séparation des pouvoirs', 'La coutume internationale'] }) + '\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Voisin de Dapaong qui démolit un mur sans jugement.',
        expected: 'recours obligatoire au tribunal étatique'
      }
    ],
    tests: [
      { label: 'Question 1 — La maxime violée', stdin: 'q:1', expected: '1' },
      { label: 'Question 2 — Le titulaire de la fonction de juger', stdin: 'q:2', expected: 'etat||l\'etat||l etat' },
      { label: 'Question 3 — Le pouvoir du comité de quartier', stdin: 'q:3', expected: 'Non' },
      { label: 'Question 4 — La garantie des juges contre l’arbitraire', stdin: 'q:4', expected: 'inamovibilite||l\'inamovibilite||l inamovibilite' },
      { label: 'Question 5 — L’organe gardien de l’indépendance', stdin: 'q:5', expected: '2' },
      { label: 'Question 6 — Le nom du principe de Montesquieu', stdin: 'q:6', expected: '2' }
    ],
    solution:
      '[Question 1 — La maxime violée]\n1\n\n' +
      '[Question 2 — Le titulaire de la fonction de juger]\netat\n\n' +
      '[Question 3 — Le pouvoir du comité de quartier]\nNon\n\n' +
      '[Question 4 — La garantie des juges contre l’arbitraire]\ninamovibilite\n\n' +
      '[Question 5 — L’organe gardien de l’indépendance]\n2\n\n' +
      '[Question 6 — Le nom du principe de Montesquieu]\n2',
    takeaway: '« Nul ne peut se faire justice » : juger appartient à l’État, jamais à un créancier ni à un comité de quartier. L’indépendance du juge est protégée par l’inamovibilité, le CSM et la séparation des pouvoirs.'
  })
];

module.exports = exercises;
