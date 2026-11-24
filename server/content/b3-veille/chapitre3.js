'use strict';

/**
 * Chapitre 3 de « Veille Technologique B3 » au gabarit V2.
 * Source unique : VEILLE TECHNOLOGIQUE.pdf (Yan NYAKU, Décembre 2025), pages PDF 20 à 25 et 27.
 */

const exercises = require('./chapitre3-exercices');

const chapter = {
  template: 2,
  n: 3,
  title: 'Outils de collecte et mise en place d’un dispositif de veille',
  short: 'Outils & dispositif',
  toc: 'Panorama des outils et techniques Pull / Push (p. 20–22), flux RSS et agrégateurs (p. 23), newsletters, alertes Google et réseaux sociaux (p. 20, 24–25), mise en place d’un dispositif collectif sur projet (p. 27).',
  time: '≈ 2 h de travail',
  free: false,
  lockLabel: 'Réservé B3 et plus',

  before: {
    why:
      '<p><strong>Situation.</strong> Une fois les objectifs écrits et les sources sélectionnées (chapitre 2), la survie d’une veille dépend des outils qui alimentent la collecte au quotidien : ' +
      'sans automatisation adaptée, l’équipe s’épuise et abandonne au bout de quelques semaines. Ce dernier chapitre reprend les outils du support ' +
      '(<em>VEILLE TECHNOLOGIQUE.pdf</em>, p. 20–25) — techniques Pull et Push, flux RSS, newsletters, alertes Google et réseaux sociaux — puis les assemble dans la mise en place d’un dispositif collectif (p. 27).</p>',
    prereqs: [
      { ref: 'Ch.1 §3', notion: 'concept.passive-active', text: 'Distinguer veille passive et veille active ainsi que les fréquences ponctuelle, périodique et permanente (p. 8–11).' },
      { ref: 'Ch.2 §1', notion: 'concept.cycle-objectifs', text: 'Appliquer le cycle méthodologique en cinq étapes, de la définition écrite des objectifs à la restitution (p. 14–19).' },
      { ref: 'Ch.2 §4', notion: 'concept.restitution-km', text: 'Choisir des modalités de restitution adaptées et capitaliser avec un outil de gestion des connaissances (p. 19).' }
    ]
  },

  objectives: [
    { text: '<strong>opposer</strong> et <strong>combiner</strong> les méthodes Pull et Push selon leurs moyens, avantages, limites et complémentarité (p. 20–22) ;', covers: ['q1', 'q2', 'q3', 'vt3-c3-e4', 'vt3-c3-e7', 'vt3-c3-e8'] },
    { text: '<strong>expliquer</strong> le fonctionnement d’un flux RSS (<em>Really Simple Syndication</em>) et les bénéfices d’un agrégateur centralisé (p. 20, 23) ;', covers: ['q4', 'q5', 'q6', 'vt3-c3-e5', 'vt3-c3-e7', 'vt3-c3-e8'] },
    { text: '<strong>distinguer</strong> le rôle des newsletters (et leurs sept types), du système d’alerte Google et des abonnements sur les réseaux sociaux (p. 20, 24–25) ;', covers: ['q7', 'q8', 'q9', 'vt3-c3-e6', 'vt3-c3-e7', 'vt3-c3-e8'] },
    { text: '<strong>structurer</strong> un dispositif complet de veille en équipe pour un événement et sa reconduction à deux ans (p. 27).', covers: ['q10', 'q11', 'q12', 'vt3-c3-e8', 'vt3-c3-e9'] }
  ],

  blocks: [
    {
      title: 'Panorama des outils et techniques Pull et Push (p. 20–22)',
      notions: ['concept.pull-push'],
      explanation:
        '<p><strong>Panorama des cinq briques d’outils (p. 20).</strong> Pour concrétiser l’étape d’acquisition via le web, le support présente cinq familles d’outils et méthodes : ' +
        'les techniques <strong>Pull et Push</strong>, les <strong>lettres d’information (newsletters)</strong>, les <strong>flux RSS</strong>, ' +
        'les <strong>abonnements sur les réseaux sociaux</strong> et le <strong>système d’alerte Google</strong>.</p>' +
        '<p><strong>Techniques Pull et Push (p. 21–22).</strong> Provenant à l’origine du marketing, la distinction Pull/Push s’est étendue à la veille selon le sens de circulation de l’information :</p>' +
        '<table><tr><th>Critère (p. 21–22)</th><th>Méthode Pull (« tirer »)</th><th>Méthode Push (« pousser »)</th></tr>' +
        '<tr><td><strong>Principe</strong></td><td>Le veilleur est acteur de sa collecte : il va lui-même chercher l’information sur le web et les sites identifiés, sans alerte.</td><td>L’information est poussée jusqu’au veilleur de façon automatisée et systématisée selon des critères préétablis (système d’alerte).</td></tr>' +
        '<tr><td><strong>Moyens typiques (p. 22)</strong></td><td>Requêtes manuelles sur (méta) moteurs de recherche et bases de données, <strong>navigation par rebonds</strong> et <strong>sérendipité</strong>.</td><td>Abonnements e-mail, alertes et lettres d’information, listes de discussion, abonnements aux flux RSS.</td></tr>' +
        '<tr><td><strong>Atout majeur</strong></td><td>Le résultat répond précisément à la demande ponctuelle du chercheur.</td><td>Économie de temps grâce à des processus automatisés de signalement rapide.</td></tr>' +
        '<tr><td><strong>Limite et rythme</strong></td><td>Chronophage, lourde et vite lassante (il faut initier et relancer soi-même) : <strong>veille irrégulière</strong>.</td><td>Exige de bien paramétrer ses critères préétablis pour recevoir des signalements pertinents : <strong>veille régulière</strong>.</td></tr>' +
        '</table>' +
        '<p><strong>Complémentarité indispensable (p. 22).</strong> Le schéma de la page 22 conclut par une règle centrale : ' +
        '<strong>les deux méthodes ne sont pas exclusives l’une de l’autre</strong>. On s’appuie sur le Push pour entretenir un flux régulier automatisé, et sur le Pull dès qu’il faut approfondir un sujet précis.</p>',
      analogy:
        'comparer un déplacement en bibliothèque (mode pull : on va chercher soi-même l’ouvrage exact dont on a besoin) et un abonnement livré dans sa boîte aux lettres (mode push : chaque nouveau numéro arrive automatiquement dès sa sortie). Les deux pratiques se complètent.',
      worked: {
        title: 'articuler recherche manuelle et signalement automatisé dans un atelier de lutherie',
        steps: [
          { label: 'Besoin ponctuel (mode pull)', before: 'Un luthier veut vérifier un brevet précis de capteur acoustique pour guitare hybride.', after: 'Il lance une requête manuelle sur une base de données et suit des liens par rebonds : résultat précis sur sa demande.' },
          { label: 'Suivi continu (mode push)', before: 'Il manque de temps pour visiter chaque semaine les sites de ses fournisseurs de micros.', after: 'Il met en place des flux syndiqués et des alertes automatisées qui lui poussent les nouveautés : veille régulière.' },
          { label: 'Complémentarité', before: 'Faut-il choisir un seul mode ?', after: 'Non : les deux méthodes ne sont pas exclusives et se renforcent mutuellement.' }
        ]
      },
      pitfall: {
        symptom: 'Opposer Pull et Push comme deux choix incompatibles, ou croire que le Pull suffit pour une veille régulière dans la durée.',
        correction: 'La page 22 montre que le Pull seul mène à une veille irrégulière (chronophage et lassante) et rappelle explicitement que les deux méthodes ne sont pas exclusives l’une de l’autre.',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 21–22'
      },
      mnemonic: '« Pull = je vais chercher (précis mais irrégulier) ; Push = on me pousse (automatisé et régulier) ; les deux se complètent. »',
      practice: ['vt3-c3-e4']
    },
    {
      title: 'Flux RSS et agrégateurs de contenus (p. 20, 23)',
      notions: ['concept.flux-rss'],
      explanation:
        '<p><strong>Définition du flux RSS (p. 23).</strong> L’acronyme <strong>RSS</strong> signifie <strong><em>Really Simple Syndication</em></strong>. ' +
        'C’est un <strong>format de données standardisé</strong> qui favorise la diffusion et l’échange de contenus : les sites l’envoient pour signaler rapidement la mise en ligne de leurs nouveautés.</p>' +
        '<p><strong>Structure d’un élément de flux (p. 23).</strong> Le support souligne la simplicité de ce format, qui se présente sous la forme de trois éléments essentiels :</p>' +
        '<ul>' +
        '<li>un <strong>titre</strong> ;</li>' +
        '<li>le <strong>nom de l’auteur</strong> ;</li>' +
        '<li>un <strong>lien URL</strong> permettant d’aller vers le site ou d’accéder à un podcast.</li>' +
        '</ul>' +
        '<p><strong>Centralisation par un agrégateur (p. 23).</strong> Grâce à un <strong>agrégateur</strong>, l’utilisateur constitue sa page personnelle regroupant les flux RSS ' +
        'de tous les sites dont il souhaite suivre l’actualité. En <strong>un seul clic</strong>, il dispose d’une vue d’ensemble : il récupère les mises à jour ' +
        '<strong>sans avoir à se connecter sur les sites eux-mêmes</strong> et les centralise au même endroit.</p>' +
        '<p><strong>Deux avantages décisifs (p. 23) :</strong></p>' +
        '<ul>' +
        '<li>les <strong>abonnements sont anonymes</strong> (aucune inscription personnelle à laisser sur chaque site suivi) ;</li>' +
        '<li>on <strong>ne reçoit pas de spam</strong> : uniquement les mises à jour publiées par les sources choisies.</li>' +
        '</ul>',
      analogy:
        'un tableau d’affichage unique placé à l’entrée de son bureau où chaque revue spécialisée viendrait coller automatiquement une petite fiche (titre, auteur, lien) dès qu’un nouvel article paraît, sans demander votre adresse personnelle.',
      worked: {
        title: 'centraliser la veille d’un artisan horloger grâce à un agrégateur de flux',
        steps: [
          { label: 'Sources choisies', before: 'Plusieurs revues de micro-mécanique et un podcast sur les alliages publient irrégulièrement.', after: 'L’horloger ajoute leurs flux de syndication dans son agrégateur personnel.' },
          { label: 'Lecture en un clic', before: 'Auparavant, il ouvrait chaque site un par un chaque matin.', after: 'Il consulte désormais titre, nom d’auteur et adresse vers l’article ou le podcast sans se connecter aux sites.' },
          { label: 'Protection contre le bruit', before: 'Il craignait de saturer sa boîte de réception.', after: 'Ses abonnements restent anonymes et exempts de spam : seules les mises à jour apparaissent.' }
        ]
      },
      pitfall: {
        symptom: 'Confondre un flux RSS avec un abonnement e-mail nominatif nécessitant un compte sur chaque site suivi.',
        correction: 'La page 23 précise au contraire que les flux RSS s’agrègent sans se connecter aux sites eux-mêmes, avec des abonnements anonymes et sans spam.',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 23'
      },
      mnemonic: '« RSS = Really Simple Syndication : Titre + Auteur + URL, centralisés dans un agrégateur, anonymes et sans spam. »',
      practice: ['vt3-c3-e5']
    },
    {
      title: 'Newsletters, système d’alerte Google et réseaux sociaux (p. 20, 24–25)',
      notions: ['concept.newsletters-alertes'],
      explanation:
        '<p><strong>Les lettres d’information ou newsletters (p. 20, 24).</strong> Une <strong>newsletter</strong> est un <strong>e-mail envoyé par les entreprises</strong> ' +
        'pour diffuser largement des informations relatives à leurs activités. Elle s’adresse à une liste de destinataires ayant <strong>souscrit volontairement</strong> à l’envoi d’e-mails ' +
        'et qui reçoivent ensuite régulièrement ces messages. Le support (p. 24) distingue <strong>sept catégories de newsletters</strong> :</p>' +
        '<table><tr><th>Type de newsletter (p. 24)</th><th>Orientation éditoriale</th></tr>' +
        '<tr><td><strong>Informatives</strong></td><td>Transmettre des actualités, annonces ou nouveautés sectorielles.</td></tr>' +
        '<tr><td><strong>Éducatives</strong></td><td>Apporter des guides pratiques, tutoriels ou explications de fond.</td></tr>' +
        '<tr><td><strong>Promotionnelles</strong></td><td>Mettre en avant des offres, produits ou événements commerciaux.</td></tr>' +
        '<tr><td><strong>Récapitulatives</strong></td><td>Résumer périodiquement les faits marquants d’une semaine ou d’un mois.</td></tr>' +
        '<tr><td><strong>Internes</strong></td><td>Informer les collaborateurs au sein d’une même organisation.</td></tr>' +
        '<tr><td><strong>Communautaires</strong></td><td>Animer un groupe de membres partageant un intérêt ou un métier.</td></tr>' +
        '<tr><td><strong>Ludiques</strong></td><td>Engager les lecteurs par un ton divertissant, des jeux ou quiz.</td></tr>' +
        '</table>' +
        '<p><strong>Système d’alerte Google et abonnements sur les réseaux sociaux (p. 20, 25).</strong> En complément des newsletters et des flux RSS, ' +
        'le panorama de la page 20 et la planche de diffusion de la page 25 incluent deux autres leviers Push :</p>' +
        '<ul>' +
        '<li>le <strong>système d’alerte Google</strong> (p. 20), qui signale automatiquement par e-mail ou flux les nouvelles pages web correspondant à des mots-clés préétablis ;</li>' +
        '<li>les <strong>abonnements sur les réseaux sociaux</strong> (p. 20, 25 : plateformes de diffusion telles que LinkedIn, X/Twitter, YouTube, Facebook, Instagram, Pinterest ou WhatsApp), ' +
        'qui permettent de suivre directement les annonces d’entreprises, d’experts ou d’événements technologiques.</li>' +
        '</ul>',
      analogy:
        'choisir sa presse matinale : la newsletter est la lettre éditoriale reçue dans sa boîte aux lettres après abonnement volontaire ; l’alerte web est un veilleur qui vous prévient dès qu’un mot précis paraît dans la presse ; les réseaux sociaux sont la place publique où les experts annoncent leurs actualités en direct.',
      worked: {
        title: 'compléter la veille d’une jardinerie urbaine par lettres d’information, alertes et réseaux sociaux',
        steps: [
          { label: 'Lettres choisies', before: 'La jardinerie veut progresser techniquement sans recevoir de publicités inutiles.', after: 'Souscription volontaire à une lettre éducative (guides de culture) et une lettre récapitulative mensuelle.' },
          { label: 'Système d’alerte web', before: 'Suivre les apparitions d’une nouvelle technique d’hydroponie sur Internet.', after: 'Création d’une alerte sur mots-clés précis qui signale automatiquement chaque nouvelle publication.' },
          { label: 'Canaux sociaux', before: 'Capter rapidement les démonstrations de fournisseurs et d’agronomes.', after: 'Abonnements ciblés aux chaînes vidéo et profils professionnels des spécialistes du maraîchage.' }
        ]
      },
      pitfall: {
        symptom: 'S’abonner sans discernement à des dizaines de newsletters promotionnelles en pensant faire de la veille technologique.',
        correction: 'La page 24 distingue sept types de newsletters : pour la veille, on privilégie les formats informatifs, éducatifs ou récapitulatifs issus de souscriptions volontaires maîtrisées, complétés par les flux RSS et alertes Google.',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 20 et p. 24–25'
      },
      mnemonic: '« 7 newsletters = 3 savoirs (informative, éducative, récapitulative) + 2 collectifs (interne, communautaire) + 2 engagements (promotionnelle, ludique). »',
      practice: ['vt3-c3-e6', 'vt3-c3-e7']
    },
    {
      title: 'Mettre en place un dispositif de veille en équipe sur projet (p. 27)',
      notions: ['concept.dispositif-projet'],
      explanation:
        '<p><strong>De la méthode individuelle au dispositif collectif (p. 27).</strong> Le support se conclut par une étude de mise en place réelle : ' +
        'une <strong>équipe de 6 personnes</strong> est sollicitée par un établissement (dans le support : le Collège de Paris) pour répondre à un double horizon — ' +
        '<strong>court terme</strong> (assister à un forum sur les dernières innovations technologiques en IA, présenter l’établissement et les innovations récentes à des lycéens en filière informatique) ' +
        'et <strong>long terme</strong> (préparer le prochain séminaire prévu <strong>dans 2 ans</strong> sur la même thématique).</p>' +
        '<p><strong>Assembler toute la méthodologie (Ch. 1 à 3) dans un dispositif collectif :</strong></p>' +
        '<ol>' +
        '<li><strong>Clarifier les objectifs et répartir les rôles en équipe (p. 15, 27)</strong> : formaliser les objectifs dans un document partagé ' +
        '(présentation de l’établissement, sélection d’innovations récentes adaptées aux lycéens, préparation continue à 2 ans) et répartir les axes de surveillance entre les 6 membres ;</li>' +
        '<li><strong>Combiner fréquences et postures (p. 8–11)</strong> : une veille <em>ponctuelle active</em> pour sélectionner et approfondir l’innovation présentée au forum, ' +
        'doublée d’une veille <em>permanente / périodique</em> sur 2 ans pour préparer l’édition suivante ;</li>' +
        '<li><strong>Baliser les sources et combiner Pull + Push (p. 16, 20–25)</strong> : cibler revues spécialisées, blogs d’experts, publications scientifiques, brevets (Espacenet) et salons ; ' +
        'utiliser le <em>Pull</em> pour vérifier en profondeur l’innovation choisie et le <em>Push</em> (flux RSS dans un agrégateur, alertes Google, newsletters éducatives/récapitulatives, réseaux sociaux) pour maintenir une veille régulière sans lassitude sur 2 ans ;</li>' +
        '<li><strong>Capitaliser et restituer selon chaque public (p. 18–19)</strong> : trier, stocker et organiser la veille sur une plateforme collaborative ou un outil de <em>knowledge management</em> ' +
        'pour assurer la continuité de l’équipe sur 2 ans, puis adapter la restitution (présentation claire et accessible aux lycéens, synthèse aux décideurs de l’établissement).</li>' +
        '</ol>',
      analogy:
        'organiser une course de relais sur deux saisons : chacun court sur son secteur (répartition d’équipe), un dispositif automatisé garde le rythme régulier sans essoufflement, et le témoin (plateforme collaborative / knowledge management) transmet intact le travail accumulé jusqu’à la ligne d’arrivée.',
      worked: {
        title: 'structurer le dispositif d’une association préparant un salon biennal de la voile solaire',
        steps: [
          { label: 'Objectifs et rôles', before: 'Des bénévoles doivent présenter un prototype cette saison et préparer la prochaine rencontre biennale.', after: 'Document d’objectifs partagé : deux axes (matériaux photovoltaïques, réglementation maritime) répartis clairement entre les membres.' },
          { label: 'Architecture mixte', before: 'Éviter que la veille s’essouffle entre les deux éditions.', after: 'Recherches manuelles ciblées pour documenter le prototype présenté cette année ; alertes automatisées, agrégateur et lettres d’information pour tenir la régularité jusqu’au salon suivant.' },
          { label: 'Capitalisation et restitution', before: 'Préserver la mémoire collective malgré les renouvellements de bénévoles.', after: 'Stockage et tri sur un espace collaboratif de gestion des connaissances ; restitution adaptée au public visiteur et au comité d’organisation.' }
        ]
      },
      pitfall: {
        symptom: 'Traiter un projet à double horizon (événement proche + édition dans 2 ans) avec une seule recherche Pull la veille du forum.',
        correction: 'La page 27 attend un dispositif durable : répartition claire des rôles en équipe, outils Push pour la continuité sur 2 ans et capitalisation collaborative pour préparer la prochaine édition.',
        source: 'support VEILLE TECHNOLOGIQUE.pdf, p. 14–27'
      },
      mnemonic: '« Projet en équipe = Objectifs écrits + Rôles répartis + Pull (précis) + Push (durée) + Capitalisation KM + Restitution adaptée. »',
      practice: ['vt3-c3-e8', 'vt3-c3-e9']
    }
  ],

  memo: {
    items: [
      { term: '5 briques d’outils (p. 20)', line: 'Techniques Pull et Push, lettres d’information (newsletters), flux RSS, abonnements réseaux sociaux, système d’alerte Google.', example: 'Outils web choisis après cadrage des sources' },
      { term: 'Pull vs Push (p. 21–22)', line: 'Pull : recherche manuelle précise mais chronophage et irrégulière (rebonds, sérendipité). Push : info poussée, veille régulière.', example: 'Les deux méthodes ne sont pas exclusives' },
      { term: 'Flux RSS (p. 23)', line: 'Really Simple Syndication : titre, nom de l’auteur, lien URL (site ou podcast), centralisé en un clic via un agrégateur.', example: 'Sans connexion aux sites, anonyme et sans spam' },
      { term: 'Newsletters (p. 24)', line: 'E-mail d’entreprise envoyé régulièrement sur souscription volontaire ; 7 types dont informatives, éducatives et récapitulatives.', example: 'Éviter la saturation par les offres promotionnelles' },
      { term: 'Dispositif collectif (p. 27)', line: 'Équipe de 6 personnes, double horizon (forum immédiat + séminaire dans 2 ans), rôles répartis, Pull + Push et capitalisation KM.', example: 'Restitution adaptée aux lycéens et aux décideurs' }
    ],
    pitfalls: [
      'Pull et Push ne s’excluent pas (p. 22) : le Pull pur s’essouffle vite et produit une veille irrégulière.',
      'Ne pas confondre flux RSS (anonyme, sans spam, sans inscription par site, p. 23) et newsletter (e-mail sur souscription volontaire, p. 24).',
      'Sur un projet à deux ans (p. 27), un outil collaboratif de capitalisation est indispensable pour ne rien perdre entre les deux éditions.'
    ]
  },

  questions: [
    {
      stem: 'D’où proviennent à l’origine les techniques Pull et Push évoquées en page 21 ?',
      opts: [
        'Comptabilité analytique des banques centrales et marchés financiers',
        'Domaine du marketing, avant leur extension à la veille technologique',
        'Règles d’urbanisme et de gestion des collectivités locales',
        'Normes juridiques encadrant les dépôts de brevets industriels'
      ],
      answer: 1,
      exp: 'La page 21 ouvre sur : « Technique provenant du marketing, le Pull et le Push s’étend à d’autres types de domaines. »',
      refutations: {
        '0': 'Le support ne rattache pas l’origine du Pull/Push à la comptabilité bancaire.',
        '2': 'Les collectivités peuvent pratiquer la veille (p. 7), mais le couple Pull/Push provient du marketing.',
        '3': 'La propriété industrielle relève des bases de brevets (p. 16), pas de l’origine des notions Pull/Push.'
      },
      notions: ['concept.pull-push']
    },
    {
      stem: 'Selon les pages 21 et 22, quelle est la principale limite de la méthode Pull utilisée seule ?',
      opts: [
        'L’impossibilité d’obtenir un résultat qui réponde précisément à la demande',
        'L’obligation de payer un abonnement sur chaque réseau social avant la recherche',
        'La réception automatique de centaines de courriers indésirables chaque matin',
        'Une collecte chronophage, lourde et lassante qui crée une veille irrégulière'
      ],
      answer: 3,
      exp: 'Les pages 21–22 expliquent que le Pull demande d’initier et relancer ses recherches soi-même : c’est chronophage, lourd et vite lassant, donc source de veille irrégulière.',
      refutations: {
        '0': 'Au contraire, la page 21 indique que le résultat d’une recherche Pull répond précisément à la demande.',
        '1': 'La méthode Pull passe par des requêtes manuelles sur moteurs ou bases de données, sans imposer d’abonnement payant aux réseaux sociaux.',
        '2': 'En Pull, le chercheur ne recourt à aucune alerte poussée ; le problème n’est pas le spam mais le temps et la lassitude.'
      },
      notions: ['concept.pull-push']
    },
    {
      stem: 'Quelle conclusion essentielle figure au bas du schéma comparatif Pull / Push en page 22 ?',
      opts: [
        'Les deux méthodes Pull et Push ne sont pas exclusives l’une de l’autre',
        'Il faut abandonner définitivement la méthode Pull dès qu’on crée une alerte',
        'Seules les grandes entreprises peuvent combiner plusieurs outils de collecte',
        'La méthode Push interdit toute recherche manuelle dans une base de données'
      ],
      answer: 0,
      exp: 'Le bandeau final du schéma de la page 22 affirme explicitement : « LES 2 MÉTHODES NE SONT PAS EXCLUSIVES L’UNE DE L’AUTRE ».',
      refutations: {
        '1': 'Le Pull reste précieux dès qu’il faut mener une recherche précise ou explorer par rebonds.',
        '2': 'La complémentarité Pull/Push s’applique à tout veilleur, quelle que soit la taille de son organisation.',
        '3': 'Push et Pull se combinent : l’automatisation Push n’exclut jamais les requêtes manuelles ciblées.'
      },
      notions: ['concept.pull-push']
    },
    {
      stem: 'Que signifie exactement l’acronyme RSS défini en page 23 ?',
      opts: [
        'Rapid Search System (moteur rapide)',
        'Real-time Social Stream (flux social)',
        'Really Simple Syndication (standard)',
        'Remote Server Storage (stockage distant)'
      ],
      answer: 2,
      exp: 'La page 23 définit l’acronyme RSS par « Really Simple Syndication — format de données standardisé qui favorise la diffusion et l’échange de contenus ».',
      refutations: {
        '0': 'Ce sigle inventé ne correspond pas à la définition standardisée donnée en page 23.',
        '1': 'Un flux RSS est un format de syndication de contenus, distinct des flux propriétaires des réseaux sociaux.',
        '3': 'Le RSS concerne la diffusion de mises à jour, pas le stockage sur serveur distant.'
      },
      notions: ['concept.flux-rss']
    },
    {
      stem: 'Quels trois éléments composent le format d’un flux RSS selon la page 23 ?',
      opts: [
        'Un mot de passe personnel, un numéro de téléphone et une facture',
        'Une vidéo complète, une bannière publicitaire et un formulaire d’inscription',
        'Exclusivement une adresse e-mail et une liste de destinataires inscrits',
        'Un titre, le nom de l’auteur et un lien URL vers le site ou un podcast'
      ],
      answer: 3,
      exp: 'La page 23 indique que le flux RSS « prend la forme d’un titre, du nom de l’auteur, et d’un lien url pour aller vers le site ou avoir accès à un podcast ».',
      refutations: {
        '0': 'Un flux RSS ne transporte aucune donnée personnelle ou commerciale de ce type ; les abonnements sont anonymes.',
        '1': 'Le RSS est un format léger et standardisé, jamais un formulaire d’inscription ou un encart publicitaire.',
        '2': 'Une liste de destinataires e-mail caractérise la newsletter (p. 24), pas le flux RSS.'
      },
      notions: ['concept.flux-rss']
    },
    {
      stem: 'Quels avantages clés offre l’utilisation d’un agrégateur de flux RSS d’après la page 23 ?',
      opts: [
        'Centraliser en un clic sans connexion aux sites, de façon anonyme et sans spam',
        'Recevoir davantage de messages promotionnels tout en créant un compte par site',
        'Remplacer entièrement l’analyse stratégique et la restitution aux décideurs',
        'Empêcher les autres internautes d’accéder aux sites web surveillés'
      ],
      answer: 0,
      exp: 'La page 23 liste la vue d’ensemble en un clic sans se connecter aux sites, la centralisation sur une page personnelle, l’anonymat des abonnements et l’absence de spam.',
      refutations: {
        '1': 'C’est exactement l’inverse : le RSS évite le spam et ne demande pas d’inscription nominative sur chaque site.',
        '2': 'L’agrégateur est un outil d’acquisition Push (étape 3), il ne remplace ni l’analyse (étape 4) ni la restitution (étape 5).',
        '3': 'Suivre un flux RSS consulte une diffusion publique sans restreindre l’accès des autres lecteurs.'
      },
      notions: ['concept.flux-rss']
    },
    {
      stem: 'Selon la page 24, quelle condition caractérise les destinataires d’une newsletter ?',
      opts: [
        'Ils n’ont jamais communiqué leur adresse e-mail et restent entièrement anonymes',
        'Ils ont souscrit volontairement pour recevoir régulièrement ces e-mails',
        'Chacun doit visiter manuellement le site de l’entreprise chaque matin sans alerte',
        'Leur messagerie reçoit exclusivement des brevets européens issus d’Espacenet'
      ],
      answer: 1,
      exp: 'La page 24 définit la newsletter comme un e-mail adressé à une liste de destinataires ayant souscrit volontairement et qui reçoivent régulièrement ces mails.',
      refutations: {
        '0': 'L’abonnement anonyme sans e-mail caractérise le flux RSS (p. 23), pas la newsletter.',
        '2': 'Aller chercher soi-même l’information sur le site correspond à la méthode Pull, pas à une newsletter Push.',
        '3': 'Une entreprise diffuse dans sa newsletter des informations relatives à ses activités, pas exclusivement des brevets.'
      },
      notions: ['concept.newsletters-alertes']
    },
    {
      stem: 'Laquelle de ces séries contient uniquement des types de newsletters explicitement cités en page 24 ?',
      opts: [
        'Confidentielles, fiscales, bancaires, diplomatiques et parlementaires',
        'Technologiques, juridiques, concurrentielles, commerciales et sociétales',
        'Informatives, éducatives, promotionnelles, récapitulatives, internes, communautaires, ludiques',
        'Ponctuelles, périodiques, permanentes, passives, actives et conjoncturelles'
      ],
      answer: 2,
      exp: 'La page 24 énumère précisément ces sept types de newsletters.',
      refutations: {
        '0': 'Aucun de ces adjectifs ne figure dans la typologie des newsletters de la page 24.',
        '1': 'Ces termes désignent des types de veille sectorielle (p. 12–13), non la typologie des newsletters.',
        '3': 'Ces mots renvoient aux fréquences et postures de veille (p. 8–10), non aux catégories de newsletters.'
      },
      notions: ['concept.newsletters-alertes']
    },
    {
      stem: 'Quels deux autres outils de diffusion ou d’alerte complètent les flux RSS et les newsletters dans le panorama des pages 20 et 25 ?',
      opts: [
        'Uniquement le télécopieur papier et les envois postaux recommandés',
        'Les feuilles de présence papier et les relevés comptables mensuels',
        'Les appels téléphoniques aléatoires et les petites annonces locales',
        'Le système d’alerte Google et les abonnements sur réseaux sociaux'
      ],
      answer: 3,
      exp: 'La page 20 liste cinq blocs d’outils : Pull et Push, Newsletters, Flux RSS, Abonnement sur les Réseaux sociaux (illustrés p. 25) et Système d’alerte Google.',
      refutations: {
        '0': 'La page 17 rappelle que la veille technologique s’appuie en majeure partie sur les outils du web.',
        '1': 'Ces documents administratifs internes ne constituent pas des outils de collecte web.',
        '2': 'Ces pratiques manuelles ne figurent pas dans le panorama d’outils de la page 20.'
      },
      notions: ['concept.newsletters-alertes']
    },
    {
      stem: 'Dans la mise en place d’un dispositif collectif pour un forum et sa prochaine édition dans deux ans (p. 27), pourquoi combiner Pull et Push ?',
      opts: [
        'Le Pull approfondit l’innovation cible et le Push tient le rythme sur deux ans',
        'Parce qu’il est interdit d’utiliser des flux RSS durant la première année du projet',
        'Le Push sert uniquement la veille du forum et le Pull remplace le stockage commun',
        'Afin d’éviter de répartir les rôles entre les six membres de l’équipe projet'
      ],
      answer: 0,
      exp: 'Le Pull répond avec précision à une recherche ciblée (innovation à présenter), et le Push entretient une veille régulière économisant du temps sur les deux années de préparation.',
      refutations: {
        '1': 'Les flux RSS peuvent et doivent être mis en place dès le lancement du dispositif.',
        '2': 'C’est l’inverse : le Push s’inscrit dans la régularité de longue durée, et ni Pull ni Push ne remplacent le stockage collaboratif.',
        '3': 'La page 27 demande au contraire explicitement de montrer comment l’équipe de six personnes s’organise.'
      },
      notions: ['concept.dispositif-projet', 'concept.pull-push']
    },
    {
      stem: 'Pour préparer efficacement le prochain séminaire prévu dans deux ans (p. 27), quel rôle joue un outil collaboratif ou de knowledge management (p. 19) ?',
      opts: [
        'Il dispense l’équipe de définir des objectifs écrits au démarrage du projet',
        'Il centralise collecte, stockage et synthèses pour tenir durablement deux ans',
        'Son rôle consiste à bloquer l’accès des lycéens aux supports pendant le forum',
        'Cet outil remplace intégralement la sélection manuelle des sources pertinentes'
      ],
      answer: 1,
      exp: 'Un outil collaboratif / knowledge management assure la continuité de la collecte, du stockage et de la transmission (p. 19) indispensable sur un horizon de deux ans (p. 27).',
      refutations: {
        '0': 'Les objectifs écrits restent l’étape 1 obligatoire (p. 15) avant tout outillage.',
        '2': 'L’outil interne sert à capitaliser le travail de l’équipe, pas à bloquer la présentation destinée au public.',
        '3': 'La sélection des sources et le balisage du périmètre (p. 16) restent une décision méthodologique de l’équipe.'
      },
      notions: ['concept.dispositif-projet']
    },
    {
      stem: 'Quelle caractéristique de la restitution doit être soignée lorsque l’équipe présente les dernières innovations IA à des lycéens en filière informatique (p. 19 et p. 27) ?',
      opts: [
        'Distribuer uniquement des dépôts de brevets bruts sans aucune synthèse préalable',
        'Ne partager aucune information avant la fin des deux années de préparation complète',
        'Adapter la modalité et le niveau de synthèse au public lycéen visé',
        'Utiliser exclusivement des jargons financiers destinés à la direction comptable'
      ],
      answer: 2,
      exp: 'La page 19 insiste sur l’adaptation des modalités de restitution au public visé, ici des jeunes lycéens en filière informatique (p. 27).',
      refutations: {
        '0': 'Une restitution brute sans synthèse ni vulgarisation adaptée ne répond pas aux besoins du public lycéen.',
        '1': 'Le projet comporte un premier objectif immédiat lors du forum actuel avant de préparer le séminaire dans deux ans.',
        '3': 'Le discours doit être ajusté à des lycéens en filière informatique, non à une direction financière.'
      },
      notions: ['concept.dispositif-projet']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez le comparatif Pull/Push (p. 21–22), le format des flux RSS (p. 23) et les 7 types de newsletters (p. 24).' },
    { cls: 'mid', text: '50–69 % — Revoyez la différence entre agrégateur RSS anonyme et newsletter sur souscription volontaire, ainsi que la non-exclusivité Pull/Push.' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez comment assembler objectifs, rôles d’équipe, Pull/Push et knowledge management sur le projet à 2 ans (p. 27).' },
    { cls: 'top', text: '≥ 95 % — Maîtrise du cours acquise — passez aux examens blancs et à l’atelier d’analyse libre.' }
  ],

  flashcards: [
    {
      q: 'Quelles différences opposent la méthode Pull et la méthode Push, et sont-elles exclusives (p. 21–22) ?',
      a: 'Pull : le veilleur cherche lui-même (précis mais chronophage, veille irrégulière ; rebonds et sérendipité). Push : l’info est poussée automatiquement (économie de temps, veille régulière). Elles ne sont pas exclusives.'
    },
    {
      q: 'Que signifie RSS, que contient un flux RSS et quels sont les avantages d’un agrégateur (p. 23) ?',
      a: 'Really Simple Syndication : titre, nom de l’auteur et lien URL (site ou podcast). L’agrégateur donne une vue d’ensemble en un clic sans se connecter aux sites, avec abonnements anonymes et sans spam.'
    },
    {
      q: 'Qu’est-ce qu’une newsletter et quels sont les 7 types cités en page 24 ?',
      a: 'Un e-mail d’entreprise envoyé régulièrement à des destinataires ayant souscrit volontairement. Types : informatives, éducatives, promotionnelles, récapitulatives, internes, communautaires, ludiques.'
    },
    {
      q: 'Comment organiser un dispositif de veille en équipe pour un forum immédiat et un séminaire dans 2 ans (p. 27) ?',
      a: 'Documenter objectifs et rôles des 6 membres, combiner Pull (recherche précise) et Push (RSS, alertes Google, newsletters, réseaux sociaux pour durer 2 ans), capitaliser en outil collaboratif et adapter la restitution aux publics.'
    }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
