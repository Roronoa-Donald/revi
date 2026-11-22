'use strict';

/**
 * Chapitre 2 de « Linux B1 » au gabarit V2 (Vague 2).
 * Matière : l'ancien chapitre 2 (faits conservés : répertoires standard, tout est fichier, inode, ext2/ext3/ext4, MBR, mount, df, du),
 * restructurée en blocs (analogie, exemple résolu, piège sourcé, mnémonique) ; la navigation (chemins, cd) est ajoutée.
 * Contrat des champs : en-tête de scripts/chapter-template.js ; registre : server/content/b1-linux/notions.json.
 * Les exercices sont définis UNE fois, dans ./chapitre2-exercices.js (contrat + catalogue).
 */

const exercises = require('./chapitre2-exercices');

const chapter = {
  template: 2,
  n: 2,
  title: 'Arborescence et système de fichiers',
  short: 'Arborescence',
  toc: 'La racine et les répertoires standard, chemins absolus et relatifs avec cd, tout est fichier, systèmes de fichiers, partitions, montage, occupation du disque.',
  time: '≈ 2 h 30 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Sous Windows, chaque disque a sa lettre : C:, D:. Sous Linux, il n’y a qu’<strong>un seul arbre</strong> qui part d’une racine, ' +
      'et tout — documents, programmes, périphériques — y prend place. Le serveur du stage vous a été confié : où vivent les configurations, les dossiers des ' +
      'utilisateurs, les journaux ? Comment aller d’un endroit à l’autre sans se perdre ? Et que faire quand le disque est presque plein ?</p>' +
      '<p>Ce chapitre réutilise ce que le Ch.1 vous a appris dans le terminal : <code>pwd</code> pour savoir où vous êtes, <code>ls</code> pour voir ce qu’il y a. ' +
      'Il y ajoute <code>cd</code>, pour vous déplacer.</p>',
    prereqs: [
      { ref: 'Ch.1 §7', notion: 'cmd.pwd', text: '<code>pwd</code> affiche le dossier où vous vous trouvez : ici, il sert de « vous êtes ici » à chaque déplacement.' },
      { ref: 'Ch.1 §7', notion: 'cmd.ls', text: '<code>ls</code> liste le contenu du dossier où vous êtes : on l’utilise pour vérifier ce que l’on découvre.' },
      { ref: 'Ch.1 §7', notion: 'concept.terminal', text: 'Savoir lire le prompt <code>awa@debian:~$</code> : le chemin affiché entre « : » et « $ » suit vos déplacements.' }
    ]
  },

  objectives: [
    { text: '<strong>décrire</strong> l’arborescence issue de la racine et <strong>associer</strong> chaque répertoire standard (<code>/etc</code>, <code>/home</code>, <code>/var</code>, <code>/tmp</code>, <code>/root</code>) à son rôle ;', covers: ['q1', 'q2', 'q3', 'lx-c2-e4'] },
    { text: '<strong>écrire</strong> un chemin absolu ou relatif et <strong>se déplacer</strong> avec <code>cd</code> ;', covers: ['q4', 'q5', 'lx-c2-e5', 'lx-c2-e6', 'lx-c2-e8', 'lx-c2-e13'] },
    { text: '<strong>expliquer</strong> « tout est fichier » et le rôle de l’inode ;', covers: ['q6', 'q7', 'lx-c2-e7'] },
    { text: '<strong>distinguer</strong> les systèmes de fichiers journalisés des autres, <strong>compter</strong> les partitions d’un disque MBR et <strong>monter</strong> un système de fichiers ;', covers: ['q8', 'q9', 'q10', 'lx-c2-e9', 'lx-c2-e10'] },
    { text: '<strong>lire</strong> un résultat de <code>df -h</code> et de <code>du -ks</code> pour mesurer l’occupation d’un disque.', covers: ['q11', 'q12', 'lx-c2-e11', 'lx-c2-e12', 'lx-c2-e14'] }
  ],

  blocks: [
    {
      title: 'Un arbre unique, une racine, des répertoires standard',
      notions: ['concept.arborescence', 'concept.repertoires-standard'],
      explanation:
        '<p>Le système de fichiers de Linux est <strong>hiérarchique</strong> : une <strong>arborescence</strong> de répertoires (dossiers) et de sous-répertoires qui part d’un élément unique ' +
        'noté <code>/</code>, la <strong>racine</strong> (« root directory »). Tout le reste y est rattaché. Les <strong>répertoires standard</strong> ont chacun un rôle que leur nom suggère :</p>' +
        '<pre>/                      la racine : origine de tout\n' +
        '├── bin   et   sbin    commandes de base et commandes d’administration\n' +
        '├── boot               noyau et ressources de démarrage\n' +
        '├── dev                fichiers des périphériques (devices)\n' +
        '├── etc                fichiers de configuration du système et des démons\n' +
        '├── home               répertoires personnels des utilisateurs\n' +
        '├── lib                bibliothèques nécessaires à ces commandes\n' +
        '├── proc               arborescence virtuelle du noyau\n' +
        '├── root               répertoire personnel du super-utilisateur (l’administrateur)\n' +
        '├── tmp                fichiers temporaires\n' +
        '├── usr                applications, documentation, bibliothèques\n' +
        '│   └── local          logiciels installés en supplément\n' +
        '└── var                fichiers variables : journaux des démons (/var/log), files d’attente</pre>' +
        '<p>Deux répertoires demandent de la précision. <code>/tmp</code> reçoit des fichiers temporaires, <strong>supprimés</strong> à un moment qui dépend de la politique de la machine : ' +
        'on n’y range rien d’important. <code>/etc</code> concentre la configuration : on le sauvegarde pour pouvoir restaurer la configuration, avec les données sauvegardées séparément. ' +
        'Enfin <code>/root</code> n’est pas <code>/</code> : la racine n’a pas de nom, <code>/root</code> est la maison de l’administrateur, hors de <code>/home</code>.</p>',
      analogy:
        'un immeuble à une seule entrée. Le hall d’entrée est la racine : on ne peut pas arriver ailleurs. <code>/home</code> : les appartements, un par habitant. ' +
        '<code>/etc</code> : le local technique, où l’on règle la chaudière. <code>/var</code> : la boîte aux lettres et le registre, qui se remplissent chaque jour. ' +
        '<code>/tmp</code> : le local à poubelles, que l’on vide quand on veut. <code>/root</code> : l’appartement du gardien.',
      worked: {
        title: 'où chercher les journaux d’une application ?',
        steps: [
          { label: 'Classer le fichier', before: 'un journal grossit chaque jour', after: 'c’est un fichier qui varie' },
          { label: 'Lire les noms', before: 'etc configure, home héberge, tmp est jetable, var varie', after: 'var = variable : le bon répertoire' },
          { label: 'Descendre d’un cran', before: 'les journaux des démons sont dans un sous-répertoire de var', after: '/var/log' }
        ]
      },
      pitfall: {
        symptom: 'Chercher la maison de l’administrateur dans <code>/home/root</code>, ou confondre « <code>/</code> » et « <code>/root</code> » parce qu’ils se prononcent presque pareil.',
        correction: 'La racine est <code>/</code> et n’a pas de nom ; <code>/root</code> est le répertoire personnel de l’administrateur, <strong>hors</strong> de <code>/home</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        'Les noms parlent : <strong>home</strong> = la maison, <strong>tmp</strong> = temporaire, <strong>var</strong> = variable, <strong>etc</strong> = les réglages du système (le nom vient de l’ancien « et cetera »). ' +
        'Devant un fichier, posez-vous une question : « est-ce un réglage, un habitant, un fichier qui varie ou un jetable ? ».',
      practice: ['lx-c2-e4']
    },
    {
      title: 'Chemins absolus et relatifs, et la commande cd',
      notions: ['concept.chemin-absolu', 'concept.chemin-relatif', 'cmd.cd'],
      explanation:
        '<p>Un <strong>chemin</strong> désigne un fichier ou un répertoire dans l’arbre. Un <strong>chemin absolu</strong> commence par <code>/</code> et se lit depuis la racine : il désigne le même endroit ' +
        'de partout. Un <strong>chemin relatif</strong> ne commence pas par <code>/</code> et se lit depuis le <strong>dossier courant</strong>, celui que <code>pwd</code> affiche. Deux noms spéciaux : ' +
        '<code>.</code> est le dossier courant et <code>..</code> son parent (celui du dessus).</p>' +
        '<p>La commande <code>cd</code> (« change directory ») <strong>change le dossier courant</strong>. <code>cd</code> suivi d’un chemin va à cet endroit ; <code>cd</code> tout seul (ou <code>cd ~</code> : le ' +
        'tilde <code>~</code> désigne votre dossier personnel) vous ramène chez vous. Le prompt suit vos déplacements :</p>' +
        '<pre>awa@debian:~$ cd /var/log\nawa@debian:/var/log$ pwd\n/var/log\nawa@debian:/var/log$ cd ../cache\nawa@debian:/var/cache$ pwd\n/var/cache\nawa@debian:/var/cache$ cd\nawa@debian:~$ pwd\n/home/awa</pre>' +
        '<p>Si le chemin n’existe pas, le shell le dit et ne bouge pas : <code>bash: cd: cache: Aucun fichier ou dossier de ce type</code>.</p>',
      analogy:
        'l’adresse postale et l’indication « à côté ». Le chemin absolu est l’adresse complète (pays, ville, rue, numéro) : elle fonctionne de n’importe où. Le chemin relatif est une indication depuis votre position (« la rue d’à côté ») : ' +
        'elle n’a de sens que là où vous êtes. <code>..</code> signifie « revenez d’une rue ».',
      worked: {
        title: 'que désigne ../photos depuis /home/awa/cours ?',
        steps: [
          { label: 'Fixer le point de départ', before: 'dossier courant : /home/awa/cours', after: 'le chemin relatif se lit depuis ici' },
          { label: 'Appliquer « .. »', before: '/home/awa/cours', after: '/home/awa (le parent : on retire le dernier nom)' },
          { label: 'Ajouter « photos »', before: '/home/awa', after: '/home/awa/photos' }
        ]
      },
      pitfall: {
        symptom: 'Depuis votre dossier personnel, <code>cd var/log</code> répond « Aucun fichier ou dossier de ce type » : le <code>/</code> initial a été oublié.',
        correction: 'Sans <code>/</code> au début, le chemin est relatif : le shell cherche <code>var</code> <strong>dans le dossier courant</strong>. Pour partir de la racine, écrivez <code>cd /var/log</code>.',
        source: 'hypothèse du rédacteur ; message vérifié dans le terminal simulé du cours'
      },
      mnemonic:
        'Un chemin qui commence par <strong>/</strong> part d’un point fixe (la racine) ; sinon il part d’<strong>où vous êtes</strong>. Chaque <strong>..</strong> est un pas en arrière : deux « .. », deux dossiers remontés.',
      practice: ['lx-c2-e5', 'lx-c2-e6', 'lx-c2-e8']
    },
    {
      title: 'Tout est fichier, et l’inode décrit chaque fichier',
      notions: ['concept.tout-fichier', 'concept.inode'],
      explanation:
        '<p>Sous Linux, <strong>tout est fichier</strong> : un fichier peut être un fichier de données, un périphérique, une partition, un programme en cours d’exécution ou un répertoire. ' +
        'C’est pourquoi les disques vivent dans <code>/dev</code> (devices) : un disque SCSI, SATA ou USB s’appelle <code>sda</code>, <code>sdb</code>… (l’ancien IDE, <code>hda</code>, n’existe plus sous Debian 12).</p>' +
        '<p>Un fichier est décrit par des propriétés appelées <strong>métadonnées</strong> : sous Linux, l’<strong>inode</strong> (propriétaire, droits, taille…). Les données, elles, sont placées dans d’autres blocs du support. ' +
        'Le <strong>nom</strong> n’est pas dans l’inode : c’est une entrée de <strong>répertoire</strong> associée à un <strong>inode</strong>. Deux liens physiques (le chapitre 3 explique comment en créer) de noms ' +
        'différents partagent le même inode et désignent donc le même fichier.</p>',
      analogy:
        'la bibliothèque. Le répertoire est le catalogue : il associe un <strong>titre</strong> (le nom) à une <strong>cote</strong> (l’inode). La fiche de cote dit tout sur le livre — auteur, taille, édition — mais pas où chercher le titre ; ' +
        'le texte du livre est sur les étagères (les blocs de données). Deux titres du catalogue peuvent renvoyer à la même cote : c’est un seul livre.',
      worked: {
        title: 'où est le nom d’un fichier ?',
        steps: [
          { label: 'Ouvrir le répertoire', before: 'répertoire /home/awa', after: 'une liste de couples « nom, numéro d’inode »' },
          { label: 'Suivre le numéro', before: 'le nom notes.txt pointe vers un inode', after: 'l’inode donne droits, propriétaire, taille et la place des données' },
          { label: 'Conclure', before: 'le nom est dans le répertoire, les métadonnées dans l’inode', after: 'changer de nom ne touche pas aux métadonnées' }
        ]
      },
      pitfall: {
        symptom: '« Le nom du fichier est dans son inode » : l’élève range le nom avec les métadonnées.',
        correction: 'Le nom est une entrée de <strong>répertoire</strong> ; l’inode ne contient ni le nom, ni les données. C’est ce qui permet à plusieurs noms de désigner le même inode.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        'Le répertoire dit <strong>comment s’appelle</strong> le fichier, l’inode dit <strong>ce qu’il est</strong> : « nom sur la porte, dossier administratif à l’intérieur ». Et dans <code>/dev</code>, un disque est un fichier comme les autres.',
      practice: ['lx-c2-e7']
    },
    {
      title: 'Systèmes de fichiers, journalisation, partitions et montage',
      notions: ['concept.systeme-fichiers', 'concept.journalisation', 'concept.partition', 'concept.montage', 'cmd.mount', 'cmd.umount', 'cmd.fdisk'],
      explanation:
        '<p>Un <strong>système de fichiers</strong> (File System, FS) définit l’organisation des données sur un support de stockage : comment l’OS gère et range les fichiers. Les principaux sous Linux :</p>' +
        '<table>\n' +
        '    <tr><th>FS</th><th>À retenir</th></tr>\n' +
        '    <tr><td><code>ext2</code></td><td>le FS historique de Linux, aux normes Unix, <strong>non journalisé</strong></td></tr>\n' +
        '    <tr><td><code>ext3</code></td><td>successeur d’ext2 (1999), <strong>journalisé</strong>, convertible depuis ext2 en quelques secondes</td></tr>\n' +
        '    <tr><td><code>ext4</code></td><td>évolution d’ext3, optimisations et rétrocompatibilité</td></tr>\n' +
        '    <tr><td><code>xfs</code></td><td>conçu par SGI en 1993 ; journalisation performante, défragmentation en ligne</td></tr>\n' +
        '    <tr><td><code>vfat</code></td><td>FAT de Windows avec noms longs (255 caractères) ; clefs USB et supports amovibles</td></tr>\n' +
        '  </table>' +
        '<p>La <strong>journalisation</strong> est le critère qui revient toujours : avant d’écrire, le FS <strong>note ce qu’il va faire</strong> dans un journal ; après une coupure de courant, il relit le journal et reprend proprement. ' +
        'ext2 n’en a pas, ext3, ext4 et xfs en ont un.</p>' +
        '<p>À l’installation, un disque n’est ni <strong>partitionné</strong> ni formaté : partitionner, c’est définir un ou plusieurs espaces sur le disque ; formater, c’est préparer une partition à recevoir des données avec un système de fichiers. ' +
        'Avec une table de partitions <strong>MBR</strong>, il y a <strong>quatre</strong> entrées au maximum ; une <strong>partition étendue</strong> occupe l’une de ces entrées et contient des partitions logiques (elle ne reçoit pas de FS directement). ' +
        '<strong>GPT</strong> utilise une autre organisation : la limite de quatre entrées MBR ne s’applique pas. La commande <code>fdisk</code> configure les partitions (<code>fdisk /dev/sda</code>).</p>' +
        '<p>Pour être utilisé, un système de fichiers doit être <strong>monté</strong> sur un répertoire de l’arborescence : <code>mount /dev/sdb1 /mnt/flashdisk</code> (le périphérique d’abord, le répertoire ensuite) ; ' +
        '<code>umount</code> le détache. Les disques se nomment <code>sdX</code> dans <code>/dev</code> (SCSI, SATA et USB ; l’ancien IDE, <code>hdX</code>, n’existe plus sous Debian 12), X étant une lettre pour le disque ; un chiffre désigne la partition : <code>sda1</code> est la première partition de <code>sda</code>. ' +
        'Ces commandes sont réservées à l’administrateur.</p>',
      analogy:
        'le carnet de bord du capitaine et la prise de courant. Le <strong>journal</strong> est le carnet : le capitaine note la manœuvre <em>avant</em> de l’exécuter ; si la tempête interrompt, on relit le carnet et on sait où en était la manœuvre. ' +
        '<strong>Monter</strong>, c’est brancher un appareil sur une prise : le répertoire est la prise, le système de fichiers l’appareil ; <strong>démonter</strong>, c’est le débrancher.',
      worked: {
        title: 'je branche une clef USB dans /mnt/flashdisk',
        steps: [
          { label: 'Identifier le disque', before: 'la clef apparaît dans /dev', after: 'sa partition s’appelle /dev/sdb1 (sda est déjà le disque du système)' },
          { label: 'Choisir la prise', before: 'le répertoire /mnt/flashdisk existe', after: 'ce sera le point de montage' },
          { label: 'Monter', before: 'mount /dev/sdb1 /mnt/flashdisk', after: 'le contenu de la clef apparaît dans /mnt/flashdisk' },
          { label: 'Débrancher', before: 'umount /dev/sdb1', after: 'la clef peut être retirée sans risque' }
        ]
      },
      pitfall: {
        symptom: '« ext2 est journalisé » : l’élève attribue le journal à toute la famille ext.',
        correction: 'Le journal est apparu avec <strong>ext3</strong> ; ext2, le FS historique, n’en a pas. De même, le plafond de quatre entrées concerne <strong>MBR</strong>, pas GPT.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        'Du plus ancien au plus récent : <strong>ext2 → ext3 → ext4</strong>, le chiffre monte avec les fonctions ; le journal arrive au <strong>3</strong>. ' +
        'Et pour mount, l’ordre est celui de la phrase « monte CE disque SUR ce répertoire » : disque d’abord, répertoire ensuite.',
      practice: ['lx-c2-e9', 'lx-c2-e10']
    },
    {
      title: 'Occupation du disque : df et du',
      notions: ['cmd.df', 'opt.df-h', 'cmd.du', 'opt.du-ks'],
      explanation:
        '<p>Deux commandes répondent à deux questions différentes. <code>df</code> (« disk free ») montre l’<strong>occupation des partitions montées</strong> ; avec <code>-h</code> (« human-readable »), les tailles sont lisibles (G, M, K). ' +
        '<code>du</code> (« disk usage ») mesure l’<strong>espace occupé par une arborescence</strong> ; avec <code>-k</code> (kilo-octets) et <code>-s</code> (un seul total par dossier cité), <code>du -ks /usr/local</code> donne une ligne.</p>' +
        '<pre>awa@debian:~$ df -h\nSys. de fichiers  Taille  Utilisé  Dispo  Uti%  Monté sur\n/dev/sda1           20G      12G   7,2G   63%  /\n/dev/sda2           50G      41G   6,5G   87%  /home\n\nawa@debian:~$ du -ks /usr/local\n20480   /usr/local</pre>' +
        '<p>Dans <code>du -ks</code>, la taille est en kilo-octets, avec 1 Mo = 1024 Ko : 20480 Ko font donc 20 Mo.</p>',
      analogy:
        'le parking et la valise. <code>df</code> regarde le <strong>parking entier</strong> : combien de places, combien occupées. <code>du</code> pèse <strong>une valise</strong> : combien de place prend ce dossier précis, même si le parking est immense.',
      worked: {
        title: 'le disque est plein : par où commencer ?',
        steps: [
          { label: 'Repérer la partition', before: 'df -h montre /home à 87 %', after: 'c’est la partition montée sur /home qui sature' },
          { label: 'Cibler le dossier', before: 'il faut savoir qui pèse dans /home', after: 'du -ks sur chaque sous-dossier' },
          { label: 'Convertir', before: '15360 Ko pour /home/awa/photos', after: '15360 / 1024 = 15 Mo' }
        ]
      },
      pitfall: {
        symptom: 'Utiliser <code>df -h /home/awa</code> pour savoir combien pèse le dossier de awa : le résultat décrit toute la partition qui le contient.',
        correction: '<code>df</code> mesure les <strong>partitions</strong> ; pour le poids d’un dossier, utilisez <code>du -ks /home/awa</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '<strong>df</strong> = disk <strong>f</strong>ree : la place qui reste sur les partitions ; <strong>du</strong> = disk <strong>u</strong>sage : la place que prend un dossier.',
      practice: ['lx-c2-e11', 'lx-c2-e12']
    }
  ],

  memo: {
    items: [
      { term: 'Racine', line: 'un seul arbre, qui part de /', example: '/' },
      { term: 'Répertoires standard', line: '/etc réglages · /home habitants · /var ce qui varie · /tmp jetable · /root l’administrateur', example: '/var/log' },
      { term: 'Chemins', line: 'absolu = depuis / ; relatif = depuis le dossier courant ; .. = le parent', example: 'cd ../photos' },
      { term: 'cd', line: 'change le dossier courant ; cd seul = retour au dossier personnel', example: 'cd /var/log' },
      { term: 'Tout est fichier', line: 'disques et partitions dans /dev ; l’inode porte les métadonnées, le répertoire associe un nom à un inode', example: '/dev/sda1' },
      { term: 'Systèmes de fichiers', line: 'ext2 sans journal · ext3 journalisé · ext4 évolution d’ext3 · journal = on note avant d’écrire', example: 'ext3' },
      { term: 'Partitions', line: 'MBR : quatre entrées au plus (l’étendue en occupe une) ; fdisk les définit', example: 'fdisk /dev/sda' },
      { term: 'Montage', line: 'mount greffe un FS sur un répertoire (disque d’abord) ; umount le détache', example: 'mount /dev/sdb1 /mnt/usb' },
      { term: 'Occupation', line: 'df -h = partitions montées ; du -ks = un dossier, en kilo-octets', example: 'du -ks /usr/local' }
    ],
    pitfalls: [
      '/ n’est pas /root : la racine n’a pas de nom, /root est la maison de l’administrateur.',
      'Sans « / » initial, un chemin est relatif : cd var/log cherche var dans le dossier courant.',
      'Le nom d’un fichier est dans le répertoire, pas dans l’inode.',
      'ext2 n’a pas de journal ; la limite de quatre entrées est celle de MBR, pas de GPT.',
      'df mesure les partitions, du mesure les dossiers.'
    ]
  },

  questions: [
    {
      stem: 'Un collègue venu de Windows demande : « Combien de racines compte l’arborescence de Linux, et comment la note-t-on ? »',
      opts: [
        'Une par disque, notée C: ou D:, comme le fait Windows pour ses lecteurs.',
        'Une seule, notée /, d’où partent tous les répertoires.',
        'Une par utilisateur, notée avec un tilde.',
        'Une par partition, notée /root.'
      ],
      answer: 1,
      exp: 'Linux n’a qu’un seul arbre : tout part de la racine, notée /.',
      refutations: {
        '0': 'Faux : les lettres de lecteurs sont une convention Windows ; sous Linux, un disque se rattache à l’arbre unique.',
        '2': 'Faux : chaque utilisateur a un dossier personnel dans l’arbre (le tilde le désigne), pas une racine à lui.',
        '3': 'Faux : /root est le dossier personnel de l’administrateur, pas la racine ; il n’y a qu’une racine.'
      },
      notions: ['concept.arborescence']
    },
    {
      stem: 'Pour pouvoir restaurer les fichiers de configuration d’un serveur, quel répertoire un administrateur inclut-il dans son plan de sauvegarde ?',
      opts: [
        '/var, où se trouvent les journaux qui changent chaque jour',
        '/tmp, où se trouvent les fichiers temporaires',
        '/root, la maison de l’administrateur',
        '/etc, où se trouvent les fichiers de configuration'
      ],
      answer: 3,
      exp: '/etc concentre les configurations du système et des démons : il est à inclure dans un plan de sauvegarde, avec les données sauvegardées séparément.',
      refutations: {
        '0': 'Faux : /var contient des fichiers qui varient (journaux, files d’attente), pas la configuration.',
        '1': 'Faux : /tmp est jetable, des fichiers peuvent y être supprimés à tout moment.',
        '2': 'Faux : /root est le dossier personnel de l’administrateur ; la configuration du système est dans /etc.'
      },
      notions: ['concept.repertoires-standard']
    },
    {
      stem: 'Un script dépose un fichier dans /tmp. Que peut-on affirmer à son sujet ?',
      opts: [
        'Il peut être supprimé à tout moment : on n’y range rien d’important.',
        'Il est conservé indéfiniment, car /tmp est sauvegardé automatiquement avec /etc.',
        'Le système n’y touche jamais : seul son propriétaire peut le supprimer.',
        'Il est rangé dans le répertoire personnel de l’utilisateur qui a lancé le script.'
      ],
      answer: 0,
      exp: '/tmp est temporaire : la conservation des fichiers n’y est pas garantie, leur suppression dépend de la politique locale.',
      refutations: {
        '1': 'Faux : /tmp n’est pas sauvegardé et rien n’y est garanti ; la sauvegarde de /etc est une autre affaire.',
        '2': 'Faux : /tmp est un répertoire jetable, que le système peut nettoyer (au redémarrage, par exemple) : on n’y range rien de précieux.',
        '3': 'Faux : /tmp est un répertoire commun, distinct du dossier personnel de chacun dans /home.'
      },
      notions: ['concept.repertoires-standard']
    },
    {
      stem: 'Quelle commande conduit dans /var/log quel que soit le dossier où l’on se trouve ?',
      opts: [
        'cd log',
        'cd ../log',
        'cd /var/log',
        'cd ~/var/log'
      ],
      answer: 2,
      exp: 'Un chemin absolu commence par / : il part de la racine, donc il mène au même endroit de partout.',
      refutations: {
        '0': 'Faux : « log » est relatif ; le shell le cherche dans le dossier courant, où il n’existe pas forcément.',
        '1': 'Faux : « ../log » est relatif ; il ne marche que depuis un dossier voisin de log, comme /var/cache.',
        '3': 'Faux : le tilde désigne votre dossier personnel ; ce chemin part de chez vous, pas de la racine.'
      },
      notions: ['cmd.cd', 'concept.chemin-absolu']
    },
    {
      stem: 'On se trouve dans /home/awa/cours. Quel est le dossier courant après la commande cd ../photos ?',
      opts: [
        '/home/awa/cours/photos',
        '/home/awa/photos',
        '/home/photos',
        '/photos'
      ],
      answer: 1,
      exp: '« .. » remonte de cours à awa, puis photos est ajouté : /home/awa/photos.',
      refutations: {
        '0': 'Faux : ce résultat ignore le « .. » ; il faudrait écrire cd photos pour descendre dans cours/photos.',
        '2': 'Faux : un seul « .. » remonte d’un niveau, de cours à awa ; il en faudrait deux pour arriver dans /home.',
        '3': 'Faux : un chemin relatif ne repart jamais de la racine ; il part du dossier courant.'
      },
      notions: ['cmd.cd', 'concept.chemin-relatif']
    },
    {
      stem: 'Le premier disque SCSI d’une machine apparaît sous le nom /dev/sda. Qu’est-ce que cela illustre ?',
      opts: [
        'Linux ne sait lire que les disques de type SCSI.',
        'Les disques sont désignés par des lettres de lecteur, comme sous Windows.',
        'Seuls les fichiers de texte peuvent être ouverts par un programme.',
        'Les périphériques sont représentés par des fichiers : tout est fichier.'
      ],
      answer: 3,
      exp: 'Disques, partitions et périphériques sont des fichiers de /dev : c’est ce que veut dire « tout est fichier ».',
      refutations: {
        '0': 'Faux : le nom sda indique un disque SCSI, mais Linux gère aussi d’autres disques (hda pour l’ancien IDE, par exemple).',
        '1': 'Faux : sda n’est pas une lettre de lecteur ; c’est un fichier de /dev qui représente le disque.',
        '2': 'Faux : au contraire, des fichiers de natures très variées (données, périphériques, répertoires) existent.'
      },
      notions: ['concept.tout-fichier']
    },
    {
      stem: 'Quel est le rôle de l’inode d’un fichier ?',
      opts: [
        'Contenir les métadonnées : propriétaire, droits, taille.',
        'Stocker le nom du fichier, à la place du répertoire qui le contient.',
        'Garder le texte du fichier, caractère par caractère.',
        'Noter dans un journal ce que le système va faire.'
      ],
      answer: 0,
      exp: 'L’inode porte les métadonnées ; le nom est associé à l’inode dans une entrée de répertoire, les données sont dans d’autres blocs.',
      refutations: {
        '1': 'Faux : le nom est dans une entrée de répertoire ; c’est ce qui permet à deux noms de partager le même inode.',
        '2': 'Faux : les données sont placées dans d’autres blocs du support ; l’inode ne contient que leur description.',
        '3': 'Faux : tenir un journal est le rôle de la journalisation d’un système de fichiers, pas de l’inode.'
      },
      notions: ['concept.inode']
    },
    {
      stem: 'Une coupure de courant interrompt une écriture sur le disque. Quel système de fichiers reprend proprement en relisant son journal ?',
      opts: [
        'ext2, le système de fichiers historique de Linux.',
        'vfat, le système de fichiers des clefs USB.',
        'ext3, le successeur journalisé d’ext2.',
        'Aucun : un journal ne sert qu’à lire les fichiers plus vite.'
      ],
      answer: 2,
      exp: 'ext3 note ses écritures dans un journal avant de les faire ; après la coupure, il relit le journal et reprend proprement.',
      refutations: {
        '0': 'Faux : ext2 n’a pas de journal ; il ne peut pas se reposer dessus après une coupure.',
        '1': 'Faux : vfat est le FAT de Windows pour les supports amovibles ; le cours ne lui attribue pas de journal (seuls ext3, ext4 et xfs en ont).',
        '3': 'Faux : le journal note l’opération AVANT de l’exécuter, pour reprendre proprement ; il n’accélère pas la lecture.'
      },
      notions: ['concept.journalisation', 'concept.systeme-fichiers']
    },
    {
      stem: 'Combien de partitions principales au maximum dans une table MBR ?',
      opts: ['Deux', 'Quatre', 'Seize', 'Huit'],
      answer: 1,
      exp: 'MBR possède quatre entrées au maximum ; une partition étendue occupe l’une d’elles. GPT suit d’autres limites.',
      refutations: {
        '0': 'Faux : deux est inférieur à la limite ; la table MBR a quatre entrées.',
        '2': 'Faux : seize dépasse la limite de la table MBR, fixée à quatre entrées.',
        '3': 'Faux : huit dépasse la limite de la table MBR, fixée à quatre entrées.'
      },
      notions: ['concept.partition']
    },
    {
      stem: 'Pour que le contenu de /dev/sdb1 apparaisse dans le répertoire /mnt/usb, que tape-t-on ?',
      opts: [
        'mount /dev/sdb1 /mnt/usb',
        'mount /mnt/usb /dev/sdb1',
        'fdisk /dev/sdb1 /mnt/usb',
        'umount /dev/sdb1 /mnt/usb'
      ],
      answer: 0,
      exp: 'mount greffe le système de fichiers du périphérique (d’abord) sur le répertoire (ensuite).',
      refutations: {
        '1': 'Faux : les arguments sont inversés ; mount attend le périphérique avant le répertoire.',
        '2': 'Faux : fdisk définit les partitions d’un disque ; il ne greffe rien sur un répertoire.',
        '3': 'Faux : umount détache un système de fichiers, il ne le monte pas.'
      },
      notions: ['concept.montage', 'cmd.mount']
    },
    {
      stem: 'Une application se plaint de manquer de place. Quelle commande donne, pour chaque partition montée, la place utilisée avec des tailles lisibles ?',
      opts: [
        'du -ks /',
        'mount',
        'df -h',
        'fdisk /dev/sda'
      ],
      answer: 2,
      exp: 'df -h liste les partitions montées avec leur taille, la place utilisée et leur point de montage, en unités lisibles.',
      refutations: {
        '0': 'Faux : du -ks donne un seul total pour l’arborescence citée, pas une ligne par partition.',
        '1': 'Faux : mount sert à greffer un système de fichiers sur un répertoire, pas à mesurer la place utilisée.',
        '3': 'Faux : fdisk définit les partitions d’un disque ; il ne mesure pas la place utilisée.'
      },
      notions: ['cmd.df', 'opt.df-h']
    },
    {
      stem: 'Quelle commande affiche l’espace occupé par l’arborescence /usr/local, avec un seul total, en kilo-octets ?',
      opts: [
        'df -h /usr/local',
        'mount /dev/sda1 /usr/local',
        'fdisk /usr/local',
        'du -ks /usr/local'
      ],
      answer: 3,
      exp: 'du mesure l’espace d’une arborescence ; -k donne des kilo-octets et -s un seul total.',
      refutations: {
        '0': 'Faux : df -h décrit la partition qui contient /usr/local, pas le poids de ce dossier.',
        '1': 'Faux : mount greffe un système de fichiers sur un répertoire ; il ne mesure pas l’espace.',
        '2': 'Faux : fdisk gère les partitions d’un disque ; il ne mesure pas le poids d’un dossier.'
      },
      notions: ['cmd.du', 'opt.du-ks']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Relisez les blocs 1 et 2, puis dessinez l’arborescence de mémoire et refaites les exercices guidés.' },
    { cls: 'mid', text: '50–69 % — Refaites les trajets avec cd : chemin absolu, puis relatif, puis « .. ».' },
    { cls: 'good', text: '70–94 % — Solide : expliquez la journalisation et le trio partition principale, étendue, logique.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise : passez au chapitre 3, les commandes de base (liens, find, chercher).' }
  ],

  flashcards: [
    { q: 'Rôle de /etc, /home, /tmp, /var, /root ?', a: 'Configuration du système ; répertoires des utilisateurs ; fichiers temporaires pouvant être supprimés selon la politique locale ; journaux et files d’attente qui varient ; maison du super-utilisateur.' },
    { q: 'Chemin absolu ou relatif ?', a: 'Absolu : commence par / et part de la racine. Relatif : part du dossier courant ; « . » est ce dossier, « .. » son parent.' },
    { q: 'Où sont associés nom et inode ?', a: 'Dans une entrée de répertoire ; plusieurs noms, par liens physiques, peuvent désigner le même inode.' },
    { q: 'Que veut dire « tout est fichier » ?', a: 'Données, périphériques, partitions, processus, répertoires : tout est représenté par un fichier dans l’arborescence.' },
    { q: 'Différence ext2 / ext3 / ext4 ?', a: 'ext2 : historique, non journalisé. ext3 : journalisé, convertible depuis ext2. ext4 : évolution optimisée et rétrocompatible d’ext3.' },
    { q: 'Que font mount, umount, df, du ?', a: 'mount greffe un FS sur un répertoire ; umount le détache ; df affiche l’occupation des partitions montées ; du l’espace pris par une arborescence.' }
  ],

  /** Contrat des exercices (A.5), extrait de la source unique ./chapitre2-exercices.js. */
  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
