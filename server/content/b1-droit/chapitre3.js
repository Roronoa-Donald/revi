'use strict';

/**
 * Chapitre 3 du cours « Droit B1 » — L'organisation judiciaire togolaise (gabarit V2).
 * Juridiction : Droit togolais — support « Introduction au Droit » (B1 IT, cdp MILILA 2026),
 * loi N° 2019-015 du 30 octobre 2019 portant Code de l'organisation judiciaire, Constitution togolaise (art. 2).
 * Révisé après relecture indépendante A.6 : exemples résolus distincts des études de cas,
 * retrait de toute notion Ch.6, nuances droit commun / juridictions spécialisées, amorces QCM distinctes.
 */

const exercises = require('./chapitre3-exercices');

module.exports = {
  n: 3,
  template: 2,
  free: false,
  title: 'L’organisation judiciaire togolaise',
  short: 'Organisation judiciaire',
  toc: 'Service public de la justice ; séparation des pouvoirs, égalité, double degré ; TPI, Cour d’Appel, Cour Suprême.',
  time: '≈ 2 h de travail',

  before: {
    prereqs: [
      {
        ref: 'Chapitre 1',
        notion: 'concept.sanctions',
        text: 'Distinguer sanctions pénales et civiles pour comprendre les affaires jugées par les tribunaux.'
      },
      {
        ref: 'Chapitre 2',
        notion: 'concept.hierarchie-normes',
        text: 'Connaître la place de la Constitution et de la loi dans la hiérarchie des normes.'
      }
    ],
    why:
      'Quand un locataire ne paie plus son loyer ou qu’un transporteur perd une marchandise, un particulier n’a pas le droit de saisir les biens lui-même. ' +
      'Ce chapitre présente les principes directeurs de la justice togolaise (loi N° 2019-015 du 30 octobre 2019) et apprend à orienter chaque dossier vers la juridiction compétente.'
  },

  objectives: [
    { text: 'Expliquer pourquoi la justice est un service public de l’État et appliquer la maxime « nul ne peut se faire justice ».', covers: ['dr-c3-e4', 'dr-c3-e3', 'dr-c3-q1', 'dr-c3-q2'] },
    { text: 'Définir les garanties d’indépendance et d’égalité (séparation des pouvoirs, inamovibilité, CSM, article 2 de la Constitution).', covers: ['dr-c3-e4', 'dr-c3-e3', 'dr-c3-q3', 'dr-c3-q4', 'dr-c3-q5'] },
    { text: 'Expliquer le fonctionnement et les limites du double degré de juridiction.', covers: ['dr-c3-e5', 'dr-c3-e2', 'dr-c3-q6', 'dr-c3-q7'] },
    { text: 'Router un dossier entre TPI, Cour d’Appel, Cour Suprême et juridictions spécialisées.', covers: ['dr-c3-e6', 'dr-c3-e1', 'dr-c3-e2', 'dr-c3-q8', 'dr-c3-q9', 'dr-c3-q10'] }
  ],

  blocks: [
    {
      title: 'Le service public de la justice et l’interdiction de la justice privée',
      notions: ['concept.service-public-justice'],
      explanation:
        '<p>Au Togo, l’organisation judiciaire est fixée par la <strong>loi N° 2019-015 du 30 octobre 2019</strong> portant Code de l’organisation judiciaire. ' +
        'Son point de départ est une règle fondamentale : <strong>« nul ne peut se faire justice »</strong>.</p>' +
        '<p>La fonction de juger appartient exclusivement à l’<strong>État</strong>, qui l’exerce par un <strong>service public : la justice</strong>. ' +
        'Un créancier impayé ne peut ni forcer la porte de son débiteur ni emporter ses meubles ; un groupement d’habitants ne peut pas non plus imposer de jugements contraignants. ' +
        'La seule riposte immédiate admise sans passer devant un juge est la <strong>légitime défense</strong>, strictement encadrée par la loi.</p>',
      analogy:
        'Sur un terrain de sport officiel, même si un joueur subit une faute évidente, il n’a pas le droit de frapper son adversaire ou de siffler lui-même un penalty : seul l’arbitre désigné par la fédération a pouvoir de juger l’action.',
      worked: {
        title: 'Analyser un cas de reprise forcée de matériel à Sokodé',
        steps: [
          {
            label: 'Étape 1 — Identifier le geste du prêteur',
            before: 'Un commerçant de Sokodé n’a pas été remboursé d’un prêt de 90 000 FCFA ; il s’introduit dans l’atelier de son débiteur pour emporter une machine à coudre.',
            after: 'Le prêteur exerce une contrainte privée sans décision de justice.'
          },
          {
            label: 'Étape 2 — Appliquer la maxime du cours',
            before: 'Est-on en situation de légitime défense face à une agression immédiate ? Non, il s’agit d’une dette d’argent.',
            after: 'Violation directe de « nul ne peut se faire justice » : la fonction de juger appartient à l’État, le prêteur devait saisir le tribunal.'
          }
        ]
      },
      pitfall: {
        symptom: 'Croire qu’une créance certaine et prouvée par écrit autorise le créancier à se servir lui-même chez son débiteur.',
        correction: 'Même si la dette est incontestable, le recouvrement forcé passe toujours par le juge et les voies légales : toute justice privée est interdite.',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — principe de la justice service public.'
      },
      mnemonic: '<strong>J-E-L</strong> : <strong>J</strong>uger appartient à l’<strong>É</strong>tat ; seule la <strong>L</strong>égitime défense (encadrée) dispense d’attendre un juge.',
      practice: []
    },
    {
      title: 'Séparation des pouvoirs, indépendance des juges et égalité devant la loi',
      notions: ['concept.separation-egalite'],
      explanation:
        '<p>Pour que la justice soit impartiale, l’organisation judiciaire repose sur deux premiers grands principes :</p>' +
        '<ul>' +
        '<li><strong>La séparation des pouvoirs</strong> : formulée par Montesquieu (« le pouvoir arrête le pouvoir »), elle distingue trois pouvoirs indépendants — législatif, exécutif et judiciaire — afin que chacun limite les autres. L’indépendance des juges est garantie par leur <strong>inamovibilité</strong> (un juge ne peut être déplacé ou suspendu arbitrairement) et protégée par le <strong>Conseil Supérieur de la Magistrature (CSM)</strong>.</li>' +
        '<li><strong>L’égalité de tous devant la loi</strong> : inscrite à l’<strong>article 2 de la Constitution togolaise</strong>, elle garantit que tous les justiciables sont jugés selon les mêmes règles, sans privilège ni discrimination.</li>' +
        '</ul>',
      analogy:
        'L’inamovibilité du juge fonctionne comme la protection d’un arbitre qui ne peut pas être renvoyé en cours de match par le dirigeant d’une équipe mécontente : elle protège le justiciable contre toute pression, ce n’est pas un privilège personnel.',
      worked: {
        title: 'Identifier la garantie en jeu face à une pression sur un juge',
        steps: [
          {
            label: 'Étape 1 — Repérer la menace',
            before: 'Une autorité menace de muter arbitrairement un juge s’il ne rend pas la décision souhaitée.',
            after: 'C’est une atteinte directe à l’indépendance du pouvoir judiciaire.'
          },
          {
            label: 'Étape 2 — Citer la protection et l’organe gardien',
            before: 'Quels mécanismes du cours protègent ce juge ?',
            after: 'Son inamovibilité interdit tout déplacement arbitraire, et le Conseil Supérieur de la Magistrature (CSM) veille à l’indépendance de la magistrature.'
          }
        ]
      },
      pitfall: {
        symptom: 'Croire que l’inamovibilité signifie que le juge est au-dessus des lois ou impossible à sanctionner quoi qu’il fasse.',
        correction: 'L’inamovibilité protège le juge contre un déplacement ou une suspension arbitraire par le pouvoir exécutif ; elle garantit son indépendance au service des justiciables.',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — garanties d’indépendance.'
      },
      mnemonic: '<strong>S-I-C-E</strong> : <strong>S</strong>éparation des pouvoirs (Montesquieu), <strong>I</strong>namovibilité des juges, <strong>C</strong>SM (gardien), <strong>É</strong>galité (art. 2 Constitution).',
      practice: ['dr-c3-e4', 'dr-c3-e3']
    },
    {
      title: 'Le double degré de juridiction',
      notions: ['concept.double-degre'],
      explanation:
        '<p>Le troisième grand principe de l’organisation judiciaire est le <strong>double degré de juridiction</strong>. ' +
        'Tout plaideur insatisfait d’une décision rendue en première instance peut porter son affaire devant une juridiction supérieure, qui <strong>réexamine le litige</strong> sur le fond (faits et droit).</p>' +
        '<p>Son rôle est clair : permettre le <strong>rattrapage des erreurs éventuelles des premiers juges</strong> et renforcer la qualité de la justice. ' +
        'En revanche, il n’existe que <strong>deux degrés</strong> pour juger les faits : on ne peut pas réclamer une « troisième instance » pour redébattre indéfiniment les faits.</p>',
      analogy:
        'Le double degré ressemble à une seconde correction complète d’une copie d’examen par un second correcteur indépendant : la note peut être confirmée ou modifiée, mais on n’enchaîne pas trois, quatre ou dix corrections sans fin.',
      worked: {
        title: 'Délimiter ce qu’autorise le double degré sur un litige de Kpalimé',
        steps: [
          {
            label: 'Étape 1 — Première décision défavorable',
            before: 'Une imprimerie de Kpalimé est condamnée en première instance à verser 500 000 FCFA à un client.',
            after: 'Elle fait appel : la juridiction du second degré réexamine tout le dossier et peut modifier le montant (par exemple à 320 000 FCFA).'
          },
          {
            label: 'Étape 2 — Après le second degré',
            before: 'L’imprimerie réclame un troisième procès complet sur les faits.',
            after: 'Impossible : le double degré s’arrête au second examen du fond ; au-delà, seul un contrôle du droit reste ouvert.'
          }
        ]
      },
      pitfall: {
        symptom: 'Penser que la juridiction d’appel ne vérifie que la forme du jugement ou qu’il existe un troisième degré pour rejuger les faits.',
        correction: 'Au second degré, on réexamine entièrement le litige (faits et droit) ; au-delà, il n’y a plus de réexamen des faits, seulement un contrôle du droit.',
        source: 'Support « Introduction au Droit » (cdp MILILA 2026) — double degré de juridiction.'
      },
      mnemonic: '<strong>2F + 1D</strong> : <strong>2</strong> examens des <strong>F</strong>aits (1er degré + appel), puis <strong>1</strong> contrôle du <strong>D</strong>roit seul.',
      practice: ['dr-c3-e5']
    },
    {
      title: 'Les juridictions togolaises : TPI, Cour d’Appel, Cour Suprême et juridictions spécialisées',
      notions: ['concept.juridictions-togolaises'],
      explanation:
        '<p>En droit commun (hors matières attribuées à une juridiction spécialisée), les juridictions togolaises s’organisent en trois niveaux successifs :</p>' +
        '<ul>' +
        '<li><strong>Tribunaux de Première Instance (TPI)</strong> : juridictions de droit commun du <strong>premier degré</strong>. En droit commun, tout litige civil ou pénal jamais jugé commence devant le TPI compétent (par exemple le TPI de Lomé ou le TPI de Kara).</li>' +
        '<li><strong>Cours d’Appel</strong> : juridictions du <strong>deuxième degré</strong>. Elles examinent les appels formés contre les décisions des TPI et réexaminent le litige.</li>' +
        '<li><strong>Cour Suprême</strong> : <strong>juge suprême</strong> (matières civile, pénale et administrative), saisie par la voie du <strong>pourvoi en cassation</strong> après l’appel. Elle ne rejuge pas les faits : elle <strong>vérifie uniquement l’application du droit</strong>.</li>' +
        '</ul>' +
        '<p>À côté des juridictions de droit commun existent des <strong>juridictions spécialisées</strong>, qui disposent de compétences sur des matières déterminées.</p>',
      analogy:
        'Imaginez une chaîne de contrôle en trois postes : le <strong>TPI</strong> traite le dossier neuf (premier examen complet), la <strong>Cour d’Appel</strong> refait un examen complet si une partie conteste, et la <strong>Cour Suprême</strong> joue le rôle d’auditeur final qui vérifie seulement que les règles ont été correctement appliquées.',
      worked: {
        title: 'Orienter trois dossiers à Kara',
        steps: [
          {
            label: 'Étape 1 — Demande de pension alimentaire jamais jugée',
            before: 'Première demande en justice à Kara pour fixer une pension alimentaire.',
            after: 'Premier degré de droit commun → Tribunal de Première Instance (TPI de Kara).'
          },
          {
            label: 'Étape 2 — Contestation d’un jugement du TPI de Kara',
            before: 'Une partie condamnée en première instance veut faire réexaminer le litige.',
            after: 'Deuxième degré (appel) → Cour d’Appel compétente.'
          },
          {
            label: 'Étape 3 — Contestation de l’application de la loi après l’appel',
            before: 'Une partie reproche à l’arrêt d’appel d’avoir mal appliqué une règle de droit.',
            after: 'Pourvoi en cassation (contrôle du droit) → Cour Suprême.'
          }
        ]
      },
      pitfall: {
        symptom: 'Saisir directement la Cour d’Appel pour un litige jamais jugé, ou croire que la Cour Suprême rejuge les faits.',
        correction: 'En droit commun, un dossier neuf commence au 1er degré (TPI) ; la Cour d’Appel réexamine les décisions des TPI ; la Cour Suprême contrôle uniquement le droit.',
        source: 'Loi N° 2019-015 du 30 octobre 2019 et support « Introduction au Droit » (cdp MILILA 2026).'
      },
      mnemonic: '<strong>TPI (1er) → Cour d’Appel (2e, faits + droit) → Cour Suprême (droit seul)</strong>.',
      practice: ['dr-c3-e6', 'dr-c3-e1', 'dr-c3-e2']
    }
  ],

  memo: [
    { notion: 'Texte de référence', line: 'Loi N° 2019-015 du 30 octobre 2019 portant Code de l’organisation judiciaire au Togo.', example: 'Encadre les juridictions togolaises' },
    { notion: 'Service public de la justice', line: '« Nul ne peut se faire justice » : juger appartient à l’État (seule exception encadrée : légitime défense).', example: 'Interdiction de saisir soi-même les biens d’un débiteur' },
    { notion: 'Séparation des pouvoirs', line: 'Montesquieu (« le pouvoir arrête le pouvoir ») : législatif, exécutif, judiciaire indépendants.', example: 'Inamovibilité des juges + CSM' },
    { notion: 'Égalité devant la loi', line: 'Tous les justiciables sont jugés selon les mêmes règles (article 2 de la Constitution togolaise).', example: 'Mêmes règles de jugement pour tous, sans discrimination' },
    { notion: 'Double degré de juridiction', line: 'Un second regard sur le litige pour rattraper les erreurs éventuelles des premiers juges.', example: 'TPI puis Cour d’Appel (pas de 3e degré sur les faits)' },
    { notion: 'TPI (1er degré)', line: 'Tribunal de Première Instance : juridiction de droit commun de 1er degré (civil et pénal).', example: 'TPI de Lomé, TPI de Kara' },
    { notion: 'Cour d’Appel (2e degré)', line: 'Réexamine les décisions des TPI sur les faits et le droit.', example: 'Peut confirmer ou modifier la condamnation' },
    { notion: 'Cour Suprême', line: 'Juge suprême (civil, pénal, administratif), saisi par pourvoi : vérifie le droit, pas les faits.', example: 'Contrôle la conformité au droit' }
  ],

  qcm: [
    {
      id: 'dr-c3-q1',
      stem: 'Quelle maxime interdit à un créancier de saisir lui-même les biens de son débiteur pour se payer ?',
      opts: [
        '« Si le droit permet, nous avons le droit de faire ».',
        '« Nul ne peut se faire justice ».',
        '« Le pouvoir arrête le pouvoir ».',
        '« Nul n’est censé ignorer la loi ».'
      ],
      answer: 1,
      exp: 'La fonction de juger appartient à l’État : nul ne peut se faire justice soi-même.',
      refutations: {
        '0': 'Cette formule de Jean Carbonnier relie droit objectif et droits subjectifs (chapitre 1), pas la justice privée.',
        '2': 'Cette formule de Montesquieu résume la séparation des pouvoirs.',
        '3': 'Cette maxime porte sur l’opposabilité de la loi après le jour franc.'
      },
      notions: ['concept.service-public-justice']
    },
    {
      id: 'dr-c3-q2',
      stem: 'Dans quelle unique hypothèse strictement encadrée un particulier peut-il riposter sans attendre une décision de justice ?',
      opts: [
        'Lorsque le comité de quartier vote une résolution à la majorité simple.',
        'Dès qu’un locataire accumule plus de trois mois de loyers impayés.',
        'En situation de légitime défense strictement encadrée par la loi.',
        'Chaque fois que la dette est prouvée par une facture signée.'
      ],
      answer: 2,
      exp: 'Toute justice privée est interdite ; seule la légitime défense, strictement encadrée, est admise sans juge.',
      refutations: {
        '0': 'Un comité de quartier ne possède aucun pouvoir juridictionnel contraignant.',
        '1': 'Un loyer impayé impose de saisir le tribunal, jamais de se payer soi-même.',
        '3': 'Même munie d’une facture, le recouvrement forcé relève exclusivement de la justice de l’État.'
      },
      notions: ['concept.service-public-justice']
    },
    {
      id: 'dr-c3-q3',
      stem: 'À quoi sert l’inamovibilité des juges dans l’organisation judiciaire ?',
      opts: [
        'Empêcher toute formation continue des juges après leur nomination.',
        'Interdire aux juges de travailler dans une autre ville même volontairement.',
        'Dispenser les tribunaux de respecter la Constitution et les lois votées.',
        'Protéger les juges contre un déplacement ou une suspension arbitraire.'
      ],
      answer: 3,
      exp: 'L’inamovibilité empêche le pouvoir exécutif de déplacer ou suspendre arbitrairement un juge qui rendrait une décision déplaisante.',
      refutations: {
        '0': 'Elle ne concerne pas la formation mais la protection contre les pressions politiques ou hiérarchiques.',
        '1': 'Un juge peut évoluer dans sa carrière selon les règles ; seul le déplacement arbitraire est interdit.',
        '2': 'Les juges restent strictement soumis à la loi et à la hiérarchie des normes.'
      },
      notions: ['concept.separation-egalite']
    },
    {
      id: 'dr-c3-q4',
      stem: 'Quel organe veille à l’indépendance du pouvoir judiciaire et de la magistrature ?',
      opts: [
        'Le Conseil Supérieur de la Magistrature (CSM).',
        'Une mairie de la commune où siège le tribunal.',
        'Tout syndicat des commerçants du grand marché.',
        'Chaque assemblée de notables réunie dans le quartier.'
      ],
      answer: 0,
      exp: 'Le Conseil Supérieur de la Magistrature (CSM) veille à l’indépendance de la magistrature.',
      refutations: {
        '1': 'Une mairie est une autorité administrative locale sans rôle sur l’indépendance des juges.',
        '2': 'Un syndicat professionnel n’est pas une institution judiciaire.',
        '3': 'Une assemblée de notables n’a aucune attribution constitutionnelle sur la magistrature.'
      },
      notions: ['concept.separation-egalite']
    },
    {
      id: 'dr-c3-q5',
      stem: 'Sur quel texte du cours repose le principe d’égalité de tous devant la loi au Togo ?',
      opts: [
        'Un simple arrêté municipal pris par une commune locale.',
        'L’article 2 de la Constitution togolaise.',
        'Une coutume commerciale propre aux transporteurs routiers.',
        'Toute chronique de doctrine universitaire sans force obligatoire.'
      ],
      answer: 1,
      exp: 'Le cours rattache l’égalité de tous devant la loi à l’article 2 de la Constitution togolaise.',
      refutations: {
        '0': 'Un arrêté municipal appartient au bloc réglementaire local et ne fonde pas ce principe constitutionnel.',
        '2': 'Il s’agit d’un principe constitutionnel écrit, non d’une coutume sectorielle.',
        '3': 'La doctrine n’a pas force obligatoire ; le principe figure dans la Constitution.'
      },
      notions: ['concept.separation-egalite']
    },
    {
      id: 'dr-c3-q6',
      stem: 'Quelle est l’utilité principale du principe du double degré de juridiction ?',
      opts: [
        'Obliger chaque affaire à être jugée trois fois de suite sur les faits.',
        'Transférer immédiatement tout litige civil directement devant la Cour Suprême.',
        'Supprimer les Tribunaux de Première Instance au profit des comités locaux.',
        'Rattraper les erreurs éventuelles des premiers juges par un second examen.'
      ],
      answer: 3,
      exp: 'Le double degré offre un second regard complet sur le litige pour corriger les erreurs éventuelles des premiers juges.',
      refutations: {
        '0': 'Il existe deux degrés sur les faits (1er degré et appel), jamais un troisième degré sur les faits.',
        '1': 'La Cour Suprême n’intervient qu’après l’appel et uniquement sur le droit.',
        '2': 'Les TPI restent indispensables comme juridictions de droit commun du premier degré.'
      },
      notions: ['concept.double-degre']
    },
    {
      id: 'dr-c3-q7',
      stem: 'Que fait la Cour d’Appel lorsqu’elle est saisie contre un jugement rendu par un TPI ?',
      opts: [
        'Vérifier uniquement l’orthographe et la date portées sur le jugement.',
        'Transmettre automatiquement le dossier au Président de la République.',
        'Réexaminer entièrement le litige et confirmer ou modifier la décision.',
        'Juger uniquement les infractions pénales en écartant toute affaire civile.'
      ],
      answer: 2,
      exp: 'Deuxième degré de juridiction, la Cour d’Appel réexamine le litige (faits et droit) et peut réformer la condamnation.',
      refutations: {
        '0': 'La Cour d’Appel ne se limite pas à la forme : elle revoit le fond du litige.',
        '1': 'La séparation des pouvoirs interdit à l’exécutif de trancher les procès.',
        '3': 'La Cour d’Appel examine les appels des décisions des TPI en matière civile comme pénale.'
      },
      notions: ['concept.double-degre', 'concept.juridictions-togolaises']
    },
    {
      id: 'dr-c3-q8',
      stem: 'Un artisan de Dapaong réclame pour la première fois en justice 220 000 FCFA de factures impayées (droit commun). Quelle juridiction saisit-il ?',
      opts: [
        'Le Tribunal de Première Instance (TPI), juridiction de droit commun du 1er degré.',
        'Directement la Cour Suprême afin d’obtenir aussitôt une décision définitive.',
        'Tout de suite la Cour d’Appel, parce que la somme dépasse 100 000 FCFA.',
        'Aussitôt le Conseil Supérieur de la Magistrature, chargé des factures civiles.'
      ],
      answer: 0,
      exp: 'En droit commun, un litige jamais jugé commence au premier degré devant le TPI compétent.',
      refutations: {
        '1': 'La Cour Suprême est le juge suprême saisi par pourvoi après les degrés inférieurs, jamais en premier ressort.',
        '2': 'La Cour d’Appel juge en second degré les décisions déjà rendues par un TPI.',
        '3': 'Le CSM veille à l’indépendance de la magistrature et ne juge pas les litiges entre particuliers.'
      },
      notions: ['concept.juridictions-togolaises']
    },
    {
      id: 'dr-c3-q9',
      stem: 'Quelle est la mission précise de la Cour Suprême lorsqu’elle est saisie d’un pourvoi après un arrêt de Cour d’Appel ?',
      opts: [
        'Organiser une troisième instance pour réentendre tous les témoins sur les faits.',
        'Vérifier la correcte application du droit, sans rejuger les faits du litige.',
        'Voter de nouvelles lois pour remplacer les articles contestés par les parties.',
        'Négocier un compromis financier amiable entre les deux parties au procès.'
      ],
      answer: 1,
      exp: 'La Cour Suprême (juge suprême en civil, pénal et administratif) contrôle uniquement l’application du droit, pas les faits.',
      refutations: {
        '0': 'Il n’existe pas de troisième degré pour rejuger les faits.',
        '2': 'Voter les lois relève du Parlement (pouvoir législatif), pas de la Cour Suprême.',
        '3': 'La Cour Suprême statue en droit sur le pourvoi et ne joue pas le rôle de médiateur commercial.'
      },
      notions: ['concept.juridictions-togolaises']
    },
    {
      id: 'dr-c3-q10',
      stem: 'Comment le cours distingue-t-il les juridictions de droit commun des juridictions spécialisées ?',
      opts: [
        'Seules les juridictions de droit commun rendraient des décisions obligatoires.',
        'Aucune juridiction spécialisée ne relèverait du service public de l’État.',
        'En droit commun la compétence est générale ; en spécialisées, ciblée par matière.',
        'Toutes les juridictions de droit commun n’existeraient qu’au deuxième degré.'
      ],
      answer: 2,
      exp: 'Aux côtés des juridictions de droit commun (TPI, Cour d’Appel, Cour Suprême), les juridictions spécialisées connaissent de matières déterminées.',
      refutations: {
        '0': 'Les juridictions spécialisées rendent elles aussi de véritables décisions de justice obligatoires.',
        '1': 'Elles relèvent bien du service public de la justice étatique.',
        '3': 'Les TPI (1er degré), Cours d’Appel (2e degré) et Cour Suprême sont tous des juridictions de droit commun.'
      },
      notions: ['concept.juridictions-togolaises']
    }
  ],

  flashcards: [
    { q: 'Quelle loi fixe le Code de l’organisation judiciaire au Togo ?', a: 'La loi N° 2019-015 du 30 octobre 2019 portant Code de l’organisation judiciaire.' },
    { q: 'Que signifie « nul ne peut se faire justice » ?', a: 'Juger appartient à l’État (service public de la justice) ; toute justice privée est interdite, sauf légitime défense strictement encadrée.' },
    { q: 'Quels sont les trois principes de l’organisation judiciaire ?', a: '1. Séparation des pouvoirs (inamovibilité des juges + CSM). 2. Égalité de tous devant la loi (art. 2 Constitution). 3. Double degré de juridiction.' },
    { q: 'Quel est le rôle du TPI et de la Cour d’Appel ?', a: 'TPI : 1er degré de droit commun (civil et pénal). Cour d’Appel : 2e degré, réexamine entièrement les décisions des TPI.' },
    { q: 'Que contrôle la Cour Suprême ?', a: 'Juge suprême (civil, pénal, administratif) saisi par pourvoi : elle vérifie uniquement l’application du droit, pas les faits.' }
  ],

  exercises
};
