'use strict';

/**
 * Exercices du chapitre 4 de « Droit B1 » (Vague 2) — La personnalité juridique.
 * 100 % `language: 'analyse'`, droit togolais.
 * Révisé après relecture A.6 : retrait de « sauf faute détachable », indices dr-c4-e1
 * rendus méthodologiques, commune du Golfe 1 (Lomé), libellés dr-c4-e3 harmonisés.
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');

const entry = (spec) => contractEntry(spec, 4);

const exercises = [
  /* ---------- 1. Guidé : naissance, décès, enfant conçu ---------- */
  entry({
    id: 'dr-c4-e4',
    position: 1,
    title: 'Dater la personnalité physique et l’exception de l’enfant conçu',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.personnalite-juridique', 'concept.enfant-concu'],
      format: 'Grille de menus fermés',
      context: 'Vous vérifiez les règles de départ, de fin et d’exception applicables à la personnalité juridique des personnes physiques.',
      given: 'Cas 1 : point de départ de principe de la personnalité juridique pour une personne physique.\nCas 2 : événement qui met normalement fin à la personnalité juridique d’une personne physique.\nCas 3 : condition permettant de faire remonter la personnalité à la conception (support, p. 46).',
      expected: 'Sélectionnez la réponse exacte pour chacun des trois cas.',
      example: 'Exemple voisin (non évalué) : une fille née le 12 juillet 2024 dispose de la personnalité juridique dès le 12/07/2024.',
      success: 'Les trois diagnostics sont exacts.',
      hints: [
        'Relisez la règle de départ pour la personne physique dans le support (p. 45–46).',
        'Relisez l’événement qui marque la fin de la personnalité physique (p. 47).',
        'L’exception de l’enfant simplement conçu ne joue jamais contre lui (p. 46).'
      ]
    },
    starter: grid('dr-c4-e4', 'Début et exception de la personnalité physique', [
      {
        label: 'Point de départ de principe',
        data: ['Quand une personne physique acquiert-elle en principe la personnalité juridique ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Lors de son premier contrat de travail',
            'À sa naissance',
            'À son inscription à l’école primaire'
          ]
        })
      },
      {
        label: 'Fin normale de la personnalité physique',
        data: ['Quel événement marque normalement la fin de la personnalité juridique d’une personne physique ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Le décès de la personne',
            'Un déménagement durable',
            'Une perte d’emploi'
          ]
        })
      },
      {
        label: 'Condition de l’exception de l’enfant simplement conçu',
        data: ['Quand la loi admet-elle que la personnalité remonte à la date présumée de la conception ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Dans tous les cas, sans aucune condition',
            'Uniquement si le maire l’autorise par arrêté',
            'Uniquement dans l’intérêt de l’enfant (ex. succession, assurance du père décédé)'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Fille née le 12/07/2024', expected: 'personnalité acquise à la naissance' }],
    tests: [
      { label: 'Point de départ', stdin: 'cas:1', expected: '2' },
      { label: 'Fin de la personnalité', stdin: 'cas:2', expected: '1' },
      { label: 'Exception de la conception', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['2', '1', '3']),
    takeaway: 'Naissance = point de départ de principe ; décès = fin ; conception = exception strictement dans l’intérêt de l’enfant (support, p. 45–47).'
  }),

  /* ---------- 2. Guidé : absence vs disparition ---------- */
  entry({
    id: 'dr-c4-e5',
    position: 2,
    title: 'Distinguer absence et disparition',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.absence-disparition'],
      format: 'Grille d’appariement et menus fermés',
      context: 'Vous classez deux situations où le décès ne peut pas être constaté directement, en évitant la confusion du langage courant.',
      given: 'Cas 1 : associer quatre caractéristiques à l’absence ou à la disparition.\nCas 2 : sort de la personnalité juridique pendant l’attente avant déclaration d’absence.\nCas 3 : qualification d’un passager d’un avion écrasé dont le corps reste introuvable.',
      expected: 'Cas 1 : associez chaque caractéristique. Cas 2 et Cas 3 : choisissez la réponse exacte.',
      example: 'Exemple voisin (non évalué) : un oncle parti sans nouvelles pendant 5 ans sans accident connu relève de la situation d’attente.',
      success: 'Quatre associations et deux choix exacts.',
      hints: [
        'Utilisez le repère A-D : Attente (sans nouvelles 5 ans) vs Décès probable (accident, naufrage, crash).',
        'Tant que la déclaration d’absence n’est pas prononcée, le doute profite à la vie.',
        'Un crash d’avion avec corps introuvable rend le décès probable.'
      ]
    },
    starter: grid('dr-c4-e5', 'Absence vs disparition', [
      {
        label: 'Associer chaque trait à la bonne situation',
        data: ['Reliez chaque caractéristique de gauche à la situation juridique correspondante à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Départ sans nouvelles pendant 5 ans',
            'Corps introuvable après un naufrage',
            'Situation d’attente (décès incertain)',
            'Présomption de décès probable'
          ],
          right: ['Disparition (effet)', 'Absence (définition)', 'Disparition (définition)', 'Absence (nature)']
        })
      },
      {
        label: 'Personnalité juridique pendant l’attente d’absence',
        data: ['Avant la déclaration d’absence, que devient la personnalité juridique de la personne sans nouvelles ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Elle disparaît dès le premier mois sans nouvelles',
            'Elle subsiste jusqu’à la déclaration d’absence',
            'Elle est transférée à la mairie'
          ]
        })
      },
      {
        label: 'Crash d’avion et corps introuvable',
        data: ['Un voyageur était à bord d’un avion qui s’est abîmé en mer ; son corps n’est pas retrouvé. Quelle qualification retenir ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Disparition',
            'Absence',
            'Absence prolongée'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Oncle sans nouvelles depuis 5 ans sans accident', expected: 'absence' }],
    tests: [
      { label: 'Traits absence / disparition', stdin: 'cas:1', expected: '1=2 2=3 3=4 4=1' },
      { label: 'Personnalité avant déclaration d’absence', stdin: 'cas:2', expected: '2' },
      { label: 'Crash d’avion', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=2 2=3 3=4 4=1', '2', '1']),
    takeaway: 'Absence = sans nouvelles 5 ans (attente, personnalité conservée) ; disparition = circonstances accidentelles rendant le décès probable.'
  }),

  /* ---------- 3. Semi-guidé : personnes morales ---------- */
  entry({
    id: 'dr-c4-e6',
    position: 3,
    title: 'Classer les personnes morales et l’autonomie du patrimoine',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.personnes-morales'],
      format: 'Grille d’appariement et menus fermés',
      context: 'Vous vérifiez le classement des personnes morales entre droit public et droit privé, ainsi que la séparation entre patrimoine de la société et patrimoine de ses membres.',
      given: 'Cas 1 : quatre groupements à relier (État, société commerciale, commune, association).\nCas 2 : statut d’une association à caractère désintéressé (support, p. 49).\nCas 3 : qui est engagé par un contrat régulier signé au nom d’une SARL.',
      expected: 'Cas 1 : quatre associations exactes. Cas 2 et Cas 3 : choisissez la réponse exacte.',
      example: 'Exemple voisin (non évalué) : un ministère relève du droit public ; une mutuelle ou une fondation privée relève du droit privé.',
      success: 'Quatre associations et deux diagnostics exacts.',
      hints: [
        'Appliquez le repère E-C-É (public) vs S-A-F (privé).',
        'Relisez la liste des personnes morales de droit privé dans le support (p. 49).',
        'La personne morale dispose de son propre patrimoine et contracte en son nom.'
      ]
    },
    starter: grid('dr-c4-e6', 'Personnes morales et patrimoine', [
      {
        label: 'Classer quatre personnes morales',
        data: ['Associez chaque groupement à sa catégorie.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['L’État togolais', 'Une société commerciale (SARL)', 'La commune de Kpalimé', 'Une association culturelle'],
          right: [
            'Personne morale de droit privé (groupement désintéressé)',
            'Personne morale de droit public (collectivité locale)',
            'Personne morale de droit privé (entreprise)',
            'Personne morale de droit public (autorité souveraine)'
          ]
        })
      },
      {
        label: 'Association à caractère désintéressé',
        data: ['À quelle catégorie appartient une association à caractère désintéressé (support, p. 49) ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Personne morale de droit privé',
            'Personne morale de droit public',
            'Personne physique'
          ]
        })
      },
      {
        label: 'Contrat régulier signé au nom d’une entreprise (SARL)',
        data: ['Un contrat commercial régulier signé par le gérant au nom de la SARL engage :'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Le patrimoine personnel du gérant uniquement',
            'La personne morale (la société), dotée de son patrimoine propre',
            'La commune du siège social'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Ministère de la Santé → droit public ; fondation → droit privé.', expected: 'classement cohérent' }],
    tests: [
      { label: 'Quatre personnes morales', stdin: 'cas:1', expected: '1=4 2=3 3=2 4=1' },
      { label: 'Association à caractère désintéressé', stdin: 'cas:2', expected: '1' },
      { label: 'Engagement de la SARL', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=4 2=3 3=2 4=1', '1', '2']),
    takeaway: 'Les personnes morales ont un patrimoine propre distinct de celui de leurs membres ; une association reste toujours de droit privé.'
  }),

  /* ---------- 4. Semi-guidé (ID historique dr-c4-e1) ---------- */
  entry({
    id: 'dr-c4-e1',
    position: 4,
    title: 'Le rôle d’audience du TPI de Lomé',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.personnalite-juridique', 'concept.personnes-morales'],
      format: 'Étude de cas togolaise — 5 questions',
      context: 'Le lundi 17 mai 2025, le greffier du TPI de Lomé classe les cinq parties inscrites au rôle de la semaine entre personne physique et personnes morales de droit public ou de droit privé.',
      given: 'Cinq parties au rôle :\n' +
        'Partie 1 — M. Kossi Agbéko, commerçant au marché d’Adawlato, agissant en son nom personnel.\n' +
        'Partie 2 — La société Sotratex SARL, immatriculée au registre du commerce.\n' +
        'Partie 3 — Une collectivité publique territoriale de Lomé, représentée par son maire.\n' +
        'Partie 4 — L’association à caractère désintéressé des commerçantes de tissus d’Adawlato.\n' +
        'Partie 5 — L’Université de Lomé, établissement public d’enseignement supérieur.',
      expected: 'Q1 à Q4 : sélectionnez dans chaque menu la qualification exacte des parties 1, 3, 4 et 5. Q5 : saisissez le nombre seul de personnes morales dans la liste.',
      example: 'Exemple voisin (rôle de Kara, non évalué) : un agriculteur en son nom personnel est un être humain ; une mutuelle et une fondation sont des groupements privés ; un ministère est un groupement public.',
      success: 'Les qualifications des parties (Q1 à Q4) et le décompte exact (Q5) sont validés.',
      hints: [
        'Pour Q1, demandez-vous si la partie 1 est un être humain ou un groupement.',
        'Pour Q2 à Q4, appliquez le repère E-C-É (collectivités et établissements publics) vs S-A-F (sociétés, associations, fondations) en vérifiant le piège sur les formalités de déclaration.',
        'Pour Q5, n’oubliez pas de compter aussi la partie 2 (la société commerciale) parmi les groupements.'
      ]
    },
    starter:
      '# Exercice — Le rôle d’audience du TPI de Lomé\n' +
      '# Questions 1 à 4 : choisissez la qualification exacte. Question 5 : le nombre seul.\n\n' +
      '[Question 1 — Nature de la partie 1]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Personne physique', 'Personne morale de droit public', 'Personne morale de droit privé'] }) + '\nA_COMPLETER\n\n' +
      '[Question 2 — La personne morale partie 3]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Personne physique', 'Personne morale de droit public', 'Personne morale de droit privé'] }) + '\nA_COMPLETER\n\n' +
      '[Question 3 — La personne morale partie 4]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Personne physique', 'Personne morale de droit public', 'Personne morale de droit privé'] }) + '\nA_COMPLETER\n\n' +
      '[Question 4 — La personne morale partie 5]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Personne physique', 'Personne morale de droit public', 'Personne morale de droit privé'] }) + '\nA_COMPLETER\n\n' +
      '[Question 5 — Nombre de personnes morales dans la liste (le nombre seul)]\n# @widget:number\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Rôle de Kara : 1 agriculteur, 1 mutuelle, 1 ministère, 1 fondation.',
        expected: '1 personne physique et 3 personnes morales'
      }
    ],
    tests: [
      { label: 'Question 1 — Nature de la partie 1', stdin: 'q:1', expected: '1' },
      { label: 'Question 2 — La personne morale partie 3', stdin: 'q:2', expected: '2' },
      { label: 'Question 3 — La personne morale partie 4', stdin: 'q:3', expected: '3' },
      { label: 'Question 4 — La personne morale partie 5', stdin: 'q:4', expected: '2' },
      { label: 'Question 5 — Nombre de personnes morales', stdin: 'q:5', expected: '4' }
    ],
    solution:
      '[Question 1 — Nature de la partie 1]\n1\n\n' +
      '[Question 2 — La personne morale partie 3]\n2\n\n' +
      '[Question 3 — La personne morale partie 4]\n3\n\n' +
      '[Question 4 — La personne morale partie 5]\n2\n\n' +
      '[Question 5 — Nombre de personnes morales]\n4',
    takeaway: 'Partie 1 : personne physique. Parties 3 (commune) et 5 (université publique) : droit public. Parties 2 (SARL) et 4 (association) : droit privé. Total : 4 personnes morales.'
  }),

  /* ---------- 5. Semi-guidé (ID historique dr-c4-e2) ---------- */
  entry({
    id: 'dr-c4-e2',
    position: 5,
    title: 'Le livre de famille des Ayélé d’Aného',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.personnalite-juridique', 'concept.absence-disparition'],
      format: 'Étude de cas togolaise — 5 questions',
      context: 'En juillet 2025, un notaire consulte le livre de famille des Ayélé (pêcheurs à Aného) pour dater le début et la fin de la personnalité juridique et qualifier deux situations d’incertitude.',
      given: 'Quatre événements relevés dans la famille Ayélé :\n' +
        '1 — Le 3 mars 2025 naît à la maternité d’Aného un garçon.\n' +
        '2 — Le patriarche, M. Fousséni Ayélé, décède à l’hôpital d’Aného le 10 avril 2025.\n' +
        '3 — Le cousin Kodjo est parti travailler au Nigeria en 2019 ; depuis six ans, plus aucune nouvelle.\n' +
        '4 — L’oncle Yaovi a été emporté lors du naufrage de sa pirogue le 7 juin 2025 ; son corps n’a jamais été retrouvé.',
      expected: 'Q1 et Q2 : dates au format JJ/MM/AAAA (début de personnalité du nouveau-né ; fin de personnalité du patriarche). Q3 et Q4 : qualifiez en un mot la situation de Kodjo puis celle de Yaovi. Q5 : nombre seul d’années sans nouvelles exigé par le cours pour la situation de Kodjo.',
      example: 'Exemple voisin (Kpalimé, non évalué) : naissance le 12/07/2024 → début le 12/07/2024 ; décès le 03/01/2025 → fin le 03/01/2025 ; accident aérien sans corps → décès probable.',
      success: 'Les deux dates (Q1-Q2), les deux qualifications (Q3-Q4) et le délai légal du cours (Q5) sont exacts.',
      hints: [
        'Pour Q1 et Q2, appliquez le repère N-D (naissance → début ; décès → fin).',
        'Pour Q3 et Q4, opposez le départ prolongé sans nouvelles ni accident connu au naufrage rendant le décès probable.',
        'Pour Q5, attention : le délai exigé par le cours est inférieur aux six ans écoulés depuis le départ de Kodjo.'
      ]
    },
    starter:
      '# Exercice — Le livre de famille des Ayélé d’Aného\n' +
      '# Dates au format JJ/MM/AAAA (par exemple 15/03/2024).\n\n' +
      '[Question 1 — Début de la personnalité du nouveau-né]\nA_COMPLETER\n\n' +
      '[Question 2 — Fin de la personnalité du patriarche]\nA_COMPLETER\n\n' +
      '[Question 3 — La situation du cousin Kodjo (un mot)]\nA_COMPLETER\n\n' +
      '[Question 4 — La situation de l’oncle Yaovi (un mot)]\nA_COMPLETER\n\n' +
      '[Question 5 — Le délai en années exigé par le cours (le nombre seul)]\n# @widget:number\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Livre de famille de Kpalimé : naissance le 12/07/2024 ; décès le 03/01/2025.',
        expected: 'début à la naissance, fin au décès'
      }
    ],
    tests: [
      { label: 'Question 1 — Début de la personnalité du nouveau-né', stdin: 'q:1', expected: '03/03/2025||3/3/2025||03/03||3 mars 2025' },
      { label: 'Question 2 — Fin de la personnalité du patriarche', stdin: 'q:2', expected: '10/04/2025||10/4/2025||10/04||10 avril 2025' },
      { label: 'Question 3 — La situation du cousin Kodjo', stdin: 'q:3', expected: 'absence||l\'absence||l absence' },
      { label: 'Question 4 — La situation de l’oncle Yaovi', stdin: 'q:4', expected: 'disparition||la disparition||une disparition' },
      { label: 'Question 5 — Le délai en années exigé par le cours', stdin: 'q:5', expected: '5' }
    ],
    solution:
      '[Question 1 — Début de la personnalité du nouveau-né]\n03/03/2025\n\n' +
      '[Question 2 — Fin de la personnalité du patriarche]\n10/04/2025\n\n' +
      '[Question 3 — La situation du cousin Kodjo]\nabsence\n\n' +
      '[Question 4 — La situation de l’oncle Yaovi]\ndisparition\n\n' +
      '[Question 5 — Le délai en années exigé par le cours]\n5',
    takeaway: 'Naissance le 03/03/2025, décès le 10/04/2025. Kodjo : absence (délai de 5 ans sans nouvelles). Yaovi : disparition (naufrage, décès probable).'
  }),

  /* ---------- 6. Autonome (ID historique dr-c4-e3) ---------- */
  entry({
    id: 'dr-c4-e3',
    position: 6,
    title: 'La succession de Kwami Tchalim',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.personnalite-juridique', 'concept.enfant-concu'],
      format: 'Étude de cas togolaise — 5 questions',
      context: 'M. Kwami Tchalim, commerçant à Kara, décède le 20 janvier 2025 en laissant une part revenant aux enfants évaluée à 18 000 000 FCFA (maison 11 000 000 + épargne 7 000 000). Il laisse deux enfants adultes (Awa et Batcho) et son épouse enceinte de cinq mois (enfant conçu en août 2024). En février 2025, Awa et Batcho partagent entre eux deux (9 000 000 FCFA chacun). Le 15 mai 2025, la veuve accouche d’un garçon et réclame la part de l’enfant.',
      given: 'Données chiffrées et dates :\n' +
        'Masse successorale à partager entre les enfants : 18 000 000 FCFA.\n' +
        'Conception de l’enfant : août 2024. Décès du père : 20 janvier 2025. Naissance : 15 mai 2025.\n' +
        'Partage initial (février 2025) : 2 parts de 9 000 000 FCFA entre Awa et Batcho.',
      expected: 'Q1 : date d’acquisition de principe (naissance réelle) de la personnalité juridique de l’enfant (JJ/MM/AAAA). Q2 : moment auquel la personnalité est réputée remonter pour la succession (un mot). Q3 et Q4 : sélectionnez Oui ou Non. Q5 : montant d’une part sur trois parts égales entre les trois enfants (le nombre seul en FCFA, sans espace ni unité).',
      example: 'Exemple voisin (succession à Sokodé, non évalué) : pour une masse de 12 000 000 FCFA partagée en trois parts égales avec un enfant déjà conçu au décès du père, chaque enfant reçoit 4 000 000 FCFA.',
      success: 'Date de naissance, point de départ successoral, réponses aux deux questions de droit et calcul exact de la part (en FCFA) sont validés.',
      hints: [
        'Distinguez bien la date réelle de naissance (Q1) et la date présumée retenue par l’exception dans l’intérêt de l’enfant (Q2).',
        'Vérifiez si l’enfant était déjà conçu le 20 janvier 2025 et si l’exception joue dans son intérêt (support, p. 46).',
        'Pour Q5, divisez la masse de 18 000 000 FCFA par le nombre total d’enfants héritiers.'
      ]
    },
    starter:
      '# Exercice — La succession de Kwami Tchalim\n' +
      '# Date au format JJ/MM/AAAA ; montant : le nombre seul en FCFA sans espace.\n\n' +
      '[Question 1 — Date d’acquisition de principe (naissance réelle)]\nA_COMPLETER\n\n' +
      '[Question 2 — Point de départ retenu pour la succession (un mot)]\nA_COMPLETER\n\n' +
      '[Question 3 — L’enfant peut-il recueillir la succession ?]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n\n' +
      '[Question 4 — Le partage de février 2025 doit-il être repris ?]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n\n' +
      '[Question 5 — Montant d’une part en FCFA (le nombre seul)]\n# @widget:number\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Succession à Sokodé : masse 12 000 000 FCFA, 2 aînés + 1 enfant déjà conçu au décès.',
        expected: '3 parts égales de 4 000 000 FCFA'
      }
    ],
    tests: [
      { label: 'Question 1 — Date d’acquisition de principe (naissance réelle)', stdin: 'q:1', expected: '15/05/2025||15/5/2025||15/05||15 mai 2025' },
      { label: 'Question 2 — Point de départ retenu pour la succession', stdin: 'q:2', expected: 'conception||la conception||sa conception||a la conception||a sa conception' },
      { label: 'Question 3 — L’enfant peut-il recueillir la succession ?', stdin: 'q:3', expected: 'Oui' },
      { label: 'Question 4 — Le partage de février 2025 doit-il être repris ?', stdin: 'q:4', expected: 'Oui' },
      { label: 'Question 5 — Montant d’une part en FCFA', stdin: 'q:5', expected: '6000000' }
    ],
    solution:
      '[Question 1 — Date d’acquisition de principe (naissance réelle)]\n15/05/2025\n\n' +
      '[Question 2 — Point de départ retenu pour la succession]\nconception\n\n' +
      '[Question 3 — L’enfant peut-il recueillir la succession ?]\nOui\n\n' +
      '[Question 4 — Le partage de février 2025 doit-il être repris ?]\nOui\n\n' +
      '[Question 5 — Montant d’une part en FCFA]\n6000000',
    takeaway: 'Né le 15/05/2025, conçu en août 2024 avant le décès : sa personnalité remonte à sa conception dans son intérêt (support, p. 46) ; le partage est repris en 3 parts égales de 6 000 000 FCFA.'
  })
];

module.exports = exercises;
