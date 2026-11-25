'use strict';

/**
 * Exercices du chapitre 2 de « Linux B1 » (Vague 2) : source UNIQUE, même structure que ./chapitre1-exercices.js.
 *
 * Chaque entrée porte à la fois
 *  - le contrat pédagogique (A.5 : level, notions, format, context, given, expected, example, success),
 *    lu par le gabarit de chapitre V2 (scripts/chapter-template.js) pour la matrice Notion et la validation ;
 *  - la forme du catalogue (brief, starter, tests cachés, solution…) lue par server/exercises/index.js.
 * L'énoncé affiché (`brief`) est GÉNÉRÉ à partir du contrat : il ne peut pas diverger.
 *
 * Identifiants : lx-c2-e4 à lx-c2-e14. Les identifiants lx-c2-e1..e3 existent déjà au catalogue (anciens ateliers Bash sur
 * ls -l, les droits et les liens, hors programme de ce chapitre) : ils NE SONT PAS réutilisés, car la progression est stockée par
 * identifiant (un nouvel énoncé sous un ancien identifiant ferait croire à un élève qu'il l'a déjà réussi). Même règle que pour
 * lx-c1-e4..e12 au chapitre 1.
 *
 * Formats : « analyse » (saisie, avec composants ordre / association / menu : assets/js/lab-widgets.js) et
 * « shell-sim » (terminal simulé : liste blanche pwd, ls, cd ; correction par sortie ET commandes tapées ou dossier final).
 * Aucun test, aucune solution ne part au navigateur (toClient() est la seule projection).
 *
 * Machine simulée des exercices terminal : utilisateur awa, machine debian, arbre complet (/, /etc, /home/awa, /var, /tmp, /usr…).
 * Les exemples « voisins » montrent une AUTRE machine (utilisateur tom) et sont rejoués par tests/exercise-solutions.test.js.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 2);

const dir = { type: 'dir' };
const file = { type: 'file', content: '' };

// Machine des exercices : l'arbre d'une Debian minimale (les dossiers vides existent pour que « ls / » ressemble à la réalité).
const AWA_FS = {
  '/': dir, '/bin': dir, '/boot': dir, '/dev': dir, '/etc': dir, '/home': dir, '/lib': dir, '/proc': dir, '/root': dir,
  '/sbin': dir, '/tmp': dir, '/usr': dir, '/var': dir,
  '/etc/hostname': file, '/etc/passwd': file,
  '/home/awa': dir, '/home/awa/cours': dir, '/home/awa/cours/linux': dir, '/home/awa/cours/linux/tp1.txt': file,
  '/home/awa/notes.txt': file, '/home/awa/photos': dir, '/home/awa/photos/vacances.jpg': file,
  '/tmp/brouillon.txt': file,
  '/usr/bin': dir, '/usr/local': dir,
  '/var/log': dir, '/var/log/auth.log': file, '/var/log/syslog': file, '/var/cache': dir, '/var/cache/man': dir
};
const ALLOW = ['pwd', 'ls', 'cd'];
const MACHINE_AWA = { user: 'awa', host: 'debian', fs: AWA_FS, allow: ALLOW, tilde: true };
const MACHINE_AWA_TP = { ...MACHINE_AWA, cwd: '/home/awa/cours/linux' };

// Machine « voisine » des exemples visibles : autre utilisateur, autres dossiers ; l'exemple est une vraie séance rejouée par les tests.
const TOM_FS = {
  '/': dir, '/home': dir, '/home/tom': dir, '/home/tom/docs': dir, '/home/tom/docs/rapports': dir, '/home/tom/docs/factures': dir,
  '/home/tom/film.avi': file, '/tmp': dir, '/tmp/brouillon.txt': file, '/var': dir, '/var/spool': dir, '/usr': dir, '/usr/local': dir
};
const MACHINE_TOM = { user: 'tom', host: 'debian', fs: TOM_FS, allow: ALLOW, tilde: true };
const MACHINE_TOM_RAPPORTS = { ...MACHINE_TOM, cwd: '/home/tom/docs/rapports' };

const TERMINAL_STARTER = (lines) => ['# Terminal simulé : machine debian, utilisateur awa. Commandes disponibles : pwd, ls, cd.', '# Une commande par ligne ; lancez pour voir le résultat.']
  .concat(lines || []).join('\n') + '\n';

const STATE_HINT = 'La sortie est correcte, mais les commandes attendues n’ont pas toutes été tapées : on ne répond pas de mémoire.';

const exercises = [
  entry({
    id: 'lx-c2-e4',
    title: 'Chaque répertoire à sa place',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.arborescence', 'concept.repertoires-standard'],
      format: 'QCM d’association',
      context: 'Vous rangez la fiche de révision de l’arborescence d’un serveur : chaque répertoire standard doit retrouver son rôle.',
      given: 'Répertoires : /etc, /home, /var, /tmp, /root. Rôles : un des six rôles proposés est un intrus (il décrit un autre répertoire).',
      expected: 'Cas 1 : associez chaque répertoire à son rôle. Cas 2 : choisissez le répertoire adapté à un fichier de travail jetable, dont personne n’aura besoin demain.',
      example: 'Pour /usr et le rôle « applications, documentation et bibliothèques », on relie le répertoire à son propre rôle, un seul. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : cinq répertoires reliés au bon rôle, l’intrus laissé de côté ; cas 2 : le répertoire des fichiers temporaires.',
      hints: [
        'Le nom du répertoire est un indice : home veut dire « maison », tmp « temporaire », var « variable ».',
        '/root et / ne sont pas le même répertoire : /root est la maison de l’administrateur.',
        'Un fichier dont personne n’aura besoin demain est un fichier temporaire.'
      ]
    },
    starter: grid('lx-c2-e4', 'Chaque répertoire à sa place', [
      {
        label: 'Répertoires et rôles',
        data: ['Reliez chaque répertoire à son rôle. Un rôle est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['/etc', '/home', '/var', '/tmp', '/root'],
          right: [
            'Fichiers temporaires, pouvant être supprimés',
            'Noyau et ressources de démarrage',
            'Répertoires personnels des utilisateurs',
            'Configuration du système et des démons',
            'Répertoire personnel de l’administrateur',
            'Journaux et files d’attente, fichiers qui varient'
          ],
          allowNone: true
        })
      },
      {
        label: 'Un fichier jetable',
        data: ['Un programme crée un fichier de travail dont personne n’aura besoin demain.', 'Choisissez le répertoire où le ranger.'],
        widget: 'select ' + JSON.stringify({ options: ['/etc', '/var', '/tmp', '/home'], placeholder: 'Choisir un répertoire…' })
      }
    ]),
    examples: [{ stdin: 'Pour /usr et le rôle « applications, documentation et bibliothèques », on relie le répertoire à son propre rôle : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Répertoires et rôles', stdin: 'cas:1', expected: '1=4 2=3 3=6 4=1 5=5' },
      { label: 'Fichier jetable', stdin: 'cas:2', expected: '/tmp' }
    ],
    solution: gridSolution(['1=4 2=3 3=6 4=1 5=5', '/tmp']),
    takeaway: 'Les noms parlent : /etc la configuration, /home les utilisateurs, /var ce qui varie, /tmp le temporaire, /root la maison de l’administrateur.'
  }),

  entry({
    id: 'lx-c2-e5',
    title: 'Terminal : aller aux journaux et rentrer',
    language: 'shell-sim',
    machine: MACHINE_AWA,
    contract: {
      level: 'guidé',
      notions: ['cmd.cd', 'concept.chemin-absolu', 'cmd.pwd', 'cmd.ls'],
      format: 'Terminal simulé',
      context: 'Vous venez d’ouvrir un terminal sur le serveur du stage : vous devez aller consulter les journaux, puis rentrer chez vous.',
      given: 'Le prompt « awa@debian:~$ » est affiché : vous êtes dans votre dossier personnel. Les journaux se trouvent dans /var/log.',
      expected: 'Tapez, dans cet ordre : cd avec le chemin absolu /var/log ; pwd ; ls ; cd tout seul, sans rien après ; pwd. La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).',
      example: 'Sur une autre machine, tom irait dans /usr/local avec « cd /usr/local » ; « pwd » afficherait « /usr/local » ; « cd » seul le ramènerait dans « /home/tom ». Ce cas voisin n’est pas celui évalué.',
      success: 'La console affiche « /var/log », « auth.log syslog » puis « /home/awa », et les cinq commandes ont bien été tapées dans l’ordre.',
      hints: [
        'Un chemin absolu commence par une barre oblique, suivi des dossiers séparés par / (par exemple cd /usr/local).',
        'ls affiche ce que contient le dossier où vous êtes maintenant.',
        'cd sans rien après ramène au dossier personnel : inutile de retaper /home/awa.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Aller dans /var/log (chemin absolu)', '# 2. Vérifier où l’on est, puis lister le dossier', '# 3. Rentrer au dossier personnel, puis vérifier']),
    examples: [{ stdin: '', expected: 'tom@debian:~$ cd /usr/local\ntom@debian:/usr/local$ pwd\n/usr/local\ntom@debian:/usr/local$ cd\ntom@debian:~$ pwd\n/home/tom', machine: MACHINE_TOM }],
    tests: [
      { label: 'Sortie des cinq commandes', stdin: '', expected: '/var/log\nauth.log syslog\n/home/awa' },
      { label: 'Commandes tapées dans l’ordre', stdin: '', expected: '/var/log\nauth.log syslog\n/home/awa', hint: STATE_HINT, state: { expectCmds: ['cd /var/log', 'pwd', 'ls', 'cd', 'pwd'] } },
      { label: 'Dossier final', stdin: '', expected: '/var/log\nauth.log syslog\n/home/awa', hint: 'Il faut terminer dans votre dossier personnel, /home/awa.', state: { expectCwd: '/home/awa' } }
    ],
    solution: 'cd /var/log\npwd\nls\ncd\npwd\n',
    takeaway: 'cd avec un chemin absolu mène au même endroit de partout ; cd seul ramène au dossier personnel ; pwd vérifie la position.'
  }),

  entry({
    id: 'lx-c2-e6',
    title: 'Du chemin relatif au chemin absolu',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.chemin-relatif', 'concept.chemin-absolu'],
      format: 'Saisie numérique',
      context: 'Un collègue vous donne des chemins relatifs et le dossier où il se trouve : vous devez écrire le chemin absolu correspondant.',
      given: 'Cas 1 : dossier courant /home/awa/cours, chemin linux/tp1.txt. Cas 2 : dossier courant /usr/local, chemin ../lib. Cas 3 : dossier courant /home/awa/photos, chemin ../.. (deux fois « remonter d’un niveau »).',
      expected: 'Pour chaque cas, saisissez le chemin absolu désigné, en commençant par une barre oblique.',
      example: 'Pour le dossier courant /var et le chemin lib, le chemin absolu est /var/lib ; pour le dossier courant /var/lib et le chemin .., il est /var. Ce cas voisin n’est pas celui évalué.',
      success: 'Trois chemins absolus, chacun commençant par « / », sans « .. » ni « . » restant.',
      hints: [
        'Un chemin relatif se lit à partir du dossier courant : on colle le chemin au bout du dossier courant.',
        'Chaque « .. » fait remonter d’un dossier : on enlève le dernier nom du dossier courant.',
        'Pour le cas 3, remontez deux fois depuis /home/awa/photos.'
      ]
    },
    starter: grid('lx-c2-e6', 'Du chemin relatif au chemin absolu', [
      { label: 'Descendre dans un sous-dossier', data: ['Dossier courant : /home/awa/cours', 'Chemin relatif : linux/tp1.txt', 'Saisissez le chemin absolu.'] },
      { label: 'Remonter puis descendre', data: ['Dossier courant : /usr/local', 'Chemin relatif : ../lib', 'Saisissez le chemin absolu.'] },
      { label: 'Remonter deux fois', data: ['Dossier courant : /home/awa/photos', 'Chemin relatif : ../..', 'Saisissez le chemin absolu.'] }
    ]),
    examples: [{ stdin: 'Pour le dossier courant /var et le chemin lib, le chemin absolu est /var/lib.', expected: '/var/lib' }],
    tests: [
      { label: 'Descendre dans un sous-dossier', stdin: 'cas:1', expected: '/home/awa/cours/linux/tp1.txt', mode: 'exact' },
      { label: 'Remonter puis descendre', stdin: 'cas:2', expected: '/usr/lib', mode: 'exact' },
      { label: 'Remonter deux fois', stdin: 'cas:3', expected: '/home', mode: 'exact' }
    ],
    solution: gridSolution(['/home/awa/cours/linux/tp1.txt', '/usr/lib', '/home']),
    takeaway: 'Un chemin relatif part du dossier courant ; « .. » enlève le dernier nom ; le chemin absolu obtenu commence toujours par « / ».'
  }),

  entry({
    id: 'lx-c2-e7',
    title: 'Tout est fichier, et l’inode décrit',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.tout-fichier', 'concept.inode'],
      format: 'QCM d’association',
      context: 'Vous préparez un exposé sur « tout est fichier » et sur ce que le système retient de chaque fichier.',
      given: 'Trois chemins : /etc/hostname, /dev/sda1, /home/awa. Quatre natures possibles, dont une est un intrus.',
      expected: 'Cas 1 : associez chaque chemin à la nature de ce qu’il désigne. Cas 2 : indiquez où est associé le nom d’un fichier. Cas 3 : indiquez si le nom du fichier est contenu dans son inode (oui ou non).',
      example: 'Pour /dev/sdb et la nature « périphérique de stockage », le chemin est relié à ce qu’il désigne ; l’inode conserve les métadonnées (taille, droits), mais pas le nom. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : trois chemins reliés à la bonne nature ; cas 2 : le bon emplacement du nom ; cas 3 : la bonne valeur.',
      hints: [
        'Dans /dev, les périphériques et les partitions sont représentés par des fichiers.',
        'L’inode décrit le fichier (droits, propriétaire, taille) ; le répertoire fait le lien entre un nom et un inode.',
        'Si le nom était dans l’inode, deux noms ne pourraient pas désigner le même inode.'
      ]
    },
    starter: grid('lx-c2-e7', 'Tout est fichier, et l’inode décrit', [
      {
        label: 'Trois chemins, trois natures',
        data: ['Reliez chaque chemin à ce qu’il désigne. Une nature est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['/etc/hostname', '/dev/sda1', '/home/awa'],
          right: ['Un répertoire', 'Un fichier de données', 'Une partition d’un disque', 'Un programme à installer'],
          allowNone: true
        })
      },
      {
        label: 'Où est le nom ?',
        data: ['Où le nom d’un fichier est-il associé à son inode ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Dans l’inode du fichier',
          'Dans une entrée de répertoire',
          'Dans les blocs de données du fichier'
        ] })
      },
      {
        label: 'Le nom est-il dans l’inode ?',
        data: ['L’inode contient le propriétaire, les droits et la taille du fichier.', 'Contient-il aussi le nom du fichier ?'],
        widget: 'select ' + JSON.stringify({ options: ['oui', 'non'], placeholder: 'Choisir…' })
      }
    ]),
    examples: [{ stdin: 'Pour /dev/sdb et la nature « périphérique de stockage », on relie le chemin à ce qu’il désigne : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Trois natures', stdin: 'cas:1', expected: '1=2 2=3 3=1' },
      { label: 'Où est le nom', stdin: 'cas:2', expected: '2' },
      { label: 'Nom et inode', stdin: 'cas:3', expected: 'non' }
    ],
    solution: gridSolution(['1=2 2=3 3=1', '2', 'non']),
    takeaway: 'Partitions et périphériques vivent dans /dev comme des fichiers ; l’inode porte les métadonnées, le répertoire associe un nom à un inode.'
  }),

  entry({
    id: 'lx-c2-e8',
    title: 'Terminal : du TP vers les photos, en relatif',
    language: 'shell-sim',
    machine: MACHINE_AWA_TP,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.cd', 'concept.chemin-relatif', 'cmd.pwd', 'cmd.ls'],
      format: 'Terminal simulé',
      context: 'Vous travaillez sur le TP de Linux et vous voulez regarder vos photos sans retaper de longs chemins.',
      given: 'Le terminal démarre dans /home/awa/cours/linux, le dossier du TP. Vos photos sont dans /home/awa/photos.',
      expected: 'Sans jamais écrire de chemin qui commence par « / » : remontez d’un niveau et affichez le dossier avec pwd ; allez dans photos par un chemin relatif qui passe par « .. » et affichez de nouveau le dossier ; listez enfin son contenu avec ls. La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).',
      example: 'Sur une autre machine, tom part de /home/tom/docs/rapports : « cd ../factures » le mène dans le dossier voisin /home/tom/docs/factures, puis « cd .. » le ramène dans /home/tom/docs. Ce cas voisin n’est pas celui évalué.',
      success: 'La console affiche « /home/awa/cours », « /home/awa/photos » puis « vacances.jpg » ; les déplacements ont été faits avec « cd .. » et « cd ../photos ».',
      hints: [
        'Pour remonter d’un niveau : cd suivi de deux points.',
        'Depuis /home/awa/cours, le dossier photos est un voisin : on remonte (..) puis on descend (photos).',
        'pwd après chaque déplacement permet de vérifier où vous êtes.'
      ]
    },
    starter: TERMINAL_STARTER(['# Vous êtes dans /home/awa/cours/linux.', '# Allez voir les photos avec des chemins relatifs uniquement.']),
    examples: [{ stdin: '', expected: 'tom@debian:~/docs/rapports$ cd ../factures\ntom@debian:~/docs/factures$ pwd\n/home/tom/docs/factures\ntom@debian:~/docs/factures$ cd ..\ntom@debian:~/docs$ pwd\n/home/tom/docs', machine: MACHINE_TOM_RAPPORTS }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: '/home/awa/cours\n/home/awa/photos\nvacances.jpg' },
      { label: 'Déplacements relatifs tapés', stdin: '', expected: '/home/awa/cours\n/home/awa/photos\nvacances.jpg', hint: 'La sortie est correcte, mais les déplacements relatifs attendus (cd .. puis cd ../photos) n’ont pas été tapés : un chemin absolu ne répond pas à la consigne.', state: { expectCmds: ['cd ..', 'pwd', 'cd ../photos', 'pwd', 'ls'] } },
      { label: 'Dossier final', stdin: '', expected: '/home/awa/cours\n/home/awa/photos\nvacances.jpg', hint: 'Il faut terminer dans /home/awa/photos.', state: { expectCwd: '/home/awa/photos' } }
    ],
    solution: 'cd ..\npwd\ncd ../photos\npwd\nls\n',
    takeaway: 'Un chemin relatif s’écrit depuis l’endroit où l’on est : « .. » remonte d’un dossier, puis on redescend vers le voisin.'
  }),

  entry({
    id: 'lx-c2-e9',
    title: 'La journalisation et la famille ext',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.journalisation', 'concept.systeme-fichiers'],
      format: 'Ordre',
      context: 'Un serveur de fichiers a subi une coupure de courant : vous expliquez à l’équipe pourquoi un système de fichiers journalisé s’en remet proprement.',
      given: 'Cas 1 : cinq étapes désordonnées d’une écriture interrompue. Cas 2 : trois systèmes de fichiers de la famille ext et quatre descriptions. Cas 3 : quatre systèmes de fichiers au choix.',
      expected: 'Cas 1 : remettez les étapes dans l’ordre. Cas 2 : associez chaque système de fichiers à sa description, la description en trop reste non associée. Cas 3 : choisissez le système de fichiers qui n’a aucun journal.',
      example: 'Pour « (1) on décroche (2) on compose (3) on parle », l’ordre est 1, 2, 3 ; pour ext4 et « évolution d’ext3 », on relie le système de fichiers à sa propre description. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : la note au journal vient avant l’écriture et la relecture après la coupure ; cas 2 : trois liens justes ; cas 3 : le système de fichiers non journalisé.',
      hints: [
        'Un journal sert à noter ce que l’on va faire AVANT de le faire.',
        'Dans la famille ext, les numéros suivent l’ordre chronologique des générations : chaque nouvelle version succède à la précédente.',
        'Cherchez le système de fichiers « historique », celui qui précède l’invention du journal dans la famille ext.'
      ]
    },
    starter: grid('lx-c2-e9', 'La journalisation et la famille ext', [
      {
        label: 'Écriture interrompue',
        data: ['Remettez dans l’ordre ce qui se passe quand le courant est coupé en pleine écriture sur un système de fichiers journalisé.'],
        widget: 'order ' + JSON.stringify({ items: [
          'Au redémarrage, le système relit le journal',
          'Le courant est coupé en cours d’écriture',
          'Le système note dans le journal ce qu’il va faire',
          'Le système termine ou annule proprement l’opération',
          'Le système commence à écrire les données'
        ] })
      },
      {
        label: 'La famille ext',
        data: ['Reliez chaque système de fichiers à sa description. Une description est en trop.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['ext2', 'ext3', 'ext4'],
          right: [
            'Successeur d’ext2, avec un journal',
            'Évolution d’ext3 : optimisations et rétrocompatibilité',
            'Système de fichiers historique de Linux, sans journal',
            'Système de fichiers des clefs USB, venu de Windows'
          ],
          allowNone: true
        })
      },
      {
        label: 'Sans journal',
        data: ['Lequel de ces systèmes de fichiers n’a aucun journal pour reprendre proprement ?'],
        widget: 'select ' + JSON.stringify({ options: ['ext2', 'ext3', 'ext4', 'xfs'], placeholder: 'Choisir…' })
      }
    ]),
    examples: [{ stdin: 'Pour « (1) on décroche (2) on compose (3) on parle », l’ordre est : 1 2 3.', expected: '1 2 3' }],
    tests: [
      { label: 'Écriture interrompue', stdin: 'cas:1', expected: '3 5 2 1 4' },
      { label: 'La famille ext', stdin: 'cas:2', expected: '1=3 2=1 3=2' },
      { label: 'Sans journal', stdin: 'cas:3', expected: 'ext2' }
    ],
    solution: gridSolution(['3 5 2 1 4', '1=3 2=1 3=2', 'ext2']),
    takeaway: 'Le journal note l’opération avant de la faire : après une coupure, un système de fichiers journalisé (ext3, ext4, xfs) reprend proprement, ext2 non.'
  }),

  entry({
    id: 'lx-c2-e10',
    title: 'Partitions MBR, fdisk, mount et umount',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.partition', 'concept.montage', 'cmd.mount', 'cmd.umount', 'cmd.fdisk'],
      format: 'Menus fermés',
      context: 'Vous ajoutez un disque à un serveur : il faut compter les partitions possibles, puis rendre le disque accessible dans l’arborescence.',
      given: 'Cas 1 : un disque MBR porte deux partitions principales et une partition étendue. Cas 2 : trois commandes (fdisk, mount, umount) et quatre rôles. Cas 3 : un disque /dev/sdb1 à rendre accessible dans le répertoire /mnt/usb.',
      expected: 'Cas 1 : saisissez le nombre d’entrées de la table MBR encore libres. Cas 2 : associez chaque commande à son rôle, le rôle en trop reste non associé. Cas 3 : choisissez la commande exacte.',
      example: 'Pour une table MBR qui porte déjà quatre partitions principales, il reste 0 entrée libre. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : un seul nombre ; cas 2 : trois commandes reliées au bon rôle ; cas 3 : la commande qui greffe /dev/sdb1 sur /mnt/usb.',
      hints: [
        'La table MBR a quatre entrées au maximum ; la partition étendue en occupe une.',
        'Monter, c’est greffer un système de fichiers sur un répertoire existant ; démonter, c’est le détacher.',
        'Avec mount, le périphérique vient en premier et le répertoire en second.'
      ]
    },
    starter: grid('lx-c2-e10', 'Partitions MBR, fdisk, mount et umount', [
      { label: 'Entrées MBR libres', data: ['Un disque MBR porte deux partitions principales et une partition étendue (qui occupe une entrée).', 'Saisissez le nombre seul d’entrées de la table encore libres.'], widget: 'number' },
      {
        label: 'Trois commandes',
        data: ['Reliez chaque commande à son rôle. Un rôle est en trop.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['fdisk', 'mount', 'umount'],
          right: [
            'Greffer un système de fichiers sur un répertoire',
            'Définir les partitions d’un disque',
            'Détacher un système de fichiers de l’arborescence',
            'Afficher l’occupation des partitions montées'
          ],
          allowNone: true
        })
      },
      {
        label: 'Rendre /dev/sdb1 accessible',
        data: ['Le contenu de /dev/sdb1 doit apparaître dans le répertoire /mnt/usb.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'mount /mnt/usb /dev/sdb1',
          'umount /dev/sdb1 /mnt/usb',
          'mount /dev/sdb1 /mnt/usb',
          'fdisk /dev/sdb1 /mnt/usb'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour une table MBR qui porte déjà quatre partitions principales, il reste 0 entrée libre.', expected: '0' }],
    tests: [
      { label: 'Entrées MBR libres', stdin: 'cas:1', expected: '1' },
      { label: 'Trois commandes', stdin: 'cas:2', expected: '1=2 2=1 3=3' },
      { label: 'Montage de /dev/sdb1', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1', '1=2 2=1 3=3', '3']),
    takeaway: 'fdisk définit les partitions, mount greffe un système de fichiers sur un répertoire (périphérique d’abord), umount le détache ; MBR : quatre entrées au plus.'
  }),

  entry({
    id: 'lx-c2-e11',
    title: 'Lire un df -h',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.df', 'opt.df-h'],
      format: 'Menus fermés',
      context: 'Une application se plaint de manquer de place : vous lisez le résultat de df -h sur le serveur.',
      given: 'Résultat de df -h :\nSys. de fichiers  Taille  Utilisé  Dispo  Uti%  Monté sur\n/dev/sda1           40G      15G    23G   40%  /\n/dev/sda2           80G      52G    24G   69%  /home\n/dev/sdb1          100G      88G   7,0G   93%  /mnt/donnees',
      expected: 'Cas 1 : choisissez la partition la plus remplie. Cas 2 : saisissez le répertoire sur lequel est monté /dev/sdb1. Cas 3 : choisissez ce que veut dire l’option -h.',
      example: 'Pour une ligne « /dev/sdc1  10G  5G  5G  50%  /mnt/usb », la partition est montée sur /mnt/usb et à moitié pleine. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : la partition au pourcentage le plus élevé ; cas 2 : le point de montage lu dans la dernière colonne ; cas 3 : la signification de -h.',
      hints: [
        'La colonne « Uti% » donne le pourcentage de la partition déjà utilisé.',
        'La dernière colonne, « Monté sur », indique le répertoire où le système de fichiers est greffé.',
        'Les tailles sont écrites avec des suffixes (G, K) pour être lues facilement.'
      ]
    },
    starter: grid('lx-c2-e11', 'Lire un df -h', [
      {
        label: 'Partition la plus remplie',
        data: [
          'Sys. de fichiers  Taille  Utilisé  Dispo  Uti%  Monté sur',
          '/dev/sda1           40G      15G    23G   40%  /',
          '/dev/sda2           80G      52G    24G   69%  /home',
          '/dev/sdb1          100G      88G   7,0G   93%  /mnt/donnees',
          'Choisissez la partition la plus remplie.'
        ],
        widget: 'select ' + JSON.stringify({ options: ['/dev/sda1', '/dev/sda2', '/dev/sdb1'], placeholder: 'Choisir une partition…' })
      },
      { label: 'Point de montage', data: ['Dans le même résultat, sur quel répertoire /dev/sdb1 est-elle montée ?', 'Saisissez le répertoire.'] },
      {
        label: 'Option -h',
        data: ['Que fait l’option -h de df ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Elle écrit les tailles de façon lisible (G pour giga-octets, K pour kilo-octets)',
          'Elle cache les partitions qui sont presque pleines',
          'Elle affiche l’aide de la commande à la place du résultat'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour une ligne « /dev/sdc1  10G  5G  5G  50%  /mnt/usb », la partition est montée sur /mnt/usb.', expected: '/mnt/usb' }],
    tests: [
      { label: 'Partition la plus remplie', stdin: 'cas:1', expected: '/dev/sdb1' },
      { label: 'Point de montage', stdin: 'cas:2', expected: '/mnt/donnees', mode: 'exact' },
      { label: 'Option -h', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['/dev/sdb1', '/mnt/donnees', '1']),
    takeaway: 'df -h liste les partitions montées : taille, place utilisée, pourcentage et point de montage, avec des tailles lisibles.'
  }),

  entry({
    id: 'lx-c2-e12',
    title: 'Lire un du -ks',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.du', 'opt.du-ks'],
      format: 'Saisie numérique',
      context: 'Le disque se remplit et vous cherchez quel dossier pèse le plus : vous lisez le résultat d’un du -ks.',
      given: 'Résultat de du -ks (taille en kilo-octets, puis chemin) :\n4096   /home/awa/videos\n30720  /home/awa/archives\n1024   /var/cache',
      expected: 'Cas 1 : saisissez le chemin du dossier qui occupe le plus de place. Cas 2 : saisissez la taille en kilo-octets de /var/cache. Cas 3 : saisissez en méga-octets la taille de /home/awa/videos (1 Mo = 1024 Ko).',
      example: 'Pour « 6144  /tmp », la taille de /tmp est de 6144 Ko, soit 6 Mo. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : un chemin ; cas 2 : un nombre de kilo-octets ; cas 3 : un nombre de méga-octets.',
      hints: [
        'Chaque ligne donne la taille d’un seul dossier, tout compris : c’est le rôle de l’option s.',
        'L’unité est le kilo-octet : c’est le rôle de l’option k.',
        'Pour passer des kilo-octets aux méga-octets, divisez par 1024.'
      ]
    },
    starter: grid('lx-c2-e12', 'Lire un du -ks', [
      { label: 'Dossier le plus lourd', data: ['4096   /home/awa/videos', '30720  /home/awa/archives', '1024   /var/cache', 'Saisissez le chemin du dossier qui occupe le plus de place.'] },
      { label: 'Taille de /var/cache', data: ['Dans le même résultat, quelle est la taille de /var/cache, en kilo-octets ?', 'Saisissez le nombre seul.'], widget: 'number' },
      { label: 'Vidéos en méga-octets', data: ['/home/awa/videos occupe 4096 Ko ; 1 Mo = 1024 Ko.', 'Saisissez la taille en méga-octets (le nombre seul).'], widget: 'number' }
    ]),
    examples: [{ stdin: 'Pour « 6144  /tmp », la taille de /tmp est de 6144 Ko, soit 6 Mo.', expected: '6' }],
    tests: [
      { label: 'Dossier le plus lourd', stdin: 'cas:1', expected: '/home/awa/archives', mode: 'exact' },
      { label: 'Taille de /var/cache', stdin: 'cas:2', expected: '1024' },
      { label: 'Vidéos en méga-octets', stdin: 'cas:3', expected: '4' }
    ],
    solution: gridSolution(['/home/awa/archives', '1024', '4']),
    takeaway: 'du -ks donne, pour chaque dossier cité, un seul total en kilo-octets ; df dit la place des partitions, du celle d’une arborescence.'
  }),

  entry({
    id: 'lx-c2-e13',
    title: 'Terminal : le parcours du serveur',
    language: 'shell-sim',
    machine: MACHINE_AWA,
    contract: {
      level: 'autonome',
      notions: ['cmd.cd', 'concept.chemin-absolu', 'concept.chemin-relatif', 'cmd.pwd', 'cmd.ls', 'concept.arborescence'],
      format: 'Terminal simulé',
      context: 'Un collègue vous demande trois renseignements sur le serveur et attend que vous soyez revenu à votre place.',
      given: 'Le terminal démarre dans /home/awa. Le fichier tp1.txt est dans le dossier cours/linux de votre dossier personnel. Vous disposez de pwd, ls et cd.',
      expected: '1) Placez-vous dans le dossier qui contient tp1.txt et affichez son chemin absolu. 2) Allez dans /var/cache avec un chemin absolu et listez son contenu. 3) Depuis /var/cache, rendez-vous dans le dossier log voisin avec un chemin relatif et affichez son chemin absolu. 4) Rentrez dans votre dossier personnel et listez son contenu. La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).',
      example: 'Sur une autre machine, tom irait dans docs/rapports, afficherait son chemin, passerait par /tmp pour le lister, puis rentrerait chez lui et afficherait son dossier : « /home/tom/docs/rapports », « brouillon.txt », « /home/tom ». Ce cas voisin n’est pas celui évalué.',
      success: 'La console affiche « /home/awa/cours/linux », « man », « /var/log » puis « cours notes.txt photos » ; vous êtes revenu dans /home/awa ; chaque affichage vient d’un pwd ou d’un ls tapé.',
      hints: [
        'Une consigne par étape : un déplacement (cd), puis un affichage (pwd ou ls).',
        'Entre /var/cache et /var/log, un seul « .. » suffit : les deux dossiers sont voisins.',
        'cd tout seul ramène au dossier personnel.'
      ]
    },
    starter: TERMINAL_STARTER(['# Parcours : tp1.txt, puis /var/cache, puis /var/log, puis retour.']),
    examples: [{ stdin: '', expected: 'tom@debian:~$ cd docs/rapports\ntom@debian:~/docs/rapports$ pwd\n/home/tom/docs/rapports\ntom@debian:~/docs/rapports$ cd /tmp\ntom@debian:/tmp$ ls\nbrouillon.txt\ntom@debian:/tmp$ cd\ntom@debian:~$ pwd\n/home/tom', machine: MACHINE_TOM }],
    tests: [
      { label: 'Sortie du parcours', stdin: '', expected: '/home/awa/cours/linux\nman\n/var/log\ncours notes.txt photos' },
      { label: 'Affichages tapés', stdin: '', expected: '/home/awa/cours/linux\nman\n/var/log\ncours notes.txt photos', hint: STATE_HINT, state: { expectCmds: ['pwd', 'ls', 'pwd', 'ls'] } },
      { label: 'Retour au dossier personnel', stdin: '', expected: '/home/awa/cours/linux\nman\n/var/log\ncours notes.txt photos', hint: 'Il faut terminer dans votre dossier personnel, /home/awa.', state: { expectCwd: '/home/awa' } }
    ],
    solution: 'cd cours/linux\npwd\ncd /var/cache\nls\ncd ../log\npwd\ncd\nls\n',
    takeaway: 'On choisit à chaque étape entre chemin absolu (point de départ fixe) et chemin relatif (depuis ici) ; pwd et ls disent où l’on est et ce qu’il y a.'
  }),

  entry({
    id: 'lx-c2-e14',
    title: 'Diagnostic d’un serveur presque plein',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['cmd.df', 'opt.df-h', 'cmd.du', 'opt.du-ks', 'concept.montage', 'concept.partition', 'cmd.fdisk', 'cmd.mount'],
      format: 'Menus fermés',
      context: 'Le serveur de fichiers d’une association tombe en panne d’espace : vous menez le diagnostic, puis préparez un nouveau disque pour /home.',
      given: 'Résultat de df -h :\nSys. de fichiers  Taille  Utilisé  Dispo  Uti%  Monté sur\n/dev/sda1           20G     8,1G    11G   43%  /\n/dev/sdb1          100G      96G   4,0G   96%  /home\nIl y a deux sous-dossiers dans /home : /home/awa et /home/tom. Un nouveau disque, /dev/sdc, est branché mais sans partition.',
      expected: 'Cas 1 : saisissez le répertoire dont la partition est presque pleine. Cas 2 : choisissez la commande qui dit lequel de /home/awa et /home/tom pèse le plus. Cas 3 : remettez dans l’ordre les quatre étapes qui rendent le nouveau disque utilisable dans l’arborescence.',
      example: 'Pour une ligne « /dev/sda2  10G  9,5G  0,5G  95%  /srv », la partition presque pleine est montée sur /srv. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : le point de montage de la partition à 96 % ; cas 2 : la commande qui mesure des arborescences ; cas 3 : partitionner, préparer, monter, vérifier.',
      hints: [
        'df -h regarde les partitions, mais pas les dossiers : pour comparer deux dossiers, il faut une autre commande.',
        'Un disque neuf se prépare avant d’être monté : partitions d’abord.',
        'Une fois le système de fichiers monté, un dernier contrôle de la place disponible clôt la procédure.'
      ]
    },
    starter: grid('lx-c2-e14', 'Diagnostic d’un serveur presque plein', [
      {
        label: 'Partition presque pleine',
        data: [
          'Sys. de fichiers  Taille  Utilisé  Dispo  Uti%  Monté sur',
          '/dev/sda1           20G     8,1G    11G   43%  /',
          '/dev/sdb1          100G      96G   4,0G   96%  /home',
          'Saisissez le répertoire dont la partition est presque pleine.'
        ]
      },
      {
        label: 'Quel sous-dossier pèse le plus ?',
        data: ['Il y a deux dossiers dans /home : /home/awa et /home/tom.', 'Choisissez la commande qui compare leur poids.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'df -h /home/awa /home/tom',
          'du -ks /home/awa /home/tom',
          'mount /home/awa /home/tom',
          'fdisk /home/awa /home/tom'
        ] })
      },
      {
        label: 'Préparer le nouveau disque',
        data: ['Remettez dans l’ordre les étapes qui rendent /dev/sdc utilisable.'],
        widget: 'order ' + JSON.stringify({ items: [
          'Monter le système de fichiers sur un répertoire avec mount',
          'Vérifier la place disponible avec df -h',
          'Créer une partition sur le disque avec fdisk',
          'Préparer la partition avec un système de fichiers'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour « /dev/sda2  10G  9,5G  0,5G  95%  /srv », la partition presque pleine est montée sur /srv.', expected: '/srv' }],
    tests: [
      { label: 'Partition presque pleine', stdin: 'cas:1', expected: '/home||/home/||dossier /home||repertoire /home' },
      { label: 'Sous-dossier le plus lourd', stdin: 'cas:2', expected: '2' },
      { label: 'Préparer le disque', stdin: 'cas:3', expected: '3 4 1 2' }
    ],
    solution: gridSolution(['/home', '2', '3 4 1 2']),
    takeaway: 'df -h repère la partition qui sature, du -ks le dossier qui pèse ; un nouveau disque se partitionne, se prépare, se monte puis se contrôle.'
  })
];

// Le catalogue s'ouvre sur les exercices de code (terminal simulé), puis les grilles : le cours est classé d'après son premier exercice
// (tests/native-exercise-component.test.js). L'affichage, lui, est trié par identifiant par le générateur de labs.
module.exports = [
  ...exercises.filter((exercise) => exercise.language !== 'analyse'),
  ...exercises.filter((exercise) => exercise.language === 'analyse')
];
