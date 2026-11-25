'use strict';

/**
 * Exercices du chapitre 3 de « Linux B3 — Gestion des utilisateurs et des groupes » (Vague 2).
 * Support unique : COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx (Diapos 2, 13 et 14).
 *
 * Identifiants : lx3-c3-e4 à lx3-c3-e9 (les anciens identifiants lx3-c3-e1..e3 des ateliers non sourcés sont retirés dans aliases.js).
 * Formats : « analyse » (visudo, /etc/sudoers, Defaults logfile, awk -F:, audit complet) et « shell-sim » (getent passwd, id, passwd -l, usermod -aG).
 *
 * Noms réservés aux exemples résolus du chapitre (jamais réutilisés ici) :
 * fabien, valerie, guillaume, exploit, apache2, 1015, 1022, srv-audit-demo.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 3);

const dir = (mode, owner, group) => ({ type: 'dir', mode, owner, group });
const text = (content, mode, owner, group) => ({ type: 'file', content, mode, owner, group });
const sys = { type: 'dir' };

const SYSTEM = {
  '/': sys, '/bin': sys, '/etc': sys, '/home': sys, '/root': sys, '/tmp': sys, '/usr': sys, '/var': sys
};

const machine = (fs, extra) => ({ user: 'mariam', host: 'srv-au1', fs: { ...SYSTEM, ...fs }, tilde: true, permissions: true, ...extra });

const TERMINAL_STARTER = (lines) => [
  '# Terminal simulé : une commande par ligne ; lancez pour observer la sortie.',
  '# Commandes autorisées : indiquées dans l’énoncé.'
].concat(lines || []).join('\n') + '\n';

const ROOT_P = 'root:x:0:0:root:/root:/bin/bash\n';
const WWW_P = 'www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\n';
const MARIAM_P = 'mariam:x:1000:1000:Mariam Toure:/home/mariam:/bin/bash\n';
const ROOT_S = 'root:*:19500:0:99999:7:::\n';
const WWW_S = 'www-data:*:19500:0:99999:7:::\n';
const MARIAM_S = 'mariam:$y$sel$hashmariam:19810:0:90:7:::\n';

// e7 : audit getent passwd + id sur un serveur contenant un compte de test résiduel
const PASSWD_E7 = ROOT_P + WWW_P + MARIAM_P + 'kevin:x:1004:1004:Kevin Mensah:/home/kevin:/bin/bash\nadmin123:x:1008:1008:Compte Test:/home/admin123:/bin/bash\n';
const GROUP_E7 = 'root:x:0:\nwww-data:x:33:\nsudo:x:27:mariam,admin123\nmariam:x:1000:\nkevin:x:1004:\nadmin123:x:1008:\n';
const M_E7 = machine({
  '/home/mariam': dir('755', 'mariam', 'mariam'),
  '/etc/passwd': text(PASSWD_E7, '644', 'root', 'root'),
  '/etc/group': text(GROUP_E7, '644', 'root', 'root')
}, { host: 'srv-au1', allow: ['getent', 'id'] });

const PASSWD_E7_B = ROOT_P + WWW_P + MARIAM_P + 'elodie:x:1030:1030:Elodie Faye:/home/elodie:/bin/bash\nadmin123:x:1008:1008:Compte Test:/home/admin123:/bin/bash\n';
const GROUP_E7_B = 'root:x:0:\nwww-data:x:33:\nsudo:x:27:mariam\nmariam:x:1000:\nelodie:x:1030:\nadmin123:x:1008:\nopsadm:x:1760:admin123\n';
const M_E7_B = machine({
  '/home/mariam': dir('755', 'mariam', 'mariam'),
  '/etc/passwd': text(PASSWD_E7_B, '644', 'root', 'root'),
  '/etc/group': text(GROUP_E7_B, '644', 'root', 'root')
}, { host: 'srv-au2', allow: ['getent', 'id'] });

// e8 : remédiation post-audit : verrouiller le compte de test admin123 (passwd -l), limiter l’âge mot de passe de bilal à 90 jours (chage -M 90) et ajouter bilal à webteam (usermod -aG)
const PASSWD_E8 = ROOT_P + WWW_P + MARIAM_P + 'bilal:x:1004:1004:Bilal Diarra:/home/bilal:/bin/bash\nadmin123:x:1008:1008:Compte Test:/home/admin123:/bin/bash\n';
const SHADOW_E8 = ROOT_S + WWW_S + MARIAM_S + 'bilal:$y$sel$hashbilal:19820:0:99999:7:::\nadmin123:$y$sel$hashadm:19800:0:99999:7:::\n';
const GROUP_E8 = 'root:x:0:\nwww-data:x:33:\nsudo:x:27:mariam\nmariam:x:1000:\nbilal:x:1004:\nadmin123:x:1008:\nreseau:x:1740:bilal\nwebteam:x:1750:mariam\n';
const M_E8 = machine({
  '/home/mariam': dir('755', 'mariam', 'mariam'),
  '/etc/passwd': text(PASSWD_E8, '644', 'root', 'root'),
  '/etc/shadow': text(SHADOW_E8, '640', 'root', 'shadow'),
  '/etc/group': text(GROUP_E8, '644', 'root', 'root')
}, { host: 'srv-clean1', allow: ['sudo', 'passwd', 'chage', 'usermod', 'getent', 'id', 'cat'] });

const PASSWD_E8_B = ROOT_P + WWW_P + MARIAM_P + 'bilal:x:1004:1004:Bilal Diarra:/home/bilal:/bin/bash\nadmin123:x:1008:1008:Compte Test:/home/admin123:/bin/bash\n';
const SHADOW_E8_B = ROOT_S + WWW_S + MARIAM_S + 'bilal:$y$sel$hashbilal2:19835:0:365:7:::\nadmin123:$y$sel$hashadm2:19835:0:99999:7:::\n';
const GROUP_E8_B = 'root:x:0:\nwww-data:x:33:\nsudo:x:27:mariam\nmariam:x:1000:\nbilal:x:1004:\nadmin123:x:1008:\nreseau:x:1740:bilal\nopsadm:x:1745:bilal\nwebteam:x:1750:mariam\n';
const M_E8_B = machine({
  '/home/mariam': dir('755', 'mariam', 'mariam'),
  '/etc/passwd': text(PASSWD_E8_B, '644', 'root', 'root'),
  '/etc/shadow': text(SHADOW_E8_B, '640', 'root', 'shadow'),
  '/etc/group': text(GROUP_E8_B, '644', 'root', 'root')
}, { host: 'srv-clean2', allow: ['sudo', 'passwd', 'chage', 'usermod', 'getent', 'id', 'cat'] });

// Machine voisine pour les exemples visibles
const VOISIN_SYS = { '/': sys, '/etc': sys, '/home': sys, '/home/paul': dir('755', 'paul', 'paul') };
const M_VOISIN = (fs, allow) => ({ user: 'paul', host: 'demo-voisin', fs: { ...VOISIN_SYS, ...fs }, tilde: true, permissions: true, allow });
const PASSWD_V = 'root:x:0:0:root:/root:/bin/bash\npaul:x:1000:1000:Paul Sene:/home/paul:/bin/bash\ntemp99:x:1025:1025:Compte Essai:/home/temp99:/bin/bash\n';
const SHADOW_V = 'root:*:19500:0:99999:7:::\npaul:$y$sel$p:19800:0:90:7:::\ntemp99:$y$sel$t:19800:0:99999:7:::\n';
const GROUP_V = 'root:x:0:\nsudo:x:27:paul\npaul:x:1000:\ntemp99:x:1025:\nequipev:x:1650:paul\n';

const ANSWER_NOTE = 'Ce cas voisin n’est pas celui évalué.';
const CONSOLE_NOTE = 'La console est comparée en entier : n’ajoutez aucune commande d’affichage en plus de celles demandées.';

const exercises = [
  entry({
    id: 'lx3-c3-e4',
    title: 'Décoder une règle /etc/sudoers et son outil d’édition sécurisée',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.visudo', 'concept.sudo-regle'],
      format: 'Grille à trois cas : association, saisie courte et menu fermé',
      context: 'Vous déléguez à une opératrice la consultation de l’état du serveur web sans lui ouvrir un accès root complet (Diapo 13).',
      given: 'Cas 1 : la règle « mariam ALL=(root) /usr/bin/systemctl status nginx » avec ses quatre éléments à associer à cinq descriptions dont un intrus. Cas 2 : quelle commande dédiée doit-on toujours utiliser pour éditer /etc/sudoers afin de vérifier la syntaxe avant enregistrement ? Cas 3 : avec cette règle, mariam tente d’exécuter « sudo /usr/bin/systemctl restart nginx » ; que se passe-t-il ?',
      expected: 'Cas 1 : associez chaque segment de la règle sudoers à sa signification. Cas 2 : saisissez le nom de la commande d’édition sécurisée. Cas 3 : choisissez le comportement exact de sudo.',
      example: 'Dans « jean ALL=(www-data) /usr/bin/id », le bloc (www-data) désigne le compte cible sous lequel la commande s’exécute. ' + ANSWER_NOTE,
      success: 'Les quatre éléments de la règle sont correctement associés, la commande d’édition sécurisée de /etc/sudoers est identifiée et la portée exacte de la règle est respectée.',
      hints: [
        'Relisez la Diapo 13 : une règle sudoers indique successivement qui reçoit la délégation, sur quels hôtes, sous quelle identité cible et pour quelle commande exacte.',
        'Une règle sudoers n’autorise que la commande précise déclarée (arguments compris), pas les autres sous-commandes.'
      ]
    },
    starter: grid('lx3-c3-e4', 'Anatomie d’une règle sudoers et édition sécurisée', [
      {
        label: 'Décomposition de la règle sudoers',
        data: ['Règle : mariam ALL=(root) /usr/bin/systemctl status nginx', 'Associez chaque bloc à son rôle (un rôle est un intrus).'],
        widget: 'assoc ' + JSON.stringify({
          left: ['mariam', 'ALL', '(root)', '/usr/bin/systemctl status nginx'],
          right: [
            'Privilèges cibles sous lesquels la commande s’exécute',
            'Commande exacte autorisée, à l’exclusion de toute autre',
            'Durée maximale du mot de passe en jours',
            'Utilisateur bénéficiaire de la délégation',
            'Hôtes concernés par la règle (ici n’importe lequel)'
          ],
          allowNone: true
        })
      },
      {
        label: 'Commande obligatoire pour éditer /etc/sudoers',
        data: ['Quelle commande vérifie la syntaxe avant d’enregistrer /etc/sudoers (Diapo 13) ?']
      },
      {
        label: 'Tentative de « sudo /usr/bin/systemctl restart nginx » par mariam',
        data: ['La règle n’autorise que « /usr/bin/systemctl status nginx ». Que fait sudo lors de la tentative de restart ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Il autorise restart car il s’agit du même binaire systemctl',
            'Il refuse la commande car seule la commande exacte « status nginx » est autorisée',
            'Il exécute restart puis verrouille automatiquement le compte mariam',
            'Il ouvre visudo pour demander à mariam de modifier sa propre règle'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Rôle de (www-data) dans « jean ALL=(www-data) /usr/bin/id »', expected: 'Compte cible sous lequel la commande s’exécute' }],
    tests: [
      { label: 'Anatomie de la règle sudoers', stdin: 'cas:1', expected: '1=4 2=5 3=1 4=2' },
      { label: 'Commande visudo', stdin: 'cas:2', expected: 'visudo||sudo visudo||commande visudo||la commande visudo' },
      { label: 'Restriction à la commande exacte', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=4 2=5 3=1 4=2', 'visudo', '2']),
    takeaway: 'On édite toujours /etc/sudoers avec visudo (contrôle syntaxique avant sauvegarde), et une règle suit la forme « qui HÔTE=(cible) commande_exacte ».'
  }),

  entry({
    id: 'lx3-c3-e5',
    title: 'Analyser les règles de groupe (%admin) et les garde-fous de NOPASSWD:',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.sudo-groupe', 'concept.sudo-nopasswd', 'concept.sudo-regle'],
      format: 'Grille à trois cas : deux menus fermés et une saisie courte',
      context: 'Vous relisez deux règles sudoers issues du support : une délégation complète pour le groupe opsadm et « rachid ALL=(ALL) NOPASSWD: /usr/bin/rsync » (Diapo 13).',
      given: 'Cas 1 : dans /etc/sudoers, quel unique caractère doit-on placer juste devant le nom opsadm pour indiquer qu’il s’agit d’un groupe et non d’un utilisateur individuel ? Cas 2 : que signifie le bloc « (ALL:ALL) ALL » dans la règle du groupe opsadm ? Cas 3 : pourquoi le support précise-t-il que le mot-clé « NOPASSWD: » est « à limiter ! » ?',
      expected: 'Cas 1 : saisissez le caractère préfixe d’un groupe dans /etc/sudoers. Cas 2 : sélectionnez la signification exacte de « (ALL:ALL) ALL ». Cas 3 : choisissez la raison pour laquelle NOPASSWD doit rester exceptionnel et ciblé.',
      example: 'Si l’on autorise un compte de sauvegarde à lancer /usr/bin/rsync sans mot de passe, on borne la règle à ce seul chemin absolu, jamais à ALL. ' + ANSWER_NOTE,
      success: 'Le préfixe de groupe est reconnu, la portée de (ALL:ALL) ALL est comprise et le risque de NOPASSWD est justifié.',
      hints: [
        'Observez la deuxième règle de la Diapo 13 : « %admin ALL=(ALL:ALL) ALL ».',
        'Sans mot de passe, toute session ou script compromis sous ce compte exécute la commande privilégiée sans contrôle supplémentaire.'
      ]
    },
    starter: grid('lx3-c3-e5', 'Règles de groupe et mot-clé NOPASSWD:', [
      {
        label: 'Préfixe d’un groupe dans /etc/sudoers',
        data: ['Quel unique caractère placé devant un nom dans /etc/sudoers désigne un groupe ?']
      },
      {
        label: 'Signification de (ALL:ALL) ALL',
        data: ['Dans « %opsadm ALL=(ALL:ALL) ALL », qu’autorise le bloc « (ALL:ALL) ALL » ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Exécuter uniquement des commandes de lecture sur /etc/passwd',
            'Exécuter toutes les commandes en tant que n’importe quel utilisateur et n’importe quel groupe',
            'Exécuter une commande seulement pendant la journée ouvrée',
            'Exécuter rsync sans mot de passe sur le seul hôte local'
          ]
        })
      },
      {
        label: 'Pourquoi limiter l’usage de NOPASSWD: (Diapo 13) ?',
        data: ['Règle : rachid ALL=(ALL) NOPASSWD: /usr/bin/rsync', 'Pourquoi le support recommande-t-il de limiter fortement NOPASSWD: ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Parce que NOPASSWD: empêche l’écriture dans /var/log/auth.log',
            'Parce que NOPASSWD: supprime la vérification de syntaxe effectuée par visudo',
            'Parce qu’une session ou un compte compromis peut lancer la commande privilégiée sans ressaisir de mot de passe',
            'Parce que NOPASSWD: désactive automatiquement les permissions chmod 750'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Règle de sauvegarde : quel chemin borne NOPASSWD ?', expected: 'Le chemin absolu exact de la commande, jamais ALL' }],
    tests: [
      { label: 'Préfixe de groupe sudoers', stdin: 'cas:1', expected: '%||symbole %||caractere %||le caractere %' },
      { label: 'Portée de (ALL:ALL) ALL', stdin: 'cas:2', expected: '2' },
      { label: 'Risque de NOPASSWD:', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['%', '2', '3']),
    takeaway: 'Dans /etc/sudoers, « %groupe » délègue à tout un groupe, « (ALL:ALL) ALL » accorde tous les privilèges et « NOPASSWD: » doit rester strictement limité à une commande précise (Diapo 13).'
  }),

  entry({
    id: 'lx3-c3-e6',
    title: 'Configurer la journalisation sudo et interpréter la commande d’audit awk',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.sudo-logfile', 'concept.audit-comptes', 'cmd.awk', 'opt.awk-F'],
      format: 'Grille à trois cas : deux menus fermés et une saisie courte',
      context: 'Vous appliquez les deux outils d’audit de la Diapo 14 : journaliser toutes les commandes sudo dans un fichier dédié et extraire les comptes humains de /etc/passwd avec awk.',
      given: 'Cas 1 : choisissez la directive exacte à placer dans visudo pour journaliser tous les accès sudo dans /var/log/sudo.log. Cas 2 : observez la commande d’audit « awk -F: \'$3 >= 1000 {print $1}\' /etc/passwd » ; que signifient « -F: », « $3 >= 1000 » et « {print $1} » ? Cas 3 : sur l’extrait /etc/passwd contenant « www-data:x:33:33:... », « mariam:x:1000:1000:... » et « kevin:x:1004:1004:... », combien de lignes affiche cette commande awk ?',
      expected: 'Cas 1 : sélectionnez la directive visudo exacte. Cas 2 : choisissez l’interprétation fidèle de la commande awk. Cas 3 : saisissez le nombre entier de lignes affichées.',
      example: 'Si l’extrait ne contenait que root (UID 0) et paul (UID 1000), la commande awk afficherait 1 ligne (paul). ' + ANSWER_NOTE,
      success: 'La directive de journalisation sudo est reconnue, la logique du filtre awk sur l’UID ≥ 1000 est comprise et le nombre de lignes affichées est exact.',
      hints: [
        'Relisez la Diapo 14 sur la ligne de configuration qui enregistre les commandes sudo dans un fichier dédié, ainsi que sur le séparateur de champ dans awk.',
        'Dans /etc/passwd séparé par « : », $1 est le login et $3 est l’UID.'
      ]
    },
    starter: grid('lx3-c3-e6', 'Journalisation sudo et audit awk', [
      {
        label: 'Directive visudo pour journaliser sudo (Diapo 14)',
        data: ['Quelle ligne placer dans visudo pour enregistrer les accès sudo dans /var/log/sudo.log ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'ALL logfile=/var/log/sudo.log',
            'Defaults logfile="/var/log/sudo.log"',
            'NOPASSWD logfile="/var/log/sudo.log"',
            'journalctl logfile="/var/log/sudo.log"'
          ]
        })
      },
      {
        label: 'Lecture de « awk -F: \'$3 >= 1000 {print $1}\' /etc/passwd »',
        data: ['Que produit exactement cette commande d’audit (Diapo 14) ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Elle découpe /etc/passwd par « : » et affiche le login ($1) des comptes dont l’UID ($3) est au moins 1000',
            'Elle supprime tous les comptes dont le GID est supérieur ou égal à 1000',
            'Elle affiche les empreintes hachées de /etc/shadow pour les 1000 premiers comptes',
            'Elle modifie le shell des comptes système pour bloquer les connexions SSH'
          ]
        })
      },
      {
        label: 'Nombre de lignes affichées sur l’extrait donné',
        data: ['Extrait : www-data (UID 33), mariam (UID 1000), kevin (UID 1004).', 'Combien de lignes affiche awk -F: \'$3 >= 1000 {print $1}\' sur cet extrait ? Saisissez le nombre seul.'],
        widget: 'number'
      }
    ]),
    examples: [{ stdin: 'Nombre de lignes pour root (UID 0) et paul (UID 1000)', expected: '1' }],
    tests: [
      { label: 'Directive Defaults logfile', stdin: 'cas:1', expected: '2' },
      { label: 'Interprétation de la commande awk', stdin: 'cas:2', expected: '1' },
      { label: 'Comptage des comptes UID >= 1000', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['2', '1', '2']),
    takeaway: 'Defaults logfile="/var/log/sudo.log" dans visudo trace chaque élévation sudo, et awk -F: \'$3 >= 1000 {print $1}\' /etc/passwd isole rapidement les logins humains (Diapo 14).'
  }),

  entry({
    id: 'lx3-c3-e7',
    title: 'Terminal : auditer les comptes présents avec getent passwd et id',
    language: 'shell-sim',
    machine: M_E7,
    contract: {
      level: 'guidé',
      notions: ['cmd.getent', 'cmd.id', 'concept.audit-comptes', 'concept.bonnes-pratiques'],
      format: 'Terminal simulé (commandes autorisées : getent, id)',
      context: 'Lors d’un audit de sécurité avant mise en production, vous listez l’ensemble des comptes de la machine puis vérifiez les groupes du compte suspect admin123 (Diapo 14).',
      given: 'Le prompt « mariam@srv-au1:~$ » est affiché. Vous disposez des commandes getent et id.',
      expected: 'Exécutez deux commandes, une par ligne, dans cet ordre : 1) lister tous les comptes de la base passwd avec getent passwd ; 2) inspecter l’UID et les groupes du compte suspect admin123 avec id. ' + CONSOLE_NOTE,
      example: 'Sur demo-voisin, pour lister tous les comptes puis inspecter le compte suspect temp99, on lance getent passwd puis id temp99. ' + ANSWER_NOTE,
      success: 'La liste complète des comptes puis les groupes d’admin123 s’affichent dans l’ordre exact, sans commande superflue.',
      hints: [
        'La première commande interroge la base des comptes sans préciser de login pour tout lister.',
        'Enchaînez sur la seconde ligne avec id suivi du nom du compte suspect.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Lister tous les comptes  2. Inspecter les groupes de admin123']),
    examples: [
      {
        machine: M_VOISIN({ '/etc/passwd': text(PASSWD_V, '644'), '/etc/group': text(GROUP_V, '644') }, ['getent', 'id']),
        stdin: '',
        expected:
          'paul@demo-voisin:~$ getent passwd\n' +
          'root:x:0:0:root:/root:/bin/bash\n' +
          'paul:x:1000:1000:Paul Sene:/home/paul:/bin/bash\n' +
          'temp99:x:1025:1025:Compte Essai:/home/temp99:/bin/bash\n' +
          'paul@demo-voisin:~$ id temp99\n' +
          'uid=1025(temp99) gid=1025(temp99) groupes=1025(temp99)'
      }
    ],
    tests: [
      {
        label: 'Audit complet sur srv-au1',
        stdin: '',
        machine: M_E7,
        expected:
          PASSWD_E7 +
          'uid=1008(admin123) gid=1008(admin123) groupes=1008(admin123),27(sudo)'
      },
      {
        label: 'Rejeu sur srv-au2 (autre liste de comptes et groupes)',
        stdin: '',
        machine: M_E7_B,
        state: { expectCmds: ['getent passwd', 'id admin123'] },
        expected:
          PASSWD_E7_B +
          'uid=1008(admin123) gid=1008(admin123) groupes=1008(admin123),1760(opsadm)'
      }
    ],
    solution: 'getent passwd\nid admin123\n',
    takeaway: 'Un audit régulier via getent passwd et id repère immédiatement les comptes de test résiduels (comme admin123 ou test) et vérifie s’ils possèdent des privilèges excessifs.'
  }),

  entry({
    id: 'lx3-c3-e8',
    title: 'Terminal : remédier à un audit (verrouiller un compte de test et durcir un compte actif)',
    language: 'shell-sim',
    stateOnly: true,
    machine: M_E8,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.sudo', 'cmd.passwd', 'opt.passwd-l', 'cmd.chage', 'opt.chage-M', 'cmd.usermod', 'opt.usermod-aG', 'concept.bonnes-pratiques'],
      format: 'Terminal simulé vérifié sur l’état final (commandes autorisées : sudo, passwd, chage, usermod, getent, id, cat)',
      context: 'L’audit du serveur révèle un compte de test actif (admin123) et un développeur (bilal) dont le mot de passe n’expire jamais et qui doit rejoindre le groupe webteam sans perdre ses autres groupes (Diapos 5, 12 et 14).',
      given: 'Vous êtes connecté en tant que mariam (sudo). Les comptes admin123 et bilal ainsi que le groupe webteam existent sur la machine.',
      expected: 'Réalisez en administrateur les trois actions : verrouiller le compte de test admin123 ; limiter la validité maximale du mot de passe de bilal à 90 jours ; ajouter bilal au groupe secondaire webteam sans retirer ses groupes existants.',
      example: 'Sur demo-voisin, une remédiation similaire verrouille le compte de test avec sudo passwd -l, limite l’âge du mot de passe avec sudo chage -M et ajoute le groupe avec sudo usermod -aG. ' + ANSWER_NOTE,
      success: 'Dans /etc/shadow, admin123 est verrouillé (« ! ») et bilal a un âge maximal de 90 jours ; dans /etc/group, bilal figure dans webteam tout en conservant ses groupes précédents.',
      hints: [
        'Utilisez passwd -l pour verrouiller le compte de test et chage -M pour limiter la validité du mot de passe.',
        'L’ajout à un groupe secondaire sans effacer les précédents passe par usermod -aG.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Verrouiller admin123  2. Limiter mot de passe de bilal à 90 jours  3. Ajouter bilal à webteam']),
    examples: [
      {
        machine: M_VOISIN({
          '/etc/passwd': text(PASSWD_V, '644'), '/etc/shadow': text(SHADOW_V, '640', 'root', 'shadow'), '/etc/group': text(GROUP_V, '644')
        }, ['sudo', 'passwd', 'chage', 'usermod', 'id']),
        stdin: '',
        expected:
          'paul@demo-voisin:~$ sudo passwd -l temp99\n' +
          'passwd: informations d\'expiration du mot de passe modifiées.\n' +
          'paul@demo-voisin:~$ sudo chage -M 60 paul\n' +
          'paul@demo-voisin:~$ sudo usermod -aG equipev paul'
      }
    ],
    tests: [
      {
        label: 'Remédiation sur srv-clean1',
        stdin: '',
        machine: M_E8,
        expected: '',
        state: {
          expectFs: [
            { path: '/etc/shadow', type: 'file', content: ROOT_S + WWW_S + MARIAM_S + 'bilal:$y$sel$hashbilal:19820:0:90:7:::\nadmin123:!$y$sel$hashadm:19800:0:99999:7:::\n' },
            { path: '/etc/group', type: 'file', content: 'root:x:0:\nwww-data:x:33:\nsudo:x:27:mariam\nmariam:x:1000:\nbilal:x:1004:\nadmin123:x:1008:\nreseau:x:1740:bilal\nwebteam:x:1750:mariam,bilal\n' }
          ]
        }
      },
      {
        label: 'Rejeu sur srv-clean2 (préservation de reseau et opsadm)',
        stdin: '',
        machine: M_E8_B,
        expected: '',
        state: {
          expectFs: [
            { path: '/etc/shadow', type: 'file', content: ROOT_S + WWW_S + MARIAM_S + 'bilal:$y$sel$hashbilal2:19835:0:90:7:::\nadmin123:!$y$sel$hashadm2:19835:0:99999:7:::\n' },
            { path: '/etc/group', type: 'file', content: 'root:x:0:\nwww-data:x:33:\nsudo:x:27:mariam\nmariam:x:1000:\nbilal:x:1004:\nadmin123:x:1008:\nreseau:x:1740:bilal\nopsadm:x:1745:bilal\nwebteam:x:1750:mariam,bilal\n' }
          ]
        }
      }
    ],
    solution:
      'sudo passwd -l admin123\n' +
      'sudo chage -M 90 bilal\n' +
      'sudo usermod -aG webteam bilal\n',
    takeaway: 'Après un audit, on neutralise sans attendre les comptes de test, on borne la durée de validité des mots de passe et on gère les droits par groupes.'
  }),

  entry({
    id: 'lx3-c3-e9',
    title: 'Audit de sécurité complet d’un serveur de production (synthèse des 14 diapos)',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.bonnes-pratiques', 'concept.sudo-regle', 'concept.sudo-logfile', 'concept.visudo', 'concept.audit-comptes'],
      format: 'Grille à quatre cas : association et trois menus fermés',
      context: 'Vous réalisez la revue finale d’un serveur web avant ouverture en production. Le rapport brut signale quatre anomalies : un compte « test » actif, un répertoire web en 777, un administrateur qui édite /etc/passwd dans un éditeur de texte, et une règle sudoers « kevin ALL=(ALL) NOPASSWD: ALL » sans journalisation sudo (Diapos 13 et 14).',
      given: 'Cas 1 : reliez chacune des trois erreurs critiques de la Diapo 14 à son risque exact (avec un intrus). Cas 2 : choisissez la règle sudoers corrigée qui n’autorise kevin qu’à vérifier l’état de nginx en tant que root (avec mot de passe). Cas 3 : quelle combinaison de deux mesures de la Diapo 14 renforce durablement la gouvernance des accès ? Cas 4 : un collègue veut modifier /etc/sudoers avec un éditeur classique sans passer par visudo ; quel danger immédiat court le serveur ?',
      expected: 'Cas 1 : associez chaque erreur à son risque. Cas 2, Cas 3 et Cas 4 : sélectionnez l’unique réponse conforme au support.',
      example: 'Si l’anomalie était un service Apache lancé sous root, la correction serait de le faire tourner sous le compte dédié www-data (Diapo 3). ' + ANSWER_NOTE,
      success: 'Les trois erreurs critiques sont reliées à leurs risques, la règle sudoers minimale est choisie, la paire de bonnes pratiques est exacte et le rôle protecteur de visudo est identifié.',
      hints: [
        'Relisez en parallèle les Diapos 13 (règles sudoers et visudo) et 14 (« À faire » et « À ne jamais faire »).',
        'Principe du moindre privilège : on remplace « NOPASSWD: ALL » par la commande exacte et on conserve la demande de mot de passe.'
      ]
    },
    starter: grid('lx3-c3-e9', 'Audit complet de mise en production', [
      {
        label: 'Trois erreurs critiques de la Diapo 14',
        data: ['Associez chaque erreur au risque principal mentionné dans le support (un risque est un intrus).'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Exécuter chmod 777 sur un dossier',
            'Éditer /etc/passwd à la main',
            'Laisser des comptes test ou admin123 en production'
          ],
          right: [
            'Risque de corruption de la base des comptes système',
            'Offre des portes d’entrée faciles et non surveillées aux attaquants',
            'Ouvre lecture, écriture et exécution à tous les comptes du serveur',
            'Force le renouvellement du mot de passe toutes les 90 jours'
          ],
          allowNone: true
        })
      },
      {
        label: 'Correction de la règle sudoers pour kevin',
        data: ['kevin ne doit pouvoir que consulter le statut du service nginx en tant que root, avec mot de passe.', 'Choisissez la règle conforme.'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'kevin ALL=(ALL) NOPASSWD: ALL',
            'kevin ALL=(root) /usr/bin/systemctl status nginx',
            '%kevin ALL=(ALL:ALL) ALL',
            'kevin ALL=(root) NOPASSWD: /usr/bin/systemctl'
          ]
        })
      },
      {
        label: 'Bonnes pratiques recommandées (Diapo 14)',
        data: ['Quelle paire correspond exactement aux bonnes pratiques de la Diapo 14 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Donner root à toute l’équipe et désactiver /var/log/auth.log',
            'Gérer les accès par groupes et journaliser sudo via Defaults logfile="/var/log/sudo.log"',
            'Éditer /etc/shadow manuellement et supprimer /etc/group',
            'Appliquer chmod 777 sur /srv/web et désactiver pam_pwquality.so'
          ]
        })
      },
      {
        label: 'Danger d’éditer /etc/sudoers sans visudo (Diapo 13)',
        data: ['Pourquoi ne faut-il jamais éditer /etc/sudoers directement sans visudo ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Parce que sans vérification de syntaxe avant enregistrement, une erreur peut casser sudo et bloquer l’administration',
            'Parce que /etc/sudoers est réécrit en binaire par useradd toutes les minutes',
            'Parce que visudo est la seule commande qui attribue un UID supérieur à 1000',
            'Parce qu’un éditeur classique supprime automatiquement /var/log/sudo.log'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Correction si Apache tourne sous root', expected: 'Faire tourner Apache sous le compte dédié www-data' }],
    tests: [
      { label: 'Erreurs critiques de la Diapo 14', stdin: 'cas:1', expected: '1=3 2=1 3=2' },
      { label: 'Règle sudoers minimale', stdin: 'cas:2', expected: '2' },
      { label: 'Paire de bonnes pratiques', stdin: 'cas:3', expected: '2' },
      { label: 'Risque hors visudo', stdin: 'cas:4', expected: '1' }
    ],
    solution: gridSolution(['1=3 2=1 3=2', '2', '2', '1']),
    takeaway: 'Sécuriser les utilisateurs en production repose sur des règles sudoers minimales vérifiées par visudo, la journalisation sudo, les groupes, l’audit régulier et l’élimination de chmod 777, des éditions manuelles et des comptes de test.'
  })
];

module.exports = exercises;
