'use strict';

/**
 * Chapitre 6 du cours « Droit B1 » — Contrats et obligations (gabarit V2).
 * Juridiction : Droit togolais / droit civil classique (4 conditions C-C-O-C : capacité, consentement, objet, cause),
 * fidèle au support « Introduction au Droit » (B1 IT, cdp MILILA 2026) — zéro contamination post-2016 française.
 * Révisé après relecture A.6 : exemples résolus et QCM factuellement distincts des études de cas e1..e3,
 * 4 amorces distinctes par QCM, ordre des réponses non cyclique, vrai mnémonique bloc 4.
 */

const exercises = require('./chapitre6-exercices');

module.exports = {
  n: 6,
  template: 2,
  free: false,
  title: 'Contrats et obligations (complément hors programme)',
  short: 'Contrats (complément)',
  toc: 'Complément hors support PDF MILILA 2026 (non évalué à l’examen) : conditions de validité (C-C-O-C), vices du consentement, force majeure, responsabilités.',
  time: '≈ 2 h de travail',
  complement: {
    label: 'Complément hors programme — hors support PDF MILILA 2026',
    detail: 'Le support officiel « Introduction au Droit » (M. MILILA, 2026) s’arrête au chapitre 4 (p. 49). Ce chapitre 6 est proposé comme ouverture : hors QCM d’évaluation, hors simulateur d’examen et sans case de maîtrise.'
  },

  before: {
    prereqs: [
      {
        ref: 'Chapitre 4',
        notion: 'concept.personnalite-juridique',
        text: 'Maîtriser la personnalité juridique : sans personnalité juridique, pas de capacité ; sans capacité, pas de contrat valable.'
      },
      {
        ref: 'Chapitre 1',
        notion: 'concept.sanctions',
        text: 'Connaître le rôle des dommages-intérêts (sanction civile qui répare un préjudice).'
      }
    ],
    why:
      'Complément hors programme (hors support PDF « Introduction au Droit » cdp MILILA 2026, qui s’arrête au chapitre 4 p. 49 ; non évalué à l’examen officiel) : ' +
      'ce chapitre d’ouverture présente les notions classiques de validité du contrat, de vices du consentement, de force majeure et de responsabilité civile.'
  },

  objectives: [
    { text: 'Vérifier les quatre conditions de validité d’un contrat (capacité, consentement, objet, cause) et distinguer nullité absolue et nullité relative.', covers: ['dr-c6-e4', 'dr-c6-e1', 'dr-c6-q1', 'dr-c6-q2', 'dr-c6-q3'] },
    { text: 'Identifier les trois vices du consentement (erreur, dol, violence), leur sanction (nullité relative) et le régime particulier de la lésion.', covers: ['dr-c6-e4', 'dr-c6-e2', 'dr-c6-q4', 'dr-c6-q5', 'dr-c6-q6'] },
    { text: 'Appliquer les recours en cas d’inexécution (exécution forcée, dommages-intérêts) et les trois critères cumulatifs de la force majeure.', covers: ['dr-c6-e5', 'dr-c6-e3', 'dr-c6-q7', 'dr-c6-q8'] },
    { text: 'Distinguer responsabilité contractuelle et responsabilité délictuelle dans un litige concret.', covers: ['dr-c6-e6', 'dr-c6-e3', 'dr-c6-q9', 'dr-c6-q10'] }
  ],

  blocks: [
    {
      title: 'Les quatre conditions de validité du contrat et la chaîne de capacité',
      notions: ['concept.validite-contrat'],
      explanation:
        '<p>Pour être valablement formé, un contrat doit réunir <strong>quatre conditions de validité</strong> cumulatives :</p>' +
        '<ol>' +
        '<li>La <strong>capacité</strong> des parties : disposer de la personnalité juridique et de la capacité d’exercice (un mineur non émancipé ne peut pas contracter seul un engagement important sans représentant légal).</li>' +
        '<li>Le <strong>consentement</strong> libre et éclairé des parties.</li>' +
        '<li>Un <strong>objet</strong> certain et licite.</li>' +
        '<li>Une <strong>cause</strong> licite.</li>' +
        '</ol>' +
        '<p>Lien direct avec le chapitre 4 : sans personnalité juridique, pas de capacité ; sans capacité, pas de contrat valable — c’est la chaîne <strong>personnalité → capacité → contrat</strong>. ' +
        'Si une condition manque, le contrat est exposé à la <strong>nullité</strong> : <strong>nullité absolue</strong> lorsque l’objet ou la cause est illicite (atteinte à l’ordre public ; tout intéressé peut agir), ou <strong>nullité relative</strong> lorsqu’il s’agit de protéger une partie déterminée (seule la victime peut agir).</p>',
      analogy:
        'Imaginez une liste de contrôle à quatre cases avant le décollage d’un avion : si une seule des quatre cases (capacité, consentement, objet, cause) reste vide ou illicite, le contrat ne peut pas tenir juridiquement.',
      worked: {
        title: 'Tester les quatre conditions sur deux engagements à Sokodé',
        steps: [
          {
            label: 'Étape 1 — Vente d’un lot de tissus entre deux commerçants majeurs',
            before: 'Les deux commerçants sont majeurs, d’accord sans contrainte, sur un lot de 50 pagnes identifiés contre un prix convenu.',
            after: 'Les quatre cases C-C-O-C sont cochées → contrat valablement formé.'
          },
          {
            label: 'Étape 2 — Emprunt bancaire signé seul par un collégien mineur',
            before: 'Le tuteur légal n’a pas consenti et refuse de valider l’opération.',
            after: 'Il manque la capacité d’exercice → contrat exposé à la nullité.'
          }
        ]
      },
      pitfall: {
        symptom: 'Inverser nullité absolue et nullité relative, ou oublier la cause parmi les quatre conditions du cours.',
        correction: 'Retenez : objet ou cause illicites → <strong>nullité absolue</strong> (ordre public, tout intéressé) ; protection personnelle d’une partie (ex. vice du consentement) → <strong>nullité relative</strong> (seule la victime agit).',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — validité du contrat.'
      },
      mnemonic: '<strong>C-C-O-C</strong> : <strong>C</strong>apacité, <strong>C</strong>onsentement, <strong>O</strong>bjet (certain et licite), <strong>C</strong>ause (licite).',
      practice: ['dr-c6-e1']
    },
    {
      title: 'Les trois vices du consentement et la lésion',
      notions: ['concept.vices-consentement'],
      explanation:
        '<p>Le consentement n’est pas libre et éclairé lorsqu’il est atteint par l’un des <strong>trois vices du consentement</strong> :</p>' +
        '<ul>' +
        '<li>L’<strong>erreur</strong> : une croyance fausse portant sur un élément déterminant, sans manœuvre frauduleuse de l’autre partie.</li>' +
        '<li>Le <strong>dol</strong> : des <strong>manœuvres frauduleuses destinées à tromper</strong> l’autre partie pour l’amener à contracter.</li>' +
        '<li>La <strong>violence</strong> : une <strong>contrainte physique ou morale</strong> exercée pour arracher la signature.</li>' +
        '</ul>' +
        '<p>Ces trois vices emportent tous la <strong>nullité relative</strong> : seule la <strong>victime</strong> peut agir pour faire anéantir le contrat qui la lèse, car la règle la protège personnellement (pas au nom de l’ordre public). ' +
        'Enfin, la <strong>lésion</strong> (déséquilibre excessif entre les prestations) n’annule pas automatiquement le contrat : elle <strong>n’est sanctionnée que dans les cas prévus par la loi</strong>.</p>',
      analogy:
        'Pour distinguer erreur et dol : dans l’<strong>erreur</strong>, on se trompe seul de route sans piège ; dans le <strong>dol</strong>, l’autre partie a volontairement déplacé le panneau pour vous induire en erreur ; dans la <strong>violence</strong>, elle vous force la main par la menace.',
      worked: {
        title: 'Qualifier trois signatures viciées à Atakpamé',
        steps: [
          {
            label: 'Étape 1 — Vendeur d’un groupe électrogène qui falsifie volontairement la facture d’origine',
            before: 'Falsification délibérée pour tromper l’acheteur sur l’âge de la machine.',
            after: 'Manœuvre frauduleuse → dol → nullité relative (action de la victime).'
          },
          {
            label: 'Étape 2 — Achat d’une statue crue en bronze alors que les deux parties ignoraient qu’elle était en laiton',
            before: 'Croyance fausse de bonne foi, sans fraude du vendeur.',
            after: 'Croyance fausse → erreur → nullité relative (action de la victime).'
          },
          {
            label: 'Étape 3 — Cession d’un matériel signée sous menace de représailles physiques',
            before: 'Contrainte exercée pour arracher l’accord.',
            after: 'Contrainte → violence → nullité relative (action de la victime).'
          }
        ]
      },
      pitfall: {
        symptom: 'Qualifier un mensonge volontaire de simple « erreur », ou croire que la lésion annule automatiquement tout contrat jugé trop cher.',
        correction: 'Un mensonge ou une dissimulation intentionnelle est un <strong>dol</strong>, pas une simple erreur ; et la <strong>lésion</strong> n’est sanctionnée que si un texte de loi le prévoit expressément.',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — vices du consentement et lésion.'
      },
      mnemonic: '<strong>E-D-V → Nullité relative</strong> (<strong>E</strong>rreur = fausse croyance, <strong>D</strong>ol = tromperie volontaire, <strong>V</strong>iolence = contrainte) ; <strong>Lésion = seulement si la loi le dit</strong>.',
      practice: ['dr-c6-e4', 'dr-c6-e2']
    },
    {
      title: 'Inexécution du contrat et dispense par la force majeure',
      notions: ['concept.inexecution-force-majeure'],
      explanation:
        '<p>Une fois valablement formé, le contrat lie les parties. Si le débiteur n’exécute pas son obligation (<strong>inexécution</strong>), le créancier dispose de deux recours principaux :</p>' +
        '<ul>' +
        '<li>Demander l’<strong>exécution forcée</strong> : contraindre le débiteur à accomplir ce qui était promis.</li>' +
        '<li>Demander des <strong>dommages-intérêts</strong> (seuls ou en complément) pour réparer le préjudice subi.</li>' +
        '</ul>' +
        '<p>Toutefois, la <strong>force majeure</strong> libère et <strong>dispense</strong> le débiteur lorsqu’elle rend l’exécution impossible. Elle exige <strong>trois critères cumulatifs</strong> : l’événement doit être <strong>imprévisible</strong>, <strong>irrésistible</strong> et <strong>extérieur</strong> au débiteur (par exemple un séisme ou une tempête exceptionnelle non annoncée). Une simple difficulté financière ou un retard d’organisation interne ne constitue pas une force majeure.</p>',
      analogy:
        'Un musicien qui oublie de venir jouer à un concert pour lequel il a été engagé doit réparer son manquement ; si un séisme imprévu détruit la salle de spectacle le matin même, l’obstacle est hors de sa volonté et rend la prestation impossible (force majeure).',
      worked: {
        title: 'Vérifier les trois critères de la force majeure à Kpalimé',
        steps: [
          {
            label: 'Étape 1 — Un glissement de terrain imprévu emporte le seul pont menant à une usine',
            before: 'Imprévisible ? Oui. Irrésistible ? Oui (aucune autre voie possible). Extérieur ? Oui (événement naturel hors du débiteur).',
            after: 'Les trois critères cumulatifs sont réunis → force majeure → le débiteur est dispensé.'
          },
          {
            label: 'Étape 2 — Hausse du prix des matières premières rendant un chantier moins rentable',
            before: 'Les travaux restent matériellement possibles : le critère d’irrésistibilité manque.',
            after: 'Simple difficulté économique → pas de force majeure → le débiteur reste tenu.'
          }
        ]
      },
      pitfall: {
        symptom: 'Retenir la force majeure alors qu’un seul ou deux critères sont présents (par exemple une difficulté financière ou une panne interne prévisible).',
        correction: 'Vérifiez systématiquement les <strong>trois critères cumulatifs</strong> : imprévisible + irrésistible + extérieur. Si un seul manque, pas de dispense.',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — inexécution et force majeure.'
      },
      mnemonic: 'Force majeure = <strong>I-I-E</strong> : <strong>I</strong>mprévisible + <strong>I</strong>rrésistible + <strong>E</strong>xtérieur → <strong>Dispense</strong>.',
      practice: ['dr-c6-e5']
    },
    {
      title: 'Responsabilité contractuelle et responsabilité délictuelle',
      notions: ['concept.responsabilites'],
      explanation:
        '<p>Pour réparer un dommage, le droit distingue deux grands régimes de responsabilité civile selon l’existence ou non d’un contrat entre l’auteur du dommage et la victime :</p>' +
        '<ul>' +
        '<li>La <strong>responsabilité contractuelle</strong> naît de l’inexécution (ou mauvaise exécution) d’une obligation issue d’un <strong>contrat liant les parties</strong>.</li>' +
        '<li>La <strong>responsabilité délictuelle</strong> répare le dommage causé à autrui <strong>sans aucun contrat</strong> entre les parties (par exemple un accident entre inconnus ou un trouble de voisinage) : la faute ou le fait générateur suffit pour ouvrir droit à des dommages-intérêts.</li>' +
        '</ul>',
      analogy:
        'Si un tailleur abîme le tissu que vous lui avez confié pour coudre une tenue, vous aviez un accord avec lui (<strong>contractuelle</strong>). Si un passant inconnu heurte votre étalage dans la rue et casse votre vitrine, aucun accord ne vous liait (<strong>délictuelle</strong>).',
      worked: {
        title: 'Choisir entre responsabilité contractuelle et délictuelle à Dapaong',
        steps: [
          {
            label: 'Étape 1 — Un imprimeur ne livre pas les affiches commandées par devis signé',
            before: 'Question : existe-t-il un contrat entre l’imprimeur et le client ? Oui.',
            after: 'Manquement à une obligation née du contrat → responsabilité contractuelle.'
          },
          {
            label: 'Étape 2 — Un ballon frappé depuis une cour brise la vitre d’un voisin inconnu',
            before: 'Question : existe-t-il un contrat entre l’auteur et le voisin ? Non.',
            after: 'Dommage causé sans contrat → responsabilité délictuelle (dommages-intérêts).'
          }
        ]
      },
      pitfall: {
        symptom: 'Chercher un contrat là où il n’y en a pas (dommage entre inconnus) ou qualifier de délictuelle la non-livraison d’un fournisseur lié par contrat.',
        correction: 'Posez une seule question d’entrée : le dommage résulte-t-il d’un contrat entre les deux parties ? Oui → contractuelle ; non → délictuelle.',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — responsabilité contractuelle et délictuelle.'
      },
      mnemonic: '<strong>C-C / 0-D</strong> : <strong>C</strong>ontrat → <strong>C</strong>ontractuelle ; <strong>0</strong> contrat → <strong>D</strong>élictuelle.',
      practice: ['dr-c6-e6', 'dr-c6-e3']
    }
  ],

  memo: [
    { notion: 'Validité du contrat (C-C-O-C)', line: 'Quatre conditions : capacité, consentement, objet (certain et licite), cause (licite).', example: 'Chaîne : personnalité → capacité → contrat' },
    { notion: 'Nullité absolue', line: 'Sanctionne l’atteinte à l’ordre public (objet ou cause illicites) ; tout intéressé peut agir.', example: 'Contrat fondé sur une fraude fiscale' },
    { notion: 'Nullité relative', line: 'Protège une partie déterminée ; seule la victime peut agir.', example: 'Sanction des vices du consentement' },
    { notion: 'Vices du consentement', line: 'Erreur (croyance fausse), dol (manœuvres frauduleuses), violence (contrainte physique ou morale).', example: 'Tous trois sanctionnés par la nullité relative' },
    { notion: 'Lésion', line: 'Déséquilibre excessif des prestations : sanctionnée seulement dans les cas prévus par la loi.', example: 'N’annule pas automatiquement le contrat' },
    { notion: 'Recours en inexécution', line: 'Exécution forcée (faire exécuter ce qui est promis) et/ou dommages-intérêts (réparer).', example: 'Indemnisation d’un préjudice matériel' },
    { notion: 'Force majeure (I-I-E)', line: 'Événement imprévisible + irrésistible + extérieur qui rend l’exécution impossible → dispense.', example: 'Séisme, glissement de terrain (pas simple difficulté)' },
    { notion: 'Responsabilités (C-C / 0-D)', line: 'Contractuelle (obligation née d’un contrat entre les parties) vs délictuelle (dommage sans contrat).', example: 'Livraison manquée vs dommage entre voisins inconnus' }
  ],

  qcm: [
    {
      id: 'dr-c6-q1',
      stem: 'Quelles sont les quatre conditions de validité du contrat enseignées dans le cours ?',
      opts: [
        'Date, lieu, signature manuscrite et présence de deux témoins.',
        'Offre commerciale, publicité locale, livraison et paiement comptant.',
        'Capacité, consentement, objet certain et licite, et cause licite.',
        'Adoption parlementaire, promulgation, publication et jour franc.'
      ],
      answer: 2,
      exp: 'C-C-O-C : capacité des parties, consentement libre et éclairé, objet certain et licite, cause licite.',
      refutations: {
        '0': 'Date, lieu et témoins relèvent de la preuve écrite, pas des quatre conditions de validité de fond.',
        '1': 'Publicité et paiement comptant ne sont pas les conditions générales de validité d’un contrat.',
        '3': 'Adoption, promulgation, publication et jour franc décrivent la naissance d’une loi (chapitre 2).'
      },
      notions: ['concept.validite-contrat']
    },
    {
      id: 'dr-c6-q2',
      stem: 'Quelle est la conséquence juridique d’un emprunt important signé seul par un collégien de 15 ans, sans ratification de son tuteur ?',
      opts: [
        'Il manque la capacité : l’engagement est exposé à la nullité.',
        'Tout emprunt inférieur à un million de FCFA resterait automatiquement valable.',
        'Ce collégien perdrait aussitôt sa personnalité juridique jusqu’à 18 ans.',
        'Pareil litige relèverait désormais du droit public administratif.'
      ],
      answer: 0,
      exp: 'Chaîne personnalité → capacité → contrat : sans capacité d’exercice, la première condition C-C-O-C manque.',
      refutations: {
        '1': 'Aucun seuil arbitraire d’un million ne dispense de la condition de capacité.',
        '2': 'La personnalité juridique dure de la naissance au décès ; seule la capacité d’exercice fait défaut.',
        '3': 'Un emprunt entre particuliers relève du droit privé, même irrégulier.'
      },
      notions: ['concept.validite-contrat']
    },
    {
      id: 'dr-c6-q3',
      stem: 'Un contrat de vente est signé avec une cause illicite (fraude fiscale). Quelle sanction encourt-il ?',
      opts: [
        'Un simple avertissement disciplinaire adressé aux signataires.',
        'Seule la nullité relative, réservée à la partie la plus jeune.',
        'Aucune sanction tant que les deux signataires sont majeurs et consentants.',
        'La nullité absolue pour atteinte à l’ordre public (tout intéressé agit).'
      ],
      answer: 3,
      exp: 'Un objet ou une cause illicite viole l’ordre public et entraîne la nullité absolue (invoquable par tout intéressé).',
      refutations: {
        '0': 'Un avertissement disciplinaire concerne un cadre interne (entreprise ou université), pas un contrat illicite.',
        '1': 'La nullité relative sanctionne la protection d’une partie (ex. vice du consentement), non une cause illicite.',
        '2': 'Capacité et consentement ne suffisent pas si la cause est illicite : les quatre conditions sont cumulatives.'
      },
      notions: ['concept.validite-contrat']
    },
    {
      id: 'dr-c6-q4',
      stem: 'Un vendeur falsifie volontairement la facture d’un groupe électrogène pour faire croire qu’il est neuf. Quel vice du consentement est caractérisé ?',
      opts: [
        'De la simple erreur partagée par les deux parties sans aucune fraude.',
        'Le dol, constitué par des manœuvres frauduleuses destinées à tromper.',
        'Une lésion automatique liée à un prix jugé élevé par l’acheteur.',
        'Toute violence physique exercée directement sur le signataire.'
      ],
      answer: 1,
      exp: 'Falsifier sciemment un document pour induire l’acheteur en erreur constitue des manœuvres frauduleuses : c’est un dol.',
      refutations: {
        '0': 'La falsification délibérée du vendeur exclut la simple erreur spontanée.',
        '2': 'La lésion vise le déséquilibre des prestations, non une fraude sur l’état du bien.',
        '3': 'Aucune contrainte physique ni menace n’a été exercée pour forcer la signature.'
      },
      notions: ['concept.vices-consentement']
    },
    {
      id: 'dr-c6-q5',
      stem: 'Quelle sanction s’applique aux trois vices du consentement (erreur, dol, violence) et qui peut agir ?',
      opts: [
        'L’abrogation tacite prononcée par le Journal officiel dès la plainte.',
        'Une sanction administrative retirant la personnalité juridique du vendeur.',
        'La nullité relative : seule la victime du vice peut agir.',
        'Toute nullité absolue, que même l’auteur du dol pourrait invoquer.'
      ],
      answer: 2,
      exp: 'Les vices du consentement protègent la victime : ils emportent la nullité relative, réservée à l’action de la victime.',
      refutations: {
        '0': 'L’abrogation vise un texte de loi (chapitre 5), jamais un contrat privé.',
        '1': 'La sanction civile d’un vice du consentement est l’annulation du contrat, non la perte de la personnalité.',
        '3': 'La nullité absolue protège l’ordre public (objet ou cause illicites) ; l’auteur d’un dol ne peut s’en prévaloir.'
      },
      notions: ['concept.vices-consentement']
    },
    {
      id: 'dr-c6-q6',
      stem: 'Comment le droit traite-t-il la lésion (déséquilibre excessif entre les prestations d’un contrat) ?',
      opts: [
        'Uniquement dans les cas expressément prévus par la loi.',
        'Automatiquement, en annulant tout contrat jugé trop cher par l’acheteur.',
        'Toujours comme une infraction pénale punie d’emprisonnement.',
        'Comme un substitut de la condition de capacité pour les mineurs.'
      ],
      answer: 0,
      exp: 'Le cours précise que la lésion ne sanctionne pas automatiquement un contrat : uniquement dans les cas prévus par la loi.',
      refutations: {
        '1': 'Un déséquilibre de prix ne suffit pas par lui-même à annuler un contrat sans texte légal.',
        '2': 'La lésion est une notion de droit civil des contrats, pas une peine pénale automatique.',
        '3': 'La capacité et la lésion sont deux mécanismes juridiques distincts.'
      },
      notions: ['concept.vices-consentement']
    },
    {
      id: 'dr-c6-q7',
      stem: 'Un imprimeur ne livre pas les affiches promises par contrat, sans excuse valable. Quels recours civils le créancier peut-il exercer ?',
      opts: [
        'Saisir lui-même les machines de l’imprimeur sans décision de justice.',
        'Exiger l’exécution forcée et/ou des dommages-intérêts pour le préjudice.',
        'Solliciter l’abrogation expresse du contrat au Parlement.',
        'Réclamer la révision de l’article 2 de la Constitution togolaise.'
      ],
      answer: 1,
      exp: 'En cas d’inexécution contractuelle, le créancier peut demander l’exécution forcée et/ou des dommages-intérêts.',
      refutations: {
        '0': 'Nul ne peut se faire justice soi-même (chapitre 3).',
        '2': 'L’abrogation concerne les lois, pas l’inexécution d’un contrat privé.',
        '3': 'Un litige contractuel privé ne donne lieu à aucune révision constitutionnelle.'
      },
      notions: ['concept.inexecution-force-majeure']
    },
    {
      id: 'dr-c6-q8',
      stem: 'Quels trois critères cumulatifs doivent être réunis pour que la force majeure dispense le débiteur de son obligation ?',
      opts: [
        'Annoncé à l’avance, interne à l’entreprise et purement financier.',
        'Général, abstrait et assorti d’une sanction pénale.',
        'Constant, ancien et tenu pour obligatoire par les commerçants.',
        'Imprévisible, irrésistible et extérieur au débiteur.'
      ],
      answer: 3,
      exp: 'I-I-E : un événement imprévisible, irrésistible et extérieur qui rend l’exécution impossible dispense le débiteur.',
      refutations: {
        '0': 'Un événement annoncé, interne ou purement financier ne remplit aucun des trois critères de la force majeure.',
        '1': 'Général, abstrait et coercitif sont les caractères de la règle de droit (chapitre 1).',
        '2': 'Constance et sentiment d’obligation définissent la coutume (chapitre 2).'
      },
      notions: ['concept.inexecution-force-majeure']
    },
    {
      id: 'dr-c6-q9',
      stem: 'Un passant inconnu heurte par maladresse la vitrine d’un boutiquier à Sokodé et la brise. Quelle responsabilité civile est engagée ?',
      opts: [
        'Contractuelle, parce que les deux personnes fréquentent la même avenue.',
        'Aucune responsabilité civile tant qu’un contrat écrit n’est pas signé.',
        'Disciplinaire, prononcée par le maire de la commune de Sokodé.',
        'Délictuelle, parce qu’aucun contrat ne lie les deux personnes.'
      ],
      answer: 3,
      exp: 'En l’absence de contrat entre l’auteur du dommage et la victime, la réparation relève de la responsabilité délictuelle.',
      refutations: {
        '0': 'Emprunter la même rue ne crée aucun contrat entre un passant et un commerçant.',
        '1': 'La responsabilité délictuelle existe justement pour réparer un dommage causé sans contrat.',
        '2': 'Une sanction disciplinaire suppose un lien professionnel ou institutionnel interne.'
      },
      notions: ['concept.responsabilites']
    },
    {
      id: 'dr-c6-q10',
      stem: 'Comment distinguer immédiatement responsabilité contractuelle et responsabilité délictuelle ?',
      opts: [
        'Contractuelle : lien contractuel ; délictuelle : dommage sans contrat.',
        'Seules les personnes morales publiques relèveraient du régime contractuel.',
        'Aucun dommage-intérêt ne pourrait être accordé en matière délictuelle.',
        'Uniquement la force majeure déclencherait la responsabilité contractuelle.'
      ],
      answer: 0,
      exp: 'Contrat entre les parties → responsabilité contractuelle ; dommage causé à autrui sans contrat → responsabilité délictuelle.',
      refutations: {
        '1': 'Tout contractant (personne physique ou morale) peut engager sa responsabilité contractuelle.',
        '2': 'La responsabilité délictuelle répare précisément la victime par des dommages-intérêts.',
        '3': 'La force majeure dispense au contraire le débiteur de sa responsabilité.'
      },
      notions: ['concept.responsabilites']
    }
  ],

  flashcards: [
    { q: 'Quelles sont les quatre conditions de validité du contrat (C-C-O-C) ?', a: 'Capacité, consentement libre et éclairé, objet certain et licite, cause licite.' },
    { q: 'Quelle différence entre nullité absolue et nullité relative ?', a: 'Nullité absolue : objet ou cause illicites (ordre public, tout intéressé agit). Nullité relative : protège la victime (ex. vices du consentement, seule la victime agit).' },
    { q: 'Quels sont les trois vices du consentement et leur sanction ?', a: 'Erreur (croyance fausse), dol (manœuvres frauduleuses), violence (contrainte) → nullité relative. La lésion n’est sanctionnée que selon la loi.' },
    { q: 'Quels sont les trois critères cumulatifs de la force majeure (I-I-E) ?', a: 'Imprévisible, irrésistible et extérieur : elle dispense le débiteur lorsque l’exécution devient impossible.' },
    { q: 'Quelle différence entre responsabilité contractuelle et délictuelle (C-C / 0-D) ?', a: 'Contractuelle : inexécution d’une obligation née d’un contrat entre les parties. Délictuelle : dommage causé à autrui sans contrat.' }
  ],

  exercises
};
