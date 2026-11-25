'use strict';

/**
 * Exercices du chapitre 4 de « Linux B1 » (Vague 2) : source UNIQUE, même structure que ./chapitre3-exercices.js.
 *
 * Chaque entrée porte à la fois
 *  - le contrat pédagogique (A.5 : level, notions, format, context, given, expected, example, success),
 *    lu par le gabarit de chapitre V2 (scripts/chapter-template.js) pour la matrice Notion et la validation ;
 *  - la forme du catalogue (brief, starter, tests cachés, solution…) lue par server/exercises/index.js.
 * L'énoncé affiché (`brief`) est GÉNÉRÉ à partir du contrat : il ne peut pas diverger.
 *
 * Identifiants : lx-c4-e4 à lx-c4-e13. Les identifiants lx-c4-e1..e3 existent déjà au catalogue (anciens ateliers Bash : chmod octal,
 * chmod symbolique, droits et accès, hors programme de ce chapitre) : ils NE SONT PAS réutilisés, car la progression est stockée par
 * identifiant (un nouvel énoncé sous un ancien identifiant ferait croire à un élève qu'il l'a déjà réussi). Même règle que pour
 * lx-c1-e4..e12, lx-c2-e4..e14 et lx-c3-e4..e15.
 *
 * Formats : « analyse » (saisie, avec composants ordre / association / menu : assets/js/lab-widgets.js) et
 * « shell-sim » (terminal simulé : liste blanche par exercice ; correction par sortie ET commandes tapées ou état final de l'arbre).
 *
 * Pourquoi deux terminaux seulement : installer Debian ne se pratique pas dans un terminal simulé (l'installateur est un assistant, pas un
 * shell), et lsblk, swapon ou apt ne sont pas simulés (les commandes du terminal du cours restent celles des chapitres 1 à 3). Les deux
 * terminaux portent sur ce que l'installation laisse sur disque et que l'on relit avec cat, ls et cp : nom de la machine
 * (/etc/hostname), dépôts (/etc/apt/sources.list), montages (/etc/fstab). Tout le reste est en grilles « analyse ».
 *
 * Machines simulées : utilisateur awa ; les exemples « voisins » montrent une AUTRE machine (utilisateur tom, autre nom de machine), avec
 * d'autres noms de fichiers, et sont rejoués par tests/exercise-solutions.test.js. Les contenus de fichiers sont courts et se terminent
 * par un saut de ligne, comme ceux que « echo » écrit. Les fichiers de configuration des machines simulées sont SIMPLIFIÉS (noms de
 * périphérique à la place des UUID que l'installateur écrit en général dans /etc/fstab).
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 4);

const dir = { type: 'dir' };
const file = { type: 'file', content: '' };
const text = (content) => ({ type: 'file', content });

// Squelette commun des machines (arbre d'une Debian minimale) ; chaque exercice y ajoute son dossier personnel.
const SYSTEM = {
  '/': dir, '/bin': dir, '/boot': dir, '/dev': dir, '/etc': dir, '/home': dir, '/lib': dir, '/proc': dir, '/root': dir,
  '/sbin': dir, '/tmp': dir, '/usr': dir, '/var': dir,
  '/etc/hostname': file, '/etc/passwd': file
};

const machine = (fs, extra) => ({ user: 'awa', host: 'debian', fs: { ...SYSTEM, ...fs }, tilde: true, ...extra });

const TERMINAL_STARTER = (lines) => ['# Terminal simulé : machine et utilisateur indiqués par le prompt. Commandes disponibles : voir l’énoncé.', '# Une commande par ligne ; lancez pour voir le résultat.']
  .concat(lines || []).join('\n') + '\n';

// e5 : machine fraîchement installée ; on relit le nom de la machine, les dépôts et les dossiers personnels ; allow = pwd, ls, cd, cat.
const SOURCES_E5 = 'deb http://ftp.fr.debian.org/debian bookworm main\ndeb http://security.debian.org/debian-security bookworm-security main\n';
const M_E5_B = machine({
  '/home/awa': dir, '/home/zoe': dir, '/etc/hostname': text('poste-b\n'), '/etc/apt': dir,
  '/etc/apt/sources.list': text('deb http://ftp.nl.debian.org/debian bookworm main\n')
}, { host: 'poste-b', allow: ['pwd', 'ls', 'cd', 'cat'] });
const M_E5 = machine({
  '/home/awa': dir, '/etc/hostname': text('serveur-tp\n'), '/etc/apt': dir, '/etc/apt/sources.list': text(SOURCES_E5)
}, { host: 'serveur-tp', allow: ['pwd', 'ls', 'cd', 'cat'] });

// e9 : sauvegarder la liste des dépôts puis relire /etc/fstab ; allow = pwd, ls, cd, cp, cat.
const SOURCES_E9 = 'deb http://ftp.es.debian.org/debian bookworm main\ndeb http://deb.debian.org/debian bookworm-updates main\n';
const FSTAB_E9 = '# <file system> <mount point> <type> <options> <dump> <pass>\n/dev/sda1 / ext4 errors=remount-ro 0 1\n/dev/sda5 none swap sw 0 0\n';
const M_E9 = machine({
  '/home/awa': dir, '/home/awa/notes.txt': text('revoir fstab\n'),
  '/etc/apt': dir, '/etc/apt/sources.list': text(SOURCES_E9), '/etc/fstab': text(FSTAB_E9)
}, { host: 'portail', allow: ['pwd', 'ls', 'cd', 'cp', 'cat'] });

// Machines « voisines » des exemples visibles : autre utilisateur, autre nom de machine, autres noms ; chaque séance montrée est rejouée par les tests.
const TOM = { '/': dir, '/etc': dir, '/home': dir, '/home/tom': dir, '/home/lea': dir, '/tmp': dir };
const tom = (fs, extra) => ({ user: 'tom', host: 'poste-tom', fs: { ...TOM, ...fs }, tilde: true, ...extra });

const ANSWER_NOTE = 'Ce cas voisin n’est pas celui évalué.';

const exercises = [
  entry({
    id: 'lx-c4-e4',
    title: 'Choisir le support d’installation',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.iso', 'concept.netinst', 'concept.machine-virtuelle'],
      format: 'QCM d’association et menus fermés',
      context: 'Votre classe doit installer Debian 12 pour un TP : avant de télécharger quoi que ce soit, vous vérifiez que vous savez de quoi l’on parle et ce que l’on peut risquer.',
      given: 'Cas 1 : trois termes (image ISO, machine virtuelle, Bookworm) et quatre descriptions dont une est un intrus. Cas 2 : une image netinst lancée sur une machine reliée au réseau. Cas 3 : un TP en salle, où l’on ne veut prendre aucun risque pour le disque de l’ordinateur de la salle.',
      expected: 'Cas 1 : associez chaque terme à sa description, la description en trop reste non associée. Cas 2 : choisissez ce que fait l’image netinst. Cas 3 : choisissez la façon d’installer qui ne touche pas au disque de l’ordinateur de la salle.',
      example: 'Pour le terme « clé USB amorçable » et la description « un support physique sur lequel on copie l’image pour démarrer dessus », on relie le terme à sa propre description. ' + ANSWER_NOTE,
      success: 'Cas 1 : trois termes reliés à la bonne description, l’intrus laissé de côté ; cas 2 : le rôle de l’image netinst ; cas 3 : l’installation qui écrit sur un disque virtuel.',
      hints: [
        'Une image ISO est un fichier ; une machine virtuelle est un ordinateur simulé par un logiciel.',
        'Dans « netinst », « net » veut dire réseau : l’image seule ne contient pas tout.',
        'Dans une machine virtuelle, l’installateur écrit sur un disque virtuel, pas sur les partitions de la machine qui l’héberge.'
      ]
    },
    starter: grid('lx-c4-e4', 'Choisir le support d’installation', [
      {
        label: 'Trois termes',
        data: ['Reliez chaque terme à sa description. Une description est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['image ISO', 'machine virtuelle', 'Bookworm'],
          right: [
            'Un ordinateur simulé par logiciel, avec son propre disque virtuel',
            'Un fichier qui reproduit le contenu d’un support d’installation',
            'Un outil qui découpe un disque en partitions',
            'Le nom de code de Debian 12'
          ],
          allowNone: true
        })
      },
      {
        label: 'Que fait netinst ?',
        data: ['Une image netinst est lancée sur une machine reliée au réseau.', 'Que fait-elle ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Elle installe tout depuis l’image, sans jamais utiliser le réseau',
          'Elle installe un système de base, puis télécharge les autres paquets sur le réseau',
          'Elle copie Debian sur l’ordinateur voisin'
        ] })
      },
      {
        label: 'Un TP sans risque',
        data: ['Le TP a lieu en salle : le disque de l’ordinateur de la salle ne doit pas être touché.', 'Choisissez la façon d’installer.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Installer directement sur le disque de l’ordinateur de la salle',
          'Écraser le disque de l’ordinateur de la salle avec l’image',
          'Installer dans une machine virtuelle, sur un disque virtuel'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour « clé USB amorçable » et « un support physique sur lequel on copie l’image pour démarrer dessus », on relie le terme à sa description : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Trois termes', stdin: 'cas:1', expected: '1=2 2=1 3=4' },
      { label: 'Rôle de netinst', stdin: 'cas:2', expected: '2' },
      { label: 'Installation sans risque', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1=2 2=1 3=4', '2', '3']),
    takeaway: 'Une image ISO est un fichier d’installation, netinst en est la version légère qui télécharge le reste, et une machine virtuelle installe sur un disque virtuel sans toucher à la machine qui l’héberge.'
  }),

  entry({
    id: 'lx-c4-e5',
    title: 'Terminal : relever ce que l’installation a enregistré',
    language: 'shell-sim',
    machine: M_E5,
    contract: {
      level: 'guidé',
      notions: ['cmd.cat', 'cmd.ls', 'concept.hostname', 'concept.sources-list', 'concept.depot'],
      format: 'Terminal simulé',
      context: 'Vous venez d’installer Debian 12 dans une machine virtuelle. Avant d’aller plus loin, vous relevez ce que l’installateur a enregistré : le nom de la machine, la liste des dépôts et les dossiers personnels.',
      given: 'Le prompt « awa@serveur-tp:~$ » est affiché. Vous disposez de pwd, ls, cd et cat.',
      expected: 'Tapez, dans cet ordre : cat sur le fichier qui contient le nom de la machine ; cat sur le fichier qui liste les dépôts ; ls sur le dossier qui contient les dossiers personnels des utilisateurs. La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).',
      example: 'Sur une autre machine, tom taperait « cat /etc/os-release » puis « ls /etc/ssh » : la console afficherait « PRETTY_NAME="Debian GNU/Linux 12 (bookworm)" » puis « ssh_config ». ' + ANSWER_NOTE,
      success: 'La console affiche le nom de la machine, « serveur-tp », puis les deux lignes de dépôt, puis le contenu du dossier des dossiers personnels, « awa ».',
      hints: [
        'cat affiche le contenu d’un fichier, ls celui d’un dossier.',
        'Repensez aux répertoires standard du chapitre 2 : la configuration du système est dans /etc, les dossiers personnels des utilisateurs sont sous /home.',
        'Un chemin qui commence par une barre oblique se lit depuis la racine, quel que soit le dossier où vous êtes.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Le nom de la machine', '# 2. La liste des dépôts', '# 3. Les dossiers personnels']),
    examples: [{
      stdin: '',
      expected: 'tom@poste-tom:~$ cat /etc/os-release\nPRETTY_NAME="Debian GNU/Linux 12 (bookworm)"\ntom@poste-tom:~$ ls /etc/ssh\nssh_config',
      machine: tom({ '/etc/os-release': text('PRETTY_NAME="Debian GNU/Linux 12 (bookworm)"\n'), '/etc/ssh': dir, '/etc/ssh/ssh_config': file }, { allow: ['pwd', 'ls', 'cd', 'cat'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: 'serveur-tp\ndeb http://ftp.fr.debian.org/debian bookworm main\ndeb http://security.debian.org/debian-security bookworm-security main\nawa' },
      {
        label: 'Même séance sur une autre machine',
        stdin: '',
        expected: 'poste-b\ndeb http://ftp.nl.debian.org/debian bookworm main\nawa zoe',
        hint: 'La séance est rejouée sur une autre machine (autre nom, autres dépôts, autres dossiers personnels) : tapez les commandes, ne recopiez pas la sortie.',
        machine: M_E5_B,
        // Critère d'état : le fichier lu existe toujours (aucune commande autorisée ne peut le modifier) ; il distingue ce test du premier pour le
        // catalogue. La preuve réelle est la sortie sur DEUX machines, sans imposer la forme des commandes (absolu, cd puis relatif, un seul cat…).
        state: { expectFs: [{ path: '/etc/hostname', type: 'file' }] }
      }
    ],
    solution: 'cat /etc/hostname\ncat /etc/apt/sources.list\nls /home\n',
    takeaway: 'L’installation laisse des fichiers que l’on relit avec cat : le nom de la machine dans /etc/hostname, les dépôts dans /etc/apt/sources.list ; les dossiers personnels sont sous /home.'
  }),

  entry({
    id: 'lx-c4-e6',
    title: 'L’installateur pas à pas et les comptes',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.hostname', 'concept.compte-root', 'cmd.su', 'cmd.sudo', 'concept.selection-logiciels', 'concept.grub'],
      format: 'Ordre, association et menus fermés',
      context: 'Vous préparez la fiche de l’installation de Debian 12 que vous ferez en salle : l’ordre des écrans, les comptes que l’on crée et les commandes pour agir en administrateur.',
      given: 'Cas 1 : cinq étapes de l’installateur, mélangées. Cas 2 : trois éléments (su, sudo, le fichier /etc/hostname) et quatre descriptions dont une est un intrus. Cas 3 : le compte root a tous les droits ; on crée pourtant aussi un utilisateur ordinaire.',
      expected: 'Cas 1 : remettez les étapes dans l’ordre habituel de l’installateur. Cas 2 : associez chaque élément à sa description, la description en trop reste non associée. Cas 3 : choisissez la raison pour laquelle on crée un utilisateur ordinaire.',
      example: 'Pour « (1) allumer l’ordinateur (2) taper son mot de passe (3) ouvrir sa session », l’ordre est 1, 2, 3 ; pour la commande pwd et la description « affiche le dossier courant », on relie la commande à sa propre description. ' + ANSWER_NOTE,
      success: 'Cas 1 : la langue d’abord, GRUB juste avant le redémarrage ; cas 2 : trois liens justes ; cas 3 : la raison liée aux conséquences d’une faute de frappe.',
      hints: [
        'L’installateur commence par la langue et le clavier ; le chargeur d’amorçage vient en dernier, avant le redémarrage.',
        'su change d’identité ; sudo exécute une seule commande avec les droits de l’administrateur ; le nom de la machine est enregistré dans un fichier.',
        'Root peut tout faire, y compris une erreur irréparable : on réserve ce compte aux moments où l’on en a besoin.'
      ]
    },
    starter: grid('lx-c4-e6', 'L’installateur pas à pas et les comptes', [
      {
        label: 'L’ordre des écrans',
        data: ['Remettez dans l’ordre habituel les étapes de l’installateur.'],
        widget: 'order ' + JSON.stringify({ items: [
          'Choisir la sélection de logiciels à installer',
          'Choisir la langue, le pays et le clavier',
          'Partitionner le disque',
          'Créer le compte de l’utilisateur ordinaire',
          'Installer le chargeur d’amorçage GRUB'
        ] })
      },
      {
        label: 'Trois éléments',
        data: ['Reliez chaque élément à sa description. Une description est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['su', 'sudo', '/etc/hostname'],
          right: [
            'Exécute une seule commande avec les droits de l’administrateur',
            'Efface le disque avant l’installation',
            'Fichier qui contient le nom de la machine',
            'Change d’identité, en général pour devenir root'
          ],
          allowNone: true
        })
      },
      {
        label: 'Pourquoi un utilisateur ordinaire ?',
        data: ['Le compte root a tous les droits.', 'Pourquoi crée-t-on aussi un utilisateur ordinaire ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Parce que root ne peut pas ouvrir de terminal',
          'Pour travailler au quotidien : une faute de frappe y fait moins de dégâts',
          'Parce que le compte root est supprimé après l’installation'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour « (1) allumer l’ordinateur (2) taper son mot de passe (3) ouvrir sa session », l’ordre est : 1 2 3.', expected: '1 2 3' }],
    tests: [
      { label: 'L’ordre des écrans', stdin: 'cas:1', expected: '2 4 3 1 5' },
      { label: 'Trois éléments', stdin: 'cas:2', expected: '1=4 2=1 3=3' },
      { label: 'Utilisateur ordinaire', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['2 4 3 1 5', '1=4 2=1 3=3', '2']),
    takeaway: 'L’installateur va de la langue au chargeur d’amorçage GRUB ; su devient root, sudo exécute une seule commande en administrateur, et l’on travaille au quotidien avec un utilisateur ordinaire.'
  }),

  entry({
    id: 'lx-c4-e7',
    title: 'Un schéma de partitionnement UEFI',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.partitionnement-guide', 'concept.swap', 'concept.uefi-bios', 'concept.partition', 'concept.systeme-fichiers', 'concept.montage'],
      format: 'Menus fermés et saisie courte',
      context: 'Vous installez Debian dans une machine virtuelle qui démarre en UEFI, avec un disque neuf : vous raisonnez sur le partitionnement avant de lancer l’installation.',
      given: 'Cas 1 : le disque /dev/sda porte quatre partitions : sda1 est formatée en FAT, sda2 est la racine, sda3 n’est montée sur aucun répertoire et sda4 est montée sur /home ; il faut relier sda1, sda3 et sda4 à leur usage (un usage est en trop). Cas 2 : une élève veut pouvoir réinstaller Debian sans toucher à ses documents personnels. Cas 3 : le système de fichiers que l’installateur propose par défaut pour la racine.',
      expected: 'Cas 1 : associez /dev/sda1, /dev/sda3 et /dev/sda4 à leur usage, l’usage en trop reste non associé. Cas 2 : choisissez le partitionnement adapté. Cas 3 : saisissez le nom du système de fichiers.',
      example: 'Pour une partition /dev/sdb1 qui sert de clé USB montée sur /mnt/cle et l’usage « une clé USB montée sur /mnt/cle », on relie la partition à son propre usage. ' + ANSWER_NOTE,
      success: 'Cas 1 : trois partitions reliées au bon usage ; cas 2 : le partitionnement avec /home séparé ; cas 3 : le nom du système de fichiers par défaut.',
      hints: [
        'Une partition système EFI est formatée en FAT ; l’espace d’échange (swap) n’est pas monté.',
        'Garder ses documents d’une installation à l’autre suppose qu’ils soient sur une partition que l’on ne reformate pas.',
        'La racine et /home reçoivent un système de fichiers de la famille ext vue au chapitre 2 : celui qui est proposé par défaut est le plus récent.'
      ]
    },
    starter: grid('lx-c4-e7', 'Un schéma de partitionnement UEFI', [
      {
        label: 'Quatre partitions',
        data: ['sda1 (formatée en FAT), sda2 (la racine /), sda3 (montée sur aucun répertoire) et sda4 (montée sur /home).', 'Reliez /dev/sda1, /dev/sda3 et /dev/sda4 à leur usage. Un usage est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['/dev/sda1', '/dev/sda3', '/dev/sda4'],
          right: [
            'L’espace d’échange (swap), qui n’est pas monté',
            'La partition système EFI, formatée en FAT',
            'Les dossiers personnels des utilisateurs, montés sur /home',
            'Le noyau Linux, monté sur /dev'
          ],
          allowNone: true
        })
      },
      {
        label: 'Réinstaller sans perdre ses documents',
        data: ['Une élève veut pouvoir réinstaller Debian sans toucher à ses documents personnels.', 'Quel partitionnement choisir ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Tout mettre dans une seule partition',
          'Placer /home sur une partition séparée',
          'Supprimer la partition d’échange'
        ] })
      },
      {
        label: 'Système de fichiers par défaut',
        data: ['L’installateur propose un système de fichiers par défaut pour la racine.', 'Saisissez son nom.']
      }
    ]),
    examples: [{ stdin: 'Pour « /dev/sdb1 », une clé USB montée sur /mnt/cle, et l’usage « une clé USB montée sur /mnt/cle », on relie la partition à son usage : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Quatre partitions', stdin: 'cas:1', expected: '1=2 2=1 3=3' },
      { label: 'Réinstaller sans perte', stdin: 'cas:2', expected: '2' },
      { label: 'Système de fichiers par défaut', stdin: 'cas:3', expected: 'ext4', mode: 'exact' }
    ],
    solution: gridSolution(['1=2 2=1 3=3', '2', 'ext4']),
    takeaway: 'En UEFI, l’installateur ajoute une partition système EFI en FAT ; le swap n’est pas monté ; un /home séparé facilite une réinstallation ; ext4 est le système de fichiers proposé par défaut.'
  }),

  entry({
    id: 'lx-c4-e8',
    title: 'Lire lsblk et choisir la bonne commande',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.lsblk', 'cmd.swapon', 'concept.swap', 'concept.partition', 'concept.montage', 'cmd.df'],
      format: 'Menus fermés et saisie courte',
      context: 'L’installation est terminée : vous contrôlez que les partitions et l’espace d’échange sont comme prévu.',
      given: 'Résultat de lsblk :\nNAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS\nsda      8:0    0   40G  0 disk\n├─sda1   8:1    0   36G  0 part /\n└─sda2   8:2    0    4G  0 part [SWAP]',
      expected: 'Cas 1 : choisissez la partition qui sert d’espace d’échange. Cas 2 : associez chaque commande (lsblk, swapon --show, df -h) à son rôle, le rôle en trop reste non associé. Cas 3 : saisissez la taille de la partition montée sur la racine, telle qu’elle est écrite.',
      example: 'Pour une ligne « └─sdc1   8:33   0   8G  0 part /mnt/cle », la partition sdc1 fait 8G et est montée sur /mnt/cle. ' + ANSWER_NOTE,
      success: 'Cas 1 : la partition marquée [SWAP] ; cas 2 : trois commandes reliées au bon rôle ; cas 3 : la taille lue dans la colonne SIZE.',
      hints: [
        'Dans la colonne MOUNTPOINTS, une partition d’échange active est marquée [SWAP].',
        'lsblk montre l’arbre des disques, swapon --show les espaces d’échange actifs, df -h l’occupation des systèmes de fichiers montés.',
        'La racine est le point de montage « / » : cherchez la ligne dont la dernière colonne est « / » et lisez sa colonne SIZE.'
      ]
    },
    starter: grid('lx-c4-e8', 'Lire lsblk et choisir la bonne commande', [
      {
        label: 'La partition d’échange',
        data: [
          'NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS',
          'sda      8:0    0   40G  0 disk',
          '├─sda1   8:1    0   36G  0 part /',
          '└─sda2   8:2    0    4G  0 part [SWAP]',
          'Choisissez la partition qui sert d’espace d’échange.'
        ],
        widget: 'select ' + JSON.stringify({ options: ['/dev/sda1', '/dev/sda2'], placeholder: 'Choisir une partition…' })
      },
      {
        label: 'Trois commandes',
        data: ['Reliez chaque commande à son rôle. Un rôle est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['lsblk', 'swapon --show', 'df -h'],
          right: [
            'Montre l’occupation des systèmes de fichiers montés',
            'Affiche l’arbre des disques et de leurs partitions',
            'Liste les espaces d’échange actifs',
            'Détache un disque de l’arborescence'
          ],
          allowNone: true
        })
      },
      { label: 'Taille de la racine', data: ['Dans le même résultat de lsblk, quelle est la taille de la partition montée sur la racine ?', 'Saisissez la taille (ex. 8G ou 8 Go).'] }
    ]),
    examples: [{ stdin: 'Pour une ligne « └─sdc1   8:33   0   8G  0 part /mnt/cle », la partition sdc1 fait 8G : on saisit 8G.', expected: '8G' }],
    tests: [
      { label: 'Partition d’échange', stdin: 'cas:1', expected: '/dev/sda2', mode: 'exact' },
      { label: 'Trois commandes', stdin: 'cas:2', expected: '1=2 2=3 3=1' },
      { label: 'Taille de la racine', stdin: 'cas:3', expected: '36G||36 Go||36 G||36Go' }
    ],
    solution: gridSolution(['/dev/sda2', '1=2 2=3 3=1', '36G']),
    takeaway: 'lsblk montre l’arbre des disques, avec [SWAP] pour l’échange actif ; swapon --show liste les espaces d’échange actifs ; df -h ne montre que les systèmes de fichiers montés.'
  }),

  entry({
    id: 'lx-c4-e9',
    title: 'Terminal : sauvegarder les dépôts, relire fstab',
    language: 'shell-sim',
    machine: M_E9,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.cp', 'cmd.cat', 'cmd.ls', 'concept.sources-list', 'concept.depot', 'concept.fstab'],
      format: 'Terminal simulé',
      context: 'Vous allez modifier la liste des dépôts de la machine : avant, vous en gardez une copie dans votre dossier personnel, puis vous relisez la liste des montages décidés à l’installation.',
      given: 'Le terminal démarre dans /home/awa. Le fichier /etc/apt/sources.list liste les dépôts, le fichier /etc/fstab les montages. Vous disposez de pwd, ls, cd, cp et cat.',
      expected: '1) Copiez /etc/apt/sources.list dans votre dossier personnel sous le nom sources.list.sauv. 2) Affichez cette copie. 3) Affichez le fichier /etc/fstab. 4) Listez le contenu de votre dossier personnel. La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).',
      example: 'Sur une autre machine, tom copierait « cp /etc/hostname nom.sauv », afficherait la copie avec « cat nom.sauv » (« poste-tom »), puis « ls » afficherait « nom.sauv ». ' + ANSWER_NOTE,
      success: 'La console affiche les deux lignes de dépôt de la copie, puis les trois lignes de fstab, puis « notes.txt sources.list.sauv » ; /etc/apt/sources.list est toujours en place.',
      hints: [
        'cp source destination : la source est le fichier d’origine, la destination le nouveau nom (ici dans le dossier où vous êtes).',
        'Un chemin qui commence par une barre oblique se lit depuis la racine ; la destination « sources.list.sauv » se lit depuis votre dossier courant.',
        'Dans l’ordre : un cp, deux cat, un ls.'
      ]
    },
    starter: TERMINAL_STARTER(['# Vous êtes dans /home/awa.', '# 1. Copier la liste des dépôts  2. L’afficher  3. Afficher fstab  4. Lister votre dossier']),
    examples: [{
      stdin: '',
      expected: 'tom@poste-tom:~$ cp /etc/hostname nom.sauv\ntom@poste-tom:~$ cat nom.sauv\nposte-tom\ntom@poste-tom:~$ ls\nnom.sauv',
      machine: tom({ '/etc/hostname': text('poste-tom\n') }, { allow: ['pwd', 'ls', 'cd', 'cp', 'cat'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: SOURCES_E9.trim() + '\n' + FSTAB_E9.trim() + '\nnotes.txt sources.list.sauv' },
      {
        label: 'Copie faite, original en place',
        stdin: '',
        expected: SOURCES_E9.trim() + '\n' + FSTAB_E9.trim() + '\nnotes.txt sources.list.sauv',
        hint: 'La copie sources.list.sauv doit exister dans /home/awa avec le contenu de la liste des dépôts, et /etc/apt/sources.list doit rester en place : cp copie, mv déplacerait.',
        state: { expectFs: [
          { path: '/home/awa/sources.list.sauv', type: 'file', content: SOURCES_E9 },
          { path: '/etc/apt/sources.list', type: 'file', content: SOURCES_E9 }
        ] }
      },
      {
        label: 'fstab non modifié',
        stdin: '',
        expected: SOURCES_E9.trim() + '\n' + FSTAB_E9.trim() + '\nnotes.txt sources.list.sauv',
        hint: 'Le fichier /etc/fstab se lit, il ne se modifie pas dans cet exercice.',
        state: { expectFs: [{ path: '/etc/fstab', type: 'file', content: FSTAB_E9 }] }
      }
    ],
    solution: 'cp /etc/apt/sources.list sources.list.sauv\ncat sources.list.sauv\ncat /etc/fstab\nls\n',
    takeaway: 'On garde une copie (cp) d’un fichier de configuration avant de le modifier ; /etc/apt/sources.list liste les dépôts et /etc/fstab les montages décidés à l’installation.'
  }),

  entry({
    id: 'lx-c4-e10',
    title: 'Dépôts et apt',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.apt', 'opt.apt-update', 'opt.apt-upgrade', 'opt.apt-install', 'concept.depot', 'concept.sources-list'],
      format: 'QCM d’association et menus fermés',
      context: 'Vous venez d’installer Debian 12 : il faut lire la liste des dépôts, puis mettre à jour et enrichir le système.',
      given: 'Cas 1 : trois éléments (apt update, apt full-upgrade, le fichier sources.list) et quatre descriptions dont une est un intrus. Cas 2 : la ligne « deb http://ftp.nl.debian.org/debian bookworm main » de sources.list. Cas 3 : le paquet tree, que l’on veut installer.',
      expected: 'Cas 1 : associez chaque élément à sa description, la description en trop reste non associée. Cas 2 : choisissez le mot de la ligne qui désigne la version de Debian. Cas 3 : choisissez la commande qui installe tree avec ses dépendances.',
      example: 'Pour la ligne « deb http://deb.exemple.org/debian bullseye main » et la question « quel mot est l’adresse du dépôt ? », on choisit le deuxième mot, qui commence par http. ' + ANSWER_NOTE,
      success: 'Cas 1 : trois éléments reliés au bon rôle, l’intrus laissé de côté ; cas 2 : le mot qui nomme la version ; cas 3 : la commande apt qui installe un paquet.',
      hints: [
        'apt update ne change aucun logiciel : il rafraîchit une liste ; apt full-upgrade met à jour les logiciels déjà installés.',
        'Une ligne de sources.list s’écrit : deb, adresse, suite (la version), composantes.',
        'Pour ajouter un logiciel, on utilise la sous-commande d’apt dont le nom veut dire « installer ».'
      ]
    },
    starter: grid('lx-c4-e10', 'Dépôts et apt', [
      {
        label: 'Trois éléments',
        data: ['Reliez chaque élément à sa description. Une description est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['apt update', 'apt full-upgrade', 'sources.list'],
          right: [
            'Installe les nouvelles versions des paquets déjà installés',
            'Supprime le système installé',
            'Rafraîchit la liste des paquets disponibles',
            'Le fichier qui décrit les dépôts'
          ],
          allowNone: true
        })
      },
      {
        label: 'Lire une ligne de dépôt',
        data: ['deb http://ftp.nl.debian.org/debian bookworm main', 'Quel mot désigne la version de Debian ?'],
        widget: 'select ' + JSON.stringify({ options: ['deb', 'http://ftp.nl.debian.org/debian', 'bookworm', 'main'], placeholder: 'Choisir un mot…' })
      },
      {
        label: 'Installer un paquet',
        data: ['Vous voulez installer le paquet tree et ses dépendances.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'apt update tree',
          'apt full-upgrade tree',
          'apt install tree'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour la ligne « deb http://deb.exemple.org/debian bullseye main » et la question « quel mot est l’adresse du dépôt ? », on choisit le deuxième mot : http://deb.exemple.org/debian.', expected: 'http://deb.exemple.org/debian' }],
    tests: [
      { label: 'Trois éléments', stdin: 'cas:1', expected: '1=3 2=1 3=4' },
      { label: 'Version dans la ligne', stdin: 'cas:2', expected: 'bookworm', mode: 'exact' },
      { label: 'Installer un paquet', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1=3 2=1 3=4', 'bookworm', '3']),
    takeaway: 'sources.list décrit les dépôts (deb, adresse, suite, composantes) ; apt update rafraîchit la liste, apt full-upgrade met à jour ce qui est installé, apt install ajoute un paquet.'
  }),

  entry({
    id: 'lx-c4-e11',
    title: 'Préparer l’installation d’un poste',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.hostname', 'concept.grub', 'concept.partitionnement-guide', 'concept.compte-root', 'cmd.su', 'cmd.sudo'],
      format: 'Ordre et menus fermés',
      context: 'Léa et Marc installent chacun un poste Debian 12 ; vous les aidez à repérer l’ordre des écrans et la façon d’agir en administrateur ensuite.',
      given: 'Cas 1 : quatre étapes de l’installateur, mélangées. Cas 2 : Léa laisse vide le mot de passe root pendant l’installation. Cas 3 : Marc a défini un mot de passe root.',
      expected: 'Cas 1 : remettez les étapes dans l’ordre habituel. Cas 2 : choisissez comment Léa lancera une commande d’administration. Cas 3 : choisissez la commande qui permet à Marc de devenir root dans son terminal.',
      example: 'Pour « (1) acheter un billet (2) monter dans le train (3) descendre à destination », l’ordre est 1, 2, 3 ; pour « quelle commande affiche le dossier courant ? », on choisit pwd parmi trois commandes. ' + ANSWER_NOTE,
      success: 'Cas 1 : le nom de la machine avant le partitionnement, GRUB avant le redémarrage ; cas 2 : la commande qui sert avec un compte root désactivé ; cas 3 : la commande qui change d’identité.',
      hints: [
        'Le nom de la machine se choisit avant le partitionnement ; le redémarrage clôt l’installation.',
        'Quand le mot de passe root est laissé vide, le compte root est désactivé et le premier utilisateur reçoit le droit d’utiliser sudo.',
        'Avec un mot de passe root défini, on devient root en changeant d’identité.'
      ]
    },
    starter: grid('lx-c4-e11', 'Préparer l’installation d’un poste', [
      {
        label: 'Ordre de quatre étapes',
        data: ['Remettez dans l’ordre habituel ces quatre étapes de l’installateur.'],
        widget: 'order ' + JSON.stringify({ items: [
          'Redémarrer sur le système installé',
          'Choisir le nom de la machine',
          'Installer le chargeur d’amorçage GRUB',
          'Partitionner le disque'
        ] })
      },
      {
        label: 'Mot de passe root laissé vide',
        data: ['Léa laisse vide le mot de passe root pendant l’installation.', 'Comment lancera-t-elle ensuite une commande d’administration ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'En tapant su, puis le mot de passe root',
          'En faisant précéder la commande de sudo',
          'Elle ne pourra pas : il faudra réinstaller'
        ] })
      },
      {
        label: 'Mot de passe root défini',
        data: ['Marc a défini un mot de passe root pendant l’installation.', 'Quelle commande lui permet de devenir root dans son terminal ?'],
        widget: 'select ' + JSON.stringify({ options: ['su', 'lsblk', 'apt update'], placeholder: 'Choisir une commande…' })
      }
    ]),
    examples: [{ stdin: 'Pour « (1) acheter un billet (2) monter dans le train (3) descendre à destination », l’ordre est : 1 2 3.', expected: '1 2 3' }],
    tests: [
      { label: 'Ordre de quatre étapes', stdin: 'cas:1', expected: '2 4 3 1' },
      { label: 'Root sans mot de passe', stdin: 'cas:2', expected: '2' },
      { label: 'Root avec mot de passe', stdin: 'cas:3', expected: 'su', mode: 'exact' }
    ],
    solution: gridSolution(['2 4 3 1', '2', 'su']),
    takeaway: 'Le nom de la machine se choisit avant le partitionnement, GRUB avant le redémarrage ; avec un mot de passe root vide on utilise sudo, avec un mot de passe root défini on utilise su.'
  }),

  entry({
    id: 'lx-c4-e12',
    title: 'Ajouter un dépôt et lire une ligne de sécurité',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['cmd.apt', 'opt.apt-update', 'opt.apt-install', 'concept.sources-list', 'concept.depot'],
      format: 'Ordre, association et saisie courte',
      context: 'Sur un poste fraîchement installé, un collègue doit ajouter un dépôt, puis vérifier que la ligne des mises à jour de sécurité est bien celle qu’il croit.',
      given: 'Cas 1 : trois gestes mélangés pour ajouter un dépôt et installer un paquet qu’il fournit. Cas 2 : la ligne « deb http://security.debian.org/debian-security bookworm-security main » de sources.list, à décomposer. Cas 3 : le fichier de la machine où l’on déclare les dépôts.',
      expected: 'Cas 1 : remettez les gestes dans l’ordre. Cas 2 : associez chaque mot de la ligne (deb, bookworm-security, main) à son rôle, le rôle en trop reste non associé. Cas 3 : saisissez le chemin complet de ce fichier.',
      example: 'Pour « (1) écrire le message (2) l’envoyer », l’ordre est 1, 2 ; pour le mot « main » d’une ligne et le rôle « la composante », on relie le mot à son propre rôle. ' + ANSWER_NOTE,
      success: 'Cas 1 : la ligne ajoutée d’abord, la liste rafraîchie avant l’installation ; cas 2 : trois mots reliés à leur rôle ; cas 3 : le chemin absolu du fichier des dépôts APT.',
      hints: [
        'On ne peut pas installer un paquet que la liste locale ne connaît pas encore : il faut d’abord rafraîchir cette liste.',
        'Dans la ligne, le premier mot dit quelle sorte de paquets, le troisième nomme la suite visée, le dernier la composante.',
        'Le fichier est dans un dossier de /etc, nommé d’après le gestionnaire de paquets.'
      ]
    },
    starter: grid('lx-c4-e12', 'Ajouter un dépôt et lire une ligne de sécurité', [
      {
        label: 'Ajouter un dépôt',
        data: ['Remettez dans l’ordre ces trois gestes pour installer un paquet fourni par un nouveau dépôt.'],
        widget: 'order ' + JSON.stringify({ items: [
          'Lancer apt install avec le nom du paquet',
          'Ajouter la ligne du nouveau dépôt dans la liste des dépôts',
          'Lancer apt update'
        ] })
      },
      {
        label: 'Une ligne de sécurité',
        data: ['deb http://security.debian.org/debian-security bookworm-security main', 'Reliez chaque mot à son rôle. Un rôle est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['deb', 'bookworm-security', 'main'],
          right: [
            'La suite : les mises à jour de sécurité de Bookworm',
            'Le type : des paquets binaires',
            'La composante : la section principale',
            'L’adresse du disque dur de la machine'
          ],
          allowNone: true
        })
      },
      { label: 'Le fichier des dépôts', data: ['Quel est le chemin complet du fichier où l’on déclare les dépôts de la machine ?', 'Saisissez-le.'] }
    ]),
    examples: [{ stdin: 'Pour « (1) écrire le message (2) l’envoyer », l’ordre est : 1 2.', expected: '1 2' }],
    tests: [
      { label: 'Ajouter un dépôt', stdin: 'cas:1', expected: '2 3 1' },
      { label: 'Ligne de sécurité', stdin: 'cas:2', expected: '1=2 2=1 3=3' },
      { label: 'Fichier des dépôts', stdin: 'cas:3', expected: '/etc/apt/sources.list', mode: 'exact' }
    ],
    solution: gridSolution(['2 3 1', '1=2 2=1 3=3', '/etc/apt/sources.list']),
    takeaway: 'Un dépôt s’ajoute dans /etc/apt/sources.list ; il faut ensuite apt update avant apt install ; une ligne se lit : type, adresse, suite, composantes.'
  }),

  entry({
    id: 'lx-c4-e13',
    title: 'Diagnostiquer un fstab UEFI',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.fstab', 'concept.uefi-bios', 'concept.swap', 'concept.montage'],
      format: 'Menus fermés et saisie courte',
      context: 'Une machine démarre en UEFI : on vous remet son fichier /etc/fstab pour vérifier ce que l’installateur a décidé.',
      given: 'Contenu de /etc/fstab :\n# <file system> <mount point> <type> <options> <dump> <pass>\n/dev/sda2 / ext4 errors=remount-ro 0 1\n/dev/sda1 /boot/efi vfat defaults 0 1\n/dev/sda3 none swap sw 0 0\n/dev/sda4 /home ext4 defaults 0 2',
      expected: 'Cas 1 : saisissez le point de montage de la partition système EFI, la seule de type vfat. Cas 2 : saisissez le nombre de lignes qui montent un système de fichiers sur un répertoire. Cas 3 : choisissez la ligne qui n’aurait plus lieu d’être si la même machine démarrait en BIOS.',
      example: 'Pour une ligne « /dev/sdc1 /mnt/cle vfat defaults 0 2 », la partition sdc1 est montée sur /mnt/cle : on saisit /mnt/cle. ' + ANSWER_NOTE,
      success: 'Cas 1 : le répertoire de la dernière colonne de la ligne vfat ; cas 2 : le nombre de lignes dont le point de montage est un vrai répertoire ; cas 3 : la ligne propre au démarrage UEFI.',
      hints: [
        'Dans fstab, chaque ligne donne : le périphérique, le point de montage, le type, les options.',
        'L’espace d’échange n’est pas monté sur un répertoire : son « point de montage » est none.',
        'La partition système EFI n’existe que pour le démarrage UEFI.'
      ]
    },
    starter: grid('lx-c4-e13', 'Diagnostiquer un fstab UEFI', [
      {
        label: 'Montage de la partition EFI',
        data: [
          '# <file system> <mount point> <type> <options> <dump> <pass>',
          '/dev/sda2 / ext4 errors=remount-ro 0 1',
          '/dev/sda1 /boot/efi vfat defaults 0 1',
          '/dev/sda3 none swap sw 0 0',
          '/dev/sda4 /home ext4 defaults 0 2',
          'Saisissez le point de montage de la partition de type vfat.'
        ]
      },
      { label: 'Lignes montées sur un répertoire', data: ['Dans le même fichier, combien de lignes montent un système de fichiers sur un répertoire ?', 'Saisissez le nombre seul.'], widget: 'number' },
      {
        label: 'Si la machine démarrait en BIOS',
        data: ['La même machine est réinstallée en démarrage BIOS.', 'Laquelle de ces lignes n’aurait plus lieu d’être ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'La ligne de /home',
          'La ligne de la partition système EFI',
          'La ligne de l’espace d’échange'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour une ligne « /dev/sdc1 /mnt/cle vfat defaults 0 2 », la partition sdc1 est montée sur /mnt/cle.', expected: '/mnt/cle' }],
    tests: [
      { label: 'Montage de la partition EFI', stdin: 'cas:1', expected: '/boot/efi', mode: 'exact' },
      { label: 'Lignes montées', stdin: 'cas:2', expected: '3', mode: 'exact' },
      { label: 'Ligne propre à UEFI', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['/boot/efi', '3', '2']),
    takeaway: 'Dans fstab, une ligne donne le périphérique, le point de montage, le type et les options ; le swap n’a pas de point de montage (none) ; la partition système EFI, montée sur /boot/efi, n’existe qu’en UEFI.'
  })
];

// Le catalogue s'ouvre sur les exercices de code (terminal simulé), puis les grilles : le cours est classé d'après son premier exercice
// (tests/native-exercise-component.test.js). L'affichage, lui, est trié par identifiant par le générateur de labs.
module.exports = [
  ...exercises.filter((exercise) => exercise.language !== 'analyse'),
  ...exercises.filter((exercise) => exercise.language === 'analyse')
];
