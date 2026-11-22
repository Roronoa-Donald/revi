/**
 * Chapitres 4 à 6 du cours de Linux B1.
 *
 * Chapitre 4 : Debian 12 (installation, partitionnement, sources.list) : reconstruit au gabarit V2, voir ./chapitre4.js.
 * Chapitre 5 : utilisateurs, groupes, /etc/passwd et /etc/shadow.
 * Chapitre 6 : droits d'accès et scripts shell (TP2 du support).
 *
 * Les ateliers de code (trois exercices Bash par chapitre) sont injectés avant
 * le QCM par `scripts/generate-code-labs.js` à partir de
 * `server/exercises/b1-linux.js`.
 */
'use strict';

const { box } = require('../../../scripts/course-kit');

module.exports = [
  /* ==================== Chapitre 4 ==================== */
  // Reconstruit au gabarit V2 (Vague 2) : voir ./chapitre4.js (leçon, QCM) et ./chapitre4-exercices.js (exercices).
  // Les ateliers lx-c4-e1..e3 (scripts chmod, hors programme du chapitre 4) sont classés au chapitre 6, avec les leçons de droits.
  require('./chapitre4'),

  /* ==================== Chapitre 5 ==================== */
  /* ==================== Chapitre 5 ==================== */
  // Reconstruit au gabarit V2 (Vague 2) : voir ./chapitre5.js (leçon, QCM) et ./chapitre5-exercices.js (exercices).
  // Les ateliers lx-c5-e1..e3 (scripts de comptes simulés, hors programme du chapitre 5) sont classés au chapitre 6, avec leurs leçons.
  require('./chapitre5'),

  /* ==================== Chapitre 6 ==================== */
  // Reconstruit au gabarit V2 (Vague 2, dernier chapitre) : voir ./chapitre6.js (leçon, QCM) et ./chapitre6-exercices.js (exercices).
  // Décision d'architecture : le chapitre V2 présente la matière dans l'ordre pédagogique (blocs). Les leçons ci-dessous, historiques et
  // transitoires, restent disponibles en ANNEXE (`sections`, rendue après la matrice Notion) parce que les dix-huit ateliers Bash conservés
  // (lx-c1..c6-e1..e3, classés au chapitre 6, identifiants figés) les supposent : comptes, répertoires standard, liens, find, motifs Bash,
  // structure d'un script. Les trois anciennes leçons sur les droits (lire les droits, chmod, chown et chgrp) sont RETIRÉES de l'annexe : les
  // blocs 1 à 3 du chapitre reconstruit les remplacent, et les garder aurait dupliqué la matière. Faits corrigés à la source : le texte ne
  // parle plus de « chapitre 6 » comme d'un chapitre de scripts seuls, et ls -Rl (jamais enseigné) n'apparaît plus. À réécrire un jour avec
  // un chapitre 7 de scripts ; test F34 de tests/pratiques-lot2.test.js, F96 de tests/linux-lot2.test.js.
  {
    ...require('./chapitre6'),
    sections: [
      // Transitoire (Vague 2, chapitre 5) : les quatre leçons de l'ancien chapitre 5 (/etc/passwd, /etc/shadow et /etc/group, créer et supprimer
      // des comptes, groupes), déplacées ici TELLES QUELLES : les ateliers lx-c5-e1..e3 (scripts de comptes simulés) les supposent (F99, F100 et F106
      // lisent le chapitre 5 reconstruit, pas ces leçons). Deux erreurs de fait de l'ancien texte ont été corrigées (options de usermod, -m déplace). Le chapitre 5 reconstruit (./chapitre5.js) les remplace pour l'élève ; à réécrire avec ce chapitre.
      {
        title: 'Le fichier /etc/passwd',
        html: [
          '<p>Le fichier <code>/etc/passwd</code> contient les informations relatives à tous les ' +
          'utilisateurs du système : chaque ligne concerne un utilisateur, les champs sont séparés par le ' +
          'signe deux-points :</p>',
          '<pre><code>login:mot-de-passe:UID:GID:info-utilisateur:répertoire-principal:shell\n' +
          '\n' +
          'alice:x:1000:1000:Alice Diallo:/home/alice:/bin/bash\n' +
          '  │    │    │    │        │                  │           │\n' +
          '  │    │    │    │        │                  │           └ interpréteur lancé après connexion\n' +
          '  │    │    │    │        │                  └ maison de l’utilisateur (généralement /home/toto)\n' +
          '  │    │    │    │        └ nom complet, numéro de poste… (séparés par des virgules)\n' +
          '  │    │    │    └ GID : identifiant du groupe principal\n' +
          '  │    │    └ UID : identifiant numérique unique ; root = 0\n' +
          '  │    └ mot de passe (voir ci-dessous)\n' +
          '  └ identifiant de connexion</code></pre>',
          '<p>Le champ <strong>mot-de-passe</strong> de <code>/etc/passwd</code> prend plusieurs significations :</p>',
          '<table>\n' +
          '    <tr><th>Valeur</th><th>Signification</th></tr>\n' +
          '    <tr><td><code>x</code></td><td>le vérificateur se trouve dans /etc/shadow</td></tr>\n' +
          '    <tr><td><code>*</code> ou <code>!</code></td><td>valeur inutilisable comme mot de passe Unix</td></tr>\n' +
          '    <tr><td>champ vide</td><td>aucun mot de passe renseigné ; l’accès dépend de la politique d’authentification</td></tr>\n' +
          '  </table>',
          '<p>Dans <code>/etc/shadow</code>, un champ commençant par <code>!</code> verrouille le mot de passe ; ' +
          'cela n’interdit pas nécessairement les autres moyens de connexion, comme une clé SSH si la ' +
          'politique du système l’autorise. Root possède l’UID 0. La valeur 1000 est une convention ' +
          'fréquente pour le début des UID ordinaires, mais <code>UID_MIN</code> et les autres plages sont ' +
          'configurables. L’atelier utilise explicitement 1000 comme règle de simulation, pas comme preuve ' +
          'universelle de la nature d’un compte.</p>',
          box('pitfall', 'Piège — pourquoi passwd est lisible par tous', 'warning',
            '    <p><code>/etc/passwd</code> est accessible à tout le monde car certaines commandes ont besoin ' +
            'de la liste des utilisateurs ou de la correspondance login/UID. Les vérificateurs de mots de ' +
            'passe sont en général dans /etc/shadow — c’est le <code>x</code> du champ.</p>')
        ].join('\n')
      },
      {
        title: '/etc/shadow et /etc/group',
        html: [
          '<p>Le fichier <code>/etc/shadow</code>, à accès restreint, contient généralement un vérificateur ' +
          'issu d’un <strong>hachage de mot de passe</strong> avec un <strong>sel</strong>. Le système vérifie ' +
          'le mot de passe proposé en recalculant ce vérificateur : il ne le déchiffre pas. Le champ peut ' +
          'aussi contenir une valeur de verrouillage plutôt qu’une empreinte.</p>',
          '<p>Le fichier <code>/etc/group</code> décrit les groupes. La syntaxe d’une ligne :</p>',
          '<pre><code>groupe:*:GID:utilisateurs\n' +
          '\n' +
          'dev:*:1010:alice,bob\n' +
          '  │  │   │      │\n' +
          '  │  │   │      └ liste des membres, séparés par des virgules\n' +
          '  │  │   └ identifiant numérique unique du groupe\n' +
          '  │  └ champ historique, vide ou * ou x\n' +
          '  └ nom du groupe</code></pre>',
          box('mnemo', 'Mnémotechnique — « passwd décrit, shadow protège, group regroupe »', 'pin',
            '    <p>Trois fichiers, trois verbes : <strong>décrit</strong> (passwd, lisible par tous), ' +
            '<strong>protège</strong> (shadow, réservé à l’administrateur), <strong>regroupe</strong> ' +
            '(group, la liste des membres par groupe).</p>')
        ].join('\n')
      },
      {
        title: 'Créer, modifier, supprimer des comptes',
        html: [
          '<p>Les commandes d’administration (en root) :</p>',
          '<table>\n' +
          '    <tr><th>Action</th><th>Commande</th><th>Détail</th></tr>\n' +
          '    <tr><td>ajouter un utilisateur</td><td><code>useradd options login</code></td><td>ex. <code>useradd toto</code> crée toto</td></tr>\n' +
          '    <tr><td>supprimer un utilisateur</td><td><code>userdel options login</code></td><td>le répertoire n’est pas supprimé ; ajouter <code>-r</code> pour tout retirer</td></tr>\n' +
          '    <tr><td>modifier un compte</td><td><code>usermod options login</code></td><td>options propres à usermod (-d, -m, -l, -aG…)</td></tr>\n' +
          '    <tr><td>changer un mot de passe</td><td><code>passwd options login</code></td><td>ex. <code>passwd toto</code> ; sans login, c’est l’utilisateur courant</td></tr>\n' +
          '  </table>',
          '<p>Exemples de <code>usermod</code> du cours : <code>usermod -d /home/toto -m tutu</code> change ' +
          'le répertoire personnel de tutu en /home/toto en déplaçant le contenu de l’ancien dossier et en ' +
          'ajustant les droits ; <code>usermod -l toto tutu</code> renomme l’utilisateur tutu en toto — ce ' +
          'qui suppose que tutu n’est pas connecté au moment de la commande. Pour être effectives, les ' +
          'modifications imposent à l’utilisateur de se déloguer puis reloguer.</p>',
          '<p>Côté consultation : <code>whoami</code> affiche l’identité de l’utilisateur courant ; ' +
          '<code>who</code>, <code>users</code> et <code>w</code> listent les utilisateurs connectés sur la ' +
          'machine. L’administrateur peut changer n’importe quel mot de passe ; un utilisateur normal ne ' +
          'peut changer que le sien (l’ancien lui est alors demandé).</p>'
        ].join('\n')
      },
      {
        title: 'Créer et gérer des groupes',
        html: [
          '<p>Créer un groupe : <code>groupadd option groupe</code> — ex. <code>groupadd modem</code>. Le ' +
          'supprimer : <code>groupdel groupe</code> (ou <code>groupdel GID</code>), avec une contrainte ' +
          'importante : <strong>on ne peut pas supprimer un groupe qui est le groupe principal</strong> d’un ' +
          'utilisateur.</p>',
          '<p>Rattacher un utilisateur à un groupe passe par <code>usermod</code>, et le fichier ' +
          '<code>/etc/group</code> montre alors le login dans la liste des membres. L’atelier simule toute ' +
          'cette chaîne : créer des groupes, y rattacher des utilisateurs, répondre aux requêtes ' +
          'd’appartenance dans l’ordre de création des groupes — le même travail que les commandes réelles, ' +
          'sur une arborescence de texte.</p>',
          box('tech', 'Le cycle complet en une séance', 'terminal',
            '    <p><code>useradd tpsysteme</code> puis <code>useradd userVoisin</code>, vérifier dans ' +
            '<code>/etc/passwd</code>, créer le groupe de projet avec <code>groupadd</code>, y rattacher ' +
            'les deux comptes avec <code>usermod</code>, contrôler dans <code>/etc/group</code>. Ce cycle ' +
            'est exactement celui du TP noté.</p>')
        ].join('\n')
      },
      {
        title: 'Écrire ses premiers scripts Bash',
        html: [
          '<p>Un <strong>script shell</strong> est un fichier texte contenant des commandes. Sa première ' +
          'ligne est le <strong>shebang</strong> : <code>#!/bin/bash</code> — elle indique quel interpréteur ' +
          'exécuter le fichier. S’ajoutent ensuite les lectures d’entrée (<code>read</code>), les variables, ' +
          'les tests (<code>if</code>, <code>case</code>), les boucles (<code>for</code>, ' +
          '<code>while read</code>).</p>',
          '<pre><code>#!/bin/bash\n' +
          'read -r n\n' +
          'ok=0\n' +
          'for ((i=0; i&lt;n; i++)); do\n' +
          '  read -r niveau\n' +
          '  if [ "$niveau" = "OK" ]; then ok=$((ok + 1)); fi\n' +
          'done\n' +
          'echo "ok : $ok"\n' +
          '[ "$ok" -ge 1 ] &amp;&amp; echo "surveillance" || echo "nominal"</code></pre>',
          '<p>Les mêmes réflexes qu’en Python dans ce cours : lire les entrées <strong>dans l’ordre de ' +
          'l’énoncé</strong>, initialiser les compteurs <strong>avant</strong> la boucle, afficher le bilan ' +
          '<strong>après</strong>. Les tests comparent la sortie exactement : un espace de trop dans ' +
          '<code>echo "ok : $ok"</code> est une faute.</p>',
          box('objectifs', 'Ce que l’atelier fait tourner réellement', 'target',
            '    <p>Les ateliers historiques, classés à la suite des exercices de ce chapitre, sont des scripts ' +
            'Bash exécutés dans la page : chemins et arborescence, recherche et liens, comptes simulés, ' +
            'droits et rapports. Le même bash que celui de la salle TP — seule la machine change.</p>')
        ].join('\n')
      },
      // Transitoire (Vague 2) : leçons historiques qui précèdent les ateliers lx-c1-e1..e3 et lx-c2-e1..e3, déplacés ici depuis le
      // chapitre 2 (leur identifiant porte la progression des élèves). À réécrire avec ce chapitre ; test F34 de tests/pratiques-lot2.test.js.
      {
        title: "Se repérer dans l’arborescence : chemins et répertoires standard",
        html: "<p>Avant d’écrire la moindre commande, il faut savoir <em>où</em> l’on est. Le système de fichiers de Linux est un <strong>arbre</strong> qui part d’une racine unique, notée <code>/</code>. Chaque fichier ou répertoire s’y désigne par un <strong>chemin</strong> :</p><ul><li>un chemin <strong>absolu</strong> commence par <code>/</code> et se lit depuis la racine : <code>/home/user/docs</code> ;</li><li>un chemin <strong>relatif</strong> ne commence pas par <code>/</code> et se lit depuis le <strong>répertoire courant</strong> (celui où vous êtes, affiché par <code>pwd</code>) : depuis <code>/home/user/docs</code>, le chemin <code>cours/linux</code> désigne <code>/home/user/docs/cours/linux</code> ;</li><li><code>.</code> désigne le répertoire courant et <code>..</code> son parent : depuis <code>/var/log</code>, <code>../cache</code> mène à <code>/var/cache</code>.</li></ul><p>Quelques répertoires standard, à reconnaître au premier regard (le chapitre 2 les détaille) :</p><ul><li><code>/home</code> : répertoires personnels des utilisateurs ; <code>/root</code> : répertoire personnel de l’administrateur ;</li><li><code>/etc</code> : fichiers de configuration ; <code>/var</code> : données qui changent (journaux, files d’attente) ; <code>/tmp</code> : fichiers temporaires ;</li><li><code>/bin</code> : binaires essentiels (les commandes de base) ; <code>/usr</code> : applications et bibliothèques ; <code>/dev</code> : fichiers représentant les périphériques.</li></ul><p>Trois commandes suffisent pour commencer : <code>mkdir chemin</code> crée un répertoire, <code>touch chemin</code> crée un fichier vide et <code>ls</code> liste le contenu du répertoire courant.</p>"
      },
      {
        title: "Convention simplifiée de l’atelier sur les chemins",
        html: "<p>Dans l’atelier sur les chemins uniquement, « résoudre » un chemin relatif signifie afficher la concaténation textuelle du répertoire courant, d’une barre oblique et du chemin fourni. Ainsi, <code>/srv/app</code> et <code>../donnees</code> produisent <code>/srv/app/../donnees</code>, et la racine suivie de <code>etc</code> produit <code>//etc</code>. Ce n’est pas une normalisation ni une vérification de l’existence du chemin ou des liens symboliques. En usage réel, <code>..</code> désigne le répertoire parent ; la résolution dépend du système de fichiers.</p>"
      },
      {
        title: "Avant les ateliers : la structure minimale d’un script Bash",
        html: "<div class=\"box box--tech\"><div class=\"box__title\">Premier script : pas à pas</div><p>Un script contient des commandes pour le shell Bash. Commencez par lire une seule ligne puis l’afficher :</p><pre><code>#!/bin/bash\nread -r prenom\necho \"Bonjour $prenom\"</code></pre><p>La première ligne choisit l’interpréteur. <code>read -r prenom</code> lit une ligne et <code>echo</code> affiche une phrase. Si l’entrée est <code>Awa</code>, la sortie est <code>Bonjour Awa</code>. Essayez de remplacer le prénom avant de poursuivre.</p></div><details><summary>Pour plus tard : repères sur les conditions, boucles et tableaux (chapitre 6)</summary><div class=\"box box--tech\"><div class=\"box__title\">Lire et écrire un court script Bash (approfondi au chapitre 6, §4)</div><p>Vous venez de voir que le <strong>shell</strong> interprète les commandes. Dans les ateliers interactifs de ce cours, vos réponses sont écrites dans un script shell Bash. Voici les huit éléments dont vous aurez besoin :</p><ul><li><code>#!/bin/bash</code> (le <em>shebang</em>, en ligne 1) indique au système d’utiliser l’interpréteur Bash ;</li><li><code>read -r ma_variable</code> lit une ligne de texte sur l’entrée standard et la range dans <code>ma_variable</code> ; <code>echo \"$ma_variable\"</code> affiche son contenu ;</li><li><code>if [ \"$x\" = \"valeur\" ]; then ... else ... fi</code> teste une condition ; <code>case \"$x\" in motif) ... ;; *) ... ;; esac</code> distingue plusieurs cas (<code>*</code> attrape tous les autres) ;</li><li><code>for ((i=0; i&lt;n; i++)); do ... done</code> répète <code>n</code> fois ; <code>while read -r ligne; do ... done</code> lit l’entrée ligne par ligne jusqu’à sa fin ;</li><li><code>\"${chemin:0:1}\"</code> extrait le premier caractère de <code>chemin</code> (0 = position de départ, 1 = longueur) ;</li><li><code>\"$cwd/$chemin\"</code> colle deux variables avec un <code>/</code> entre elles ;</li><li>un <strong>tableau</strong> garde plusieurs valeurs : <code>liste=()</code> le crée vide, <code>liste+=(\"a\")</code> ajoute un élément, <code>\"${liste[@]}\"</code> donne tous les éléments et <code>${#liste[@]}</code> leur nombre ;</li><li>un script lit ses données au clavier ou sur l’entrée standard : c’est ce que les tests des ateliers lui envoient.</li></ul></div></details>"
      },
      // Transitoire (Vague 2, chapitre 3) : leçons historiques que les ateliers lx-c2-e3 et lx-c3-e1..e3 (liens, find, motifs Bash) supposent,
      // ou que des tests existants exigent (F96 : -ctime), déplacées ici depuis le chapitre 3 (reconstruit au gabarit V2). À réécrire avec ce chapitre.
      {
        title: "Les liens symboliques",
        html: "<p>La commande <code>ln</code> crée un <strong>lien physique</strong> ou <strong>symbolique</strong> (raccourci) vers un fichier ou un répertoire. L’option <code>-s</code> (voir <code>man ln</code>) crée le lien symbolique :</p>\n<pre><code>echo \"contenu\" &gt; fichiersource\nln -s fichiersource fichiercible\ncat fichiercible          → contenu\necho \"contenu2\" &gt;&gt; fichiersource\ncat fichiercible          → contenu\n                            contenu2</code></pre>\n<p><code>fichiercible</code> n’est <strong>pas un fichier stocké physiquement</strong> sur le disque : c’est juste un lien vers <code>fichiersource</code>. Toute modification de la source se lit à travers la cible — c’est exactement ce que simule l’exercice « liens symboliques » de l’atelier, en suivant la chaîne de liens jusqu’au fichier réel.</p>"
      },
      {
        title: "find : chercher selon tous les critères",
        html: "<p>La commande <code>find</code> cherche un fichier sous Linux. Une forme fréquente est :</p>\n<pre><code>find répertoire critères</code></pre>\n<p>Le répertoire est le chemin où la recherche s’exécute ; sans chemin explicite, GNU find utilise le répertoire courant. Les critères affinent la recherche. Les options les plus utilisées :</p>\n<table>\n    <tr><th>Critère</th><th>Filtre</th></tr>\n    <tr><td><code>-name</code></td><td>par rapport au nom du fichier</td></tr>\n    <tr><td><code>-type</code></td><td>par rapport au type du fichier</td></tr>\n    <tr><td><code>-size</code></td><td>par rapport à la taille du fichier</td></tr>\n    <tr><td><code>-ctime</code> / <code>-atime</code> / <code>-mtime</code></td><td>dernier changement d’état de l’inode / dernier accès / dernière modification du contenu</td></tr>\n    <tr><td><code>-user</code> / <code>-group</code></td><td>propriétaire / groupe du fichier</td></tr>\n    <tr><td><code>-perm</code></td><td>permissions du fichier</td></tr>\n  </table>\n<p>Par exemple, <code>chmod</code> peut modifier l’état de l’inode et donc le ctime sans changer le contenu ni son mtime. Le ctime n’est pas la date de création.</p>\n<p>Les exercices du cours de TP s’y entraînent : créer <code>fichier1</code>, <code>fichier2</code> et <code>testfichier1</code> dans <code>/tmp</code> puis trouver ceux qui commencent par « fich » (<code>find /tmp -name \"fich*\"</code>), trouver ceux qui commencent par « fich » ou « test », trouver tous les fichiers (<code>find /tmp -type f</code>). À la maison, l’atelier rejoue ces filtres en Bash sur une arborescence simulée.</p>"
      },
      {
        title: "Motifs Bash, unités binaires et /etc/passwd pour l’atelier",
        html: "<p>Les exercices de fin de chapitre simulent ces opérations en Bash sans toucher au disque réel. Quatre réflexes permettent de les aborder sans bloquer sur la syntaxe :</p>\n<ul>\n    <li><strong>Découper un chemin ou un champ sans boucle</strong> : en Bash, <code>${chemin##*/}</code> retire tout jusqu’au dernier <code>/</code> (comme <code>basename</code>), <code>${motif%%:*}</code> extrait ce qui précède <code>:</code> et <code>${motif#*:}</code> ce qui suit.</li>\n    <li><strong>Lire plusieurs champs séparés par <code>:</code></strong> : un fichier comme <code>/etc/passwd</code> range les comptes sur le modèle <code>login:UID:GID:shell</code>. L’idiome <code>IFS=\":\" read -r login uid gid shell &lt;&lt;&lt; \"$ligne\"</code> sépare directement les quatre variables.</li>\n    <li><strong>Convention des comptes sous Debian</strong> : les comptes système ont un <code>UID &lt; 1000</code> (ex. <code>root</code> à 0) et les comptes utilisateurs humains commencent à <code>UID ≥ 1000</code>.</li>\n    <li><strong>Unités binaires et zéros initiaux</strong> : dans les calculs de taille de l’atelier, <code>1 K = 1024</code> octets (1 Kio) et <code>1 M = 1048576</code> octets (1 Mio, à ne pas confondre avec le kilo décimal à 1000). Si un entier peut commencer par <code>0</code> (ex. <code>08</code>), écrire <code>$((10#$n))</code> force la base 10 et évite l’erreur octale.</li>\n  </ul>\n<pre><code># Extraire nom de base et décoder une ligne passwd :\nchemin=\"/var/log/syslog\"\nbase=\"${chemin##*/}\"     # → syslog\nIFS=\":\" read -r login uid gid shell &lt;&lt;&lt; \"alice:1000:1000:/bin/bash\"</code></pre>"
      }

    ]
  }
];
