'use strict';

/**
 * Exercices du chapitre 2 de « Droit B1 » (Vague 2) — Sources et hiérarchie des normes.
 * 100 % `language: 'analyse'`, zéro mention d'abrogation (Ch.5) ni de TPI/Cour Suprême (Ch.3).
 * Révisé après relecture A.6 : suppression de toutes les fuites intra-énoncé et indices,
 * titre dr-c2-e3 aligné (« Cinq textes »), commune de Lomé précisée.
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');

const entry = (spec) => contractEntry(spec, 2);

const exercises = [
  /* ---------- 1. Guidé : sources directes et indirectes ---------- */
  entry({
    id: 'dr-c2-e4',
    position: 1,
    title: 'Classer les quatre sources du droit',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.sources-directes', 'concept.sources-indirectes'],
      format: 'Grille d’appariement et menus fermés',
      context: 'Vous vérifiez que vous savez classer la loi, la coutume, la jurisprudence et la doctrine entre sources directes et sources indirectes.',
      given: 'Cas 1 : quatre définitions courtes à associer à leur source.\nCas 2 : condition manquante lorsqu’une habitude n’est suivie que par simple courtoisie.\nCas 3 : autorité de la doctrine face au juge.',
      expected: 'Cas 1 : reliez chaque description à sa source. Cas 2 et Cas 3 : choisissez la réponse exacte.',
      example: 'Exemple voisin (non évalué) : un simple règlement intérieur de club sportif n’est ni une source directe ni une source indirecte du droit objectif.',
      success: 'Quatre associations justes et deux choix exacts.',
      hints: [
        'Distinction du cours : deux sources créent directement la règle (directes), deux autres l’éclairent et l’interprètent (indirectes).',
        'Relisez le mnémonique M + P du bloc 1 : l’une des deux composantes porte sur la répétition matérielle, l’autre sur la conviction intérieure.',
        'Relisez la différence entre « éclairer / inspirer » et « s’imposer » dans le bloc 2.'
      ]
    },
    starter: grid('dr-c2-e4', 'Sources directes et indirectes', [
      {
        label: 'Associer chaque définition à sa source',
        data: ['Reliez chaque description de gauche à la source correspondante à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Texte voté par le Parlement et promulgué',
            'Usage ancien tenu pour obligatoire',
            'Ensemble des décisions concordantes des juges',
            'Ouvrages et chroniques des professeurs de droit'
          ],
          right: ['Doctrine (indirecte)', 'Loi (directe)', 'Jurisprudence (indirecte)', 'Coutume (directe)']
        })
      },
      {
        label: 'Habitude de simple courtoisie',
        data: ['Si une pratique ancienne est suivie par simple politesse, sans sentiment d’obligation, quel élément de la coutume manque ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'L’élément matériel',
            'L’élément psychologique',
            'La publication au Journal officiel'
          ]
        })
      },
      {
        label: 'Autorité de la doctrine',
        data: ['Une chronique publiée par un professeur de droit s’impose-t-elle au juge ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Oui, elle a la même force qu’une loi ordinaire',
            'Oui, si le professeur enseigne à l’université publique',
            'Non, c’est une source indirecte qui influence sans s’imposer'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Règlement intérieur d’un club sportif', expected: 'hors sources du droit objectif' }],
    tests: [
      { label: 'Quatre sources du droit', stdin: 'cas:1', expected: '1=2 2=4 3=3 4=1' },
      { label: 'Élément manquant de la coutume', stdin: 'cas:2', expected: '2' },
      { label: 'Force de la doctrine', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1=2 2=4 3=3 4=1', '2', '3']),
    takeaway: 'Loi et coutume sont directes ; jurisprudence et doctrine sont indirectes et n’imposent jamais une règle nouvelle par elles-mêmes.'
  }),

  /* ---------- 2. Guidé : chronologie A-P-P-J et jour franc ---------- */
  entry({
    id: 'dr-c2-e5',
    position: 2,
    title: 'Ordonner les étapes de la loi et appliquer le jour franc',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.etablissement-loi'],
      format: 'Grille d’appariement, menu fermé et saisie de date',
      context: 'Vous vérifiez les rôles de chaque autorité dans l’établissement d’une loi et le calcul exact du jour franc.',
      given: 'Cas 1 : associer trois gestes (publication, adoption, promulgation) à leur organe ou support.\nCas 2 : point de départ exact du délai de jour franc.\nCas 3 : date d’entrée en vigueur d’une loi parue au Journal officiel le 10/04/2025 (format JJ/MM/AAAA).',
      expected: 'Cas 1 : trois associations exactes. Cas 2 : choisissez le point de départ exact. Cas 3 : saisissez la date au format JJ/MM/AAAA.',
      example: 'Exemple du support (non évalué) : parution le 03/09/2025 → jour franc le 04/09/2025 → entrée en vigueur le 05/09/2025.',
      success: 'Trois associations justes, bon point de départ et date d’entrée en vigueur exacte.',
      hints: [
        'Pour chaque geste, distinguez l’organe qui vote le texte, l’autorité qui ordonne son exécution et le support officiel qui le rend public.',
        'Le délai du jour franc commence toujours quand les citoyens peuvent lire le texte officiel.',
        'Ajoutez un jour complet (jour franc) après la parution, puis la loi entre en vigueur le lendemain.'
      ]
    },
    starter: grid('dr-c2-e5', 'Parcours de la loi et jour franc', [
      {
        label: 'Relier chaque étape à son auteur ou support',
        data: ['Associez chaque geste législatif à l’organe ou au support qui l’accomplit.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['Publication', 'Adoption du texte', 'Promulgation'],
          right: ['Président de la République', 'Journal officiel de la République togolaise', 'Parlement (Assemblée nationale)']
        })
      },
      {
        label: 'Point de départ du jour franc',
        data: ['À partir de quel événement court le délai du jour franc ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Le jour du vote au Parlement',
            'Le jour de la promulgation par le Président',
            'Le jour de la parution au Journal officiel'
          ]
        })
      },
      {
        label: 'Date d’entrée en vigueur (parution le 10/04/2025)',
        data: ['Saisissez la date d’entrée en vigueur au format JJ/MM/AAAA.'],
        widget: 'text'
      }
    ]),
    examples: [{ stdin: 'Parution le 03/09/2025', expected: '05/09/2025' }],
    tests: [
      { label: 'Trois gestes législatifs', stdin: 'cas:1', expected: '1=2 2=3 3=1' },
      { label: 'Départ du jour franc', stdin: 'cas:2', expected: '3' },
      { label: 'Entrée en vigueur après 10/04/2025', stdin: 'cas:3', expected: '12/04/2025||12/4/2025||12 avril 2025' }
    ],
    solution: gridSolution(['1=2 2=3 3=1', '3', '12/04/2025']),
    takeaway: 'Le jour franc court à partir de la parution au Journal officiel : parution J → jour franc J+1 → vigueur J+2.'
  }),

  /* ---------- 3. Semi-guidé : pyramide des normes ---------- */
  entry({
    id: 'dr-c2-e6',
    position: 3,
    title: 'Classer des normes dans la pyramide et trancher un conflit',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.hierarchie-normes'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Vous placez quatre textes dans les quatre blocs de la hiérarchie des normes et tranchez deux conflits entre normes de rangs différents.',
      given: 'Cas 1 : quatre textes à associer à leur bloc (Constitution togolaise, convention internationale ratifiée, loi ordinaire, décret).\nCas 2 : conflit entre un décret et une loi.\nCas 3 : conflit entre un traité ratifié et la Constitution.',
      expected: 'Cas 1 : associez chaque norme à son bloc. Cas 2 et Cas 3 : désignez la norme qui l’emporte.',
      example: 'Exemple voisin (non évalué) : un arrêté municipal appartient au bloc réglementaire ; face à une loi, le bloc supérieur l’emporte.',
      success: 'Quatre blocs exacts et deux conflits tranchés selon la pyramide C-T-L-R.',
      hints: [
        'Suivez l’ordre C-T-L-R du sommet vers la base : Constitution, Traités, Lois, Règlements.',
        'Les décrets et arrêtés appartiennent au pouvoir exécutif (base de la pyramide).',
        'Rien ne peut contredire le sommet de la pyramide.'
      ]
    },
    starter: grid('dr-c2-e6', 'Pyramide des normes', [
      {
        label: 'Associer chaque texte à son bloc',
        data: ['Reliez chaque texte au bloc correspondant.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['Constitution togolaise (2024)', 'Convention internationale ratifiée', 'Loi ordinaire votée par le Parlement', 'Décret pris en Conseil des ministres'],
          right: ['Bloc de légalité', 'Bloc réglementaire', 'Bloc de constitutionnalité', 'Bloc de conventionnalité']
        })
      },
      {
        label: 'Conflit entre un décret et une loi',
        data: ['Un décret contient une disposition contraire à une loi. Quelle norme l’emporte ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Le décret, parce qu’il est plus détaillé',
            'La loi, parce que le bloc de légalité est supérieur au bloc réglementaire',
            'Aucun des deux : les deux textes deviennent inapplicables'
          ]
        })
      },
      {
        label: 'Conflit entre un traité et la Constitution',
        data: ['Si une clause d’un traité est contraire à la Constitution, quelle norme prime ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'La Constitution, sommet de la pyramide',
            'Le traité, parce qu’il est international',
            'La loi ordinaire la plus récente'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Arrêté municipal vs loi', expected: 'la loi l’emporte' }],
    tests: [
      { label: 'Quatre blocs de la pyramide', stdin: 'cas:1', expected: '1=3 2=4 3=1 4=2' },
      { label: 'Décret contre loi', stdin: 'cas:2', expected: '2' },
      { label: 'Traité contre Constitution', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=3 2=4 3=1 4=2', '2', '1']),
    takeaway: 'Pyramide C-T-L-R : chaque norme doit respecter celles des blocs supérieurs.'
  }),

  /* ---------- 4. Semi-guidé (ID historique dr-c2-e1) ---------- */
  entry({
    id: 'dr-c2-e1',
    position: 4,
    title: 'Le dossier du tailleur du grand marché',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.sources-directes', 'concept.sources-indirectes'],
      format: 'Étude de cas togolaise fictive — 6 questions',
      context: 'Dans un cas pratique fictif situé à Lomé le 3 mars 2025, M. Essohana Kpognon, tailleur au grand marché, demande réparation à son confrère M. Bissi Sodji qui a dénigré ses costumes auprès d’une cliente. Quatre pièces figurent au dossier.',
      given: 'Quatre documents réunis dans ce cas pratique fictif :\n' +
        'Document 1 — Texte voté par l’Assemblée nationale et promulgué par le Président de la République : « quiconque cause, par sa faute, un dommage à autrui, répare ce dommage ».\n' +
        'Document 2 — Pratique des tailleurs du grand marché : « on ne dénigre jamais le travail d’un confrère », usage constant, répandu et tenu pour obligatoire depuis des décennies.\n' +
        'Document 3 — Arrêt fictif rendu en 2019 par la haute juridiction confirmant la condamnation d’un commerçant de Kara pour dénigrement d’une concurrente.\n' +
        'Document 4 — Chronique fictive d’un professeur de l’Université de Lomé (2023) commentant le dénigrement dans le petit commerce.',
      expected: 'Questions 1 à 4 : nommez la source en un seul mot (« loi », « coutume », « jurisprudence » ou « doctrine »). Question 5 : qualifiez la famille commune des documents 3 et 4 (« directes » ou « indirectes »). Question 6 : en cas de conflit entre coutume et loi, nommez celle que le juge applique.',
      example: 'Format de réponse attendu (cas fictif) : un seul mot exact par bloc, sans ponctuation superflue (ex. pour une règle votée et promulguée : « loi »).',
      success: 'Les quatre sources sont identifiées sans confusion (Q1 à Q4), la catégorie des deux dernières est exacte (Q5) et la primauté en cas de conflit est correcte (Q6).',
      hints: [
        'Repérez d’abord les deux sources qui créent la règle : un texte voté par le Parlement et un usage réunissant répétition et conviction obligatoire.',
        'Le document 3 est une décision de justice rendue sur un litige comparable ; le document 4 est l’opinion publiée d’un universitaire.',
        'Dans un système codifié, une pratique non écrite ne peut jamais écarter le texte voté par le Parlement.'
      ]
    },
    starter:
      '# Exercice — Le dossier du tailleur du grand marché\n' +
      '# Questions 1 à 4 : répondez en un seul mot (loi, coutume, jurisprudence ou doctrine).\n' +
      '# Question 5 : directes ou indirectes. Question 6 : un mot.\n\n' +
      '[Question 1 — Source représentée par le document 1]\nA_COMPLETER\n\n' +
      '[Question 2 — Source représentée par le document 2]\nA_COMPLETER\n\n' +
      '[Question 3 — Source représentée par le document 3]\nA_COMPLETER\n\n' +
      '[Question 4 — Source représentée par le document 4]\nA_COMPLETER\n\n' +
      '[Question 5 — Famille des documents 3 et 4 (directes ou indirectes)]\nA_COMPLETER\n\n' +
      '[Question 6 — La source qui l’emporte en cas de conflit (coutume contre loi)]\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Format attendu pour une règle votée et promulguée.',
        expected: 'un seul mot par bloc'
      }
    ],
    tests: [
      { label: 'Question 1 — Source représentée par le document 1', stdin: 'q:1', expected: 'loi||la loi||une loi' },
      { label: 'Question 2 — Source représentée par le document 2', stdin: 'q:2', expected: 'coutume||la coutume||une coutume' },
      { label: 'Question 3 — Source représentée par le document 3', stdin: 'q:3', expected: 'jurisprudence||la jurisprudence||une jurisprudence' },
      { label: 'Question 4 — Source représentée par le document 4', stdin: 'q:4', expected: 'doctrine||la doctrine||une doctrine' },
      { label: 'Question 5 — Famille des documents 3 et 4', stdin: 'q:5', expected: 'indirectes||indirecte||sources indirectes||des sources indirectes' },
      { label: 'Question 6 — La source qui l’emporte en cas de conflit', stdin: 'q:6', expected: 'loi||la loi||une loi' }
    ],
    solution:
      '[Question 1 — Source représentée par le document 1]\nloi\n\n' +
      '[Question 2 — Source représentée par le document 2]\ncoutume\n\n' +
      '[Question 3 — Source représentée par le document 3]\njurisprudence\n\n' +
      '[Question 4 — Source représentée par le document 4]\ndoctrine\n\n' +
      '[Question 5 — Famille des documents 3 et 4]\nindirectes\n\n' +
      '[Question 6 — La source qui l’emporte en cas de conflit]\nloi',
    takeaway: 'Doc. 1 = loi ; Doc. 2 = coutume ; Doc. 3 = jurisprudence ; Doc. 4 = doctrine. Jurisprudence et doctrine sont indirectes ; en cas de conflit, la loi prime sur la coutume.'
  }),

  /* ---------- 5. Semi-guidé (ID historique dr-c2-e2) ---------- */
  entry({
    id: 'dr-c2-e2',
    position: 5,
    title: 'Parcours législatif et entrée en vigueur d’une loi',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.etablissement-loi'],
      format: 'Étude de cas togolaise — 6 questions',
      context: 'En novembre 2025, un journaliste du quotidien L’Éveil retrace le parcours législatif d’une loi encadrant le commerce en ligne à Lomé, depuis son vote jusqu’à sa parution au Journal officiel de la République togolaise.',
      given: 'Chronologie du dossier législatif (cas fictif) :\n' +
        'Vote et adoption du texte : mardi 4 novembre 2025.\n' +
        'Acte par lequel le Président de la République (Président du Conseil au Togo) reconnaît le texte et ordonne son exécution : vendredi 14 novembre 2025.\n' +
        'Parution au Journal officiel de la République togolaise : samedi 22 novembre 2025.\n' +
        'Incident : le 26 novembre 2025, un vendeur invoque son ignorance de la loi nouvelle.',
      expected: 'Répondez aux 6 questions (format de date JJ/MM/AAAA pour Q4 et Q5) : Q1 sélectionnez l’organe qui adopte la loi ; Q2 nom de l’acte accompli le 14 novembre (un mot) ; Q3 durée en heures du jour franc (le nombre seul) ; Q4 date du jour franc ; Q5 date d’entrée en vigueur ; Q6 recevabilité de l’ignorance du vendeur (Oui ou Non).',
      example: 'Exemple voisin (pharmacies de garde de Kara, non évalué) : si une loi paraît au Journal officiel le 25/02/2026, le jour franc tombe le 26/02/2026 et la loi entre en vigueur le 27/02/2026.',
      success: 'L’organe, l’acte présidentiel, la durée, les deux dates (jour franc et vigueur) et la réponse sur la recevabilité sont exacts.',
      hints: [
        'Reprenez la chaîne A-P-P-J du bloc 3 : organe législatif → acte du chef de l’État → Journal officiel → délai légal.',
        'Le décompte du délai démarre uniquement à la parution du samedi 22 novembre 2025.',
        'Pour Q6, vérifiez si le 26 novembre est postérieur à l’entrée en vigueur et appliquez la maxime du bloc 3.'
      ]
    },
    starter:
      '# Exercice — Parcours législatif et entrée en vigueur d’une loi\n' +
      '# Dates au format JJ/MM/AAAA (par exemple 15/03/2024).\n\n' +
      '[Question 1 — L’organe qui adopte la loi]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Le Conseil constitutionnel', 'Le Parlement (Assemblée nationale et Sénat)', 'Le Conseil des ministres seul', 'La préfecture'] }) + '\nA_COMPLETER\n\n' +
      '[Question 2 — L’acte accompli par le Président]\nA_COMPLETER\n\n' +
      '[Question 3 — Durée en heures du jour franc (le nombre seul)]\n# @widget:number\nA_COMPLETER\n\n' +
      '[Question 4 — Date du jour franc]\nA_COMPLETER\n\n' +
      '[Question 5 — Date d’entrée en vigueur]\nA_COMPLETER\n\n' +
      '[Question 6 — Recevabilité de l’ignorance de la loi]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Parution au Journal officiel le 25/02/2026.',
        expected: 'jour franc le 26/02/2026 → entrée en vigueur le 27/02/2026'
      }
    ],
    tests: [
      { label: 'Question 1 — L’organe qui adopte la loi', stdin: 'q:1', expected: '2' },
      { label: 'Question 2 — L’acte accompli par le Président', stdin: 'q:2', expected: 'promulgation||la promulgation||une promulgation' },
      { label: 'Question 3 — Durée en heures du jour franc', stdin: 'q:3', expected: '24' },
      { label: 'Question 4 — Date du jour franc', stdin: 'q:4', expected: '23/11/2025||23/11/25||23/11||23 novembre 2025' },
      { label: 'Question 5 — Date d’entrée en vigueur', stdin: 'q:5', expected: '24/11/2025||24/11/25||24/11||24 novembre 2025' },
      { label: 'Question 6 — Recevabilité de l’ignorance de la loi', stdin: 'q:6', expected: 'Non' }
    ],
    solution:
      '[Question 1 — L’organe qui adopte la loi]\n2\n\n' +
      '[Question 2 — L’acte accompli par le Président]\npromulgation\n\n' +
      '[Question 3 — Durée en heures du jour franc]\n24\n\n' +
      '[Question 4 — Date du jour franc]\n23/11/2025\n\n' +
      '[Question 5 — Date d’entrée en vigueur]\n24/11/2025\n\n' +
      '[Question 6 — Recevabilité de l’ignorance de la loi]\nNon',
    takeaway: 'Parution le 22/11/2025 → jour franc (24 h) le 23/11/2025 → vigueur le 24/11/2025. Le 26/11, nul n’est censé ignorer la loi.'
  }),

  /* ---------- 6. Autonome (ID historique dr-c2-e3) ---------- */
  entry({
    id: 'dr-c2-e3',
    position: 6,
    title: 'Cinq textes en conflit au port de Lomé',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.hierarchie-normes'],
      format: 'Étude de cas togolaise — 6 questions',
      context: 'La société Agbo Déco SARL intervient sur un chantier au port autonome de Lomé. Le 5 mai 2025, son gérant soumet à son avocate cinq textes qui se chevauchent pour déterminer leur bloc et résoudre deux conflits.',
      given: 'Cinq textes applicables au chantier :\n' +
        'Texte 1 — La Constitution de la République togolaise (Ve République, promulguée en 2024).\n' +
        'Texte 2 — Le traité international de libre-échange ratifié par le Togo.\n' +
        'Texte 3 — La loi organique fixant le statut de la HAAC.\n' +
        'Texte 4 — Le décret pris en Conseil des ministres organisant l’enregistrement des entreprises de BTP.\n' +
        'Texte 5 — L’arrêté du maire d’une commune de Lomé fixant les horaires de livraison dans le quartier du port.',
      expected: 'Questions 1 à 4 : sélectionnez dans la liste le bloc des textes 1, 2, 3 et 5. Question 5 : norme qui l’emporte entre texte 3 et texte 4 (un mot). Question 6 : norme qui l’emporte entre texte 2 et texte 3 (un mot).',
      example: 'Exemple voisin (chantier de Cinkassé, non évalué) : face à une contradiction entre une loi ordinaire et un arrêté préfectoral, la norme placée plus haut dans la pyramide C-T-L-R s’impose.',
      success: 'Les quatre blocs (Q1 à Q4) et les deux normes gagnantes (Q5 et Q6) sont exacts.',
      hints: [
        'Relisez les quatre étages de la pyramide C-T-L-R dans le bloc 4, du sommet vers la base.',
        'Une loi organique appartient au même bloc que les lois ordinaires ; un arrêté municipal relève du pouvoir exécutif local.',
        'Pour Q5 et Q6, comparez simplement le rang des deux blocs dans la pyramide : le rang le plus élevé l’emporte toujours.'
      ]
    },
    starter:
      '# Exercice — Cinq textes en conflit au port de Lomé\n' +
      '# Questions 1 à 4 : choisissez le bloc exact dans chaque menu.\n' +
      '# Questions 5 et 6 : répondez en un mot (la norme supérieure).\n\n' +
      '[Question 1 — Bloc du texte 1]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Bloc de constitutionnalité', 'Bloc de conventionnalité', 'Bloc de légalité', 'Bloc réglementaire'] }) + '\nA_COMPLETER\n\n' +
      '[Question 2 — Bloc du texte 2]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Bloc de constitutionnalité', 'Bloc de conventionnalité', 'Bloc de légalité', 'Bloc réglementaire'] }) + '\nA_COMPLETER\n\n' +
      '[Question 3 — Bloc du texte 3]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Bloc de constitutionnalité', 'Bloc de conventionnalité', 'Bloc de légalité', 'Bloc réglementaire'] }) + '\nA_COMPLETER\n\n' +
      '[Question 4 — Bloc du texte 5]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Bloc de constitutionnalité', 'Bloc de conventionnalité', 'Bloc de légalité', 'Bloc réglementaire'] }) + '\nA_COMPLETER\n\n' +
      '[Question 5 — La norme qui l’emporte : texte 3 contre texte 4]\nA_COMPLETER\n\n' +
      '[Question 6 — La norme qui l’emporte : texte 2 contre texte 3]\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Chantier de Cinkassé : conflit entre une loi ordinaire et un arrêté préfectoral.',
        expected: 'la norme de rang supérieur prime'
      }
    ],
    tests: [
      { label: 'Question 1 — Bloc du texte 1', stdin: 'q:1', expected: '1' },
      { label: 'Question 2 — Bloc du texte 2', stdin: 'q:2', expected: '2' },
      { label: 'Question 3 — Bloc du texte 3', stdin: 'q:3', expected: '3' },
      { label: 'Question 4 — Bloc du texte 5', stdin: 'q:4', expected: '4' },
      { label: 'Question 5 — La norme qui l’emporte : texte 3 contre texte 4', stdin: 'q:5', expected: 'loi||la loi||la loi organique||loi organique' },
      { label: 'Question 6 — La norme qui l’emporte : texte 2 contre texte 3', stdin: 'q:6', expected: 'traite||le traite||traite international||le traite international' }
    ],
    solution:
      '[Question 1 — Bloc du texte 1]\n1\n\n' +
      '[Question 2 — Bloc du texte 2]\n2\n\n' +
      '[Question 3 — Bloc du texte 3]\n3\n\n' +
      '[Question 4 — Bloc du texte 5]\n4\n\n' +
      '[Question 5 — La norme qui l’emporte : texte 3 contre texte 4]\nloi\n\n' +
      '[Question 6 — La norme qui l’emporte : texte 2 contre texte 3]\ntraite',
    takeaway: 'Texte 1 : constitutionnalité ; Texte 2 : conventionnalité ; Texte 3 : légalité ; Texte 5 : réglementaire. La loi prime sur le décret, et le traité ratifié prime sur la loi.'
  })
];

module.exports = exercises;
