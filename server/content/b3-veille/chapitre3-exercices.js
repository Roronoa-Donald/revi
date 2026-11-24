'use strict';

/**
 * Exercices du chapitre 3 de « Veille Technologique B3 » (Vague 2).
 * 100 % format `analyse`, alignés sur VEILLE TECHNOLOGIQUE.pdf (p. 20–25 et p. 27).
 * Identifiants : vt3-c3-e4 à vt3-c3-e9 (vt3-c3-e1..e3 archivés sans report dans aliases.js).
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');
const entry = (spec) => contractEntry(spec, 3);

const exercises = [
  /* ---------- 1. Guidé : méthodes Pull et Push ---------- */
  entry({
    id: 'vt3-c3-e4',
    position: 1,
    title: 'Distinguer et combiner les méthodes Pull et Push',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.pull-push'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Vous classez des pratiques de collecte selon la distinction Pull / Push présentée aux pages 21 et 22 du support.',
      given: 'Cas 1 : quatre pratiques concrètes de collecte à relier à leur méthode (Pull ou Push) et à son effet (p. 22).\nCas 2 : principale limite de la méthode Pull lorsqu’elle est utilisée seule.\nCas 3 : règle de relation entre Pull et Push énoncée en bas de la page 22.',
      expected: 'Cas 1 : associez chaque pratique à sa caractéristique exacte. Cas 2 et Cas 3 : choisissez la proposition conforme au support.',
      example: 'Exemple voisin (non évalué) : recevoir un avis automatique dès qu’un brevet est publié relève de la méthode Push.',
      success: 'Quatre associations justes au cas 1 et deux choix exacts aux cas 2 et 3.',
      hints: [
        'Comparez qui initie l’action dans les deux colonnes de la page 22 : le chercheur qui va chercher, ou le système qui pousse l’information.',
        'Observez le bas de la colonne Pull en page 22 : quel effet sur la régularité entraîne le fait de devoir relancer chaque recherche soi-même ?',
        'Le bandeau inférieur de la page 22 répond directement à la question de l’exclusivité entre les deux méthodes.'
      ]
    },
    starter: grid('vt3-c3-e4', 'Techniques Pull et Push', [
      {
        label: 'Associer chaque pratique à sa méthode et à sa logique (p. 21–22)',
        data: ['Reliez chaque pratique de gauche à la caractéristique exacte de la page 22 à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Lancer une requête manuelle sur un méta-moteur de recherche',
            'S’abonner à un flux RSS et à une liste de discussion',
            'Explorer de lien en lien par rebonds et sérendipité',
            'Recevoir un signalement automatique dès qu’un portail publie un article'
          ],
          right: [
            'Push — processus automatisé de signalement rapide',
            'Pull — recherche manuelle initiée par le chercheur',
            'Push — abonnements permettant une veille régulière',
            'Pull — découverte par navigation par rebonds'
          ]
        })
      },
      {
        label: 'Limite du Pull seul (p. 21–22)',
        data: ['Pourquoi une veille reposant exclusivement sur la méthode Pull peine-t-elle à rester régulière dans le temps ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Parce qu’elle exige d’initier et de relancer soi-même les recherches, ce qui est chronophage, lourd et vite lassant',
            'Parce qu’elle ne permet pas d’obtenir de réponse précise à une demande ciblée',
            'Parce qu’elle interdit de consulter des bases de données spécialisées'
          ]
        })
      },
      {
        label: 'Relation entre Pull et Push (p. 22)',
        data: ['Comment doit-on articuler les méthodes Pull et Push dans un dispositif complet ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'En choisissant définitivement l’une des deux car elles s’annulent mutuellement',
            'En les combinant selon le besoin, car les deux méthodes ne sont pas exclusives l’une de l’autre',
            'En réservant le Push aux particuliers et le Pull aux ministères'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Signalement automatique d’une publication → Push.', expected: 'association exacte' }],
    tests: [
      { label: 'Quatre pratiques Pull et Push', stdin: 'cas:1', expected: '1=2 2=3 3=4 4=1' },
      { label: 'Limite chronophage du Pull seul', stdin: 'cas:2', expected: '1' },
      { label: 'Non-exclusivité Pull / Push', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=2 2=3 3=4 4=1', '1', '2']),
    takeaway: 'Le Pull répond avec précision à une demande ciblée mais fatigue vite ; le Push assure la régularité. Les deux méthodes se complètent.'
  }),

  /* ---------- 2. Guidé : flux RSS et agrégateur ---------- */
  entry({
    id: 'vt3-c3-e5',
    position: 2,
    title: 'Exploiter les flux RSS et un agrégateur personnel',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.flux-rss'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Vous expliquez à des collègues pourquoi les flux RSS (p. 23) constituent un pilier de la veille régulière.',
      given: 'Cas 1 : quatre caractéristiques du RSS à relier à leur rôle exact (p. 23).\nCas 2 : contenu standardisé d’un élément de flux RSS.\nCas 3 : double avantage de confidentialité et de propreté des abonnements RSS.',
      expected: 'Cas 1 : associez chaque élément à son rôle. Cas 2 et Cas 3 : choisissez l’analyse exacte tirée de la page 23.',
      example: 'Exemple voisin (non évalué) : ajouter le flux d’un podcast technique dans son agrégateur permet de suivre chaque épisode sans ouvrir le site.',
      success: 'Quatre associations justes au cas 1 et deux choix conformes aux cas 2 et 3.',
      hints: [
        'Relisez le paragraphe de la page 23 : distinguez la définition du format, le rôle de l’outil lecteur et la nature du lien contenu dans chaque fiche.',
        'La deuxième phrase de la page 23 énumère exactement trois champs présents dans un élément de flux.',
        'Relisez la dernière phrase de la page 23 : quels deux bénéfices distingue-t-elle face aux inscriptions classiques par e-mail ?'
      ]
    },
    starter: grid('vt3-c3-e5', 'Flux RSS et agrégateurs', [
      {
        label: 'Associer chaque notion RSS à son rôle exact (p. 23)',
        data: ['Reliez chaque notion de gauche à sa fonction exacte à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Really Simple Syndication (RSS)',
            'Agrégateur de flux',
            'Lien URL du flux',
            'Récupération centralisée'
          ],
          right: [
            'Permettre d’aller vers le site ou d’accéder à un podcast',
            'Consulter les nouveautés sans se connecter sur les sites eux-mêmes',
            'Format de données standardisé favorisant la diffusion et l’échange de contenus',
            'Constituer sa page personnelle offrant une vue d’ensemble en un clic'
          ]
        })
      },
      {
        label: 'Contenu d’un flux RSS (p. 23)',
        data: ['Quels trois éléments composent un flux RSS d’après la page 23 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Un identifiant bancaire, un résumé juridique et une image haute définition',
            'Un titre, le nom de l’auteur et un lien URL vers le site ou un podcast',
            'Uniquement la date de création du site et la liste des abonnés'
          ]
        })
      },
      {
        label: 'Avantages des abonnements RSS (p. 23)',
        data: ['Quels deux avantages explicites la page 23 associe-t-elle aux abonnements RSS ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Ils obligent chaque site à envoyer un e-mail publicitaire hebdomadaire',
            'Ils traduisent automatiquement tous les brevets en trois langues',
            'Les abonnements sont anonymes et l’on ne reçoit pas de spam, uniquement les mises à jour'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Suivre un podcast technique sans créer de compte → abonnement RSS anonyme dans un agrégateur.', expected: 'association exacte' }],
    tests: [
      { label: 'Quatre notions RSS (p. 23)', stdin: 'cas:1', expected: '1=3 2=4 3=1 4=2' },
      { label: 'Titre, auteur et lien URL', stdin: 'cas:2', expected: '2' },
      { label: 'Anonymat et absence de spam', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1=3 2=4 3=1 4=2', '2', '3']),
    takeaway: 'Un agrégateur RSS offre une vue d’ensemble en un clic (titre, auteur, URL) sans connexion aux sites, de façon anonyme et sans spam.'
  }),

  /* ---------- 3. Semi-guidé : newsletters, alertes Google et réseaux sociaux ---------- */
  entry({
    id: 'vt3-c3-e6',
    position: 3,
    title: 'Qualifier les types de newsletters et les canaux d’alerte complémentaires',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.newsletters-alertes'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Vous triez les abonnements d’une équipe informatique afin de ne garder que des newsletters et alertes réellement utiles à la veille (p. 20, 24–25).',
      given: 'Cas 1 : quatre exemples de newsletters à relier à leur catégorie exacte (p. 24).\nCas 2 : principe de fonctionnement d’une newsletter vis-à-vis de ses destinataires (p. 24).\nCas 3 : deux autres canaux Push présentés dans le panorama des outils (p. 20 et p. 25).',
      expected: 'Cas 1 : associez chaque exemple à sa catégorie de la page 24. Cas 2 et Cas 3 : choisissez la réponse exacte.',
      example: 'Exemple voisin (non évalué) : un e-mail présentant des remises saisonnières sur un catalogue logiciel est une newsletter promotionnelle.',
      success: 'Quatre associations justes au cas 1 et deux choix conformes aux cas 2 et 3.',
      hints: [
        'Relisez la liste des sept types de newsletters en page 24 en identifiant le public visé et la vocation éditoriale de chaque cas.',
        'En page 24, qu’est-ce qui distingue la réception d’une newsletter d’un flux anonyme consulté sans adresse personnelle ?',
        'Reportez-vous au panorama de la page 20 : quels deux autres leviers accompagnent les flux RSS et les newsletters ?'
      ]
    },
    starter: grid('vt3-c3-e6', 'Newsletters, alertes et réseaux sociaux', [
      {
        label: 'Associer chaque e-mail reçu à son type de newsletter (p. 24)',
        data: ['Reliez chaque description de gauche à la catégorie exacte de la page 24 à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Un bulletin hebdomadaire condensant les cinq faits marquants de la semaine',
            'Un guide pas-à-pas envoyé chaque mois pour apprendre à configurer un pare-feu',
            'Un message mensuel de la direction destiné uniquement aux salariés de l’entreprise',
            'Un courriel regroupant les discussions et retours d’un club d’utilisateurs open source'
          ],
          right: [
            'Newsletter interne',
            'Newsletter récapitulative',
            'Newsletter communautaire',
            'Newsletter éducative'
          ]
        })
      },
      {
        label: 'Principe de la newsletter (p. 24)',
        data: ['Comment la page 24 définit-elle le lien entre l’émetteur d’une newsletter et ses destinataires ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Un e-mail envoyé régulièrement à une liste de destinataires ayant souscrit volontairement',
            'Un flux anonyme consulté sans aucune adresse e-mail',
            'Une recherche manuelle lancée sur un moteur sans inscription'
          ]
        })
      },
      {
        label: 'Outils complémentaires du panorama (p. 20, 25)',
        data: ['Quels deux autres canaux figurent dans le panorama d’outils de la page 20 aux côtés des flux RSS et des newsletters ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Les petites annonces imprimées et la messagerie vocale',
            'Le système d’alerte Google et les abonnements sur les réseaux sociaux',
            'Les disques durs externes et les imprimantes réseau'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Courriel annonçant des réductions tarifaires → Newsletter promotionnelle.', expected: 'association exacte' }],
    tests: [
      { label: 'Quatre types de newsletters (p. 24)', stdin: 'cas:1', expected: '1=2 2=4 3=1 4=3' },
      { label: 'Souscription volontaire et envoi régulier', stdin: 'cas:2', expected: '1' },
      { label: 'Alertes Google et réseaux sociaux', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=2 2=4 3=1 4=3', '1', '2']),
    takeaway: 'Les newsletters exigent une souscription volontaire ciblée parmi sept formats, complétée par les alertes Google et les réseaux sociaux.'
  }),

  /* ---------- 4. Semi-guidé : choisir l'outil adapté au besoin ---------- */
  entry({
    id: 'vt3-c3-e7',
    position: 4,
    title: 'Choisir l’outil de veille adapté à chaque scénario opérationnel',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.pull-push', 'concept.flux-rss', 'concept.newsletters-alertes'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Vous équipez une équipe de développeurs qui souhaite combiner intelligemment les outils des pages 20 à 25 sans se noyer sous les notifications.',
      given: 'Cas 1 : quatre besoins opérationnels à associer à l’outil le plus pertinent du support.\nCas 2 : critère principal qui fait préférer le flux RSS à la newsletter pour suivre vingt sites techniques.\nCas 3 : articulation optimale entre alerte automatisée et recherche manuelle.',
      expected: 'Cas 1 : associez chaque besoin à son outil optimal. Cas 2 et Cas 3 : choisissez la décision la plus rigoureuse.',
      example: 'Exemple voisin (non évalué) : pour repérer en continu la mention d’un nouveau standard sur le web entier, on crée une alerte Google.',
      success: 'Quatre associations justes au cas 1 et deux choix exacts aux cas 2 et 3.',
      hints: [
        'Posez-vous deux questions par cas : l’information doit-elle être cherchée à la demande ou poussée, et par quel canal précis (agrégateur, e-mail éditorial, fil public) ?',
        'Comparez les propriétés de la page 23 et de la page 24 lorsqu’une équipe suit vingt sites techniques à la fois.',
        'Rappelez-vous la complémentarité entre les deux méthodes (p. 22) lorsqu’un signalement automatique nécessite un approfondissement.'
      ]
    },
    starter: grid('vt3-c3-e7', 'Sélection d’outils selon le besoin', [
      {
        label: 'Associer chaque besoin à l’outil le plus adapté (p. 20–25)',
        data: ['Reliez chaque situation de gauche à l’outil correspondant à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Centraliser en un clic les articles de quinze blogs techniques et deux podcasts sans spam',
            'Effectuer une recherche très précise dans une base de brevets pour répondre à une question ponctuelle',
            'Recevoir chaque lundi un résumé éditorial rédigé auquel l’équipe a souscrit volontairement',
            'Suivre en direct les annonces publiques d’un éditeur logiciel et de ses chercheurs'
          ],
          right: [
            'Abonnements sur les réseaux sociaux',
            'Méthode Pull (requête manuelle sur base de données)',
            'Newsletter récapitulative',
            'Flux RSS regroupés dans un agrégateur'
          ]
        })
      },
      {
        label: 'Arbitrage RSS vs newsletter pour vingt sources (p. 23–24)',
        data: ['Pourquoi un agrégateur RSS est-il préférable à vingt inscriptions e-mail pour suivre des sites de documentation technique ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Parce qu’il centralise en un clic sans se connecter aux sites, de façon anonyme et sans spam dans la boîte mail',
            'Parce que les newsletters ne peuvent jamais contenir d’informations éducatives',
            'Parce qu’un flux RSS supprime le besoin de trier les informations'
          ]
        })
      },
      {
        label: 'Réaction après un signalement Push (p. 21–22)',
        data: ['Une alerte Google signale la sortie d’une nouvelle faille majeure sur un composant utilisé en production. Quelle suite combine efficacement Push et Pull ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Attendre passivement une newsletter mensuelle sans rien vérifier',
            'Désactiver toutes les alertes pour ne plus être interrompu',
            'Compléter le signalement Push par une recherche Pull ciblée (documentation officielle, bases techniques) pour répondre précisément au besoin'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Surveiller l’apparition d’un mot-clé sur tout le web → Système d’alerte Google.', expected: 'association exacte' }],
    tests: [
      { label: 'Quatre appariements besoin / outil', stdin: 'cas:1', expected: '1=4 2=2 3=3 4=1' },
      { label: 'Avantage de l’agrégateur RSS', stdin: 'cas:2', expected: '1' },
      { label: 'Relais Push vers approfondissement Pull', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1=4 2=2 3=3 4=1', '1', '3']),
    takeaway: 'Chaque outil a un rôle précis : le Push (RSS, alertes, newsletters, réseaux sociaux) alerte régulièrement et le Pull approfondit au moment critique.'
  }),

  /* ---------- 5. Semi-guidé : auditer un dispositif d'outils et d'équipe ---------- */
  entry({
    id: 'vt3-c3-e8',
    position: 5,
    title: 'Corriger un dispositif d’outils et de veille d’équipe qui s’essouffle',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.pull-push', 'concept.flux-rss', 'concept.newsletters-alertes', 'concept.dispositif-projet'],
      format: 'Grille d’audit d’outillage et d’équipe (3 cas)',
      context: 'Trois mois après son lancement, le dispositif de veille d’une équipe projet s’essouffle. Vous auditez ses pratiques au regard des pages 20 à 27.',
      given: 'Cas 1 : les analystes visitent manuellement trente sites chaque vendredi matin et finissent par sauter la tâche.\nCas 2 : un chef de projet s’est inscrit avec son e-mail professionnel à quarante lettres promotionnelles et ne lit plus ses messages.\nCas 3 : aucun membre n’approfondit les alertes reçues et le dispositif d’équipe ne répartit ni les rôles ni le relais Pull/Push.',
      expected: 'Pour chaque dérive, choisissez la correction exacte fondée sur les pages 21 à 27.',
      example: 'Exemple voisin (non évalué) : manquer les nouvelles mentions d’un concurrent sur le web se corrige par la mise en place d’une alerte Google.',
      success: 'Trois recommandations correctives alignées sur le support.',
      hints: [
        'Au cas 1, quel défaut du Pull pur observe-t-on (p. 22), et quel canal automatisé centralise plusieurs dizaines de sites (p. 23) ?',
        'Au cas 2, comment distinguer les catégories utiles de la page 24 et quel format de la page 23 protège la boîte de réception ?',
        'Au cas 3, comment combiner le principe de non-exclusivité (p. 22) et la structuration en équipe (p. 27) ?'
      ]
    },
    starter: grid('vt3-c3-e8', 'Audit d’outillage et de dispositif', [
      {
        label: 'Cas 1 — Abandon d’une routine 100 % manuelle',
        data: ['Visiter trente sites chaque vendredi est devenu trop lourd et irrégulier. Quelle bascule corrige durablement le problème (p. 22–23) ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Ajouter dix sites supplémentaires à visiter manuellement chaque lundi matin',
            'Passer le suivi régulier en Push via agrégateur RSS et alertes automatisées',
            'Suspendre toute activité de veille technologique durant les six prochains mois'
          ]
        })
      },
      {
        label: 'Cas 2 — Boîte de réception saturée de messages promotionnels',
        data: ['Quarante newsletters promotionnelles noient la boîte e-mail. Quelle action applique exactement les pages 23 et 24 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Épurer les offres promotionnelles, garder les newsletters utiles et passer les sites en RSS',
            'Ouvrir une deuxième adresse professionnelle pour recevoir encore plus de lettres commerciales',
            'Se désinscrire des newsletters éducatives et conserver uniquement les annonces commerciales'
          ]
        })
      },
      {
        label: 'Cas 3 — Alertes Push non exploitées dans une équipe sans rôles définis',
        data: ['Une alerte signale un brevet majeur mais personne n’est chargé de l’approfondir. Quel ajustement corrige ce manque (p. 21–22, 27) ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Multiplier par dix les abonnements sur des réseaux sociaux ludiques sans répartition',
            'Attendre sans agir qu’une newsletter interne résume le brevet plusieurs mois plus tard',
            'Répartir les rôles en équipe et compléter le Push par des recherches Pull ciblées'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Absence d’alerte sur un mot-clé sectoriel → activer le système d’alerte Google.', expected: 'correction ciblée' }],
    tests: [
      { label: 'Passage en Push / agrégateur RSS', stdin: 'cas:1', expected: '2' },
      { label: 'Épuration newsletters + bascule RSS', stdin: 'cas:2', expected: '1' },
      { label: 'Répartition d’équipe + complément Pull', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['2', '1', '3']),
    takeaway: 'Un dispositif durable évite la lassitude du Pull pur, maîtrise les newsletters, répartit les rôles en équipe et associe Push régulier et Pull ciblé.'
  }),

  /* ---------- 6. Autonome : cas projet complet en équipe (p. 27) ---------- */
  entry({
    id: 'vt3-c3-e9',
    position: 6,
    title: 'Déployer le dispositif collectif de veille pour un forum IA et sa reconduction à deux ans',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.dispositif-projet', 'concept.pull-push', 'concept.flux-rss', 'concept.newsletters-alertes'],
      format: 'Grille de mise en place de projet (3 cas)',
      context: 'Vous appliquez le cas de synthèse de la page 27 : une équipe de 6 personnes doit représenter son établissement à un forum sur les innovations IA, présenter une innovation récente à des lycéens en filière informatique et préparer le prochain séminaire prévu dans 2 ans.',
      given: 'Cas 1 : quatre phases de déploiement du dispositif collectif à remettre dans l’ordre logique de la méthodologie (p. 14–27).\nCas 2 : organisation des rôles de l’équipe de 6 personnes et architecture d’outils pour tenir sur les 2 ans.\nCas 3 : choix du mode de capitalisation et de restitution adapté aux lycéens comme à la préparation de la prochaine édition.',
      expected: 'Cas 1 : ordonnez les quatre phases du projet. Cas 2 et Cas 3 : sélectionnez la conception la plus rigoureuse.',
      example: 'Exemple voisin (non évalué) : pour un événement biennal, le dispositif doit couvrir à la fois l’échéance courte et la continuité d’équipe entre deux éditions.',
      success: 'Ordre exact des quatre phases au cas 1 et deux choix complets et cohérents aux cas 2 et 3.',
      hints: [
        'Relisez l’enchaînement du cycle méthodologique (p. 14) pour vérifier quelle phase lance le projet et laquelle le conclut.',
        'Vérifiez si une méthode unique ou un travail individuel suffit pour assurer à la fois une présentation ciblée et deux années de continuité (p. 22, 27).',
        'Pensez aux deux publics distincts du cas p. 27 (lycéens au forum immédiat et préparation de la prochaine édition) et aux principes des pages 18–19.'
      ]
    },
    starter: grid('vt3-c3-e9', 'Dispositif collectif — projet forum IA (p. 27)', [
      {
        label: 'Ordonner les quatre phases de mise en place du dispositif collectif',
        data: ['Placez les quatre étapes du projet dans leur ordre méthodologique exact.'],
        widget: 'order ' + JSON.stringify({
          items: [
            'Trier, stocker et synthétiser les analyses sur une plateforme collaborative (knowledge management)',
            'Documenter les objectifs (forum immédiat + séminaire dans 2 ans) et répartir les rôles des 6 membres',
            'Restituer une présentation claire aux lycéens et diffuser les synthèses périodiques pour préparer l’édition à 2 ans',
            'Baliser les sources pertinentes et configurer la collecte mixte Pull (innovation ciblée) + Push (RSS, alertes Google, newsletters, réseaux sociaux)'
          ]
        })
      },
      {
        label: 'Organisation de l’équipe de 6 personnes et outillage sur 2 ans',
        data: ['Quelle organisation garantit à la fois la qualité de la présentation actuelle et la continuité de la veille pendant deux ans ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Confier à un seul membre toutes les recherches manuelles en Pull un mois avant chaque forum',
            'Répartir les rôles des 6 membres et combiner Pull ciblé avec un socle Push sur deux ans',
            'Suivre uniquement deux réseaux sociaux ludiques sans documenter d’objectifs ni de rôles'
          ]
        })
      },
      {
        label: 'Capitalisation sur 2 ans et restitution aux publics (p. 18–19, 27)',
        data: ['Comment assurer que le travail accumulé profite aux lycéens dès cette année et reste exploitable pour le prochain séminaire dans deux ans ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Conserver les articles téléchargés en vrac sur les postes personnels sans synthèse commune',
            'Distribuer les dépôts de brevets bruts aux lycéens sans aucune présentation pédagogique',
            'Capitaliser en outil collaboratif (KM), adapter l’exposé aux lycéens et planifier les suivis'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Projet biennal : articuler échéance immédiate et suivi dans la durée.', expected: 'ordre et choix cohérents' }],
    tests: [
      { label: 'Ordre des quatre phases du projet collectif', stdin: 'cas:1', expected: '2,4,1,3' },
      { label: 'Répartition des 6 membres et combinaison Pull/Push', stdin: 'cas:2', expected: '2' },
      { label: 'Capitalisation KM et restitution adaptée', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['2,4,1,3', '2', '3']),
    takeaway: 'Un dispositif collectif durable relie objectifs écrits, répartition d’équipe, collecte mixte Pull/Push, capitalisation en knowledge management et restitution adaptée à chaque public.'
  })
];

module.exports = exercises;
