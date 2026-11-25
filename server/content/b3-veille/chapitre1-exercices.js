'use strict';

/**
 * Exercices du chapitre 1 de « Veille Technologique B3 » (Vague 2).
 * 100 % format `analyse`, alignés sur VEILLE TECHNOLOGIQUE.pdf (p. 1–13).
 * Identifiants : vt3-c1-e4 à vt3-c1-e9 (vt3-c1-e1..e3 archivés sans report dans aliases.js).
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');
const entry = (spec) => contractEntry(spec, 1);

const exercises = [
  /* ---------- 1. Guidé : enjeux, objectifs et acteurs ---------- */
  entry({
    id: 'vt3-c1-e4',
    position: 1,
    title: 'Relier chaque situation à son acteur et à son objectif de veille',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.definition-veille', 'concept.acteurs-veille'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Avant de structurer une démarche de veille, vous identifiez les acteurs impliqués (p. 7) et les objectifs opérationnels poursuivis (p. 5–6).',
      given: 'Cas 1 : quatre profils réels à associer à leur catégorie d’acteurs du support (p. 7).\nCas 2 : un fabricant de bornes de paiement examine les futures exigences techniques de son secteur.\nCas 3 : rôle de la veille pour les services non informatiques de l’entreprise (p. 5).',
      expected: 'Cas 1 : associez chaque profil à sa catégorie exacte. Cas 2 et Cas 3 : choisissez l’analyse conforme au support.',
      example: 'Exemple voisin (non évalué) : un étudiant qui suit des conférences pour préparer son diplôme agit en tant que particulier (p. 7).',
      success: 'Quatre associations justes au cas 1 et deux choix exacts aux cas 2 et 3.',
      hints: [
        'Comparez le périmètre d’action de chaque profil (local, national, scientifique, médiation documentaire) avec la liste des six catégories de la page 7.',
        'La page 6 numérote cinq objectifs précis ; repérez celui qui concerne la conformité technique.',
        'En page 5, quels services de l’entreprise exploitent les informations clés en plus de la cellule de veille ?'
      ]
    },
    starter: grid('vt3-c1-e4', 'Acteurs et objectifs de la veille', [
      {
        label: 'Associer chaque profil à sa catégorie d’acteurs (p. 7)',
        data: ['Reliez chaque situation de gauche à la catégorie exacte du support à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Une mairie suit les capteurs d’éclairage public',
            'Un documentaliste synthétise des revues pour des clients',
            'Un ministère prépare une réforme du numérique',
            'Un biologiste suit les articles de revues académiques'
          ],
          right: [
            'Pouvoirs politiques et décideurs',
            'Chercheurs',
            'Collectivités territoriales',
            'Professionnels de l’information'
          ]
        })
      },
      {
        label: 'Identifier l’objectif opérationnel (p. 6)',
        data: ['Un fabricant de bornes de paiement examine les futures exigences techniques du secteur. Quel objectif de la page 6 correspond directement à cette action ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Situer géographiquement les fournisseurs',
            'Vérifier l’évolution des normes',
            'Déterminer les campagnes de recrutement des concurrents'
          ]
        })
      },
      {
        label: 'Portée interne de la veille (p. 5)',
        data: ['Selon la page 5 du support, quels services d’une entreprise ont intérêt à exploiter les informations issues de la veille ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Uniquement l’équipe technique chargée des serveurs',
            'Uniquement la cellule de veille, sans diffusion interne',
            'La cellule de veille mais aussi les services stratégiques (marketing, commercial, financier)'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Étudiant qui suit l’actualité librement → Particuliers.', expected: 'association exacte' }],
    tests: [
      { label: 'Quatre acteurs de la veille', stdin: 'cas:1', expected: '1=3 2=4 3=1 4=2' },
      { label: 'Objectif évolution des normes', stdin: 'cas:2', expected: '2' },
      { label: 'Services stratégiques concernés', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1=3 2=4 3=1 4=2', '2', '3']),
    takeaway: 'Six catégories d’acteurs pratiquent la veille ; dans l’entreprise, elle éclaire aussi bien les services marketing, commercial et financier que la technique.'
  }),

  /* ---------- 2. Guidé : passive/active, fréquences et 5 types ---------- */
  entry({
    id: 'vt3-c1-e5',
    position: 2,
    title: 'Classer postures, fréquences et types de veille sectorielle',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.passive-active', 'concept.frequences-veille', 'concept.types-sectoriels'],
      format: 'Grille d’appariement et choix fermé',
      context: 'Vous vérifiez que vous ne confondez ni les trois fréquences de veille (p. 9) ni les cinq types de veille sectorielle (p. 12–13).',
      given: 'Cas 1 : quatre activités à associer à leur type de veille sectorielle.\nCas 2 : trois rythmes de surveillance à associer à leur fréquence (ponctuelle, périodique, permanente).\nCas 3 : lecture de la matrice croisée Passive/Active (p. 11).',
      expected: 'Cas 1 et Cas 2 : associez chaque description à sa catégorie exacte. Cas 3 : choisissez la règle exacte de la matrice.',
      example: 'Exemple voisin (non évalué) : observer les nouveaux procédés d’usinage dans son secteur relève de la veille technologique.',
      success: 'Sept associations exactes (4 au cas 1 et 3 au cas 2) et un choix exact au cas 3.',
      hints: [
        'Distinguez bien l’observation des rivaux (prix, recrutements) de celle des clients, prospects et fournisseurs (p. 12–13).',
        'Relisez la page 9 : différenciez l’état des lieux daté, le suivi calé sur des parutions et la détection continue.',
        'Observez la case vide de la matrice page 11 en lien avec le caractère non conjoncturel mentionné en page 8.'
      ]
    },
    starter: grid('vt3-c1-e5', 'Fréquences et veilles sectorielles', [
      {
        label: 'Associer chaque suivi à son type de veille sectorielle (p. 12–13)',
        data: ['Reliez chaque activité à son type exact.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Suivre la politique tarifaire et les recrutements d’un rival',
            'Surveiller les prospects, les clients et un fournisseur clé',
            'Suivre les délais d’application d’un décret et les débats de loi',
            'Observer l’évolution des mentalités et des mouvements sociaux'
          ],
          right: [
            'Veille juridique ou réglementaire',
            'Veille sociétale',
            'Veille concurrentielle',
            'Veille commerciale'
          ]
        })
      },
      {
        label: 'Associer chaque rythme à sa fréquence (p. 9)',
        data: ['Reliez chaque description à sa fréquence exacte.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'État des lieux daté, proche d’une étude de marché',
            'Suivi calé sur la parution régulière de bilans et comptes rendus',
            'Détection continue des alertes et signaux faibles'
          ],
          right: [
            'Veille permanente',
            'Veille ponctuelle',
            'Veille périodique'
          ]
        })
      },
      {
        label: 'Règle de la matrice croisée (p. 11)',
        data: ['Selon la matrice de la page 11, quelle fréquence ne peut s’exercer qu’en veille active (jamais en veille passive) ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'La veille ponctuelle',
            'La veille périodique',
            'La veille permanente'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Observer les nouveaux procédés techniques → Veille technologique.', expected: 'association exacte' }],
    tests: [
      { label: 'Quatre types sectoriels', stdin: 'cas:1', expected: '1=3 2=4 3=1 4=2' },
      { label: 'Trois fréquences de veille', stdin: 'cas:2', expected: '1=2 2=3 3=1' },
      { label: 'Case active seule de la matrice', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=3 2=4 3=1 4=2', '1=2 2=3 3=1', '1']),
    takeaway: 'La matrice page 11 exclut la veille ponctuelle passive ; les cinq veilles sectorielles se distinguent par la cible observée.'
  }),

  /* ---------- 3. Semi-guidé : diagnostic sur cas d'organisation ---------- */
  entry({
    id: 'vt3-c1-e6',
    position: 3,
    title: 'Qualifier des démarches de veille sur des dossiers d’organisations',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.types-sectoriels'],
      format: 'Grille de qualification (menus fermés)',
      context: 'Trois organisations de secteurs variés vous transmettent un résumé de leur pratique. Vous devez identifier pour chacune le type sectoriel et la dimension (réactive ou proactive).',
      given: 'Cas 1 : une clinique vétérinaire adapte son logiciel après la parution d’une sanction administrative frappant un confrère.\nCas 2 : un éditeur de logiciels de paie suit les projets de loi fiscaux six mois avant leur vote pour préparer ses mises à jour.\nCas 3 : un constructeur de vélos cargos détecte avant le lancement public le nouveau partenariat logistique de son principal rival pour ajuster son offre.',
      expected: 'Pour chaque dossier, sélectionnez le couple (type de veille + dimension) exact selon les pages 12 et 13.',
      example: 'Exemple voisin (non évalué) : réagir à une baisse soudaine des ventes clients relève d’une veille commerciale réactive.',
      success: 'Trois diagnostics complets exacts (type sectoriel et dimension).',
      hints: [
        'Demandez-vous d’abord si l’organisation subit un fait déjà survenu (réactive) ou prépare l’avenir avant l’échéance (proactive).',
        'Dans le cas 2, la cible est un projet de loi et son délai d’application.',
        'Dans le cas 3, les partenariats et lancements d’un rival relèvent de la page 12.'
      ]
    },
    starter: grid('vt3-c1-e6', 'Qualification de trois dossiers', [
      {
        label: 'Clinique vétérinaire après sanction d’un confrère',
        data: ['La clinique révise sa conformité seulement après qu’une sanction réglementaire a frappé un confrère. Quelle qualification exacte retenir ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Veille juridique ou réglementaire, dimension réactive',
            'Veille juridique ou réglementaire, dimension proactive',
            'Veille commerciale, dimension proactive',
            'Veille sociétale, dimension réactive'
          ]
        })
      },
      {
        label: 'Éditeur de paie suivant les projets de loi fiscaux',
        data: ['L’éditeur analyse les débats parlementaires et les délais d’application avant le vote pour préparer son outil. Quelle qualification exacte retenir ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Veille concurrentielle, dimension proactive',
            'Veille juridique ou réglementaire, dimension proactive',
            'Veille juridique ou réglementaire, dimension réactive',
            'Veille technologique, dimension réactive'
          ]
        })
      },
      {
        label: 'Constructeur de vélos cargos observant le partenariat d’un rival',
        data: ['Le constructeur détecte avant le lancement public le nouveau partenariat logistique de son principal rival pour ajuster son offre. Quelle qualification exacte retenir ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Veille commerciale, dimension réactive',
            'Veille sociétale, dimension proactive',
            'Veille concurrentielle, dimension proactive',
            'Veille concurrentielle, dimension réactive'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Réaction à une rupture fournisseur → Veille commerciale réactive.', expected: 'couple type + dimension' }],
    tests: [
      { label: 'Clinique vétérinaire', stdin: 'cas:1', expected: '1' },
      { label: 'Éditeur de paie', stdin: 'cas:2', expected: '2' },
      { label: 'Constructeur de vélos cargos', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1', '2', '3']),
    takeaway: 'Chaque veille sectorielle se décline en mode réactif (répondre après coup) ou proactif (anticiper avant l’impact).'
  }),

  /* ---------- 4. Semi-guidé : audit passive vs active & matrice ---------- */
  entry({
    id: 'vt3-c1-e7',
    position: 4,
    title: 'Auditer une pratique de veille : passive ou active, et faisabilité',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.passive-active', 'concept.frequences-veille'],
      format: 'Grille de menus fermés et champ numérique',
      context: 'Trois collègues décrivent leur manière de veiller. Vous devez qualifier chaque pratique avec les libellés exacts du support (p. 8–11).',
      given: 'Cas 1 : Nadia lit chaque vendredi des articles généraux sur la culture numérique, sans objectif défini ni tri.\nCas 2 : Un binôme utilise des outils dédiés pour produire un dossier daté sur les bases de données graphes avant un appel d’offres.\nCas 3 : Un chef de projet demande « une veille passive ponctuelle et exhaustive sur toute la robotique ».',
      expected: 'Cas 1 et Cas 2 : choisissez la qualification exacte (posture et fréquence) dans la liste proposée.\nCas 3 : saisissez le nombre seul d’erreurs de principe contenues dans cette demande selon les pages 8 et 11.',
      example: 'Exemple voisin (non évalué) : un salarié qui parcourt au fil de l’eau des flux généraux sans objectif mène une veille passive et permanente ; une demande cohérente comporte 0 contradiction.',
      success: 'Deux choix exacts (cas 1 et 2) et le nombre exact de contradictions au cas 3.',
      hints: [
        'Cas 1 : aucun objectif défini et rendez-vous chaque vendredi renvoient à deux caractéristiques précises des pages 8 et 9.',
        'Cas 2 : un travail en binôme avec outils pour un dossier daté combine une posture et une fréquence uniques.',
        'Cas 3 : vérifiez chaque qualificatif de la demande (« passive », « ponctuelle », « exhaustive ») face aux pages 8 et 11 pour compter les contradictions.'
      ]
    },
    starter: grid('vt3-c1-e7', 'Audit de trois pratiques', [
      {
        label: 'Pratique de Nadia (chaque vendredi, général, sans objectif)',
        data: ['Choisissez la posture et la fréquence correspondant à cette pratique (p. 8–9).'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Veille active et périodique',
            'Veille passive et périodique',
            'Veille passive et permanente',
            'Veille active et ponctuelle'
          ]
        })
      },
      {
        label: 'Dossier daté en binôme avant appel d’offres',
        data: ['Choisissez la posture et la fréquence correspondant à cette mission datée (p. 8–11).'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Veille passive et ponctuelle',
            'Veille active et permanente',
            'Veille active et ponctuelle',
            'Veille passive et périodique'
          ]
        })
      },
      {
        label: 'Nombre de contradictions dans « veille passive ponctuelle et exhaustive »',
        data: ['Saisissez le nombre seul de contradictions (1, 2 ou 3) d’après les pages 8 et 11.'],
        widget: 'number'
      }
    ]),
    examples: [{ stdin: 'Lecture générale continue sans objectif', expected: 'Veille passive et permanente' }],
    tests: [
      { label: 'Pratique de Nadia', stdin: 'cas:1', expected: '2' },
      { label: 'Dossier avant appel d’offres', stdin: 'cas:2', expected: '3' },
      { label: 'Contradictions de la demande', stdin: 'cas:3', expected: '2', mode: 'exact' }
    ],
    solution: gridSolution(['2', '3', '2']),
    takeaway: 'Une veille passive ne peut être ni ponctuelle (non conjoncturelle, p. 8 et 11) ni exhaustive (p. 8).'
  }),

  /* ---------- 5. Autonome : arbitrage complet sur une entreprise de fret ---------- */
  entry({
    id: 'vt3-c1-e8',
    position: 5,
    title: 'Concevoir le cadrage de veille d’une société de fret frigorifique',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.frequences-veille', 'concept.types-sectoriels'],
      format: 'Grille de cadrage (menus fermés)',
      context: 'La société FrigoRoute transporte des produits frais en Europe. Elle doit répondre à trois besoins distincts sans confondre les types de veille ni les fréquences.',
      given: 'Besoin A : repérer sans délai tout signal faible sur les pannes de capteurs thermiques connectés et les nouvelles technologies de froid afin d’anticiper les ruptures.\nBesoin B : réaliser avant juin un état des lieux complet des tarifs et nouveaux dépôts des trois rivaux directs pour anticiper leur offensive estivale.\nBesoin C : suivre chaque trimestre les enquêtes sur les attentes écologiques des consommateurs afin d’anticiper les prochaines exigences du marché.',
      expected: 'Pour chaque besoin, sélectionnez dans la liste le triplet exact (type — fréquence — dimension) conforme aux pages 9, 12 et 13.',
      example: 'Exemple voisin (non évalué) : anticiper la révision mensuelle d’un fournisseur d’emballages correspond au triplet « Veille commerciale — périodique — proactive ».',
      success: 'Trois triplets exacts sélectionnés dans les menus.',
      hints: [
        'Pour chaque besoin, identifiez séparément les trois axes : cible (type p. 12–13), rythme (fréquence p. 9), anticipation ou réaction (dimension p. 12).',
        'Besoin A : capteurs et technologies + signaux faibles en continu ; Besoin B : tarifs de rivaux + état des lieux daté avant l’été ; Besoin C : attentes écologiques des consommateurs + rythme trimestriel anticipateur.',
        'Comparez chaque option sur les trois axes simultanément pour écarter celles qui confondent la cible, le rythme ou la dimension.'
      ]
    },
    starter: grid('vt3-c1-e8', 'Cadrage FrigoRoute (type — fréquence — dimension)', [
      {
        label: 'Besoin A — anticiper via signaux faibles sur capteurs et froid connecté',
        data: ['Choisissez le triplet (type — fréquence — dimension) conforme au besoin A.'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Veille commerciale — périodique — proactive',
            'Veille technologique — permanente — proactive',
            'Veille technologique — ponctuelle — réactive',
            'Veille concurrentielle — permanente — proactive'
          ]
        })
      },
      {
        label: 'Besoin B — état des lieux daté des tarifs et dépôts des rivaux pour anticiper leur offensive',
        data: ['Choisissez le triplet (type — fréquence — dimension) conforme au besoin B.'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Veille concurrentielle — ponctuelle — proactive',
            'Veille commerciale — ponctuelle — proactive',
            'Veille concurrentielle — permanente — réactive',
            'Veille concurrentielle — périodique — proactive'
          ]
        })
      },
      {
        label: 'Besoin C — enquêtes trimestrielles sur les attentes écologiques pour anticiper le marché',
        data: ['Choisissez le triplet (type — fréquence — dimension) conforme au besoin C.'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Veille juridique ou réglementaire — périodique — proactive',
            'Veille sociétale — ponctuelle — réactive',
            'Veille sociétale — périodique — proactive',
            'Veille commerciale — permanente — proactive'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Suivi mensuel fournisseur pour anticiper une hausse', expected: 'Veille commerciale — périodique — proactive' }],
    tests: [
      { label: 'Besoin A (FrigoRoute)', stdin: 'cas:1', expected: '2' },
      { label: 'Besoin B (FrigoRoute)', stdin: 'cas:2', expected: '1' },
      { label: 'Besoin C (FrigoRoute)', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['2', '1', '3']),
    takeaway: 'Cadrer un besoin de veille consiste à croiser sans ambiguïté son type sectoriel, sa fréquence et sa dimension (réactive ou proactive).'
  }),

  /* ---------- 6. Autonome : repérer et corriger 3 affirmations fausses ---------- */
  entry({
    id: 'vt3-c1-e9',
    position: 6,
    title: 'Déconstruire trois idées reçues sur la veille technologique',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.definition-veille', 'concept.passive-active', 'concept.types-sectoriels'],
      format: 'Diagnostic autonome (menus fermés)',
      context: 'Lors d’une réunion de direction dans un éditeur de jeux éducatifs, trois affirmations erronées circulent. Vous devez identifier précisément ce qui contredit le support (p. 4–13).',
      given: 'Affirmation 1 : « La veille technologique ne regarde que les aspects techniques ; son impact financier ou commercial n’en fait pas partie. »\nAffirmation 2 : « Surveiller nos fournisseurs de serveurs et nos prospects relève de la veille concurrentielle. »\nAffirmation 3 : « Une veille active doit forcément être menée par une grande équipe, jamais par une personne seule. »',
      expected: 'Pour chaque affirmation, sélectionnez dans la liste la réfutation ou la qualification exacte fondée sur le support (p. 8–13).',
      example: 'Exemple voisin (non évalué) : affirmer que la veille ne sert pas aux décisions stratégiques contredit directement la page 5.',
      success: 'Trois choix exacts : deux réfutations argumentées (cas 1 et 3) et le type de veille exact au cas 2.',
      hints: [
        'Relisez la définition complète de la veille technologique en page 12 : quels impacts inclut-elle ?',
        'En page 13, quel type de veille cite explicitement les clients, les prospects et les fournisseurs ?',
        'En page 8, la veille active impose-t-elle nécessairement une taille d’équipe minimale ?'
      ]
    },
    starter: grid('vt3-c1-e9', 'Correction de trois affirmations', [
      {
        label: 'Réfuter l’affirmation 1 (périmètre de la veille technologique, p. 12)',
        data: ['Pourquoi l’affirmation 1 est-elle inexacte selon la page 12 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Parce que la veille technologique analyse aussi l’impact économique, commercial et financier de l’information scientifique et technique',
            'Parce que la veille technologique porte uniquement sur la politique tarifaire des concurrents',
            'Parce que la veille technologique exclut l’information scientifique et technique'
          ]
        })
      },
      {
        label: 'Corriger l’affirmation 2 (clients, prospects et fournisseurs, p. 13)',
        data: ['Quel type de veille sectorielle surveille les clients, les prospects et les fournisseurs ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Veille technologique',
            'Veille juridique ou réglementaire',
            'Veille commerciale',
            'Veille sociétale'
          ]
        })
      },
      {
        label: 'Réfuter l’affirmation 3 (organisation de la veille active, p. 8)',
        data: ['Que précise la page 8 à propos de l’organisation d’une veille active ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Une veille active exige toujours au moins dix veilleurs spécialisés',
            'Une veille active est un travail collaboratif à mener en équipe ou individuel',
            'Une veille active est réservée exclusivement aux collectivités territoriales'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Correction d’une confusion entre types', expected: 'veille juridique' }],
    tests: [
      { label: 'Périmètre de la veille technologique', stdin: 'cas:1', expected: '1' },
      { label: 'Type de veille clients/prospects/fournisseurs', stdin: 'cas:2', expected: '3' },
      { label: 'Organisation de la veille active', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1', '3', '2']),
    takeaway: 'La veille technologique intègre l’impact économique, commercial et financier (p. 12) ; la veille active se mène en équipe ou individuellement (p. 8).'
  })
];

module.exports = exercises;
