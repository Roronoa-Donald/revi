'use strict';

/**
 * Exercices du chapitre 5 de « Linux B1 » (Vague 2) : source UNIQUE, même structure que ./chapitre4-exercices.js.
 *
 * Chaque entrée porte à la fois
 *  - le contrat pédagogique (A.5 : level, notions, format, context, given, expected, example, success),
 *    lu par le gabarit de chapitre V2 (scripts/chapter-template.js) pour la matrice Notion et la validation ;
 *  - la forme du catalogue (brief, starter, tests cachés, solution…) lue par server/exercises/index.js.
 * L'énoncé affiché (`brief`) est GÉNÉRÉ à partir du contrat : il ne peut pas diverger.
 *
 * Identifiants : lx-c5-e4 à lx-c5-e13. Les identifiants lx-c5-e1..e3 existent déjà au catalogue (anciens ateliers Bash : useradd et
 * /etc/passwd simulés, groupadd et appartenance, audit des comptes ; scripts avec tableaux associatifs, hors programme de ce chapitre) :
 * ils NE SONT PAS réutilisés, car la progression est stockée par identifiant (un nouvel énoncé sous un ancien identifiant ferait croire
 * à un élève qu'il l'a déjà réussi). Même règle que pour lx-c1-e4..e12, lx-c2-e4..e14, lx-c3-e4..e15 et lx-c4-e4..e13.
 *
 * Formats : « analyse » (saisie, avec composants ordre / association / menu : assets/js/lab-widgets.js) et
 * « shell-sim » (terminal simulé : liste blanche par exercice ; correction par sortie ET état final de l'arbre). Quatre terminaux : lire
 * les comptes (e5), lire les groupes avec id et groups (e8), ouvrir un compte avec sudo useradd (e9), monter un groupe de projet (e12).
 * Les comptes du terminal sont les fichiers /etc/passwd et /etc/group de la machine, réécrits en mémoire par useradd, usermod, groupadd… :
 * aucun mot de passe n'existe dans le simulateur (passwd y est refusé, sudo ne demande rien) ; /etc/shadow n'y est pas maintenu, il se
 * lit donc dans les grilles « analyse » seulement.
 *
 * Machines simulées : utilisateur awa ; les exemples « voisins » montrent une AUTRE machine (utilisateur tom, autre nom de machine), avec
 * d'autres noms de fichiers et de comptes, et sont rejoués par tests/exercise-solutions.test.js. Les contenus des fichiers sont courts et
 * se terminent par un saut de ligne. Les lignes de /etc/passwd et /etc/group des machines suivent le format réel (7 et 4 champs).
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 5);

const dir = { type: 'dir' };
const text = (content) => ({ type: 'file', content });

// Squelette commun des machines (arbre d'une Debian minimale) ; chaque exercice y ajoute ses dossiers personnels et ses fichiers de comptes.
const SYSTEM = {
  '/': dir, '/bin': dir, '/boot': dir, '/dev': dir, '/etc': dir, '/home': dir, '/lib': dir, '/proc': dir, '/root': dir,
  '/sbin': dir, '/tmp': dir, '/usr': dir, '/var': dir
};

const machine = (fs, extra) => ({ user: 'awa', host: 'debian', fs: { ...SYSTEM, ...fs }, tilde: true, ...extra });

const TERMINAL_STARTER = (lines) => ['# Terminal simulé : machine et utilisateur indiqués par le prompt. Commandes disponibles : voir l’énoncé.', '# Une commande par ligne ; lancez pour voir le résultat.']
  .concat(lines || []).join('\n') + '\n';

const ROOT_LINE = 'root:x:0:0:root:/root:/bin/bash\n';
const AWA_LINE = 'awa:x:1000:1000:Awa Diop:/home/awa:/bin/bash\n';

// e5 : lire les comptes ; allow = cat, ls.
const PASSWD_E5 = ROOT_LINE + 'daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\n' + AWA_LINE + 'nadia:x:1001:1001:Nadia Roy:/home/nadia:/bin/bash\n';
const GROUP_E5 = 'root:x:0:\ndaemon:x:1:\nsudo:x:27:awa\nawa:x:1000:\nnadia:x:1001:\n';
const M_E5 = machine({
  '/home/awa': dir, '/home/nadia': dir, '/etc/passwd': text(PASSWD_E5), '/etc/group': text(GROUP_E5)
}, { host: 'atelier', allow: ['cat', 'ls'] });
const PASSWD_E5_B = ROOT_LINE + AWA_LINE + 'kofi:x:1001:1001:Kofi Mensah:/home/kofi:/bin/bash\nsara:x:1002:1002:Sara Lopez:/home/sara:/bin/sh\n';
const GROUP_E5_B = 'root:x:0:\nsudo:x:27:awa,kofi\nawa:x:1000:\nkofi:x:1001:\nsara:x:1002:\n';
const M_E5_B = machine({
  '/home/awa': dir, '/home/kofi': dir, '/home/sara': dir, '/etc/passwd': text(PASSWD_E5_B), '/etc/group': text(GROUP_E5_B)
}, { host: 'serveur-b', allow: ['cat', 'ls'] });

// e8 : id et groups ; allow = id, groups, cat. Sur la machine B, le groupe principal d'awa n'est pas le groupe de même nom.
const PASSWD_E8 = ROOT_LINE + AWA_LINE + 'mia:x:1001:1001:Mia Lenoir:/home/mia:/bin/bash\n';
const GROUP_E8 = 'root:x:0:\nsudo:x:27:awa\nawa:x:1000:\nmia:x:1001:\ndev:x:1005:awa,mia\n';
const M_E8 = machine({
  '/home/awa': dir, '/home/mia': dir, '/etc/passwd': text(PASSWD_E8), '/etc/group': text(GROUP_E8)
}, { host: 'bureau', allow: ['id', 'groups', 'cat'] });
const PASSWD_E8_B = ROOT_LINE + 'awa:x:1000:1004:Awa Diop:/home/awa:/bin/bash\nmia:x:1001:1001:Mia Lenoir:/home/mia:/bin/bash\n';
const GROUP_E8_B = 'root:x:0:\nsudo:x:27:mia\nmia:x:1001:\nequipe:x:1004:mia\n';
const M_E8_B = machine({
  '/home/awa': dir, '/home/mia': dir, '/etc/passwd': text(PASSWD_E8_B), '/etc/group': text(GROUP_E8_B)
}, { host: 'poste-b', allow: ['id', 'groups', 'cat'] });

// e9 : sudo useradd ; allow = sudo, useradd, cat, ls.
const PASSWD_E9 = ROOT_LINE + AWA_LINE + 'zoe:x:1001:1001:Zoe Lin:/home/zoe:/bin/bash\n';
const GROUP_E9 = 'root:x:0:\nsudo:x:27:awa\nawa:x:1000:\nzoe:x:1001:\n';
const M_E9 = machine({
  '/home/awa': dir, '/home/zoe': dir, '/etc/passwd': text(PASSWD_E9), '/etc/group': text(GROUP_E9)
}, { host: 'portail', allow: ['sudo', 'useradd', 'cat', 'ls'] });
const PASSWD_E9_B = ROOT_LINE + AWA_LINE + 'tarek:x:1001:1001:Tarek Aziz:/home/tarek:/bin/bash\nlou:x:1002:1002:Lou Perrin:/home/lou:/bin/sh\n';
const GROUP_E9_B = 'root:x:0:\nsudo:x:27:awa\nawa:x:1000:\ntarek:x:1001:\nlou:x:1002:\n';
const M_E9_B = machine({
  '/home/awa': dir, '/home/tarek': dir, '/home/lou': dir, '/etc/passwd': text(PASSWD_E9_B), '/etc/group': text(GROUP_E9_B)
}, { host: 'secours', allow: ['sudo', 'useradd', 'cat', 'ls'] });
const INES_E9 = 'ines:x:1002:1002::/home/ines:/bin/bash\n';
const INES_E9_B = 'ines:x:1003:1003::/home/ines:/bin/bash\n';

// e12 : groupe de projet ; allow = sudo, groupadd, useradd, usermod, cat, id.
const PASSWD_E12 = ROOT_LINE + AWA_LINE + 'yanis:x:1001:1001:Yanis Roy:/home/yanis:/bin/bash\n';
const GROUP_E12 = 'root:x:0:\nsudo:x:27:awa,yanis\nawa:x:1000:\nyanis:x:1001:\n';
const M_E12 = machine({
  '/home/awa': dir, '/home/yanis': dir, '/etc/passwd': text(PASSWD_E12), '/etc/group': text(GROUP_E12)
}, { host: 'poste-pro', allow: ['sudo', 'groupadd', 'useradd', 'usermod', 'cat', 'id'] });
const PASSWD_E12_B = ROOT_LINE + AWA_LINE + 'yanis:x:1001:1001:Yanis Roy:/home/yanis:/bin/bash\nmaeva:x:1002:1002:Maeva Roche:/home/maeva:/bin/bash\n';
const GROUP_E12_B = 'root:x:0:\nsudo:x:27:awa\nawa:x:1000:\nyanis:x:1001:\nmaeva:x:1002:\ncompta:x:1005:maeva\n';
const M_E12_B = machine({
  '/home/awa': dir, '/home/yanis': dir, '/home/maeva': dir, '/etc/passwd': text(PASSWD_E12_B), '/etc/group': text(GROUP_E12_B)
}, { host: 'poste-b', allow: ['sudo', 'groupadd', 'useradd', 'usermod', 'cat', 'id'] });

// Machines « voisines » des exemples visibles : autre utilisateur, autre nom de machine, autres noms ; chaque séance montrée est rejouée par les tests.
const TOM = { '/': dir, '/etc': dir, '/home': dir, '/home/tom': dir, '/home/lea': dir, '/tmp': dir };
const tom = (fs, extra) => ({ user: 'tom', host: 'poste-tom', fs: { ...TOM, ...fs }, tilde: true, ...extra });
const TOM_PASSWD = 'tom:x:1000:1000:Tom Roux:/home/tom:/bin/bash\nlea:x:1001:1001:Lea Gros:/home/lea:/bin/bash\n';

const ANSWER_NOTE = 'Ce cas voisin n’est pas celui évalué.';
const CONSOLE_NOTE = 'La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).';

const exercises = [
  entry({
    id: 'lx-c5-e4',
    title: 'Lire une ligne de /etc/passwd',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.compte', 'concept.passwd-fichier', 'concept.uid-gid', 'concept.repertoire-personnel', 'concept.shell-connexion', 'concept.compte-systeme'],
      format: 'QCM d’association, saisie courte et menu fermé',
      context: 'Vous reprenez l’administration d’un petit serveur : avant d’y toucher, vous vous entraînez à lire les lignes de /etc/passwd, qui décrivent les comptes.',
      given: 'Cas 1 : la ligne « marc:x:1004:1004:Marc Dupuis:/home/marc:/bin/bash », trois éléments à reconnaître et quatre rôles dont un est un intrus. Cas 2 : la ligne « leo:x:1007:1002:Leo Girard:/home/leo:/bin/bash ». Cas 3 : la ligne « backup:x:34:34:backup:/var/backups:/usr/sbin/nologin ».',
      expected: 'Cas 1 : associez chaque élément de la ligne à son rôle, le rôle en trop reste non associé. Cas 2 : saisissez le GID de leo, le numéro de son groupe principal. Cas 3 : choisissez ce que fait le shell /usr/sbin/nologin pour ce compte.',
      example: 'Pour la ligne « tom:x:1001:1001::/home/tom:/bin/sh », le troisième champ, 1001, est l’UID de tom : si l’on demandait cet UID, on saisirait 1001. ' + ANSWER_NOTE,
      success: 'Cas 1 : trois éléments reliés au bon rôle, l’intrus laissé de côté ; cas 2 : le quatrième champ de la ligne ; cas 3 : l’effet du shell /usr/sbin/nologin.',
      hints: [
        'Une ligne de /etc/passwd a sept champs séparés par des deux-points : login, mot de passe (x), UID, GID, commentaire, répertoire personnel, shell.',
        'Comptez les deux-points : l’UID est le troisième champ, le GID (numéro du groupe principal) le quatrième ; le répertoire personnel est l’avant-dernier champ, le shell le dernier.',
        'Le shell est le programme lancé à la connexion ; /usr/sbin/nologin n’ouvre pas de session interactive.'
      ]
    },
    starter: grid('lx-c5-e4', 'Lire une ligne de /etc/passwd', [
      {
        label: 'Trois champs de la ligne',
        data: ['marc:x:1004:1004:Marc Dupuis:/home/marc:/bin/bash', 'Reliez chaque élément à son rôle. Un rôle est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['marc', '/home/marc', '/bin/bash'],
          right: [
            'Le shell de connexion : le programme lancé à la connexion',
            'Le mot de passe du compte, écrit en clair',
            'Le login : le nom de connexion',
            'Le répertoire personnel du compte'
          ],
          allowNone: true
        })
      },
      {
        label: 'Le groupe principal de leo',
        data: ['leo:x:1007:1002:Leo Girard:/home/leo:/bin/bash', 'Saisissez le GID de leo : le numéro seul de son groupe principal.'],
        widget: 'number'
      },
      {
        label: 'Un compte système',
        data: ['backup:x:34:34:backup:/var/backups:/usr/sbin/nologin', 'Que fait le shell /usr/sbin/nologin pour ce compte ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Il ouvre une session avec tous les droits de root',
          'Il refuse la session interactive : on ne se connecte pas à ce compte',
          'Il supprime le répertoire personnel du compte'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour la ligne « tom:x:1001:1001::/home/tom:/bin/sh », le troisième champ est l’UID de tom : on saisit 1001.', expected: '1001' }],
    tests: [
      { label: 'Trois champs', stdin: 'cas:1', expected: '1=3 2=4 3=1' },
      { label: 'GID de leo', stdin: 'cas:2', expected: '1002', mode: 'exact' },
      { label: 'Shell nologin', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=4 3=1', '1002', '2']),
    takeaway: 'Une ligne de /etc/passwd a sept champs séparés par des deux-points : login, x, UID, GID, commentaire, répertoire personnel, shell ; un shell nologin refuse la session interactive.'
  }),

  entry({
    id: 'lx-c5-e5',
    title: 'Terminal : relever les comptes de la machine',
    language: 'shell-sim',
    machine: M_E5,
    contract: {
      level: 'guidé',
      notions: ['cmd.cat', 'cmd.ls', 'concept.passwd-fichier', 'concept.compte', 'concept.repertoire-personnel'],
      format: 'Terminal simulé',
      context: 'Vous arrivez sur une machine Debian que vous ne connaissez pas : avant de créer ou de modifier quoi que ce soit, vous relevez les comptes qui existent.',
      given: 'Le prompt « awa@atelier:~$ » est affiché. Vous disposez de cat et de ls.',
      expected: 'Tapez, dans cet ordre : cat sur le fichier qui décrit les comptes ; ls sur le dossier qui contient les dossiers personnels des utilisateurs. ' + CONSOLE_NOTE,
      example: 'Sur une autre machine, tom taperait « cat /etc/hosts » puis « ls /home » : la console afficherait « 127.0.0.1 localhost » puis « lea tom ». ' + ANSWER_NOTE,
      success: 'La console affiche les quatre lignes de comptes, puis « awa nadia ».',
      hints: [
        'cat affiche le contenu d’un fichier, ls celui d’un dossier.',
        'Les fichiers de configuration du système sont dans /etc ; les dossiers personnels des utilisateurs sont sous /home.',
        'Les comptes sont décrits dans /etc/passwd.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Les comptes  2. Les dossiers personnels']),
    examples: [{
      stdin: '',
      expected: 'tom@poste-tom:~$ cat /etc/hosts\n127.0.0.1 localhost\ntom@poste-tom:~$ ls /home\nlea tom',
      machine: tom({ '/etc/hosts': text('127.0.0.1 localhost\n') }, { allow: ['cat', 'ls'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: PASSWD_E5.trim() + '\nawa nadia' },
      {
        label: 'Même séance sur une autre machine',
        stdin: '',
        expected: PASSWD_E5_B.trim() + '\nawa kofi sara',
        hint: 'La séance est rejouée sur une autre machine (autres comptes, autres groupes) : tapez les commandes, ne recopiez pas la sortie.',
        machine: M_E5_B,
        // Critère d'état : le fichier des comptes existe toujours (aucune commande autorisée ne peut le modifier) ; il distingue ce test du
        // premier pour le catalogue. La preuve réelle est la sortie sur DEUX machines, sans imposer la forme des commandes.
        state: { expectFs: [{ path: '/etc/passwd', type: 'file' }] }
      }
    ],
    solution: 'cat /etc/passwd\nls /home\n',
    takeaway: 'Les comptes sont décrits dans /etc/passwd et les dossiers personnels sont sous /home : cat et ls suffisent à les relever.'
  }),

  entry({
    id: 'lx-c5-e6',
    title: 'Où est le mot de passe ?',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.shadow', 'cmd.passwd', 'concept.passwd-fichier'],
      format: 'QCM d’association et menus fermés',
      context: 'Un collègue vous demande où Linux range les mots de passe et pourquoi on ne les voit pas dans le fichier des comptes.',
      given: 'Cas 1 : le fichier /etc/passwd, le fichier /etc/shadow et la commande passwd, avec quatre rôles dont un est un intrus. Cas 2 : la ligne « rita:x:1015:1015:Rita Blanc:/home/rita:/bin/bash » de /etc/passwd. Cas 3 : la ligne « www-data:*:19800:0:99999:7::: » de /etc/shadow.',
      expected: 'Cas 1 : associez chaque élément à son rôle, le rôle en trop reste non associé. Cas 2 : choisissez ce que signifie le x du deuxième champ. Cas 3 : choisissez ce que dit le * du deuxième champ.',
      example: 'Pour la commande cat et le rôle « affiche le contenu d’un fichier », on relie la commande à son propre rôle. ' + ANSWER_NOTE,
      success: 'Cas 1 : trois éléments reliés au bon rôle, l’intrus laissé de côté ; cas 2 : la signification exacte du caractère x ; cas 3 : l’effet exact du caractère * sur la connexion.',
      hints: [
        '/etc/passwd est lisible par tous les utilisateurs ; /etc/shadow est à accès restreint.',
        'Le x du deuxième champ de /etc/passwd ne dit pas « pas de mot de passe » : il dit où chercher.',
        'Dans /etc/shadow, le deuxième champ contient un vérificateur haché, ou un marqueur comme * ou ! quand aucun mot de passe ne sert à se connecter.'
      ]
    },
    starter: grid('lx-c5-e6', 'Où est le mot de passe ?', [
      {
        label: 'Trois éléments',
        data: ['Reliez chaque élément à son rôle. Un rôle est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['le fichier /etc/passwd', 'le fichier /etc/shadow', 'la commande passwd'],
          right: [
            'Contient les vérificateurs hachés des mots de passe, à accès restreint',
            'Crée un nouveau compte sur la machine',
            'Liste les comptes, lisible par tous',
            'Change le mot de passe d’un compte'
          ],
          allowNone: true
        })
      },
      {
        label: 'Le x de passwd',
        data: ['rita:x:1015:1015:Rita Blanc:/home/rita:/bin/bash', 'Que signifie le x du deuxième champ ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Le compte n’a pas de mot de passe',
          'Le vérificateur du mot de passe est dans /etc/shadow',
          'Le compte est verrouillé'
        ] })
      },
      {
        label: 'Le * de shadow',
        data: ['www-data:*:19800:0:99999:7:::', 'Que dit le * du deuxième champ ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Le mot de passe de ce compte est le caractère *',
          'Le mot de passe est rangé dans /etc/passwd',
          'Aucun mot de passe ne permet de se connecter à ce compte'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour la commande id et le rôle « affiche l’UID, le GID et les groupes d’un compte », on relie la commande à son rôle : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Trois éléments', stdin: 'cas:1', expected: '1=3 2=1 3=4' },
      { label: 'Le x de passwd', stdin: 'cas:2', expected: '2' },
      { label: 'Le * de shadow', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1=3 2=1 3=4', '2', '3']),
    takeaway: '/etc/passwd décrit les comptes et se lit librement : son x renvoie à /etc/shadow, à accès restreint, qui garde les vérificateurs hachés ; la commande passwd change un mot de passe.'
  }),

  entry({
    id: 'lx-c5-e7',
    title: 'Groupe principal et groupes secondaires',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.groupe-principal', 'concept.groupe-secondaire', 'concept.group-fichier', 'concept.passwd-fichier', 'concept.uid-gid', 'cmd.id'],
      format: 'Saisie courte et menu fermé',
      context: 'On vous remet des extraits de /etc/passwd et de /etc/group pour établir à quels groupes appartient un compte.',
      given: 'Extrait de /etc/passwd : « pierre:x:1008:1008:Pierre Noel:/home/pierre:/bin/bash ». Extrait de /etc/group : « sudo:x:27:pierre », « pierre:x:1008: » et « compta:x:1010:pierre,sacha ». Pour le cas 3 : la sortie de la commande id du compte lucie.',
      expected: 'Cas 1 : saisissez le nom du groupe principal de pierre. Cas 2 : saisissez le nombre de groupes secondaires de pierre. Cas 3 : dans la sortie de id « uid=1012(lucie) gid=1005(equipe) groupes=1005(equipe),27(sudo),1010(compta) », choisissez le groupe principal de lucie.',
      example: 'Pour la ligne de groupe « ski:x:1020:tom,lea,max », la liste des membres compte trois logins : si l’on demandait leur nombre, on saisirait 3. ' + ANSWER_NOTE,
      success: 'Cas 1 : le groupe dont le GID est celui du compte ; cas 2 : le nombre de groupes secondaires dont le compte est membre ; cas 3 : le groupe qui suit « gid= ».',
      hints: [
        'Le groupe principal d’un compte est donné par le quatrième champ de sa ligne de /etc/passwd : un GID, à retrouver dans /etc/group.',
        'Les groupes secondaires sont ceux dont la liste de membres (quatrième champ de /etc/group) contient le login.',
        'Dans la sortie de id, le groupe qui suit « gid= » est le groupe principal ; la liste après « groupes= » les reprend tous.'
      ]
    },
    starter: grid('lx-c5-e7', 'Groupe principal et groupes secondaires', [
      {
        label: 'Le groupe principal de pierre',
        data: [
          'Extrait de /etc/passwd : pierre:x:1008:1008:Pierre Noel:/home/pierre:/bin/bash',
          'Extrait de /etc/group : sudo:x:27:pierre | pierre:x:1008: | compta:x:1010:pierre,sacha',
          'Saisissez le nom du groupe principal de pierre.'
        ]
      },
      { label: 'Les groupes secondaires de pierre', data: ['Avec les mêmes extraits, combien de groupes secondaires pierre a-t-il ?', 'Saisissez le nombre seul.'], widget: 'number' },
      {
        label: 'Lire la sortie de id',
        data: ['uid=1012(lucie) gid=1005(equipe) groupes=1005(equipe),27(sudo),1010(compta)', 'Quel est le groupe principal de lucie ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['sudo', 'compta', 'equipe'] })
      }
    ]),
    examples: [{ stdin: 'Pour la ligne « ski:x:1020:tom,lea,max », la liste des membres compte trois logins : on saisit 3.', expected: '3' }],
    tests: [
      { label: 'Groupe principal', stdin: 'cas:1', expected: 'pierre', mode: 'exact' },
      { label: 'Groupes secondaires', stdin: 'cas:2', expected: '2', mode: 'exact' },
      { label: 'Sortie de id', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['pierre', '2', '3']),
    takeaway: 'Le groupe principal est le GID du quatrième champ de /etc/passwd ; les groupes secondaires sont ceux de /etc/group dont la liste de membres cite le compte ; id montre les deux.'
  }),

  entry({
    id: 'lx-c5-e8',
    title: 'Terminal : lire les groupes avec id et groups',
    language: 'shell-sim',
    machine: M_E8,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.id', 'cmd.groups', 'cmd.cat', 'concept.groupe-principal', 'concept.groupe-secondaire', 'concept.group-fichier'],
      format: 'Terminal simulé',
      context: 'Vous voulez savoir à quels groupes appartient votre compte, et à quels groupes appartient celui d’une collègue, avant de lui confier un travail.',
      given: 'Le prompt « awa@bureau:~$ » est affiché. Vous disposez de id, groups et cat. Le compte de votre collègue s’appelle mia.',
      expected: '1) Affichez votre identité complète : UID, GID et groupes de votre propre compte. 2) Affichez les groupes du compte mia. 3) Affichez le fichier qui décrit les groupes. ' + CONSOLE_NOTE,
      example: 'Sur une autre machine, tom taperait « id » puis « groups lea » : la console afficherait « uid=1000(tom) gid=1000(tom) groupes=1000(tom),1100(labo) » puis « lea : lea ». ' + ANSWER_NOTE,
      success: 'La console affiche « uid=1000(awa) gid=1000(awa) groupes=1000(awa),27(sudo),1005(dev) », puis « mia : mia dev », puis les cinq lignes de /etc/group.',
      hints: [
        'id sans argument décrit le compte qui tape la commande ; id suivi d’un login décrit ce compte.',
        'groups suivi d’un login affiche les noms des groupes de ce compte, le groupe principal en premier.',
        'Le fichier des groupes est /etc/group.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Votre identité  2. Les groupes de mia  3. Le fichier des groupes']),
    examples: [{
      stdin: '',
      expected: 'tom@poste-tom:~$ id\nuid=1000(tom) gid=1000(tom) groupes=1000(tom),1100(labo)\ntom@poste-tom:~$ groups lea\nlea : lea',
      machine: tom({ '/etc/passwd': text(TOM_PASSWD), '/etc/group': text('tom:x:1000:\nlea:x:1001:\nlabo:x:1100:tom\n') }, { allow: ['id', 'groups', 'cat'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: 'uid=1000(awa) gid=1000(awa) groupes=1000(awa),27(sudo),1005(dev)\nmia : mia dev\n' + GROUP_E8.trim() },
      {
        label: 'Même séance sur une autre machine',
        stdin: '',
        expected: 'uid=1000(awa) gid=1004(equipe) groupes=1004(equipe)\nmia : mia sudo equipe\n' + GROUP_E8_B.trim(),
        hint: 'La séance est rejouée sur une autre machine (autres groupes, autre groupe principal) : tapez les commandes, ne recopiez pas la sortie.',
        machine: M_E8_B,
        state: { expectFs: [{ path: '/etc/group', type: 'file' }] }
      }
    ],
    solution: 'id\ngroups mia\ncat /etc/group\n',
    takeaway: 'id affiche l’UID, le GID et tous les groupes d’un compte, groups leurs noms ; le fichier /etc/group donne la liste des membres de chaque groupe.'
  }),

  entry({
    id: 'lx-c5-e9',
    title: 'Terminal : ouvrir un compte avec sudo useradd',
    language: 'shell-sim',
    machine: M_E9,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.sudo', 'cmd.useradd', 'opt.useradd-m', 'opt.useradd-s', 'cmd.cat', 'cmd.ls', 'concept.repertoire-personnel', 'concept.shell-connexion', 'concept.passwd-fichier'],
      format: 'Terminal simulé',
      context: 'Une stagiaire, Ines, arrive demain : vous lui ouvrez un compte sur le portail de l’entreprise, puis vous contrôlez le résultat.',
      given: 'Le prompt « awa@portail:~$ » est affiché ; awa est un utilisateur ordinaire. Vous disposez de sudo, useradd, cat et ls. Dans ce terminal simulé, sudo ne demande aucun mot de passe.',
      expected: '1) En administrateur (avec sudo), créez le compte ines, avec son répertoire personnel et le shell /bin/bash. 2) Affichez le fichier qui décrit les comptes. 3) Listez le dossier qui contient les dossiers personnels. ' + CONSOLE_NOTE,
      example: 'Sur une autre machine, tom taperait « sudo useradd -m max » puis « ls /home » : la console afficherait « lea max tom » (le compte max est créé avec son répertoire personnel). ' + ANSWER_NOTE,
      success: 'La console affiche les lignes de comptes dont la nouvelle « ines:x:1002:1002::/home/ines:/bin/bash », puis « awa ines zoe » ; le dossier /home/ines existe.',
      hints: [
        'useradd ajoute un compte ; les commandes qui modifient les comptes demandent les droits d’administrateur : on les fait précéder de sudo.',
        'Sans option, useradd ne crée pas le répertoire personnel et choisit un shell par défaut : une option crée le répertoire, une autre fixe le shell.',
        'Après la création, cat sur le fichier des comptes montre la nouvelle ligne ; ls sur /home montre le nouveau dossier.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Créer le compte ines avec sudo  2. Afficher les comptes  3. Lister /home']),
    examples: [{
      stdin: '',
      expected: 'tom@poste-tom:~$ sudo useradd -m max\ntom@poste-tom:~$ ls /home\nlea max tom',
      machine: tom({ '/etc/passwd': text(TOM_PASSWD), '/etc/group': text('tom:x:1000:\nlea:x:1001:\n') }, { allow: ['sudo', 'useradd', 'cat', 'ls'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: PASSWD_E9.trim() + '\n' + INES_E9.trim() + '\nawa ines zoe' },
      {
        label: 'Compte, dossier et shell',
        stdin: '',
        expected: PASSWD_E9.trim() + '\n' + INES_E9.trim() + '\nawa ines zoe',
        hint: 'Le compte ines doit exister avec son répertoire personnel /home/ines et le shell /bin/bash ; les autres comptes et les groupes existants ne changent pas.',
        state: { expectFs: [
          { path: '/home/ines', type: 'dir' },
          { path: '/etc/passwd', type: 'file', content: PASSWD_E9 + INES_E9 },
          { path: '/etc/group', type: 'file', content: GROUP_E9 + 'ines:x:1002:\n' }
        ] }
      },
      {
        label: 'Même séance sur une autre machine',
        stdin: '',
        expected: PASSWD_E9_B.trim() + '\n' + INES_E9_B.trim() + '\nawa ines lou tarek',
        hint: 'La séance est rejouée sur une autre machine (autres comptes, autres numéros) : tapez les commandes, ne recopiez pas la sortie.',
        machine: M_E9_B,
        state: { expectFs: [{ path: '/home/ines', type: 'dir' }] }
      }
    ],
    solution: 'sudo useradd -m -s /bin/bash ines\ncat /etc/passwd\nls /home\n',
    takeaway: 'sudo useradd -m -s /bin/bash login ouvre un compte avec son répertoire personnel et son shell : la nouvelle ligne de /etc/passwd et le nouveau dossier de /home en sont la preuve.'
  }),

  entry({
    id: 'lx-c5-e10',
    title: 'Créer, renommer, déplacer, supprimer un compte',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.useradd', 'opt.useradd-m', 'cmd.usermod', 'opt.usermod-l', 'opt.usermod-d', 'opt.usermod-m', 'cmd.userdel', 'opt.userdel-r', 'concept.uid-gid', 'cmd.sudo'],
      format: 'QCM d’association, menu fermé et saisie courte',
      context: 'Vous gérez les comptes d’un petit service : une collègue, Nadir, arrive, change de login, déménage son dossier, puis quitte l’entreprise.',
      given: 'Cas 1 : trois tâches sur le compte nadir et quatre commandes dont une est un intrus. Cas 2 : le dossier personnel de nadir doit passer de /home/nadir à /home/nadir2, avec tout son contenu. Cas 3 : /etc/passwd contient déjà awa (UID 1000) et zoe (UID 1001).',
      expected: 'Cas 1 : associez chaque tâche à la commande qui la réalise, la commande en trop reste non associée. Cas 2 : choisissez la commande qui déplace le dossier et son contenu. Cas 3 : saisissez l’UID que recevra le prochain compte créé avec useradd.',
      example: 'Pour la tâche « créer le compte lou avec son répertoire personnel » et la commande « sudo useradd -m lou », on relie la tâche à sa propre commande. ' + ANSWER_NOTE,
      success: 'Cas 1 : trois tâches reliées à la bonne commande, l’intrus laissé de côté ; cas 2 : la commande qui combine le nouveau dossier et l’option qui déplace le contenu ; cas 3 : l’UID qui suit le plus élevé.',
      hints: [
        'useradd crée un compte (avec -m pour son répertoire), usermod -l change le login, userdel supprime ; userdel -r supprime aussi le répertoire personnel.',
        'usermod -d change le répertoire personnel indiqué dans /etc/passwd ; sans l’option qui déplace le contenu, les fichiers restent à l’ancien emplacement.',
        'useradd attribue un UID de plus que le plus élevé des UID ordinaires déjà utilisés (à partir de 1000).'
      ]
    },
    starter: grid('lx-c5-e10', 'Créer, renommer, déplacer, supprimer un compte', [
      {
        label: 'Trois tâches',
        data: ['Reliez chaque tâche à la commande qui la réalise. Une commande est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Créer le compte nadir avec son répertoire personnel',
            'Renommer le login du compte nadir en nadir2',
            'Supprimer le compte nadir et son répertoire personnel'
          ],
          right: [
            'sudo usermod -l nadir2 nadir',
            'sudo userdel -r nadir',
            'sudo useradd -m nadir',
            'sudo userdel nadir'
          ],
          allowNone: true
        })
      },
      {
        label: 'Déplacer le dossier',
        data: ['Le dossier personnel de nadir doit passer de /home/nadir à /home/nadir2, avec tout son contenu.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'sudo usermod -d /home/nadir2 nadir',
          'sudo usermod -d /home/nadir2 -m nadir',
          'sudo useradd -m /home/nadir2'
        ] })
      },
      {
        label: 'Le prochain UID',
        data: ['/etc/passwd contient déjà awa (UID 1000) et zoe (UID 1001).', 'Quel UID recevra le prochain compte créé avec useradd ?', 'Saisissez le nombre seul.'],
        widget: 'number'
      }
    ]),
    examples: [{ stdin: 'Pour la tâche « créer le compte lou avec son répertoire personnel » et la commande « sudo useradd -m lou », on relie la tâche à sa commande : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Trois tâches', stdin: 'cas:1', expected: '1=3 2=1 3=2' },
      { label: 'Déplacer le dossier', stdin: 'cas:2', expected: '2' },
      { label: 'Prochain UID', stdin: 'cas:3', expected: '1002', mode: 'exact' }
    ],
    solution: gridSolution(['1=3 2=1 3=2', '2', '1002']),
    takeaway: 'useradd -m crée le compte et son dossier, usermod -l renomme le login, usermod -d … -m déplace le dossier avec son contenu, userdel -r supprime le compte et son dossier ; l’UID suivant est un de plus que le plus élevé.'
  }),

  entry({
    id: 'lx-c5-e11',
    title: 'Groupes : choisir la commande',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.groupadd', 'cmd.groupdel', 'cmd.usermod', 'opt.usermod-aG', 'opt.usermod-G', 'opt.useradd-g', 'opt.useradd-G', 'concept.groupe-principal', 'concept.groupe-secondaire'],
      format: 'QCM d’association, menu fermé et saisie courte',
      context: 'Une équipe de développement, dev, se constitue : vous créez son groupe, vous y rattachez des comptes, sans casser leurs autres appartenances.',
      given: 'Cas 1 : trois tâches sur le groupe dev et le compte ben, et quatre commandes dont une est un intrus. Cas 2 : le groupe dev existe ; le compte rose n’existe pas encore. Cas 3 : le compte rose appartient aux groupes secondaires sudo et compta.',
      expected: 'Cas 1 : associez chaque tâche à la commande qui la réalise, la commande en trop reste non associée. Cas 2 : choisissez la commande qui crée rose avec dev pour groupe principal. Cas 3 : saisissez le nombre de groupes secondaires de rose après « sudo usermod -G dev rose ».',
      example: 'Pour la tâche « créer le groupe club » et la commande « sudo groupadd club », on relie la tâche à sa propre commande. ' + ANSWER_NOTE,
      success: 'Cas 1 : trois tâches reliées à la bonne commande, l’intrus laissé de côté ; cas 2 : la commande dont l’option désigne le groupe principal ; cas 3 : le nombre de groupes qui restent quand -G remplace la liste.',
      hints: [
        'groupadd crée un groupe, groupdel le supprime ; pour rattacher un compte existant à un groupe sans retirer les autres, usermod prend l’option qui ajoute.',
        'Avec useradd, l’option en minuscule désigne le groupe principal, celle en majuscule les groupes secondaires.',
        'Sans l’option d’ajout, usermod -G remplace toute la liste des groupes secondaires par celle qu’on lui donne.'
      ]
    },
    starter: grid('lx-c5-e11', 'Groupes : choisir la commande', [
      {
        label: 'Trois tâches',
        data: ['Reliez chaque tâche à la commande qui la réalise. Une commande est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Créer le groupe dev',
            'Ajouter le compte ben au groupe dev, sans toucher à ses autres groupes',
            'Supprimer le groupe dev'
          ],
          right: [
            'sudo groupdel dev',
            'sudo usermod -G dev ben',
            'sudo usermod -aG dev ben',
            'sudo groupadd dev'
          ],
          allowNone: true
        })
      },
      {
        label: 'Groupe principal à la création',
        data: ['Le groupe dev existe. Créer le compte rose avec dev pour groupe principal.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'sudo useradd -m -G dev rose',
          'sudo useradd -m -g dev rose',
          'sudo useradd -m -s dev rose'
        ] })
      },
      {
        label: 'Remplacer la liste',
        data: ['Le compte rose appartient aux groupes secondaires sudo et compta.', 'On tape : sudo usermod -G dev rose', 'Combien de groupes secondaires rose a-t-elle ensuite ?', 'Saisissez le nombre seul.'],
        widget: 'number'
      }
    ]),
    examples: [{ stdin: 'Pour la tâche « créer le groupe club » et la commande « sudo groupadd club », on relie la tâche à sa commande : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Trois tâches', stdin: 'cas:1', expected: '1=4 2=3 3=1' },
      { label: 'Groupe principal', stdin: 'cas:2', expected: '2' },
      { label: 'Liste remplacée', stdin: 'cas:3', expected: '1', mode: 'exact' }
    ],
    solution: gridSolution(['1=4 2=3 3=1', '2', '1']),
    takeaway: 'groupadd crée un groupe, groupdel le supprime ; usermod -aG ajoute aux groupes secondaires sans retirer les autres, alors que -G seul remplace la liste ; useradd -g fixe le groupe principal, -G les secondaires.'
  }),

  entry({
    id: 'lx-c5-e12',
    title: 'Terminal : monter un groupe de projet',
    language: 'shell-sim',
    machine: M_E12,
    contract: {
      level: 'autonome',
      notions: ['cmd.sudo', 'cmd.groupadd', 'cmd.useradd', 'opt.useradd-m', 'opt.useradd-G', 'cmd.usermod', 'opt.usermod-aG', 'cmd.id', 'cmd.cat', 'concept.group-fichier'],
      format: 'Terminal simulé',
      context: 'Un projet démarre : il lui faut son groupe, une nouvelle recrue, Kenza, et un collègue déjà présent, Yanis, qui doit conserver ses appartenances actuelles.',
      given: 'Le prompt « awa@poste-pro:~$ » est affiché ; awa est un utilisateur ordinaire. Vous disposez de sudo, groupadd, useradd, usermod, cat et id. Dans ce terminal simulé, sudo ne demande aucun mot de passe.',
      expected: '1) En administrateur, créez le groupe projet. 2) Créez le compte kenza avec son répertoire personnel et le groupe secondaire projet. 3) Rattachez le compte existant yanis au groupe projet, sans lui retirer ses autres groupes. 4) Affichez le fichier qui décrit les groupes. 5) Affichez l’identité de yanis. ' + CONSOLE_NOTE,
      example: 'Sur une autre machine, tom créerait le groupe club et y rattacherait lea : après « id lea », la console afficherait « uid=1001(lea) gid=1001(lea) groupes=1001(lea),1002(club) ». ' + ANSWER_NOTE,
      success: 'La console affiche le fichier des groupes, où projet compte kenza et yanis comme membres, puis « uid=1001(yanis) gid=1001(yanis) groupes=1001(yanis),27(sudo),1002(projet) » ; /home/kenza existe.',
      hints: [
        'Créez d’abord le groupe : on ne peut rattacher un compte qu’à un groupe qui existe.',
        'Un compte neuf peut recevoir ses groupes secondaires dès sa création ; un compte existant se modifie avec usermod, en ajoutant au lieu de remplacer.',
        'cat sur /etc/group et id suivi du login permettent de vérifier le résultat.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Le groupe  2. Le compte kenza  3. Rattacher yanis  4. Le fichier des groupes  5. L’identité de yanis']),
    examples: [{
      stdin: '',
      expected: 'tom@poste-tom:~$ sudo groupadd club\ntom@poste-tom:~$ sudo usermod -aG club lea\ntom@poste-tom:~$ id lea\nuid=1001(lea) gid=1001(lea) groupes=1001(lea),1002(club)',
      machine: tom({ '/etc/passwd': text(TOM_PASSWD), '/etc/group': text('tom:x:1000:\nlea:x:1001:\n') }, { allow: ['sudo', 'groupadd', 'useradd', 'usermod', 'cat', 'id'] })
    }],
    tests: [
      {
        label: 'Sortie des commandes',
        stdin: '',
        expected: 'root:x:0:\nsudo:x:27:awa,yanis\nawa:x:1000:\nyanis:x:1001:\nprojet:x:1002:kenza,yanis\nkenza:x:1003:\nuid=1001(yanis) gid=1001(yanis) groupes=1001(yanis),27(sudo),1002(projet)'
      },
      {
        label: 'Groupe, compte et rattachement',
        stdin: '',
        expected: 'root:x:0:\nsudo:x:27:awa,yanis\nawa:x:1000:\nyanis:x:1001:\nprojet:x:1002:kenza,yanis\nkenza:x:1003:\nuid=1001(yanis) gid=1001(yanis) groupes=1001(yanis),27(sudo),1002(projet)',
        hint: 'Le groupe projet doit contenir kenza et yanis (yanis garde sudo), et le dossier /home/kenza doit exister : on ne répond pas de mémoire, il faut taper les commandes.',
        state: { expectFs: [
          { path: '/home/kenza', type: 'dir' },
          // Le shell de connexion n'est pas demandé : /etc/passwd n'est pas comparé en entier (-s /bin/bash est légitime) ; le groupe principal
          // kenza (1003) dans /etc/group prouve que le compte a été créé par useradd.
          { path: '/etc/group', type: 'file', content: 'root:x:0:\nsudo:x:27:awa,yanis\nawa:x:1000:\nyanis:x:1001:\nprojet:x:1002:kenza,yanis\nkenza:x:1003:\n' }
        ] }
      },
      {
        label: 'Même séance sur une autre machine',
        stdin: '',
        expected: 'root:x:0:\nsudo:x:27:awa\nawa:x:1000:\nyanis:x:1001:\nmaeva:x:1002:\ncompta:x:1005:maeva\nprojet:x:1006:kenza,yanis\nkenza:x:1003:\nuid=1001(yanis) gid=1001(yanis) groupes=1001(yanis),1006(projet)',
        hint: 'La séance est rejouée sur une autre machine (autres comptes, autres numéros) : tapez les commandes, ne recopiez pas la sortie.',
        machine: M_E12_B,
        state: { expectFs: [{ path: '/home/kenza', type: 'dir' }] }
      }
    ],
    solution: 'sudo groupadd projet\nsudo useradd -m -G projet kenza\nsudo usermod -aG projet yanis\ncat /etc/group\nid yanis\n',
    takeaway: 'On crée le groupe, puis on y rattache : useradd -G à la création d’un compte, usermod -aG pour un compte existant (sans -a, les autres groupes secondaires seraient perdus) ; cat /etc/group et id vérifient.'
  }),

  entry({
    id: 'lx-c5-e13',
    title: 'Diagnostiquer des comptes et des groupes',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.passwd-fichier', 'concept.group-fichier', 'concept.groupe-principal', 'concept.groupe-secondaire', 'cmd.usermod', 'opt.usermod-aG', 'cmd.userdel', 'opt.userdel-r'],
      format: 'Menus fermés et saisie courte',
      context: 'On vous remet des extraits des fichiers de comptes d’un serveur pour préparer trois interventions : lire, modifier, supprimer.',
      given: 'Extrait de /etc/passwd :\nroot:x:0:0:root:/root:/bin/bash\nravi:x:1003:1003:Ravi Nair:/home/ravi:/bin/bash\nzita:x:1004:1010:Zita Roy:/home/zita:/bin/bash\nExtrait de /etc/group :\nsudo:x:27:ravi\nravi:x:1003:\ncompta:x:1010:zita',
      expected: 'Cas 1 : saisissez le nom du groupe principal de zita. Cas 2 : ravi est déjà membre secondaire de sudo et doit aussi entrer dans le groupe compta en gardant sudo ; choisissez la commande. Cas 3 : on supprime zita avec « sudo userdel zita » (sans option) ; choisissez ce qu’il reste d’elle sur le disque.',
      example: 'Pour la ligne de passwd « kim:x:1030:1031:Kim Noir:/home/kim:/bin/sh » et la question « quel est le login ? », on saisit le premier champ : kim. ' + ANSWER_NOTE,
      success: 'Cas 1 : le groupe dont le GID est le quatrième champ de la ligne de zita ; cas 2 : la commande qui ajoute sans remplacer ; cas 3 : ce que userdel laisse quand on n’y ajoute pas l’option de suppression du répertoire.',
      hints: [
        'Le quatrième champ de /etc/passwd est un GID : cherchez-le dans /etc/group, où le troisième champ de chaque ligne est un GID.',
        'Pour ajouter un groupe secondaire sans perdre les autres, usermod demande l’option -a avec -G.',
        'userdel seul retire le compte ; son répertoire personnel et ses fichiers restent, sauf si l’on ajoute l’option -r.'
      ]
    },
    starter: grid('lx-c5-e13', 'Diagnostiquer des comptes et des groupes', [
      {
        label: 'Le groupe principal de zita',
        data: [
          'Extrait de /etc/passwd : zita:x:1004:1010:Zita Roy:/home/zita:/bin/bash',
          'Extrait de /etc/group : sudo:x:27:ravi | ravi:x:1003: | compta:x:1010:zita',
          'Saisissez le nom du groupe principal de zita.'
        ]
      },
      {
        label: 'Ajouter sans retirer',
        data: ['ravi est déjà membre secondaire de sudo ; il doit aussi entrer dans le groupe compta en gardant sudo.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'sudo usermod -G compta ravi',
          'sudo usermod -aG compta ravi',
          'sudo groupadd compta ravi'
        ] })
      },
      {
        label: 'Supprimer un compte',
        data: ['On supprime le compte zita avec : sudo userdel zita', 'Que reste-t-il d’elle sur le disque ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Rien : le compte et le répertoire personnel sont supprimés',
          'Son répertoire personnel /home/zita et ses fichiers',
          'Son compte, désormais sans mot de passe'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour la ligne « kim:x:1030:1031:Kim Noir:/home/kim:/bin/sh » et la question « quel est le login ? », on saisit le premier champ : kim.', expected: 'kim' }],
    tests: [
      { label: 'Groupe principal', stdin: 'cas:1', expected: 'compta', mode: 'exact' },
      { label: 'Ajouter sans retirer', stdin: 'cas:2', expected: '2' },
      { label: 'Supprimer un compte', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['compta', '2', '2']),
    takeaway: 'Le groupe principal est le GID du quatrième champ de /etc/passwd ; usermod -aG ajoute un groupe secondaire sans retirer les autres ; userdel sans -r laisse le répertoire personnel.'
  })
];

// Le catalogue s'ouvre sur les exercices de code (terminal simulé), puis les grilles : le cours est classé d'après son premier exercice
// (tests/native-exercise-component.test.js). L'affichage, lui, est trié par identifiant par le générateur de labs.
module.exports = [
  ...exercises.filter((exercise) => exercise.language !== 'analyse'),
  ...exercises.filter((exercise) => exercise.language === 'analyse')
];
