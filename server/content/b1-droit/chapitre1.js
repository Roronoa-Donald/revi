'use strict';

/**
 * Chapitre 1 du cours « Droit B1 » — Généralités sur le droit (gabarit V2).
 * Juridiction : Droit togolais — support « Introduction au Droit » (B1 IT, cdp MILILA 2026).
 * Révisé après relecture indépendante A.6 : exemples du cours distincts des études de cas,
 * amorces QCM distinctes, mapping objectifs exact.
 */

const exercises = require('./chapitre1-exercices');

module.exports = {
  n: 1,
  template: 2,
  free: true,
  title: 'Généralités sur le droit',
  short: 'Généralités',
  toc: 'Droit objectif et droits subjectifs ; caractères de la règle de droit ; sanctions ; branches du droit.',
  time: '≈ 2 h de travail',

  before: {
    prereqs: [
      {
        ref: 'Aucun prérequis juridique',
        notion: 'concept.droit-objectif',
        text: 'Ce chapitre ouvre le module d’introduction au droit : toute notion y est définie avant d’être employée.'
      }
    ],
    why:
      'Vous achetez un téléphone, louez une chambre ou signez un contrat d’accès Internet : à chaque geste, le droit encadre vos droits et vos obligations. ' +
      'Avant d’étudier les sources, les juridictions ou les contrats, il faut savoir reconnaître une vraie règle de droit, identifier la sanction encourue et situer un litige dans la bonne branche.'
  },

  objectives: [
    { text: 'Distinguer le droit objectif (ensemble de règles) des droits subjectifs (prérogatives reconnues à une personne).', covers: ['dr-c1-e4', 'dr-c1-e1', 'dr-c1-q1', 'dr-c1-q2', 'dr-c1-q3'] },
    { text: 'Qualifier un texte en règle de droit, règle morale ou mesure individuelle grâce aux deux caractères de la règle de droit.', covers: ['dr-c1-e4', 'dr-c1-e2', 'dr-c1-q4', 'dr-c1-q5'] },
    { text: 'Classer une sanction dans sa famille exacte : pénale, civile, administrative ou disciplinaire.', covers: ['dr-c1-e5', 'dr-c1-e3', 'dr-c1-q6', 'dr-c1-q7', 'dr-c1-q8'] },
    { text: 'Répartir les grandes matières juridiques entre droit public et droit privé.', covers: ['dr-c1-e6', 'dr-c1-q9', 'dr-c1-q10'] }
  ],

  blocks: [
    {
      title: 'Droit objectif et droits subjectifs',
      notions: ['concept.droit-objectif', 'concept.droits-subjectifs'],
      explanation:
        '<p>En français, le mot « droit » désigne deux réalités distinctes mais liées :</p>' +
        '<ul>' +
        '<li>Le <strong>droit objectif</strong> est l’ensemble des règles juridiques qui gouvernent la vie en société et s’imposent à tous (par exemple le code civil ou le droit du travail) (support, p. 10).</li>' +
        '<li>Les <strong>droits subjectifs</strong> sont les prérogatives individuelles que le droit objectif reconnaît à un sujet de droit (par exemple le droit de propriété, le droit de vote ou le droit à l’image).</li>' +
        '</ul>' +
        '<p>Les deux sens s’articulent directement : c’est parce que le droit objectif autorise une action qu’une personne dispose d’un droit subjectif. ' +
        'Le juriste Jean Carbonnier résume ce lien : <em>« si le droit (objectif) nous permet de faire quelque chose, nous avons le droit (subjectif) de le faire »</em> (support « Introduction au Droit », p. 10).</p>',
      analogy:
        'Imaginez le règlement d’un tournoi de football : le livret complet qui fixe les fautes, la durée des mi-temps et le hors-jeu est le <strong>droit objectif</strong> ; ' +
        'le droit de tirer un penalty accordé à un joueur victime d’une faute dans la surface est un <strong>droit subjectif</strong> qui découle de ce règlement.',
      worked: {
        title: 'Trier trois énoncés entre droit objectif et droit subjectif',
        steps: [
          {
            label: 'Étape 1 — Examiner « le droit commercial »',
            before: 'Énoncé : l’ensemble des règles encadrant les activités commerciales.',
            after: 'C’est un corps de règles générales applicables à tous les commerçants : il relève du droit objectif.'
          },
          {
            label: 'Étape 2 — Examiner « le droit au nom »',
            before: 'Énoncé : le droit d’une personne de porter et défendre son nom.',
            after: 'C’est une prérogative reconnue à un titulaire précis : c’est un droit subjectif.'
          },
          {
            label: 'Étape 3 — Examiner « le droit de créance »',
            before: 'Énoncé : le pouvoir d’un prêteur d’exiger le remboursement de la somme prêtée.',
            after: 'C’est un pouvoir individuel reconnu à un sujet précis : c’est un droit subjectif.'
          }
        ]
      },
      pitfall: {
        symptom: 'Confondre un texte général qui mentionne un droit (« la loi sur les élections ») avec la prérogative individuelle elle-même (« le droit de vote »).',
        correction: 'Demandez-vous si l’énoncé désigne la norme générale qui encadre la société (droit objectif) ou le pouvoir concret exercé par une personne (droit subjectif).',
        source: 'Erreur classique relevée sur les copies d’introduction au droit B1.'
      },
      mnemonic: '<strong>O = Ordre général</strong> (droit objectif : les règles) ; <strong>S = Sujet</strong> (droits subjectifs : les pouvoirs d’une personne).',
      practice: ['dr-c1-e1']
    },
    {
      title: 'La règle de droit et ses deux caractères',
      notions: ['concept.regle-de-droit'],
      explanation:
        '<p>Toute norme de conduite en société n’est pas une règle de droit. La <strong>règle de droit</strong> se reconnaît à deux caractères cumulatifs :</p>' +
        '<ul>' +
        '<li>Elle est <strong>générale et abstraite</strong> : elle vise des situations et des catégories entières (tout conducteur, tout contribuable, tout citoyen), jamais une personne nommément désignée. Un texte qui nomme un individu ou une entreprise précise est une <strong>mesure individuelle</strong>, pas une règle de droit.</li>' +
        '<li>Elle est <strong>obligatoire et coercitive</strong> : son non-respect entraîne une sanction appliquée par l’autorité publique (l’État).</li>' +
        '</ul>' +
        '<p>Ce second caractère sépare la règle de droit des <strong>règles morales</strong> (générosité, respect des aînés, loyauté) et des <strong>règles religieuses</strong> : celles-ci sont générales, mais leur violation n’entraîne pas de sanction prononcée par l’État.</p>',
      analogy:
        'Un panneau routier « Vitesse limitée à 50 km/h » s’applique à tout conducteur sans nommer personne et entraîne une amende officielle : c’est une règle de droit. ' +
        'Le conseil d’un aîné « cède ta place dans le bus » vaut pour tous mais sans amende de l’État : c’est une règle morale. ' +
        'Une autorisation écrite « M. Kossi peut garer sa camionnette place n° 4 » ne vise qu’un nom : c’est une mesure individuelle.',
      worked: {
        title: 'Appliquer le test en deux questions sur trois textes d’Atakpamé',
        steps: [
          {
            label: 'Étape 1 — « Tout conducteur de moto doit porter un casque sous peine d’amende »',
            before: 'Question 1 : général ? Oui (tout conducteur). Question 2 : sanction étatique ? Oui (amende).',
            after: 'Les deux caractères sont réunis → règle de droit.'
          },
          {
            label: 'Étape 2 — « Chacun doit saluer ses voisins chaque matin »',
            before: 'Question 1 : général ? Oui. Question 2 : sanction étatique ? Non (aucune peine publique).',
            after: 'Général mais non coercitif → règle morale.'
          },
          {
            label: 'Étape 3 — « Mme Akossiwa Mensah est nommée trésorière de la bibliothèque d’Atakpamé »',
            before: 'Question 1 : général ? Non (une personne nommée).',
            after: 'Absence de généralité → mesure individuelle.'
          }
        ]
      },
      pitfall: {
        symptom: 'Qualifier de « règle de droit » une décision officielle signée par un maire ou un ministre parce qu’elle émane d’une autorité publique.',
        correction: 'L’auteur ne suffit pas : si la décision vise une personne ou une entreprise nommément désignée (autorisation d’un emplacement, nomination d’un agent), la généralité manque : c’est une mesure individuelle.',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — distinction règle / décision individuelle.'
      },
      mnemonic: '<strong>G-A-O-C</strong> : <strong>G</strong>énérale, <strong>A</strong>bstraite, <strong>O</strong>bligatoire, <strong>C</strong>oercitive. Si G manque → mesure individuelle ; si C manque → morale ou religion.',
      practice: ['dr-c1-e4', 'dr-c1-e2']
    },
    {
      title: 'Les quatre familles de sanctions',
      notions: ['concept.sanctions'],
      explanation:
        '<p>Parce que la règle de droit est coercitive, sa violation expose son auteur à une sanction. Le cours distingue <strong>quatre familles de sanctions</strong> :</p>' +
        '<ul>' +
        '<li><strong>Sanctions pénales</strong> : elles punissent une infraction (amendes versées à l’État, peine d’emprisonnement).</li>' +
        '<li><strong>Sanctions civiles</strong> : elles réparent un préjudice causé à autrui (dommages-intérêts versés aux victimes de la violation de la règle de droit, support p. 12).</li>' +
        '<li><strong>Sanctions administratives</strong> : prononcées par l’administration pour un manquement réglementaire (retrait d’autorisation, suspension d’activité, fermeture administrative).</li>' +
        '<li><strong>Sanctions disciplinaires</strong> : prononcées dans un cadre professionnel ou institutionnel interne (avertissement, blâme, licenciement prononcé par l’employeur après avis disciplinaire ; exclusion d’un établissement).</li>' +
        '</ul>',
      analogy:
        'Un chauffeur imprudent peut subir plusieurs réponses distinctes selon l’angle : une amende versée à l’État (pénale), le remboursement des dégâts au propriétaire de la voiture heurtée (civile), le retrait de sa licence de transport par l’administration (administrative) et un blâme de son employeur (disciplinaire).',
      worked: {
        title: 'Identifier la famille d’une sanction à Kpalimé',
        steps: [
          {
            label: 'Étape 1 — Repérer qui prononce la mesure et à qui elle profite',
            before: 'Décision : un menuisier est condamné par un juge à verser 180 000 FCFA de dommages-intérêts à un client pour un meuble défectueux.',
            after: 'La somme est versée à la victime pour réparer son préjudice (et non à l’État) → sanction civile.'
          },
          {
            label: 'Étape 2 — Distinguer administration publique et discipline interne',
            before: 'Décision A : le préfet suspend pour quinze jours l’ouverture d’une salle de jeux sans permis. Décision B : un directeur d’atelier inflige un blâme écrit à un technicien absent sans motif.',
            after: 'A : autorité administrative (préfet) → sanction administrative. B : cadre professionnel interne → sanction disciplinaire.'
          }
        ]
      },
      pitfall: {
        symptom: 'Confondre amende (sanction pénale) et dommages-intérêts (sanction civile) parce que les deux sont des sommes d’argent.',
        correction: 'Regardez le bénéficiaire : l’amende punit et revient à l’État ; les dommages-intérêts réparent et sont versés à la victime.',
        source: 'Confusion fréquente dans les cas pratiques d’introduction au droit.'
      },
      mnemonic: '<strong>P-C-A-D</strong> : <strong>P</strong>énale (punit / État), <strong>C</strong>ivile (répare / victime), <strong>A</strong>dministrative (administration / retrait), <strong>D</strong>isciplinaire (interne / métier ou école).',
      practice: ['dr-c1-e5', 'dr-c1-e3']
    },
    {
      title: 'Les grandes branches du droit : droit public et droit privé',
      notions: ['concept.branches-du-droit'],
      explanation:
        '<p>Pour s’orienter dans l’ensemble des règles, le droit se divise en deux grandes branches :</p>' +
        '<ul>' +
        '<li>Le <strong>droit public</strong> régit l’organisation de l’État et des collectivités publiques ainsi que leurs rapports avec les particuliers (support, p. 15–17). Il comprend notamment le <em>droit constitutionnel</em>, le <em>droit administratif</em>, le <em>droit fiscal</em>, les <em>finances publiques</em> (loi de finances, deniers publics) et le <em>droit international public</em>.</li>' +
        '<li>Le <strong>droit privé</strong> régit les rapports entre particuliers ou personnes privées, physiques ou morales (support, p. 18–19). Il comprend notamment le <em>droit civil</em>, le <em>droit commercial</em>, le <em>droit du travail</em> et le <em>droit international privé</em>.</li>' +
        '</ul>' +
        '<p>Le critère simple du support : si l’État ou une personne publique intervient dans sa mission publique (impôt, fonctionnement des pouvoirs publics, loi de finances, service public), on est en <strong>droit public</strong> ; si le rapport oppose des particuliers entre eux (état des personnes, commerce, contrat de travail privé), on est en <strong>droit privé</strong>.</p>',
      analogy:
        'Pensez à une ville : les règles qui organisent la mairie, les impôts locaux et les services municipaux relèvent du <strong>droit public</strong> ; les accords entre un commerçant, son fournisseur et son bailleur relèvent du <strong>droit privé</strong>.',
      worked: {
        title: 'Classer trois litiges entre droit public et droit privé',
        steps: [
          {
            label: 'Étape 1 — Contestation d’un impôt réclamé par l’administration',
            before: 'Parties : un contribuable et l’administration fiscale (droit fiscal).',
            after: 'L’État agit pour percevoir l’impôt → droit public.'
          },
          {
            label: 'Étape 2 — Litige sur un salaire impayé dans une société privée',
            before: 'Parties : un salarié et son employeur privé (droit du travail).',
            after: 'Rapport entre deux particuliers → droit privé.'
          },
          {
            label: 'Étape 3 — Établissement et exécution de la loi de finances',
            before: 'Matière : finances publiques (opérations relatives aux deniers publics, support p. 17).',
            after: 'Gestion des deniers publics par l’État → droit public.'
          }
        ]
      },
      pitfall: {
        symptom: 'Classer le droit du travail ou le droit commercial dans le droit public sous prétexte que leurs règles sont votées par le Parlement.',
        correction: 'Toute loi émane du Parlement, même en droit privé ! Le critère porte sur la nature des rapports régis : entre particuliers (droit privé) ou avec la puissance publique (droit public).',
        source: 'Erreur classique sur la summa divisio public / privé.'
      },
      mnemonic: '<strong>Public = Puissance publique</strong> (Constitution, administration, fiscal, finances publiques, international public). <strong>Privé = Particuliers</strong> (civil, commerce, travail, international privé).',
      practice: ['dr-c1-e6']
    }
  ],

  memo: [
    { notion: 'Droit objectif', line: 'Ensemble des règles générales et obligatoires qui gouvernent la vie en société.', example: 'Code civil (support, p. 10)' },
    { notion: 'Droits subjectifs', line: 'Prérogatives reconnues à un sujet de droit par le droit objectif.', example: 'Droit de propriété, droit de vote, droit à l’image' },
    { notion: 'Règle de droit', line: 'Générale et abstraite + obligatoire et coercitive (sanction étatique).', example: 'Port obligatoire du casque ; interdiction du vol' },
    { notion: 'Mesure individuelle', line: 'Décision visant une personne ou une entreprise nommément désignée (pas générale).', example: 'Nomination nominative d’une trésorière de bibliothèque' },
    { notion: 'Règle morale / religieuse', line: 'Générale, mais dépourvue de sanction appliquée par l’État.', example: 'Courtoisie envers ses voisins, entraide familiale' },
    { notion: 'Sanctions (P-C-A-D)', line: 'Pénale (État), civile (victime), administrative (administration), disciplinaire (interne).', example: 'Amende / dommages-intérêts / suspension / blâme' },
    { notion: 'Droit public', line: 'Organisation de l’État et des collectivités publiques, rapports avec les particuliers.', example: 'Constitutionnel, administratif, fiscal, finances publiques' },
    { notion: 'Droit privé', line: 'Rapports des particuliers entre eux.', example: 'Civil, commercial, travail, international privé' }
  ],

  qcm: [
    {
      id: 'dr-c1-q1',
      stem: 'Quelle proposition définit exactement le droit objectif ?',
      opts: [
        'Toute prérogative individuelle exercée par un propriétaire sur son véhicule.',
        'L’ensemble des règles juridiques générales et obligatoires qui organisent la vie en société.',
        'Un précepte moral transmis par la tradition familiale sans sanction publique.',
        'La décision d’un maire accordant un emplacement nominatif à un commerçant.'
      ],
      answer: 1,
      exp: 'Le droit objectif désigne l’ensemble des règles générales et obligatoires régissant la société.',
      refutations: {
        '0': 'Une prérogative individuelle sur un bien est un droit subjectif (ex. droit de propriété), pas le droit objectif.',
        '2': 'Un précepte sans sanction étatique est une règle morale, pas le droit objectif.',
        '3': 'Une autorisation nominative est une mesure individuelle, pas l’ensemble des règles générales.'
      },
      notions: ['concept.droit-objectif']
    },
    {
      id: 'dr-c1-q2',
      stem: 'Parmi ces quatre exemples, lequel constitue un droit subjectif ?',
      opts: [
        'La prérogative de propriété reconnue à une personne sur son terrain.',
        'Un recueil général comme le code civil qui encadre la vie familiale.',
        'Toute branche comme le droit administratif qui organise les services publics.',
        'Cette loi pénale qui interdit et punit le vol sur l’ensemble du territoire.'
      ],
      answer: 0,
      exp: 'Le droit de propriété est une prérogative reconnue à un sujet de droit : c’est un droit subjectif.',
      refutations: {
        '1': 'Le code civil est un recueil de règles générales : il relève du droit objectif.',
        '2': 'Le droit administratif est une branche du droit objectif, pas une prérogative individuelle.',
        '3': 'La loi pénale pose une norme générale applicable à tous : c’est du droit objectif.'
      },
      notions: ['concept.droits-subjectifs']
    },
    {
      id: 'dr-c1-q3',
      stem: 'Que résume la formule de Jean Carbonnier (support, p. 10) : « si le droit nous permet de faire quelque chose, nous avons le droit de le faire » ?',
      opts: [
        'La morale familiale prime toujours sur la loi dès qu’une situation paraît injuste.',
        'Chaque citoyen crée librement ses propres règles obligatoires sans passer par l’État.',
        'Nos droits subjectifs découlent directement de ce qu’autorise tout droit objectif.',
        'Des sanctions disciplinaires remplacent les sanctions pénales dans les entreprises.'
      ],
      answer: 2,
      exp: 'Carbonnier relie les deux sens du mot droit : le droit objectif (« le droit permet ») fonde les droits subjectifs (« nous avons le droit de faire »).',
      refutations: {
        '0': 'La formule n’oppose pas la morale à la loi ; elle articule droit objectif et droits subjectifs.',
        '1': 'La règle de droit est posée et sanctionnée par l’autorité publique, non inventée librement par chaque individu.',
        '3': 'La phrase ne traite pas des sanctions mais du lien entre norme générale et prérogative individuelle.'
      },
      notions: ['concept.droit-objectif', 'concept.droits-subjectifs']
    },
    {
      id: 'dr-c1-q4',
      stem: 'Un texte signé par le maire indique : « M. Kodjo Mensah est autorisé à garer sa camionnette place n° 4 ». Comment qualifier cet acte ?',
      opts: [
        'C’est une règle de droit, car tout texte signé par une autorité publique en est une.',
        'Il s’agit d’une règle morale invitant les habitants à respecter les stationnements.',
        'On y voit un droit objectif général parce que le texte est affiché devant la mairie.',
        'Une mesure individuelle, puisqu’elle désigne nommément une seule personne.'
      ],
      answer: 3,
      exp: 'Une règle de droit est générale et abstraite ; un acte visant une personne nommée est une mesure individuelle.',
      refutations: {
        '0': 'L’origine publique ne suffit pas : sans caractère général et abstrait, ce n’est pas une règle de droit.',
        '1': 'Cet acte confère une autorisation administrative nominative, non un précepte de conscience.',
        '2': 'Être affiché en public ne rend pas un acte général s’il ne vise qu’un seul individu nommé.'
      },
      notions: ['concept.regle-de-droit']
    },
    {
      id: 'dr-c1-q5',
      stem: 'Quel critère distingue la règle de droit de la règle morale ou religieuse ?',
      opts: [
        'La portée générale, car seule la règle de droit s’adresserait à plusieurs personnes.',
        'L’ancienneté du texte, car les règles juridiques seraient toujours plus récentes.',
        'Le caractère obligatoire et coercitif, garanti par une sanction de l’État.',
        'Sa forme écrite obligatoire, alors que toute morale resterait toujours secrète.'
      ],
      answer: 2,
      exp: 'Morale et religion sont aussi générales ; seule la règle de droit est assortie d’une sanction étatique (coercition).',
      refutations: {
        '0': 'Les règles morales et religieuses sont elles aussi générales (elles s’adressent à tous).',
        '1': 'L’ancienneté n’est pas un critère de qualification juridique de la règle.',
        '3': 'Le support écrit ou oral ne constitue pas le critère de distinction entre droit et morale.'
      },
      notions: ['concept.regle-de-droit']
    },
    {
      id: 'dr-c1-q6',
      stem: 'Un juge condamne un artisan de Kpalimé à payer 180 000 FCFA de dommages-intérêts à son client pour réparer un préjudice. Quelle sanction est prononcée ?',
      opts: [
        'Pénale, parce que toute somme d’argent décidée par un juge serait une amende.',
        'Civile, puisqu’elle vise à réparer le préjudice subi par la victime.',
        'Disciplinaire, car l’artisan aurait manqué au règlement intérieur d’une école.',
        'Administrative, puisqu’elle retirerait une autorisation d’ouverture de commerce.'
      ],
      answer: 1,
      exp: 'Les dommages-intérêts sont versés à la victime pour réparer son préjudice : c’est une sanction civile.',
      refutations: {
        '0': 'Une amende pénale punit une infraction et revient à l’État, pas à la victime.',
        '2': 'Une sanction disciplinaire intervient dans un cadre professionnel ou institutionnel interne.',
        '3': 'Une sanction administrative est prise par une autorité administrative (ex. retrait d’autorisation).'
      },
      notions: ['concept.sanctions']
    },
    {
      id: 'dr-c1-q7',
      stem: 'Le préfet suspend pendant deux semaines l’autorisation d’exploitation d’une salle de jeux bruyante. Quelle famille de sanction applique-t-il ?',
      opts: [
        'Administrative, car une autorité administrative suspend une autorisation d’activité.',
        'Civile, puisque les riverains recevraient directement une indemnité financière.',
        'Pénale, parce que toute fermeture provisoire équivaudrait à de l’emprisonnement.',
        'Disciplinaire, puisque le gérant privé serait un agent interne de l’administration.'
      ],
      answer: 0,
      exp: 'La suspension d’activité ou le retrait d’autorisation prononcé par l’administration est une sanction administrative.',
      refutations: {
        '1': 'Aucun dommage-intérêt n’est versé aux riverains : il s’agit d’une décision administrative portant sur une autorisation d’exploitation.',
        '2': 'L’autorité administrative n’est pas un juge pénal et ne prononce ni prison ni amende pénale ici.',
        '3': 'Le gérant privé n’est pas soumis au pouvoir disciplinaire interne de l’administration.'
      },
      notions: ['concept.sanctions']
    },
    {
      id: 'dr-c1-q8',
      stem: 'Un lycée technique adresse un blâme écrit à un élève pour manquement grave au règlement intérieur. De quelle famille de sanction s’agit-il ?',
      opts: [
        'Civile, destinée à indemniser financièrement les autres élèves de la classe.',
        'Pénale, infligée au nom de la répression des crimes et délits nationaux.',
        'Administrative, portant sur le retrait d’un permis commercial municipal.',
        'Disciplinaire, prononcée dans un cadre institutionnel interne.'
      ],
      answer: 3,
      exp: 'Avertissement, blâme ou exclusion dans un cadre professionnel ou scolaire relèvent des sanctions disciplinaires.',
      refutations: {
        '0': 'Un blâme écrit ne répare pas financièrement un préjudice entre particuliers.',
        '1': 'Un lycée ne prononce pas de peine pénale (amende pénale ou emprisonnement).',
        '2': 'Il s’agit du règlement interne d’un établissement envers un de ses membres, donc d’une sanction disciplinaire.'
      },
      notions: ['concept.sanctions']
    },
    {
      id: 'dr-c1-q9',
      stem: 'Selon le support du cours, laquelle de ces matières relève du droit public ?',
      opts: [
        'La matière commerciale, qui encadre les ventes et contrats entre commerçants.',
        'Tout le droit civil, qui encadre les contrats et la famille entre particuliers.',
        'Le droit fiscal, qui régit les impôts dus à l’État et aux collectivités publiques.',
        'Celui du travail, qui régit le contrat entre un salarié et une entreprise privée.'
      ],
      answer: 2,
      exp: 'Le droit fiscal régit les rapports entre l’État (collecte de l’impôt) et les contribuables : il appartient au droit public.',
      refutations: {
        '0': 'Le droit commercial règle les rapports entre commerçants privés : il appartient au droit privé.',
        '1': 'Le droit civil est la branche centrale du droit privé.',
        '3': 'Le droit du travail régit les relations entre employeurs privés et salariés : il relève du droit privé.'
      },
      notions: ['concept.branches-du-droit']
    },
    {
      id: 'dr-c1-q10',
      stem: 'Pourquoi le droit du travail et le droit commercial appartiennent-ils au droit privé bien que leurs lois soient votées par le Parlement ?',
      opts: [
        'Leur objet porte sur les rapports entre particuliers, non sur l’organisation de l’État.',
        'Ces règles seraient facultatives et dépourvues de toute sanction officielle.',
        'Aucun Parlement ne pourrait voter de loi concernant des entreprises privées.',
        'Ils relèveraient uniquement des règles morales appliquées sur les marchés.'
      ],
      answer: 0,
      exp: 'La distinction public / privé repose sur la nature des rapports régis (État et puissance publique vs particuliers entre eux), pas sur l’auteur de la loi.',
      refutations: {
        '1': 'Les règles du droit du travail et du droit commercial sont bien obligatoires et coercitives.',
        '2': 'Le Parlement vote bien les lois du droit privé (code civil, code du travail, règles commerciales).',
        '3': 'Ce sont de véritables branches du droit objectif, assorties de sanctions juridiques.'
      },
      notions: ['concept.branches-du-droit']
    }
  ],

  flashcards: [
    { q: 'Quelle différence entre droit objectif et droits subjectifs ?', a: 'Droit objectif : ensemble des règles générales régissant la société. Droits subjectifs : prérogatives reconnues à une personne par ce droit (propriété, vote, image).' },
    { q: 'Quels sont les deux caractères cumulatifs de la règle de droit ?', a: 'Générale et abstraite (vise des situations, jamais une personne nommée) ; obligatoire et coercitive (sanction appliquée par l’autorité publique).' },
    { q: 'Comment distinguer règle de droit, règle morale et mesure individuelle ?', a: 'Mesure individuelle : pas générale (personne nommée). Règle morale : générale mais sans sanction étatique. Règle de droit : générale ET sanctionnée par l’État.' },
    { q: 'Quelles sont les quatre familles de sanctions ?', a: 'Pénales (amende, prison), civiles (dommages-intérêts à la victime), administratives (retrait d’autorisation, suspension), disciplinaires (avertissement, blâme, licenciement).' },
    { q: 'Comment distinguer droit public et droit privé ?', a: 'Droit public : État, collectivités publiques et leurs rapports avec les particuliers (constitutionnel, administratif, fiscal, finances publiques, international public). Droit privé : rapports entre particuliers (civil, commercial, travail, international privé).' }
  ],

  exercises
};
