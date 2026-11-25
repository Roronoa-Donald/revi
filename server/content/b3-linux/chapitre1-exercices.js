'use strict';

/**
 * Exercices du chapitre 1 de « Linux B3 — Gestion des utilisateurs et des groupes » (Vague 2).
 * Support unique : COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx (Diapos 1 à 10 et 14).
 *
 * Identifiants : lx3-c1-e4 à lx3-c1-e10 (les anciens identifiants lx3-c1-e1..e3 des ateliers non sourcés sont retirés dans aliases.js).
 * Formats : « analyse » (grilles à saisie / association / menu) et « shell-sim » (terminal simulé en mémoire ; aucune commande root exécutée sur l'hôte).
 *
 * Noms réservés aux exemples résolus du chapitre (jamais réutilisés ici) : claire, julien, marc, bruno, sophie, compta, logistique, 1620, 1012, 2027-06-30.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 1);

const dir = { type: 'dir' };
const text = (content) => ({ type: 'file', content });

const SYSTEM = {
  '/': dir, '/bin': dir, '/etc': dir, '/home': dir, '/root': dir, '/tmp': dir, '/usr': dir, '/var': dir
};

const machine = (fs, extra) => ({ user: 'nadia', host: 'noeud-a', fs: { ...SYSTEM, ...fs }, tilde: true, ...extra });

const TERMINAL_STARTER = (lines) => [
  '# Terminal simulé : une commande par ligne ; lancez pour observer la sortie.',
  '# Commandes autorisées : indiquées dans l’énoncé.'
].concat(lines || []).join('\n') + '\n';

const ROOT_P = 'root:x:0:0:root:/root:/bin/bash\n';
const WWW_P = 'www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\n';
const NADIA_P = 'nadia:x:1000:1000:Nadia Koffi:/home/nadia:/bin/bash\n';
const ROOT_S = 'root:*:19500:0:99999:7:::\n';
const WWW_S = 'www-data:*:19500:0:99999:7:::\n';
const NADIA_S = 'nadia:$y$sel$hashnadia:19810:0:99999:7:::\n';

// Machines e6 : getent passwd, id, groups
const PASSWD_E6 = ROOT_P + WWW_P + NADIA_P + 'youssef:x:1042:1042:Youssef Bari:/home/youssef:/bin/bash\n';
const GROUP_E6 = 'root:x:0:\nwww-data:x:33:\nsudo:x:27:nadia\nnadia:x:1000:\nyoussef:x:1042:\nfrontend:x:1740:nadia,youssef\n';
const M_E6 = machine({
  '/home/nadia': dir, '/home/youssef': dir,
  '/etc/passwd': text(PASSWD_E6), '/etc/group': text(GROUP_E6)
}, { host: 'srv-u1', allow: ['getent', 'id', 'groups'] });

const PASSWD_E6_B = ROOT_P + WWW_P + NADIA_P + 'youssef:x:1042:1042:Youssef Bari:/home/youssef:/bin/bash\n';
const GROUP_E6_B = 'root:x:0:\nwww-data:x:33:\nsudo:x:27:nadia\nnadia:x:1000:\nyoussef:x:1042:\nfrontend:x:1740:youssef\nqualite:x:1750:youssef\n';
const M_E6_B = machine({
  '/home/nadia': dir, '/home/youssef': dir,
  '/etc/passwd': text(PASSWD_E6_B), '/etc/group': text(GROUP_E6_B)
}, { host: 'srv-u2', allow: ['getent', 'id', 'groups'] });

// Machines e7 : sudo useradd -m -s /bin/bash -c "Salma Diallo" salma
const PASSWD_E7 = ROOT_P + WWW_P + NADIA_P;
const SHADOW_E7 = ROOT_S + WWW_S + NADIA_S;
const GROUP_E7 = 'root:x:0:\nwww-data:x:33:\nsudo:x:27:nadia\nnadia:x:1000:\n';
const M_E7 = machine({
  '/home/nadia': dir,
  '/etc/passwd': text(PASSWD_E7), '/etc/shadow': text(SHADOW_E7), '/etc/group': text(GROUP_E7)
}, { host: 'noeud-dev', allow: ['sudo', 'useradd', 'cat', 'ls'] });

const PASSWD_E7_B = ROOT_P + WWW_P + NADIA_P + 'hugo:x:1055:1055:Hugo Tetteh:/home/hugo:/bin/bash\n';
const SHADOW_E7_B = ROOT_S + WWW_S + NADIA_S + 'hugo:$y$sel$hashhugo:19815:0:99999:7:::\n';
const GROUP_E7_B = 'root:x:0:\nwww-data:x:33:\nsudo:x:27:nadia\nnadia:x:1000:\nhugo:x:1055:\n';
const M_E7_B = machine({
  '/home/nadia': dir, '/home/hugo': dir,
  '/etc/passwd': text(PASSWD_E7_B), '/etc/shadow': text(SHADOW_E7_B), '/etc/group': text(GROUP_E7_B)
}, { host: 'noeud-prod', allow: ['sudo', 'useradd', 'cat', 'ls'] });

// Machines e8 : sudo groupadd -g 1740 design + sudo usermod -aG design karim + sudo usermod -e 2026-11-15 karim
const PASSWD_E8 = ROOT_P + NADIA_P + 'karim:x:1044:1044:Karim Ndiaye:/home/karim:/bin/bash\n';
const SHADOW_E8 = ROOT_S + NADIA_S + 'karim:$y$sel$hashkarim:19820:0:99999:7:::\n';
const GROUP_E8 = 'root:x:0:\nsudo:x:27:nadia\nnadia:x:1000:\nkarim:x:1044:\nreseau:x:1710:karim\n';
const M_E8 = machine({
  '/home/nadia': dir, '/home/karim': dir,
  '/etc/passwd': text(PASSWD_E8), '/etc/shadow': text(SHADOW_E8), '/etc/group': text(GROUP_E8)
}, { host: 'poste-g1', allow: ['sudo', 'groupadd', 'usermod', 'id', 'cat'] });

const PASSWD_E8_B = ROOT_P + NADIA_P + 'karim:x:1044:1044:Karim Ndiaye:/home/karim:/bin/bash\n';
const SHADOW_E8_B = ROOT_S + NADIA_S + 'karim:$y$sel$hashkarim:19820:0:99999:7:::\n';
const GROUP_E8_B = 'root:x:0:\nsudo:x:27:nadia\nnadia:x:1000:\nkarim:x:1044:\nreseau:x:1710:karim\nsupport:x:1720:karim\n';
const M_E8_B = machine({
  '/home/nadia': dir, '/home/karim': dir,
  '/etc/passwd': text(PASSWD_E8_B), '/etc/shadow': text(SHADOW_E8_B), '/etc/group': text(GROUP_E8_B)
}, { host: 'poste-g2', allow: ['sudo', 'groupadd', 'usermod', 'id', 'cat'] });

// Machines e10 (transfert) : prestataire fatou : groupe qualite (GID 1810), useradd -m -s /bin/bash -c "Fatou Mensah" fatou, usermod -aG qualite fatou, usermod -e 2026-09-30 fatou
const PASSWD_E10 = ROOT_P + WWW_P + NADIA_P + 'tarek:x:1048:1048:Tarek Soro:/home/tarek:/bin/bash\n';
const SHADOW_E10 = ROOT_S + WWW_S + NADIA_S + 'tarek:$y$sel$hashtarek:19825:0:99999:7:::\n';
const GROUP_E10 = 'root:x:0:\nwww-data:x:33:\nsudo:x:27:nadia\nnadia:x:1000:\ntarek:x:1048:\n';
const M_E10 = machine({
  '/home/nadia': dir, '/home/tarek': dir,
  '/etc/passwd': text(PASSWD_E10), '/etc/shadow': text(SHADOW_E10), '/etc/group': text(GROUP_E10)
}, { host: 'srv-ext1', allow: ['sudo', 'groupadd', 'useradd', 'usermod', 'getent', 'id', 'cat'] });

const PASSWD_E10_B = ROOT_P + WWW_P + NADIA_P + 'tarek:x:1048:1048:Tarek Soro:/home/tarek:/bin/bash\nines:x:1049:1049:Ines Kaba:/home/ines:/bin/bash\n';
const SHADOW_E10_B = ROOT_S + WWW_S + NADIA_S + 'tarek:$y$sel$hashtarek:19825:0:99999:7:::\nines:$y$sel$hashines:19825:0:99999:7:::\n';
const GROUP_E10_B = 'root:x:0:\nwww-data:x:33:\nsudo:x:27:nadia\nnadia:x:1000:\ntarek:x:1048:\nines:x:1049:\n';
const M_E10_B = machine({
  '/home/nadia': dir, '/home/tarek': dir, '/home/ines': dir,
  '/etc/passwd': text(PASSWD_E10_B), '/etc/shadow': text(SHADOW_E10_B), '/etc/group': text(GROUP_E10_B)
}, { host: 'srv-ext2', allow: ['sudo', 'groupadd', 'useradd', 'usermod', 'getent', 'id', 'cat'] });

// Machine voisine pour les exemples visibles (jamais évaluée)
const VOISIN_SYS = { '/': dir, '/etc': dir, '/home': dir, '/home/paul': dir, '/home/rita': dir };
const M_VOISIN = (fs, allow) => ({ user: 'paul', host: 'demo-voisin', fs: { ...VOISIN_SYS, ...fs }, tilde: true, allow });
const PASSWD_VOISIN = 'root:x:0:0:root:/root:/bin/bash\npaul:x:1000:1000:Paul Sene:/home/paul:/bin/bash\nrita:x:1020:1020:Rita Kone:/home/rita:/bin/bash\n';
const SHADOW_VOISIN = 'root:*:19500:0:99999:7:::\npaul:$y$sel$p:19800:0:99999:7:::\nrita:$y$sel$r:19800:0:99999:7:::\n';
const GROUP_VOISIN = 'root:x:0:\nsudo:x:27:paul\npaul:x:1000:\nrita:x:1020:\nops:x:1650:rita\n';

const ANSWER_NOTE = 'Ce cas voisin n’est pas celui évalué.';
const CONSOLE_NOTE = 'La console est comparée en entier : n’ajoutez aucune commande d’affichage en plus de celles demandées.';

const exercises = [
  entry({
    id: 'lx3-c1-e4',
    title: 'Relier les trois objectifs de la gestion des utilisateurs à des cas concrets',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.isolation', 'concept.tracabilite', 'concept.securite-defaut'],
      format: 'Grille à trois cas : association, saisie courte et menu fermé',
      context: 'Vous préparez la charte d’exploitation d’un serveur Linux partagé entre plusieurs développeurs et un serveur web Apache (Diapos 2 et 3).',
      given: 'Cas 1 : trois principes du cours (isolation des tâches, traçabilité, sécurité par défaut) à relier à trois mécanismes observés sur un serveur, avec un mécanisme intrus. Cas 2 : un serveur web Apache est compromis par une faille applicative ; indiquez le nom du compte dédié cité par le cours pour limiter la portée de l’attaque. Cas 3 : choisissez les deux sources de journaux citées par le cours pour retrouver qui a fait quoi et quand.',
      expected: 'Cas 1 : associez chaque principe à son mécanisme exact, l’intrus reste libre. Cas 2 : saisissez le nom du compte dédié au service web. Cas 3 : choisissez la paire de sources de journaux exacte.',
      example: 'Si l’on demandait quel identifiant numérique permet de relier chaque action système à un compte précis, on répondrait UID. ' + ANSWER_NOTE,
      success: 'Chaque principe est associé au mécanisme correspondant, le compte dédié au service web est exact et la paire de sources de journaux correspond au support.',
      hints: [
        'Relisez les Diapos 2 et 3 pour distinguer ce qui sépare les environnements, ce qui laisse une trace horodatée et ce qui confine un service réseau.',
        'Le compte dédié au service web comporte un trait d’union et n’est pas root.'
      ]
    },
    starter: grid('lx3-c1-e4', 'Objectifs de la gestion des utilisateurs', [
      {
        label: 'Trois principes du cours',
        data: ['Reliez chaque principe à son mécanisme concret. Un mécanisme est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Isolation des tâches',
            'Traçabilité',
            'Sécurité par défaut'
          ],
          right: [
            'Chaque action est liée à un UID enregistré dans les logs',
            'Tous les services partagent le compte root pour accélérer le démarrage',
            'Chaque utilisateur possède ses propres fichiers et processus',
            'Un service réseau tourne sous un compte dédié non privilégié'
          ],
          allowNone: true
        })
      },
      {
        label: 'Compte dédié au service web Apache (Diapo 3)',
        data: ['Quel nom de compte dédié cite le support pour confiner Apache hors de root ?']
      },
      {
        label: 'Sources de journaux citées pour la traçabilité (Diapo 2)',
        data: ['Choisissez la paire de sources de journaux mentionnée dans le cours.'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            '/etc/passwd et /etc/group',
            '/var/log/auth.log et journalctl',
            '/etc/shadow et /home/root',
            '/tmp/history et /var/cache'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Si l’on demandait l’identifiant numérique rattaché à chaque action : UID.', expected: 'UID' }],
    tests: [
      { label: 'Association des trois principes', stdin: 'cas:1', expected: '1=3 2=1 3=4' },
      { label: 'Compte dédié au service web', stdin: 'cas:2', expected: 'www-data||compte www-data||utilisateur www-data' },
      { label: 'Sources de journaux', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=1 3=4', 'www-data', '2']),
    takeaway: 'La gestion des utilisateurs repose sur trois piliers : isoler les environnements, tracer chaque action par son UID dans les journaux et faire tourner les services sous un compte dédié sans privilèges root.'
  }),

  entry({
    id: 'lx3-c1-e5',
    title: 'Décoder une ligne de /etc/passwd et une ligne de /etc/shadow',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.passwd-fichier', 'concept.shadow-fichier', 'concept.uid-gid', 'concept.groupe-primaire'],
      format: 'Grille à quatre cas : association, saisies courtes et menu fermé',
      context: 'Avant de modifier des comptes sur un serveur Linux, vous contrôlez la structure des fichiers /etc/passwd et /etc/shadow (Diapos 6, 9 et 10).',
      given: 'Cas 1 : la ligne /etc/passwd « ines:x:1049:1049:Ines Kaba:/home/ines:/bin/bash » avec trois valeurs à associer à quatre rôles dont un intrus. Cas 2 : combien de champs séparés par des deux-points comporte une ligne complète de /etc/passwd ? Cas 3 : combien de champs comporte une ligne complète de /etc/shadow ? Cas 4 : dans « tarek:!$y$sel$hash:19825:0:90:7::20700: », choisissez ce qu’indique le signe « ! » placé au début du deuxième champ.',
      expected: 'Cas 1 : associez chaque valeur à son rôle dans /etc/passwd. Cas 2 et Cas 3 : saisissez le nombre exact de champs. Cas 4 : sélectionnez l’interprétation correcte du marqueur « ! ».',
      example: 'Dans « paul:x:1000:1000:Paul Sene:/home/paul:/bin/bash », le sixième champ est /home/paul : si l’on demandait le répertoire personnel, on saisirait /home/paul. ' + ANSWER_NOTE,
      success: 'Les champs de /etc/passwd sont correctement identifiés, le nombre de champs des deux fichiers est exact et la signification du marqueur « ! » dans /etc/shadow est reconnue.',
      hints: [
        'Comptez les champs séparés par « : » sur les schémas des Diapos 9 (/etc/passwd) et 10 (/etc/shadow).',
        'Relisez la Diapo 10 sur le rôle du symbole « ! » placé en tête du deuxième champ de /etc/shadow.'
      ]
    },
    starter: grid('lx3-c1-e5', 'Structure de /etc/passwd et /etc/shadow', [
      {
        label: 'Trois valeurs dans la ligne /etc/passwd d’ines',
        data: ['Ligne : ines:x:1049:1049:Ines Kaba:/home/ines:/bin/bash', 'Reliez chaque valeur à son rôle (un rôle est un intrus).'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'x (2e champ)',
            '1049 (4e champ)',
            '/bin/bash (7e champ)'
          ],
          right: [
            'Date d’expiration du compte en jours',
            'Shell interactif lancé à la connexion',
            'Renvoie vers le mot de passe haché dans /etc/shadow',
            'GID du groupe primaire du compte'
          ],
          allowNone: true
        })
      },
      {
        label: 'Nombre de champs dans /etc/passwd',
        data: ['Combien de champs séparés par des deux-points compte une ligne de /etc/passwd ? Saisissez le nombre seul.'],
        widget: 'number'
      },
      {
        label: 'Nombre de champs dans /etc/shadow',
        data: ['Combien de champs séparés par des deux-points compte une ligne de /etc/shadow ? Saisissez le nombre seul.'],
        widget: 'number'
      },
      {
        label: 'Effet du « ! » dans /etc/shadow',
        data: ['Ligne : tarek:!$y$sel$hash:19825:0:90:7::20700:', 'Que signifie le « ! » placé au début du deuxième champ ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Le compte dispose automatiquement des droits root',
            'Le mot de passe du compte est verrouillé',
            'Le compte est supprimé au prochain redémarrage',
            'Le mot de passe est stocké en clair sans hachage'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Répertoire personnel de paul:x:1000:1000:Paul Sene:/home/paul:/bin/bash', expected: '/home/paul' }],
    tests: [
      { label: 'Champs de /etc/passwd', stdin: 'cas:1', expected: '1=3 2=4 3=2' },
      { label: 'Nombre de champs /etc/passwd', stdin: 'cas:2', expected: '7' },
      { label: 'Nombre de champs /etc/shadow', stdin: 'cas:3', expected: '9' },
      { label: 'Marqueur de verrouillage !', stdin: 'cas:4', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=4 3=2', '7', '9', '2']),
    takeaway: '/etc/passwd décrit l’identité publique sur 7 champs (dont le GID primaire et le shell) ; /etc/shadow conserve sur 9 champs l’empreinte, le verrouillage éventuel (« ! ») et les dates de validité.'
  }),

  entry({
    id: 'lx3-c1-e6',
    title: 'Terminal : interroger un compte avec getent, id et groups',
    language: 'shell-sim',
    machine: M_E6,
    contract: {
      level: 'guidé',
      notions: ['cmd.getent', 'cmd.id', 'cmd.groups', 'concept.groupe-primaire', 'concept.groupe-secondaire'],
      format: 'Terminal simulé (commandes autorisées : getent, id, groups)',
      context: 'Vous vérifiez les informations du compte youssef sur le serveur avant de lui donner accès à un dépôt partagé (Diapos 8 et 14).',
      given: 'Le prompt « nadia@srv-u1:~$ » est affiché. Le compte youssef existe dans /etc/passwd et appartient à au moins un groupe secondaire. Vous disposez de getent, id et groups.',
      expected: 'Exécutez trois commandes, une par ligne, dans cet ordre : 1) afficher l’entrée de youssef dans la base des comptes (celle de /etc/passwd) avec getent ; 2) afficher son UID, son GID primaire et ses groupes avec id ; 3) lister uniquement ses groupes avec groups. ' + CONSOLE_NOTE,
      example: 'Sur une autre machine (demo-voisin), pour inspecter rita, on lancerait ces trois commandes dans le même ordre ; la console affiche son entrée de compte, puis le détail uid/gid/groupes, puis la liste des groupes. ' + ANSWER_NOTE,
      success: 'Les trois sorties attendues s’affichent dans l’ordre pour youssef, sans erreur ni commande supplémentaire.',
      hints: [
        'Les trois commandes prennent le login ciblé comme dernier argument.',
        'La première commande précise le nom de la base des comptes (celle de /etc/passwd) après getent.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Entrée de youssef via getent  2. Détail id  3. Liste groups']),
    examples: [
      {
        machine: M_VOISIN({ '/etc/passwd': text(PASSWD_VOISIN), '/etc/group': text(GROUP_VOISIN) }, ['getent', 'id', 'groups']),
        stdin: '',
        expected:
          'paul@demo-voisin:~$ getent passwd rita\n' +
          'rita:x:1020:1020:Rita Kone:/home/rita:/bin/bash\n' +
          'paul@demo-voisin:~$ id rita\n' +
          'uid=1020(rita) gid=1020(rita) groupes=1020(rita),1650(ops)\n' +
          'paul@demo-voisin:~$ groups rita\n' +
          'rita : rita ops'
      }
    ],
    tests: [
      {
        label: 'Inspection complète de youssef sur srv-u1',
        stdin: '',
        machine: M_E6,
        expected:
          'youssef:x:1042:1042:Youssef Bari:/home/youssef:/bin/bash\n' +
          'uid=1042(youssef) gid=1042(youssef) groupes=1042(youssef),1740(frontend)\n' +
          'youssef : youssef frontend'
      },
      {
        label: 'Rejeu sur srv-u2 avec un groupe secondaire supplémentaire',
        stdin: '',
        machine: M_E6_B,
        state: { expectCmds: ['getent passwd youssef', 'id youssef', 'groups youssef'] },
        expected:
          'youssef:x:1042:1042:Youssef Bari:/home/youssef:/bin/bash\n' +
          'uid=1042(youssef) gid=1042(youssef) groupes=1042(youssef),1740(frontend),1750(qualite)\n' +
          'youssef : youssef frontend qualite'
      }
    ],
    solution: 'getent passwd youssef\nid youssef\ngroups youssef\n',
    takeaway: 'La commande getent (sur la base des comptes de /etc/passwd) consulte les utilisateurs, id affiche les identifiants numériques et noms de groupes, et groups liste directement les groupes d’un compte.'
  }),

  entry({
    id: 'lx3-c1-e7',
    title: 'Terminal : créer un compte complet avec useradd -m -s -c',
    language: 'shell-sim',
    stateOnly: true,
    machine: M_E7,
    contract: {
      level: 'guidé',
      notions: ['cmd.sudo', 'cmd.useradd', 'opt.useradd-m', 'opt.useradd-s', 'opt.useradd-c'],
      format: 'Terminal simulé vérifié sur l’état final (commandes autorisées : sudo, useradd, cat, ls)',
      context: 'Une nouvelle développeuse rejoint l’équipe : vous créez son compte utilisateur avec son dossier personnel, son shell interactif et son nom complet (Diapos 4 et 6).',
      given: 'Vous êtes connecté en tant que nadia (membre du groupe sudo). Le compte salma n’existe pas encore sur la machine. Dans ce terminal simulé, sudo ne demande pas de mot de passe.',
      expected: 'Créez le compte salma en administrateur avec un répertoire personnel automatique, le shell /bin/bash et le commentaire "Salma Diallo". Vous pouvez ensuite vérifier /etc/passwd avec cat.',
      example: 'Sur demo-voisin, pour créer omar avec son dossier personnel, /bin/bash et le commentaire "Omar Sy", on lance useradd en administrateur puis ls /home pour vérifier la création du dossier. ' + ANSWER_NOTE,
      success: 'Le dossier /home/salma existe, /etc/passwd contient salma avec le commentaire « Salma Diallo » et le shell /bin/bash, et /etc/shadow contient une entrée pour salma.',
      hints: [
        'Les trois options de la Diapo 4 sont -m (répertoire personnel), -s (shell) et -c (commentaire entre guillemets).',
        'N’oubliez pas sudo devant useradd : un compte ordinaire ne peut pas modifier /etc/passwd ni /etc/shadow.'
      ]
    },
    starter: TERMINAL_STARTER(['# Créez le compte salma avec dossier personnel, /bin/bash et commentaire "Salma Diallo"']),
    examples: [
      {
        machine: M_VOISIN({ '/etc/passwd': text(PASSWD_VOISIN), '/etc/shadow': text(SHADOW_VOISIN), '/etc/group': text(GROUP_VOISIN) }, ['sudo', 'useradd', 'cat', 'ls']),
        stdin: '',
        expected:
          'paul@demo-voisin:~$ sudo useradd -m -s /bin/bash -c "Omar Sy" omar\n' +
          'paul@demo-voisin:~$ ls /home\n' +
          'omar paul rita'
      }
    ],
    tests: [
      {
        label: 'Création de salma sur noeud-dev',
        stdin: '',
        machine: M_E7,
        expected: '',
        state: {
          expectFs: [
            { path: '/home/salma', type: 'dir' },
            { path: '/etc/passwd', type: 'file', content: PASSWD_E7 + 'salma:x:1001:1001:Salma Diallo:/home/salma:/bin/bash\n' },
            { path: '/etc/group', type: 'file', content: GROUP_E7 + 'salma:x:1001:\n' },
            { path: '/etc/shadow', type: 'file', content: SHADOW_E7 + 'salma:!:19800:0:99999:7:::\n' }
          ]
        }
      },
      {
        label: 'Création de salma sur noeud-prod (UID incrémenté après hugo=1055)',
        stdin: '',
        machine: M_E7_B,
        expected: '',
        state: {
          expectFs: [
            { path: '/home/salma', type: 'dir' },
            { path: '/etc/passwd', type: 'file', content: PASSWD_E7_B + 'salma:x:1056:1056:Salma Diallo:/home/salma:/bin/bash\n' },
            { path: '/etc/group', type: 'file', content: GROUP_E7_B + 'salma:x:1056:\n' },
            { path: '/etc/shadow', type: 'file', content: SHADOW_E7_B + 'salma:!:19800:0:99999:7:::\n' }
          ]
        }
      }
    ],
    solution: 'sudo useradd -m -s /bin/bash -c "Salma Diallo" salma\n',
    takeaway: 'useradd -m -s /bin/bash -c "Nom Complet" login met à jour /etc/passwd, /etc/shadow et /etc/group en attribuant automatiquement un UID (à partir de 1000) et un GID primaire identique.'
  }),

  entry({
    id: 'lx3-c1-e8',
    title: 'Terminal : créer un groupe avec GID fixé et modifier un compte sans perdre ses groupes',
    language: 'shell-sim',
    stateOnly: true,
    machine: M_E8,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.sudo', 'cmd.groupadd', 'opt.groupadd-g', 'cmd.usermod', 'opt.usermod-aG', 'opt.usermod-e', 'concept.group-fichier'],
      format: 'Terminal simulé vérifié sur l’état final (commandes autorisées : sudo, groupadd, usermod, id, cat)',
      context: 'Karim travaille déjà dans le groupe reseau (et parfois dans d’autres groupes selon le serveur). Vous devez l’intégrer à un nouveau groupe projet et borner la durée de son accès temporaire (Diapos 5 et 8).',
      given: 'Vous êtes connecté en tant que nadia (sudo). Le compte karim existe déjà et appartient déjà à au moins un groupe secondaire.',
      expected: 'Créez le groupe design avec le GID 1740, ajoutez karim au groupe secondaire design sans retirer ses groupes existants, puis fixez la date d’expiration du compte karim au 2026-11-15.',
      example: 'Sur demo-voisin, pour créer un groupe qa de GID 1690, y ajouter rita sans perdre ops et fixer son expiration au 2028-01-31, on enchaîne groupadd -g, usermod -aG et usermod -e en administrateur. ' + ANSWER_NOTE,
      success: 'Le groupe design (GID 1740) contient karim, les groupes précédents de karim sont conservés et /etc/shadow enregistre la date d’expiration.',
      hints: [
        'Sans le drapeau -a (append), usermod -G remplace tous les groupes secondaires existants de l’utilisateur.',
        'L’option -e de usermod attend une date au format AAAA-MM-JJ.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Groupe design (GID 1740)  2. Ajout de karim sans écraser ses groupes  3. Expiration 2026-11-15']),
    examples: [
      {
        machine: M_VOISIN({ '/etc/passwd': text(PASSWD_VOISIN), '/etc/shadow': text(SHADOW_VOISIN), '/etc/group': text(GROUP_VOISIN) }, ['sudo', 'groupadd', 'usermod', 'id', 'cat']),
        stdin: '',
        expected:
          'paul@demo-voisin:~$ sudo groupadd -g 1690 qa\n' +
          'paul@demo-voisin:~$ sudo usermod -aG qa rita\n' +
          'paul@demo-voisin:~$ sudo usermod -e 2028-01-31 rita\n' +
          'paul@demo-voisin:~$ id rita\n' +
          'uid=1020(rita) gid=1020(rita) groupes=1020(rita),1650(ops),1690(qa)'
      }
    ],
    tests: [
      {
        label: 'Création du groupe design et rattachement sur poste-g1',
        stdin: '',
        machine: M_E8,
        expected: '',
        state: {
          expectFs: [
            { path: '/etc/group', type: 'file', content: GROUP_E8 + 'design:x:1740:karim\n' },
            { path: '/etc/shadow', type: 'file', content: ROOT_S + NADIA_S + 'karim:$y$sel$hashkarim:19820:0:99999:7::20772:\n' }
          ]
        }
      },
      {
        label: 'Préservation des groupes existants (reseau et support) sur poste-g2',
        stdin: '',
        machine: M_E8_B,
        expected: '',
        state: {
          expectFs: [
            { path: '/etc/group', type: 'file', content: GROUP_E8_B + 'design:x:1740:karim\n' },
            { path: '/etc/shadow', type: 'file', content: ROOT_S + NADIA_S + 'karim:$y$sel$hashkarim:19820:0:99999:7::20772:\n' }
          ]
        }
      }
    ],
    solution: 'sudo groupadd -g 1740 design\nsudo usermod -aG design karim\nsudo usermod -e 2026-11-15 karim\n',
    takeaway: 'groupadd -g fixe le GID, usermod -aG ajoute un groupe secondaire sans effacer les précédents, et usermod -e programme l’expiration du compte dans /etc/shadow.'
  }),

  entry({
    id: 'lx3-c1-e9',
    title: 'Diagnostiquer un refus de groupdel et un oubli de -a dans usermod',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.groupdel', 'cmd.usermod', 'opt.usermod-aG', 'opt.usermod-G', 'concept.groupe-primaire', 'concept.groupe-secondaire'],
      format: 'Grille à trois cas : deux menus fermés et une saisie courte',
      context: 'Un administrateur junior rencontre deux incidents sur un serveur d’équipe : une suppression de groupe échoue et un utilisateur perd l’accès à ses anciens groupes (Diapos 5, 7 et 8).',
      given: 'Cas 1 : la ligne « frontend:x:1740: » dans /etc/group n’affiche aucun membre secondaire, mais dans /etc/passwd la ligne de youssef porte le GID 1740 en 4e champ ; la commande « sudo groupdel frontend » renvoie une erreur. Choisissez la cause exacte. Cas 2 : pour ajouter hugo au groupe reseau, le junior a tapé « sudo usermod -G reseau hugo » ; hugo n’est plus dans sudo ni dans qualite. Choisissez ce qui s’est produit. Cas 3 : quelle option combinée (tiret + deux lettres) fallait-il passer à usermod pour ajouter reseau sans retirer les autres groupes ?',
      expected: 'Cas 1 : sélectionnez la règle qui bloque groupdel. Cas 2 : sélectionnez l’effet exact de -G sans -a. Cas 3 : saisissez l’option combinée manquante.',
      example: 'Si l’on demandait l’option de groupadd qui choisit un numéro GID personnalisé, on saisirait -g. ' + ANSWER_NOTE,
      success: 'Les deux diagnostics sont exacts et l’option combinée d’ajout de groupe secondaire est correctement fournie.',
      hints: [
        'Relisez les Diapos 5, 7 et 8 sur le lien entre le 4e champ de /etc/passwd et la suppression d’un groupe, ainsi que sur la modification des groupes secondaires.',
        'L’option combinée réunit « append » en minuscule et « groups » en majuscule.'
      ]
    },
    starter: grid('lx3-c1-e9', 'Incidents sur groupdel et usermod', [
      {
        label: 'Refus de groupdel frontend',
        data: ['youssef possède encore frontend comme groupe primaire dans /etc/passwd.', 'Pourquoi sudo groupdel frontend échoue-t-il ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Un groupe dont le GID dépasse 1000 ne peut jamais être supprimé',
            'Des utilisateurs dépendent encore de ce groupe comme groupe primaire',
            'Il faut d’abord supprimer /etc/group avant d’appeler groupdel',
            'groupdel ne fonctionne que sur les groupes contenant le compte root'
          ]
        })
      },
      {
        label: 'Oubli de -a dans usermod -G',
        data: ['Commande exécutée : sudo usermod -G reseau hugo', 'Qu’a fait cette commande sur les groupes de hugo ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Elle a supprimé le dossier /home/hugo en même temps que le groupe',
            'Elle a changé le groupe primaire de hugo sans toucher aux groupes secondaires',
            'Elle a remplacé toute la liste des groupes secondaires de hugo par reseau seul',
            'Elle a ajouté reseau en conservant sudo et qualite automatiquement'
          ]
        })
      },
      {
        label: 'Option combinée correcte',
        data: ['Quelle option combinée (tiret + deux lettres) fallait-il utiliser avec usermod ?']
      }
    ]),
    examples: [{ stdin: 'Option de groupadd qui fixe un GID personnalisé', expected: '-g' }],
    tests: [
      { label: 'Cause du refus groupdel', stdin: 'cas:1', expected: '2' },
      { label: 'Effet de -G sans -a', stdin: 'cas:2', expected: '3' },
      { label: 'Option combinée d’ajout', stdin: 'cas:3', expected: '-aG||-Ga||-a -G||-G -a' }
    ],
    solution: gridSolution(['2', '3', '-aG']),
    takeaway: 'groupdel refuse de supprimer un groupe dont un utilisateur dépend encore comme groupe primaire, et usermod -G sans -a écrase tous les groupes secondaires existants.'
  }),

  entry({
    id: 'lx3-c1-e10',
    title: 'Terminal : intégrer un compte prestataire complet de bout en bout',
    language: 'shell-sim',
    stateOnly: true,
    machine: M_E10,
    contract: {
      level: 'autonome',
      notions: ['cmd.sudo', 'cmd.groupadd', 'opt.groupadd-g', 'cmd.useradd', 'opt.useradd-m', 'opt.useradd-s', 'opt.useradd-c', 'cmd.usermod', 'opt.usermod-aG', 'opt.usermod-e'],
      format: 'Terminal simulé vérifié sur l’état final (commandes autorisées : sudo, groupadd, useradd, usermod, getent, id, cat)',
      context: 'Une consultante qualité, Fatou Mensah, intervient jusqu’au 30 septembre 2026. Vous devez préparer son groupe dédié et son compte complet sur le serveur (Diapos 4, 5, 6 et 8).',
      given: 'Vous êtes connecté en tant que nadia (sudo). Ni le groupe qualite ni le compte fatou n’existent encore.',
      expected: 'Réalisez en administrateur les quatre opérations, dans cet ordre : 1) créer le groupe qualite avec le GID 1810 ; 2) créer le compte fatou avec dossier personnel, shell /bin/bash et commentaire "Fatou Mensah" ; 3) ajouter fatou au groupe secondaire qualite sans perdre son groupe primaire ; 4) fixer la date d’expiration du compte fatou au 2026-09-30.',
      example: 'Sur demo-voisin, une intégration similaire crée d’abord le groupe, puis le compte avec useradd -m -s -c, puis rattache le groupe secondaire avec usermod -aG et pose l’échéance avec usermod -e. ' + ANSWER_NOTE,
      success: 'Le dossier /home/fatou existe, /etc/passwd décrit fatou avec « Fatou Mensah » et /bin/bash, qualite (GID 1810) inclut fatou, et /etc/shadow enregistre la date d’expiration.',
      hints: [
        'Créez le groupe qualite avec -g 1810 avant d’y rattacher fatou.',
        'Enchaînez useradd -m -s /bin/bash -c "..." puis usermod -aG et usermod -e.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Groupe qualite (GID 1810)  2. Compte fatou  3. Rattachement qualite  4. Expiration 2026-09-30']),
    examples: [
      {
        machine: M_VOISIN({ '/etc/passwd': text(PASSWD_VOISIN), '/etc/shadow': text(SHADOW_VOISIN), '/etc/group': text(GROUP_VOISIN) }, ['sudo', 'groupadd', 'useradd', 'usermod', 'getent', 'id', 'cat']),
        stdin: '',
        expected:
          'paul@demo-voisin:~$ sudo groupadd -g 1680 audit\n' +
          'paul@demo-voisin:~$ sudo useradd -m -s /bin/bash -c "Lina Osei" lina\n' +
          'paul@demo-voisin:~$ sudo usermod -aG audit lina\n' +
          'paul@demo-voisin:~$ sudo usermod -e 2028-02-28 lina\n' +
          'paul@demo-voisin:~$ id lina\n' +
          'uid=1021(lina) gid=1021(lina) groupes=1021(lina),1680(audit)'
      }
    ],
    tests: [
      {
        label: 'Intégration complète de fatou sur srv-ext1',
        stdin: '',
        machine: M_E10,
        expected: '',
        state: {
          expectFs: [
            { path: '/home/fatou', type: 'dir' },
            { path: '/etc/passwd', type: 'file', content: PASSWD_E10 + 'fatou:x:1049:1049:Fatou Mensah:/home/fatou:/bin/bash\n' },
            { path: '/etc/group', type: 'file', content: GROUP_E10 + 'qualite:x:1810:fatou\nfatou:x:1049:\n' },
            { path: '/etc/shadow', type: 'file', content: SHADOW_E10 + 'fatou:!:19800:0:99999:7::20726:\n' }
          ]
        }
      },
      {
        label: 'Rejeu sur srv-ext2 (UID suivant après ines=1049)',
        stdin: '',
        machine: M_E10_B,
        expected: '',
        state: {
          expectFs: [
            { path: '/home/fatou', type: 'dir' },
            { path: '/etc/passwd', type: 'file', content: PASSWD_E10_B + 'fatou:x:1050:1050:Fatou Mensah:/home/fatou:/bin/bash\n' },
            { path: '/etc/group', type: 'file', content: GROUP_E10_B + 'qualite:x:1810:fatou\nfatou:x:1050:\n' },
            { path: '/etc/shadow', type: 'file', content: SHADOW_E10_B + 'fatou:!:19800:0:99999:7::20726:\n' }
          ]
        }
      }
    ],
    solution:
      'sudo groupadd -g 1810 qualite\n' +
      'sudo useradd -m -s /bin/bash -c "Fatou Mensah" fatou\n' +
      'sudo usermod -aG qualite fatou\n' +
      'sudo usermod -e 2026-09-30 fatou\n',
    takeaway: 'En production, l’accueil d’un prestataire combine création du groupe dédié, création du compte avec dossier et shell, rattachement non destructif (-aG) et date d’expiration (-e).'
  })
];

module.exports = exercises;
