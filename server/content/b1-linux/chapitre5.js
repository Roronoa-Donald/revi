'use strict';

/**
 * Chapitre 5 de « Linux B1 » au gabarit V2 (Vague 2).
 * Matière : l'ancien chapitre 5 (faits conservés : les sept champs de /etc/passwd, le x renvoyant à /etc/shadow, UID 0 pour root, seuil
 * 1000 présenté comme une convention par défaut configurable (UID_MIN), /etc/shadow à accès restreint avec vérificateurs hachés et salés,
 * les quatre champs de /etc/group, useradd, userdel -r, usermod -d -m et -l, passwd, groupadd, groupdel refusé pour un groupe principal),
 * restructurée en blocs (analogie, exemple résolu, piège, mnémonique). Ajouts : groupe principal et groupes secondaires, id et groups,
 * useradd -m et -s, useradd -g et -G, usermod -aG (et -G seul), comptes système et shell nologin, sudo devant les commandes d'administration.
 * Retirés de ce chapitre : who, w et users (listes d'utilisateurs connectés : ni simulées ni exercées ; chapitre sentinelle 7 du registre).
 * Les ateliers historiques lx-c5-e1..e3 (scripts Bash de comptes simulés avec tableaux associatifs, hors programme) et les quatre leçons de
 * l'ancien chapitre 5 qu'ils supposent (/etc/passwd, /etc/shadow et /etc/group, créer et supprimer des comptes, groupes) sont classés au
 * chapitre 6 (chapitres-4-6.js), telles quelles (F99, F100 et F106 de tests/linux-lot2.test.js lisent, eux, les blocs de ce chapitre 5 reconstruit).
 * Contrat des champs : en-tête de scripts/chapter-template.js ; registre : server/content/b1-linux/notions.json.
 * Les exercices sont définis UNE fois, dans ./chapitre5-exercices.js (contrat + catalogue).
 * Honnêteté sur le terminal simulé : il réécrit /etc/passwd et /etc/group en mémoire ; aucun mot de passe n'y existe (passwd y est refusé,
 * sudo ne demande rien), /etc/shadow n'y est pas maintenu, useradd -m crée un dossier personnel vide.
 */

const exercises = require('./chapitre5-exercices');

const chapter = {
  template: 2,
  n: 5,
  title: 'Utilisateurs, groupes et fichiers de comptes',
  short: 'Comptes',
  toc: 'Lire /etc/passwd, /etc/shadow et /etc/group, distinguer groupe principal et groupes secondaires, créer, modifier et supprimer des comptes et des groupes.',
  time: '≈ 2 h 30 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Une machine Linux sert souvent plusieurs personnes, et chacune n’a pas les mêmes droits. Au chapitre 4, l’installateur a créé deux comptes : root et un utilisateur ordinaire. ' +
      'Ce chapitre ouvre le capot : où ces comptes sont-ils décrits, comment les lit-on, comment en crée-t-on d’autres, comment les réunit-on en groupes ?</p>' +
      '<p>Tout se passe dans trois fichiers texte lisibles, que vous savez déjà afficher avec <code>cat</code>, et dans quelques commandes d’administration, que l’on lance avec <code>sudo</code>.</p>',
    prereqs: [
      { ref: 'Ch.4 §4', notion: 'concept.compte-root', text: 'Le compte root a tous les droits et un utilisateur ordinaire travaille au quotidien : ce chapitre montre comment ces deux sortes de comptes sont décrites et comment en ajouter.' },
      { ref: 'Ch.4 §4', notion: 'cmd.sudo', text: '<code>sudo commande</code> exécute une seule commande en administrateur : créer ou modifier un compte en est une.' },
      { ref: 'Ch.3 §5', notion: 'cmd.cat', text: '<code>cat</code> affiche un fichier : c’est ainsi que l’on lit les fichiers de comptes.' },
      { ref: 'Ch.2 §3', notion: 'concept.repertoires-standard', text: 'La configuration du système est dans <code>/etc</code>, les dossiers personnels des utilisateurs sous <code>/home</code>, celui de root est <code>/root</code>.' },
      { ref: 'Ch.1 §7', notion: 'cmd.ls', text: '<code>ls</code> liste un dossier : on contrôle ainsi qu’un dossier personnel a bien été créé.' },
      { ref: 'Ch.1 §7', notion: 'cmd.whoami', text: '<code>whoami</code> affiche le nom du compte qui tape la commande ; ce chapitre en montre une version plus complète.' }
    ]
  },

  objectives: [
    { text: '<strong>décomposer</strong> une ligne de <code>/etc/passwd</code> champ par champ (login, UID, GID, répertoire personnel, shell), sachant que les plages UID sont configurables : 1000 est une convention par défaut ;', covers: ['q1', 'q2', 'q3', 'lx-c5-e4', 'lx-c5-e5'] },
    { text: '<strong>expliquer</strong> le rôle de <code>/etc/shadow</code> et du champ <code>x</code>, et reconnaître <code>passwd</code> comme la commande qui change un mot de passe ;', covers: ['q4', 'q5', 'q6', 'lx-c5-e6'] },
    { text: '<strong>distinguer</strong> le groupe principal des groupes secondaires, les lire dans <code>/etc/group</code> et avec <code>id</code> et <code>groups</code> ;', covers: ['q7', 'q8', 'q9', 'lx-c5-e7', 'lx-c5-e8'] },
    { text: '<strong>créer, modifier et supprimer</strong> un compte avec <code>useradd</code>, <code>usermod</code> et <code>userdel</code>, en administrateur ;', covers: ['q10', 'q11', 'lx-c5-e9', 'lx-c5-e10'] },
    { text: '<strong>créer</strong> un groupe et y <strong>rattacher</strong> des comptes sans perdre leurs autres groupes, avec <code>groupadd</code>, <code>useradd -G</code> et <code>usermod -aG</code>.', covers: ['q12', 'q13', 'q14', 'lx-c5-e11', 'lx-c5-e12', 'lx-c5-e13'] }
  ],

  blocks: [
    {
      title: 'Un compte, une ligne : le fichier /etc/passwd',
      notions: ['concept.compte', 'concept.passwd-fichier', 'concept.uid-gid', 'concept.repertoire-personnel', 'concept.shell-connexion', 'concept.compte-systeme'],
      explanation:
        '<p>Un <strong>compte</strong> (ou compte utilisateur) est l’identité sous laquelle une personne, ou un service, travaille sur la machine. Il a un nom de connexion, le <em>login</em>, un numéro, un dossier de travail et un programme lancé à la connexion. ' +
        'Tous les comptes sont décrits dans un fichier texte, <code>/etc/passwd</code> : une ligne par compte, sept champs séparés par le signe deux-points.</p>' +
        '<pre>login:x:UID:GID:commentaire:répertoire personnel:shell\n\nlina:x:1002:1002:Lina Roy:/home/lina:/bin/bash\n │   │  │    │      │         │          └ shell de connexion : le programme lancé à la connexion\n │   │  │    │      │         └ répertoire personnel (la « maison » du compte)\n │   │  │    │      └ commentaire : nom complet, peut être vide\n │   │  │    └ GID : numéro du groupe principal du compte\n │   │  └ UID : numéro du compte\n │   └ mot de passe : le x renvoie à /etc/shadow (bloc suivant)\n └ login : le nom de connexion</pre>' +
        '<p>Le noyau travaille avec des numéros, pas avec des noms : l’<strong>UID</strong> identifie le compte, le <strong>GID</strong> son groupe principal (bloc 3). Le nom n’est qu’une commodité. L’UID de root est 0. ' +
        'Sur Debian, les comptes ordinaires reçoivent par défaut des UID à partir de 1000 : c’est une convention, un réglage (<code>UID_MIN</code>, dans le fichier <code>/etc/login.defs</code>) que l’administrateur peut modifier, et non une règle du noyau ; on ne peut donc pas déduire la nature d’un compte de son seul UID.</p>' +
        '<p>Au-dessous de cette valeur, on trouve en général des <strong>comptes système</strong>, créés pour des services (par exemple <code>www-data</code> ou <code>backup</code>) : on ne s’y connecte pas. Leur shell est souvent <code>/usr/sbin/nologin</code>, un programme qui refuse la session interactive. ' +
        'Un compte ordinaire a pour shell de connexion <code>/bin/bash</code> ou <code>/bin/sh</code>.</p>' +
        '<p>Le fichier est lisible par tous les utilisateurs, car des commandes ont besoin de la liste des comptes : on y affiche un compte avec <code>cat /etc/passwd</code>. Il ne contient donc aucun secret.</p>',
      analogy:
        'le registre des adhérents d’une bibliothèque. Chaque fiche tient sur une ligne et a toujours les mêmes sept cases : le nom, le numéro de carte, la salle habituelle… C’est le <strong>numéro</strong> de carte (l’UID) que le personnel utilise pour retrouver quelqu’un, pas son nom. ' +
        'Comme le registre est affiché à l’accueil, il ne contient aucun secret : les codes confidentiels sont gardés ailleurs.',
      worked: {
        title: 'lire la ligne d’un compte',
        steps: [
          { label: 'Découper la ligne', before: 'lina:x:1002:1002:Lina Roy:/home/lina:/bin/bash', after: 'sept champs séparés par des deux-points' },
          { label: 'Lire l’identité', before: 'lina:x:1002:1002', after: 'login lina, UID 1002, GID 1002' },
          { label: 'Lire l’environnement', before: '/home/lina:/bin/bash', after: 'répertoire personnel /home/lina, shell de connexion bash' },
          { label: 'Classer le compte', before: 'UID 1002', after: 'au moins 1000 : un compte ordinaire, selon la convention par défaut' }
        ]
      },
      pitfall: {
        symptom: 'Un élève découpe la ligne de <code>/etc/passwd</code> aux espaces au lieu des deux-points : le commentaire « Sam Petit » lui donne un champ de trop.',
        correction: 'Le séparateur est le deux-points, jamais l’espace : un commentaire peut contenir des espaces, et il peut aussi être vide, ce qui donne deux deux-points côte à côte.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        'Sept champs, un deux-points entre chacun : <strong>qui</strong> (login), <strong>secret ?</strong> (x), <strong>numéros</strong> (UID, GID), <strong>fiche</strong> (commentaire), <strong>où</strong> (répertoire personnel), <strong>avec quoi</strong> (shell). ' +
        'UID 0 : root ; 1000 et plus : comptes ordinaires, par défaut.',
      practice: ['lx-c5-e4', 'lx-c5-e5']
    },
    {
      title: 'Les mots de passe : /etc/shadow et la commande passwd',
      notions: ['concept.shadow', 'cmd.passwd'],
      explanation:
        '<p>Le champ <code>x</code> de <code>/etc/passwd</code> signifie : le mot de passe n’est pas ici, il est rangé, sous forme protégée, dans le fichier <code>/etc/shadow</code>. ' +
        'Pourquoi ? Parce que <code>/etc/passwd</code> est lisible par tous, alors que <code>/etc/shadow</code> est à <strong>accès restreint</strong> : seuls root et le groupe shadow peuvent le lire.</p>' +
        '<pre>login:vérificateur:date du dernier changement:...\n\nlina:$y$j9T$sel$empreinte:19800:0:99999:7:::\nwww-data:*:19800:0:99999:7:::</pre>' +
        '<p>Le deuxième champ ne contient pas le mot de passe lui-même mais un <strong>vérificateur</strong> : le résultat d’un <strong>hachage</strong> du mot de passe, calculé avec un <strong>sel</strong>. Pour vérifier un mot de passe saisi, le système refait le calcul et compare : il ne <em>déchiffre</em> jamais rien. ' +
        'Les champs suivants (dates, durées de validité) ne sont pas étudiés ici ; la valeur de l’exemple ci-dessus est schématique.</p>' +
        '<p>Le deuxième champ peut aussi contenir un marqueur à la place du vérificateur : <code>*</code> signifie qu’aucun mot de passe ne permet de se connecter (typique d’un compte système), un champ qui commence par <code>!</code> verrouille le mot de passe. ' +
        'Verrouiller un mot de passe n’interdit pas nécessairement un autre moyen d’authentification : le marqueur parle du mot de passe, pas de tous les accès.</p>' +
        '<p>La commande <code>passwd</code> change un mot de passe : sans argument, c’est celui de l’utilisateur qui la tape (elle demande l’ancien, puis le nouveau deux fois) ; <code>sudo passwd lina</code> change celui de lina, ce que seul l’administrateur peut faire. ' +
        'Dans le terminal simulé de ce cours, il n’existe aucun mot de passe : <code>passwd</code> y est refusé avec un message, on ne s’en sert que sur une vraie machine.</p>',
      analogy:
        'un hôtel. Le tableau d’affichage de l’accueil (<code>/etc/passwd</code>) dit qui séjourne dans quelle chambre : tout le monde peut le lire. Les empreintes des cartes-clés sont dans un coffre derrière le comptoir (<code>/etc/shadow</code>), réservé au personnel. ' +
        'Le coffre ne garde pas les codes eux-mêmes, seulement de quoi vérifier celui qu’on présente.',
      worked: {
        title: 'retrouver où est le mot de passe d’un compte',
        steps: [
          { label: 'Lire le deuxième champ de passwd', before: 'lina:x:1002:1002:Lina Roy:/home/lina:/bin/bash', after: 'x : le mot de passe n’est pas dans /etc/passwd' },
          { label: 'Aller dans shadow', before: 'sudo cat /etc/shadow', after: 'la ligne de lina : son vérificateur haché est le deuxième champ' },
          { label: 'Lire un marqueur', before: 'www-data:*:19800:0:99999:7:::', after: '* : aucun mot de passe ne permet de se connecter, comme pour un compte de service' },
          { label: 'Changer le mot de passe', before: 'passwd', after: 'la commande demande l’ancien mot de passe, puis le nouveau deux fois' }
        ]
      },
      pitfall: {
        symptom: 'Une élève lit le <code>x</code> du deuxième champ de <code>/etc/passwd</code> et en conclut que le compte n’a pas de mot de passe.',
        correction: 'Le <code>x</code> ne dit pas « pas de mot de passe » : il renvoie à <code>/etc/shadow</code>, où se trouve le vérificateur. Un champ vide, un <code>*</code> ou un <code>!</code> se lisent dans shadow, à part.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        '<strong>passwd décrit</strong> (lisible par tous), <strong>shadow protège</strong> (réservé à root) : le x de passwd renvoie à shadow. La commande <strong>passwd</strong> change le mot de passe ; sans nom de compte, c’est le sien.',
      practice: ['lx-c5-e6']
    },
    {
      title: 'Groupes : /etc/group, groupe principal et groupes secondaires',
      notions: ['concept.group-fichier', 'concept.groupe-principal', 'concept.groupe-secondaire', 'cmd.id', 'cmd.groups'],
      explanation:
        '<p>Un <strong>groupe</strong> réunit des comptes qui partagent quelque chose ; le chapitre 6 montre ce que cela change pour les droits sur les fichiers. Les groupes sont décrits dans <code>/etc/group</code> : une ligne par groupe, quatre champs.</p>' +
        '<pre>nom:x:GID:membres\n\nlabo:x:1004:lina,sam\n  │   │   │      └ membres : logins séparés par des virgules (peut être vide)\n  │   │   └ GID : numéro du groupe\n  │   └ champ historique (x)\n  └ nom du groupe</pre>' +
        '<p>Chaque compte a <strong>un seul groupe principal</strong> : c’est le GID écrit dans le quatrième champ de sa ligne de <code>/etc/passwd</code>. Sur Debian, un compte créé reçoit par défaut un groupe principal de même nom que lui. ' +
        'Il peut aussi appartenir à <strong>plusieurs groupes secondaires</strong> : ceux dont la liste de membres, dans <code>/etc/group</code>, contient son login. Le groupe principal n’a donc pas besoin de citer son compte dans sa liste. ' +
        'Un groupe secondaire utile : <code>sudo</code>, dont les membres peuvent utiliser <code>sudo</code> sur Debian.</p>' +
        '<p>Deux commandes montrent les appartenances d’un compte sans lire les fichiers. <code>id lina</code> affiche l’UID, le GID et tous les groupes ; <code>groups lina</code> n’affiche que les noms des groupes, le principal en premier. Sans argument, elles décrivent le compte qui les tape. ' +
        'Selon la langue du système, <code>id</code> écrit « groupes= » ou « groups= ».</p>' +
        '<pre>sam@debian:~$ id lina\nuid=1002(lina) gid=1002(lina) groupes=1002(lina),27(sudo),1004(labo)\nsam@debian:~$ groups lina\nlina : lina sudo labo</pre>',
      analogy:
        'un lycée. La <strong>classe</strong> d’un élève est son groupe principal : il en a une et une seule, inscrite sur sa fiche de scolarité (<code>/etc/passwd</code>). Les <strong>clubs</strong> sont ses groupes secondaires : il peut en suivre plusieurs, et c’est la liste d’inscrits de chaque club (<code>/etc/group</code>) qui le dit. ' +
        'La classe n’a pas besoin de recopier chaque élève dans une liste de club.',
      worked: {
        title: 'lire les groupes d’un compte',
        steps: [
          { label: 'Trouver le groupe principal', before: 'lina:x:1002:1002:Lina Roy:/home/lina:/bin/bash', after: 'quatrième champ : GID 1002' },
          { label: 'Le nommer dans /etc/group', before: 'lina:x:1002:', after: 'GID 1002 : le groupe lina, liste de membres vide, et c’est normal' },
          { label: 'Chercher les groupes secondaires', before: 'sudo:x:27:lina et labo:x:1004:lina,sam', after: 'lina est membre secondaire de sudo et de labo' },
          { label: 'Contrôler avec id', before: 'id lina', after: 'uid=1002(lina) gid=1002(lina) groupes=1002(lina),27(sudo),1004(labo)' }
        ]
      },
      pitfall: {
        symptom: 'Un élève lit <code>/etc/group</code>, ne trouve pas son login dans la ligne du groupe qui porte son nom, et croit qu’il n’en fait pas partie.',
        correction: 'Le groupe principal ne se lit pas dans la liste des membres : c’est le GID du quatrième champ de <code>/etc/passwd</code>. La liste de <code>/etc/group</code> ne montre que les groupes secondaires ; <code>id</code> et <code>groups</code> montrent les deux.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        '<strong>Un seul principal</strong> (passwd, champ GID), <strong>des secondaires à volonté</strong> (group, liste des membres). <strong>id</strong> : tout, avec les numéros ; <strong>groups</strong> : les noms seulement.',
      practice: ['lx-c5-e7', 'lx-c5-e8']
    },
    {
      title: 'Créer, modifier et supprimer un compte : useradd, usermod, userdel',
      notions: ['cmd.useradd', 'opt.useradd-m', 'opt.useradd-s', 'cmd.usermod', 'opt.usermod-d', 'opt.usermod-m', 'opt.usermod-l', 'cmd.userdel', 'opt.userdel-r'],
      explanation:
        '<p>Ces commandes écrivent dans <code>/etc/passwd</code> et dans <code>/etc/group</code> : elles sont réservées à l’administrateur. Depuis un compte ordinaire, on les fait précéder de <code>sudo</code> (chapitre 4) ; sans cela, la commande répond que la permission n’est pas accordée.</p>' +
        '<p><code>useradd login</code> crée un compte : il ajoute une ligne à <code>/etc/passwd</code> avec le prochain UID (un de plus que le plus élevé des UID ordinaires déjà utilisés, à partir de 1000), crée un groupe principal du même nom (usage de Debian) et choisit <code>/bin/sh</code> comme shell. ' +
        'Il ne crée <strong>pas</strong> le répertoire personnel et ne définit aucun mot de passe : tant que <code>passwd</code> n’a pas été lancé, on ne peut pas se connecter avec un mot de passe. Deux options :</p>' +
        '<table>\n    <tr><th>Option</th><th>Effet</th></tr>\n    <tr><td><code>useradd -m login</code></td><td>crée aussi le répertoire personnel <code>/home/login</code> (avec des fichiers modèles, comme <code>.bashrc</code>)</td></tr>\n    <tr><td><code>useradd -s /bin/bash login</code></td><td>choisit le shell de connexion</td></tr>\n  </table>' +
        '<p><code>usermod</code> modifie un compte existant. <code>usermod -l nouveau ancien</code> renomme le login (le compte ne doit pas être connecté ; le dossier personnel et le groupe principal gardent leur ancien nom). ' +
        '<code>usermod -d /nouveau/dossier login</code> change seulement le répertoire personnel inscrit dans <code>/etc/passwd</code> ; avec <code>-m</code> en plus, le contenu de l’ancien dossier est déplacé vers le nouveau.</p>' +
        '<p><code>userdel login</code> supprime le compte (et son groupe principal de même nom, devenu inutile) mais <strong>garde</strong> le répertoire personnel et ses fichiers ; <code>userdel -r login</code> supprime aussi ce répertoire. Un compte qui est en cours d’utilisation ne peut pas être supprimé.</p>' +
        '<p>Après chaque commande, on contrôle : <code>cat /etc/passwd</code> montre la ligne, <code>ls /home</code> le dossier. Le terminal simulé du cours réécrit ces fichiers en mémoire ; <code>sudo</code> n’y demande aucun mot de passe et le dossier créé par <code>-m</code> est vide.</p>',
      analogy:
        'le secrétariat d’une école. <code>useradd</code> inscrit un nouvel élève sur le registre ; <code>-m</code> lui attribue en plus un casier (le répertoire personnel). <code>usermod -l</code> corrige son nom sur le registre sans repeindre le casier, ' +
        '<code>usermod -d … -m</code> lui change de casier en y transportant ses affaires. <code>userdel</code> raye l’élève du registre ; avec <code>-r</code>, on vide et on libère aussi son casier.',
      worked: {
        title: 'ouvrir un compte, le renommer, le déplacer, le supprimer',
        steps: [
          { label: 'Créer le compte', before: 'sudo useradd -m -s /bin/bash sam', after: 'ligne sam:x:1003:1003::/home/sam:/bin/bash ajoutée ; le dossier /home/sam est créé' },
          { label: 'Vérifier', before: 'cat /etc/passwd puis ls /home', after: 'la ligne de sam est la dernière ; ls /home affiche le dossier sam' },
          { label: 'Renommer le login', before: 'sudo usermod -l samuel sam', after: 'le login devient samuel ; le répertoire reste /home/sam' },
          { label: 'Déplacer le dossier', before: 'sudo usermod -d /home/samuel -m samuel', after: '/home/sam est déplacé vers /home/samuel, contenu compris' },
          { label: 'Supprimer', before: 'sudo userdel -r samuel', after: 'la ligne de samuel et le dossier /home/samuel disparaissent' }
        ]
      },
      pitfall: {
        symptom: 'Après <code>sudo useradd ana</code>, une élève essaie de se placer dans <code>/home/ana</code> : le dossier n’existe pas.',
        correction: '<code>useradd</code> seul n’ajoute que la ligne de <code>/etc/passwd</code> : sur Debian, le répertoire personnel n’est créé qu’avec <code>-m</code>. Relisez <code>ls /home</code> après chaque création.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        '<strong>-m</strong> comme <strong>m</strong>aison : <code>useradd -m</code> la crée, <code>usermod -d … -m</code> la déplace. <strong>-s</strong> : le <strong>s</strong>hell. <strong>-l</strong> : le <strong>l</strong>ogin. <strong>-r</strong> : <strong>r</strong>etirer aussi la maison. Toujours <strong>sudo</strong> devant.',
      practice: ['lx-c5-e9', 'lx-c5-e10']
    },
    {
      title: 'Créer des groupes et y rattacher des comptes : groupadd, groupdel, -g, -G et -aG',
      notions: ['cmd.groupadd', 'cmd.groupdel', 'opt.useradd-g', 'opt.useradd-G', 'opt.usermod-aG', 'opt.usermod-G'],
      explanation:
        '<p><code>groupadd nom</code> crée un groupe : une ligne est ajoutée à <code>/etc/group</code>, avec le prochain GID et une liste de membres vide. <code>groupdel nom</code> le supprime, sauf s’il est le groupe principal d’un compte : la commande refuse.</p>' +
        '<p>Pour rattacher un compte à un groupe, on a deux moments. <strong>À la création</strong> du compte : <code>useradd -g groupe login</code> fixe son groupe principal (le groupe doit exister), <code>useradd -G groupe1,groupe2 login</code> fixe ses groupes secondaires (une liste séparée par des virgules, sans espace). ' +
        '<strong>Après coup</strong> : <code>usermod -aG groupe login</code> <strong>ajoute</strong> le compte aux groupes secondaires, en gardant les autres ; l’option <code>-a</code> (<em>append</em>, « ajouter ») ne s’emploie qu’avec <code>-G</code>. ' +
        'Sans <code>-a</code>, <code>usermod -G groupe login</code> <strong>remplace</strong> toute la liste des groupes secondaires du compte par celle qu’on donne.</p>' +
        '<p>Un changement d’appartenance n’est pris en compte que par les sessions ouvertes après la modification : l’utilisateur doit se déconnecter puis se reconnecter. On vérifie avec <code>cat /etc/group</code> et <code>id login</code>.</p>',
      analogy:
        'les clubs d’un lycée. <code>groupadd</code> crée le club ; <code>usermod -aG</code> inscrit un élève au club en plus de ceux qu’il suit déjà ; <code>usermod -G</code> sans <code>-a</code> efface ses inscriptions précédentes et ne laisse que le nouveau club. ' +
        'La classe d’un élève (son groupe principal) ne se choisit qu’avec <code>-g</code>, minuscule.',
      worked: {
        title: 'monter un groupe de projet',
        steps: [
          { label: 'Créer le groupe', before: 'sudo groupadd atelier', after: 'la ligne atelier:x:1005: est ajoutée à /etc/group' },
          { label: 'Rattacher un compte existant', before: 'sudo usermod -aG atelier lina', after: 'atelier:x:1005:lina ; lina garde sudo et labo' },
          { label: 'Rattacher un compte neuf', before: 'sudo useradd -m -G atelier noa', after: 'noa est créée avec atelier en groupe secondaire : atelier:x:1005:lina,noa' },
          { label: 'Contrôler', before: 'id lina', after: 'uid=1002(lina) gid=1002(lina) groupes=1002(lina),27(sudo),1004(labo),1005(atelier)' },
          { label: 'Supprimer en fin de projet', before: 'sudo groupdel atelier', after: 'la ligne atelier disparaît ; la commande aurait refusé si atelier avait été le groupe principal d’un compte' }
        ]
      },
      pitfall: {
        symptom: 'Une élève tape <code>sudo usermod -G atelier nina</code> pour « ajouter » nina à un groupe : nina perd tous ses autres groupes secondaires, dont <code>sudo</code>.',
        correction: 'Sans <code>-a</code>, <code>-G</code> remplace la liste. Écrivez <code>usermod -aG atelier nina</code>, puis vérifiez avec <code>id nina</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves ; le comportement de -G sans -a est décrit dans la page de manuel de usermod'
      },
      mnemonic:
        '<strong>-aG</strong> = <strong>a</strong>jouter aux <strong>G</strong>roupes (secondaires) ; <strong>-G</strong> seul remplace. <strong>-g</strong> minuscule : le groupe principal, <strong>-G</strong> majuscule : les secondaires. <code>groupdel</code> refuse un groupe principal.',
      practice: ['lx-c5-e11']
    }
  ],

  memo: {
    items: [
      { term: '/etc/passwd', line: 'une ligne par compte, sept champs : login, x, UID, GID, commentaire, répertoire personnel, shell ; lisible par tous ; UID 0 = root', example: 'lina:x:1002:1002:Lina Roy:/home/lina:/bin/bash' },
      { term: 'UID', line: 'comptes ordinaires à partir de 1000 par défaut (UID_MIN, configurable) ; en dessous : comptes système, souvent shell nologin', example: 'www-data' },
      { term: '/etc/shadow', line: 'accès restreint ; deuxième champ = vérificateur haché avec un sel ; * ou ! = aucun mot de passe utilisable ; commande passwd', example: 'sudo passwd lina' },
      { term: '/etc/group', line: 'une ligne par groupe, quatre champs : nom, x, GID, membres ; la liste ne montre que les groupes secondaires', example: 'labo:x:1004:lina,sam' },
      { term: 'Groupes', line: 'un groupe principal (GID de passwd), des groupes secondaires (membres de group) ; id et groups les montrent', example: 'id lina' },
      { term: 'Comptes', line: 'sudo useradd -m -s /bin/bash login · usermod -l (login) · usermod -d … -m (dossier) · userdel -r (compte et dossier)', example: 'sudo userdel -r sam' },
      { term: 'Groupes (commandes)', line: 'groupadd crée · groupdel supprime (pas un groupe principal) · useradd -g principal, -G secondaires · usermod -aG ajoute, -G seul remplace', example: 'sudo usermod -aG atelier lina' }
    ],
    pitfalls: [
      'Les champs de /etc/passwd sont séparés par des deux-points, pas par des espaces.',
      'Le x de passwd ne veut pas dire « pas de mot de passe » : il renvoie à shadow.',
      'Le groupe principal se lit dans passwd (GID), pas dans la liste des membres de group.',
      'useradd sans -m ne crée pas le répertoire personnel ; userdel sans -r le laisse.',
      'usermod -G sans -a remplace tous les groupes secondaires : utilisez -aG.'
    ]
  },

  questions: [
    {
      stem: 'Combien de champs une ligne de /etc/passwd compte-t-elle ?',
      opts: [
        'Quatre',
        'Cinq',
        'Sept',
        'Neuf'
      ],
      answer: 2,
      exp: 'Une ligne de /etc/passwd compte sept champs : login, mot de passe (x), UID, GID, commentaire, répertoire personnel, shell.',
      refutations: {
        '0': 'Faux : quatre est le nombre de champs d’une ligne de /etc/group (nom, x, GID, membres).',
        '1': 'Faux : cinq champs ne suffiraient pas à loger le login, le x, l’UID, le GID, le commentaire, le répertoire personnel et le shell, soit déjà sept.',
        '3': 'Faux : neuf est le nombre de champs d’une ligne de /etc/shadow, pas de /etc/passwd.'
      },
      notions: ['concept.passwd-fichier']
    },
    {
      stem: 'Dans la ligne « ines:x:1006:1006:Ines Faure:/home/ines:/bin/bash », quel est le répertoire personnel du compte ?',
      opts: [
        '/bin/bash',
        '/home/ines',
        '1006',
        'Ines Faure'
      ],
      answer: 1,
      exp: 'Le répertoire personnel est l’avant-dernier champ : /home/ines.',
      refutations: {
        '0': 'Faux : /bin/bash est le dernier champ, le shell de connexion, c’est-à-dire le programme lancé à la connexion.',
        '2': 'Faux : 1006 est un numéro, l’UID puis le GID du compte, pas un chemin.',
        '3': 'Faux : « Ines Faure » est le champ commentaire (le nom complet), pas un chemin de dossier.'
      },
      notions: ['concept.repertoire-personnel']
    },
    {
      stem: 'Sur Debian, que signifie la valeur 1000 comme début des UID des comptes ordinaires ?',
      opts: [
        'Une limite imposée par le noyau, que rien ne permet de changer',
        'Le numéro réservé au compte root, toujours créé en premier',
        'Le nombre maximal de comptes que la machine accepte',
        'Une valeur par défaut (UID_MIN), que l’administrateur peut modifier'
      ],
      answer: 3,
      exp: 'Le début de la plage des UID ordinaires est un réglage par défaut, UID_MIN dans /etc/login.defs : c’est une convention que l’administrateur peut changer.',
      refutations: {
        '0': 'Faux : ce n’est pas une règle du noyau mais un réglage de la configuration (UID_MIN), modifiable.',
        '1': 'Faux : root a l’UID 0 ; 1000 est le numéro de départ des comptes ordinaires.',
        '2': 'Faux : 1000 est un numéro de départ, pas un nombre maximal de comptes.'
      },
      notions: ['concept.uid-gid', 'concept.compte']
    },
    {
      stem: 'Dans /etc/passwd, que signifie le « x » du deuxième champ ?',
      opts: [
        'Le vérificateur du mot de passe se trouve dans /etc/shadow',
        'Le compte est désactivé et ne peut plus servir',
        'Le compte n’a pas de mot de passe défini',
        'Le mot de passe est la lettre x, valeur par défaut'
      ],
      answer: 0,
      exp: 'Le x renvoie à /etc/shadow, où le système range le vérificateur du mot de passe, à accès restreint.',
      refutations: {
        '1': 'Faux : un compte désactivé ne se signale pas par un x ; le x est présent sur presque toutes les lignes.',
        '2': 'Faux : le x ne dit rien de l’existence d’un mot de passe ; il dit où chercher, dans /etc/shadow.',
        '3': 'Faux : aucun mot de passe n’est stocké sous la forme de la lettre x ; c’est un simple renvoi.'
      },
      notions: ['concept.shadow', 'concept.passwd-fichier']
    },
    {
      stem: 'Pourquoi les vérificateurs de mots de passe ne sont-ils pas rangés dans /etc/passwd ?',
      opts: [
        'Un mot de passe est trop long pour tenir sur une ligne de ce fichier',
        'Le noyau refuse d’écrire un mot de passe dans un fichier texte',
        'Ce fichier est lisible par tous, alors que /etc/shadow est à accès restreint',
        'Ce fichier est réservé à root : personne d’autre ne peut le lire'
      ],
      answer: 2,
      exp: 'Les commandes ont besoin de lire /etc/passwd, qui est donc lisible par tous ; les vérificateurs sont rangés dans /etc/shadow, que seuls root et le groupe shadow lisent.',
      refutations: {
        '0': 'Faux : la longueur n’est pas en cause ; une ligne de fichier texte n’a pas de limite qui l’empêcherait.',
        '1': 'Faux : le noyau ne s’y oppose pas ; /etc/shadow est lui aussi un fichier texte.',
        '3': 'Faux : /etc/passwd est lisible par tous les utilisateurs, c’est justement pour cela qu’il ne contient pas de vérificateurs.'
      },
      notions: ['concept.shadow']
    },
    {
      stem: 'Quelle commande permet de changer un mot de passe ?',
      opts: [
        'usermod -d',
        'passwd',
        'id',
        'groupadd'
      ],
      answer: 1,
      exp: 'passwd change un mot de passe : sans argument, celui de l’utilisateur qui la tape ; avec un login et sudo, celui d’un autre compte.',
      refutations: {
        '0': 'Faux : usermod -d change le répertoire personnel d’un compte, pas son mot de passe.',
        '2': 'Faux : id affiche l’UID, le GID et les groupes d’un compte ; il ne modifie rien.',
        '3': 'Faux : groupadd crée un groupe ; il ne concerne aucun mot de passe.'
      },
      notions: ['cmd.passwd']
    },
    {
      stem: 'Où est indiqué le groupe principal d’un compte ?',
      opts: [
        'Dans le champ GID de sa ligne de /etc/passwd',
        'Dans la liste des membres de /etc/group, sur la ligne de chaque groupe',
        'Dans le deuxième champ de sa ligne de /etc/shadow',
        'Dans le nom de son répertoire personnel'
      ],
      answer: 0,
      exp: 'Le groupe principal est le GID du quatrième champ de la ligne du compte dans /etc/passwd ; on retrouve son nom dans /etc/group.',
      refutations: {
        '1': 'Faux : la liste des membres de /etc/group ne montre que les groupes secondaires.',
        '2': 'Faux : le deuxième champ de /etc/shadow est le vérificateur du mot de passe, pas un groupe.',
        '3': 'Faux : le nom du dossier personnel n’a aucun lien avec les groupes du compte.'
      },
      notions: ['concept.groupe-principal']
    },
    {
      stem: 'Quelle ligne respecte le format de /etc/group ?',
      opts: [
        'labo:1004:x:lina,sam',
        '1004:labo:x:lina sam',
        'labo:lina,sam:x:1004',
        'labo:x:1004:lina,sam'
      ],
      answer: 3,
      exp: 'Une ligne de /etc/group s’écrit nom:x:GID:membres, les membres étant séparés par des virgules.',
      refutations: {
        '0': 'Faux : le x vient en deuxième position, avant le GID.',
        '1': 'Faux : la ligne commence par le nom du groupe, pas par son GID, et les membres sont séparés par des virgules, pas par des espaces.',
        '2': 'Faux : la liste des membres est le dernier champ, après le GID.'
      },
      notions: ['concept.group-fichier']
    },
    {
      stem: 'Quelle commande affiche l’UID, le GID et tous les groupes d’un compte ?',
      opts: [
        'whoami',
        'groups',
        'id',
        'cat /etc/shadow'
      ],
      answer: 2,
      exp: 'id affiche l’UID, le GID et la liste de tous les groupes, avec leurs numéros.',
      refutations: {
        '0': 'Faux : whoami affiche seulement le nom du compte qui tape la commande.',
        '1': 'Faux : groups affiche les noms des groupes, sans l’UID ni les numéros.',
        '3': 'Faux : /etc/shadow contient les vérificateurs de mots de passe, pas les groupes, et un utilisateur ordinaire ne peut pas le lire.'
      },
      notions: ['cmd.id', 'cmd.groups']
    },
    {
      stem: 'Sur Debian, que produit « sudo useradd omar », sans aucune option ?',
      opts: [
        'Une ligne ajoutée à /etc/passwd, mais le répertoire /home/omar n’est pas créé',
        'Le répertoire /home/omar est créé, avec un mot de passe vide',
        'Le compte est créé avec /bin/bash pour shell, obligatoirement',
        'La commande est refusée : il faut toujours préciser -m'
      ],
      answer: 0,
      exp: 'useradd ajoute la ligne du compte ; le répertoire personnel n’est créé qu’avec -m, et le shell par défaut est /bin/sh.',
      refutations: {
        '1': 'Faux : sans -m, aucun répertoire personnel n’est créé, et aucun mot de passe n’est défini.',
        '2': 'Faux : sans -s, Debian choisit /bin/sh ; /bin/bash ne s’obtient qu’avec -s /bin/bash.',
        '3': 'Faux : -m est facultatif : la commande réussit sans lui, mais ne crée alors pas le dossier.'
      },
      notions: ['cmd.useradd', 'opt.useradd-m']
    },
    {
      stem: 'Que fait « sudo userdel -r omar » de plus que « sudo userdel omar » ?',
      opts: [
        'Il demande un mot de passe avant de supprimer',
        'Il retire aussi le compte des groupes dont il est membre',
        'Il refuse de supprimer un compte connecté, ce que userdel seul accepte',
        'Il supprime aussi le répertoire personnel du compte'
      ],
      answer: 3,
      exp: 'userdel supprime le compte et garde son répertoire personnel ; l’option -r supprime aussi ce répertoire.',
      refutations: {
        '0': 'Faux : -r ne change rien à l’authentification ; c’est sudo qui, sur une vraie machine, demande un mot de passe.',
        '1': 'Faux : userdel seul retire déjà le compte des groupes ; -r ne concerne que le répertoire personnel.',
        '2': 'Faux : un compte connecté ne peut être supprimé ni avec ni sans -r.'
      },
      notions: ['opt.userdel-r', 'cmd.userdel']
    },
    {
      stem: 'Le compte jade a pour groupes secondaires sudo et labo. Que devient la liste de ses groupes secondaires après « sudo usermod -G projet jade » ?',
      opts: [
        'projet s’ajoute à sudo et labo',
        'Elle devient projet seul : sudo et labo sont retirés',
        'La commande échoue : -G exige toujours -a',
        'Seul le groupe principal de jade change'
      ],
      answer: 1,
      exp: 'Sans -a, -G remplace toute la liste des groupes secondaires : il ne reste que projet. Pour ajouter sans retirer, on écrit usermod -aG.',
      refutations: {
        '0': 'Faux : c’est ce que ferait usermod -aG ; sans -a, la liste est remplacée.',
        '2': 'Faux : c’est -a qui exige -G, pas l’inverse ; -G s’emploie seul.',
        '3': 'Faux : -G (majuscule) agit sur les groupes secondaires ; le groupe principal se change avec -g.'
      },
      notions: ['opt.usermod-aG', 'opt.usermod-G', 'concept.groupe-secondaire']
    },
    {
      stem: 'Quelle commande crée un groupe vide nommé « club » ?',
      opts: [
        'sudo useradd club',
        'sudo usermod -aG club',
        'sudo groupadd club',
        'sudo mkdir club'
      ],
      answer: 2,
      exp: 'groupadd crée un groupe : une ligne est ajoutée à /etc/group, avec une liste de membres vide.',
      refutations: {
        '0': 'Faux : useradd crée un compte, pas un groupe (même s’il crée au passage un groupe principal de même nom).',
        '1': 'Faux : usermod -aG rattache un compte à un groupe qui existe déjà ; il ne crée aucun groupe.',
        '3': 'Faux : mkdir crée un dossier, pas un groupe.'
      },
      notions: ['cmd.groupadd']
    },
    {
      stem: 'Le groupe « karim » est le groupe principal du compte karim. Que se passe-t-il avec « sudo groupdel karim » ?',
      opts: [
        'Le groupe est supprimé, et le compte karim aussi',
        'Le groupe est supprimé, et karim garde un groupe principal qui n’existe plus',
        'La commande ne réussit qu’avec l’option -r',
        'La commande est refusée tant que ce groupe est le groupe principal d’un compte'
      ],
      answer: 3,
      exp: 'groupdel refuse de supprimer un groupe qui est le groupe principal d’un compte : il faut d’abord changer le groupe principal du compte, ou supprimer le compte.',
      refutations: {
        '0': 'Faux : groupdel ne supprime jamais de compte, et ici il refuse de supprimer le groupe.',
        '1': 'Faux : c’est précisément ce que groupdel évite en refusant la suppression.',
        '2': 'Faux : groupdel ne prend pas -r ; l’option -r appartient à userdel.'
      },
      notions: ['cmd.groupdel', 'concept.groupe-principal']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Relisez les blocs 1 à 3, puis recopiez une ligne de /etc/passwd et une ligne de /etc/group en nommant chaque champ.' },
    { cls: 'mid', text: '50–69 % — Refaites la différence entre groupe principal et groupes secondaires, puis le cycle useradd, usermod, userdel.' },
    { cls: 'good', text: '70–94 % — Solide : expliquez la différence entre usermod -aG et usermod -G, et ce que useradd ne fait pas sans -m.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise : passez au chapitre 6, « Droits d’accès et scripts shell (TP) ».' }
  ],

  flashcards: [
    { q: 'Quels sont les sept champs d’une ligne de /etc/passwd ?', a: 'login : x : UID : GID : commentaire : répertoire personnel : shell, séparés par des deux-points ; le fichier est lisible par tous.' },
    { q: 'Que veut dire le x de /etc/passwd ?', a: 'Que le mot de passe n’est pas dans ce fichier : son vérificateur est dans /etc/shadow, à accès restreint.' },
    { q: 'Où sont rangés les vérificateurs de mots de passe ?', a: 'Dans /etc/shadow, à accès restreint : ce sont des vérificateurs hachés avec un sel, pas des mots de passe à déchiffrer.' },
    { q: 'Groupe principal ou groupe secondaire ?', a: 'Le principal est le GID du quatrième champ de /etc/passwd (un seul) ; les secondaires sont les groupes de /etc/group dont la liste de membres cite le compte ; id les montre tous.' },
    { q: 'Comment créer un compte avec son dossier et son shell ?', a: 'sudo useradd -m -s /bin/bash login ; sans -m, le répertoire personnel n’est pas créé. userdel -r supprime le compte et son dossier.' },
    { q: 'usermod -aG ou usermod -G ?', a: 'usermod -aG ajoute le compte à des groupes secondaires en gardant les autres ; -G seul remplace toute la liste. -g (minuscule) fixe le groupe principal.' }
  ],

  /** Contrat des exercices (A.5), extrait de la source unique ./chapitre5-exercices.js. */
  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
