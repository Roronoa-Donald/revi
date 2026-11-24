'use strict';

/**
 * Chapitre 4 de « Linux B1 » au gabarit V2 (Vague 2).
 * Matière : l'ancien chapitre 4 (faits conservés : image ISO et netinst, étapes de l'installateur, comptes root et ordinaire, schéma
 * de partitionnement / + swap + /home, ext4, swap initialisé puis activé et non monté, /home séparé qui ne remplace pas une sauvegarde,
 * df -h / lsblk / swapon --show / /etc/fstab, dépôts et sources.list, apt update puis apt full-upgrade), restructurée en blocs (analogie, exemple
 * résolu, piège, mnémonique). Ajouts : partitionnement guidé ou manuel, BIOS et UEFI (partition système EFI), su et sudo, mot de passe root
 * vide, composantes et suites d'une ligne de sources.list.
 * L'ancien chapitre 4 ne portait aucune leçon que les ateliers lx-c4-e1..e3 (scripts chmod, hors programme) supposent : rien n'a été déplacé
 * au chapitre 6 ; ces ateliers y sont classés avec leurs leçons de droits (chapitres-4-6.js).
 * Le test F98 de tests/linux-lot2.test.js lit le bloc « Partitionner pour Debian » (swap initialisé puis activé, non monté, swapon --show).
 * Contrat des champs : en-tête de scripts/chapter-template.js ; registre : server/content/b1-linux/notions.json.
 * Les exercices sont définis UNE fois, dans ./chapitre4-exercices.js (contrat + catalogue).
 */

const exercises = require('./chapitre4-exercices');

const chapter = {
  template: 2,
  n: 4,
  title: 'Installer Debian 12',
  short: 'Debian 12',
  toc: 'Choisir une image et un support, dérouler l’installateur et ses comptes, partitionner le disque, vérifier le résultat, configurer les dépôts et mettre à jour.',
  time: '≈ 2 h de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> La théorie est posée : un arbre, des partitions, des montages, des commandes pour agir sur les fichiers. Place à la pratique du TP : installer une vraie distribution, ' +
      'Debian 12, sur une machine virtuelle. C’est au cours de cette installation que le chapitre 2 devient concret : les partitions que l’on définit deviennent les points de montage de l’arborescence.</p>' +
      '<p>Ce chapitre s’appuie sur ce que les chapitres précédents vous ont appris : ce qu’est une distribution, comment un disque se découpe en partitions que l’on monte, ' +
      'et comment lire ou copier un fichier de configuration depuis le terminal.</p>',
    prereqs: [
      { ref: 'Ch.1 §6', notion: 'concept.distribution', text: 'Debian est une distribution : un noyau Linux et des logiciels assemblés ; c’est elle que l’on installe.' },
      { ref: 'Ch.2 §6', notion: 'concept.partition', text: 'Une partition est un espace défini sur un disque ; l’installateur vous demande de choisir comment découper le disque.' },
      { ref: 'Ch.2 §6', notion: 'concept.montage', text: 'Un système de fichiers se monte sur un répertoire de l’arborescence : chaque partition qui reçoit des fichiers aura son point de montage (le swap n’en a pas).' },
      { ref: 'Ch.2 §7', notion: 'cmd.df', text: '<code>df -h</code> montre l’occupation des systèmes de fichiers montés : on s’en sert, avec d’autres commandes, pour vérifier l’installation.' },
      { ref: 'Ch.3 §5', notion: 'cmd.cat', text: '<code>cat</code> affiche un fichier : on relira ainsi les fichiers que l’installation a écrits (nom de la machine, dépôts, montages).' },
      { ref: 'Ch.3 §4', notion: 'cmd.cp', text: '<code>cp</code> copie un fichier : on garde une copie d’un fichier de configuration avant de le modifier.' }
    ]
  },

  objectives: [
    { text: '<strong>choisir</strong> un support d’installation (image ISO, image netinst, machine virtuelle) en justifiant le choix ;', covers: ['q1', 'q2', 'q3', 'lx-c4-e4'] },
    { text: '<strong>dérouler</strong> l’installateur dans l’ordre, <strong>distinguer</strong> le compte root de l’utilisateur ordinaire et <strong>agir</strong> en administrateur avec <code>su</code> et <code>sudo</code> ;', covers: ['q4', 'q5', 'q6', 'lx-c4-e5', 'lx-c4-e6', 'lx-c4-e11'] },
    { text: '<strong>justifier</strong> un schéma de partitionnement (racine, swap, <code>/home</code>, partition système EFI en UEFI) et ses points de montage ;', covers: ['q7', 'q8', 'q9', 'lx-c4-e7'] },
    { text: '<strong>vérifier</strong> le résultat avec <code>lsblk</code>, <code>swapon --show</code> et <code>/etc/fstab</code> ;', covers: ['q10', 'q11', 'lx-c4-e8', 'lx-c4-e13'] },
    { text: '<strong>configurer</strong> les dépôts dans <code>/etc/apt/sources.list</code> et <strong>mettre à jour</strong> le système avec <code>apt</code>.', covers: ['q12', 'q13', 'q14', 'lx-c4-e9', 'lx-c4-e10', 'lx-c4-e12'] }
  ],

  blocks: [
    {
      title: 'Préparer le support : image ISO, netinst et machine virtuelle',
      notions: ['concept.iso', 'concept.netinst', 'concept.machine-virtuelle'],
      explanation:
        '<p>Debian 12, de nom de code <strong>Bookworm</strong>, se télécharge sous forme d’<strong>image ISO</strong> : un fichier unique qui reproduit le contenu d’un support d’installation, un DVD par exemple. ' +
        'Il existe plusieurs images. Les images complètes embarquent beaucoup de paquets. L’image <strong>netinst</strong> (« net » pour réseau, « inst » pour installation) est la plus légère : ' +
        'elle contient l’installateur et un système de base, puis <strong>télécharge les autres paquets sur le réseau</strong>, depuis des serveurs Debian (les dépôts, expliqués au bloc 5). ' +
        'Avec netinst, le réseau compte donc dès l’installation.</p>' +
        '<p>Pour démarrer sur cette image, trois possibilités :</p>' +
        '<table>\n' +
        '    <tr><th>Support</th><th>Quand le choisir</th></tr>\n' +
        '    <tr><td>clé USB amorçable</td><td>installation sur un ordinateur réel : on copie l’image sur la clé avec un outil prévu pour cela, puis la machine démarre dessus</td></tr>\n' +
        '    <tr><td>machine virtuelle</td><td>TP en salle : l’image est montée comme lecteur virtuel de la machine</td></tr>\n' +
        '    <tr><td>DVD</td><td>matériel qui sait lire un DVD</td></tr>\n' +
        '  </table>' +
        '<p>Une <strong>machine virtuelle</strong> est un ordinateur simulé par un logiciel, avec son propre <strong>disque virtuel</strong>. L’installateur écrit sur ce disque virtuel, pas sur les partitions de la machine qui l’héberge : ' +
        'on peut donc recommencer l’installation sans toucher à l’ordinateur de la salle.</p>',
      analogy:
        'un meuble en kit commandé en ligne. L’image complète est le gros carton qui contient presque toutes les pièces ; <strong>netinst</strong> est le petit carton avec la notice et les outils : les pièces manquantes sont livrées pendant le montage. ' +
        'La machine virtuelle est l’atelier d’essai : on monte, on démonte, on recommence, sans abîmer le salon.',
      worked: {
        title: 'préparer une installation pour un TP en salle',
        steps: [
          { label: 'Choisir l’image', before: 'ordinateur de salle partagé, réseau disponible', after: 'image netinst de Debian 12 : légère à télécharger, le reste viendra du réseau' },
          { label: 'Créer la machine', before: 'logiciel de virtualisation de la salle', after: 'une machine virtuelle avec un disque virtuel vide' },
          { label: 'Brancher l’image', before: 'fichier ISO téléchargé', after: 'l’image est montée comme lecteur de la machine virtuelle' },
          { label: 'Démarrer', before: 'machine virtuelle allumée', after: 'l’installateur Debian s’affiche, le disque de la salle n’est pas touché' }
        ]
      },
      pitfall: {
        symptom: 'Une machine virtuelle sans accès au réseau est installée avec netinst : l’élève attend des logiciels qui ne viennent jamais, car l’installateur ne peut pas télécharger les paquets absents de l’image.',
        correction: 'Avec netinst, vérifiez que la machine virtuelle a accès au réseau avant de lancer l’installation, ou choisissez une image complète qui embarque davantage de paquets.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves ; le principe de l’image netinst est décrit sur le site de Debian'
      },
      mnemonic:
        '<strong>netinst</strong> = <strong>net</strong> + <strong>inst</strong>allation : l’image apporte l’installateur, le réseau apporte le reste. ' +
        'Une machine <strong>virtuelle</strong>, c’est un essai sans danger : on peut tout recommencer.',
      practice: ['lx-c4-e4']
    },
    {
      title: 'L’installateur pas à pas : nom de machine, comptes, logiciels et GRUB',
      notions: ['concept.hostname', 'concept.compte-root', 'cmd.su', 'cmd.sudo', 'concept.selection-logiciels', 'concept.grub'],
      explanation:
        '<p>L’installateur pose ses questions dans un ordre habituel, que l’on retrouve d’une installation à l’autre (l’ordre exact peut varier un peu selon le mode d’installation) :</p>' +
        '<pre>1. langue, pays, clavier\n2. réseau, puis nom de la machine\n3. mot de passe du compte root, puis création d’un utilisateur ordinaire\n4. fuseau horaire\n5. partitionnement du disque (bloc 3)\n6. installation du système de base, puis choix d’un miroir (bloc 5)\n7. sélection de logiciels\n8. installation du chargeur d’amorçage GRUB\n9. redémarrage sur le système installé</pre>' +
        '<p>Le <strong>nom de machine</strong> (hostname) identifie l’ordinateur sur le réseau ; il est enregistré dans le fichier <code>/etc/hostname</code>. ' +
        'La <strong>sélection de logiciels</strong> (outil <code>tasksel</code>) propose des ensembles de paquets à cocher : un environnement de bureau, un serveur SSH, les utilitaires usuels du système… ' +
        '<strong>GRUB</strong> est le <strong>chargeur d’amorçage</strong> : le petit programme que la machine lance au démarrage pour charger le noyau Linux.</p>' +
        '<p>L’installateur prépare deux sortes de comptes. Le <strong>compte root</strong> (le super-utilisateur) a tous les droits ; son dossier personnel est <code>/root</code>. ' +
        'Un <strong>utilisateur ordinaire</strong> sert au travail quotidien ; son dossier personnel est sous <code>/home</code>. ' +
        'Si l’on laisse <strong>vide</strong> le mot de passe root, l’installateur désactive la connexion en root et donne à l’utilisateur initial le droit d’utiliser <code>sudo</code>.</p>' +
        '<p>Depuis un compte ordinaire, deux commandes permettent d’agir en administrateur. <code>su</code> change d’identité (par défaut pour devenir root) et demande le mot de passe <strong>de root</strong>. ' +
        '<code>sudo commande</code> exécute <strong>une seule commande</strong> avec les droits d’administrateur et demande le mot de passe <strong>de l’utilisateur</strong> qui la tape. ' +
        'Travailler en root en permanence est une faute d’administration : chaque faute de frappe devient une faute système.</p>',
      analogy:
        'un immeuble. Le compte root est le <strong>passe-partout du gardien</strong> : il ouvre tout, y compris ce qu’il ne faut pas toucher. L’utilisateur ordinaire a la clé de son appartement. ' +
        '<code>su</code>, c’est emprunter le passe-partout pour un moment, en donnant le code du gardien ; <code>sudo</code>, c’est demander au gardien d’ouvrir <strong>une seule porte</strong>, en prouvant que c’est bien vous.',
      worked: {
        title: 'passer en administrateur selon la configuration',
        steps: [
          { label: 'Situation de départ', before: 'sam est connecté dans son terminal', after: 'il est utilisateur ordinaire : son prompt se termine par $' },
          { label: 'Cas 1 : root a un mot de passe', before: 'su', after: 'on saisit le mot de passe de root ; le prompt se termine par # : on est root' },
          { label: 'Cas 2 : mot de passe root laissé vide', before: 'sudo ls /root', after: 'on saisit le mot de passe de sam ; la commande s’exécute en administrateur, le prompt reste en $' }
        ]
      },
      pitfall: {
        symptom: 'Après <code>su</code>, l’élève tape le mot de passe de son utilisateur ordinaire ; après <code>sudo</code>, celui de root : l’authentification est refusée dans les deux cas.',
        correction: '<code>su</code> demande le mot de passe <strong>de root</strong> ; <code>sudo</code> demande celui de <strong>l’utilisateur qui le lance</strong>. En cas de doute, relisez la commande que vous venez de taper.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        '<strong>su</strong> : je deviens root (avec son mot de passe). <strong>sudo</strong> : je fais UNE commande en administrateur (avec mon mot de passe). ' +
        'Au quotidien : toujours un utilisateur ordinaire. Un mot de passe root <strong>vide</strong> : c’est sudo qui sert.',
      practice: ['lx-c4-e6']
    },
    {
      title: 'Partitionner pour Debian : assistant, schéma et swap',
      notions: ['concept.partitionnement-guide', 'concept.swap', 'concept.uefi-bios'],
      explanation:
        '<p>Le partitionnement est l’étape où le chapitre 2 s’applique : on décide comment découper le disque et sur quel répertoire chaque partition sera montée. ' +
        'L’installateur propose un partitionnement <strong>guidé</strong> (utiliser le disque entier, avec des variantes qui utilisent LVM, hors programme) ou un partitionnement <strong>manuel</strong>. ' +
        'En mode guidé, il propose notamment de tout mettre dans une seule partition, ou de séparer <code>/home</code>. Un schéma pédagogique courant pour un TP :</p>' +
        '<pre>partition   usage         système de fichiers\n/dev/sda1   /  (racine)   ext4\n/dev/sda2   swap          espace d’échange\n/dev/sda3   /home         ext4</pre>' +
        '<p>Les tailles dépendent du disque et des besoins : ce cours n’en impose aucune. Les partitions de <code>/</code> et de <code>/home</code> reçoivent un système de fichiers ext4, celui que l’installateur propose par défaut, monté sur leur point de montage. ' +
        'Une partition <strong>swap</strong> est initialisée comme espace d’échange puis activée ; elle n’est pas montée comme un système de fichiers ext4. On vérifie son activation avec <code>swapon --show</code> (bloc 4). ' +
        'Sa taille dépend des besoins : voyez la documentation de la version installée. Le noyau utilise cet <strong>espace d’échange</strong> pour y déplacer des données de la mémoire quand c’est nécessaire.</p>' +
        '<p>Séparer <code>/home</code> peut faciliter une réinstallation sans reformater cette partition, mais ne remplace pas une sauvegarde.</p>' +
        '<p>Le disque se prépare aussi selon le mode de démarrage de la machine : <strong>BIOS</strong> (ancien) ou <strong>UEFI</strong> (récent). ' +
        'En BIOS, on a le plus souvent une table de partitions MBR ; en UEFI, une table GPT et une petite <strong>partition système EFI</strong>, formatée en FAT et montée sur <code>/boot/efi</code>, où GRUB est installé. ' +
        'Une machine virtuelle démarre en BIOS ou en UEFI selon sa configuration.</p>',
      analogy:
        'le plan d’un immeuble à louer. Le disque est le terrain, les partitions sont les étages, et chaque étage reçoit une adresse (son point de montage). ' +
        'Le <strong>swap</strong> est le garde-meuble : on y range ce qui encombre la pièce principale (la mémoire), mais on n’y habite pas : il n’est pas monté.',
      worked: {
        title: 'dessiner le partitionnement d’un disque pour un poste de TP',
        steps: [
          { label: 'Lister les besoins', before: 'poste de TP, documents des élèves à conserver après une réinstallation', after: 'une racine, un espace d’échange et un /home séparé' },
          { label: 'Découper le disque', before: 'disque /dev/sda', after: 'sda1 pour /, sda2 pour le swap, sda3 pour /home' },
          { label: 'Choisir les systèmes de fichiers', before: 'sda1 et sda3', after: 'ext4 pour les deux, montés sur / et /home ; sda2 initialisée comme swap, sans point de montage' },
          { label: 'Vérifier après l’installation', before: 'swapon --show et lsblk', after: 'le swap est actif, / et /home sont montés' }
        ]
      },
      pitfall: {
        symptom: 'Une élève sépare <code>/home</code> et conclut que ses documents sont désormais à l’abri : « c’est sauvegardé ».',
        correction: 'Une partition séparée ne protège ni d’une erreur de manipulation, ni d’une panne du disque, ni d’un reformatage de cette partition : une sauvegarde reste nécessaire.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        '<strong>/</strong>, <strong>swap</strong>, <strong>/home</strong> : le système, le garde-meuble, les affaires personnelles. Le swap n’est pas monté, il est <strong>activé</strong>. ' +
        'En UEFI, on ajoute la partition système EFI, montée sur <code>/boot/efi</code>.',
      practice: ['lx-c4-e7']
    },
    {
      title: 'Vérifier l’installation : lsblk, swapon --show et /etc/fstab',
      notions: ['cmd.lsblk', 'cmd.swapon', 'concept.fstab'],
      explanation:
        '<p>Une fois le système installé, trois outils permettent de contrôler ce que l’installateur a décidé. <code>lsblk</code> (« list block devices ») affiche l’<strong>arbre des disques</strong> et de leurs partitions, ' +
        'avec le point de montage de chacune ; un espace d’échange actif y apparaît sous la forme <code>[SWAP]</code>. <code>swapon --show</code> liste les <strong>espaces d’échange actifs</strong>. ' +
        '<code>df -h</code> (chapitre 2) ne montre que les systèmes de fichiers montés : le swap n’y figure pas.</p>' +
        '<pre>awa@debian:~$ lsblk\nNAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS\nsda      8:0    0   30G  0 disk\n├─sda1   8:1    0   20G  0 part /\n├─sda2   8:2    0    2G  0 part [SWAP]\n└─sda3   8:3    0    8G  0 part /home\nawa@debian:~$ swapon --show\nNAME      TYPE      SIZE USED PRIO\n/dev/sda2 partition   2G   0B   -2</pre>' +
        '<p>Les montages décidés à l’installation sont écrits dans le fichier <code>/etc/fstab</code> : une ligne par système de fichiers, avec le périphérique, le <strong>point de montage</strong>, le <strong>type</strong>, les options, puis deux nombres. ' +
        'L’espace d’échange y a <code>none</code> pour point de montage et <code>swap</code> pour type. L’installateur écrit en général des UUID au lieu des noms <code>/dev/sdX</code> ; l’extrait ci-dessous est simplifié.</p>' +
        '<pre>awa@debian:~$ cat /etc/fstab\n# &lt;file system&gt; &lt;mount point&gt; &lt;type&gt; &lt;options&gt; &lt;dump&gt; &lt;pass&gt;\n/dev/sda1 / ext4 errors=remount-ro 0 1\n/dev/sda2 none swap sw 0 0\n/dev/sda3 /home ext4 defaults 0 2</pre>',
      analogy:
        'le tableau d’affichage à l’entrée de l’immeuble. <code>lsblk</code> est le plan des étages, <code>swapon --show</code> la liste des garde-meubles ouverts, <code>/etc/fstab</code> le règlement qui dit quel étage s’ouvre à quelle adresse au démarrage.',
      worked: {
        title: 'relire une installation terminée',
        steps: [
          { label: 'Voir l’arbre des disques', before: 'lsblk', after: 'sda avec trois partitions : / et /home montés, [SWAP] sur sda2' },
          { label: 'Vérifier l’espace d’échange', before: 'swapon --show', after: '/dev/sda2, de type partition, 2G : le swap est actif' },
          { label: 'Relire les montages décidés', before: 'cat /etc/fstab', after: 'trois lignes : /, le swap (none, swap) et /home' }
        ]
      },
      pitfall: {
        symptom: '<code>df -h</code> ne liste pas la partition d’échange : l’élève en conclut qu’elle n’existe pas ou n’a pas été créée.',
        correction: '<code>df</code> ne montre que les systèmes de fichiers montés, et le swap n’en est pas un. Contrôlez-le avec <code>swapon --show</code> ou avec <code>lsblk</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        '<strong>lsblk</strong> : le plan des disques. <strong>swapon --show</strong> : les garde-meubles ouverts. <strong>/etc/fstab</strong> : le règlement du démarrage. <strong>df -h</strong> : seulement ce qui est monté.',
      practice: ['lx-c4-e8']
    },
    {
      title: 'Dépôts, sources.list et mise à jour avec apt',
      notions: ['concept.depot', 'concept.sources-list', 'cmd.apt', 'opt.apt-update', 'opt.apt-upgrade', 'opt.apt-install'],
      explanation:
        '<p>Debian installe et met à jour ses logiciels à partir de <strong>dépôts</strong> : des serveurs qui distribuent des paquets. Le <strong>miroir</strong> choisi pendant l’installation en est un. ' +
        'La liste des dépôts utilisés est dans <code>/etc/apt/sources.list</code>. Une ligne s’écrit <code>deb adresse suite composantes</code>, une ligne par dépôt (l’extrait ci-dessous est simplifié : une vraie installation en contient plusieurs, par exemple pour <code>bookworm-updates</code> et <code>bookworm-security</code>) :</p>' +
        '<pre>deb http://deb.debian.org/debian bookworm main\n│   │                            │        └── composante : main\n│   │                            └── suite : bookworm (la version)\n│   └── adresse du dépôt\n└── deb : paquets binaires (deb-src désigne les sources)</pre>' +
        '<p>La <strong>suite</strong> nomme la version : on trouve aussi <code>bookworm-updates</code> et, sur le serveur de sécurité, <code>bookworm-security</code>. ' +
        'Les <strong>composantes</strong> sont <code>main</code> (les logiciels libres de Debian), <code>contrib</code>, <code>non-free</code> et, depuis Debian 12, <code>non-free-firmware</code> (microprogrammes non libres de certains matériels).</p>' +
        '<p><code>apt</code> gère les paquets. Ces commandes modifient le système : elles s’exécutent en root, ou avec <code>sudo</code> depuis un compte ordinaire. ' +
        '<code>apt update</code> <strong>rafraîchit la liste</strong> des paquets disponibles (il relit les dépôts de sources.list) ; <code>apt full-upgrade</code> <strong>installe les nouvelles versions</strong> des paquets déjà installés (en gérant aussi les changements de dépendances) ; ' +
        '<code>apt install paquet</code> installe un paquet et ses dépendances (<code>sudo apt install vim</code> installe l’éditeur de texte vim, dont l’usage n’est pas au programme de ce chapitre). ' +
        'Après une installation, le rituel du support (Chap. 3, p. 15) est : <code>apt update</code>, puis <code>apt full-upgrade</code>. Avant de modifier sources.list, on en garde une copie avec <code>cp</code>.</p>',
      analogy:
        'un catalogue de libraire. <code>sources.list</code> : les adresses des librairies où l’on commande. <code>apt update</code> : recevoir le catalogue à jour de chacune. ' +
        '<code>apt full-upgrade</code> : remplacer les livres que l’on possède par leur dernière édition. <code>apt install</code> : commander un nouveau livre, avec les tomes dont il dépend.',
      worked: {
        title: 'mettre à jour un poste fraîchement installé',
        steps: [
          { label: 'Lire les dépôts', before: 'cat /etc/apt/sources.list', after: 'une ligne par dépôt (extrait simplifié) : deb http://deb.debian.org/debian bookworm main' },
          { label: 'Rafraîchir la liste', before: 'sudo apt update', after: 'la liste des paquets disponibles est à jour' },
          { label: 'Mettre à jour', before: 'sudo apt full-upgrade', after: 'les paquets installés passent à leur version récente' },
          { label: 'Installer un outil', before: 'sudo apt install vim', after: 'vim et ses dépendances sont installés' }
        ]
      },
      pitfall: {
        symptom: 'Après avoir changé de dépôt, l’élève lance <code>apt full-upgrade</code> directement : apt ne propose aucune mise à jour alors qu’il en existe.',
        correction: '<code>apt full-upgrade</code> travaille avec la liste locale des paquets, qui n’est rafraîchie que par <code>apt update</code>. Lancez toujours <code>apt update</code> d’abord.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        '<strong>update</strong> = actualiser le catalogue ; <strong>full-upgrade</strong> = mettre à niveau tout ce que l’on possède ; <strong>install</strong> = ajouter. Toujours le catalogue d’abord : update, puis full-upgrade.',
      practice: ['lx-c4-e5', 'lx-c4-e9', 'lx-c4-e10']
    }
  ],

  memo: {
    items: [
      { term: 'Support', line: 'image ISO = fichier d’installation ; netinst = image légère, le reste vient du réseau ; machine virtuelle = installation sur un disque virtuel', example: 'Debian 12 = Bookworm' },
      { term: 'Installateur', line: 'langue, réseau et nom de machine, comptes, partitionnement, système de base, logiciels, GRUB, redémarrage', example: 'nom de machine : /etc/hostname' },
      { term: 'Comptes', line: 'root a tous les droits (/root) ; l’utilisateur ordinaire travaille au quotidien (/home) ; su demande le mot de passe de root, sudo celui de l’utilisateur', example: 'sudo ls /root' },
      { term: 'Partitionnement', line: 'guidé ou manuel ; /, /home en ext4 ; swap initialisé puis activé, non monté ; UEFI : partition système EFI sur /boot/efi', example: '/dev/sda1 /, /dev/sda2 swap' },
      { term: 'Vérifier', line: 'lsblk : arbre des disques ([SWAP]) · swapon --show : swap actif · /etc/fstab : montages au démarrage · df -h : montés seulement', example: 'swapon --show' },
      { term: 'Dépôts', line: 'deb adresse suite composantes, dans /etc/apt/sources.list ; composantes main, contrib, non-free, non-free-firmware', example: 'deb http://deb.debian.org/debian bookworm main' },
      { term: 'apt', line: 'update rafraîchit la liste · full-upgrade met à jour ce qui est installé · install ajoute un paquet ; root ou sudo', example: 'sudo apt update' }
    ],
    pitfalls: [
      'netinst sans réseau : les paquets absents de l’image restent introuvables.',
      'su demande le mot de passe de root, sudo celui de l’utilisateur.',
      'Un /home séparé ne remplace pas une sauvegarde.',
      'df -h ne montre pas le swap : utilisez swapon --show ou lsblk.',
      'apt full-upgrade sans apt update : la liste des paquets est périmée.'
    ]
  },

  questions: [
    {
      stem: 'Quel est le rôle d’une image ISO d’installation de Debian ?',
      opts: [
        'Elle remplace le BIOS ou l’UEFI et démarre la machine à leur place',
        'Elle garantit des mises à jour de tous les paquets pour toujours',
        'Elle reproduit à l’identique un support d’installation dans un fichier',
        'Elle partitionne le disque sans poser aucune question à l’élève'
      ],
      answer: 2,
      exp: 'Une image ISO est un fichier qui reproduit le contenu d’un support d’installation : on le monte dans une machine virtuelle ou on le copie sur une clé USB pour démarrer l’installateur.',
      refutations: {
        '0': 'Faux : le BIOS ou l’UEFI est le logiciel de démarrage de la machine ; l’image ISO est lue par lui, elle ne le remplace pas.',
        '1': 'Faux : une image est figée à sa date de publication ; les mises à jour viennent ensuite des dépôts, avec apt.',
        '3': 'Faux : l’installateur lancé depuis l’image demande comment partitionner le disque ; il ne décide pas à votre place sans question.'
      },
      notions: ['concept.iso']
    },
    {
      stem: 'Une machine virtuelle a accès au réseau. Que fait l’image netinst une fois le système de base installé ?',
      opts: [
        'Elle redémarre aussitôt, sans proposer de logiciels à installer',
        'Elle télécharge les paquets choisis depuis un miroir Debian officiel',
        'Elle demande d’insérer un second disque d’installation pour continuer',
        'Elle efface l’image ISO du disque virtuel avant de continuer'
      ],
      answer: 1,
      exp: 'netinst est une image légère : elle installe un système de base, puis télécharge sur le réseau les paquets que l’on a choisis.',
      refutations: {
        '0': 'Faux : l’installateur propose une sélection de logiciels avant le redémarrage.',
        '2': 'Faux : l’image netinst ne demande pas de second disque : le reste des paquets vient du réseau.',
        '3': 'Faux : l’image ISO sert de lecteur d’installation à la machine virtuelle ; l’installateur ne l’efface pas.'
      },
      notions: ['concept.netinst']
    },
    {
      stem: 'Pourquoi installer Debian dans une machine virtuelle pour un TP en salle ?',
      opts: [
        'L’installation écrit sur un disque virtuel, sans toucher aux partitions ni au système de l’hôte',
        'Une machine virtuelle n’a pas besoin de partitions pour recevoir un système Linux',
        'Une machine virtuelle ne peut pas utiliser le réseau de la salle du tout',
        'Debian ne s’installe pas sur un ordinateur réel, seulement en machine virtuelle'
      ],
      answer: 0,
      exp: 'Une machine virtuelle a son propre disque virtuel : on peut recommencer l’installation sans risque pour l’ordinateur de la salle.',
      refutations: {
        '1': 'Faux : le disque virtuel se partitionne comme un disque réel ; l’installateur pose les mêmes questions.',
        '2': 'Faux : une machine virtuelle peut être reliée au réseau, ce que netinst demande justement.',
        '3': 'Faux : Debian s’installe aussi sur un ordinateur réel, par exemple depuis une clé USB amorçable.'
      },
      notions: ['concept.machine-virtuelle']
    },
    {
      stem: 'Dans quel fichier le nom de machine choisi à l’installation est-il enregistré ?',
      opts: [
        '/etc/apt/hostname',
        '/boot/hostname',
        '/home/hostname',
        '/etc/hostname'
      ],
      answer: 3,
      exp: 'Le nom de machine est enregistré dans le fichier /etc/hostname, que l’on peut afficher avec cat.',
      refutations: {
        '0': 'Faux : le dossier /etc/apt contient la configuration d’apt (les dépôts), pas le nom de la machine.',
        '1': 'Faux : le dossier /boot contient les fichiers de démarrage, comme le noyau.',
        '2': 'Faux : /home contient les dossiers personnels des utilisateurs, pas la configuration de la machine.'
      },
      notions: ['concept.hostname']
    },
    {
      stem: 'Pourquoi travaille-t-on au quotidien avec un utilisateur ordinaire plutôt qu’avec le compte root ?',
      opts: [
        'Les commandes s’exécutent plus vite sous un utilisateur ordinaire',
        'Root ne peut pas lire les fichiers personnels des utilisateurs',
        'Une faute de frappe y fait moins de dégâts que sous root',
        'Le réseau ne fonctionne que pour un utilisateur ordinaire, pas pour root'
      ],
      answer: 2,
      exp: 'Root a tous les droits : une commande mal ciblée peut abîmer tout le système. On passe root ponctuellement, au moment où l’on en a besoin.',
      refutations: {
        '0': 'Faux : la vitesse d’exécution d’une commande ne dépend pas du compte qui la lance.',
        '1': 'Faux : root peut lire les fichiers de tous les utilisateurs, c’est ce qui le rend dangereux.',
        '3': 'Faux : le réseau fonctionne de la même façon pour root et pour un utilisateur ordinaire.'
      },
      notions: ['concept.compte-root']
    },
    {
      stem: 'Le mot de passe root est laissé vide pendant l’installation. Que prévoit l’installateur de Debian ?',
      opts: [
        'Root est désactivé ; le premier utilisateur utilise sudo',
        'Le mot de passe root devient automatiquement le nom de la machine',
        'L’installation est refusée tant qu’aucun mot de passe root n’est saisi',
        'Tous les utilisateurs deviennent root à chaque connexion au système'
      ],
      answer: 0,
      exp: 'Avec un mot de passe root vide, la connexion en root est désactivée et l’utilisateur initial reçoit le droit d’utiliser sudo pour agir en administrateur.',
      refutations: {
        '1': 'Faux : l’installateur ne fabrique aucun mot de passe à partir du nom de la machine.',
        '2': 'Faux : l’installateur accepte un mot de passe root vide ; c’est même un choix prévu.',
        '3': 'Faux : un utilisateur ordinaire reste ordinaire ; il emprunte les droits d’administrateur commande par commande, avec sudo.'
      },
      notions: ['cmd.sudo', 'concept.compte-root']
    },
    {
      stem: 'Quelle option de l’installateur propose un schéma de partitions sans que l’on dessine chaque partition ?',
      opts: [
        'Le choix du miroir',
        'Le partitionnement manuel',
        'La sélection de logiciels',
        'Le partitionnement guidé'
      ],
      answer: 3,
      exp: 'Le partitionnement guidé propose des schémas prêts à l’emploi (tout dans une partition, /home séparé…) ; le manuel laisse tout dessiner soi-même.',
      refutations: {
        '0': 'Faux : le miroir est le serveur Debian d’où l’on télécharge les paquets ; il ne concerne pas le disque.',
        '1': 'Faux : en partitionnement manuel, c’est vous qui créez chaque partition.',
        '2': 'Faux : la sélection de logiciels choisit des ensembles de paquets à installer, pas le découpage du disque.'
      },
      notions: ['concept.partitionnement-guide']
    },
    {
      stem: 'Que devient une partition d’échange (swap) lors de l’installation ?',
      opts: [
        'Elle est montée sur /swap comme un système de fichiers ext4',
        'Elle est initialisée comme espace d’échange puis activée',
        'Elle est supprimée dès que la mémoire suffit',
        'Elle est montée sur /home pour les données'
      ],
      answer: 1,
      exp: 'Le swap n’est pas un système de fichiers que l’on monte : la partition est initialisée comme espace d’échange, puis activée.',
      refutations: {
        '0': 'Faux : un espace d’échange n’est pas monté sur un répertoire ; il est activé.',
        '2': 'Faux : la partition d’échange reste en place, même quand la mémoire suffit.',
        '3': 'Faux : /home est le point de montage des dossiers personnels ; le swap n’est monté sur aucun répertoire.'
      },
      notions: ['concept.swap']
    },
    {
      stem: 'Quelle partition particulière une installation en mode UEFI réclame-t-elle ?',
      opts: [
        'Une partition de reprise en ext4 montée sur /home',
        'Une partition chiffrée montée sur /etc',
        'Une partition système EFI, montée sur /boot/efi',
        'Une partition NTFS montée sur /boot'
      ],
      answer: 2,
      exp: 'En UEFI, une petite partition système EFI, formatée en FAT et montée sur /boot/efi, reçoit le programme de démarrage GRUB.',
      refutations: {
        '0': 'Faux : /home est le point de montage des dossiers personnels ; il n’est pas réservé à une reprise du système.',
        '1': 'Faux : /etc est un dossier de configuration de la racine ; le mode UEFI n’y réclame pas de partition.',
        '3': 'Faux : la partition de démarrage UEFI est en FAT, montée sur /boot/efi ; NTFS est le système de fichiers de Windows.'
      },
      notions: ['concept.uefi-bios']
    },
    {
      stem: 'Quel fichier indique quels systèmes de fichiers sont montés au démarrage, et où ?',
      opts: [
        '/etc/fstab',
        '/etc/hostname',
        '/etc/apt/sources.list',
        '/home/fstab'
      ],
      answer: 0,
      exp: '/etc/fstab contient une ligne par système de fichiers : périphérique, point de montage, type, options.',
      refutations: {
        '1': 'Faux : /etc/hostname contient seulement le nom de la machine.',
        '2': 'Faux : /etc/apt/sources.list décrit les dépôts de paquets, pas les montages.',
        '3': 'Faux : /home contient les dossiers personnels ; la configuration des montages est sous /etc.'
      },
      notions: ['concept.fstab']
    },
    {
      stem: 'Quelle commande liste les espaces d’échange actifs ?',
      opts: [
        'df -h /home',
        'du -ks /var',
        'mount /dev/sda2 /mnt',
        'swapon --show'
      ],
      answer: 3,
      exp: 'swapon --show liste les espaces d’échange actifs ; lsblk les marque aussi [SWAP] dans l’arbre des disques.',
      refutations: {
        '0': 'Faux : df -h montre l’occupation de systèmes de fichiers montés, et le swap n’en est pas un.',
        '1': 'Faux : du -ks mesure l’espace occupé par une arborescence, pas les espaces d’échange.',
        '2': 'Faux : mount sert à monter un système de fichiers sur un répertoire ; il ne liste pas les espaces d’échange.'
      },
      notions: ['cmd.swapon']
    },
    {
      stem: 'Que fait apt update ?',
      opts: [
        'Il installe les nouvelles versions des paquets déjà installés',
        'Il rafraîchit la liste des paquets disponibles',
        'Il ajoute un nouveau dépôt à sources.list',
        'Il supprime les paquets que l’on n’utilise plus'
      ],
      answer: 1,
      exp: 'apt update relit les dépôts et rafraîchit la liste des paquets disponibles ; apt full-upgrade applique ensuite les mises à jour.',
      refutations: {
        '0': 'Faux : installer les nouvelles versions des paquets installés est le rôle de apt full-upgrade.',
        '2': 'Faux : apt update lit sources.list, il ne l’écrit pas ; on ajoute un dépôt en éditant le fichier.',
        '3': 'Faux : apt update ne supprime aucun paquet : il met à jour une liste.'
      },
      notions: ['opt.apt-update', 'opt.apt-upgrade']
    },
    {
      stem: 'Dans la ligne « deb http://deb.debian.org/debian bookworm main », que désigne « main » ?',
      opts: [
        'La composante, ici la section principale',
        'L’adresse du serveur qui distribue les paquets',
        'La suite : le nom de la version de Debian visée',
        'Le type de paquets : binaires ou sources'
      ],
      answer: 0,
      exp: 'Une ligne de sources.list s’écrit : deb, adresse, suite, composantes. « main » est la composante, ici la section principale.',
      refutations: {
        '1': 'Faux : l’adresse du dépôt est le deuxième mot, celui qui commence par http.',
        '2': 'Faux : la suite, c’est-à-dire la version, est « bookworm », le mot qui précède main.',
        '3': 'Faux : le type de paquets est le premier mot de la ligne : deb pour les binaires, deb-src pour les sources.'
      },
      notions: ['concept.sources-list']
    },
    {
      stem: 'Quelle commande, lancée en root, installe le paquet git avec ses dépendances ?',
      opts: [
        'apt full-upgrade',
        'apt update git',
        'apt install git',
        'apt git'
      ],
      answer: 2,
      exp: 'apt install suivi du nom du paquet installe ce paquet et les paquets dont il dépend.',
      refutations: {
        '0': 'Faux : apt full-upgrade met à jour les paquets déjà installés ; il n’installe pas un nouveau paquet comme git.',
        '1': 'Faux : apt update rafraîchit la liste des paquets ; il n’installe rien.',
        '3': 'Faux : apt attend une sous-commande (install, update, full-upgrade…) avant le nom du paquet.'
      },
      notions: ['opt.apt-install', 'cmd.apt']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Relisez les blocs 1 et 2, puis refaites l’installation sur papier : support, étapes de l’installateur, comptes.' },
    { cls: 'mid', text: '50–69 % — Refaites le schéma de partitionnement avec ses points de montage, puis relisez lsblk et /etc/fstab.' },
    { cls: 'good', text: '70–94 % — Solide : expliquez ligne par ligne une ligne de sources.list et le couple apt update, apt full-upgrade.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise : passez au chapitre 5, « Utilisateurs, groupes et fichiers de comptes ».' }
  ],

  flashcards: [
    { q: 'Qu’est-ce que netinst ?', a: 'Une image ISO légère de Debian : le système de base est installé depuis l’image, les autres paquets sont téléchargés sur le réseau.' },
    { q: 'su ou sudo ?', a: 'su change d’identité (devenir root) et demande le mot de passe de root ; sudo exécute une seule commande en administrateur et demande le mot de passe de l’utilisateur.' },
    { q: 'Schéma de partitionnement typique d’un TP Debian ?', a: '/ et /home en ext4, un swap initialisé puis activé (non monté) ; en UEFI, une partition système EFI en FAT montée sur /boot/efi.' },
    { q: 'Comment vérifier partitions et swap après l’installation ?', a: 'lsblk (arbre des disques, [SWAP]), swapon --show (swap actif), /etc/fstab (montages au démarrage) ; df -h ne montre que les systèmes de fichiers montés.' },
    { q: 'Comment lire une ligne de sources.list ?', a: 'deb, adresse du dépôt, suite (bookworm), composantes (main, contrib, non-free, non-free-firmware).' },
    { q: 'apt update ou apt full-upgrade ?', a: 'update rafraîchit la liste des paquets disponibles ; full-upgrade installe les nouvelles versions des paquets déjà installés ; update d’abord.' }
  ],

  /** Contrat des exercices (A.5), extrait de la source unique ./chapitre4-exercices.js. */
  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
