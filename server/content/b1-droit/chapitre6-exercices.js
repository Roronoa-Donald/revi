'use strict';

/**
 * Exercices du chapitre 6 de « Droit B1 » (Vague 2) — Contrats et obligations.
 * 100 % `language: 'analyse'`, droit civil classique (C-C-O-C) fidèle au support togolais.
 * Révisé après relecture A.6 : suppression fuite intra-énoncé dr-c6-e1, refonte dr-c6-e6 sans
 * parenthèses révélatrices, tolérance feminin sur dr-c6-e3 Q3, autonomie des énoncés.
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');

const entry = (spec) => contractEntry(spec, 6);

const exercises = [
  /* ---------- 1. Guidé : vices du consentement et nullités ---------- */
  entry({
    id: 'dr-c6-e4',
    position: 1,
    title: 'Relier vices du consentement, lésion et type de nullité',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.validite-contrat', 'concept.vices-consentement'],
      format: 'Grille d’appariement et menus fermés',
      context: 'Vous vérifiez votre capacité à distinguer erreur, dol, violence, lésion et les deux types de nullité avant d’aborder les études de cas.',
      given: 'Cas 1 : quatre notions (erreur, dol, violence, cause illicite) à associer à leur définition ou sanction.\nCas 2 : régime de la lésion.\nCas 3 : différence entre nullité absolue et nullité relative quant aux personnes pouvant agir.',
      expected: 'Cas 1 : quatre associations exactes. Cas 2 et Cas 3 : choisissez la réponse exacte.',
      example: 'Exemple voisin (non évalué) : un contrat conclu sur un objet illicite menace l’ordre public et relève de la nullité absolue.',
      success: 'Quatre associations justes et deux choix exacts.',
      hints: [
        'Distinguez tromperie intentionnelle, croyance fausse spontanée, contrainte et violation de l’ordre public.',
        'La lésion ne fonctionne pas comme un vice automatique du consentement.',
        'Demandez-vous qui est protégé par chaque type de nullité : la victime seule ou l’ordre public ?'
      ]
    },
    starter: grid('dr-c6-e4', 'Vices du consentement et nullités', [
      {
        label: 'Associer chaque notion à sa description',
        data: ['Reliez chaque terme de gauche à sa définition ou sanction exacte à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['Erreur', 'Dol', 'Violence', 'Cause illicite (fraude)'],
          right: [
            'Contrainte physique ou morale → nullité relative',
            'Atteinte à l’ordre public → nullité absolue',
            'Manœuvres frauduleuses destinées à tromper → nullité relative',
            'Croyance fausse sans fraude de l’autre partie → nullité relative'
          ]
        })
      },
      {
        label: 'Régime juridique de la lésion',
        data: ['Quand la lésion (déséquilibre excessif des prestations) est-elle sanctionnée ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Automatiquement sur tout contrat dès qu’une partie regrette le prix',
            'Uniquement dans les cas prévus par la loi',
            'Uniquement sur les contrats signés à l’étranger'
          ]
        })
      },
      {
        label: 'Qui peut agir en nullité relative ?',
        data: ['En cas de nullité relative (vice du consentement), qui est autorisé à demander l’annulation ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Seule la victime protégée par la règle',
            'N’importe quel voisin ou concurrent',
            'L’auteur même du dol'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Contrat à objet illicite', expected: 'nullité absolue (ordre public)' }],
    tests: [
      { label: 'Quatre notions contractuelles', stdin: 'cas:1', expected: '1=4 2=3 3=1 4=2' },
      { label: 'Régime de la lésion', stdin: 'cas:2', expected: '2' },
      { label: 'Titulaire de la nullité relative', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=4 2=3 3=1 4=2', '2', '1']),
    takeaway: 'Erreur, dol et violence emportent nullité relative (seule la victime agit) ; objet ou cause illicites emportent nullité absolue ; lésion selon la loi.'
  }),

  /* ---------- 2. Guidé : inexécution et force majeure ---------- */
  entry({
    id: 'dr-c6-e5',
    position: 2,
    title: 'Tester l’inexécution et les critères de la force majeure',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.inexecution-force-majeure'],
      format: 'Grille de menus fermés',
      context: 'Vous vérifiez les recours offerts au créancier face à une inexécution et les conditions strictes de la force majeure.',
      given: 'Cas 1 : effet d’une force majeure établie sur l’obligation du débiteur.\nCas 2 : une simple difficulté financière d’un fournisseur constitue-t-elle une force majeure ?\nCas 3 : les deux recours ouverts au créancier en cas d’inexécution fautive.',
      expected: 'Sélectionnez la réponse exacte pour chacun des trois cas.',
      example: 'Exemple voisin (non évalué) : un séisme imprévu qui détruit le pont unique empêchant toute livraison réunit les trois critères I-I-E.',
      success: 'Les trois diagnostics sont exacts.',
      hints: [
        'Lorsque les trois critères I-I-E sont cumulés, aucune faute n’est reprochable au débiteur.',
        'Pour qu’un obstacle soit irrésistible, l’exécution doit être rendue impossible, pas seulement plus coûteuse.',
        'En cas d’inexécution sans force majeure, le créancier peut obtenir ce qui était promis et/ou une réparation financière.'
      ]
    },
    starter: grid('dr-c6-e5', 'Inexécution et force majeure', [
      {
        label: 'Effet de la force majeure sur le débiteur',
        data: ['Lorsque les trois critères cumulatifs de la force majeure sont réunis, que se passe-t-il pour le débiteur ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Il doit payer le double du prix convenu',
            'Il est libéré et dispensé de son obligation',
            'Il encourt une sanction pénale'
          ]
        })
      },
      {
        label: 'Simple difficulté économique',
        data: ['Un fournisseur rencontre une baisse de trésorerie qui rend sa livraison plus difficile mais toujours possible. Est-ce une force majeure ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Oui, toute difficulté financière libère automatiquement le débiteur',
            'Non, une simple difficulté ne réunit pas les trois critères cumulatifs I-I-E'
          ]
        })
      },
      {
        label: 'Recours face à l’inexécution fautive',
        data: ['Face à un débiteur qui n’exécute pas son contrat sans excuse valable, que peut demander le créancier ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'L’exécution forcée et/ou des dommages-intérêts',
            'Uniquement l’abrogation de la loi commerciale',
            'Rien, le contrat disparaît sans suite'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Séisme imprévu détruisant le seul pont d’accès', expected: 'trois critères I-I-E réunis' }],
    tests: [
      { label: 'Effet de la force majeure', stdin: 'cas:1', expected: '2' },
      { label: 'Simple difficulté financière', stdin: 'cas:2', expected: '2' },
      { label: 'Recours en inexécution', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['2', '2', '1']),
    takeaway: 'Inexécution fautive → exécution forcée et/ou dommages-intérêts ; force majeure (I-I-E cumulatifs) → dispense du débiteur.'
  }),

  /* ---------- 3. Semi-guidé : contractuelle vs délictuelle ---------- */
  entry({
    id: 'dr-c6-e6',
    position: 3,
    title: 'Qualifier responsabilité contractuelle et responsabilité délictuelle',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.responsabilites'],
      format: 'Grille de choix fermés',
      context: 'Vous classez deux litiges concrets entre responsabilité contractuelle et responsabilité délictuelle, puis vous vérifiez le critère de frontière et le mode de réparation.',
      given: 'Cas 1 : un fournisseur ne livre pas une commande payée d’avance.\nCas 2 : un passant brise par maladresse la vitrine d’un commerçant inconnu.\nCas 3 : critère qui sépare les deux responsabilités.\nCas 4 : mode principal de réparation de la victime en responsabilité délictuelle.',
      expected: 'Sélectionnez la réponse exacte pour chacun des quatre cas.',
      example: 'Exemple voisin (non évalué) : un tailleur qui abîme un tissu confié en exécution d’une commande relève du régime lié à l’accord conclu.',
      success: 'Les quatre diagnostics sont exacts.',
      hints: [
        'Posez toujours la même question : un lien contractuel existait-il déjà entre les deux personnes au sujet du dommage ?',
        'Appliquez le repère C-C / 0-D (contrat → contractuelle ; aucun contrat → délictuelle).',
        'La victime d’un dommage civil obtient une somme d’argent destinée à réparer son préjudice.'
      ]
    },
    starter: grid('dr-c6-e6', 'Contractuelle vs délictuelle', [
      {
        label: 'Fournisseur ne livrant pas une commande payée',
        data: ['De quel régime de responsabilité relève l’inexécution de cette livraison ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: ['Responsabilité délictuelle', 'Responsabilité contractuelle']
        })
      },
      {
        label: 'Passant inconnu brisant une vitrine',
        data: ['De quel régime de responsabilité relève ce dommage causé à un commerçant inconnu ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: ['Responsabilité délictuelle', 'Responsabilité contractuelle']
        })
      },
      {
        label: 'Critère de distinction',
        data: ['Sur quoi repose la frontière entre responsabilité contractuelle et responsabilité délictuelle ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Sur l’existence ou l’absence d’un contrat liant les parties au sujet de l’obligation méconnue',
            'Sur le montant du dommage en FCFA',
            'Sur l’âge du tribunal saisi'
          ]
        })
      },
      {
        label: 'Réparation en responsabilité délictuelle',
        data: ['Comment la victime d’une responsabilité délictuelle est-elle principalement réparée ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Par l’octroi de dommages-intérêts réparant le préjudice subi',
            'Par l’annulation de son contrat de mariage',
            'Par un avertissement disciplinaire de son employeur'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Tailleur abîmant un tissu confié sur commande', expected: 'régime contractuel' }],
    tests: [
      { label: 'Livraison non exécutée', stdin: 'cas:1', expected: '2' },
      { label: 'Vitrine brisée par un inconnu', stdin: 'cas:2', expected: '1' },
      { label: 'Critère de frontière', stdin: 'cas:3', expected: '1' },
      { label: 'Réparation délictuelle', stdin: 'cas:4', expected: '1' }
    ],
    solution: gridSolution(['2', '1', '1', '1']),
    takeaway: 'Présence d’un contrat → responsabilité contractuelle ; absence de contrat → responsabilité délictuelle réparée par dommages-intérêts.'
  }),

  /* ---------- 4. Semi-guidé (ID historique dr-c6-e1) ---------- */
  entry({
    id: 'dr-c6-e1',
    position: 4,
    title: 'Le bail de Tokoin et le scooter de Gbémassi',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.validite-contrat'],
      format: 'Étude de cas togolaise — 5 questions',
      context: 'En avril 2025 à Lomé, deux engagements sont examinés : un bail d’habitation conclu entre deux adultes majeurs à Tokoin et l’achat d’un scooter conclu seul par un lycéen de 16 ans.',
      given: 'Deux engagements à vérifier :\n' +
        '1 — Le 5 avril 2025, Mme Akouvi Dede (propriétaire majeure) loue par écrit un appartement précis de trois pièces à Tokoin à M. Sename Kpodjé (salarié de 30 ans) pour 120 000 FCFA/mois pendant deux ans ; les deux parties s’engagent librement et sans tromperie sur un logement déterminé et légal, pour une finalité légale.\n' +
        '2 — Le 12 avril 2025, Gbémassi, lycéen de 16 ans, signe seul sans ses parents l’achat d’un scooter de 800 000 FCFA ; son père refuse de ratifier.',
      expected: 'Q1 : ordonnez les quatre conditions de validité selon le sigle C-C-O-C. Q2 et Q4 : sélectionnez l’option exacte dans le menu. Q3 : quelle condition parmi les quatre manque pour l’achat du scooter ? (un mot). Q5 : quel troisième maillon achève la chaîne logique qui part de la personnalité juridique ? (un mot).',
      example: 'Exemple voisin (Kpalimé, non évalué) : un bail signé entre deux majeurs sur une parcelle clôturée réunit les quatre conditions ; une mineure de 15 ans qui achète seule une montre sans son tuteur en manque d’une.',
      success: 'Les quatre conditions dans l’ordre (Q1), la validité du bail (Q2), la condition manquante (Q3), le second caractère de l’objet (Q4) et le dernier maillon de la chaîne (Q5) sont validés.',
      hints: [
        'Dépliez le sigle C-C-O-C dans l’ordre exact.',
        'Pour Q3, comparez l’âge de Gbémassi (16 ans) à la première lettre du sigle C-C-O-C.',
        'Pour Q4, retrouvez le second adjectif exigé pour l’objet (qui signifie « conforme à la loi ») ; pour Q5, rappelez-vous la chaîne qui relie le chapitre 4 à ce chapitre.'
      ]
    },
    starter:
      '# Exercice — Le bail de Tokoin et le scooter de Gbémassi\n' +
      '# Question 1 : replacez les quatre conditions dans l’ordre C-C-O-C.\n\n' +
      '[Question 1 — Les quatre conditions de validité]\n' +
      '# @widget:order ' + JSON.stringify({ items: ['Objet', 'Capacité', 'Cause', 'Consentement'] }) + '\nA_COMPLETER\n\n' +
      '[Question 2 — La validité du bail]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n\n' +
      '[Question 3 — La condition manquante pour le scooter (un mot)]\nA_COMPLETER\n\n' +
      '[Question 4 — Le second caractère de l’objet]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Secret', 'Licite', 'Aléatoire', 'Unilatéral'] }) + '\nA_COMPLETER\n\n' +
      '[Question 5 — Le dernier maillon de la chaîne (un mot)]\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Bail entre majeurs à Kpalimé vs achat seul par une mineure de 15 ans.',
        expected: 'quatre cases cochées pour le bail ; première case manquante pour la mineure'
      }
    ],
    tests: [
      { label: 'Question 1 — Les quatre conditions de validité', stdin: 'q:1', expected: '2 4 1 3' },
      { label: 'Question 2 — La validité du bail', stdin: 'q:2', expected: 'Oui' },
      { label: 'Question 3 — La condition manquante pour le scooter (un mot)', stdin: 'q:3', expected: 'capacite||la capacite||capacite juridique' },
      { label: 'Question 4 — Le second caractère de l’objet', stdin: 'q:4', expected: '2' },
      { label: 'Question 5 — Le dernier maillon de la chaîne (un mot)', stdin: 'q:5', expected: 'contrat||le contrat||un contrat' }
    ],
    solution:
      '[Question 1 — Les quatre conditions de validité]\n2 4 1 3\n\n' +
      '[Question 2 — La validité du bail]\nOui\n\n' +
      '[Question 3 — La condition manquante pour le scooter (un mot)]\ncapacite\n\n' +
      '[Question 4 — Le second caractère de l’objet]\n2\n\n' +
      '[Question 5 — Le dernier maillon de la chaîne (un mot)]\ncontrat',
    takeaway: 'C-C-O-C : capacité, consentement, objet (certain et licite), cause (licite). Chaîne : personnalité → capacité → contrat.'
  }),

  /* ---------- 5. Semi-guidé (ID historique dr-c6-e2) ---------- */
  entry({
    id: 'dr-c6-e2',
    position: 5,
    title: 'Trois signatures viciées à Kara',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.vices-consentement'],
      format: 'Étude de cas togolaise — 6 questions',
      context: 'Début 2025 à Kara, trois engagements présentent des anomalies lors de la formation du consentement : vous identifiez chaque vice et sa sanction.',
      given: 'Trois ventes à Kara :\n' +
        'V1 — Le 10 janvier, M. Bissi vend sa voiture 2 500 000 FCFA en affirmant qu’elle a 60 000 km alors qu’il a lui-même trafiqué le compteur (kilométrage réel : 190 000 km).\n' +
        'V2 — Le 20 février, Mme Awa achète une parcelle qu’elle croit constructible ; elle est en zone inondable non constructible, ce que le vendeur ignorait aussi.\n' +
        'V3 — Le 5 mars, un créancier fait signer une reconnaissance de dette de 900 000 FCFA à M. Kodjo en le menaçant d’une dénonciation calomnieuse auprès de son employeur.',
      expected: 'Q1, Q2, Q3 : nommez en un mot le vice présent dans V1, V2 puis V3 (« erreur », « dol » ou « violence »). Q4 : sanction commune de ces trois vices (deux mots). Q5 et Q6 : sélectionnez l’option exacte dans chaque menu.',
      example: 'Exemple voisin (Dapaong, non évalué) : un vendeur qui cache volontairement un accident diffère d’un malentendu de bonne foi entre acheteur et vendeur ou d’une signature extorquée sous menace.',
      success: 'Les trois vices (Q1 à Q3), la sanction (Q4), le titulaire de l’action (Q5) et la règle sur la lésion (Q6) sont validés.',
      hints: [
        'Vérifiez si l’autre partie savait et a manœuvré (V1) ou ignorait elle aussi la réalité (V2), et repérez la menace morale dans V3.',
        'Les trois vices protègent la partie trompée ou contrainte, pas l’ordre public : retrouvez le type de nullité correspondant.',
        'Pour Q6, rappelez-vous la règle sur le déséquilibre excessif des prestations.'
      ]
    },
    starter:
      '# Exercice — Trois signatures viciées à Kara\n' +
      '# Questions 1 à 3 : répondez en un seul mot (erreur, dol ou violence).\n\n' +
      '[Question 1 — Le vice du consentement dans V1]\nA_COMPLETER\n\n' +
      '[Question 2 — Le vice du consentement dans V2]\nA_COMPLETER\n\n' +
      '[Question 3 — Le vice du consentement dans V3]\nA_COMPLETER\n\n' +
      '[Question 4 — La sanction de ces trois vices]\nA_COMPLETER\n\n' +
      '[Question 5 — Qui peut agir en nullité ?]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Tout tiers intéressé', 'Seule la victime du vice', 'Le maire de la commune'] }) + '\nA_COMPLETER\n\n' +
      '[Question 6 — Effet automatique de la lésion]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Trois cas à Dapaong : accident caché volontairement ; confusion de bonne foi ; menace calomnieuse.',
        expected: 'trois vices distincts, même sanction protectrice'
      }
    ],
    tests: [
      { label: 'Question 1 — Le vice du consentement dans V1', stdin: 'q:1', expected: 'dol||le dol||un dol' },
      { label: 'Question 2 — Le vice du consentement dans V2', stdin: 'q:2', expected: 'erreur||l\'erreur||l erreur' },
      { label: 'Question 3 — Le vice du consentement dans V3', stdin: 'q:3', expected: 'violence||la violence||une violence' },
      { label: 'Question 4 — La sanction de ces trois vices', stdin: 'q:4', expected: 'nullite relative||la nullite relative||une nullite relative' },
      { label: 'Question 5 — Qui peut agir en nullité ?', stdin: 'q:5', expected: '2' },
      { label: 'Question 6 — Effet automatique de la lésion', stdin: 'q:6', expected: 'Non' }
    ],
    solution:
      '[Question 1 — Le vice du consentement dans V1]\ndol\n\n' +
      '[Question 2 — Le vice du consentement dans V2]\nerreur\n\n' +
      '[Question 3 — Le vice du consentement dans V3]\nviolence\n\n' +
      '[Question 4 — La sanction de ces trois vices]\nnullite relative\n\n' +
      '[Question 5 — Qui peut agir en nullité ?]\n2\n\n' +
      '[Question 6 — Effet automatique de la lésion]\nNon',
    takeaway: 'V1 = dol (fraude volontaire) ; V2 = erreur (croyance fausse sans fraude) ; V3 = violence (contrainte morale). Sanction : nullité relative (seule la victime agit). La lésion n’est jamais automatique.'
  }),

  /* ---------- 6. Autonome (ID historique dr-c6-e3) ---------- */
  entry({
    id: 'dr-c6-e3',
    position: 6,
    title: 'Mariage à Lomé, crues à Cinkassé, mur effondré à Tokoin',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.inexecution-force-majeure', 'concept.responsabilites'],
      format: 'Étude de cas togolaise — 6 questions',
      context: 'À l’été 2025, trois dossiers arrivent au cabinet de Maître Akouvi Sika : une non-livraison fautive à Lomé, une route coupée par des crues à Cinkassé et l’effondrement d’un mur de clôture mal entretenu chez un voisin à Tokoin.',
      given: 'Trois litiges :\n' +
        'L1 — Mabo Déco s’était engagée par contrat à livrer 300 chaises le 10 juin 2025 pour un mariage à Lomé ; elle ne livre rien sans excuse ; le client loue en urgence pour 400 000 FCFA.\n' +
        'L2 — Le transporteur Sotraliv devait livrer des vivres à Cinkassé le 15 août 2025 ; des crues exceptionnelles non annoncées coupent la route pendant dix jours, rendant la livraison à date impossible.\n' +
        'L3 — Le 20 juillet 2025, le mur de clôture vétuste et mal entretenu de M. Tetteh s’effondre dans la cour voisine de Mme Dede à Tokoin et détruit son hangar à matériel ; aucun contrat ne lie les deux voisins (réparations estimées à 250 000 FCFA).',
      expected: 'Q1 : nature de la responsabilité dans L1 (« contractuelle » ou « delictuelle »). Q2 : recours qui contraint le débiteur à accomplir ce qui était promis (deux mots). Q3 : après « imprévisible » et « irrésistible », nommez le troisième critère de la force majeure (un mot). Q4 et Q6 : sélectionnez l’option exacte dans chaque menu. Q5 : nature de la responsabilité dans L3 (un mot).',
      example: 'Exemple voisin (Kara / Kpalimé / Atakpamé, non évalué) : un traiteur lié par contrat répond de son manquement, un éboulement imprévu qui coupe toute voie libère le livreur, et un dommage causé entre inconnus s’examine hors contrat.',
      success: 'Les deux régimes de responsabilité (Q1, Q5), les deux recours (Q2, Q6), le troisième critère (Q3) et la dispense dans L2 (Q4) sont exacts.',
      hints: [
        'Pour Q1 et Q5, vérifiez dans la donnée si un contrat liait les parties avant le dommage.',
        'Pour Q3, relisez la lettre E du repère I-I-E : l’événement ne doit pas provenir du débiteur lui-même.',
        'Pour Q2 et Q6, rappelez-vous les deux recours civils face à une inexécution : l’un impose l’acte promis, l’autre répare financièrement le préjudice.'
      ]
    },
    starter:
      '# Exercice — Mariage à Lomé, crues à Cinkassé, mur effondré à Tokoin\n' +
      '# Lisez les trois litiges ci-dessus, puis répondez à chaque question.\n\n' +
      '[Question 1 — Nature de la responsabilité dans L1 (un mot)]\nA_COMPLETER\n\n' +
      '[Question 2 — Recours qui contraint le débiteur (deux mots)]\nA_COMPLETER\n\n' +
      '[Question 3 — Troisième critère de la force majeure (un mot)]\nA_COMPLETER\n\n' +
      '[Question 4 — Sotraliv est-il dispensé dans L2 ?]\n' +
      '# @widget:select ' + JSON.stringify({ options: ['Oui', 'Non'], placeholder: 'Choisir…' }) + '\nA_COMPLETER\n\n' +
      '[Question 5 — Nature de la responsabilité dans L3 (un mot)]\nA_COMPLETER\n\n' +
      '[Question 6 — Recours pécuniaire du créancier]\n' +
      '# @widget:select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['Une peine d’emprisonnement', 'Des dommages-intérêts', 'Une abrogation du contrat'] }) + '\nA_COMPLETER\n',
    examples: [
      {
        stdin: 'Traiteur à Kara ; éboulement à Kpalimé ; étal renversé à Atakpamé.',
        expected: 'trois qualifications distinctes selon contrat et obstacle insurmontable'
      }
    ],
    tests: [
      { label: 'Question 1 — Nature de la responsabilité dans L1 (un mot)', stdin: 'q:1', expected: 'contractuelle||responsabilite contractuelle||la responsabilite contractuelle' },
      { label: 'Question 2 — Recours qui contraint le débiteur (deux mots)', stdin: 'q:2', expected: 'execution forcee||l\'execution forcee||l execution forcee' },
      { label: 'Question 3 — Troisième critère de la force majeure (un mot)', stdin: 'q:3', expected: 'exterieur||exterieure||exteriorite||l\'exteriorite||l exteriorite' },
      { label: 'Question 4 — Sotraliv est-il dispensé dans L2 ?', stdin: 'q:4', expected: 'Oui' },
      { label: 'Question 5 — Nature de la responsabilité dans L3 (un mot)', stdin: 'q:5', expected: 'delictuelle||responsabilite delictuelle||la responsabilite delictuelle' },
      { label: 'Question 6 — Recours pécuniaire du créancier', stdin: 'q:6', expected: '2' }
    ],
    solution:
      '[Question 1 — Nature de la responsabilité dans L1 (un mot)]\ncontractuelle\n\n' +
      '[Question 2 — Recours qui contraint le débiteur (deux mots)]\nexecution forcee\n\n' +
      '[Question 3 — Troisième critère de la force majeure (un mot)]\nexterieur\n\n' +
      '[Question 4 — Sotraliv est-il dispensé dans L2 ?]\nOui\n\n' +
      '[Question 5 — Nature de la responsabilité dans L3 (un mot)]\ndelictuelle\n\n' +
      '[Question 6 — Recours pécuniaire du créancier]\n2',
    takeaway: 'L1 : responsabilité contractuelle (exécution forcée et/ou dommages-intérêts). L2 : force majeure (imprévisible, irrésistible, extérieur → dispense). L3 : responsabilité délictuelle (sans contrat).'
  })
];

module.exports = exercises;
