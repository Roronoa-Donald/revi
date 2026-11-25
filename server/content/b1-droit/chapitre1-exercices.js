'use strict';

/**
 * Exercices du chapitre 1 de « Droit B1 » (Vague 2) — Généralités sur le droit.
 * 100 % mode étude de cas / grille d'analyse (language: 'analyse'), zéro éditeur de code.
 * Révisé après relecture A.6 : zéro notion Ch.2 dans dr-c1-e1, dr-c1-e6 Cas 1 corrigé,
 * zéro fuite entre dr-c1-e5 et dr-c1-e3.
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');

const entry = (spec) => contractEntry(spec, 1);

const exercises = [
  /* ---------- 1. Guidé : objectif / subjectif & caractères ---------- */
  entry({
    id: 'dr-c1-e4',
    position: 1,
    title: 'Distinguer droit objectif, droit subjectif et règle de droit',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.droit-objectif', 'concept.droits-subjectifs', 'concept.regle-de-droit'],
      format: 'Grille d’appariement et menus fermés',
      context: 'Avant de traiter des dossiers complets, vous vérifiez votre maîtrise du vocabulaire de base du chapitre 1 : droit objectif, droits subjectifs et caractères de la règle de droit.',
      given: 'Cas 1 : quatre expressions à associer à leur catégorie (code pénal, droit de vote, conseil de politesse, nomination nominative).\nCas 2 : une autorisation nominative accordée à une commerçante.\nCas 3 : le sens de la formule de Jean Carbonnier.',
      expected: 'Cas 1 : associez chaque expression à sa nature exacte. Cas 2 et Cas 3 : choisissez l’analyse exacte dans la liste.',
      example: 'Exemple voisin (non évalué) : « le droit commercial » rassemble des règles générales ; « le droit au nom » est une prérogative individuelle.',
      success: 'Quatre associations justes au cas 1 et deux diagnostics exacts aux cas 2 et 3.',
      hints: [
        'Un recueil de règles applicables à tous relève du droit objectif ; un pouvoir reconnu à une personne (« droit de… ») est un droit subjectif.',
        'Une décision qui désigne une personne ou une entreprise précise ne remplit pas la condition de généralité.',
        'Relisez la formule de Carbonnier dans le premier bloc : elle explique comment la norme générale fait naître une prérogative.'
      ]
    },
    starter: grid('dr-c1-e4', 'Vocabulaire du chapitre 1', [
      {
        label: 'Associer chaque exemple à sa catégorie',
        data: ['Reliez chaque élément de gauche à sa qualification juridique à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['Le code pénal', 'Le droit de vote', '« Soyez polis avec vos voisins »', '« M. Komi est nommé chef de marché »'],
          right: ['Mesure individuelle', 'Droit objectif', 'Règle morale', 'Droit subjectif']
        })
      },
      {
        label: 'Qualification d’une décision nominative',
        data: ['Une décision municipale indique : « Mme Akossiwa est autorisée à installer son stand au n° 5 ». Pourquoi n’est-ce pas une règle de droit ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Parce qu’un maire ne peut jamais signer de texte juridique',
            'Parce que l’acte vise une personne nommée : le caractère général et abstrait manque',
            'Parce que l’acte relève toujours d’une règle morale'
          ]
        })
      },
      {
        label: 'Portée de la formule de Jean Carbonnier',
        data: ['Que relie la phrase « si le droit permet, nous avons le droit de faire » ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Le droit objectif (la règle qui permet) et les droits subjectifs (la prérogative reconnue)',
            'Les sanctions administratives et les sanctions disciplinaires',
            'Le droit public et les règles religieuses'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Droit commercial → règles générales ; droit au nom → prérogative.', expected: 'association cohérente' }],
    tests: [
      { label: 'Quatre associations de base', stdin: 'cas:1', expected: '1=2 2=4 3=3 4=1' },
      { label: 'Décision nominative', stdin: 'cas:2', expected: '2' },
      { label: 'Formule de Carbonnier', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=2 2=4 3=3 4=1', '2', '1']),
    takeaway: 'Une règle de droit combine généralité et sanction étatique ; elle fonde les droits subjectifs reconnus à chaque personne.'
  }),

  /* ---------- 2. Guidé : quatre familles de sanctions ---------- */
  entry({
    id: 'dr-c1-e5',
    position: 2,
    title: 'Relier chaque sanction à sa famille',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.sanctions'],
      format: 'Grille d’appariement et choix fermé',
      context: 'Vous classez quatre mesures prononcées dans des cadres différents pour vérifier que vous maîtrisez les quatre familles de sanctions.',
      given: 'Cas 1 : quatre mesures à associer (peine de prison, dommages-intérêts, retrait d’autorisation par un préfet, blâme adressé à un employé).\nCas 2 : différence entre une amende pénale et des dommages-intérêts civils.\nCas 3 : qualification de l’exclusion d’un membre décidée par le bureau interne d’un ordre professionnel.',
      expected: 'Cas 1 : associez chaque mesure à sa famille. Cas 2 et Cas 3 : sélectionnez la bonne réponse.',
      example: 'Exemple voisin (non évalué) : la fermeture temporaire d’un dépôt non conforme décidée par le préfet relève de l’autorité publique administrative.',
      success: 'Quatre associations exactes au cas 1 et deux choix exacts aux cas 2 et 3.',
      hints: [
        'Utilisez le repère P-C-A-D : Pénale (État répressif), Civile (victime indemnisée), Administrative (administration), Disciplinaire (cadre interne).',
        'Pour distinguer amende et dommages-intérêts, demandez-vous qui reçoit l’argent.',
        'Un ordre professionnel qui exclut l’un de ses membres agit dans un cadre interne à la profession.'
      ]
    },
    starter: grid('dr-c1-e5', 'Les quatre familles de sanctions', [
      {
        label: 'Associer quatre mesures à leur famille',
        data: ['Reliez chaque mesure à sa famille de sanction.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['Peine d’emprisonnement', 'Dommages-intérêts pour un préjudice', 'Retrait d’autorisation par un préfet', 'Blâme adressé à un employé'],
          right: ['Sanction administrative', 'Sanction disciplinaire', 'Sanction pénale', 'Sanction civile']
        })
      },
      {
        label: 'Distinguer amende et dommages-intérêts',
        data: ['Quel critère sépare immédiatement l’amende pénale des dommages-intérêts civils ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'L’amende est toujours inférieure aux dommages-intérêts',
            'L’amende est versée à l’État pour punir ; les dommages-intérêts sont versés à la victime pour réparer',
            'Les dommages-intérêts sont décidés par la mairie, l’amende par un employeur'
          ]
        })
      },
      {
        label: 'Exclusion prononcée par un ordre professionnel',
        data: ['Dans quelle famille classe-t-on l’exclusion d’un membre décidée par le conseil interne de son ordre professionnel ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Sanction disciplinaire',
            'Sanction administrative',
            'Sanction pénale'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Fermeture d’un dépôt par le préfet → mesure administrative.', expected: 'administrative' }],
    tests: [
      { label: 'Appariement des quatre familles', stdin: 'cas:1', expected: '1=3 2=4 3=1 4=2' },
      { label: 'Amende vs dommages-intérêts', stdin: 'cas:2', expected: '2' },
      { label: 'Ordre professionnel', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=3 2=4 3=1 4=2', '2', '1']),
    takeaway: 'La nature de la mesure, son auteur et son bénéficiaire permettent toujours d’identifier la famille de sanction (P-C-A-D).'
  }),

  /* ---------- 3. Semi-guidé : droit public et droit privé ---------- */
  entry({
    id: 'dr-c1-e6',
    position: 3,
    title: 'Classer des matières entre droit public et droit privé',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.branches-du-droit'],
      format: 'Grille de choix fermés',
      context: 'Un étudiant de B1 prépare un tableau de synthèse sur les branches du droit. Il doit classer correctement chaque discipline et justifier la frontière entre droit public et droit privé.',
      given: 'Cas 1 : classement du droit fiscal.\nCas 2 : classement du droit du travail.\nCas 3 : classement des finances publiques (loi de finances, deniers publics) dans le support du cours.\nCas 4 : raison pour laquelle le droit civil reste du droit privé bien que ses lois soient votées par le Parlement.',
      expected: 'Sélectionnez la réponse exacte pour chacun des quatre cas.',
      example: 'Exemple voisin (non évalué) : le droit constitutionnel organise les pouvoirs de l’État et se rattache à la sphère publique.',
      success: 'Les quatre diagnostics sont exacts.',
      hints: [
        'Pour le cas 1, demandez-vous si la collecte de l’impôt relève de la puissance publique ou de relations entre particuliers.',
        'Pour le cas 2, repérez qui sont les deux parties liées par un contrat de travail dans une entreprise privée.',
        'Pour les cas 3 et 4, relisez les subdivisions du droit public (p. 17) et rappelez-vous que le critère tient aux rapports régis, non à l’auteur de la loi.'
      ]
    },
    starter: grid('dr-c1-e6', 'Grandes branches du droit', [
      {
        label: 'Branche du droit fiscal',
        data: ['Dans quelle grande branche classe-t-on le droit fiscal (impôts dus à l’État et aux collectivités) ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: ['Branche privée (rapports entre particuliers)', 'Branche publique (État et puissance publique)']
        })
      },
      {
        label: 'Branche du droit du travail',
        data: ['Dans quelle grande branche classe-t-on le droit du travail régissant un salarié et son employeur privé ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: ['Branche privée (rapports entre particuliers)', 'Branche publique (État et puissance publique)']
        })
      },
      {
        label: 'Classement des finances publiques dans le support',
        data: ['Dans quelle grande branche le support du cours classe-t-il les finances publiques (loi de finances, deniers publics) ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Droit privé, parce que des entreprises privées répondent aux appels d’offres',
            'Droit public, parce qu’elles régissent les opérations relatives aux deniers publics',
            'Hors du droit objectif'
          ]
        })
      },
      {
        label: 'Critère réel de la division public / privé',
        data: ['Pourquoi le droit civil appartient-il au droit privé alors que ses règles sont votées par le Parlement ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Parce que le critère porte sur les rapports régis (entre particuliers), non sur l’auteur de la loi',
            'Parce que les particuliers rédigent eux-mêmes le code civil',
            'Parce qu’il ne comporte aucune sanction civile'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Droit constitutionnel (organisation des pouvoirs de l’État).', expected: 'sphère publique' }],
    tests: [
      { label: 'Droit fiscal', stdin: 'cas:1', expected: '2' },
      { label: 'Droit du travail', stdin: 'cas:2', expected: '1' },
      { label: 'Place des finances publiques', stdin: 'cas:3', expected: '2' },
      { label: 'Critère public / privé', stdin: 'cas:4', expected: '1' }
    ],
    solution: gridSolution(['2', '1', '2', '1']),
    takeaway: 'Le critère entre droit public et droit privé tient à la nature des rapports régis : présence de la puissance publique ou relations entre particuliers.'
  }),

  /* ---------- 4. Semi-guidé (ID historique dr-c1-e1) ---------- */
  entry({
    id: 'dr-c1-e1',
    position: 4,
    title: 'Droit objectif et droits subjectifs : trois fiches du greffe',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.droit-objectif', 'concept.droits-subjectifs'],
      format: 'Grille de menus fermés et d’appariement',
      context: 'Un stagiaire au secrétariat juridique de Lomé classe trois fiches de notions vues dans ce chapitre entre règles de droit objectif et prérogatives de droits subjectifs.',
      given: 'Fiche 1 : droit de vote.\nFiche 2 : droit civil ; droit fiscal.\nFiche 3 : code pénal ; droit à l’image ; code du travail ; droit de propriété ; droit administratif.',
      expected: 'Cas 1 et Cas 2 : sélectionnez le classement et le bilan correspondants dans le menu. Cas 3 : associez chacun des cinq éléments à sa catégorie exacte.',
      example: 'Exemple voisin (non évalué) : pour « droit au nom » et « droit commercial », le premier est une prérogative individuelle et le second rassemble des règles générales (bilan : 1 règle, 1 prérogative).',
      success: 'Deux diagnostics exacts (fiches 1 et 2) et cinq associations justes à la fiche 3.',
      hints: [
        'Les corps de règles générales applicables à la société (codes, branches) relèvent du droit objectif.',
        'Une prérogative reconnue à un titulaire précis commence souvent par « droit de… » ou « droit à… ».',
        'À la fiche 3, comptez séparément les codes ou branches générales et les prérogatives individuelles.'
      ]
    },
    starter: grid('dr-c1-e1', 'Droit objectif et droits subjectifs', [
      {
        label: 'Fiche 1 — Un droit civique : « droit de vote »',
        data: ['Classez « droit de vote » et indiquez le bilan de la fiche 1.'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Règle de droit objectif (bilan : 1 règle, 0 prérogative)',
            'Prérogative de droit subjectif (bilan : 0 règle, 1 prérogative)',
            'Règle morale sans sanction étatique (bilan : 0 règle, 0 prérogative)'
          ]
        })
      },
      {
        label: 'Fiche 2 — Deux branches de règles générales : « droit civil » et « droit fiscal »',
        data: ['Quel bilan obtient la fiche 2 (« droit civil » et « droit fiscal ») ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            '2 règles de droit objectif / 0 prérogative de droit subjectif',
            '1 règle de droit objectif / 1 prérogative de droit subjectif',
            '0 règle de droit objectif / 2 prérogatives de droit subjectif'
          ]
        })
      },
      {
        label: 'Fiche 3 — Cinq éléments mixtes',
        data: ['Associez chaque élément de la fiche 3 à sa catégorie exacte.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Code pénal',
            'Droit à l’image',
            'Code du travail',
            'Droit de propriété',
            'Droit administratif'
          ],
          right: [
            'Règle (droit objectif)',
            'Prérogative (droit subjectif)'
          ]
        })
      }
    ]),
    examples: [
      {
        stdin: 'Fiche fictive : droit au nom ; droit commercial',
        expected: '1=2 2=1'
      }
    ],
    tests: [
      { label: 'Un droit civique', stdin: 'cas:1', expected: '2' },
      { label: 'Deux branches de règles générales', stdin: 'cas:2', expected: '1' },
      { label: 'Cinq éléments mixtes', stdin: 'cas:3', expected: '1=1 2=2 3=1 4=2 5=1' }
    ],
    solution: gridSolution(['2', '1', '1=1 2=2 3=1 4=2 5=1']),
    takeaway: 'Les corps de normes générales (code pénal, code du travail, droit civil, droit fiscal, droit administratif) forment le droit objectif ; les pouvoirs individuels (vote, image, propriété) sont des droits subjectifs.'
  }),

  /* ---------- 5. Semi-guidé (ID historique dr-c1-e2) ---------- */
  entry({
    id: 'dr-c1-e2',
    position: 5,
    title: 'Les affiches du grand marché de Sokodé',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.regle-de-droit'],
      format: 'Étude de cas togolaise — 6 menus fermés',
      context: 'Le samedi 12 avril 2025, M. Abalo Tchaa, conseiller municipal de la commune de Sokodé, recense pour le bureau du maire cinq textes affichés au grand marché afin de distinguer règles de droit, règles morales et mesures individuelles.',
      given: 'Cinq textes du marché de Sokodé :\n' +
        'Texte 1 — Délibération du marché : « tout commerçant qui refuse le contrôle de son registre des ventes est passible d’une amende ».\n' +
        'Texte 2 — Rappel d’un notable du quartier : « soyez honnêtes dans vos pesées et charitables envers les nécessiteux ».\n' +
        'Texte 3 — Autorisation d’occupation : « la société Etex SARL est autorisée à occuper le kiosque n° 12 jusqu’au 31 décembre 2025 ».\n' +
        'Texte 4 — Loi qui interdit le vol et le meurtre sur tout le territoire national sous peine de sanction pénale.\n' +
        'Texte 5 — Note de service : « M. Kwami Adjallé est affecté à la caisse centrale du marché à compter du 1er juin 2025 ».',
      expected: 'Répondez aux 6 questions dans les menus fermés : pour Q1 à Q5, sélectionnez la qualification exacte de chaque texte ; pour Q6, sélectionnez le caractère de la règle de droit qui manque au texte 2.',
      example: 'Exemple voisin (marché de Dapaong, non évalué) : l’interdiction du vol punie par la loi est générale et sanctionnée par l’État ; le respect des anciens est général sans sanction publique ; l’attribution de l’étal n° 7 à M. Tchalim vise une personne nommée.',
      success: 'Les cinq qualifications (Q1 à Q5) et l’identification du caractère manquant au texte 2 (Q6) sont exactes.',
      hints: [
        'Posez toujours deux questions : le texte vise-t-il une catégorie générale (sans nommer de personne) ? Sa violation entraîne-t-elle une sanction publique ?',
        'Un acte qui désigne nommément une société (kiosque n° 12) ou un agent (affectation nominative) ne possède pas le caractère général.',
        'Pour Q6, relisez dans le bloc 2 le second binôme de caractères qui sépare la norme juridique d’un précepte moral.'
      ]
    },
    starter:
      '# Exercice — Les affiches du grand marché de Sokodé\n' +
      '# Questions 1 à 6 : choisissez l’option exacte dans chaque menu.\n\n' +
      '[Question 1 — Qualification du texte 1]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Règle de droit', 'Règle morale', 'Mesure individuelle'] }) + '\nA_COMPLETER\n\n' +
      '[Question 2 — Qualification du texte 2]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Règle de droit', 'Règle morale', 'Mesure individuelle'] }) + '\nA_COMPLETER\n\n' +
      '[Question 3 — Qualification du texte 3]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Règle de droit', 'Règle morale', 'Mesure individuelle'] }) + '\nA_COMPLETER\n\n' +
      '[Question 4 — Qualification du texte 4]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Règle de droit', 'Règle morale', 'Mesure individuelle'] }) + '\nA_COMPLETER\n\n' +
      '[Question 5 — Qualification du texte 5]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Règle de droit', 'Règle morale', 'Mesure individuelle'] }) + '\nA_COMPLETER\n\n' +
      '[Question 6 — Le caractère manquant du texte 2]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Général et abstrait', 'Obligatoire et coercitif', 'Facultatif et individuel'] }) + '\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Marché de Dapaong : interdiction légale du vol ; respect des anciens ; autorisation nominative de l’étal n° 7.',
        expected: 'générale et sanctionnée → norme juridique ; générale sans sanction publique → norme morale ; personne nommée → décision nominative'
      }
    ],
    tests: [
      { label: 'Question 1 — Qualification du texte 1', stdin: 'q:1', expected: '1' },
      { label: 'Question 2 — Qualification du texte 2', stdin: 'q:2', expected: '2' },
      { label: 'Question 3 — Qualification du texte 3', stdin: 'q:3', expected: '3' },
      { label: 'Question 4 — Qualification du texte 4', stdin: 'q:4', expected: '1' },
      { label: 'Question 5 — Qualification du texte 5', stdin: 'q:5', expected: '3' },
      { label: 'Question 6 — Le caractère manquant du texte 2', stdin: 'q:6', expected: '2' }
    ],
    solution:
      '[Question 1 — Qualification du texte 1]\n1\n\n' +
      '[Question 2 — Qualification du texte 2]\n2\n\n' +
      '[Question 3 — Qualification du texte 3]\n3\n\n' +
      '[Question 4 — Qualification du texte 4]\n1\n\n' +
      '[Question 5 — Qualification du texte 5]\n3\n\n' +
      '[Question 6 — Le caractère manquant du texte 2]\n2',
    takeaway: 'Textes 1 et 4 : règles de droit (générales et coercitives). Texte 2 : règle morale (générale mais sans sanction étatique). Textes 3 et 5 : mesures individuelles (destinataires nommés).'
  }),

  /* ---------- 6. Autonome (ID historique dr-c1-e3) ---------- */
  entry({
    id: 'dr-c1-e3',
    position: 6,
    title: 'La revue de presse judiciaire de Lomé',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.sanctions', 'concept.regle-de-droit'],
      format: 'Étude de cas togolaise — 6 questions',
      context: 'Le samedi 22 février 2025, un rédacteur juridique de Lomé prépare une revue hebdomadaire de cinq décisions rendues au Togo. Il doit classer chaque sanction dans sa famille et préciser le destinataire des dommages-intérêts.',
      given: 'Cinq décisions recensées :\n' +
        'Décision 1 — Un juge répressif de Lomé condamne un voleur de motos à six mois d’emprisonnement et 100 000 FCFA d’amende.\n' +
        'Décision 2 — Un juge civil de Lomé condamne un bailleur à verser 250 000 FCFA de dommages-intérêts à son locataire expulsé sans procédure.\n' +
        'Décision 3 — Le maire de Kara retire pour un mois l’autorisation d’occupation d’un restaurant qui trouble le voisinage.\n' +
        'Décision 4 — L’employeur de la société Sotralog licencie un chauffeur pris en état d’ivresse au volant, après avis du conseil de discipline.\n' +
        'Décision 5 — L’Université de Kara inflige un avertissement écrit à un étudiant surpris en fraude pendant un examen.',
      expected: 'Questions 1 à 5 : indiquez la famille de chaque sanction (« penale », « civile », « administrative » ou « disciplinaire »). Question 6 : indiquez à qui sont versés les dommages-intérêts de la décision 2 (à la victime ou à l’État ?).',
      example: 'Exemple voisin (Aného, non évalué) : une amende sanctionne une infraction au profit du Trésor public ; la suspension d’un débit de boissons par une mairie relève de l’autorité municipale.',
      success: 'Les cinq familles de sanctions (Q1 à Q5) et le destinataire exact des dommages-intérêts (Q6) sont validés.',
      hints: [
        'Observez qui prononce la mesure et quel objectif elle poursuit : punir une infraction, réparer un préjudice, réguler une activité publique ou sanctionner un manquement interne.',
        'Les décisions 4 et 5 relèvent de deux cadres différents (entreprise et université), mais toutes deux sanctionnent un manquement à un règlement interne.',
        'Pour Q6, rappelez-vous la différence entre l’amende (qui punit) et les dommages-intérêts (qui réparent un dommage).'
      ]
    },
    starter:
      '# Exercice — La revue de presse judiciaire de Lomé\n' +
      '# Questions 1 à 5 : répondez par penale, civile, administrative ou disciplinaire.\n' +
      '# Question 6 : indiquez le destinataire des dommages-intérêts (a la victime ou a l etat).\n\n' +
      '[Question 1 — Famille de la sanction dans la décision 1]\nA_COMPLETER\n\n' +
      '[Question 2 — Famille de la sanction dans la décision 2]\nA_COMPLETER\n\n' +
      '[Question 3 — Famille de la sanction dans la décision 3]\nA_COMPLETER\n\n' +
      '[Question 4 — Famille de la sanction dans la décision 4]\nA_COMPLETER\n\n' +
      '[Question 5 — Famille de la sanction dans la décision 5]\nA_COMPLETER\n\n' +
      '[Question 6 — Destinataire des dommages-intérêts]\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Revue fictive d’Aného : amende pour escroquerie ; indemnité pour un client blessé ; suspension municipale.',
        expected: 'répression publique / réparation privée / mesure municipale'
      }
    ],
    tests: [
      { label: 'Question 1 — Famille de la sanction dans la décision 1', stdin: 'q:1', expected: 'penale||sanction penale||la sanction penale' },
      { label: 'Question 2 — Famille de la sanction dans la décision 2', stdin: 'q:2', expected: 'civile||sanction civile||la sanction civile' },
      { label: 'Question 3 — Famille de la sanction dans la décision 3', stdin: 'q:3', expected: 'administrative||sanction administrative||la sanction administrative' },
      { label: 'Question 4 — Famille de la sanction dans la décision 4', stdin: 'q:4', expected: 'disciplinaire||sanction disciplinaire||la sanction disciplinaire' },
      { label: 'Question 5 — Famille de la sanction dans la décision 5', stdin: 'q:5', expected: 'disciplinaire||sanction disciplinaire||la sanction disciplinaire' },
      { label: 'Question 6 — Destinataire des dommages-intérêts', stdin: 'q:6', expected: 'a la victime||la victime||victime' }
    ],
    solution:
      '[Question 1 — Famille de la sanction dans la décision 1]\npenale\n\n' +
      '[Question 2 — Famille de la sanction dans la décision 2]\ncivile\n\n' +
      '[Question 3 — Famille de la sanction dans la décision 3]\nadministrative\n\n' +
      '[Question 4 — Famille de la sanction dans la décision 4]\ndisciplinaire\n\n' +
      '[Question 5 — Famille de la sanction dans la décision 5]\ndisciplinaire\n\n' +
      '[Question 6 — Destinataire des dommages-intérêts]\na la victime',
    takeaway: 'Emprisonnement et amende = pénale ; dommages-intérêts versés à la victime = civile ; retrait d’autorisation par le maire = administrative ; licenciement ou avertissement interne = disciplinaire.'
  })
];

module.exports = exercises;
