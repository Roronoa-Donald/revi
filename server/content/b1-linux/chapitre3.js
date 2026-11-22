'use strict';

/**
 * Chapitre 3 de « Linux B1 » au gabarit V2 (Vague 2).
 * Matière : l'ancien chapitre 3 (faits conservés : COMMANDE OPTIONS ARGUMENTS, touch / cp / mv / rm, > et >>, ln -s, find et ses critères),
 * restructurée en blocs (analogie, exemple résolu, piège sourcé, mnémonique). Ajouts : ls -a, cp -r et rm -r, les liens physiques
 * (annoncés par le chapitre 2), le rôle des guillemets autour des jokers de find.
 * Les leçons historiques que les ateliers lx-c2-e3 et lx-c3-e1..e3 supposent (liens, find et ses critères, motifs Bash) ont été
 * déplacées telles quelles dans les sections du chapitre 6 (chapitres-4-6.js), avec ces ateliers.
 * Contrat des champs : en-tête de scripts/chapter-template.js ; registre : server/content/b1-linux/notions.json.
 * Les exercices sont définis UNE fois, dans ./chapitre3-exercices.js (contrat + catalogue).
 */

const exercises = require('./chapitre3-exercices');

const chapter = {
  template: 2,
  n: 3,
  title: 'Commandes de base : trouver, manipuler, chercher',
  short: 'Commandes',
  toc: 'Syntaxe d’une commande et manuel, créer, copier, déplacer et supprimer, lire et écrire dans un fichier, liens physiques et symboliques, find et ses critères.',
  time: '≈ 2 h 30 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Le serveur du stage est ouvert, le prompt attend. Vous savez où vous êtes et comment aller ailleurs ; il faut maintenant <strong>agir</strong> : ' +
      'créer un dossier pour un projet, copier un fichier avant de le modifier, renommer, supprimer ce qui ne sert plus, noter une information dans un fichier, ' +
      'retrouver un document dont on a oublié l’emplacement. Chaque action est une commande, et toutes se lisent de la même façon.</p>' +
      '<p>Ce chapitre s’appuie sur ce que les chapitres 1 et 2 vous ont appris dans le terminal : <code>pwd</code> et <code>ls</code> pour vous repérer, <code>cd</code> et les chemins pour vous déplacer, ' +
      'l’inode pour comprendre ce qu’est un nom de fichier.</p>',
    prereqs: [
      { ref: 'Ch.1 §7', notion: 'cmd.ls', text: '<code>ls</code> liste le contenu du dossier où vous êtes : on s’en sert pour vérifier chaque création, copie ou suppression.' },
      { ref: 'Ch.1 §7', notion: 'cmd.echo', text: '<code>echo</code> répète le texte qui le suit : au bloc 3, on envoie ce texte dans un fichier au lieu de l’afficher.' },
      { ref: 'Ch.2 §4', notion: 'cmd.cd', text: '<code>cd</code> change le dossier courant : on le combine avec les commandes de ce chapitre.' },
      { ref: 'Ch.2 §4', notion: 'concept.chemin-relatif', text: 'Un chemin relatif se lit depuis le dossier courant, <code>..</code> désignant le parent : on en écrit dans presque chaque commande.' },
      { ref: 'Ch.2 §5', notion: 'concept.inode', text: 'L’inode porte les métadonnées d’un fichier, le répertoire associe un nom à un inode : cela explique la différence entre les deux sortes de liens (bloc 4).' }
    ]
  },

  objectives: [
    { text: '<strong>décomposer</strong> une commande en commande, options et arguments, <strong>consulter</strong> le manuel avec <code>man</code> et <strong>afficher</strong> les fichiers cachés avec <code>ls -a</code> ;', covers: ['q1', 'q2', 'q3', 'lx-c3-e4'] },
    { text: '<strong>créer</strong>, <strong>copier</strong>, <strong>déplacer</strong> et <strong>supprimer</strong> fichiers et dossiers (<code>mkdir</code>, <code>touch</code>, <code>cp -r</code>, <code>mv</code>, <code>rm -r</code>) en mesurant le risque de chaque suppression ;', covers: ['q4', 'q5', 'q6', 'q7', 'lx-c3-e5', 'lx-c3-e6', 'lx-c3-e7', 'lx-c3-e8'] },
    { text: '<strong>lire</strong> un fichier (<code>cat</code>, <code>head</code>, <code>tail</code>, <code>more</code>) et <strong>y écrire</strong> avec les redirections <code>&gt;</code> et <code>&gt;&gt;</code> ;', covers: ['q8', 'q9', 'lx-c3-e9', 'lx-c3-e10'] },
    { text: '<strong>distinguer</strong> un lien physique d’un lien symbolique, et <strong>créer</strong> un lien symbolique avec <code>ln -s</code> ;', covers: ['q10', 'q11', 'q12', 'lx-c3-e11', 'lx-c3-e12', 'lx-c3-e15'] },
    { text: '<strong>chercher</strong> des fichiers avec <code>find</code> selon leur nom ou leur nature, puis <strong>agir</strong> sur le résultat.', covers: ['q13', 'q14', 'q15', 'lx-c3-e13', 'lx-c3-e14'] }
  ],

  blocks: [
    {
      title: 'La syntaxe d’une commande, le manuel et les fichiers cachés',
      notions: ['concept.syntaxe-commande', 'cmd.man', 'opt.ls-a'],
      explanation:
        '<p>Tout passe par des <strong>commandes</strong> tapées dans le terminal. La <strong>syntaxe d’une commande</strong> suit une forme fréquente, lue de gauche à droite : ' +
        '<code>COMMANDE OPTIONS ARGUMENTS</code>. La <strong>commande</strong> est le premier mot : ce que l’on demande de faire. Les <strong>options</strong> modifient son comportement ' +
        'et commencent par un tiret. Les <strong>arguments</strong> désignent ce sur quoi elle agit (un fichier, un dossier). La syntaxe varie selon la commande : certaines exigent des arguments, ' +
        'd’autres n’en prennent pas, et les options sont presque toujours facultatives.</p>' +
        '<pre>COMMANDE  OPTIONS  ARGUMENTS\nls        -a       /tmp\n│         │        └── sur quoi : le dossier à lister\n│         └── comment : inclure les fichiers cachés\n└── quoi : lister</pre>' +
        '<p>Pour connaître les options d’une commande, on ouvre son <strong>manuel</strong> : <code>man ls</code>. On le fait défiler avec les flèches ou la barre d’espace ; la touche <code>q</code> le ferme.</p>' +
        '<p>Un <strong>fichier caché</strong> est un fichier dont le nom commence par un point (<code>.bashrc</code>, par exemple). <code>ls</code> ne les affiche pas ; l’option <code>-a</code> (« all ») les ajoute, ' +
        'ainsi que <code>.</code> (le dossier courant) et <code>..</code> (son parent), que le chapitre 2 vous a présentés :</p>' +
        '<pre>awa@debian:~$ ls\ncours notes.txt photos\nawa@debian:~$ ls -a\n. .. .bashrc cours notes.txt photos</pre>',
      analogy:
        'une phrase. La commande est le <strong>verbe</strong> (« lister »), l’option est l’<strong>adverbe</strong> qui précise la manière (« en incluant tout »), l’argument est le <strong>complément</strong> ' +
        '(« dans ce dossier »). Le manuel est le dictionnaire : on l’ouvre quand on ne connaît pas un adverbe.',
      worked: {
        title: 'décomposer ls -a /tmp',
        steps: [
          { label: 'Repérer le verbe', before: 'ls -a /tmp', after: 'ls : lister le contenu d’un dossier' },
          { label: 'Repérer l’option', before: '-a', after: 'commence par un tiret : inclure aussi les fichiers cachés' },
          { label: 'Repérer l’argument', before: '/tmp', after: 'le dossier à lister, au lieu du dossier courant' }
        ]
      },
      pitfall: {
        symptom: '« Mon fichier <code>.gitconfig</code> a disparu » : <code>ls</code> n’affiche pas les noms qui commencent par un point, et l’élève en conclut que le fichier n’existe pas.',
        correction: 'Par défaut, <code>ls</code> masque les fichiers cachés. <code>ls -a</code> les montre, avec <code>.</code> et <code>..</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves ; comportement vérifiable dans le terminal simulé du cours'
      },
      mnemonic:
        'Lire une commande comme une phrase : le <strong>verbe</strong> (la commande), le <strong>ton</strong> (les options, avec un tiret), la <strong>cible</strong> (les arguments). ' +
        'Et <strong>a</strong> comme <strong>a</strong>ll : <code>ls -a</code> montre tout, même ce qui est caché.',
      practice: ['lx-c3-e4']
    },
    {
      title: 'Créer, copier, déplacer, supprimer',
      notions: ['cmd.mkdir', 'cmd.rmdir', 'cmd.touch', 'cmd.cp', 'opt.cp-r', 'cmd.mv', 'cmd.rm', 'opt.rm-r', 'opt.rm-f'],
      explanation:
        '<p>Six commandes couvrent la manipulation de base :</p>' +
        '<table>\n' +
        '    <tr><th>Commande</th><th>Rôle</th></tr>\n' +
        '    <tr><td><code>mkdir nom</code></td><td>créer un dossier</td></tr>\n' +
        '    <tr><td><code>rmdir nom</code></td><td>supprimer un dossier <strong>vide</strong></td></tr>\n' +
        '    <tr><td><code>touch nom</code></td><td>créer un fichier vide s’il n’existe pas ; sinon, mettre à jour sa date de modification (le contenu ne change pas). Plusieurs noms à la suite sont acceptés</td></tr>\n' +
        '    <tr><td><code>cp source destination</code></td><td>copier un fichier ; <code>cp -r</code> pour un dossier avec tout son contenu</td></tr>\n' +
        '    <tr><td><code>mv source destination</code></td><td>déplacer <strong>ou renommer</strong> : c’est la même opération</td></tr>\n' +
        '    <tr><td><code>rm nom</code></td><td>supprimer un fichier ; <code>rm -r</code> pour un dossier avec son contenu</td></tr>\n' +
        '  </table>' +
        '<p>Avec <code>cp</code> et <code>mv</code>, le <strong>dernier</strong> argument est la destination. Si c’est un dossier existant, la source y est placée ; sinon, c’est le nouveau nom. ' +
        'Par défaut, une destination qui existe déjà est <strong>remplacée sans avertissement</strong>.</p>' +
        '<p>Il n’y a <strong>pas de corbeille</strong> en ligne de commande : <code>rm</code> supprime tout de suite, sans retour possible. L’option <code>-f</code> (« force ») supprime sans poser de question ni se plaindre d’un fichier absent ; ' +
        'combinée à <code>-r</code> (<code>rm -rf</code>), elle supprime tout un dossier d’un coup : une faute de frappe sur le chemin, un dossier système visé, et les données sont perdues, voire la machine inutilisable. ' +
        'Avant de valider une ligne qui contient <code>rm</code>, relisez-la.</p>',
      analogy:
        'un bureau. <code>mkdir</code> : poser une chemise vide. <code>touch</code> : y glisser une feuille blanche. <code>cp</code> : passer la feuille au photocopieur (deux exemplaires). ' +
        '<code>mv</code> : changer la feuille de chemise, ou réécrire son titre. <code>rm</code> : la <strong>broyeuse</strong>, sans corbeille de secours.',
      worked: {
        title: 'ranger un rapport avant de le retravailler',
        steps: [
          { label: 'Créer un dossier', before: 'rapport.txt', after: 'mkdir rendus : rapport.txt et rendus' },
          { label: 'Copier dans le dossier', before: 'cp rapport.txt rendus', after: 'rapport.txt et rendus/rapport.txt : deux exemplaires' },
          { label: 'Renommer l’original', before: 'mv rapport.txt rapport-final.txt', after: 'rapport-final.txt et rendus/rapport.txt : l’ancien nom a disparu' }
        ]
      },
      pitfall: {
        symptom: 'Copier un dossier avec <code>cp</code> seul : le terminal répond <code>cp: -r non spécifié ; omission du répertoire</code> et rien n’est copié.',
        correction: 'Un dossier se copie avec l’option <code>-r</code> (récursif) : <code>cp -r projet sauvegarde</code>. De même, <code>rm</code> seul refuse un dossier : <code>rm -r</code> le supprime avec son contenu, <code>rmdir</code> seulement s’il est vide.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves ; message vérifié dans le terminal simulé du cours'
      },
      mnemonic:
        '<strong>cp</strong> = copy, <strong>mv</strong> = move, <strong>rm</strong> = remove : <code>cp source destination</code>, comme on dit « de ceci vers cela ». ' +
        'Un dossier et son contenu : toujours <strong>-r</strong> (récursif). Et devant un <code>rm</code> : « pas de corbeille, je relis ».',
      practice: ['lx-c3-e5', 'lx-c3-e6', 'lx-c3-e7', 'lx-c3-e8']
    },
    {
      title: 'Lire un fichier et y écrire : cat, head, tail, more, > et >>',
      notions: ['cmd.cat', 'cmd.head', 'cmd.tail', 'cmd.more', 'construct.redirect'],
      explanation:
        '<p>Pour <strong>lire</strong> un fichier texte : <code>cat fichier</code> affiche tout le contenu d’un coup ; <code>head fichier</code> montre le début (dix premières lignes par défaut) ; ' +
        '<code>tail fichier</code> montre la fin (dix dernières lignes par défaut) ; <code>more fichier</code> affiche page par page (espace pour la page suivante, <code>q</code> pour quitter).</p>' +
        '<p>Pour <strong>écrire</strong>, on redirige le résultat d’une commande vers un fichier au lieu de l’afficher. <code>echo "texte" &gt; fichier</code> met le texte dans le fichier : il est créé s’il n’existe pas, ' +
        'et <strong>écrasé</strong> s’il existe. <code>echo "texte" &gt;&gt; fichier</code> <strong>ajoute</strong> le texte à la fin, sans toucher au reste. La redirection fonctionne avec toute commande qui affiche un résultat.</p>' +
        '<pre>awa@debian:~$ echo "lundi : cours" &gt; agenda.txt\nawa@debian:~$ echo "mardi : TP" &gt;&gt; agenda.txt\nawa@debian:~$ cat agenda.txt\nlundi : cours\nmardi : TP\nawa@debian:~$ echo "mercredi : repos" &gt; agenda.txt\nawa@debian:~$ cat agenda.txt\nmercredi : repos</pre>',
      analogy:
        'un cahier. Un chevron (&gt;) : on <strong>arrache les pages</strong> et on écrit sur un cahier neuf. Deux chevrons (&gt;&gt;) : on écrit à la suite, sur la <strong>première page libre</strong>. ' +
        '<code>cat</code> : relire tout le cahier ; <code>head</code> et <code>tail</code> : ouvrir au début ou à la fin.',
      worked: {
        title: 'tenir un agenda',
        steps: [
          { label: 'Créer avec >', before: 'agenda.txt n’existe pas', after: 'echo "lundi : cours" > agenda.txt : une ligne' },
          { label: 'Ajouter avec >>', before: 'une ligne : lundi', after: 'echo "mardi : TP" >> agenda.txt : lundi, puis mardi' },
          { label: 'Écraser par erreur avec >', before: 'lundi, puis mardi', after: 'echo "mercredi" > agenda.txt : mercredi seulement, le reste est perdu' }
        ]
      },
      pitfall: {
        symptom: 'Un seul chevron par habitude : <code>echo "ligne" &gt; fichier</code> vide le fichier existant sans rien demander.',
        correction: '<code>&gt;</code> écrase, <code>&gt;&gt;</code> ajoute. Sur un fichier à conserver (une configuration, par exemple), relisez la ligne avant de valider, et vérifiez avec <code>cat</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves ; comportement vérifiable dans le terminal simulé du cours'
      },
      mnemonic:
        'Un chevron = <strong>un seul fichier de contenu</strong>, le dernier écrit ; deux chevrons = <strong>on ajoute</strong> : l’ancien reste et le nouveau s’ajoute à la fin. Un chevron remplace (on repart de zéro), deux chevrons ajoutent (on garde ce qu’il y a). ' +
        '<strong>head</strong> = la tête (le début), <strong>tail</strong> = la queue (la fin).',
      practice: ['lx-c3-e9', 'lx-c3-e10']
    },
    {
      title: 'Les liens : physiques et symboliques',
      notions: ['cmd.ln', 'opt.ln-s', 'concept.lien-physique', 'concept.lien-symbolique'],
      explanation:
        '<p>Le chapitre 2 l’a montré : un nom de fichier est une entrée de répertoire associée à un inode. La commande <code>ln</code> crée un nouveau nom de deux façons.</p>' +
        '<p>Un <strong>lien physique</strong>, créé par <code>ln cible nom</code>, est un <strong>second nom pour le même inode</strong> : les deux noms sont à égalité, il n’y a pas d’« original ». Supprimer l’un des noms laisse l’autre intact, ' +
        'et le contenu n’est libéré que lorsque le dernier nom disparaît. Un lien physique ne peut pas sortir de la partition (il partage l’inode) et ne s’applique pas à un dossier.</p>' +
        '<p>Un <strong>lien symbolique</strong>, créé par <code>ln -s cible nom</code>, est un petit fichier spécial qui <strong>contient le chemin de la cible</strong>. Lire le lien, c’est lire la cible : toute modification de la cible se voit à travers le lien. ' +
        'Si la cible est supprimée ou renommée, le lien reste mais ne mène plus nulle part (on dit qu’il est <strong>cassé</strong>). Il peut viser un dossier ou un autre système de fichiers. ' +
        'L’ordre est celui de <code>cp</code> : la <strong>cible d’abord</strong>, le nom du lien ensuite.</p>' +
        '<pre>awa@debian:~$ echo "fiche v1" &gt; fiche.txt\nawa@debian:~$ ln -s fiche.txt signet\nawa@debian:~$ echo "fiche v2" &gt;&gt; fiche.txt\nawa@debian:~$ cat signet\nfiche v1\nfiche v2</pre>',
      analogy:
        'la bibliothèque du chapitre 2. Le <strong>lien physique</strong> est un second titre au catalogue qui renvoie à la même cote : un seul livre, deux titres. ' +
        'Le <strong>lien symbolique</strong> est une fiche de renvoi : « voir rayon 4, étagère 2 ». Si l’on déplace le livre, la fiche renvoie dans le vide.',
      worked: {
        title: 'un raccourci vers une fiche',
        steps: [
          { label: 'Créer la cible', before: 'fiche.txt n’existe pas', after: 'fiche.txt contient « fiche v1 »' },
          { label: 'Créer le lien', before: 'ln -s fiche.txt signet', after: 'signet est un lien symbolique qui contient le chemin fiche.txt' },
          { label: 'Modifier la cible', before: 'echo "fiche v2" >> fiche.txt', after: 'cat signet montre les deux lignes : le lien suit la cible' },
          { label: 'Renommer la cible', before: 'mv fiche.txt fiche-v2.txt', after: 'cat signet échoue : le chemin fiche.txt n’existe plus, le lien est cassé' }
        ]
      },
      pitfall: {
        symptom: 'Depuis <code>/home/awa</code>, <code>ln -s rapport.txt /tmp/lien</code> crée le lien, mais <code>cat /tmp/lien</code> répond « Aucun fichier ou dossier de ce type » alors que <code>rapport.txt</code> existe.',
        correction: 'Une cible écrite <strong>sans barre oblique initiale</strong> est lue depuis le <strong>dossier où se trouve le lien</strong> (ici <code>/tmp</code>), pas depuis le dossier où l’on tape la commande. Écrivez la cible en absolu, <code>ln -s /home/awa/rapport.txt /tmp/lien</code>, ou en relatif depuis le dossier du lien.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves ; comportement vérifié dans le terminal simulé du cours'
      },
      mnemonic:
        '<strong>-s</strong> comme <strong>s</strong>ymbolique ; sans <code>-s</code>, c’est un lien physique. <code>ln -s CIBLE NOM</code> : on dit d’abord <em>vers quoi</em> on pointe, puis <em>comment on appelle</em> le raccourci. ' +
        'Un lien symbolique est un <strong>chemin</strong> : si le chemin ne mène plus à rien, le lien est cassé.',
      practice: ['lx-c3-e11', 'lx-c3-e12']
    },
    {
      title: 'find : chercher par nom et par type',
      notions: ['cmd.find', 'opt.find-name', 'opt.find-type', 'concept.joker'],
      explanation:
        '<p>La commande <code>find</code> cherche des fichiers dans une arborescence. Sa forme usuelle est <code>find chemin critères</code> : le <strong>chemin</strong> est le dossier où la recherche commence ; ' +
        'sans chemin explicite, GNU find part du répertoire courant. Elle descend dans tous les sous-dossiers et affiche, une par ligne, les entrées qui satisfont <strong>tous</strong> les critères.</p>' +
        '<p>Deux critères suffisent pour commencer. <code>-name "motif"</code> filtre sur le <strong>nom</strong> (majuscules et minuscules comptent). Dans le motif, le <strong>joker</strong> <code>*</code> remplace n’importe quelle suite de caractères ' +
        'et <code>?</code> un seul caractère : <code>"*.pdf"</code> retient les noms qui finissent par <code>.pdf</code>. <code>-type</code> filtre sur la <strong>nature</strong> : <code>f</code> fichier ordinaire, <code>d</code> dossier, <code>l</code> lien symbolique. ' +
        'D’autres critères existent (<code>-size</code>, <code>-user</code>…) : <code>man find</code> les décrit.</p>' +
        '<p><strong>Mettez le motif entre guillemets.</strong> Sans eux, s’il y a des fichiers <code>.pdf</code> dans le dossier courant, c’est le shell qui développe <code>*.pdf</code> en la liste de ces fichiers <em>avant</em> de lancer find, qui ne reçoit alors plus le motif.</p>' +
        '<pre>awa@debian:~$ find cours -type d\ncours\ncours/linux\nawa@debian:~$ find cours -name "*.txt"\ncours/linux/tp1.txt</pre>' +
        '<p>Sur une vraie machine, l’ordre des lignes est celui du disque et peut varier ; le terminal simulé du cours les trie par ordre alphabétique.</p>',
      analogy:
        'un agent de sécurité qui fouille un immeuble étage par étage. Vous lui donnez le <strong>point de départ</strong> (le chemin) et une <strong>description</strong> (le nom, la nature). Il visite chaque pièce, sous-dossiers compris, ' +
        'et vous rapporte les chemins de tout ce qui correspond.',
      worked: {
        title: 'retrouver les PDF d’un dossier de cours',
        steps: [
          { label: 'Choisir le départ', before: 'les PDF sont quelque part dans /home/awa/cours', after: 'find /home/awa/cours' },
          { label: 'Ajouter le critère de nom', before: 'find /home/awa/cours', after: 'find /home/awa/cours -name "*.pdf" : les noms qui finissent par .pdf' },
          { label: 'Protéger le motif', before: '*.pdf sans guillemets', after: 'avec les guillemets, l’étoile arrive à find au lieu d’être développée par le shell' }
        ]
      },
      pitfall: {
        symptom: '<code>find . -name *.pdf</code> sans guillemets : selon le contenu du dossier courant, find échoue avec une erreur sur l’ordre de ses arguments ou ne trouve qu’une partie des fichiers.',
        correction: 'Le shell développe l’étoile avant find : s’il existe déjà des fichiers <code>.pdf</code> dans le dossier courant, find reçoit leurs noms à la place du motif. Écrivez toujours <code>-name "*.pdf"</code>. Le terminal simulé du cours refuse d’ailleurs l’étoile non protégée.',
        source: 'comportement standard du shell (développement des jokers avant l’exécution de la commande) ; fréquence de l’erreur : hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        'find = « <strong>où</strong> chercher, puis <strong>quoi</strong> » : le chemin d’abord, les critères ensuite. <strong>-name</strong> : le nom, entre guillemets ; <strong>-type</strong> : la nature, <strong>f</strong> fichier, <strong>d</strong> dossier, <strong>l</strong> lien.',
      practice: ['lx-c3-e13']
    }
  ],

  memo: {
    items: [
      { term: 'Syntaxe', line: 'COMMANDE OPTIONS ARGUMENTS ; les options commencent par un tiret ; man commande donne le manuel', example: 'man ls' },
      { term: 'Fichiers cachés', line: 'le nom commence par un point ; ls -a les montre, avec . et ..', example: 'ls -a' },
      { term: 'Créer', line: 'mkdir un dossier · touch un fichier vide · rmdir supprime un dossier vide', example: 'mkdir rendus' },
      { term: 'Copier, déplacer', line: 'cp source destination (-r pour un dossier) · mv déplace ou renomme', example: 'cp -r projet copie' },
      { term: 'Supprimer', line: 'pas de corbeille : rm fichier · rm -r dossier · rm -rf = sans question, relire avant', example: 'rm -r essais' },
      { term: 'Lire', line: 'cat tout · head le début · tail la fin · more page par page', example: 'tail messages.log' },
      { term: 'Écrire', line: '> crée ou écrase · >> ajoute à la fin', example: 'echo "texte" >> notes' },
      { term: 'Liens', line: 'ln = lien physique (même inode) · ln -s = lien symbolique (un chemin) ; la cible d’abord', example: 'ln -s cible nom' },
      { term: 'find', line: 'find chemin critères ; -name "motif" (guillemets) · -type f, d ou l', example: 'find . -name "*.txt"' }
    ],
    pitfalls: [
      'ls ne montre pas les fichiers cachés : il faut ls -a.',
      'cp et rm sans -r refusent un dossier.',
      'Un seul chevron écrase le fichier ; deux chevrons ajoutent.',
      'Une cible de lien symbolique relative se lit depuis le dossier du lien, et le lien casse si la cible disparaît ou change de nom.',
      'find -name sans guillemets : le shell développe l’étoile avant find.'
    ]
  },

  questions: [
    {
      stem: 'Dans la ligne « cp -r photos copie », quelle forme fréquente de commande est illustrée ?',
      opts: [
        'COMMANDE OPTIONS ARGUMENTS',
        'OPTIONS ARGUMENTS COMMANDE',
        'ARGUMENTS OPTIONS COMMANDE',
        'OPTIONS COMMANDE ARGUMENTS'
      ],
      answer: 0,
      exp: 'Ici, cp est la commande, -r une option, photos et copie deux arguments ; l’ordre et les éléments requis varient selon la commande.',
      refutations: {
        '1': 'Faux : une ligne commence par la commande, cp ; elle ne se termine pas par elle.',
        '2': 'Faux : les arguments viennent en dernier ; ils ne précèdent ni les options ni la commande.',
        '3': 'Faux : l’option -r suit le nom de la commande, cp, au lieu de le précéder.'
      },
      notions: ['concept.syntaxe-commande']
    },
    {
      stem: 'Quelle commande ouvre le manuel de la commande cp ?',
      opts: [
        'cp man',
        'man cp',
        'help cp',
        'manuel cp'
      ],
      answer: 1,
      exp: 'man suivi du nom de la commande ouvre son manuel ; la touche q le ferme.',
      refutations: {
        '0': 'Faux : cp attend les fichiers à copier ; « cp man » n’ouvre aucun manuel.',
        '2': 'Faux : help est l’aide des commandes internes de bash ; cp est un programme séparé, dont le manuel s’ouvre avec man.',
        '3': 'Faux : la commande du manuel s’appelle man, pas manuel.'
      },
      notions: ['cmd.man']
    },
    {
      stem: 'Un fichier .bashrc existe dans votre dossier personnel, mais ls ne l’affiche pas. Que taper pour le voir dans la liste ?',
      opts: [
        'ls ..',
        'cd .bashrc',
        'ls --cache',
        'ls -a'
      ],
      answer: 3,
      exp: 'ls masque les noms qui commencent par un point ; l’option -a (all) les ajoute à la liste.',
      refutations: {
        '0': 'Faux : « ls .. » liste le dossier parent, pas le dossier où vous êtes.',
        '1': 'Faux : cd entre dans un dossier ; .bashrc est un fichier, et cd ne l’affiche pas.',
        '2': 'Faux : --cache n’est pas une option de ls ; elle est refusée.'
      },
      notions: ['opt.ls-a']
    },
    {
      stem: 'Le dossier photos existe ; sauvegarde n’existe pas encore. Quelle commande crée sauvegarde comme copie complète de photos ?',
      opts: [
        'cp photos sauvegarde',
        'mv photos sauvegarde',
        'cp -r photos sauvegarde',
        'cp -r sauvegarde photos'
      ],
      answer: 2,
      exp: 'cp copie ; l’option -r (récursif) est nécessaire pour un dossier et son contenu. La source vient d’abord, la destination ensuite.',
      refutations: {
        '0': 'Faux : cp seul refuse un dossier (« -r non spécifié ; omission du répertoire »).',
        '1': 'Faux : mv déplace ou renomme : photos disparaîtrait au lieu d’être copié.',
        '3': 'Faux : source et destination sont inversées ; sauvegarde n’existe pas, il n’y a rien à copier.'
      },
      notions: ['cmd.cp', 'opt.cp-r']
    },
    {
      stem: 'Que fait « mv brouillon.txt final.txt » quand les deux noms sont dans le même dossier et que final.txt n’existe pas encore ?',
      opts: [
        'Il copie brouillon.txt sous le nom final.txt et garde les deux',
        'Il renomme brouillon.txt en final.txt : l’ancien nom disparaît',
        'Il crée final.txt comme lien vers brouillon.txt',
        'Il échoue : mv ne sert qu’à changer de dossier'
      ],
      answer: 1,
      exp: 'Renommer, c’est déplacer vers un autre nom dans le même dossier : mv fait les deux.',
      refutations: {
        '0': 'Faux : copier est le rôle de cp ; avec mv, l’ancien nom n’existe plus.',
        '2': 'Faux : créer un lien est le rôle de ln ; mv ne laisse rien derrière lui.',
        '3': 'Faux : mv sert aussi à renommer, puisque renommer revient à déplacer vers un autre nom.'
      },
      notions: ['cmd.mv']
    },
    {
      stem: 'Pourquoi faut-il être prudent avant de taper rm ?',
      opts: [
        'Il n’existe pas de corbeille : la suppression est immédiate',
        'Le fichier part dans une corbeille d’où on peut le restaurer',
        'rm ne supprime que les dossiers vides, jamais les fichiers',
        'rm rend le fichier illisible mais ne le supprime pas'
      ],
      answer: 0,
      exp: 'rm supprime tout de suite ; aucune commande du cours ne restaure un fichier supprimé. D’où le réflexe de relire la ligne avant de la valider.',
      refutations: {
        '1': 'Faux : rm ne passe pas par une corbeille ; la suppression est immédiate.',
        '2': 'Faux : le rôle de rm est de supprimer les fichiers ; seul rmdir est limité aux dossiers vides.',
        '3': 'Faux : rm supprime le nom du fichier, il ne le rend pas illisible en le laissant en place.'
      },
      notions: ['cmd.rm']
    },
    {
      stem: 'Le dossier essais contient encore des fichiers. Quelle commande le supprime avec son contenu ?',
      opts: [
        'rmdir essais',
        'rm essais',
        'rm -r essais',
        'mv essais'
      ],
      answer: 2,
      exp: 'rm -r supprime le dossier et tout ce qu’il contient ; rmdir exige un dossier vide, rm seul refuse un dossier.',
      refutations: {
        '0': 'Faux : rmdir ne supprime qu’un dossier vide ; il échoue tant que essais contient des fichiers.',
        '1': 'Faux : rm sans -r refuse de supprimer un dossier (« est un dossier »).',
        '3': 'Faux : mv sans destination est une erreur, et ne supprime de toute façon rien.'
      },
      notions: ['opt.rm-r', 'cmd.rmdir']
    },
    {
      stem: 'Le fichier liste.txt contient déjà trois lignes. Que fait « echo fin >> liste.txt » ?',
      opts: [
        'Il remplace les trois lignes par fin, comme le ferait un seul chevron',
        'Il affiche fin à l’écran sans toucher au fichier',
        'Il efface liste.txt, puis l’affiche à l’écran',
        'Il ajoute fin à la suite des trois lignes'
      ],
      answer: 3,
      exp: 'Deux chevrons ajoutent à la fin du fichier ; le contenu existant est conservé.',
      refutations: {
        '0': 'Faux : remplacer le contenu est le rôle d’un seul chevron ; avec deux chevrons, rien n’est perdu.',
        '1': 'Faux : la redirection envoie le texte dans le fichier ; rien n’est affiché à l’écran.',
        '2': 'Faux : les deux chevrons n’effacent rien ; ils ajoutent à la fin.'
      },
      notions: ['construct.redirect']
    },
    {
      stem: 'Quelle commande affiche les dix dernières lignes d’un long fichier messages.log ?',
      opts: [
        'head messages.log',
        'tail messages.log',
        'cat messages.log',
        'more messages.log'
      ],
      answer: 1,
      exp: 'tail montre la fin d’un fichier, dix lignes par défaut ; head en montre le début.',
      refutations: {
        '0': 'Faux : head affiche les dix premières lignes, pas les dernières.',
        '2': 'Faux : cat affiche tout le fichier d’un coup, pas seulement la fin.',
        '3': 'Faux : more affiche tout le fichier, page par page, en commençant par le début.'
      },
      notions: ['cmd.tail']
    },
    {
      stem: 'Après « ln -s memo.txt signet », on ajoute une ligne à memo.txt. Que montre « cat signet » ?',
      opts: [
        'Le contenu de memo.txt, avec la ligne ajoutée',
        'L’ancien contenu : le lien est une copie figée',
        'Une erreur : ln -s ne sert que pour les dossiers',
        'Le chemin memo.txt, écrit tel quel'
      ],
      answer: 0,
      exp: 'Un lien symbolique contient le chemin de sa cible : lire le lien, c’est lire la cible, dans son état courant.',
      refutations: {
        '1': 'Faux : un lien symbolique n’est pas une copie ; il renvoie à la cible, qui a déjà reçu la ligne.',
        '2': 'Faux : ln -s s’applique aussi bien à un fichier qu’à un dossier.',
        '3': 'Faux : cat suit le lien et affiche le contenu de la cible, pas le chemin qu’il contient.'
      },
      notions: ['opt.ln-s', 'concept.lien-symbolique']
    },
    {
      stem: 'Quelle phrase décrit un lien physique créé par « ln fichier nom » ?',
      opts: [
        '« nom » est un petit fichier qui contient le chemin de « fichier »',
        '« nom » est une copie séparée : modifier l’un ne change pas l’autre',
        '« nom » est un second nom pour le même inode que « fichier »',
        '« nom » ne fonctionne que si « fichier » est un dossier'
      ],
      answer: 2,
      exp: 'Un lien physique est un second nom pour le même inode : les deux noms désignent les mêmes données.',
      refutations: {
        '0': 'Faux : c’est la description d’un lien symbolique, créé avec ln -s.',
        '1': 'Faux : les deux noms partagent le même inode, donc les mêmes données : modifier l’un modifie l’autre.',
        '3': 'Faux : un lien physique vers un dossier est refusé ; il s’applique aux fichiers.'
      },
      notions: ['cmd.ln', 'concept.lien-physique']
    },
    {
      stem: 'Un lien physique et un lien symbolique pointent vers agenda.txt ; on supprime ensuite le nom agenda.txt. Lequel permet encore de lire le contenu ?',
      opts: [
        'Seul le lien symbolique',
        'Seul le lien physique',
        'Les deux',
        'Aucun des deux'
      ],
      answer: 1,
      exp: 'Le lien physique est un autre nom pour le même inode : le contenu reste tant qu’un nom existe. Le lien symbolique contient le chemin agenda.txt, qui ne mène plus à rien.',
      refutations: {
        '0': 'Faux : le lien symbolique contient le chemin agenda.txt ; ce chemin n’existe plus, le lien est cassé.',
        '2': 'Faux : le lien symbolique est cassé dès que son chemin ne mène plus à rien.',
        '3': 'Faux : le lien physique partage l’inode : le contenu n’est libéré que lorsque le dernier nom disparaît.'
      },
      notions: ['concept.lien-physique', 'concept.lien-symbolique']
    },
    {
      stem: 'Quelle commande cherche, à partir de /var, les fichiers dont le nom se termine par .log ?',
      opts: [
        'find /var -type "*.log"',
        'find /var "*.log"',
        'find -name /var "*.log"',
        'find /var -name "*.log"'
      ],
      answer: 3,
      exp: 'find chemin critères : le point de départ d’abord, puis -name avec le motif entre guillemets.',
      refutations: {
        '0': 'Faux : -type attend une lettre (f, d ou l), pas un motif de nom ; c’est -name qui filtre sur le nom.',
        '1': 'Faux : sans -name, le motif est lu comme un second point de départ, pas comme un nom à chercher.',
        '2': 'Faux : -name attend un motif : /var est lu comme ce motif, et le second motif, "*.log", arrive après le critère et est refusé (les points de départ se placent avant les critères).'
      },
      notions: ['cmd.find', 'opt.find-name']
    },
    {
      stem: 'Que liste « find /home -type d » ?',
      opts: [
        'Les dossiers sous /home, et /home lui-même',
        'Les fichiers ordinaires situés sous /home',
        'Les fichiers dont le nom commence par d',
        'Les liens symboliques situés sous /home'
      ],
      answer: 0,
      exp: '-type d retient les dossiers (d comme directory) ; find part de /home et le compte aussi, s’il correspond au critère.',
      refutations: {
        '1': 'Faux : les fichiers ordinaires se filtrent avec -type f.',
        '2': 'Faux : filtrer sur le nom se fait avec -name "d*" ; -type porte sur la nature.',
        '3': 'Faux : les liens symboliques se filtrent avec -type l.'
      },
      notions: ['opt.find-type']
    },
    {
      stem: 'Pourquoi écrit-on find . -name "fich*" avec des guillemets autour du motif ?',
      opts: [
        'Pour que find distingue les majuscules des minuscules',
        'Parce que tout argument d’une commande doit être entre guillemets',
        'Pour que le shell ne développe pas l’étoile avant find',
        'Pour que find cherche aussi dans le contenu des fichiers'
      ],
      answer: 2,
      exp: 'Sans guillemets, le shell remplace l’étoile par les noms de fichiers du dossier courant avant de lancer find : find ne reçoit plus le motif.',
      refutations: {
        '0': 'Faux : -name distingue déjà les majuscules des minuscules ; les guillemets n’y changent rien.',
        '1': 'Faux : la plupart des arguments se passent de guillemets (ls /tmp, par exemple) ; ils servent ici à protéger l’étoile.',
        '3': 'Faux : find examine les noms et la nature des fichiers, pas leur contenu.'
      },
      notions: ['concept.joker']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Relisez les blocs 1 et 2, puis refaites les exercices guidés en tapant chaque commande.' },
    { cls: 'mid', text: '50–69 % — Refaites les manipulations : créer, copier, renommer, supprimer, puis écrire avec &gt; et &gt;&gt;.' },
    { cls: 'good', text: '70–94 % — Solide : expliquez la différence entre lien physique et lien symbolique, et ce qui casse un lien.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise : passez au chapitre 4, « Installer Debian 12 ».' }
  ],

  flashcards: [
    { q: 'Comment lire une commande ?', a: 'COMMANDE OPTIONS ARGUMENTS : le verbe, les options (avec un tiret), les arguments (sur quoi elle agit). man commande ouvre son manuel.' },
    { q: 'Que fait ls -a ?', a: 'Il liste aussi les fichiers cachés (nom commençant par un point), ainsi que . et ..' },
    { q: 'mkdir, touch, cp, mv, rm : rôles ?', a: 'mkdir : créer un dossier ; touch : créer un fichier vide ; cp : copier (-r pour un dossier) ; mv : déplacer ou renommer ; rm : supprimer, sans corbeille (-r pour un dossier).' },
    { q: '> ou >> ?', a: '> crée le fichier ou écrase son contenu ; >> ajoute à la fin sans rien perdre.' },
    { q: 'Lien physique ou symbolique ?', a: 'ln nom : second nom du même inode, survit à la suppression de l’autre nom. ln -s cible nom : fichier qui contient un chemin, cassé si la cible disparaît ou change de nom.' },
    { q: 'Comment chercher avec find ?', a: 'find chemin -name "motif" (nom, motif entre guillemets) ou -type f, d ou l (nature) ; sans chemin, GNU find part du répertoire courant.' }
  ],

  /** Contrat des exercices (A.5), extrait de la source unique ./chapitre3-exercices.js. */
  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
