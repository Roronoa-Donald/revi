/**
 * Chapitres 1 à 3 du cours de Linux B1.
 *
 * Chaque chapitre fournit la matière que `kit.chapter` met en page. Aucun titre
 * <h2> ici : la numérotation est ajoutée au rendu. Les ateliers de code sont injectés par
 * `scripts/generate-code-labs.js` à partir de `server/exercises/b1-linux.js`.
 */
'use strict';

const { box } = require('../../../scripts/course-kit');

module.exports = [
  /* ==================== Chapitre 1 ==================== */
  // Reconstruit au gabarit V2 (pilote Vague 1) : voir ./chapitre1.js (leçon, QCM) et ./chapitre1-exercices.js (exercices).
  require('./chapitre1'),

  /* ==================== Chapitre 2 ==================== */
  {
    n: 2,
    title: 'Arborescence et système de fichiers',
    short: 'Arborescence',
    toc: 'La racine et les répertoires standard, tout est fichier, systèmes de fichiers, partitions et montage.',
    time: '≈ 2 h 30 de travail',

    situation:
      'Sous Windows, chaque disque a sa lettre : C:, D:. Sous Linux, il n’y a qu’un seul arbre qui part de ' +
      'une racine unique, et tout — documents, périphériques, processus — y prend place comme fichier. ' +
      'Avant de taper la moindre commande, il faut savoir lire cette carte : où vivent les configurations, ' +
      'les répertoires personnels, les fichiers temporaires, les journaux.',

    objectives: [
      'décrire l’arborescence hiérarchique issue de la racine ;',
      'associer chaque répertoire standard (/etc, /home, /var, /tmp…) à son rôle ;',
      'expliquer « tout est fichier » et le rôle des inodes et métadonnées ;',
      'distinguer partition principale, étendue et logique, et monter un système de fichiers.'
    ],

    sections: [
      {
        title: 'Un arbre unique, une racine',
        html: [
          '<p>Le système de fichiers de Linux est <strong>hiérarchique</strong> : une arborescence de ' +
          'répertoires et de sous-répertoires qui part d’un élément de base noté <code>/</code> — la ' +
          '<strong>racine</strong> (root directory). Tout chemin absolu commence par ce slash : ' +
          '<code>/etc/passwd</code>, <code>/home/alice/notes.txt</code>.</p>',
          '<pre><code>/                      la racine : origine de tout\n' +
          '├── boot               noyau et ressources de démarrage\n' +
          '├── dev                fichiers des périphériques (devices)\n' +
          '├── etc                fichiers de configuration du système et des démons\n' +
          '├── home               répertoires personnels des utilisateurs\n' +
          '├── proc               arborescence virtuelle du noyau (lecture seule, sauf /proc/sys)\n' +
          '├── root               répertoire personnel du super-utilisateur\n' +
          '├── tmp                fichiers temporaires, pouvant être supprimés selon la politique locale\n' +
          '├── usr                applications, documentation, manuels, librairies\n' +
          '│   └── local          installation des logiciels supplémentaires\n' +
          '├── var                fichiers variables : journaux des démons, spools (mail, impression, cron)\n' +
          '├── bin   et   sbin    binaires indispensables au démarrage et commandes d’administration\n' +
          '└── lib   et   usr/lib librairies nécessaires à ces commandes</code></pre>',
          box('mnemo', 'Mnémotechnique — « etc = étagère de config »', 'pin',
            '    <p>Retenez par contrastes : <code>/etc</code> est <strong>l’étagère de configuration</strong> ' +
            '(à sauvegarder pour restaurer la configuration, avec les données sauvegardées séparément), <code>/home</code> <strong>les maisons</strong> ' +
            'des utilisateurs, <code>/tmp</code> <strong>la table temporaire qui peut être débarrassée</strong>, ' +
            '<code>/var</code> <strong>les journaux qui varient</strong>, <code>/root</code> la maison de ' +
            'root — qui n’est pas dans /home.</p>')
        ].join('\n')
      },
      {
        "title": "Se repérer dans l’arborescence : chemins et répertoires standard",
        "html": "<p>Avant d’écrire la moindre commande, il faut savoir <em>où</em> l’on est. Le système de fichiers de Linux est un <strong>arbre</strong> qui part d’une racine unique, notée <code>/</code>. Chaque fichier ou répertoire s’y désigne par un <strong>chemin</strong> :</p><ul><li>un chemin <strong>absolu</strong> commence par <code>/</code> et se lit depuis la racine : <code>/home/user/docs</code> ;</li><li>un chemin <strong>relatif</strong> ne commence pas par <code>/</code> et se lit depuis le <strong>répertoire courant</strong> (celui où vous êtes, affiché par <code>pwd</code>) : depuis <code>/home/user/docs</code>, le chemin <code>cours/linux</code> désigne <code>/home/user/docs/cours/linux</code> ;</li><li><code>.</code> désigne le répertoire courant et <code>..</code> son parent : depuis <code>/var/log</code>, <code>../cache</code> mène à <code>/var/cache</code>.</li></ul><p>Quelques répertoires standard, à reconnaître au premier regard (le chapitre 2 les détaille) :</p><ul><li><code>/home</code> : répertoires personnels des utilisateurs ; <code>/root</code> : répertoire personnel de l’administrateur ;</li><li><code>/etc</code> : fichiers de configuration ; <code>/var</code> : données qui changent (journaux, files d’attente) ; <code>/tmp</code> : fichiers temporaires ;</li><li><code>/bin</code> : binaires essentiels (les commandes de base) ; <code>/usr</code> : applications et bibliothèques ; <code>/dev</code> : fichiers représentant les périphériques.</li></ul><p>Trois commandes suffisent pour commencer : <code>mkdir chemin</code> crée un répertoire, <code>touch chemin</code> crée un fichier vide et <code>ls</code> liste le contenu du répertoire courant.</p>"
      },
      {
        title: 'Convention simplifiée de l’atelier sur les chemins',
        html: '<p>Dans l’atelier sur les chemins uniquement, « résoudre » un chemin relatif signifie afficher la ' +
          'concaténation textuelle du répertoire courant, d’une barre oblique et du chemin fourni. Ainsi, ' +
          '<code>/srv/app</code> et <code>../donnees</code> produisent <code>/srv/app/../donnees</code>, ' +
          'et la racine suivie de <code>etc</code> produit <code>//etc</code>. Ce n’est pas une ' +
          'normalisation ni une vérification de l’existence du chemin ou des liens symboliques. En usage ' +
          'réel, <code>..</code> désigne le répertoire parent ; la résolution dépend du système de fichiers.</p>'
      },
      {
        title: 'Tout est fichier',
        html: [
          '<p>Dans les systèmes Linux, <strong>tout est fichier</strong> : contrairement à Windows, un ' +
          'fichier Linux peut être un fichier de données, un périphérique, une partition, un programme en ' +
          'cours d’exécution ou un répertoire. C’est pourquoi les disques vivent dans <code>/dev</code> ' +
          '(devices) : <code>sda</code> pour un disque SCSI, <code>hda</code> pour un disque IDE.</p>',
          '<p>Un fichier est décrit par des propriétés appelées <strong>métadonnées</strong> : sous Linux, ' +
          'l’<strong>inode</strong>. Les données, elles, sont placées dans d’autres blocs du support de ' +
          'stockage. Droits, propriétaire et taille figurent dans l’inode. Le nom est une entrée de ' +
          'répertoire associée à un inode : deux liens physiques de noms différents peuvent partager le ' +
          'même inode et désigner ainsi le même fichier.</p>',
          box('pitfall', 'Piège — /root n’est pas /', 'warning',
            '    <p>La racine de l’arbre est <code>/</code> ; <code>/root</code> est le répertoire personnel ' +
            'du super-utilisateur. Les deux se prononcent presque pareil et se confondent en examen : ' +
            'la racine n’a pas de nom, /root a un habitant.</p>')
        ].join('\n')
      },
      {
        title: 'Systèmes de fichiers : ext et compagnie',
        html: [
          '<p>Un <strong>système de fichiers</strong> (File System, FS) définit l’organisation des données ' +
          'sur un support de stockage : comment sont gérés et organisés les fichiers par l’OS. Les ' +
          'principaux sous Linux :</p>',
          '<table>\n' +
          '    <tr><th>FS</th><th>À retenir</th></tr>\n' +
          '    <tr><td><code>ext2</code></td><td>le FS historique de Linux, aux normes Unix, non journalisé</td></tr>\n' +
          '    <tr><td><code>ext3</code></td><td>successeur d’ext2 (1999), journalisé, convertible depuis ext2 en quelques secondes</td></tr>\n' +
          '    <tr><td><code>ext4</code></td><td>évolution d’ext3, optimisations et rétrocompatibilité</td></tr>\n' +
          '    <tr><td><code>reiserfs</code></td><td>premier FS intégré à Linux, indexation des répertoires, petits fichiers</td></tr>\n' +
          '    <tr><td><code>xfs</code></td><td>journalisation performante, snapshots, défragmentation en ligne (1993)</td></tr>\n' +
          '    <tr><td><code>vfat</code></td><td>FAT de Windows avec noms longs (255 caractères) ; clefs USB et supports amovibles</td></tr>\n' +
          '  </table>',
          '<p>La <strong>journalisation</strong> est le critère qui revient toujours : avant d’écrire, le FS ' +
          'note ce qu’il va faire dans un journal ; après une coupure de courant, il reprend proprement. ' +
          'ext2 ne l’a pas, ext3/ext4/xfs l’ont.</p>'
        ].join('\n')
      },
      {
        title: 'Partitions, montage et occupation',
        html: [
          '<p>À l’installation, un disque n’est ni <strong>partitionné</strong> ni <strong>formaté</strong> : ' +
          'partitionner, c’est définir un ou plusieurs espaces sur le disque ; formater, c’est préparer une ' +
          'partition à recevoir des données avec un système de fichiers défini.</p>',
          '<p>Avec une table de partitions <strong>MBR</strong>, il existe quatre entrées au maximum. ' +
          'L’une d’elles peut désigner une partition étendue contenant des partitions logiques :</p>',
          '<table>\n' +
          '    <tr><th>Type</th><th>Règle</th></tr>\n' +
          '    <tr><td>principale</td><td>occupe une entrée de la table MBR</td></tr>\n' +
          '    <tr><td>étendue</td><td>occupe une entrée et contient des partitions logiques ; ne reçoit pas de FS directement</td></tr>\n' +
          '    <tr><td>logique</td><td>contenue dans l’étendue ; son nombre dépend des limites du système</td></tr>\n' +
          '  </table>',
          '<p><strong>GPT</strong> utilise une autre organisation : la limite de quatre entrées MBR ne ' +
          's’applique pas, et le nombre de partitions dépend de la table et du système utilisés.</p>',
          '<p>La commande <code>fdisk</code> configure une partition (ex. <code>fdisk /dev/hda</code> pour le ' +
          'premier disque IDE). Pour être utilisé, un système de fichiers doit être <strong>monté</strong> sur ' +
          'un point de l’arborescence : <code>mount /dev/sda1 /mnt/flashdisk</code>, démonter avec ' +
          '<code>umount</code>. Enfin <code>df -h</code> affiche l’occupation des partitions montées et ' +
          '<code>du -ks /usr/local</code> l’espace occupé par une arborescence.</p>',
          box('tech', 'Les descripteurs de disques', 'terminal',
            '    <p>Dans <code>/dev</code>, les disques se nomment <code>hdX</code> (IDE) ou <code>sdX</code> ' +
            '(SCSI), X étant une lettre pour le périphérique : hda = maître du contrôleur primaire, hdd = ' +
            'esclave du secondaire. Un chiffre suit pour la partition : sda1 est la première partition de ' +
            'sda.</p>')
        ].join('\n')
      },
      {
        "title": "Avant les ateliers : la structure minimale d’un script Bash",
        "html": "<div class=\"box box--tech\"><div class=\"box__title\">Premier script : pas à pas</div><p>Un script contient des commandes pour le shell Bash. Commencez par lire une seule ligne puis l’afficher :</p><pre><code>#!/bin/bash\nread -r prenom\necho \"Bonjour $prenom\"</code></pre><p>La première ligne choisit l’interpréteur. <code>read -r prenom</code> lit une ligne et <code>echo</code> affiche une phrase. Si l’entrée est <code>Awa</code>, la sortie est <code>Bonjour Awa</code>. Essayez de remplacer le prénom avant de poursuivre.</p></div><details><summary>Pour plus tard : repères sur les conditions, boucles et tableaux (chapitre 6)</summary><div class=\"box box--tech\"><div class=\"box__title\">Lire et écrire un court script Bash (approfondi au chapitre 6, §4)</div><p>Vous venez de voir que le <strong>shell</strong> interprète les commandes. Dans les ateliers interactifs de ce cours, vos réponses sont écrites dans un script shell Bash. Voici les huit éléments dont vous aurez besoin :</p><ul><li><code>#!/bin/bash</code> (le <em>shebang</em>, en ligne 1) indique au système d’utiliser l’interpréteur Bash ;</li><li><code>read -r ma_variable</code> lit une ligne de texte sur l’entrée standard et la range dans <code>ma_variable</code> ; <code>echo \"$ma_variable\"</code> affiche son contenu ;</li><li><code>if [ \"$x\" = \"valeur\" ]; then ... else ... fi</code> teste une condition ; <code>case \"$x\" in motif) ... ;; *) ... ;; esac</code> distingue plusieurs cas (<code>*</code> attrape tous les autres) ;</li><li><code>for ((i=0; i&lt;n; i++)); do ... done</code> répète <code>n</code> fois ; <code>while read -r ligne; do ... done</code> lit l’entrée ligne par ligne jusqu’à sa fin ;</li><li><code>\"${chemin:0:1}\"</code> extrait le premier caractère de <code>chemin</code> (0 = position de départ, 1 = longueur) ;</li><li><code>\"$cwd/$chemin\"</code> colle deux variables avec un <code>/</code> entre elles ;</li><li>un <strong>tableau</strong> garde plusieurs valeurs : <code>liste=()</code> le crée vide, <code>liste+=(\"a\")</code> ajoute un élément, <code>\"${liste[@]}\"</code> donne tous les éléments et <code>${#liste[@]}</code> leur nombre ;</li><li>un script lit ses données au clavier ou sur l’entrée standard : c’est ce que les tests des ateliers lui envoient.</li></ul></div></details>"
      }
    ],

    questions: [
      { stem: 'Comment note-t-on la racine de l’arborescence Linux ?', opts: ['C:\\', '/', '/root'], correct: 1, exp: 'Un seul arbre part de la racine notée / ; C:\\ est la convention Windows.' },
      { stem: 'Quel répertoire contient les fichiers de configuration du système ?', opts: ['/etc', '/var', '/usr'], correct: 0, exp: '/etc concentre les configurations système et des démons : il est à inclure dans un plan avec les données.' },
      { stem: 'Que contient /tmp, et quelle est sa particularité ?', opts: ['Les comptes utilisateurs ; il est chiffré', 'Des fichiers temporaires susceptibles d’être supprimés', 'Les journaux ; il grandit sans limite'], correct: 1, exp: 'La conservation des fichiers de /tmp n’est pas garantie ; leur suppression au démarrage est possible, mais pas obligatoire.' },
      { stem: 'Où se trouve le répertoire personnel de root ?', opts: ['/home/root', '/', '/root'], correct: 2, exp: '/root est la maison du super-utilisateur, hors de /home.' },
      { stem: 'Que signifie « tout est fichier » sous Linux ?', opts: ["Une simple formule de communication sans portée technique","Seuls les dossiers sont considérés comme des fichiers","Périphériques, partitions, processus sont représentés par des fichiers"], correct: 2, exp: 'Fichiers, périphériques, partitions, programmes en cours, répertoires : tout prend la forme d’un fichier.' },
      { stem: 'Quel est le rôle de l’inode ?', opts: ['Stocker le nom dans chaque répertoire', 'Décrire les métadonnées du fichier', 'Journaliser les écritures'], correct: 1, exp: 'L’inode porte les métadonnées (droits, propriétaire, taille…) ; le nom est associé à l’inode dans une entrée de répertoire.' },
      { stem: 'Quelle est la principale différence entre ext2 et ext3 ?', opts: ['La journalisation', 'La vitesse', 'Le support des clefs USB'], correct: 0, exp: 'ext3 est la version journalisée d’ext2 ; les deux partagent commandes et manipulations.' },
      { stem: 'Combien de partitions principales au maximum dans une table MBR ?', opts: ['Deux', 'Quatre', 'Seize'], correct: 1, exp: 'MBR possède quatre entrées au maximum ; une partition étendue occupe l’une d’elles. GPT suit d’autres limites.' },
      { stem: 'Que fait mount /dev/sda1 /mnt/flashdisk ?', opts: ["Formate la partition avant tout montage","Copie le contenu de sda1 dans /mnt","Monte le FS de sda1 sur le point /mnt/flashdisk"], correct: 2, exp: 'Monter rend le contenu accessible comme un simple répertoire de l’arborescence.' },
      { stem: 'Quelle commande affiche l’espace occupé par une arborescence ?', opts: ['du -ks', 'df -h', 'mount'], correct: 0, exp: 'du (disk usage) avec -k (kilo-octets) et -s (total) ; df liste, elle, les partitions montées.' }
    ],

    pitfalls: [
      '<strong>Confondre / et /root</strong> : la racine n’a pas de nom ; /root est la maison de root.',
      '<strong>Mettre les journaux dans /etc</strong> : les journaux variables vivent dans /var ; /etc est la configuration.',
      '<strong>Supposer /tmp persistant</strong> : des fichiers peuvent y être supprimés selon la politique locale.',
      '<strong>Ext2 dit journalisé</strong> : c’est ext3 qui apporte le journal ; ext2 est le FS historique.',
      '<strong>Confondre MBR et GPT</strong> : le plafond de quatre entrées concerne MBR ; une étendue en occupe une.'
    ],

    methodTitle: 'Lire une arborescence sans se perdre',
    method: [
      '<strong>Partir de la racine</strong> et demander pour chaque répertoire : qui y vit et pourquoi.',
      '<strong>Classer par nature</strong> : config (/etc), personnel (/home), variable (/var), éphémère (/tmp).',
      '<strong>Vérifier un chemin absolu</strong> : il commence toujours par /.',
      '<strong>Associer disque et descripteur</strong> : sdX/hdX pour le disque, chiffre pour la partition.',
      '<strong>Se représenter le montage</strong> : un FS se greffe sur un répertoire, comme un volume sur un point.'
    ],

    summary: [
      'Un seul arbre part de / ; chaque répertoire standard a un rôle précis et opposable en examen.',
      '/etc : configuration (à sauvegarder) ; /home : utilisateurs ; /tmp : temporaire sans garantie de conservation ; /var : journaux et spools.',
      'Tout est fichier : périphériques et partitions vivent dans /dev sous les noms hdX/sdX.',
      'L’inode porte les métadonnées, le répertoire associe un nom à l’inode ; ext2 non journalisé, ext3 journalisé, ext4 optimisé.',
      'MBR : quatre entrées au maximum, dont l’éventuelle étendue ; GPT a d’autres limites. mount/umount gèrent le montage.'
    ],

    checklist: [
      'Je dessine l’arborescence de mémoire et place boot, dev, etc, home, proc, root, tmp, usr, var, bin, lib.',
      'Je justifie le rôle de chaque répertoire standard en une phrase.',
      'Je distingue ext2, ext3, ext4 et vfat par leurs propriétés.',
      'Je compte les partitions et j’explique montage et démontage avec mount et umount.'
    ],

    notions: ['racine', 'arborescence', 'chemin absolu', 'inode', 'métadonnées', 'journalisation', 'partition', 'montage', 'df', 'du'],

    mastery: [
      { cls: 'low', text: '&lt; 50 % — Recopie l’arborescence puis reproduis-la de mémoire trois fois.' },
      { cls: 'mid', text: '50–69 % — Refaites le tableau des répertoires standard avec une phrase par rôle.' },
      { cls: 'good', text: '70–94 % — Solide : explique la journalisation et le trio principal/étendue/logique.' },
      { cls: 'top', text: '≥ 95 % — Maîtrise : passe au chapitre 3, l’installation de Debian 12.' }
    ],

    flashcards: [
      { q: 'Rôle de /etc, /home, /tmp, /var, /root ?', a: 'Configuration du système ; répertoires des utilisateurs ; temporaires pouvant être supprimés ; journaux et spools variables ; maison du super-utilisateur.' },
      { q: 'Où sont associés nom et inode ?', a: 'Dans une entrée de répertoire ; plusieurs noms, par liens physiques, peuvent désigner le même inode.' },
      { q: 'Que veut dire « tout est fichier » ?', a: 'Données, périphériques, partitions, processus, répertoires : tout est représenté par un fichier dans l’arborescence.' },
      { q: 'Différence ext2 / ext3 / ext4 ?', a: 'ext2 : historique, non journalisé. ext3 : journalisé, convertible depuis ext2. ext4 : évolution optimisée et rétrocompatible d’ext3.' },
      { q: 'Que font mount, umount, df, du ?', a: 'mount greffe un FS sur un point de l’arbre ; umount le détache ; df affiche l’occupation des partitions montées ; du l’espace pris par une arborescence.' }
    ]
  },

  /* ==================== Chapitre 3 ==================== */
  {
    n: 3,
    title: 'Commandes de base : trouver, manipuler, chercher',
    short: 'Commandes',
    toc: 'Syntaxe d’une commande, navigation et manipulation de fichiers, liens symboliques, find et ses filtres.',
    time: '≈ 2 h 30 de travail',

    situation:
      'Le terminal est ouvert, l’invite attend. Tout passe par une ligne de commande : se repérer, lister, ' +
      'créer, copier, déplacer, chercher. Ce chapitre installe la boîte à outils du TP — pwd, cd, ls, ' +
      'mkdir, cp, mv, rm, cat, echo, ln, find — et l’habitude de lire une commande comme une phrase : ' +
      'un modèle fréquent : COMMANDE OPTIONS ARGUMENTS.',

    objectives: [
      'lire une forme fréquente COMMANDE OPTIONS ARGUMENTS et consulter la syntaxe propre à chaque commande ;',
      'naviguer et manipuler fichiers et répertoires avec les commandes de base ;',
      'créer et interpréter un lien symbolique avec ln -s ;',
      'filtrer une recherche avec find et ses critères -name, -type, -size, -user.'
    ],

    sections: [
      {
        title: 'La syntaxe d’une commande',
        html: [
          '<p>Chaque utilisateur connecté dirige la machine en exécutant des commandes dans un terminal. ' +
          'Une forme fréquente est présentée ci-dessous ; la syntaxe varie selon la commande :</p>',
          '<pre><code>COMMANDE OPTIONS ARGUMENTS\n' +
          'ls      -a      /home\n' +
          '│        │        │\n' +
          '│        │        └── objet(s) sur lesquels la commande agit (facultatif)\n' +
          '│        └── modifie le comportement (facultatif) : -a inclut les fichiers cachés\n' +
          '└── la commande elle-même : lister les fichiers</code></pre>',
          '<p>Dans cet exemple, les options et arguments sont facultatifs : <code>ls</code> seul liste le ' +
          'répertoire courant. D’autres commandes exigent des arguments ou les placent autrement. ' +
          'Les commandes utiles pour se repérer : <code>pwd</code> affiche l’emplacement courant, ' +
          '<code>cd</code> change de répertoire courant, <code>ls</code> liste les fichiers.</p>',
          box('mnemo', 'Mnémotechnique — « le verbe, le ton, la cible »', 'pin',
            '    <p>Lire une commande comme une phrase : le <strong>verbe</strong> (la commande), le ' +
            '<strong>ton</strong> (les options, avec un tiret), la <strong>cible</strong> (les arguments). ' +
            'pwd = « où suis-je ? », cd = « va à », ls = « montre-moi ».</p>')
        ].join('\n')
      },
      {
        title: 'Créer, copier, déplacer, supprimer',
        html: [
          '<p>La panoplie de manipulation :</p>',
          '<table>\n' +
          '    <tr><th>Commande</th><th>Rôle</th></tr>\n' +
          '    <tr><td><code>mkdir</code></td><td>créer un répertoire</td></tr>\n' +
          '    <tr><td><code>rmdir</code></td><td>supprimer un répertoire</td></tr>\n' +
          '    <tr><td><code>touch</code></td><td>changer la date de modification d’un fichier — et créer un fichier vide</td></tr>\n' +
          '    <tr><td><code>cp</code></td><td>copier un fichier ou un répertoire</td></tr>\n' +
          '    <tr><td><code>mv</code></td><td>renommer ou déplacer un fichier/repertoire en une seule opération</td></tr>\n' +
          '    <tr><td><code>rm</code></td><td>supprimer un fichier ou un répertoire</td></tr>\n' +
          '    <tr><td><code>cat</code></td><td>afficher le contenu d’un fichier</td></tr>\n' +
          '    <tr><td><code>echo</code></td><td>afficher une ligne — et écrire dans un fichier avec &gt; ou &gt;&gt;</td></tr>\n' +
          '  </table>',
          '<p><code>echo "texte" &gt; fichier</code> <strong>écrase</strong> le contenu ; ' +
          '<code>echo "texte" &gt;&gt; fichier</code> <strong>suffixe</strong> (ajoute à la fin). Et un ' +
          'avertissement du cours qui ne se négocie pas : <code>rm</code> avec <code>-f</code> ou ' +
          '<code>-rf</code> peut endommager, voire supprimer tout le système de fichiers, de manière ' +
          '<strong>irréversible</strong>.</p>',
          box('pitfall', 'Piège — le > et le >>', 'warning',
            '    <p>Un seul chevron &gt; écrase tout le fichier ; deux chevrons &gt;&gt; ajoutent à la fin. ' +
            'Confondre les deux, c’est perdre un fichier de configuration en une commande. En cas de doute, ' +
            'relire la ligne avant de valider.</p>'),
          box('tech', 'Lire un gros fichier : man, more, head, tail', 'terminal',
            '    <p><code>man commande</code> affiche le manuel de n’importe quelle commande (essayer ' +
            '<code>man ls</code>). <code>more</code> montre un fichier page à page, <code>head</code> en ' +
            'montre le début (10 premières lignes par défaut), <code>tail</code> la fin (10 dernières ' +
            'lignes par défaut).</p>')
        ].join('\n')
      },
      {
        title: 'Les liens symboliques',
        html: [
          '<p>La commande <code>ln</code> crée un <strong>lien matériel</strong> ou <strong>symbolique</strong> ' +
          '(raccourci) vers un fichier ou un répertoire. L’option <code>-s</code> (voir <code>man ln</code>) ' +
          'crée le lien symbolique :</p>',
          '<pre><code>echo "contenu" &gt; fichiersource\n' +
          'ln -s fichiersource fichiercible\n' +
          'cat fichiercible          → contenu\n' +
          'echo "contenu2" &gt;&gt; fichiersource\n' +
          'cat fichiercible          → contenu\n' +
          '                            contenu2</code></pre>',
          '<p><code>fichiercible</code> n’est <strong>pas un fichier stocké physiquement</strong> sur le ' +
          'disque : c’est juste un lien vers <code>fichiersource</code>. Toute modification de la source se ' +
          'lit à travers la cible — c’est exactement ce que simule l’exercice « liens symboliques » de ' +
          'l’atelier, en suivant la chaîne de liens jusqu’au fichier réel.</p>'
        ].join('\n')
      },
      {
        title: 'find : chercher selon tous les critères',
        html: [
          '<p>La commande <code>find</code> cherche un fichier sous Linux. Une forme fréquente est :</p>',
          '<pre><code>find répertoire critères</code></pre>',
          '<p>Le répertoire est le chemin où la recherche s’exécute ; sans chemin explicite, GNU find ' +
          'utilise le répertoire courant. Les critères affinent la recherche. ' +
          'Les options les plus utilisées :</p>',
          '<table>\n' +
          '    <tr><th>Critère</th><th>Filtre</th></tr>\n' +
          '    <tr><td><code>-name</code></td><td>par rapport au nom du fichier</td></tr>\n' +
          '    <tr><td><code>-type</code></td><td>par rapport au type du fichier</td></tr>\n' +
          '    <tr><td><code>-size</code></td><td>par rapport à la taille du fichier</td></tr>\n' +
          '    <tr><td><code>-ctime</code> / <code>-atime</code> / <code>-mtime</code></td><td>dernier changement d’état de l’inode / dernier accès / dernière modification du contenu</td></tr>\n' +
          '    <tr><td><code>-user</code> / <code>-group</code></td><td>propriétaire / groupe du fichier</td></tr>\n' +
          '    <tr><td><code>-perm</code></td><td>permissions du fichier</td></tr>\n' +
          '  </table>',
          '<p>Par exemple, <code>chmod</code> peut modifier l’état de l’inode et donc le ctime sans changer ' +
          'le contenu ni son mtime. Le ctime n’est pas la date de création.</p>',
          '<p>Les exercices du cours de TP s’y entraînent : créer <code>fichier1</code>, <code>fichier2</code> ' +
          'et <code>testfichier1</code> dans <code>/tmp</code> puis trouver ceux qui commencent par « fich » ' +
          '(<code>find /tmp -name "fich*"</code>), trouver ceux qui commencent par « fich » ou « test », ' +
          'trouver tous les fichiers (<code>find /tmp -type f</code>). À la maison, l’atelier rejoue ces ' +
          'filtres en Bash sur une arborescence simulée.</p>'
        ].join('\n')
      },
      {
        title: 'Motifs Bash, unités binaires et /etc/passwd pour l’atelier',
        html: [
          '<p>Les exercices de fin de chapitre simulent ces opérations en Bash sans toucher au disque réel. ' +
          'Quatre réflexes permettent de les aborder sans bloquer sur la syntaxe :</p>',
          '<ul>\n' +
          '    <li><strong>Découper un chemin ou un champ sans boucle</strong> : en Bash, ' +
          '<code>${chemin##*/}</code> retire tout jusqu’au dernier <code>/</code> (comme <code>basename</code>), ' +
          '<code>${motif%%:*}</code> extrait ce qui précède <code>:</code> et <code>${motif#*:}</code> ce qui suit.</li>\n' +
          '    <li><strong>Lire plusieurs champs séparés par <code>:</code></strong> : un fichier comme ' +
          '<code>/etc/passwd</code> range les comptes sur le modèle <code>login:UID:GID:shell</code>. ' +
          'L’idiome <code>IFS=":" read -r login uid gid shell &lt;&lt;&lt; "$ligne"</code> sépare directement les quatre variables.</li>\n' +
          '    <li><strong>Convention des comptes sous Debian</strong> : les comptes système ont un <code>UID &lt; 1000</code> ' +
          '(ex. <code>root</code> à 0) et les comptes utilisateurs humains commencent à <code>UID ≥ 1000</code>.</li>\n' +
          '    <li><strong>Unités binaires et zéros initiaux</strong> : dans les calculs de taille de l’atelier, ' +
          '<code>1 K = 1024</code> octets (1 Kio) et <code>1 M = 1048576</code> octets (1 Mio, à ne pas confondre avec le kilo décimal à 1000). ' +
          'Si un entier peut commencer par <code>0</code> (ex. <code>08</code>), écrire <code>$((10#$n))</code> force la base 10 et évite l’erreur octale.</li>\n' +
          '  </ul>',
          '<pre><code># Extraire nom de base et décoder une ligne passwd :\n' +
          'chemin="/var/log/syslog"\n' +
          'base="${chemin##*/}"     # → syslog\n' +
          'IFS=":" read -r login uid gid shell &lt;&lt;&lt; "alice:1000:1000:/bin/bash"</code></pre>'
        ].join('\n')
      }
    ],

    questions: [
      { stem: 'Dans ls -a /home, quelle forme fréquente de commande est illustrée ?', opts: ['COMMANDE OPTIONS ARGUMENTS', 'OPTIONS ARGUMENTS COMMANDE', 'ARGUMENTS COMMANDE OPTIONS'], correct: 0, exp: 'Ici, ls est la commande, -a une option et /home un argument ; l’ordre et les éléments requis varient selon la commande.' },
      { stem: 'Que fait pwd ?', opts: ['Change de répertoire', 'Affiche l’emplacement courant', 'Liste les fichiers'], correct: 1, exp: 'pwd (print working directory) affiche l’emplacement où l’on se situe dans la hiérarchie.' },
      { stem: 'Quelle commande crée un fichier vide ?', opts: ['mkdir', 'cat', 'touch'], correct: 2, exp: 'touch change la date de modification d’un fichier — et le crée vide s’il n’existe pas.' },
      { stem: 'echo "x" > f et echo "x" >> f : quelle différence ?', opts: ['> écrase, >> ajoute à la fin', 'Aucune', '> ajoute, >> écrase'], correct: 0, exp: 'Un chevron écrase le contenu, deux chevrons suffisent au fichier.' },
      { stem: 'Que fait mv fichier3 /home/fichier4 ?', opts: ["Copie fichier3 vers /home en laissant l’original en place","Supprime fichier3 du répertoire courant","Renomme et déplace fichier3 en /home/fichier4 en une seule fois"], correct: 2, exp: 'mv renomme ou déplace : renommer est un déplacement dans le même répertoire.' },
      { stem: 'Pourquoi rm -rf est-elle dangereuse ?', opts: ["Elle est lente et consomme beaucoup de ressources","Elle peut supprimer tout le système de fichiers, irréversiblement","Elle chiffre définitivement les fichiers supprimés"], correct: 1, exp: 'Le cours l’avertit : avec -f ou -rf, rm peut endommager voire détruire le système de fichiers sans retour.' },
      { stem: 'Quelle option de ln crée un lien symbolique ?', opts: ['-a', '-s', '-l'], correct: 1, exp: 'ln -s crée un lien symbolique (raccourci) au lieu d’un lien physique ; c’est documenté dans man ln.' },
      { stem: 'Après modification de la source, que voit-on via le lien symbolique ?', opts: ['Le contenu mis à jour de la source', 'L’ancien contenu', 'Une erreur'], correct: 0, exp: 'La cible n’est pas un fichier stocké : elle pointe vers la source et reflète son contenu courant.' },
      { stem: 'Que fait find /tmp -type f ?', opts: ['Liste les répertoires de /tmp', 'Vide /tmp', 'Trouve tous les fichiers de /tmp'], correct: 2, exp: '-type f filtre sur les fichiers ordinaires ; sans critère, find listerait tout.' },
      { stem: 'Quel critère de find filtre par propriétaire ?', opts: ['-name', '-perm', '-user'], correct: 2, exp: '-user filtre par propriétaire (-group par groupe, -perm par permissions).' }
    ],

    pitfalls: [
      '<strong>Confondre cd et pwd</strong> : l’un déplace, l’autre affiche.',
      '<strong>Chevron unique par habitude</strong> : > écrase un fichier existant sans avertissement.',
      '<strong>Supprimer avec rm sans réfléchir</strong> : -f / -rf sont irréversibles.',
      '<strong>Ln sans -s attendu symbolique</strong> : sans option, ln crée un lien physique.',
      '<strong>find sans répertoire</strong> : GNU find cherche dans le répertoire courant ; vérifiez le point de départ souhaité.'
    ],

    methodTitle: 'Construire une ligne de commande fiable',
    method: [
      '<strong>Nommer l’intention</strong> : chercher, créer, copier, déplacer, supprimer, afficher.',
      '<strong>Choisir le verbe</strong> (la commande) avant les options : find, touch, cp, mv, rm, cat.',
      '<strong>Ajouter les options</strong> qui affinent : -a pour les cachés, -s pour un lien symbolique.',
      '<strong>Cibler précisément</strong> : chemin absolu quand le contexte change, relatif sinon.',
      '<strong>Relire avant de valider</strong> — surtout si la ligne contient rm ou &gt;.'
    ],

    summary: [
      'Forme fréquente COMMANDE OPTIONS ARGUMENTS : ls -a /home ; la syntaxe varie selon la commande.',
      'pwd affiche, cd déplace, ls liste ; mkdir/rmdir et touch gèrent répertoires et fichiers vides.',
      'cp copie, mv renomme/déplace, rm supprime — -f/-rf sont irréversibles.',
      'echo avec &gt; écrase, avec &gt;&gt; il ajoute ; cat, more, head, tail lisent ; man documente tout.',
      'ln -s crée un lien symbolique ; find répertoire critères cherche par -name, -type, -size, -user, -perm ; sans chemin, GNU find part de .'
    ],

    checklist: [
      'Je décompose une commande en commande, options, arguments.',
      'Je crée, copie, déplace, supprime sans ambiguïté (touch, cp, mv, rm).',
      'Je crée un lien symbolique et j’explique ce qu’il reflète.',
      'Je construis une recherche find avec les critères -name, -type, -size, -user.'
    ],

    notions: ['commande', 'option', 'argument', 'répertoire courant', 'lien symbolique', 'find', 'critère', 'redirection', 'manuel'],

    mastery: [
      { cls: 'low', text: '&lt; 50 % — Refaites le tableau des commandes avec un exemple par ligne.' },
      { cls: 'mid', text: '50–69 % — Entraînez-vous à écrire les commandes des exercices find du TP.' },
      { cls: 'good', text: '70–94 % — Solide : décris ce que voit cat fichiercible après chaque modification.' },
      { cls: 'top', text: '≥ 95 % — Maîtrise : passe au chapitre 4, la installation de Debian 12.' }
    ],

    flashcards: [
      { q: 'Forme fréquente d’une commande Unix ?', a: 'COMMANDE OPTIONS ARGUMENTS — ex. ls -a /home. La syntaxe dépend cependant de la commande.' },
      { q: 'touch, cp, mv, rm : rôles ?', a: 'touch : créer (ou dater) un fichier ; cp : copier ; mv : renommer/déplacer ; rm : supprimer (-rf irréversible).' },
      { q: '> et >> avec echo ?', a: '> écrase le contenu du fichier ; >> ajoute (suffixe) à la fin.' },
      { q: 'Comment fonctionne ln -s ?', a: 'Il crée un lien symbolique, raccourci qui n’est pas stocké physiquement : il reflète toujours le contenu courant de la source.' },
      { q: 'Syntaxe et critères de find ?', a: 'GNU find répertoire critères ; sans chemin, il part du répertoire courant. -ctime désigne le changement d’état de l’inode, pas la création.' }
    ]
  }
];
