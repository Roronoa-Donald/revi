'use strict';

/**
 * Chapitre 1 de « Linux B1 » au gabarit V2 (pilote Vague 1).
 * Source rédactionnelle : STEP2_PLAN/03_GABARIT_PEDAGOGIQUE.md, partie B (relue et adaptée à l'implémentation :
 * sorties exactes du terminal simulé, exercices lx-c1-e4..e12, matrice Notion cohérente avec les niveaux).
 * Contrat des champs : en-tête de scripts/chapter-template.js ; registre : server/content/b1-linux/notions.json.
 * Les exercices sont définis UNE fois, dans ./chapitre1-exercices.js (contrat + catalogue).
 */

const exercises = require('./chapitre1-exercices');

const chapter = {
  template: 2,
  n: 1,
  title: 'Le système GNU/Linux : histoire, licence, architecture',
  short: 'Le système',
  toc: 'D’UNIX à Linux, les quatre libertés du logiciel libre, distributions, couches d’un système, premiers pas dans le terminal.',
  time: '≈ 2 h de travail',
  free: true,

  before: {
    why:
      '<p><strong>Situation.</strong> Lundi, vous arrivez en stage. On vous donne un ordinateur et on vous dit : ' +
      '« La plupart de nos serveurs tournent sous Linux. » Avant de taper la moindre commande, vous devez comprendre ' +
      'trois choses : <em>qu’est-ce que Linux exactement</em>, <em>pourquoi on peut l’utiliser librement</em>, et ' +
      '<em>que se passe-t-il quand on tape une commande</em>.</p>' +
      '<p>Ce chapitre ne suppose que de savoir utiliser un ordinateur (ouvrir un fichier, un navigateur). Le Ch.2 ' +
      '(arborescence) réutilise <code>pwd</code> et <code>ls</code> vus ici.</p>',
    prereqs: []
  },

  objectives: [
    { text: '<strong>expliquer</strong> le rôle d’un système d’exploitation avec vos propres mots ;', covers: ['q1', 'q2', 'lx-c1-e10'] },
    { text: '<strong>placer</strong> 1969, 1973, 1984 et 1991 sur une frise et dire qui a fait quoi ;', covers: ['q3', 'q4', 'lx-c1-e4', 'lx-c1-e5'] },
    { text: '<strong>distinguer</strong> les quatre libertés du logiciel libre et <strong>choisir</strong> entre GPL et BSD sur un cas concret ;', covers: ['q5', 'q6', 'q7', 'lx-c1-e8', 'lx-c1-e9'] },
    { text: '<strong>ordonner</strong> les cinq couches d’un système, du matériel aux applications ;', covers: ['q8', 'lx-c1-e10'] },
    { text: '<strong>taper</strong> cinq commandes de découverte (<code>whoami</code>, <code>pwd</code>, <code>echo</code>, <code>uname</code>, <code>ls</code>) et lire leur résultat.', covers: ['q9', 'q10', 'lx-c1-e6', 'lx-c1-e7', 'lx-c1-e11'] }
  ],

  blocks: [
    {
      title: 'À quoi sert un système d’exploitation',
      notions: ['concept.os'],
      explanation:
        '<p>Un ordinateur, c’est du matériel (processeur, mémoire, disque, clavier) et des programmes (navigateur, traitement de texte). ' +
        'Entre les deux, il faut un <strong>système d’exploitation</strong> (OS) : un ensemble de programmes qui <strong>partage</strong> ' +
        'le matériel entre tous les programmes et <strong>protège</strong> chacun des autres. Windows, macOS et Linux sont trois systèmes d’exploitation.</p>' +
        '<table>\n' +
        '    <tr><th>Ce que fait l’OS</th><th>Dans le restaurant</th><th>Exemple sur votre machine</th></tr>\n' +
        '    <tr><td>partage la mémoire</td><td>chaque client a sa table</td><td>deux programmes tournent sans s’écraser</td></tr>\n' +
        '    <tr><td>gère les périphériques</td><td>un seul chef pour les fourneaux</td><td>l’imprimante est utilisée à tour de rôle</td></tr>\n' +
        '    <tr><td>range les données</td><td>le garde-manger étiqueté</td><td>un fichier a un nom, un emplacement, des droits</td></tr>\n' +
        '    <tr><td>partage le processeur</td><td>le chef prépare plusieurs plats en alternant</td><td>vous écoutez de la musique en écrivant</td></tr>\n' +
        '    <tr><td>protège</td><td>le personnel n’entre pas dans la caisse</td><td>chaque utilisateur n’accède qu’à ses fichiers</td></tr>\n' +
        '  </table>' +
        '<p>Règle à retenir : <strong>une application ne parle jamais directement au matériel</strong>.</p>',
      analogy:
        'le restaurant. Les clients (vos programmes) veulent manger. Ils ne vont pas eux-mêmes en cuisine : ils passent par un serveur, ' +
        'qui transmet au chef, qui seul utilise les fourneaux (le matériel). Si chaque client entrait en cuisine, ce serait le chaos : ' +
        'l’un utiliserait un fourneau déjà pris, l’autre goûterait le plat d’un voisin. L’OS joue le rôle de l’organisation du restaurant : ' +
        'il décide <strong>qui</strong> utilise <strong>quoi</strong> et <strong>quand</strong>.',
      worked: {
        title: 'j’ouvre un fichier',
        steps: [
          { label: 'L’application demande', before: 'double-clic sur rapport.txt', after: 'l’éditeur demande le contenu au système' },
          { label: 'Le système contrôle', before: 'demande reçue', after: 'droit de lecture de l’utilisateur vérifié' },
          { label: 'Le disque est lu', before: 'droit accepté', after: 'le système demande les bonnes cases au disque' },
          { label: 'Le texte remonte', before: 'cases lues', after: 'le système rend le texte à l’éditeur, qui l’affiche' }
        ]
      },
      pitfall: {
        symptom: '« J’ai changé d’ordinateur, donc de système » : l’élève confond la machine et son système d’exploitation.',
        correction: 'L’ordinateur (matériel) et l’OS sont deux choses séparées ; un même PC peut faire tourner Windows <strong>ou</strong> Linux.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic: '« L’OS ne cuisine pas, il organise la cuisine. » À la question « à quoi sert l’OS ? », répondez : « à partager et protéger le matériel ».',
      practice: []
    },
    {
      title: 'D’UNIX à Linux : une histoire en quatre dates',
      notions: ['concept.dates', 'concept.noyau'],
      explanation:
        '<p>Linux ne vient pas de nulle part. On retient <strong>quatre dates</strong> ; les autres servent à situer :</p>' +
        '<table>\n' +
        '    <tr><th>Date</th><th>Événement</th><th>À retenir</th></tr>\n' +
        '    <tr><td><strong>1969</strong></td><td>UNIX naît aux laboratoires Bell (AT&amp;T), écrit par Ken Thompson et Dennis Ritchie, en assembleur</td><td>le point de départ</td></tr>\n' +
        '    <tr><td><strong>1973</strong></td><td>UNIX est réécrit en langage <strong>C</strong></td><td>écrit dans un langage de haut niveau, il peut être porté sur d’autres machines</td></tr>\n' +
        '    <tr><td><strong>1984</strong></td><td>Richard Stallman lance le projet <strong>GNU</strong> (« Gnu is not Unix ») : un système entièrement libre</td><td>les <strong>outils</strong> libres</td></tr>\n' +
        '    <tr><td><strong>1991</strong></td><td>Linus Torvalds, étudiant finlandais, crée le <strong>noyau Linux</strong></td><td>la <strong>pièce manquante</strong></td></tr>\n' +
        '  </table>' +
        '<p>Le <strong>noyau</strong> est le cœur du système : c’est lui qui gère la mémoire, le processeur, les périphériques et les fichiers. ' +
        'Pour situer : 1974 (branche BSD à Berkeley), 1983 (<a href="https://bitsavers.computerhistory.org/pdf/att/unix/System_V_Release_1/301-905_UNIX_System_V_Release_1_Users_Manual_Jan83.pdf">manuel UNIX System V</a>), '+
        '1985 (<a href="https://www.fsf.org/bulletin/2024/fall/tracing-the-fsfs-footsteps">la FSF</a>), '+
        '1989 (<a href="https://www.gnu.org/licenses/old-licenses/gpl-1.0.html">première version de la GPL</a>, publiée en février), 1992 (le noyau Linux passe sous GPL). La GPL est une licence de logiciel : le bloc suivant l’explique.</p>',
      analogy:
        'la voiture. Le projet GNU a fabriqué <strong>tout sauf le moteur</strong> : carrosserie, volant, tableau de bord (les outils, dont le compilateur <code>gcc</code>). ' +
        'Linus Torvalds a fabriqué <strong>le moteur</strong> (le noyau). Mis ensemble : une voiture complète, <strong>GNU/Linux</strong>. Le nom « Linux » seul désigne le moteur.',
      worked: {
        title: 'qui a écrit le noyau Linux ?',
        steps: [
          { label: 'Repérer le mot clé', before: 'question : qui a écrit le noyau ?', after: 'noyau = le moteur' },
          { label: 'Choisir la date', before: 'le moteur, ce n’est pas GNU (1984, les outils)', after: 'date : 1991' },
          { label: 'Conclure', before: '1991', after: 'Linus Torvalds, 1991' }
        ]
      },
      pitfall: {
        symptom: '« Linux a été créé en 1969 » : l’élève confond Linux et UNIX.',
        correction: 'UNIX est de 1969 ; Linux est de 1991 et <strong>s’en inspire</strong> (son nom vient de « Linus » et « UNIX »).',
        source: 'constat d’audit du cours actuel'
      },
      mnemonic:
        '1969 → la Lune (Apollo 11, juillet 1969 : repère de <em>date</em>, sans lien avec UNIX) ; 1984 → le roman d’Orwell (Big Brother surveille tout : GNU veut des logiciels que personne ne contrôle) ; ' +
        '1991 puis 1992 : <em>d’abord le moteur, ensuite la licence</em> ; 1973 → « C » comme « Changer de machine ».',
      practice: ['lx-c1-e4', 'lx-c1-e5']
    },
    {
      title: 'Logiciel libre et licences : GPL contre BSD',
      notions: ['concept.libertes', 'concept.gpl-bsd'],
      explanation:
        '<p>Un logiciel est <strong>libre</strong> quand il donne <strong>quatre libertés</strong>, numérotées de 0 à 3 :</p>' +
        '<table>\n' +
        '    <tr><th>N°</th><th>Liberté</th><th>Question qu’elle règle</th></tr>\n' +
        '    <tr><td>0</td><td><strong>utiliser</strong> le logiciel, pour n’importe quel usage</td><td>« ai-je le droit de m’en servir ? »</td></tr>\n' +
        '    <tr><td>1</td><td><strong>étudier</strong> son fonctionnement et l’adapter (donc accéder au code source)</td><td>« puis-je voir comment il marche ? »</td></tr>\n' +
        '    <tr><td>2</td><td><strong>redistribuer</strong> des copies</td><td>« puis-je le donner à mon voisin ? »</td></tr>\n' +
        '    <tr><td>3</td><td><strong>améliorer</strong> le programme et diffuser ses améliorations</td><td>« puis-je le modifier et partager ma version ? »</td></tr>\n' +
        '  </table>' +
        '<p>La <strong>GPL</strong> ajoute une condition : le <strong>copyleft</strong>. Si vous redistribuez le logiciel, modifié ou non, vous devez le faire ' +
        '<strong>sous les mêmes conditions</strong>. Une licence <strong>BSD</strong> n’impose pas cette condition : on peut en tirer une version propriétaire (dont le code reste fermé).</p>',
      analogy:
        'la recette de famille. <em>GPL</em> : on vous confie la recette de la famille, vous pouvez la modifier, mais <strong>si vous la partagez, vous devez aussi partager vos modifications</strong> ' +
        '(la recette reste ouverte pour tous). <em>BSD</em> : on vous confie la recette, vous faites ce que vous voulez, <strong>y compris la garder secrète</strong> dans votre restaurant.',
      worked: {
        title: 'quelle liberté est violée ?',
        steps: [
          { label: 'Repérer l’interdit', before: 'une société vend un logiciel sans fournir son code source', after: 'ce qui est interdit : voir le code' },
          { label: 'Relier à un verbe', before: 'voir le code = étudier le fonctionnement', after: 'liberté 1' },
          { label: 'Conclure', before: 'liberté 1 refusée', after: 'ce logiciel n’est pas libre' }
        ]
      },
      pitfall: {
        symptom: '« C’est payant, donc ce n’est pas libre » : l’élève confond libre et gratuit.',
        correction: '<em>Libre</em> se définit par les libertés (comme dans « liberté de parole »), pas par le prix. Un logiciel libre peut se vendre ; un logiciel gratuit peut ne pas être libre.',
        source: 'constat d’audit du cours actuel'
      },
      mnemonic: 'Les libertés se suivent comme un <strong>escalier</strong> : utiliser, étudier, partager, améliorer. Et le numéro 0 n’est pas un hasard : <strong>sans pouvoir utiliser (0), les trois autres n’ont pas d’objet</strong>.',
      practice: ['lx-c1-e8', 'lx-c1-e9']
    },
    {
      title: 'Distributions et couches d’un système',
      notions: ['concept.distribution', 'concept.couches', 'concept.shell'],
      explanation:
        '<p>Le noyau seul ne suffit pas : il faut des outils, des commandes, des applications. Une <strong>distribution</strong> assemble tout cela en un système complet et installable. ' +
        'Exemples : <strong>Debian</strong> (Ubuntu en dérive), <strong>Red Hat Enterprise Linux</strong>, <strong>Slackware</strong>, <strong>openSUSE</strong>. On installera Debian au Ch.4.</p>' +
        '<p>Un système UNIX s’organise en <strong>cinq couches</strong>, du bas vers le haut. Le <strong>shell</strong> est le programme qui lit ce que vous tapez et lance le programme demandé :</p>' +
        '<pre>5  applications et commandes de l’utilisateur\n4  shell            lit ce que vous tapez, lance le programme demandé\n3  bibliothèques    formulent les demandes pour le noyau\n2  noyau            gère mémoire, processeur, périphériques, fichiers\n1  matériel         processeur, RAM, disques, cartes réseau</pre>',
      analogy:
        'le restaurant (suite). Client = <strong>application</strong>, serveur = <strong>shell</strong>, carnet de commandes normalisé = <strong>bibliothèques</strong>, chef = <strong>noyau</strong>, fourneaux = <strong>matériel</strong>. ' +
        'Une demande descend les couches comme une commande passe de la salle à la cuisine, puis la réponse remonte.',
      worked: {
        title: 'je tape ls',
        steps: [
          { label: 'Le shell lit la ligne', before: 'vous tapez ls puis Entrée', after: 'le shell (couche 4) trouve et lance le programme ls' },
          { label: 'Les bibliothèques transmettent', before: 'ls veut la liste des fichiers', after: 'la demande passe par les bibliothèques (couche 3)' },
          { label: 'Le noyau lit le disque', before: 'demande reçue', after: 'le noyau (couche 2) lit le disque' },
          { label: 'Le matériel répond', before: 'disque sollicité', after: 'le matériel (couche 1) fournit les données ; la liste remonte et s’affiche' }
        ]
      },
      pitfall: {
        symptom: '« Le shell gère la mémoire » : l’élève prend le shell pour le noyau.',
        correction: 'Le shell <strong>transmet</strong> les demandes ; seul le <strong>noyau</strong> gère mémoire, processeur et périphériques. On peut remplacer le shell par un autre sans changer le noyau.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        'De bas en haut : <strong>M</strong>atériel, <strong>N</strong>oyau, <strong>B</strong>ibliothèques, <strong>S</strong>hell, <strong>A</strong>pplications → « Maman Nourrit Bébé Sans Arrêt » donne M-N-B-S-A dans l’ordre.',
      practice: ['lx-c1-e10']
    },
    {
      title: 'Premier contact avec le terminal',
      notions: ['concept.terminal', 'cmd.whoami', 'cmd.pwd', 'cmd.echo', 'cmd.uname', 'opt.uname-r', 'cmd.ls'],
      explanation:
        '<p>Le <strong>terminal</strong> est une fenêtre où l’on tape des commandes au shell. Voici son aspect :</p>' +
        '<pre>awa@debian:~$ _</pre>' +
        '<p>Lisez-le de gauche à droite : <code>awa</code> = <strong>qui vous êtes</strong> (l’utilisateur), <code>@</code>, <code>debian</code> = <strong>le nom de la machine</strong>, ' +
        '<code>:~</code> = <strong>où vous êtes</strong> (le tilde <code>~</code> désigne votre dossier personnel, « votre maison » ; le Ch.2 le détaille), <code>$</code> = <strong>le shell attend votre commande</strong>. ' +
        'On tape, puis on appuie sur <strong>Entrée</strong>. Cinq commandes de découverte :</p>' +
        '<table>\n' +
        '    <tr><th>Commande</th><th>Ce qu’elle fait</th><th>Résultat dans le terminal simulé</th></tr>\n' +
        '    <tr><td><code>whoami</code></td><td>affiche <strong>qui vous êtes</strong></td><td><code>awa</code></td></tr>\n' +
        '    <tr><td><code>pwd</code></td><td>affiche <strong>où vous êtes</strong> (« print working directory »)</td><td><code>/home/awa</code></td></tr>\n' +
        '    <tr><td><code>echo texte</code></td><td><strong>répète</strong> le texte qui suit</td><td><code>echo Bonjour Linux</code> → <code>Bonjour Linux</code></td></tr>\n' +
        '    <tr><td><code>uname</code></td><td>affiche le nom du <strong>système</strong></td><td><code>Linux</code></td></tr>\n' +
        '    <tr><td><code>uname -r</code></td><td>affiche la <strong>version du noyau</strong> (<code>-r</code> = « release » : une <em>option</em>, qui modifie le comportement de la commande)</td><td><code>6.1.0-18-amd64</code></td></tr>\n' +
        '    <tr><td><code>ls</code></td><td><strong>liste</strong> le contenu du dossier où vous êtes</td><td><code>cours notes.txt photos</code></td></tr>\n' +
        '  </table>',
      analogy:
        'le plan du centre commercial. <code>pwd</code> = le point rouge « <strong>vous êtes ici</strong> » ; <code>ls</code> = la liste des boutiques de cet étage ; <code>whoami</code> = votre badge à l’entrée.',
      worked: {
        title: 'où suis-je et qu’y a-t-il ?',
        steps: [
          { label: 'Taper pwd', before: 'prompt awa@debian:~$', after: '/home/awa : je suis dans mon dossier personnel' },
          { label: 'Taper ls', before: 'je suis dans /home/awa', after: 'cours notes.txt photos : trois éléments' },
          { label: 'Vérifier la position', before: 'ls a été exécutée', after: 'ls n’a pas déplacé ma position : pwd donnerait encore /home/awa' }
        ]
      },
      pitfall: {
        symptom: '<code>Pwd</code> avec une majuscule, ou <code>uname-r</code> sans espace : le shell répond que la commande est introuvable.',
        correction: 'Linux distingue majuscules et minuscules : les commandes de ce chapitre sont en minuscules. Une <strong>espace</strong> sépare la commande de son option.',
        source: 'hypothèse du rédacteur ; message « commande introuvable » vérifié dans le terminal simulé du cours'
      },
      mnemonic: '« Qui, Où, Quoi : <code>whoami</code>, <code>pwd</code>, <code>ls</code>. » Trois questions qu’on se pose en arrivant sur une machine inconnue, dans cet ordre.',
      practice: ['lx-c1-e6', 'lx-c1-e7']
    }
  ],

  memo: {
    items: [
      { term: 'Système d’exploitation', line: 'partage et protège le matériel', example: 'l’éditeur demande au système de lire un fichier' },
      { term: '4 dates', line: '1969 UNIX · 1973 réécrit en C · 1984 GNU · 1991 noyau Linux', example: 'Torvalds = noyau, Stallman = GNU' },
      { term: '4 libertés', line: '0 utiliser · 1 étudier · 2 redistribuer · 3 améliorer', example: 'pas de code source : liberté 1 violée' },
      { term: 'GPL / BSD', line: 'GPL = copyleft ; BSD = versions propriétaires possibles', example: 'recette partagée contre recette gardée' },
      { term: 'Distribution', line: 'noyau + outils + applications', example: 'Debian, RHEL, Slackware, openSUSE' },
      { term: '5 couches', line: 'M-N-B-S-A : matériel, noyau, bibliothèques, shell, applications', example: 'ls descend puis remonte' },
      { term: 'Terminal', line: 'whoami qui · pwd où · ls quoi · echo répète · uname -r noyau', example: 'awa@debian:~$' }
    ],
    pitfalls: [
      'Linux n’est pas UNIX : UNIX est de 1969, Linux de 1991.',
      'Libre ne veut pas dire gratuit.',
      'Le shell n’est pas le noyau : il transmet, le noyau gère.',
      'Les commandes s’écrivent en minuscules, avec une espace avant l’option.'
    ]
  },

  questions: [
    {
      stem: 'Une application a besoin de lire un fichier sur le disque. Que se passe-t-il ?',
      opts: [
        'L’application lit directement les cases du disque, sans intermédiaire.',
        'Le processeur lit le disque puis envoie le contenu directement au clavier.',
        'L’application demande au système, qui contrôle les droits puis lit le disque.',
        'Le shell lit le fichier à la place du noyau puis le rend à l’application.'
      ],
      answer: 2,
      exp: 'Une application ne parle jamais directement au matériel : elle demande au système, qui contrôle les droits puis lit le disque.',
      refutations: {
        '0': 'Faux : une application ne parle jamais directement au matériel (exemple résolu du bloc « À quoi sert un système d’exploitation »).',
        '1': 'Faux : le processeur exécute des instructions ; il n’est pas l’intermédiaire entre le disque et le clavier.',
        '3': 'Faux : le shell lit les commandes tapées ; c’est le noyau qui lit le disque (bloc « Distributions et couches d’un système »).'
      },
      notions: ['concept.os']
    },
    {
      stem: 'Pourquoi dit-on que l’OS « protège » les utilisateurs ?',
      opts: [
        'Il empêche chaque utilisateur d’ouvrir les fichiers des autres sans permission.',
        'Il détecte et supprime tous les virus présents sur la machine à chaque démarrage.',
        'Il rend l’ordinateur plus rapide en limitant le nombre de programmes lancés.',
        'Il chiffre l’ensemble des données du disque dès l’allumage de l’ordinateur.'
      ],
      answer: 0,
      exp: 'Protéger, c’est isoler : chaque utilisateur n’accède qu’à ses fichiers, sauf permission.',
      refutations: {
        '1': 'Faux : supprimer des virus est le rôle d’un antivirus, un programme parmi d’autres.',
        '2': 'Faux : la vitesse dépend du matériel et des programmes ; protéger n’est pas accélérer.',
        '3': 'Faux : le chiffrement est une option, pas le rôle de base de l’OS.'
      },
      notions: ['concept.os']
    },
    {
      stem: 'Un journaliste écrit : « Linux a été inventé par Richard Stallman en 1984. » Quelle est la correction exacte ?',
      opts: [
        'Linux a été créé par Linus Torvalds en 1969, à partir du système UNIX.',
        'Linux a été créé par Ken Thompson en 1973, dans le langage C moderne.',
        'Linux a été créé par Richard Stallman en 1991, sous licence GPL.',
        'Le noyau Linux est de Torvalds (1991) ; Stallman a lancé GNU en 1984.'
      ],
      answer: 3,
      exp: 'Le noyau Linux est de Torvalds (1991, passé sous GPL en 1992) ; Stallman a lancé le projet GNU, les outils, en 1984.',
      refutations: {
        '0': 'Faux : 1969 est la naissance d’UNIX, pas de Linux.',
        '1': 'Faux : Thompson a créé UNIX (1969) ; 1973 est sa réécriture en C.',
        '2': 'Faux : la date 1991 est la bonne, mais l’auteur du noyau est Torvalds ; Stallman a lancé GNU, les outils.'
      },
      notions: ['concept.dates', 'concept.noyau']
    },
    {
      stem: 'Pourquoi la réécriture d’UNIX en langage C (1973) est-elle importante ?',
      opts: [
        'Elle rend UNIX gratuit pour toutes les universités qui veulent l’utiliser.',
        'Un programme en C s’adapte à d’autres machines : UNIX peut être porté ailleurs.',
        'Elle crée la licence GPL qui protège les logiciels écrits en langage C.',
        'Elle remplace l’assembleur par le shell comme langage d’écriture du système.'
      ],
      answer: 1,
      exp: 'Écrit en C, un langage de haut niveau, UNIX n’est plus attaché à une machine : il peut être porté ailleurs.',
      refutations: {
        '0': 'Faux : la gratuité n’a rien à voir avec le langage d’écriture.',
        '2': 'Faux : la GPL date de 1989 (bloc « D’UNIX à Linux »).',
        '3': 'Faux : le shell n’est pas un langage d’écriture du système, c’est la couche qui lit les commandes.'
      },
      notions: ['concept.dates']
    },
    {
      stem: 'Une société prend un logiciel publié sous licence GPL, le modifie et le vend sans donner le code source. Quelle liberté est violée ?',
      opts: [
        'La liberté 1 (étudier et adapter), car l’accès au code source est refusé.',
        'La liberté 0 (utiliser), car l’acheteur ne peut plus lancer le programme.',
        'La liberté 2 (redistribuer), car la société interdit de donner des copies.',
        'Aucune : un logiciel libre ne peut jamais être vendu, le cas est donc impossible.'
      ],
      answer: 0,
      exp: 'Refuser le code source viole la liberté 1 : étudier le fonctionnement et l’adapter.',
      refutations: {
        '1': 'Faux : l’usage n’est pas empêché dans ce cas ; l’acheteur peut toujours lancer le programme.',
        '2': 'Faux : ce n’est pas la copie qui est interdite dans ce cas, c’est l’accès au code.',
        '3': 'Faux : « libre » n’interdit pas de vendre (piège « libre = gratuit »).'
      },
      notions: ['concept.libertes']
    },
    {
      stem: 'Quelle est la différence concrète entre GPL et BSD ?',
      opts: [
        'La GPL est payante alors que la BSD s’obtient gratuitement sur Internet.',
        'La BSD interdit toute modification du code alors que la GPL l’autorise.',
        'La GPL interdit l’usage commercial alors que la BSD l’autorise librement.',
        'La BSD permet une version fermée ; la GPL impose les mêmes conditions.'
      ],
      answer: 3,
      exp: 'La BSD n’impose rien : une version fermée est possible. La GPL impose le copyleft, donc les mêmes conditions.',
      refutations: {
        '0': 'Faux : le prix n’est pas le critère ; les deux licences s’obtiennent gratuitement.',
        '1': 'Faux : la BSD autorise la modification, elle est plus permissive que la GPL.',
        '2': 'Faux : la GPL n’interdit pas le commerce ; elle impose de redistribuer sous les mêmes conditions.'
      },
      notions: ['concept.gpl-bsd']
    },
    {
      stem: 'Pourquoi la liberté « utiliser » porte-t-elle le numéro 0 ?',
      opts: [
        'Parce que c’est la moins importante des quatre libertés du logiciel libre.',
        'Parce que la GPL ne garantit que trois libertés, numérotées de 1 à 3.',
        'Parce que sans la liberté d’utiliser, les trois autres n’ont pas d’objet.',
        'Par simple hasard de numérotation, sans signification particulière.'
      ],
      answer: 2,
      exp: 'Sans la liberté d’utiliser, les trois autres n’ont pas d’objet : c’est la base, d’où le numéro 0.',
      refutations: {
        '0': 'Faux : c’est la condition des trois autres, donc la plus fondamentale.',
        '1': 'Faux : il y a quatre libertés, de 0 à 3.',
        '3': 'Faux : le numéro 0 traduit que c’est la base (mémo du bloc « Logiciel libre et licences »).'
      },
      notions: ['concept.libertes']
    },
    {
      stem: 'On tape <code>ls</code> + Entrée. Dans quel ordre les couches interviennent-elles ?',
      opts: [
        'Noyau, puis shell, puis matériel, puis application.',
        'Shell, bibliothèques, noyau, matériel ; puis le résultat remonte.',
        'Matériel, noyau, shell : la commande part du disque vers l’écran.',
        'Application, matériel, noyau ; le shell n’intervient qu’à la fin.'
      ],
      answer: 1,
      exp: 'La demande descend du shell vers le matériel, puis la réponse remonte.',
      refutations: {
        '0': 'Faux : le shell lit la commande avant le noyau.',
        '2': 'Faux : le matériel n’initie jamais une commande, et cet ordre ignore les bibliothèques.',
        '3': 'Faux : une application ne s’adresse jamais directement au matériel (bloc « À quoi sert un système d’exploitation »).'
      },
      notions: ['concept.couches']
    },
    {
      stem: 'Vous voulez savoir dans quel dossier vous vous trouvez. Quelle commande tapez-vous ?',
      opts: [
        '<code>whoami</code>, qui affiche le nom de l’utilisateur connecté',
        '<code>uname -r</code>, qui affiche la version du noyau installé',
        '<code>pwd</code>, qui affiche le dossier où vous vous trouvez',
        '<code>echo</code>, qui répète le texte tapé après la commande'
      ],
      answer: 2,
      exp: '<code>pwd</code> affiche le dossier où l’on se trouve (« vous êtes ici »).',
      refutations: {
        '0': 'Faux : <code>whoami</code> dit qui vous êtes, pas où vous êtes.',
        '1': 'Faux : <code>uname -r</code> donne la version du noyau.',
        '3': 'Faux : <code>echo</code> répète du texte ; il ne sait rien de votre position.'
      },
      notions: ['cmd.pwd']
    },
    {
      stem: 'Vous tapez <code>uname-r</code> (sans espace). Que se passe-t-il, et pourquoi ?',
      opts: [
        'Le shell cherche une commande nommée <code>uname-r</code>, ne la trouve pas et signale une erreur.',
        'La version du noyau s’affiche, car l’espace entre la commande et l’option est facultatif.',
        'Le shell affiche <code>Linux</code>, comme si l’option <code>-r</code> était simplement ignorée par la commande.',
        'Le noyau redémarre pour prendre en compte la commande mal formée que vous avez tapée.'
      ],
      answer: 0,
      exp: 'Sans espace, <code>uname-r</code> est un seul mot : le shell cherche une commande de ce nom et signale une erreur.',
      refutations: {
        '1': 'Faux : l’espace sépare la commande de son option ; sans lui, c’est un autre mot.',
        '2': 'Faux : <code>Linux</code> est la sortie de <code>uname</code> seul, ce qui n’est pas ce qui a été tapé.',
        '3': 'Faux : une faute de frappe ne touche pas au noyau ; le shell signale l’erreur.'
      },
      notions: ['cmd.uname', 'opt.uname-r']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Relisez les blocs 1 et 2, puis refaites la frise (exercice 1) sans le cours.' },
    { cls: 'mid', text: '50–69 % — Récitez les quatre libertés avec un exemple concret chacune.' },
    { cls: 'good', text: '70–94 % — Solide : refaites le trajet d’une commande et nommez chaque couche.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise : passez au chapitre 2, l’arborescence du système de fichiers.' }
  ],

  flashcards: [
    { q: 'Qui a créé UNIX, quand et où ?', a: 'Ken Thompson et Dennis Ritchie, en 1969, aux laboratoires Bell (AT&T) ; réécrit en C en 1973.' },
    { q: 'Les quatre libertés du logiciel libre ?', a: '0 : utiliser ; 1 : étudier et adapter ; 2 : redistribuer ; 3 : améliorer et diffuser.' },
    { q: 'Que garantit le copyleft de la GPL ?', a: 'Toute redistribution, modifiée ou non, se fait sous les mêmes conditions ; code source et libertés sont inséparables.' },
    { q: 'Que fait la commande pwd ?', a: 'Elle affiche le dossier où l’on se trouve (« vous êtes ici »).' }
  ],

  /** Contrat des exercices (A.5), extrait de la source unique ./chapitre1-exercices.js. */
  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
