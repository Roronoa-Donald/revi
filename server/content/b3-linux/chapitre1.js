'use strict';

/**
 * Chapitre 1 de « Linux B3 — Gestion des utilisateurs et des groupes » au gabarit V2 (Vague 2).
 * Support unique : COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx (Diapos 1 à 10 et 14).
 *
 * Noms réservés aux exemples résolus de ce chapitre (absents des exercices lx3-c1-e4..e10) :
 * claire, julien, marc, bruno, sophie, compta, logistique, 1620, 1012, 2027-06-24, srv-demo.
 */

const exercises = require('./chapitre1-exercices');

const chapter = {
  template: 2,
  n: 1,
  free: true,
  title: 'Comptes utilisateurs, groupes et fichiers système',
  short: 'Comptes & Groupes',
  toc: 'Isolation, traçabilité par UID et sécurité par défaut (www-data), création et modification de comptes (useradd, usermod), groupes primaires et secondaires (groupadd, groupdel, id, groups), lecture de /etc/passwd, /etc/shadow et getent passwd.',
  time: '≈ 2 h 15 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Sur un serveur Linux en production, plusieurs personnes et plusieurs services (web, sauvegardes, administration) cohabitent sur la même machine. ' +
      'Si tout le monde partageait le même compte ou travaillait en <code>root</code>, une simple erreur de commande ou une faille applicative compromettrait l’ensemble du système (Diapos 1 à 3).</p>' +
      '<p>Ce premier chapitre pose les fondations du support <em>Gestion des utilisateurs - L3</em> : pourquoi séparer les comptes, comment créer et modifier des utilisateurs et des groupes, et où Linux enregistre ces informations dans <code>/etc/passwd</code>, <code>/etc/shadow</code> et <code>/etc/group</code>.</p>',
    prereqs: [
      { ref: 'Linux B1', notion: 'cmd.sudo', text: 'Savoir lancer une commande d’administration avec <code>sudo</code> et lire un fichier texte ou un dossier avec <code>cat</code> et <code>ls</code>.' }
    ]
  },

  objectives: [
    { text: '<strong>justifier</strong> la gestion des utilisateurs par ses trois objectifs : isolation des tâches, traçabilité par UID/journaux et sécurité par défaut via un compte dédié comme <code>www-data</code> (Diapos 2 et 3) ;', covers: ['q1', 'q2', 'q3', 'lx3-c1-e4'] },
    { text: '<strong>créer et modifier</strong> un compte avec <code>useradd -m -s -c</code>, <code>usermod -aG</code> et <code>usermod -e</code> en décrivant les fichiers mis à jour en coulisses (Diapos 4, 5 et 6) ;', covers: ['q4', 'q5', 'q6', 'q7', 'lx3-c1-e7', 'lx3-c1-e8', 'lx3-c1-e9', 'lx3-c1-e10'] },
    { text: '<strong>distinguer</strong> groupe primaire et groupes secondaires, et administrer les groupes avec <code>groupadd -g</code>, <code>groupdel</code>, <code>id</code> et <code>groups</code> (Diapos 7 et 8) ;', covers: ['q8', 'q9', 'lx3-c1-e6', 'lx3-c1-e8', 'lx3-c1-e9'] },
    { text: '<strong>décoder</strong> les sept champs de <code>/etc/passwd</code>, les neuf champs de <code>/etc/shadow</code> et consulter les comptes via <code>getent passwd</code> (Diapos 9, 10 et 14).', covers: ['q10', 'q11', 'q12', 'lx3-c1-e5', 'lx3-c1-e6'] }
  ],

  blocks: [
    {
      title: 'Pourquoi gérer les utilisateurs : isolation, traçabilité et sécurité par défaut',
      notions: ['concept.isolation', 'concept.tracabilite', 'concept.securite-defaut'],
      explanation:
        '<p>La gestion des utilisateurs répond à trois exigences opérationnelles (Diapos 1 à 3) :</p>' +
        '<ul>' +
        '  <li><strong>Isolation des tâches (Diapo 2)</strong> : chaque utilisateur dispose de son propre environnement, de ses fichiers et de ses processus. Une erreur humaine ou la compromission d’un compte ne se propage pas automatiquement au reste du système.</li>' +
        '  <li><strong>Traçabilité (Diapo 2)</strong> : toute action (connexion, modification, exécution) est rattachée à un <strong>UID</strong> (<em>User ID</em>). Les journaux système — <code>/var/log/auth.log</code> et <code>journalctl</code> — permettent de savoir exactement qui a fait quoi et quand.</li>' +
        '  <li><strong>Sécurité par défaut (Diapo 3)</strong> : un service exposé sur le réseau, par exemple le serveur web Apache, tourne sous un compte dédié non privilégié (<code>www-data</code>). Même si l’application web est piratée, l’attaquant reste confiné à ce compte et n’obtient pas l’accès <code>root</code>.</li>' +
        '</ul>',
      analogy:
        'un immeuble de bureaux équipé de badges individuels. Chaque service occupe des locaux fermés (isolation), chaque passage de badge est horodaté dans le registre d’entrée (traçabilité par UID dans les logs) et l’agent d’accueil ne porte jamais le passe-partout général de la direction (sécurité par défaut).',
      worked: {
        title: 'analyser un incident sur un serveur web partagé',
        steps: [
          { label: 'Vérifier le confinement du service', before: 'service HTTP compromis sur srv-demo', after: 'le démon tourne sous un compte dédié sans privilèges root' },
          { label: 'Identifier l’auteur d’une connexion', before: 'claire se connecte à 09h18', after: 'son UID est consigné dans /var/log/auth.log et journalctl' },
          { label: 'Limiter l’impact sur les autres équipes', before: 'erreur de suppression dans /home/claire', after: 'les fichiers de julien dans /home/julien restent intacts grâce à l’isolation' }
        ]
      },
      pitfall: {
        symptom: 'Un administrateur laisse tous les services et toute l’équipe travailler directement sous <code>root</code> pour « gagner du temps ».',
        correction: 'Sous <code>root</code>, on perd simultanément les trois garanties : plus d’isolation entre tâches, plus de traçabilité nominative et compromission totale au moindre service piraté.',
        source: 'Diapos 2 et 3 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        'Trois verbes résument les trois piliers : <strong>séparer</strong> (isolation des fichiers et processus), <strong>numéroter</strong> (traçabilité par UID dans <code>/var/log/auth.log</code> et <code>journalctl</code>), <strong>confiner</strong> (service web sous <code>www-data</code>, jamais <code>root</code>).',
      practice: ['lx3-c1-e4']
    },
    {
      title: 'Créer et modifier un compte : useradd, usermod et effets en coulisses',
      notions: ['cmd.sudo', 'cmd.cat', 'cmd.ls', 'cmd.useradd', 'opt.useradd-m', 'opt.useradd-s', 'opt.useradd-c', 'opt.useradd-g', 'cmd.usermod', 'opt.usermod-a', 'opt.usermod-G', 'opt.usermod-aG', 'opt.usermod-e'],
      explanation:
        '<p>La création d’un compte utilisateur interactif s’effectue en administrateur (<code>sudo</code>) avec <code>useradd</code> (Diapo 4) :</p>' +
        '<pre>sudo useradd -m -s /bin/bash -c "Claire Morel" claire</pre>' +
        '<ul>' +
        '  <li><code>-m</code> : crée automatiquement le répertoire personnel (<code>/home/claire</code>) ;</li>' +
        '  <li><code>-s /bin/bash</code> : définit un shell interactif ;</li>' +
        '  <li><code>-c "Claire Morel"</code> : renseigne le champ commentaire (nom complet).</li>' +
        '</ul>' +
        '<p><strong>En coulisses (Diapo 6)</strong> : <code>useradd</code> met à jour automatiquement les trois fichiers système <code>/etc/passwd</code>, <code>/etc/shadow</code> et <code>/etc/group</code>. ' +
        'Sur la plupart des distributions, l’UID est attribué automatiquement à partir de <code>1000</code>, et le GID primaire prend le même numéro que l’UID (sauf si l’on impose un autre groupe primaire via <code>-g</code>). On contrôle la création d’un dossier avec <code>ls</code> ou un fichier avec <code>cat</code>.</p>' +
        '<p>Pour modifier un compte existant, on utilise <code>usermod</code> (Diapo 5) :</p>' +
        '<ul>' +
        '  <li><code>sudo usermod -aG compta claire</code> : l’option combinée <code>-aG</code> (<em>append + Groups</em>) <strong>ajoute</strong> le groupe secondaire sans supprimer ceux auxquels l’utilisateur appartient déjà ;</li>' +
        '  <li><code>sudo usermod -e 2027-06-24 claire</code> : fixe une date d’expiration ferme du compte (format <code>AAAA-MM-JJ</code>), pratique pour un stagiaire ou un prestataire.</li>' +
        '</ul>' +
        '<p><em>Note sur le simulateur de ce cours</em> : les commandes <code>useradd</code> et <code>usermod</code> y mettent à jour <code>/etc/passwd</code>, <code>/etc/shadow</code> et <code>/etc/group</code> en mémoire (sans modification de la machine hôte).</p>',
      analogy:
        'ouvrir un dossier d’employé aux ressources humaines : un seul formulaire (<code>useradd</code>) renseigne en même temps l’annuaire interne (<code>/etc/passwd</code>), le registre sécurisé des badges (<code>/etc/shadow</code>) et la liste des équipes (<code>/etc/group</code>), puis <code>usermod -aG</code> ajoute une nouvelle équipe sans rayer les anciennes.',
      worked: {
        title: 'créer le compte julien et planifier son départ',
        steps: [
          { label: 'Créer le compte complet', before: 'aucun compte julien sur srv-demo', after: 'sudo useradd -m -s /bin/bash -c "Julien Moreau" julien' },
          { label: 'Ajouter un groupe sans écraser les autres', before: 'julien appartient déjà à compta', after: 'sudo usermod -aG logistique julien ajoute logistique et conserve compta' },
          { label: 'Fixer la fin de contrat', before: 'accès sans limite de durée', after: 'sudo usermod -e 2027-06-24 julien inscrit l’expiration dans /etc/shadow' }
        ]
      },
      pitfall: {
        symptom: 'Un administrateur tape <code>sudo usermod -G logistique julien</code> en oubliant le <code>-a</code>.',
        correction: 'Sans <code>-a</code>, <code>usermod -G</code> remplace toute la liste des groupes secondaires : <code>julien</code> perd immédiatement son appartenance à <code>compta</code> (ou à <code>sudo</code>). Toujours écrire <code>-aG</code>.',
        source: 'Diapo 5 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        'Pour <code>useradd</code>, chaque lettre est son initiale : <code>-m</code> <strong>m</strong>aison (dossier personnel), <code>-s</code> <strong>s</strong>hell, <code>-c</code> <strong>c</strong>ommentaire. Pour <code>usermod</code> : <code>-aG</code> = « <strong>a</strong>jouter au <strong>G</strong>roupe » et <code>-e</code> = « <strong>e</strong>xpiration ».',
      practice: ['lx3-c1-e7']
    },
    {
      title: 'Groupe primaire, groupes secondaires : groupadd, groupdel, id et groups',
      notions: ['concept.groupe-primaire', 'concept.groupe-secondaire', 'concept.group-fichier', 'cmd.groupadd', 'opt.groupadd-g', 'cmd.groupdel', 'cmd.id', 'cmd.groups'],
      explanation:
        '<p>Linux distingue exactement deux rôles pour les groupes (Diapo 7) :</p>' +
        '<ul>' +
        '  <li><strong>Groupe primaire</strong> : chaque utilisateur possède un seul groupe primaire, inscrit par son GID dans <code>/etc/passwd</code>.</li>' +
        '  <li><strong>Groupes secondaires</strong> : un utilisateur peut appartenir à plusieurs groupes supplémentaires (listés dans <code>/etc/group</code>) pour partager des ressources de projet.</li>' +
        '</ul>' +
        '<p>Quatre commandes permettent d’administrer et d’inspecter les groupes (Diapo 8) :</p>' +
        '<pre>sudo groupadd -g 1620 compta   # crée le groupe compta avec le GID personnalisé 1620\nsudo groupdel compta           # supprime le groupe (échoue si un utilisateur en dépend)\nid marc                        # affiche UID, GID primaire et tous les groupes secondaires\ngroups marc                    # liste uniquement les noms des groupes de marc</pre>',
      analogy:
        'dans un lycée technique, chaque élève appartient à une seule classe principale (le groupe primaire) mais peut participer à plusieurs clubs — robotique, journal, théâtre (les groupes secondaires) pour partager du matériel.',
      worked: {
        title: 'créer le groupe compta et contrôler les appartenances de marc',
        steps: [
          { label: 'Créer le groupe avec un GID fixé', before: 'groupe compta absent de /etc/group', after: 'sudo groupadd -g 1620 compta ajoute compta:x:1620:' },
          { label: 'Lire l’identité complète', before: 'id marc', after: 'uid=1012(marc) gid=1012(marc) groupes=1012(marc),1620(compta)' },
          { label: 'Lire la liste courte des groupes', before: 'groups marc', after: 'marc : marc compta' }
        ]
      },
      pitfall: {
        symptom: 'Une étudiante lance <code>sudo groupdel logistique</code> et s’étonne d’un refus alors que la ligne du groupe dans <code>/etc/group</code> n’affiche aucun membre après le dernier deux-points.',
        correction: 'Les membres dont <code>logistique</code> est le <strong>groupe primaire</strong> sont référencés par son GID dans <code>/etc/passwd</code>, pas dans la liste finale de <code>/etc/group</code>. Tant qu’un compte en dépend en primaire, <code>groupdel</code> échoue (Diapo 8).',
        source: 'Diapos 7 et 8 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        '<strong>1 primaire dans passwd, N secondaires dans group</strong> ; <code>id</code> donne les numéros et les noms, <code>groups</code> donne seulement les noms.',
      practice: ['lx3-c1-e8', 'lx3-c1-e9', 'lx3-c1-e10']
    },
    {
      title: 'Lire /etc/passwd et consulter les comptes avec getent passwd',
      notions: ['concept.passwd-fichier', 'concept.uid-gid', 'cmd.getent'],
      explanation:
        '<p>Le fichier <code>/etc/passwd</code> stocke la description publique de chaque compte sur une ligne découpée en <strong>sept champs</strong> séparés par le caractère <code>:</code> (Diapo 9) :</p>' +
        '<pre>login:x:UID:GID:commentaire:repertoire_personnel:shell\n\nclaire:x:1012:1012:Claire Morel:/home/claire:/bin/bash</pre>' +
        '<ol>' +
        '  <li><strong>login</strong> : identifiant de connexion (<code>claire</code>) ;</li>' +
        '  <li><strong>x</strong> : indicateur signalant que le mot de passe haché est déplacé dans <code>/etc/shadow</code> ;</li>' +
        '  <li><strong>UID</strong> : numéro unique de l’utilisateur (<code>0</code> pour <code>root</code>, à partir de <code>1000</code> par défaut pour les comptes humains, Diapo 6) ;</li>' +
        '  <li><strong>GID</strong> : numéro du groupe primaire (<code>1012</code>) ;</li>' +
        '  <li><strong>commentaire</strong> : nom complet ou description libre (<code>Claire Morel</code>) ;</li>' +
        '  <li><strong>répertoire personnel</strong> : dossier d’accueil (<code>/home/claire</code>) ;</li>' +
        '  <li><strong>shell</strong> : programme lancé à la connexion (<code>/bin/bash</code>, ou <code>/usr/sbin/nologin</code> pour un compte de service).</li>' +
        '</ol>' +
        '<p>Pour auditer les comptes ou rechercher une entrée précise sans ouvrir le fichier à la main, la bonne pratique consiste à utiliser <code>getent passwd</code> ou <code>getent passwd claire</code> (Diapo 14) : la commande interroge la base des comptes configurée sur le système.</p>',
      analogy:
        'l’annuaire public d’une université : chaque ligne contient toujours sept colonnes séparées par des cloisons fixes (<code>:</code>), visibles par tout le monde mais sans jamais révéler les codes confidentiels.',
      worked: {
        title: 'extraire et lire l’entrée de bruno avec getent passwd',
        steps: [
          { label: 'Interroger la base des comptes', before: 'getent passwd bruno', after: 'bruno:x:1012:1012:Bruno Vidal:/home/bruno:/bin/bash' },
          { label: 'Identifier les numéros', before: 'champs 3 et 4 : 1012:1012', after: 'UID = 1012 (compte humain ordinaire), GID primaire = 1012' },
          { label: 'Vérifier l’environnement', before: 'champs 6 et 7 : /home/bruno:/bin/bash', after: 'dossier personnel /home/bruno et shell interactif /bin/bash' }
        ]
      },
      pitfall: {
        symptom: 'Un élève modifie <code>/etc/passwd</code> directement dans un éditeur de texte pour changer un UID ou un shell.',
        correction: 'La Diapo 14 classe l’édition manuelle de <code>/etc/passwd</code> parmi les erreurs critiques à ne jamais commettre (risque de corruption du fichier et de blocage des connexions). Utilisez toujours <code>useradd</code>, <code>usermod</code> et <code>getent passwd</code>.',
        source: 'Diapo 14 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        'Sept champs en trois groupes : <strong>identité</strong> (<code>login:x</code>), <strong>numéros</strong> (<code>UID:GID</code>), puis <strong>profil</strong> (<code>commentaire:home:shell</code>).',
      practice: ['lx3-c1-e6']
    },
    {
      title: 'Lire /etc/shadow : empreinte, verrouillage et expiration',
      notions: ['concept.shadow-fichier'],
      explanation:
        '<p>Parce que <code>/etc/passwd</code> est lisible par tous les utilisateurs, les données sensibles liées aux mots de passe sont isolées dans <code>/etc/shadow</code>, lisible uniquement par <code>root</code> (et le groupe autorisé). Chaque ligne compte <strong>neuf champs</strong> séparés par <code>:</code> (Diapo 10) :</p>' +
        '<pre>login:empreinte:dernier_chg:min:max:avert:inact:expire:reserve\n\nsophie:$y$sel$hash:19850:0:75:7::20999:</pre>' +
        '<ul>' +
        '  <li><strong>Champ 1</strong> : login du compte ;</li>' +
        '  <li><strong>Champ 2</strong> : empreinte (hachage) du mot de passe, ou marqueur spécial : <code>*</code> (aucun mot de passe de connexion, courant sur un compte de service) ou préfixe <code>!</code> (mot de passe verrouillé) ;</li>' +
        '  <li><strong>Champ 3</strong> : date du dernier changement de mot de passe (nombre de jours depuis le 1er janvier 1970 ; la valeur <code>0</code> force le changement à la prochaine connexion) ;</li>' +
        '  <li><strong>Champs 4 à 7</strong> : règles de durée (âge minimal, âge maximal en jours, délai d’avertissement avant expiration, délai d’inactivité) ;</li>' +
        '  <li><strong>Champ 8</strong> : date d’expiration absolue du compte (en jours depuis le 1er janvier 1970, modifiée par <code>usermod -e</code>) ;</li>' +
        '  <li><strong>Champ 9</strong> : champ réservé (laissé vide).</li>' +
        '</ul>' +
        '<p>Les outils dédiés aux politiques de mots de passe (expiration périodique, verrouillage et complexité) seront étudiés en détail au chapitre 2 (Diapo 12).</p>',
      analogy:
        'le coffre-fort du responsable sécurité : il contient la même liste de noms que l’annuaire public, mais à la place des bureaux il conserve les empreintes des clés, les serrures condamnées (<code>!</code>) et les dates de validité des badges.',
      worked: {
        title: 'interpréter les champs critiques d’une ligne /etc/shadow',
        steps: [
          { label: 'Repérer un verrouillage', before: 'sophie:!$y$sel$hash:19850:0:75:7::20999:', after: 'le « ! » en début de 2e champ verrouille le mot de passe' },
          { label: 'Lire la validité maximale', before: '5e champ = 75', after: 'le mot de passe expire au bout de 75 jours' },
          { label: 'Repérer la fin de compte', before: '8e champ = 20999', after: 'date absolue d’expiration du compte en jours depuis l’origine Unix' }
        ]
      },
      pitfall: {
        symptom: 'Un étudiant pense que le champ <code>x</code> de <code>/etc/passwd</code> signifie que le mot de passe est désactivé.',
        correction: 'Le <code>x</code> dans <code>/etc/passwd</code> renvoie simplement vers <code>/etc/shadow</code>. C’est dans le deuxième champ de <code>/etc/shadow</code> qu’un <code>!</code> indique un verrouillage ou qu’un <code>*</code> indique l’absence de connexion par mot de passe.',
        source: 'Diapos 9 et 10 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        '<strong>7 dans passwd, 9 dans shadow</strong> ; dans shadow, <strong>2 = secret/verrou (!)</strong>, <strong>3 = dernier changement</strong>, <strong>5 = max jours</strong>, <strong>8 = expiration du compte</strong>.',
      practice: ['lx3-c1-e5']
    }
  ],

  memo: {
    items: [
      { term: 'Trois piliers (Diapos 2–3)', line: 'Isolation des tâches · traçabilité par UID (/var/log/auth.log, journalctl) · sécurité par défaut (service web sous www-data, jamais root).', example: 'Apache → www-data' },
      { term: 'useradd & usermod (Diapos 4–6)', line: 'useradd -m -s -c crée dossier, shell et commentaire (met à jour passwd, shadow, group ; UID ≥ 1000). usermod -aG ajoute un groupe ; -e fixe l’expiration.', example: 'sudo useradd -m -s /bin/bash -c "Claire Morel" claire' },
      { term: 'Groupes (Diapos 7–8)', line: '1 groupe primaire (/etc/passwd) + N groupes secondaires (/etc/group). groupadd -g, groupdel, id (UID+GID+groupes), groups (noms seuls).', example: 'sudo groupadd -g 1620 compta && id marc' },
      { term: '/etc/passwd & getent (Diapos 9, 14)', line: '7 champs publics séparés par « : » : login:x:UID:GID:commentaire:home:shell. Auditer via getent passwd.', example: 'getent passwd bruno' },
      { term: '/etc/shadow (Diapo 10)', line: '9 champs protégés : empreinte (ou verrou ! / *), dernier changement, min, max, avert, inact, expiration absolue, réservé.', example: 'sophie:!$y$...:19850:0:75:7::20999:' }
    ],
    pitfalls: [
      'Oublier -a dans usermod -G remplace toute la liste des groupes secondaires existants : toujours écrire usermod -aG.',
      'groupdel échoue tant qu’au moins un compte dépend encore du groupe comme groupe primaire dans /etc/passwd.',
      'Le « x » de /etc/passwd renvoie à /etc/shadow ; le verrouillage « ! » se lit dans le 2e champ de /etc/shadow.',
      'Ne jamais éditer /etc/passwd à la main (risque de corruption, Diapo 14) : utiliser useradd, usermod et getent passwd.'
    ]
  },

  questions: [
    {
      stem: 'Quel avantage apporte l’isolation des tâches dans la gestion des utilisateurs Linux (Diapo 2) ?',
      opts: [
        'Chaque compte possède ses propres fichiers et processus, ce qui isole les erreurs et les failles.',
        'Tous les utilisateurs partagent un dossier unique afin d’éviter toute gestion de permissions.',
        'Le noyau désactive automatiquement les journaux d’authentification pour accélérer les connexions.',
        'Un utilisateur ordinaire peut modifier directement les processus de ses collègues sans autorisation.'
      ],
      answer: 0,
      exp: 'L’isolation des tâches sépare l’environnement, les fichiers et les processus de chaque utilisateur (Diapo 2).',
      refutations: {
        '1': 'Faux : un dossier partagé sans séparation détruit précisément le principe d’isolation entre comptes.',
        '2': 'Faux : les journaux d’authentification servent à la traçabilité et ne sont pas désactivés par l’isolation.',
        '3': 'Faux : l’isolation empêche justement un compte ordinaire d’agir sur les processus des autres comptes.'
      },
      notions: ['concept.isolation']
    },
    {
      stem: 'Quels outils le support cite-t-il pour assurer la traçabilité des actions liées à un UID (Diapo 2) ?',
      opts: [
        'Les fichiers /etc/passwd et /etc/group consultés avec la commande ls.',
        'Les dossiers /home et /root vérifiés manuellement après chaque session.',
        'Les journaux /var/log/auth.log et la commande journalctl.',
        'Deux fichiers de comptes (/etc/shadow et /etc/group) lus au démarrage.'
      ],
      answer: 2,
      exp: 'Toute action est liée à un UID et retracée via /var/log/auth.log et journalctl (Diapo 2).',
      refutations: {
        '0': 'Faux : ces deux fichiers décrivent les comptes et les groupes mais n’enregistrent pas l’historique des actions.',
        '1': 'Faux : les répertoires personnels stockent des fichiers utilisateur, pas les journaux d’audit système.',
        '3': 'Faux : /etc/shadow et /etc/group décrivent les comptes et groupes, sans enregistrer les connexions ni les actions.'
      },
      notions: ['concept.tracabilite']
    },
    {
      stem: 'Pourquoi faire tourner le serveur web Apache sous le compte dédié www-data (Diapo 3) ?',
      opts: [
        'Pour permettre au service web de modifier librement /etc/shadow lors des mises à jour.',
        'Pour confiner une éventuelle compromission du service sans donner accès au compte root.',
        'Pour autoriser les visiteurs du site à ouvrir un shell interactif en tant que root.',
        'Pour supprimer l’obligation d’attribuer un UID numérique aux processus du serveur.'
      ],
      answer: 1,
      exp: 'Par sécurité par défaut, même si le service web est piraté, l’attaquant reste sous www-data et n’obtient pas root (Diapo 3).',
      refutations: {
        '0': 'Faux : un compte de service non privilégié n’a précisément aucun droit de lecture ou d’écriture sur /etc/shadow.',
        '2': 'Faux : ouvrir un shell root à des visiteurs serait l’inverse exact de la sécurité par défaut.',
        '3': 'Faux : sous Linux, tout processus — y compris un service dédié — s’exécute toujours avec un UID numérique.'
      },
      notions: ['concept.securite-defaut']
    },
    {
      stem: 'Que produit l’option -m dans la commande sudo useradd -m -s /bin/bash -c "Nom" login (Diapo 4) ?',
      opts: [
        'Elle ajoute automatiquement le nouveau compte dans le groupe administrateur sudo.',
        'Elle définit le mot de passe initial identique au nom de connexion choisi.',
        'Elle empêche la création du groupe primaire tant que root n’intervient pas.',
        'Elle crée automatiquement le répertoire personnel du compte sous /home/login.'
      ],
      answer: 3,
      exp: 'L’option -m crée le répertoire personnel du nouvel utilisateur (Diapo 4).',
      refutations: {
        '0': 'Faux : l’ajout à un groupe secondaire se fait avec usermod -aG, jamais avec -m.',
        '1': 'Faux : useradd -m ne génère aucun mot de passe par défaut égal au login.',
        '2': 'Faux : useradd crée automatiquement un groupe primaire de même numéro que l’UID sauf si -g précise autre chose.'
      },
      notions: ['cmd.useradd', 'opt.useradd-m', 'opt.useradd-s', 'opt.useradd-c']
    },
    {
      stem: 'Quels fichiers système useradd met-il à jour automatiquement en coulisses (Diapo 6) ?',
      opts: [
        'Les trois fichiers /etc/passwd, /etc/shadow et /etc/group.',
        'Uniquement /etc/passwd, les deux autres devant être édités à la main.',
        'Seulement /var/log/auth.log et /home pour déclarer le nouvel UID.',
        'Deux fichiers (/etc/group et /var/log/auth.log) afin d’ouvrir le login.'
      ],
      answer: 0,
      exp: 'useradd édite automatiquement /etc/passwd, /etc/shadow et /etc/group (Diapo 6).',
      refutations: {
        '1': 'Faux : éditer à la main /etc/shadow ou /etc/group après useradd est inutile et risqué.',
        '2': 'Faux : useradd met à jour les trois fichiers de comptes dans /etc, pas uniquement le journal auth.log.',
        '3': 'Faux : sans mise à jour de /etc/passwd et /etc/shadow, le compte n’existerait pas.'
      },
      notions: ['cmd.useradd', 'concept.passwd-fichier', 'concept.shadow-fichier', 'concept.group-fichier']
    },
    {
      stem: 'Quel risque comporte la commande sudo usermod -G dev utilisateur sans l’option -a (Diapo 5) ?',
      opts: [
        'Elle supprime définitivement le compte utilisateur et son répertoire personnel.',
        'Elle change l’UID de l’utilisateur en 1000 et écrase son shell de connexion.',
        'Elle provoque toujours une erreur de syntaxe car -G exige obligatoirement -e.',
        'Elle remplace tous les groupes secondaires existants de l’utilisateur par dev seul.'
      ],
      answer: 3,
      exp: 'Sans -a (append), -G écrase la liste des groupes secondaires existants au lieu d’y ajouter dev (Diapo 5).',
      refutations: {
        '0': 'Faux : usermod modifie un compte existant et ne supprime jamais un compte ni son dossier personnel.',
        '1': 'Faux : l’option -G ne modifie ni l’UID ni le shell de connexion du compte.',
        '2': 'Faux : usermod -G seul est syntaxiquement valide, c’est justement pourquoi l’oubli de -a est piégeux.'
      },
      notions: ['cmd.usermod', 'opt.usermod-aG', 'opt.usermod-G']
    },
    {
      stem: 'Quelle commande fixe une date d’expiration ferme sur un compte utilisateur existant (Diapo 5) ?',
      opts: [
        'sudo groupadd -g 2027-06-24 utilisateur',
        'sudo usermod -e 2027-06-24 utilisateur',
        'sudo useradd -c 2027-06-24 utilisateur',
        'sudo id -e 2027-06-24 utilisateur'
      ],
      answer: 1,
      exp: 'usermod -e AAAA-MM-JJ programme l’expiration du compte à une date fixe (Diapo 5).',
      refutations: {
        '0': 'Faux : groupadd -g attend un GID numérique pour créer un groupe, pas une date d’expiration.',
        '2': 'Faux : useradd -c crée un nouveau compte avec un commentaire textuel, pas une expiration sur un compte existant.',
        '3': 'Faux : la commande id est en lecture seule et ne modifie jamais la date d’expiration d’un compte.'
      },
      notions: ['cmd.usermod', 'opt.usermod-e']
    },
    {
      stem: 'Dans quel cas la commande sudo groupdel equipe échoue-t-elle (Diapo 8) ?',
      opts: [
        'Dès que le groupe ne possède pas encore de répertoire dédié dans /home.',
        'Lorsque le GID du groupe a été choisi manuellement avec groupadd -g.',
        'Quand au moins un utilisateur en dépend encore comme groupe primaire.',
        'Si le groupe contient moins de deux membres secondaires dans /etc/group.'
      ],
      answer: 2,
      exp: 'groupdel échoue tant que des utilisateurs dépendent de ce groupe comme groupe primaire (Diapo 8).',
      refutations: {
        '0': 'Faux : un groupe n’a besoin d’aucun dossier dans /home pour être créé ou supprimé.',
        '1': 'Faux : un groupe créé avec un GID personnalisé peut tout à fait être supprimé s’il n’a plus de dépendance primaire.',
        '3': 'Faux : un groupe vide sans membre primaire se supprime sans erreur avec groupdel.'
      },
      notions: ['cmd.groupdel', 'concept.groupe-primaire']
    },
    {
      stem: 'Quelle différence existe-t-il entre les commandes id utilisateur et groups utilisateur (Diapo 8) ?',
      opts: [
        'id affiche UID, GID primaire et groupes secondaires ; groups liste uniquement les noms des groupes.',
        'groups affiche le contenu complet de /etc/shadow ; id n’affiche que le shell de connexion.',
        'id modifie le groupe primaire du compte ; groups crée un nouveau groupe secondaire.',
        'groups fonctionne uniquement en root ; id ne fonctionne que pour les comptes système.'
      ],
      answer: 0,
      exp: 'id affiche UID, GID primaire et groupes secondaires avec leurs numéros, tandis que groups affiche uniquement les groupes (Diapo 8).',
      refutations: {
        '1': 'Faux : aucune de ces deux commandes ne lit /etc/shadow ni n’affiche le shell de connexion.',
        '2': 'Faux : id et groups sont toutes deux des commandes de consultation en lecture seule.',
        '3': 'Faux : un utilisateur ordinaire peut lancer id et groups sur son propre compte ou un autre login.'
      },
      notions: ['cmd.id', 'cmd.groups', 'concept.groupe-secondaire']
    },
    {
      stem: 'Dans une ligne de /etc/passwd, que représente le quatrième champ séparé par deux-points (Diapo 9) ?',
      opts: [
        'Le répertoire personnel créé par l’option -m lors de useradd.',
        'Le nom complet saisi dans le commentaire de l’utilisateur.',
        'Le GID numérique du groupe primaire rattaché au compte.',
        'La date d’expiration du mot de passe en jours depuis 1970.'
      ],
      answer: 2,
      exp: 'Les sept champs de /etc/passwd sont login:x:UID:GID:commentaire:home:shell ; le 4e est le GID primaire (Diapo 9).',
      refutations: {
        '0': 'Faux : le répertoire personnel est placé en sixième position, juste avant le shell.',
        '1': 'Faux : le commentaire occupe la cinquième position, après le GID primaire.',
        '3': 'Faux : les dates d’expiration figurent dans /etc/shadow, jamais dans /etc/passwd.'
      },
      notions: ['concept.passwd-fichier', 'concept.uid-gid', 'concept.groupe-primaire']
    },
    {
      stem: 'Que signifie un point d’exclamation (!) placé au début du deuxième champ de /etc/shadow (Diapo 10) ?',
      opts: [
        'Un accès administrateur immédiat sans mot de passe est accordé au compte.',
        'Le mot de passe du compte est verrouillé et ne permet plus la connexion.',
        'La chaîne est stockée en clair et sera chiffrée au prochain redémarrage.',
        'Son entrée vient d’être retirée de /etc/passwd mais reste dans /etc/group.'
      ],
      answer: 1,
      exp: 'Un « ! » en tête du champ empreinte dans /etc/shadow verrouille le mot de passe du compte (Diapo 10).',
      refutations: {
        '0': 'Faux : les droits administrateurs passent par sudo et le groupe dédié, jamais par le symbole « ! » dans /etc/shadow.',
        '2': 'Faux : Linux ne stocke jamais un mot de passe en clair avec un préfixe « ! » dans /etc/shadow.',
        '3': 'Faux : un compte verrouillé reste bien présent dans /etc/passwd et conserve ses fichiers.'
      },
      notions: ['concept.shadow-fichier']
    },
    {
      stem: 'Quelle pratique recommandée permet de lister ou vérifier proprement les comptes sans éditer /etc/passwd à la main (Diapo 14) ?',
      opts: [
        'Ouvrir /etc/passwd dans un éditeur et supprimer manuellement les lignes anciennes.',
        'Copier /etc/shadow dans /home pour permettre à chaque utilisateur de le lire.',
        'Attribuer le même UID 1000 à tous les développeurs pour simplifier les fichiers.',
        'Interroger la base des comptes avec la commande getent passwd.'
      ],
      answer: 3,
      exp: 'La Diapo 14 recommande getent passwd pour auditer les comptes et interdit d’éditer /etc/passwd à la main.',
      refutations: {
        '0': 'Faux : éditer /etc/passwd à la main risque de corrompre la base des comptes (Diapo 14).',
        '1': 'Faux : rendre /etc/shadow lisible exposerait les empreintes de mots de passe de tous les comptes.',
        '2': 'Faux : partager le même UID casserait l’isolation des fichiers et toute traçabilité nominative.'
      },
      notions: ['cmd.getent', 'concept.passwd-fichier']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Relisez les blocs 1 à 5 en vérifiant les trois piliers (Diapos 2–3) et la structure de /etc/passwd et /etc/shadow (Diapos 9–10).' },
    { cls: 'mid', text: '50–69 % — Revoyez la différence entre groupe primaire et secondaires ainsi que les options -m/-s/-c de useradd et -aG/-e de usermod.' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez les cas d’échec de groupdel et la lecture exacte de chaque champ de /etc/shadow.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise : passez au chapitre 2, « Permissions, propriété et politique de mots de passe ».' }
  ],

  flashcards: [
    { q: 'Quels sont les trois objectifs de la gestion des utilisateurs sous Linux (Diapos 2 et 3) ?', a: 'Isolation des tâches, traçabilité (UID + /var/log/auth.log / journalctl) et sécurité par défaut (service sous compte dédié comme www-data, jamais root).' },
    { q: 'Que font les options -m, -s et -c de useradd (Diapo 4) ?', a: '-m crée le répertoire personnel (/home/login), -s choisit le shell (/bin/bash), -c renseigne le commentaire (nom complet).' },
    { q: 'Pourquoi faut-il toujours écrire usermod -aG et non usermod -G seul (Diapo 5) ?', a: 'Parce que -a (append) ajoute le groupe secondaire sans supprimer les groupes secondaires existants du compte.' },
    { q: 'Quelle est la différence entre groupe primaire et groupes secondaires (Diapo 7) ?', a: 'Un compte a un seul groupe primaire (GID stocké dans /etc/passwd) et peut appartenir à plusieurs groupes secondaires pour partager des ressources.' },
    { q: 'Quels sont les 7 champs d’une ligne de /etc/passwd (Diapo 9) ?', a: 'login:x:UID:GID:commentaire:répertoire_personnel:shell.' },
    { q: 'À quoi sert /etc/shadow et combien de champs comporte chaque ligne (Diapo 10) ?', a: 'Protégé en lecture, il contient sur 9 champs l’empreinte du mot de passe (ou le verrou !), les dates de validité et l’expiration du compte.' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
