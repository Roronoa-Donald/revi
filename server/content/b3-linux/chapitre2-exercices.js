'use strict';

/**
 * Exercices du chapitre 2 de « Linux B3 — Gestion des utilisateurs et des groupes » (Vague 2).
 * Support unique : COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx (Diapos 11, 12 et 14).
 *
 * Identifiants : lx3-c2-e4 à lx3-c2-e10 (les anciens identifiants lx3-c2-e1..e3 des ateliers non sourcés sont retirés dans aliases.js).
 * Formats : « analyse » (chmod g+s / setgid, PAM pam_pwquality.so, droits rwx) et « shell-sim » (chmod octal, chown, chgrp, chage -M, passwd -l/-e, usermod -e).
 *
 * Noms réservés aux exemples résolus du chapitre (jamais réutilisés ici) :
 * delphine, olivier, renaud, celine, archives, edition, 45, 120, 14, 2027-04-20, /srv/edition, deploy.sh, srv-perm.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 2);

const dir = (mode, owner, group) => ({ type: 'dir', mode, owner, group });
const text = (content, mode, owner, group) => ({ type: 'file', content, mode, owner, group });
const sys = { type: 'dir' };

const SYSTEM = {
  '/': sys, '/bin': sys, '/etc': sys, '/home': sys, '/root': sys, '/srv': dir('755', 'root', 'root'), '/tmp': sys, '/usr': sys, '/var': sys
};

const machine = (fs, extra) => ({ user: 'amina', host: 'srv-p1', fs: { ...SYSTEM, ...fs }, tilde: true, permissions: true, ...extra });

const TERMINAL_STARTER = (lines) => [
  '# Terminal simulé : une commande par ligne ; lancez pour observer le résultat.',
  '# Commandes autorisées : indiquées dans l’énoncé.'
].concat(lines || []).join('\n') + '\n';

const ROOT_P = 'root:x:0:0:root:/root:/bin/bash\n';
const AMINA_P = 'amina:x:1000:1000:Amina Diop:/home/amina:/bin/bash\n';
const ROOT_S = 'root:*:19500:0:99999:7:::\n';
const AMINA_S = 'amina:$y$sel$hashamina:19810:0:99999:7:::\n';

const accounts = (pExtra, sExtra, gExtra) => ({
  '/etc/passwd': text(ROOT_P + AMINA_P + pExtra, '644', 'root', 'root'),
  '/etc/shadow': text(ROOT_S + AMINA_S + sExtra, '640', 'root', 'shadow'),
  '/etc/group': text('root:x:0:\nsudo:x:27:amina\namina:x:1000:\n' + gExtra, '644', 'root', 'root')
});

// e5 : chown, chgrp, chmod 750
const M_E5 = machine({
  ...accounts(
    'lucas:x:1031:1031:Lucas Kone:/home/lucas:/bin/bash\n',
    'lucas:$y$sel$hashlucas:19820:0:99999:7:::\n',
    'lucas:x:1031:\nprojweb:x:1760:amina,lucas\nops:x:1770:amina\n'
  ),
  '/home/amina': dir('755', 'amina', 'amina'),
  '/home/lucas': dir('755', 'lucas', 'lucas'),
  '/srv/portail': dir('755', 'root', 'root'),
  '/srv/portail/backup_app.sh': text('#!/bin/bash\necho ok\n', '777', 'root', 'root')
}, { host: 'srv-p1', allow: ['sudo', 'chown', 'chgrp', 'chmod', 'ls'] });

const M_E5_B = machine({
  ...accounts(
    'lucas:x:1031:1031:Lucas Kone:/home/lucas:/bin/bash\nsami:x:1032:1032:Sami Taha:/home/sami:/bin/bash\n',
    'lucas:$y$sel$hashlucas:19820:0:99999:7:::\nsami:$y$sel$hashsami:19820:0:99999:7:::\n',
    'lucas:x:1031:\nsami:x:1032:\nprojweb:x:1760:amina,lucas,sami\nops:x:1770:amina\n'
  ),
  '/home/amina': dir('755', 'amina', 'amina'),
  '/home/lucas': dir('755', 'lucas', 'lucas'),
  '/srv/portail': dir('755', 'sami', 'sami'),
  '/srv/portail/backup_app.sh': text('#!/bin/bash\necho ok\n', '644', 'sami', 'sami')
}, { host: 'srv-p2', allow: ['sudo', 'chown', 'chgrp', 'chmod', 'ls'] });

// e7 : chage -M 90 + passwd -e
const M_E7 = machine({
  ...accounts(
    'sami:x:1032:1032:Sami Taha:/home/sami:/bin/bash\n',
    'sami:$y$sel$hashsami:19820:0:99999:7:::\n',
    'sami:x:1032:\nstudio:x:1780:sami\n'
  ),
  '/home/amina': dir('755', 'amina', 'amina')
}, { host: 'srv-pw1', allow: ['sudo', 'chage', 'passwd', 'cat'] });

const M_E7_B = machine({
  ...accounts(
    'sami:x:1032:1032:Sami Taha:/home/sami:/bin/bash\nnora:x:1035:1035:Nora Bako:/home/nora:/bin/bash\n',
    'sami:$y$sel$hashsami:19820:0:365:7:::\nnora:$y$sel$hashnora:19830:0:99999:7:::\n',
    'sami:x:1032:\nnora:x:1035:\nstudio:x:1780:sami,nora\n'
  ),
  '/home/amina': dir('755', 'amina', 'amina')
}, { host: 'srv-pw2', allow: ['sudo', 'chage', 'passwd', 'cat'] });

// e8 : passwd -l chloe (Diapo 12) + usermod -e 2026-10-31 idriss (rappel Ch. 1 / Diapo 5)
const M_E8 = machine({
  ...accounts(
    'chloe:x:1033:1033:Chloe Bamba:/home/chloe:/bin/bash\nidriss:x:1034:1034:Idriss Fall:/home/idriss:/bin/bash\n',
    'chloe:$y$sel$hashchloe:19820:0:90:7:::\nidriss:$y$sel$hashidriss:19825:0:90:7:::\n',
    'chloe:x:1033:\nidriss:x:1034:\n'
  ),
  '/home/amina': dir('755', 'amina', 'amina')
}, { host: 'srv-sec1', allow: ['sudo', 'passwd', 'usermod', 'cat'] });

const M_E8_B = machine({
  ...accounts(
    'chloe:x:1033:1033:Chloe Bamba:/home/chloe:/bin/bash\nidriss:x:1034:1034:Idriss Fall:/home/idriss:/bin/bash\n',
    'chloe:$y$sel$hashchloe2:19840:0:60:7:::\nidriss:$y$sel$hashidriss2:19840:0:60:7:::\n',
    'chloe:x:1033:\nidriss:x:1034:\n'
  ),
  '/home/amina': dir('755', 'amina', 'amina')
}, { host: 'srv-sec2', allow: ['sudo', 'passwd', 'usermod', 'cat'] });

// e10 (transfert) : chown nora:compta2 + chmod 750 sur /srv/portail/sync_data.sh, chage -M 60 nora, passwd -e nora, passwd -l idriss
const M_E10 = machine({
  ...accounts(
    'nora:x:1035:1035:Nora Bako:/home/nora:/bin/bash\nidriss:x:1034:1034:Idriss Fall:/home/idriss:/bin/bash\n',
    'nora:$y$sel$hashnora:19830:0:99999:7:::\nidriss:$y$sel$hashidriss:19825:0:99999:7:::\n',
    'nora:x:1035:\nidriss:x:1034:\ncompta2:x:1790:amina,nora\n'
  ),
  '/home/amina': dir('755', 'amina', 'amina'),
  '/srv/portail': dir('750', 'root', 'compta2'),
  '/srv/portail/sync_data.sh': text('#!/bin/bash\necho sync\n', '777', 'root', 'root')
}, { host: 'srv-ops1', allow: ['sudo', 'chown', 'chgrp', 'chmod', 'chage', 'passwd', 'ls', 'cat'] });

const M_E10_B = machine({
  ...accounts(
    'nora:x:1035:1035:Nora Bako:/home/nora:/bin/bash\nidriss:x:1034:1034:Idriss Fall:/home/idriss:/bin/bash\n',
    'nora:$y$sel$hashnora2:19840:0:365:7:::\nidriss:$y$sel$hashidriss2:19840:0:90:7:::\n',
    'nora:x:1035:\nidriss:x:1034:\ncompta2:x:1790:amina,nora\n'
  ),
  '/home/amina': dir('755', 'amina', 'amina'),
  '/srv/portail': dir('750', 'root', 'compta2'),
  '/srv/portail/sync_data.sh': text('#!/bin/bash\necho sync\n', '666', 'idriss', 'idriss')
}, { host: 'srv-ops2', allow: ['sudo', 'chown', 'chgrp', 'chmod', 'chage', 'passwd', 'ls', 'cat'] });

// Machine voisine pour les exemples visibles
const VOISIN_SYS = { '/': sys, '/etc': sys, '/home': sys, '/home/paul': dir('755', 'paul', 'paul'), '/srv': dir('755', 'root', 'root') };
const M_VOISIN = (fs, allow) => ({ user: 'paul', host: 'demo-voisin', fs: { ...VOISIN_SYS, ...fs }, tilde: true, permissions: true, allow });
const PASSWD_V = 'root:x:0:0:root:/root:/bin/bash\npaul:x:1000:1000:Paul Sene:/home/paul:/bin/bash\nrita:x:1020:1020:Rita Kone:/home/rita:/bin/bash\n';
const SHADOW_V = 'root:*:19500:0:99999:7:::\npaul:$y$sel$p:19800:0:99999:7:::\nrita:$y$sel$r:19800:0:99999:7:::\n';
const GROUP_V = 'root:x:0:\nsudo:x:27:paul\npaul:x:1000:\nrita:x:1020:\nequipev:x:1650:paul,rita\n';

const ANSWER_NOTE = 'Ce cas voisin n’est pas celui évalué.';

const exercises = [
  entry({
    id: 'lx3-c2-e4',
    title: 'Traduire des permissions octales et identifier le danger de chmod 777',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.droits-rwx', 'concept.notation-octale', 'concept.chmod-777'],
      format: 'Grille à trois cas : association, saisie courte et menu fermé',
      context: 'Vous vérifiez les droits posés sur des scripts d’administration avant mise en production (Diapos 11 et 14).',
      given: 'Cas 1 : trois modes octaux (750, 640, 700) à associer à quatre chaînes de droits rwx dont un intrus. Cas 2 : un fichier de documentation doit donner rw- au propriétaire, r-- au groupe et r-- aux autres ; quel nombre octal à trois chiffres appliquez-vous ? Cas 3 : pourquoi la Diapo 14 classe-t-elle chmod 777 parmi les commandes à ne jamais utiliser ?',
      expected: 'Cas 1 : associez chaque mode octal à sa représentation rwx. Cas 2 : saisissez le nombre octal à trois chiffres. Cas 3 : sélectionnez la raison exacte qui rend chmod 777 dangereux.',
      example: 'Pour rwxr-xr-x (7 = 4+2+1, 5 = 4+1, 5 = 4+1), le mode octal est 755. ' + ANSWER_NOTE,
      success: 'Les trois modes octaux sont reliés à leur chaîne rwx, le code octal demandé est exact et le risque de chmod 777 est identifié.',
      hints: [
        'Chaque chiffre octal est la somme des poids : lecture r = 4, écriture w = 2, exécution x = 1.',
        'Calculez quels droits correspondent au chiffre 7 lorsqu’il est répété sur chacune des trois classes u, g et o.'
      ]
    },
    starter: grid('lx3-c2-e4', 'Permissions rwx, octal et danger de 777', [
      {
        label: 'Association octal → rwx',
        data: ['Reliez chaque mode octal à sa chaîne de 9 caractères (une chaîne est un intrus).'],
        widget: 'assoc ' + JSON.stringify({
          left: ['750', '640', '700'],
          right: ['rwx------', 'rwxrwxrwx', 'rwxr-x---', 'rw-r-----'],
          allowNone: true
        })
      },
      {
        label: 'Code octal pour rw-r--r--',
        data: ['Quel code octal à trois chiffres correspond à propriétaire rw-, groupe r-- et autres r-- ? Saisissez le nombre seul.'],
        widget: 'number'
      },
      {
        label: 'Pourquoi bannir chmod 777 (Diapo 14) ?',
        data: ['Choisissez la conséquence exacte de chmod 777 sur un fichier ou un dossier.'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Il retire tous les droits au propriétaire et bloque root',
            'Il ouvre la lecture, l’écriture et l’exécution à tous les utilisateurs du système',
            'Il chiffre automatiquement le fichier dans /etc/shadow',
            'Il supprime définitivement le groupe propriétaire du fichier'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Mode octal correspondant à rwxr-xr-x', expected: '755' }],
    tests: [
      { label: 'Association octal vers rwx', stdin: 'cas:1', expected: '1=3 2=4 3=1' },
      { label: 'Code octal rw-r--r--', stdin: 'cas:2', expected: '644' },
      { label: 'Danger de chmod 777', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=4 3=1', '644', '2']),
    takeaway: 'En octal, r=4, w=2, x=1 par classe (u, g, o) : 750 donne rwxr-x--- (accès contrôlé par groupe), tandis que 777 ouvre tout le fichier à n’importe quel compte du système.'
  }),

  entry({
    id: 'lx3-c2-e5',
    title: 'Terminal : corriger propriétaire, groupe et permissions d’un script partagé',
    language: 'shell-sim',
    stateOnly: true,
    machine: M_E5,
    contract: {
      level: 'guidé',
      notions: ['cmd.sudo', 'cmd.chown', 'cmd.chgrp', 'cmd.chmod', 'concept.droits-rwx', 'concept.propriete'],
      format: 'Terminal simulé vérifié sur l’état final (commandes autorisées : sudo, chown, chgrp, chmod, ls)',
      context: 'Le dossier /srv/portail et le script /srv/portail/backup_app.sh ont été déposés avec des droits trop ouverts ou un mauvais propriétaire (Diapos 11 et 14).',
      given: 'Vous êtes connecté en tant que amina (sudo). Le compte lucas et les groupes projweb et ops existent sur la machine.',
      expected: 'Réalisez en administrateur les trois corrections : attribuer /srv/portail/backup_app.sh au propriétaire lucas et au groupe projweb ; passer uniquement le groupe du dossier /srv/portail à ops avec chgrp ; appliquer les droits 750 sur /srv/portail/backup_app.sh.',
      example: 'Sur demo-voisin, pour confier /srv/app/run.sh à rita:equipev en mode 750 et passer le groupe de /srv/app à equipev, on utilise sudo chown, sudo chgrp et sudo chmod. ' + ANSWER_NOTE,
      success: '/srv/portail/backup_app.sh appartient à lucas:projweb en mode 750 et /srv/portail a pour groupe ops.',
      hints: [
        'chown utilisateur:groupe fichier change le propriétaire et le groupe en une seule commande.',
        'chgrp groupe dossier ne modifie que le groupe ; chmod 750 pose rwxr-x---.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Propriétaire lucas et groupe projweb sur /srv/portail/backup_app.sh', '# 2. Groupe ops sur /srv/portail  3. Droits 750 sur /srv/portail/backup_app.sh']),
    examples: [
      {
        machine: M_VOISIN({
          '/etc/passwd': text(PASSWD_V, '644'), '/etc/group': text(GROUP_V, '644'),
          '/srv/app': dir('755', 'root', 'root'),
          '/srv/app/run.sh': text('#!/bin/bash\n', '777', 'root', 'root')
        }, ['sudo', 'chown', 'chgrp', 'chmod', 'ls']),
        stdin: '',
        expected:
          'paul@demo-voisin:~$ sudo chown rita:equipev /srv/app/run.sh\n' +
          'paul@demo-voisin:~$ sudo chgrp equipev /srv/app\n' +
          'paul@demo-voisin:~$ sudo chmod 750 /srv/app/run.sh'
      }
    ],
    tests: [
      {
        label: 'Droits et propriété sur srv-p1',
        stdin: '',
        machine: M_E5,
        expected: '',
        state: {
          expectFs: [
            { path: '/srv/portail', type: 'dir', owner: 'root', group: 'ops' },
            { path: '/srv/portail/backup_app.sh', type: 'file', owner: 'lucas', group: 'projweb', mode: '750' }
          ]
        }
      },
      {
        label: 'Rejeu sur srv-p2 (propriétaire initial sami conservé sur /srv/portail)',
        stdin: '',
        machine: M_E5_B,
        expected: '',
        state: {
          expectFs: [
            { path: '/srv/portail', type: 'dir', owner: 'sami', group: 'ops' },
            { path: '/srv/portail/backup_app.sh', type: 'file', owner: 'lucas', group: 'projweb', mode: '750' }
          ]
        }
      }
    ],
    solution:
      'sudo chown lucas:projweb /srv/portail/backup_app.sh\n' +
      'sudo chgrp ops /srv/portail\n' +
      'sudo chmod 750 /srv/portail/backup_app.sh\n',
    takeaway: 'chown user:group transfère propriétaire et groupe, chgrp change uniquement le groupe, et chmod 750 supprime tout accès aux autres utilisateurs.'
  }),

  entry({
    id: 'lx3-c2-e6',
    title: 'Analyser l’héritage de groupe (bit setgid) sur un dossier partagé',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.setgid', 'cmd.chmod', 'concept.propriete'],
      format: 'Grille à trois cas : un menu fermé et deux saisies courtes',
      context: 'Plusieurs développeurs membres du groupe projweb déposent des fichiers dans /srv/portail. Sans réglage particulier, chaque nouveau fichier prend le groupe primaire de son auteur, ce qui bloque les collègues (Diapo 11).',
      given: 'Cas 1 : quel est l’effet du bit setgid posé sur le répertoire /srv/portail ? Cas 2 : quelle option symbolique passe-t-on à chmod pour activer ce bit sur le groupe ? Cas 3 : lucas (groupe primaire lucas, membre secondaire de projweb) crée un nouveau fichier dans /srv/portail une fois le groupe du dossier passé à projweb et le bit setgid activé ; quel groupe hérite le nouveau fichier ?',
      expected: 'Cas 1 : choisissez l’effet exact du bit setgid sur un répertoire. Cas 2 : saisissez l’argument symbolique de chmod (trois caractères). Cas 3 : saisissez le nom du groupe hérité par le nouveau fichier.',
      example: 'Sur un dossier partagé dont le groupe est equipe avec setgid actif, un nouveau fichier créé par un membre d’equipe prend automatiquement equipe comme groupe. ' + ANSWER_NOTE,
      success: 'Le mécanisme d’héritage du groupe par setgid est reconnu, l’argument symbolique de chmod est exact et le groupe hérité est correctement déterminé.',
      hints: [
        'Relisez le bloc 2 (Diapo 11) sur le comportement d’un répertoire portant le bit spécial setgid.',
        'L’argument symbolique de chmod combine la classe groupe (g), le signe + et la lettre du bit spécial.'
      ]
    },
    starter: grid('lx3-c2-e6', 'Bit setgid sur un répertoire partagé', [
      {
        label: 'Effet du bit setgid sur un répertoire (Diapo 11)',
        data: ['On active le bit setgid sur le dossier /srv/portail (dont le groupe est projweb).', 'Quel comportement s’applique aux nouveaux fichiers créés dans ce dossier ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Ils deviennent automatiquement exécutables par tous les utilisateurs',
            'Ils héritent automatiquement du groupe du répertoire parent au lieu du groupe primaire de l’auteur',
            'Ils appartiennent automatiquement à root même si un utilisateur ordinaire les crée',
            'Ils sont supprimés automatiquement dès que l’auteur se déconnecte'
          ]
        })
      },
      {
        label: 'Argument symbolique passé à chmod',
        data: ['Quel argument symbolique (3 caractères) active le bit setgid avec chmod ?']
      },
      {
        label: 'Groupe hérité par un fichier créé par lucas',
        data: ['Le dossier /srv/portail appartient au groupe projweb avec setgid actif. lucas (groupe primaire lucas) y crée index.html.', 'Quel est le nom du groupe du fichier index.html ?']
      }
    ]),
    examples: [{ stdin: 'Groupe hérité dans un dossier setgid appartenant à equipe', expected: 'equipe' }],
    tests: [
      { label: 'Effet du bit setgid', stdin: 'cas:1', expected: '2' },
      { label: 'Argument symbolique chmod', stdin: 'cas:2', expected: 'g+s', mode: 'exact' },
      { label: 'Groupe hérité', stdin: 'cas:3', expected: 'projweb||groupe projweb||le groupe projweb' }
    ],
    solution: gridSolution(['2', 'g+s', 'projweb']),
    takeaway: 'Activer setgid sur un dossier partagé avec chmod g+s garantit que tous les nouveaux fichiers créés dedans héritent automatiquement du groupe du dossier (Diapo 11).'
  }),

  entry({
    id: 'lx3-c2-e7',
    title: 'Terminal : limiter la durée de vie d’un mot de passe et forcer son renouvellement',
    language: 'shell-sim',
    stateOnly: true,
    machine: M_E7,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.sudo', 'cmd.chage', 'opt.chage-M', 'cmd.passwd', 'opt.passwd-e', 'concept.politique-mot-de-passe'],
      format: 'Terminal simulé vérifié sur l’état final (commandes autorisées : sudo, chage, passwd, cat)',
      context: 'La politique de sécurité impose au compte sami de renouveler son mot de passe tous les 90 jours et d’en choisir un nouveau dès sa prochaine connexion (Diapo 12).',
      given: 'Vous êtes connecté en tant que amina (sudo). Le compte sami existe dans /etc/shadow.',
      expected: 'En administrateur, limitez l’âge maximal du mot de passe de sami à 90 jours avec chage, puis forcez le changement de mot de passe de sami au prochain login avec passwd.',
      example: 'Sur demo-voisin, pour imposer une expiration à 60 jours puis un renouvellement immédiat au compte rita, on exécute sudo chage -M 60 rita puis sudo passwd -e rita. ' + ANSWER_NOTE,
      success: 'Dans /etc/shadow, la ligne de sami indique 0 au 3e champ (changement forcé) et 90 au 5e champ (validité maximale de 90 jours).',
      hints: [
        'L’option -M (majuscule) de chage fixe la durée maximale de validité du mot de passe en jours.',
        'L’option -e (expire) de passwd force le changement au prochain login en mettant le 3e champ de /etc/shadow à 0.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Validité maximale 90 jours pour sami  2. Forcer le changement au prochain login']),
    examples: [
      {
        machine: M_VOISIN({ '/etc/passwd': text(PASSWD_V, '644'), '/etc/shadow': text(SHADOW_V, '640', 'root', 'shadow'), '/etc/group': text(GROUP_V, '644') }, ['sudo', 'chage', 'passwd', 'cat']),
        stdin: '',
        expected:
          'paul@demo-voisin:~$ sudo chage -M 60 rita\n' +
          'paul@demo-voisin:~$ sudo passwd -e rita\n' +
          'passwd: informations d\'expiration du mot de passe modifiées.'
      }
    ],
    tests: [
      {
        label: 'Politique chage -M 90 et passwd -e sur srv-pw1',
        stdin: '',
        machine: M_E7,
        expected: '',
        state: {
          expectFs: [
            { path: '/etc/shadow', type: 'file', content: ROOT_S + AMINA_S + 'sami:$y$sel$hashsami:0:0:90:7:::\n' }
          ]
        }
      },
      {
        label: 'Rejeu sur srv-pw2 (sans toucher à nora)',
        stdin: '',
        machine: M_E7_B,
        expected: '',
        state: {
          expectFs: [
            { path: '/etc/shadow', type: 'file', content: ROOT_S + AMINA_S + 'sami:$y$sel$hashsami:0:0:90:7:::\nnora:$y$sel$hashnora:19830:0:99999:7:::\n' }
          ]
        }
      }
    ],
    solution: 'sudo chage -M 90 sami\nsudo passwd -e sami\n',
    takeaway: 'chage -M N borne la durée de validité d’un mot de passe dans le 5e champ de /etc/shadow, et passwd -e met le 3e champ à 0 pour forcer son renouvellement au prochain login.'
  }),

  entry({
    id: 'lx3-c2-e8',
    title: 'Terminal : verrouiller un compte et programmer une date d’expiration',
    language: 'shell-sim',
    stateOnly: true,
    machine: M_E8,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.sudo', 'cmd.passwd', 'opt.passwd-l', 'cmd.usermod', 'opt.usermod-e', 'concept.politique-mot-de-passe'],
      format: 'Terminal simulé vérifié sur l’état final (commandes autorisées : sudo, passwd, usermod, cat)',
      context: 'Vous gérez deux départs : le poste de chloe a été perdu (verrouillage immédiat, Diapo 12), et la mission d’idriss se termine le 31 octobre 2026 (expiration de compte vue au Ch. 1, Diapo 5).',
      given: 'Vous êtes connecté en tant que amina (sudo). Les comptes chloe et idriss sont actifs dans /etc/shadow.',
      expected: 'En administrateur, verrouillez le mot de passe du compte chloe avec passwd, puis programmez la date d’expiration du compte idriss au 2026-10-31 avec usermod.',
      example: 'Sur demo-voisin, pour verrouiller rita et fixer la fin de compte au 2028-03-19, on lance sudo passwd -l rita et sudo usermod -e 2028-03-19 rita. ' + ANSWER_NOTE,
      success: 'Dans /etc/shadow, l’empreinte de chloe commence par « ! » et le 8e champ d’idriss porte la date d’expiration du 2026-10-31.',
      hints: [
        'passwd -l (lock) place un « ! » devant l’empreinte dans /etc/shadow sans supprimer le compte ni ses fichiers.',
        'usermod -e AAAA-MM-JJ (Diapo 5) inscrit la date d’expiration du compte dans le 8e champ de /etc/shadow.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Verrouiller chloe  2. Expirer idriss au 2026-10-31']),
    examples: [
      {
        machine: M_VOISIN({ '/etc/passwd': text(PASSWD_V, '644'), '/etc/shadow': text(SHADOW_V, '640', 'root', 'shadow'), '/etc/group': text(GROUP_V, '644') }, ['sudo', 'passwd', 'usermod', 'cat']),
        stdin: '',
        expected:
          'paul@demo-voisin:~$ sudo passwd -l rita\n' +
          'passwd: informations d\'expiration du mot de passe modifiées.\n' +
          'paul@demo-voisin:~$ sudo usermod -e 2028-03-19 rita'
      }
    ],
    tests: [
      {
        label: 'Verrouillage chloe et expiration idriss sur srv-sec1',
        stdin: '',
        machine: M_E8,
        expected: '',
        state: {
          expectFs: [
            { path: '/etc/shadow', type: 'file', content: ROOT_S + AMINA_S + 'chloe:!$y$sel$hashchloe:19820:0:90:7:::\nidriss:$y$sel$hashidriss:19825:0:90:7::20757:\n' }
          ]
        }
      },
      {
        label: 'Rejeu sur srv-sec2 (autres empreintes initiales)',
        stdin: '',
        machine: M_E8_B,
        expected: '',
        state: {
          expectFs: [
            { path: '/etc/shadow', type: 'file', content: ROOT_S + AMINA_S + 'chloe:!$y$sel$hashchloe2:19840:0:60:7:::\nidriss:$y$sel$hashidriss2:19840:0:60:7::20757:\n' }
          ]
        }
      }
    ],
    solution: 'sudo passwd -l chloe\nsudo usermod -e 2026-10-31 idriss\n',
    takeaway: 'passwd -l verrouille instantanément un compte dans /etc/shadow (préfixe !) sans détruire ses données, et usermod -e borne sa date de validité (Diapos 5 et 12).'
  }),

  entry({
    id: 'lx3-c2-e9',
    title: 'Décoder et appliquer une règle PAM pam_pwquality.so',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.pam-pwquality', 'concept.politique-mot-de-passe'],
      format: 'Grille à trois cas : association et deux menus fermés',
      context: 'Vous vérifiez la configuration PAM de complexité des mots de passe tirée du support (Diapo 12) : « password requisite pam_pwquality.so minlen=12 dcredit=-1 ucredit=-1 lcredit=-1 ».',
      given: 'Cas 1 : quatre paramètres de cette ligne (minlen=12, dcredit=-1, ucredit=-1, lcredit=-1) à relier à leurs exigences exactes (avec un intrus). Cas 2 : parmi quatre candidats fictifs, choisissez le seul mot de passe qui satisfait cette ligne PAM. Cas 3 : pourquoi le mot de passe « reseau2026web » est-il rejeté par cette règle ?',
      expected: 'Cas 1 : associez chaque paramètre à l’exigence correspondante. Cas 2 : sélectionnez le mot de passe conforme. Cas 3 : choisissez la cause exacte du rejet.',
      example: 'Avec minlen=16, un mot de passe de 10 caractères est refusé car sa longueur est inférieure au minimum exigé. ' + ANSWER_NOTE,
      success: 'Chaque option PAM est correctement reliée à sa règle, le mot de passe conforme est identifié et le motif de rejet est exact.',
      hints: [
        'Dans pam_pwquality.so, un crédit négatif (-1) impose au moins un caractère de la catégorie désignée par la première lettre (d, u ou l).',
        'Vérifiez les quatre critères un par un : longueur minimale et présence de chaque classe de caractères exigée.'
      ]
    },
    starter: grid('lx3-c2-e9', 'Analyse de pam_pwquality.so (Diapo 12)', [
      {
        label: 'Signification des paramètres pam_pwquality.so',
        data: ['Ligne : password requisite pam_pwquality.so minlen=12 dcredit=-1 ucredit=-1 lcredit=-1', 'Associez chaque paramètre à sa règle (un choix est un intrus).'],
        widget: 'assoc ' + JSON.stringify({
          left: ['minlen=12', 'dcredit=-1', 'ucredit=-1', 'lcredit=-1'],
          right: [
            'Au moins 1 lettre minuscule obligatoire',
            'Expiration du mot de passe tous les 12 jours',
            'Au moins 12 caractères au total',
            'Au moins 1 lettre majuscule obligatoire',
            'Au moins 1 chiffre obligatoire'
          ],
          allowNone: true
        })
      },
      {
        label: 'Quel mot de passe satisfait la règle ?',
        data: ['Choisissez le seul mot de passe conforme à minlen=12 dcredit=-1 ucredit=-1 lcredit=-1.'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'LinuxB3!',
            'administration2026',
            'ADMINISTRATION2026',
            'ServeurLinux2026'
          ]
        })
      },
      {
        label: 'Pourquoi « reseau2026web » est-il rejeté ?',
        data: ['Longueur = 13 caractères, contient des minuscules et des chiffres.', 'Quelle exigence manque-t-il ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Il contient moins de 12 caractères (minlen=12)',
            'Il ne contient aucune lettre majuscule (ucredit=-1)',
            'Il ne contient aucun chiffre (dcredit=-1)',
            'Il ne contient aucune lettre minuscule (lcredit=-1)'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Mot de passe de 10 caractères avec minlen=16', expected: 'Refusé car longueur inférieure à 16' }],
    tests: [
      { label: 'Paramètres PAM', stdin: 'cas:1', expected: '1=3 2=5 3=4 4=1' },
      { label: 'Mot de passe conforme', stdin: 'cas:2', expected: '4' },
      { label: 'Cause du rejet', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=5 3=4 4=1', '4', '2']),
    takeaway: 'La directive PAM password requisite pam_pwquality.so minlen=12 dcredit=-1 ucredit=-1 lcredit=-1 impose 12 caractères minimum dont au moins 1 chiffre, 1 majuscule et 1 minuscule (Diapo 12).'
  }),

  entry({
    id: 'lx3-c2-e10',
    title: 'Terminal : durcir un script partagé et la politique des comptes d’exploitation',
    language: 'shell-sim',
    stateOnly: true,
    machine: M_E10,
    contract: {
      level: 'autonome',
      notions: ['cmd.sudo', 'cmd.chown', 'cmd.chmod', 'cmd.chage', 'opt.chage-M', 'cmd.passwd', 'opt.passwd-l', 'opt.passwd-e'],
      format: 'Terminal simulé vérifié sur l’état final (commandes autorisées : sudo, chown, chgrp, chmod, chage, passwd, ls, cat)',
      context: 'Avant la mise en production du serveur d’exploitation, vous corrigez les droits d’un script laissé en 777, imposez la rotation de mot de passe à nora et verrouillez le compte d’idriss parti de l’équipe (Diapos 11, 12 et 14).',
      given: 'Vous êtes connecté en tant que amina (sudo). Le script /srv/portail/sync_data.sh existe et les comptes nora et idriss sont présents dans /etc/shadow.',
      expected: 'Réalisez en administrateur les cinq opérations : attribuer /srv/portail/sync_data.sh à nora:compta2 ; poser les droits 750 sur ce script ; imposer à nora une validité maximale de 60 jours sur son mot de passe ; forcer le renouvellement du mot de passe de nora au prochain login ; verrouiller le compte idriss.',
      example: 'Sur demo-voisin, une remise en conformité combine un changement de propriétaire/groupe, un resserrement des droits octaux, une limite de validité et les actions sur les comptes dans /etc/shadow. ' + ANSWER_NOTE,
      success: '/srv/portail/sync_data.sh appartient à nora:compta2 en mode 750 ; /etc/shadow reflète 0 et 60 pour nora et le verrou « ! » pour idriss.',
      hints: [
        'Corrigez d’abord la propriété du script puis restreignez ses permissions en octal (Diapo 11).',
        'Pour /etc/shadow, combinez l’outil de durée maximale avec les deux options de passwd vues à la Diapo 12.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Propriété nora:compta2 et mode 750 sur /srv/portail/sync_data.sh', '# 2. Politique mot de passe nora (60 jours + renouvellement)  3. Verrouillage idriss']),
    examples: [
      {
        machine: M_VOISIN({
          '/etc/passwd': text(PASSWD_V, '644'), '/etc/shadow': text(SHADOW_V, '640', 'root', 'shadow'), '/etc/group': text(GROUP_V, '644'),
          '/srv/app': dir('750', 'root', 'equipev'),
          '/srv/app/job.sh': text('#!/bin/bash\n', '777', 'root', 'root')
        }, ['sudo', 'chown', 'chmod', 'chage', 'passwd']),
        stdin: '',
        expected:
          'paul@demo-voisin:~$ sudo chown rita:equipev /srv/app/job.sh\n' +
          'paul@demo-voisin:~$ sudo chmod 750 /srv/app/job.sh\n' +
          'paul@demo-voisin:~$ sudo chage -M 30 rita\n' +
          'paul@demo-voisin:~$ sudo passwd -e rita\n' +
          'passwd: informations d\'expiration du mot de passe modifiées.'
      }
    ],
    tests: [
      {
        label: 'Durcissement complet sur srv-ops1',
        stdin: '',
        machine: M_E10,
        expected: '',
        state: {
          expectFs: [
            { path: '/srv/portail/sync_data.sh', type: 'file', owner: 'nora', group: 'compta2', mode: '750' },
            { path: '/etc/shadow', type: 'file', content: ROOT_S + AMINA_S + 'nora:$y$sel$hashnora:0:0:60:7:::\nidriss:!$y$sel$hashidriss:19825:0:99999:7:::\n' }
          ]
        }
      },
      {
        label: 'Rejeu sur srv-ops2 (droits initiaux 666 et autres empreintes)',
        stdin: '',
        machine: M_E10_B,
        expected: '',
        state: {
          expectFs: [
            { path: '/srv/portail/sync_data.sh', type: 'file', owner: 'nora', group: 'compta2', mode: '750' },
            { path: '/etc/shadow', type: 'file', content: ROOT_S + AMINA_S + 'nora:$y$sel$hashnora2:0:0:60:7:::\nidriss:!$y$sel$hashidriss2:19840:0:90:7:::\n' }
          ]
        }
      }
    ],
    solution:
      'sudo chown nora:compta2 /srv/portail/sync_data.sh\n' +
      'sudo chmod 750 /srv/portail/sync_data.sh\n' +
      'sudo chage -M 60 nora\n' +
      'sudo passwd -e nora\n' +
      'sudo passwd -l idriss\n',
    takeaway: 'Un durcissement cohérent combine propriété et droits stricts par groupe (chown, chmod 750) et cycle de vie maîtrisé des mots de passe (chage -M, passwd -e, passwd -l).'
  })
];

module.exports = exercises;
