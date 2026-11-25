'use strict';

/**
 * Exercices du chapitre 6 de « Linux B1 » (Vague 2, dernier chapitre) : source UNIQUE, même structure que ./chapitre5-exercices.js.
 *
 * Chaque entrée porte à la fois
 *  - le contrat pédagogique (A.5 : level, notions, format, context, given, expected, example, success),
 *    lu par le gabarit de chapitre V2 (scripts/chapter-template.js) pour la matrice Notion et la validation ;
 *  - la forme du catalogue (brief, starter, tests cachés, solution…) lue par server/exercises/index.js.
 * L'énoncé affiché (`brief`) est GÉNÉRÉ à partir du contrat : il ne peut pas diverger.
 *
 * Identifiants : lx-c6-e4 à lx-c6-e13. Les identifiants lx-c6-e1..e3 existent déjà au catalogue (anciens ateliers de scripts : shebang, lecture,
 * boucles, rapport) et NE SONT PAS réutilisés ; les quinze ateliers lx-c1..c5-e1..e3 y sont aussi classés (chapter: 6, idChapter d'origine) :
 * la progression est stockée par identifiant, un nouvel énoncé sous un ancien identifiant ferait croire à un élève qu'il l'a déjà réussi.
 *
 * Formats : « analyse » (saisie, avec composants ordre / association / menu : assets/js/lab-widgets.js) et « shell-sim » (terminal simulé : liste
 * blanche par exercice ; correction par sortie ET état final de l'arbre : mode, propriétaire, groupe). Cinq terminaux : lire les droits (e5), poser
 * des droits avec chmod (e7), changer propriétaire et groupe avec sudo (e9), lancer un script (e11), monter un dossier partagé (e12).
 * Les machines ont l'option `permissions: true` : chaque entrée porte mode, propriétaire et groupe, et le simulateur REFUSE réellement ce que les
 * droits interdisent (voir assets/js/engines/shell-sim-engine.js, section « Droits d'accès »). Limites annoncées dans la leçon : date de ls -l
 * figée, ni umask ni bits spéciaux, un script ne contient que des commandes du simulateur.
 *
 * Machines simulées : utilisateur awa ; les exemples « voisins » montrent une AUTRE machine (utilisateur tom, autre nom de machine), avec d'autres
 * noms de fichiers, de dossiers et de comptes, et sont rejoués par tests/exercise-solutions.test.js. Les tests par état contrôlent l'EFFET demandé
 * (mode, propriétaire, groupe), jamais la forme des commandes (octal ou symbolique, chemin absolu ou relatif, ordre des options).
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 6);

const dir = (mode, owner, group) => ({ type: 'dir', mode, owner, group });
const text = (content, mode, owner, group) => ({ type: 'file', content, mode, owner, group });
const sys = { type: 'dir' };

// Squelette commun des machines (arbre d'une Debian minimale) : tout appartient à root.
const SYSTEM = {
  '/': sys, '/bin': sys, '/boot': sys, '/dev': sys, '/etc': sys, '/home': sys, '/lib': sys, '/proc': sys, '/root': sys,
  '/sbin': sys, '/tmp': sys, '/usr': sys, '/var': sys
};

const machine = (fs, extra) => ({ user: 'awa', host: 'debian', fs: { ...SYSTEM, ...fs }, tilde: true, redirect: true, permissions: true, ...extra });

const TERMINAL_STARTER = (lines) => ['# Terminal simulé : machine et utilisateur indiqués par le prompt. Commandes disponibles : voir l’énoncé.', '# Une commande par ligne ; lancez pour voir le résultat.']
  .concat(lines || []).join('\n') + '\n';

const ROOT_LINE = 'root:x:0:0:root:/root:/bin/bash\n';
const AWA_LINE = 'awa:x:1000:1000:Awa Diop:/home/awa:/bin/bash\n';
const accounts = (passwd, group) => ({ '/etc/passwd': text(ROOT_LINE + AWA_LINE + passwd, '644'), '/etc/group': text('root:x:0:\nsudo:x:27:awa\nawa:x:1000:\n' + group, '644') });

// e5 : lire les droits ; allow = ls, cat.
const M_E5 = machine({
  ...accounts('nadia:x:1001:1001:Nadia Roy:/home/nadia:/bin/bash\n', 'nadia:x:1001:\nequipe:x:1002:awa,nadia\n'),
  '/home/awa': dir('755', 'awa', 'awa'), '/home/nadia': dir('700', 'nadia', 'nadia'),
  '/home/awa/photos': dir('755', 'awa', 'awa'),
  '/home/awa/plan.txt': text('Réunion lundi à 9 h\n', '640', 'awa', 'equipe'),
  '/home/awa/tarifs.csv': text('base;12\npro;30\n', '644', 'nadia', 'equipe')
}, { host: 'atelier', allow: ['ls', 'cat'] });
const M_E5_B = machine({
  ...accounts('kofi:x:1001:1001:Kofi Mensah:/home/kofi:/bin/bash\n', 'kofi:x:1001:\nprojet:x:1002:awa,kofi\n'),
  '/home/awa': dir('755', 'awa', 'awa'), '/home/kofi': dir('700', 'kofi', 'kofi'),
  '/home/awa/releves': dir('700', 'awa', 'awa'),
  '/home/awa/plan.txt': text('Atelier mardi\n', '600', 'awa', 'awa'),
  '/home/awa/budget.ods': text('chiffres\n', '664', 'kofi', 'projet')
}, { host: 'serveur-b', allow: ['ls', 'cat'] });

// e7 : chmod ; allow = chmod, ls, cat.
const M_E7 = machine({
  ...accounts('nadia:x:1001:1001:Nadia Roy:/home/nadia:/bin/bash\n', 'nadia:x:1001:\nequipe:x:1002:awa,nadia\n'),
  '/home/awa': dir('755', 'awa', 'awa'),
  '/home/awa/rapport.txt': text('Chiffres du trimestre\n', '666', 'awa', 'equipe'),
  '/home/awa/brouillon.txt': text('a revoir\n', '644', 'awa', 'awa')
}, { host: 'bureau', allow: ['chmod', 'ls', 'cat'] });
const M_E7_B = machine({
  ...accounts('kofi:x:1001:1001:Kofi Mensah:/home/kofi:/bin/bash\n', 'kofi:x:1001:\nprojet:x:1002:awa,kofi\n'),
  '/home/awa': dir('755', 'awa', 'awa'),
  '/home/awa/rapport.txt': text('Totaux annuels\n', '644', 'awa', 'projet')
}, { host: 'poste-b', allow: ['chmod', 'ls', 'cat'] });

// e9 : sudo chown / chgrp ; allow = sudo, chown, chgrp, ls.
const M_E9 = machine({
  ...accounts('nina:x:1001:1001:Nina Faure:/home/nina:/bin/bash\n', 'nina:x:1001:\ncompta:x:1003:nina\n'),
  '/home/awa': dir('755', 'awa', 'awa'),
  '/home/awa/archives': dir('755', 'root', 'root'),
  '/home/awa/archives/2023.txt': text('Total 2023\n', '640', 'root', 'root'),
  '/home/awa/archives/2024.txt': text('Total 2024\n', '640', 'root', 'root')
}, { host: 'comptoir', allow: ['sudo', 'chown', 'chgrp', 'ls'] });
const M_E9_B = machine({
  ...accounts('omar:x:1001:1001:Omar Said:/home/omar:/bin/bash\n', 'omar:x:1001:\ncompta:x:1004:omar\n'),
  '/home/awa': dir('755', 'awa', 'awa'),
  '/home/awa/archives': dir('755', 'omar', 'omar'),
  '/home/awa/archives/bilan-2022.txt': text('ancien\n', '600', 'omar', 'omar'),
  '/home/awa/archives/bilan-2023.txt': text('recent\n', '600', 'omar', 'omar'),
  '/home/awa/archives/anciens': dir('755', 'omar', 'omar'),
  '/home/awa/archives/anciens/vieux.txt': text('tres ancien\n', '600', 'omar', 'omar')
}, { host: 'serveur-b', allow: ['sudo', 'chown', 'chgrp', 'ls'] });

// e11 : script ; allow = bash, chmod, ls, exec.
const M_E11 = machine({
  ...accounts('', ''),
  '/home/awa': dir('755', 'awa', 'awa'),
  '/home/awa/releve.sh': text('#!/bin/bash\necho "Relevé terminé"\necho "3 fichiers vérifiés"\n', '644', 'awa', 'awa')
}, { host: 'labo', allow: ['bash', 'chmod', 'ls', 'echo', 'exec'] });
const M_E11_B = machine({
  ...accounts('', ''),
  '/home/awa': dir('755', 'awa', 'awa'),
  '/home/awa/releve.sh': text('#!/bin/bash\necho "Sauvegarde faite"\n', '644', 'awa', 'awa')
}, { host: 'poste-b', allow: ['bash', 'chmod', 'ls', 'echo', 'exec'] });

// e12 : dossier partagé ; allow = sudo, chown, chgrp, chmod, ls, cat, cd.
const SRV = dir('755', 'root', 'root');
const M_E12 = machine({
  ...accounts('nina:x:1001:1001:Nina Faure:/home/nina:/bin/bash\n', 'nina:x:1001:\ncompta:x:1003:awa,nina\n'),
  '/home/awa': dir('755', 'awa', 'awa'), '/srv': SRV,
  '/srv/partage': dir('750', 'root', 'root'),
  '/srv/partage/notes.txt': text('Point du lundi\n', '640', 'root', 'root'),
  '/srv/partage/budget.txt': text('Reste 1200\n', '640', 'root', 'root')
}, { host: 'cabinet', cwd: '/srv', allow: ['sudo', 'chown', 'chgrp', 'chmod', 'ls', 'cat', 'cd'] });
const M_E12_B = machine({
  ...accounts('omar:x:1001:1001:Omar Said:/home/omar:/bin/bash\n', 'omar:x:1001:\ncompta:x:1005:awa,omar\n'),
  '/home/awa': dir('755', 'awa', 'awa'), '/srv': SRV,
  '/srv/partage': dir('755', 'root', 'root'),
  '/srv/partage/notes.txt': text('Compte rendu\n', '644', 'root', 'root'),
  '/srv/partage/devis.txt': text('en cours\n', '644', 'root', 'root'),
  '/srv/partage/archives': dir('755', 'root', 'root'),
  '/srv/partage/archives/ancien.txt': text('clos\n', '644', 'root', 'root')
}, { host: 'serveur-b', cwd: '/srv', allow: ['sudo', 'chown', 'chgrp', 'chmod', 'ls', 'cat', 'cd'] });

// Machines « voisines » des exemples visibles : autre utilisateur, autre nom de machine, autres noms ; chaque séance montrée est rejouée par les tests.
const TOM_ACCOUNTS = {
  '/etc/passwd': text('root:x:0:0:root:/root:/bin/bash\ntom:x:1000:1000:Tom Roux:/home/tom:/bin/bash\nlea:x:1001:1001:Lea Gros:/home/lea:/bin/bash\n', '644'),
  '/etc/group': text('root:x:0:\nsudo:x:27:tom\ntom:x:1000:\nlea:x:1001:\nclub:x:1100:tom,lea\n', '644')
};
const TOM = { '/': sys, '/etc': sys, '/home': sys, '/home/tom': dir('755', 'tom', 'tom'), '/home/lea': dir('755', 'lea', 'lea'), '/tmp': sys, ...TOM_ACCOUNTS };
const tom = (fs, extra) => ({ user: 'tom', host: 'poste-tom', fs: { ...TOM, ...fs }, tilde: true, redirect: true, permissions: true, ...extra });

const ANSWER_NOTE = 'Ce cas voisin n’est pas celui évalué.';
const CONSOLE_NOTE = 'La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).';

const exercises = [
  entry({
    id: 'lx-c6-e4',
    title: 'Lire une ligne de ls -l',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['opt.ls-l', 'concept.droits-rwx', 'concept.classes-ugo', 'concept.groupe-secondaire'],
      format: 'QCM d’association et menus fermés',
      context: 'On vous remet trois lignes affichées par ls -l sur un serveur de fichiers : avant de toucher à quoi que ce soit, vous vous entraînez à les lire.',
      given: 'Cas 1 : la ligne « -rw-r----- 1 marc equipe 2048 12 nov. 09:30 devis.pdf », trois éléments à reconnaître et quatre rôles dont un est un intrus. Cas 2 : la ligne « drwxr-x--- 2 awa projet 4096 12 nov. 09:30 archives ». Cas 3 : la ligne « -rw-r----- 1 nina compta 512 12 nov. 09:30 salaires.csv », sachant que le compte omar est membre du groupe compta sans en être le propriétaire.',
      expected: 'Cas 1 : associez chaque élément de la ligne à son rôle, le rôle en trop reste non associé. Cas 2 : choisissez le type de l’entrée, donné par le premier caractère. Cas 3 : choisissez ce qu’omar peut faire du fichier.',
      example: 'Pour la ligne « -rwx------ 1 tom tom 120 12 nov. 09:30 liste.txt », le premier caractère « - » désigne un fichier ordinaire et la taille est 120 octets : si l’on demandait la taille, on saisirait 120. ' + ANSWER_NOTE,
      success: 'Cas 1 : trois éléments reliés au bon rôle, l’intrus laissé de côté ; cas 2 : le type donné par le premier caractère ; cas 3 : les droits de la classe qui s’applique à omar.',
      hints: [
        'Une ligne de ls -l se lit de gauche à droite : dix caractères de droits, le nombre de liens, le propriétaire, le groupe, la taille, la date, le nom.',
        'Le premier des dix caractères indique la nature de l’entrée (relisez le tableau du bloc 1 : fichier ordinaire, répertoire ou lien symbolique) ; les neuf suivants forment trois triplets : propriétaire, groupe, autres.',
        'Une seule classe s’applique à un utilisateur : le propriétaire d’abord, sinon le groupe, sinon les autres.'
      ]
    },
    starter: grid('lx-c6-e4', 'Lire une ligne de ls -l', [
      {
        label: 'Trois éléments de la ligne',
        data: ['-rw-r----- 1 marc equipe 2048 12 nov. 09:30 devis.pdf', 'Reliez chaque élément à son rôle. Un rôle est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['marc', 'equipe', '2048'],
          right: [
            'La taille du fichier, en octets',
            'Le propriétaire du fichier',
            'Le dernier compte qui a ouvert le fichier',
            'Le groupe propriétaire du fichier'
          ],
          allowNone: true
        })
      },
      {
        label: 'Le type de l’entrée',
        data: ['drwxr-x--- 2 awa projet 4096 12 nov. 09:30 archives', 'Que désigne le premier caractère de la ligne ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Un fichier ordinaire',
          'Un lien symbolique',
          'Un dossier'
        ] })
      },
      {
        label: 'Ce qu’omar peut faire',
        data: ['-rw-r----- 1 nina compta 512 12 nov. 09:30 salaires.csv', 'Le compte omar est membre du groupe compta ; il n’est pas le propriétaire.', 'Que peut-il faire du fichier ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Le lire et le modifier',
          'Le lire seulement',
          'Rien : ni lire, ni modifier'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour la ligne « -rwx------ 1 tom tom 120 12 nov. 09:30 liste.txt », la taille est 120 octets : on saisit 120.', expected: '120' }],
    tests: [
      { label: 'Trois éléments', stdin: 'cas:1', expected: '1=2 2=4 3=1' },
      { label: 'Type de l’entrée', stdin: 'cas:2', expected: '3' },
      { label: 'Droits du groupe', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=2 2=4 3=1', '3', '2']),
    takeaway: 'ls -l donne, pour chaque entrée, dix caractères de droits (le type, puis trois triplets propriétaire, groupe, autres), le nombre de liens, le propriétaire, le groupe, la taille, la date et le nom ; une seule classe s’applique à un utilisateur.'
  }),

  entry({
    id: 'lx-c6-e5',
    title: 'Terminal : relever les droits des fichiers',
    language: 'shell-sim',
    machine: M_E5,
    contract: {
      level: 'guidé',
      notions: ['cmd.ls', 'opt.ls-l', 'cmd.cat', 'concept.droits-rwx', 'concept.classes-ugo'],
      format: 'Terminal simulé',
      context: 'Vous reprenez le dossier personnel d’un poste partagé : avant de toucher aux droits, vous relevez qui possède quoi et qui peut lire quoi.',
      given: 'Le prompt « awa@atelier:~$ » est affiché ; vous êtes dans votre dossier personnel. Vous disposez de ls et de cat. Dans ce terminal simulé, la date de ls -l est une valeur fixe.',
      expected: 'Tapez, dans cet ordre : la liste détaillée du dossier courant (avec droits, propriétaire et groupe) ; l’affichage du contenu du fichier plan.txt. ' + CONSOLE_NOTE,
      example: 'Sur une autre machine, tom taperait « ls -l » puis « cat liste.txt » : la console afficherait le « total », la ligne « -rw-r--r-- 1 tom tom 16 12 nov. 09:30 liste.txt », puis le contenu « courses du jour ». ' + ANSWER_NOTE,
      success: 'La console affiche la liste détaillée de votre dossier personnel (une ligne par entrée), puis le contenu de plan.txt.',
      hints: [
        'ls affiche les noms ; une option lui fait ajouter les droits, le propriétaire, le groupe, la taille et la date.',
        'cat affiche le contenu d’un fichier : donnez-lui le nom du fichier.',
        'L’option de ls qui affiche le format détaillé est la lettre l.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. La liste détaillée  2. Le contenu de plan.txt']),
    examples: [{
      stdin: '',
      expected: 'tom@poste-tom:~$ ls -l\ntotal 4\n-rw-r--r-- 1 tom tom 16 12 nov. 09:30 liste.txt\ntom@poste-tom:~$ cat liste.txt\ncourses du jour',
      machine: tom({ '/home/tom/liste.txt': text('courses du jour\n', '644', 'tom', 'tom') }, { allow: ['ls', 'cat'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: 'total 12\ndrwxr-xr-x 2 awa   awa    4096 12 nov. 09:30 photos\n-rw-r----- 1 awa   equipe   22 12 nov. 09:30 plan.txt\n-rw-r--r-- 1 nadia equipe   15 12 nov. 09:30 tarifs.csv\nRéunion lundi à 9 h' },
      {
        label: 'Même séance sur une autre machine',
        stdin: '',
        expected: 'total 12\n-rw-rw-r-- 1 kofi projet    9 12 nov. 09:30 budget.ods\n-rw------- 1 awa  awa      14 12 nov. 09:30 plan.txt\ndrwx------ 2 awa  awa    4096 12 nov. 09:30 releves\nAtelier mardi',
        hint: 'La séance est rejouée sur une autre machine (autres fichiers, autres droits) : tapez les commandes, ne recopiez pas la sortie.',
        machine: M_E5_B,
        // Critère d'état : le fichier lu existe toujours (aucune commande autorisée ne peut le modifier) ; il distingue ce test du premier
        // pour le catalogue. La preuve réelle est la sortie sur DEUX machines, sans imposer la forme des commandes.
        state: { expectFs: [{ path: '/home/awa/plan.txt', type: 'file' }] }
      }
    ],
    solution: 'ls -l\ncat plan.txt\n',
    takeaway: 'ls -l montre, pour chaque entrée, ses dix caractères de droits, son propriétaire et son groupe : c’est la première chose à lire avant de modifier des droits.'
  }),

  entry({
    id: 'lx-c6-e6',
    title: 'Convertir symbolique et octal',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.droits-octal', 'concept.chmod-symbolique', 'cmd.chmod', 'concept.droits-rwx'],
      format: 'QCM d’association, saisie courte et menu fermé',
      context: 'Des droits s’écrivent de deux façons, les neuf caractères de ls -l ou un nombre à trois chiffres pour chmod : vous passez de l’une à l’autre.',
      given: 'Cas 1 : trois droits écrits en symbolique et quatre nombres octaux dont un est un intrus. Cas 2 : le droit « rwxrw-r-- ». Cas 3 : un fichier en mode 666 dont on veut retirer l’écriture au groupe et aux autres.',
      expected: 'Cas 1 : associez chaque droit symbolique à son nombre octal, le nombre en trop reste non associé. Cas 2 : saisissez le mode octal à trois chiffres de rwxrw-r--. Cas 3 : choisissez la commande qui retire seulement l’écriture au groupe et aux autres.',
      example: 'Pour le droit « rw-r--r-- » et le nombre « 644 », on relie le droit à son propre nombre : rw- = 6, r-- = 4, r-- = 4. ' + ANSWER_NOTE,
      success: 'Cas 1 : trois droits reliés au bon nombre, l’intrus laissé de côté ; cas 2 : un chiffre par triplet (r=4, w=2, x=1) ; cas 3 : la commande qui retire w au groupe et aux autres et ne touche à rien d’autre.',
      hints: [
        'Pour chaque triplet, additionnez les poids : r vaut 4, w vaut 2, x vaut 1 ; un tiret ne compte pas.',
        'Le nombre octal a trois chiffres : propriétaire, groupe, autres, dans cet ordre.',
        'Dans la notation symbolique, le signe - retire un droit et laisse les autres intacts ; le signe = remplace tous les droits de la classe.'
      ]
    },
    starter: grid('lx-c6-e6', 'Convertir symbolique et octal', [
      {
        label: 'Trois droits à convertir',
        data: ['Reliez chaque droit symbolique à son nombre octal. Un nombre est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['rw-rw-r--', 'rwx------', 'r-xr-xr-x'],
          right: ['700', '664', '555', '744'],
          allowNone: true
        })
      },
      { label: 'Du symbolique à l’octal', data: ['rwxrw-r--', 'Saisissez le mode octal à trois chiffres (le nombre seul).'], widget: 'number' },
      {
        label: 'Retirer l’écriture',
        data: ['Un fichier est en mode 666 (rw-rw-rw-).', 'Quelle commande retire l’écriture au groupe et aux autres, sans toucher à rien d’autre ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'chmod go-w fichier',
          'chmod go=w fichier',
          'chmod 600 fichier'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour le droit « rw-r--r-- » et le nombre « 644 », on relie le droit à son propre nombre : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Trois droits', stdin: 'cas:1', expected: '1=2 2=1 3=3' },
      { label: 'Mode octal', stdin: 'cas:2', expected: '764', mode: 'exact' },
      { label: 'Retirer w', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=2 2=1 3=3', '764', '1']),
    takeaway: 'Chaque triplet vaut la somme de ses poids (r=4, w=2, x=1) : rw-rw-r-- se note 664 ; en symbolique, + ajoute, - retire et = remplace.'
  }),

  entry({
    id: 'lx-c6-e7',
    title: 'Terminal : poser des droits avec chmod',
    language: 'shell-sim',
    machine: M_E7,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.chmod', 'concept.chmod-symbolique', 'concept.droits-octal', 'cmd.ls', 'opt.ls-l', 'concept.classes-ugo', 'concept.droits-rwx'],
      format: 'Terminal simulé',
      context: 'Votre rapport trimestriel est lisible et modifiable par tout le monde : vous le fermez aux personnes qui n’ont pas à le voir.',
      given: 'Le prompt « awa@bureau:~$ » est affiché ; vous êtes dans votre dossier personnel et propriétaire du fichier rapport.txt, actuellement en mode 666. Vous disposez de chmod, ls et cat.',
      expected: '1) Réglez les droits de rapport.txt : vous gardez la lecture et l’écriture, le groupe peut seulement lire, les autres n’ont aucun droit. 2) Affichez la ligne détaillée de rapport.txt, que vous désignez par son nom simple. ' + CONSOLE_NOTE,
      example: 'Sur une autre machine, tom retirerait tout droit au groupe et aux autres sur liste.txt avec « chmod 600 liste.txt », puis taperait « ls -l liste.txt » : la console afficherait « -rw------- 1 tom tom 16 12 nov. 09:30 liste.txt ». ' + ANSWER_NOTE,
      success: 'La console affiche la ligne de rapport.txt avec les droits « -rw-r----- » ; le propriétaire et le groupe du fichier n’ont pas changé.',
      hints: [
        'chmod accepte une notation octale à trois chiffres (propriétaire, groupe, autres) ou une notation symbolique ; le résultat est le même.',
        'Traduisez les droits demandés en rwx pour chaque classe : propriétaire lecture et écriture, groupe lecture seule, autres rien.',
        'Vérifiez avec ls -l suivi du nom du fichier.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Régler les droits de rapport.txt  2. La ligne détaillée de rapport.txt']),
    examples: [{
      stdin: '',
      expected: 'tom@poste-tom:~$ chmod 600 liste.txt\ntom@poste-tom:~$ ls -l liste.txt\n-rw------- 1 tom tom 16 12 nov. 09:30 liste.txt',
      machine: tom({ '/home/tom/liste.txt': text('courses du jour\n', '644', 'tom', 'tom') }, { allow: ['chmod', 'ls', 'cat'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: '-rw-r----- 1 awa equipe 22 12 nov. 09:30 rapport.txt' },
      {
        label: 'Droits posés',
        stdin: '',
        expected: '-rw-r----- 1 awa equipe 22 12 nov. 09:30 rapport.txt',
        hint: 'rapport.txt doit finir en rw-r----- : propriétaire lecture et écriture, groupe lecture seule, autres rien. On ne répond pas de mémoire, il faut taper les commandes.',
        state: { expectFs: [{ path: '/home/awa/rapport.txt', type: 'file', mode: '640', owner: 'awa', group: 'equipe' }] }
      },
      {
        label: 'Même séance sur une autre machine',
        stdin: '',
        expected: '-rw-r----- 1 awa projet 15 12 nov. 09:30 rapport.txt',
        hint: 'La séance est rejouée sur une autre machine (le fichier part d’autres droits, d’un autre groupe) : tapez les commandes, ne recopiez pas la sortie.',
        machine: M_E7_B,
        state: { expectFs: [{ path: '/home/awa/rapport.txt', type: 'file', mode: '640', group: 'projet' }] }
      }
    ],
    solution: 'chmod 640 rapport.txt\nls -l rapport.txt\n',
    takeaway: 'chmod règle les droits classe par classe : 640 ou u=rw,g=r,o= donnent le même résultat, rw-r----- ; ls -l le prouve.'
  }),

  entry({
    id: 'lx-c6-e8',
    title: 'Propriétaire et groupe : choisir la commande',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.chown', 'cmd.chgrp', 'cmd.sudo', 'opt.chown-R', 'opt.chgrp-R', 'concept.classes-ugo'],
      format: 'QCM d’association et menus fermés',
      context: 'Le fichier devis.txt, créé par root, doit changer de propriétaire et de groupe ; un dossier entier doit passer à votre compte.',
      given: 'Cas 1 : trois tâches sur le fichier devis.txt et quatre commandes dont une est un intrus. Cas 2 : le dossier archives et tout son contenu doivent passer au compte awa. Cas 3 : la règle d’administration des propriétaires de fichiers.',
      expected: 'Cas 1 : associez chaque tâche à la commande qui la réalise, la commande en trop reste non associée. Cas 2 : choisissez la commande qui change le propriétaire du dossier et de tout son contenu. Cas 3 : choisissez qui peut donner un fichier à un autre propriétaire.',
      example: 'Pour la tâche « afficher la ligne détaillée de note.txt » et la commande « ls -l note.txt », on relie la tâche à sa propre commande. ' + ANSWER_NOTE,
      success: 'Cas 1 : trois tâches reliées à la bonne commande, l’intrus laissé de côté ; cas 2 : la commande qui porte l’option de récursion ; cas 3 : seul l’administrateur change le propriétaire.',
      hints: [
        'chown change le propriétaire, et le groupe en même temps avec la forme utilisateur:groupe ; chgrp ne change que le groupe.',
        'Pour un dossier et tout ce qu’il contient, ajoutez l’option de récursion, la lettre R en majuscule.',
        'Donner un fichier à quelqu’un d’autre est une opération d’administration : on la fait précéder de sudo.'
      ]
    },
    starter: grid('lx-c6-e8', 'Propriétaire et groupe : choisir la commande', [
      {
        label: 'Trois tâches',
        data: ['Reliez chaque tâche à la commande qui la réalise. Une commande est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Donner devis.txt au compte sam, sans toucher à son groupe',
            'Changer seulement le groupe de devis.txt en compta',
            'Donner devis.txt au compte sam et au groupe compta en une commande'
          ],
          right: [
            'sudo chown sam devis.txt',
            'sudo chgrp sam:compta devis.txt',
            'sudo chown sam:compta devis.txt',
            'sudo chgrp compta devis.txt'
          ],
          allowNone: true
        })
      },
      {
        label: 'Un dossier entier',
        data: ['Le dossier archives et tout son contenu doivent passer au compte awa.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'sudo chown awa archives',
          'sudo chown -R awa archives',
          'sudo chmod -R awa archives'
        ] })
      },
      {
        label: 'Qui peut donner un fichier ?',
        data: ['Un utilisateur ordinaire voudrait donner l’un de ses fichiers à un collègue avec chown.', 'Qui a le droit de changer le propriétaire d’un fichier ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Le propriétaire actuel du fichier',
          'Seul l’administrateur, root',
          'Tout membre du groupe du fichier'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour la tâche « afficher la ligne détaillée de note.txt » et la commande « ls -l note.txt », on relie la tâche à sa commande : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Trois tâches', stdin: 'cas:1', expected: '1=1 2=4 3=3' },
      { label: 'Dossier entier', stdin: 'cas:2', expected: '2' },
      { label: 'Qui peut donner', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=1 2=4 3=3', '2', '2']),
    takeaway: 'chown change le propriétaire (et le groupe avec utilisateur:groupe), chgrp seulement le groupe ; -R descend dans un dossier ; seul root, donc sudo, donne un fichier à un autre compte.'
  }),

  entry({
    id: 'lx-c6-e9',
    title: 'Terminal : changer propriétaire et groupe d’un dossier',
    language: 'shell-sim',
    machine: M_E9,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.sudo', 'cmd.chown', 'cmd.chgrp', 'opt.chown-R', 'opt.chgrp-R', 'cmd.ls', 'opt.ls-l', 'concept.classes-ugo'],
      format: 'Terminal simulé',
      context: 'Les archives comptables ont été déposées par root dans votre dossier : elles doivent vous revenir, avec le groupe compta, pour que vous puissiez les classer.',
      given: 'Le prompt « awa@comptoir:~$ » est affiché ; awa est un utilisateur ordinaire. Le dossier archives (et les fichiers qu’il contient) appartient à root. Vous disposez de sudo, chown, chgrp et ls. Dans ce terminal simulé, sudo ne demande aucun mot de passe.',
      expected: '1) En administrateur, faites passer le dossier archives et tout son contenu au compte awa et au groupe compta. 2) Affichez la liste détaillée du contenu du dossier archives. ' + CONSOLE_NOTE,
      example: 'Sur une autre machine, tom taperait « sudo chgrp club fiche.txt » puis « ls -l fiche.txt » : la console afficherait « -rw-r--r-- 1 root club 6 12 nov. 09:30 fiche.txt » (le groupe a changé, pas le propriétaire). ' + ANSWER_NOTE,
      success: 'La console affiche la liste détaillée d’archives avec le propriétaire awa et le groupe compta sur chaque ligne ; chaque entrée de archives, y compris dans ses sous-dossiers, a changé.',
      hints: [
        'Changer le propriétaire d’un fichier est réservé à l’administrateur : faites précéder la commande de sudo.',
        'chown accepte utilisateur:groupe pour tout changer d’un coup ; une option en majuscule étend la commande au dossier et à tout son contenu.',
        'ls -l suivi du nom d’un dossier liste le contenu de ce dossier.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Propriétaire et groupe de archives et de son contenu  2. La liste détaillée d’archives']),
    examples: [{
      stdin: '',
      expected: 'tom@poste-tom:~$ sudo chgrp club fiche.txt\ntom@poste-tom:~$ ls -l fiche.txt\n-rw-r--r-- 1 root club 6 12 nov. 09:30 fiche.txt',
      machine: tom({ '/home/tom/fiche.txt': text('fiche\n', '644', 'root', 'root') }, { allow: ['sudo', 'chgrp', 'ls'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: 'total 8\n-rw-r----- 1 awa compta 11 12 nov. 09:30 2023.txt\n-rw-r----- 1 awa compta 11 12 nov. 09:30 2024.txt' },
      {
        label: 'Dossier et contenu',
        stdin: '',
        expected: 'total 8\n-rw-r----- 1 awa compta 11 12 nov. 09:30 2023.txt\n-rw-r----- 1 awa compta 11 12 nov. 09:30 2024.txt',
        hint: 'Le dossier archives et chacun de ses fichiers doivent finir au compte awa et au groupe compta : on ne répond pas de mémoire, il faut taper les commandes.',
        state: { expectFs: [
          { path: '/home/awa/archives', type: 'dir', owner: 'awa', group: 'compta' },
          { path: '/home/awa/archives/2023.txt', type: 'file', owner: 'awa', group: 'compta' },
          { path: '/home/awa/archives/2024.txt', type: 'file', owner: 'awa', group: 'compta' }
        ] }
      },
      {
        label: 'Même séance sur une autre machine',
        stdin: '',
        expected: 'total 12\ndrwxr-xr-x 2 awa compta 4096 12 nov. 09:30 anciens\n-rw------- 1 awa compta    7 12 nov. 09:30 bilan-2022.txt\n-rw------- 1 awa compta    7 12 nov. 09:30 bilan-2023.txt',
        hint: 'La séance est rejouée sur une autre machine (un sous-dossier, un autre propriétaire de départ) : tapez les commandes, ne recopiez pas la sortie.',
        machine: M_E9_B,
        state: { expectFs: [
          { path: '/home/awa/archives', type: 'dir', owner: 'awa', group: 'compta' },
          { path: '/home/awa/archives/anciens', type: 'dir', owner: 'awa', group: 'compta' },
          { path: '/home/awa/archives/anciens/vieux.txt', type: 'file', owner: 'awa', group: 'compta' }
        ] }
      }
    ],
    solution: 'sudo chown -R awa:compta archives\nls -l archives\n',
    takeaway: 'sudo chown -R utilisateur:groupe dossier change le propriétaire et le groupe du dossier et de tout son contenu ; ls -l le vérifie.'
  }),

  entry({
    id: 'lx-c6-e10',
    title: 'Les droits d’un répertoire',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.droits-repertoire', 'opt.ls-d', 'opt.chmod-R', 'concept.classes-ugo', 'concept.droits-rwx', 'opt.ls-l'],
      format: 'Menus fermés et saisie courte',
      context: 'Un dossier se gouverne par ses propres droits : on vous demande de dire ce que chacun peut y faire, et de poser des droits sur un dossier partagé.',
      given: 'Cas 1 : le dossier « drwxr-x--- 2 nina compta 4096 12 nov. 09:30 archives » ; le compte ravi est membre du groupe compta. Cas 2 : le dossier « d--x--x--x 2 root root 4096 12 nov. 09:30 passage », qui contient le fichier note.txt en « -rw-r--r-- » ; vous n’êtes ni root ni membre de son groupe. Cas 3 : la commande qui affiche la ligne détaillée d’un dossier lui-même. Cas 4 : le dossier chantier et tout son contenu doivent passer au mode 750.',
      expected: 'Cas 1 : choisissez l’action refusée à ravi. Cas 2 : choisissez ce que vous pouvez faire. Cas 3 : choisissez la commande qui affiche la ligne du dossier et non celle de son contenu. Cas 4 : choisissez la commande qui applique le mode au dossier et à tout son contenu.',
      example: 'Pour un dossier « drwx------ » dont vous êtes propriétaire, vous pouvez y entrer, le lister et y créer des fichiers : la classe propriétaire a rwx, donc les trois. ' + ANSWER_NOTE,
      success: 'Cas 1 : le droit manquant au groupe pour créer un fichier ; cas 2 : l’effet exact d’un dossier sans droit de lecture ; cas 3 : la commande affichant les droits du dossier lui-même ; cas 4 : la commande qui porte l’option de récursion.',
      hints: [
        'Sur un dossier, r permet d’en lister les noms, x d’y entrer et de traverser, w d’y créer ou supprimer des entrées (avec x).',
        'Une seule classe s’applique : ravi n’est pas propriétaire, mais il est membre du groupe, c’est donc le triplet du groupe qui compte.',
        'Pour atteindre un fichier par son chemin, il suffit de pouvoir traverser le dossier qui le contient (x), sans pouvoir le lister.'
      ]
    },
    starter: grid('lx-c6-e10', 'Les droits d’un répertoire', [
      {
        label: 'Le groupe sur archives',
        data: ['drwxr-x--- 2 nina compta 4096 12 nov. 09:30 archives', 'Le compte ravi est membre du groupe compta.', 'Laquelle de ces actions lui est refusée ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Lister le contenu d’archives avec ls',
          'Créer un fichier dans archives avec touch',
          'Entrer dans archives avec cd'
        ] })
      },
      {
        label: 'Traverser sans lister',
        data: ['d--x--x--x 2 root root 4096 12 nov. 09:30 passage', 'Le dossier contient le fichier note.txt (-rw-r--r--) ; vous n’êtes ni root, ni propriétaire, ni dans le groupe root.', 'Que pouvez-vous faire ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Lister passage avec ls, mais pas lire note.txt',
          'Lire note.txt avec cat passage/note.txt, mais pas lister passage',
          'Ni lister passage, ni lire note.txt'
        ] })
      },
      {
        label: 'Le dossier lui-même',
        data: ['On veut voir la ligne de droits du dossier archives, et non la liste de son contenu.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'ls -l archives',
          'ls -ld archives',
          'ls -la archives'
        ] })
      },
      {
        label: 'Un dossier et son contenu',
        data: ['Le dossier chantier et tout son contenu doivent passer au mode 750.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'chmod 750 chantier',
          'chmod -R 750 chantier',
          'chown -R 750 chantier'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour un dossier « drwx------ » dont vous êtes propriétaire, la classe propriétaire a rwx : vous pouvez lister, entrer et créer ; on choisit l’option qui le dit.', expected: '1' }],
    tests: [
      { label: 'Action refusée', stdin: 'cas:1', expected: '2' },
      { label: 'Traverser sans lister', stdin: 'cas:2', expected: '2' },
      { label: 'Ligne du dossier', stdin: 'cas:3', expected: '2' },
      { label: 'Dossier et contenu', stdin: 'cas:4', expected: '2' }
    ],
    solution: gridSolution(['2', '2', '2', '2']),
    takeaway: 'Sur un dossier, r liste les noms, x permet d’y entrer et de le traverser, w d’y créer ou supprimer des entrées ; ls -ld affiche la ligne du dossier lui-même ; -R étend chmod à tout son contenu.'
  }),

  entry({
    id: 'lx-c6-e11',
    title: 'Terminal : lancer un script',
    language: 'shell-sim',
    machine: M_E11,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.bash', 'cmd.chmod', 'concept.chmod-symbolique', 'concept.script-shell', 'concept.shebang', 'concept.droit-execution', 'concept.exec-script', 'cmd.ls', 'opt.ls-l'],
      format: 'Terminal simulé',
      context: 'Un collègue vous a laissé un script de relevé, releve.sh. Vous le lancez d’abord sans le modifier, puis vous le rendez directement exécutable.',
      given: 'Le prompt « awa@labo:~$ » est affiché ; vous êtes dans votre dossier personnel et propriétaire de releve.sh, qui n’est pas exécutable. Vous disposez de bash, chmod, ls et echo. Dans ce terminal simulé, un script ne contient que des commandes du simulateur, et vous pouvez lancer un fichier par son chemin (./nom).',
      expected: '1) Lancez releve.sh sans changer ses droits, en le faisant lire par bash. 2) Rendez releve.sh exécutable pour son seul propriétaire. 3) Lancez-le directement, par son chemin relatif. ' + CONSOLE_NOTE,
      example: 'Sur une autre machine, tom taperait « bash salut.sh » puis « ls -l salut.sh » : la console afficherait « coucou », puis la ligne « -rw-r--r-- 1 tom tom 24 12 nov. 09:30 salut.sh ». ' + ANSWER_NOTE,
      success: 'La console affiche deux fois les lignes du script ; releve.sh finit en mode rwxr--r-- (exécutable pour le seul propriétaire).',
      hints: [
        'bash suivi du nom d’un fichier lit ce fichier comme un script, sans que le droit d’exécution soit nécessaire.',
        'Pour que le seul propriétaire puisse exécuter le fichier, ajoutez le droit x à la classe u ; ls -l montrerait le x en quatrième position.',
        'Un fichier du dossier courant se lance directement avec son chemin relatif, c’est-à-dire précédé de ./.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Lancer releve.sh avec bash  2. Le rendre exécutable pour son propriétaire  3. Le lancer directement']),
    examples: [{
      stdin: '',
      expected: 'tom@poste-tom:~$ bash salut.sh\ncoucou\ntom@poste-tom:~$ ls -l salut.sh\n-rw-r--r-- 1 tom tom 24 12 nov. 09:30 salut.sh',
      machine: tom({ '/home/tom/salut.sh': text('#!/bin/bash\necho coucou\n', '644', 'tom', 'tom') }, { allow: ['bash', 'ls', 'echo'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: 'Relevé terminé\n3 fichiers vérifiés\nRelevé terminé\n3 fichiers vérifiés' },
      {
        label: 'Script exécutable pour son propriétaire',
        stdin: '',
        expected: 'Relevé terminé\n3 fichiers vérifiés\nRelevé terminé\n3 fichiers vérifiés',
        hint: 'releve.sh doit finir en rwxr--r-- : exécutable pour son seul propriétaire ; on ne répond pas de mémoire, il faut taper les commandes.',
        state: { expectFs: [{ path: '/home/awa/releve.sh', type: 'file', mode: '744', owner: 'awa' }] }
      },
      {
        label: 'Même séance sur une autre machine',
        stdin: '',
        expected: 'Sauvegarde faite\nSauvegarde faite',
        hint: 'La séance est rejouée sur une autre machine (autre script, autres droits de départ) : tapez les commandes, ne recopiez pas la sortie.',
        machine: M_E11_B,
        state: { expectFs: [{ path: '/home/awa/releve.sh', type: 'file', mode: '744' }] }
      }
    ],
    solution: 'bash releve.sh\nchmod u+x releve.sh\n./releve.sh\n',
    takeaway: 'bash fichier lit un script sans droit x ; chmod u+x le rend exécutable pour son propriétaire, et ./fichier le lance directement.'
  }),

  entry({
    id: 'lx-c6-e12',
    title: 'Terminal : monter un dossier partagé',
    language: 'shell-sim',
    machine: M_E12,
    contract: {
      level: 'autonome',
      notions: ['cmd.sudo', 'cmd.chgrp', 'cmd.chmod', 'opt.chgrp-R', 'opt.chmod-R', 'concept.droits-repertoire', 'concept.droits-octal', 'opt.ls-d', 'opt.ls-l', 'cmd.cat'],
      format: 'Terminal simulé',
      context: 'Le service comptable travaille sur un dossier commun, partage : root le possède, mais seuls les membres du groupe compta doivent y entrer, lire et écrire.',
      given: 'Le prompt « awa@cabinet:/srv$ » est affiché ; vous êtes dans /srv et awa est membre du groupe compta et utilisateur ordinaire. Le dossier partage et les fichiers qu’il contient appartiennent à root, groupe root. Vous disposez de sudo, chown, chgrp, chmod, ls, cat et cd. Dans ce terminal simulé, sudo ne demande aucun mot de passe.',
      expected: '1) En administrateur, donnez au groupe compta tous les droits (lecture, écriture, exécution) sur le dossier partage et sur chacun de ses fichiers, y compris ceux de ses sous-dossiers, sans aucun droit pour les autres ; le propriétaire reste root. Chaque fichier et le dossier doivent finir en rwxrwx--- (770). 2) Affichez la ligne détaillée du dossier partage lui-même, que vous désignez par son nom simple. 3) Affichez le contenu du fichier notes.txt qu’il contient. ' + CONSOLE_NOTE,
      example: 'Sur une autre machine, tom réserverait son dossier classeur à lui seul avec « chmod 700 classeur », puis taperait « ls -ld classeur » : la console afficherait « drwx------ 2 tom tom 4096 12 nov. 09:30 classeur ». ' + ANSWER_NOTE,
      success: 'La console affiche « drwxrwx--- » avec le propriétaire root et le groupe compta pour le dossier partage, puis le contenu de notes.txt ; chaque fichier de partage est en rwxrwx--- et au groupe compta.',
      hints: [
        'Deux réglages sont nécessaires : le groupe propriétaire (chgrp ou chown) et les droits (chmod) ; avec la récursion, ils s’appliquent à tout le contenu.',
        'Tous les droits pour un groupe et rien pour les autres : rwx, rwx, ---, soit trois chiffres en octal.',
        'ls -l liste le contenu d’un dossier ; une option de plus lui fait afficher le dossier lui-même.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Groupe compta et droits sur partage et son contenu  2. La ligne du dossier partage  3. Le contenu de notes.txt']),
    examples: [{
      stdin: '',
      expected: 'tom@poste-tom:~$ chmod 700 classeur\ntom@poste-tom:~$ ls -ld classeur\ndrwx------ 2 tom tom 4096 12 nov. 09:30 classeur',
      machine: tom({ '/home/tom/classeur': dir('755', 'tom', 'tom') }, { allow: ['chmod', 'ls'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: 'drwxrwx--- 2 root compta 4096 12 nov. 09:30 partage\nPoint du lundi' },
      {
        label: 'Groupe et droits',
        stdin: '',
        expected: 'drwxrwx--- 2 root compta 4096 12 nov. 09:30 partage\nPoint du lundi',
        hint: 'Le dossier partage et chacun de ses fichiers doivent finir au groupe compta, en rwxrwx--- ; le propriétaire reste root : on ne répond pas de mémoire, il faut taper les commandes.',
        state: { expectFs: [
          { path: '/srv/partage', type: 'dir', mode: '770', owner: 'root', group: 'compta' },
          { path: '/srv/partage/notes.txt', type: 'file', mode: '770', owner: 'root', group: 'compta' },
          { path: '/srv/partage/budget.txt', type: 'file', mode: '770', owner: 'root', group: 'compta' }
        ] }
      },
      {
        label: 'Même séance sur une autre machine',
        stdin: '',
        expected: 'drwxrwx--- 3 root compta 4096 12 nov. 09:30 partage\nCompte rendu',
        hint: 'La séance est rejouée sur une autre machine (un sous-dossier de plus, d’autres droits de départ) : tapez les commandes, ne recopiez pas la sortie.',
        machine: M_E12_B,
        state: { expectFs: [
          { path: '/srv/partage', type: 'dir', mode: '770', owner: 'root', group: 'compta' },
          { path: '/srv/partage/archives', type: 'dir', mode: '770', owner: 'root', group: 'compta' },
          { path: '/srv/partage/archives/ancien.txt', type: 'file', mode: '770', owner: 'root', group: 'compta' }
        ] }
      }
    ],
    solution: 'sudo chgrp -R compta partage\nsudo chmod -R 770 partage\nls -ld partage\ncat partage/notes.txt\n',
    takeaway: 'Un dossier partagé se monte en deux gestes : le groupe propriétaire (chgrp -R) puis les droits (chmod -R, ici 770) ; ls -ld et cat prouvent que le groupe y accède.'
  }),

  entry({
    id: 'lx-c6-e13',
    title: 'Diagnostiquer des droits et un script',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.droits-octal', 'concept.droits-rwx', 'cmd.chmod', 'concept.chmod-symbolique', 'concept.droit-execution', 'concept.exec-script', 'concept.script-shell', 'cmd.bash'],
      format: 'Menus fermés et saisie courte',
      context: 'On vous remet trois situations vues sur un poste de travail : un mode à convertir, un partage à ouvrir, un script qui refuse de démarrer.',
      given: 'Cas 1 : la ligne « -r-xr-x--- 1 sara dev 3120 12 nov. 09:30 deploiement.sh ». Cas 2 : la ligne « -rw-r----- 1 nina compta 512 12 nov. 09:30 devis.txt » ; vous êtes nina, et le groupe compta doit pouvoir modifier le fichier sans que rien d’autre ne change. Cas 3 : la ligne « -rw-r--r-- 1 awa awa 80 12 nov. 09:30 inventaire.sh » ; awa tape ./inventaire.sh et lit « bash: ./inventaire.sh: Permission non accordée ».',
      expected: 'Cas 1 : saisissez le mode octal de la ligne. Cas 2 : choisissez la commande. Cas 3 : choisissez la commande qui permet à awa de lancer le script directement.',
      example: 'Pour la ligne « -rw-r--r-- 1 tom tom 9 12 nov. 09:30 note.txt », les droits rw-r--r-- se notent 644 en octal, un chiffre par triplet. ' + ANSWER_NOTE,
      success: 'Cas 1 : le mode octal à trois chiffres ; cas 2 : la commande qui ajoute w à la seule classe groupe ; cas 3 : la commande qui ajoute x au propriétaire.',
      hints: [
        'Convertissez triplet par triplet : r vaut 4, w vaut 2, x vaut 1, un tiret ne compte pas.',
        'Pour ajouter un droit à une classe sans toucher aux autres, utilisez le signe + : le signe = remplacerait tous les droits de la classe.',
        'Lancer un fichier par son chemin demande le droit x ; ici le message dit que ce droit manque au propriétaire.'
      ]
    },
    starter: grid('lx-c6-e13', 'Diagnostiquer des droits et un script', [
      { label: 'Du symbolique à l’octal', data: ['-r-xr-x--- 1 sara dev 3120 12 nov. 09:30 deploiement.sh', 'Saisissez le mode octal à trois chiffres de la ligne (le nombre seul).'], widget: 'number' },
      {
        label: 'Ouvrir en écriture au groupe',
        data: ['-rw-r----- 1 nina compta 512 12 nov. 09:30 devis.txt', 'Vous êtes nina. Le groupe compta doit pouvoir modifier devis.txt ; le propriétaire et les autres ne changent pas.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'chmod g+w devis.txt',
          'chmod g=w devis.txt',
          'chmod o+w devis.txt'
        ] })
      },
      {
        label: 'Un script qui refuse de démarrer',
        data: ['-rw-r--r-- 1 awa awa 80 12 nov. 09:30 inventaire.sh', 'awa tape ./inventaire.sh et lit : bash: ./inventaire.sh: Permission non accordée', 'Quelle commande lui permet de lancer le script directement ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'chmod u+x inventaire.sh',
          'chmod u+r inventaire.sh',
          'bash ./inventaire.sh'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour la ligne « -rw-r--r-- 1 tom tom 9 12 nov. 09:30 note.txt », les droits rw-r--r-- se notent 644 en octal : on saisit 644.', expected: '644' }],
    tests: [
      { label: 'Mode octal', stdin: 'cas:1', expected: '550', mode: 'exact' },
      { label: 'Ajouter w au groupe', stdin: 'cas:2', expected: '1' },
      { label: 'Script exécutable', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['550', '1', '1']),
    takeaway: 'r-xr-x--- se note 550 ; chmod g+w ajoute l’écriture au groupe sans toucher aux autres droits ; un script lancé par ./ demande le droit x.'
  })
];

// Le catalogue s'ouvre sur les exercices de code (terminal simulé), puis les grilles : le cours est classé d'après son premier exercice
// (tests/native-exercise-component.test.js). L'affichage, lui, suit `position` : les dix exercices du chapitre reconstruit passent AVANT les dix-huit
// ateliers historiques (classés au chapitre 6, triés par identifiant, niveaux variés), dans l'ordre guidé, semi-guidé, autonome.
const ordered = exercises.map((exercise, index) => ({ ...exercise, position: index + 1 }));
module.exports = [
  ...ordered.filter((exercise) => exercise.language !== 'analyse'),
  ...ordered.filter((exercise) => exercise.language === 'analyse')
];
