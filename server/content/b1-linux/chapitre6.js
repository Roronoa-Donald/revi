'use strict';

/**
 * Chapitre 6 de « Linux B1 » au gabarit V2 (Vague 2) : dernier chapitre du cours.
 * Matière : l'ancien chapitre 6 « Droits d’accès et scripts shell (TP) » (faits conservés : les dix caractères de ls -l, les trois classes
 * propriétaire, groupe et autres, r=4 w=2 x=1, chmod en notation symbolique et octale, la différence entre = et +, -R, chown et chgrp avec
 * utilisateur:groupe, le shebang), restructurée en cinq blocs (analogie, exemple résolu, piège, mnémonique) et complétée : les droits d’un
 * répertoire (r, w, x et ls -d), le droit d’exécution d’un script, bash fichier contre ./fichier, le fil du TP (dossier partagé d’un service,
 * script de relevé). Retirés de ce chapitre : read, if, for, case, tableaux, motifs Bash et ls -R (jamais enseignés par un bloc : chapitre
 * sentinelle 7 du registre).
 * Décision d'architecture (voir chapitres-4-6.js) : les blocs ci-dessous sont le parcours de l'élève ; les leçons historiques que les dix-huit
 * ateliers Bash conservés supposent restent en annexe (`sections`), sans les trois anciennes leçons sur les droits qu'elles dupliquaient.
 * Contrat des champs : en-tête de scripts/chapter-template.js ; registre : server/content/b1-linux/notions.json.
 * Les exercices sont définis UNE fois, dans ./chapitre6-exercices.js (contrat + catalogue).
 * Honnêteté sur le terminal simulé (option de machine `permissions`) : la date de ls -l est fixe (12 nov. 09:30), aucun mot de passe n’existe
 * (sudo ne demande rien), pas d’identifiants numériques dans chown et chgrp, pas de bits spéciaux ni de listes de contrôle d’accès ; un script
 * n’y contient que des commandes du simulateur (ni variables, ni boucles, ni tests) et ne reçoit aucun argument.
 */

const exercises = require('./chapitre6-exercices');

const chapter = {
  template: 2,
  n: 6,
  title: 'Droits d’accès et scripts shell (TP)',
  short: 'Droits et scripts',
  toc: 'Lire les droits d’un fichier avec ls -l, les convertir et les modifier avec chmod, changer propriétaire et groupe avec chown et chgrp, comprendre les droits d’un dossier, rendre un script exécutable.',
  time: '≈ 3 h de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Sur une machine partagée, tout fichier appartient à quelqu’un et tout le monde ne peut pas tout faire : lire un devis, le modifier, lancer un script. ' +
      'Les droits d’accès décident, fichier par fichier, qui a le droit de faire quoi. Ce dernier chapitre du cours apprend à les lire, à les calculer et à les modifier.</p>' +
      '<p><strong>Fil du TP.</strong> Le service comptable d’un cabinet partage un dossier de travail : root le possède encore, et seuls les membres du groupe compta doivent y lire et écrire. ' +
      'Vous le préparez pas à pas (blocs 1 à 4), puis un collègue vous laisse un script de relevé que vous devez rendre exécutable (bloc 5).</p>',
    prereqs: [
      { ref: 'Ch.1 §7', notion: 'cmd.ls', text: '<code>ls</code> liste un dossier : une option lui fait afficher, pour chaque entrée, bien plus que son nom.' },
      { ref: 'Ch.3 §5', notion: 'cmd.cat', text: '<code>cat</code> affiche le contenu d’un fichier : il faut le droit de lecture pour y réussir.' },
      { ref: 'Ch.2 §4', notion: 'cmd.cd', text: '<code>cd</code> change de dossier courant : c’est une des actions que les droits d’un dossier autorisent ou refusent.' },
      { ref: 'Ch.1 §7', notion: 'cmd.echo', text: '<code>echo</code> affiche un texte : c’est la commande qui remplit les scripts d’exemple du bloc 5.' },
      { ref: 'Ch.4 §4', notion: 'concept.compte-root', text: 'Le compte root n’est pas arrêté par les droits des fichiers ; les utilisateurs ordinaires, si.' },
      { ref: 'Ch.4 §4', notion: 'cmd.sudo', text: '<code>sudo commande</code> exécute une seule commande en administrateur : changer le propriétaire d’un fichier en fait partie.' },
      { ref: 'Ch.5 §5', notion: 'concept.groupe-secondaire', text: 'Un compte appartient à un groupe principal et à des groupes secondaires : les droits « du groupe » concernent tous ses membres, par l’un ou l’autre.' }
    ]
  },

  objectives: [
    { text: '<strong>lire</strong> une ligne de <code>ls -l</code> (type, trois triplets rwx, propriétaire, groupe) et dire ce que peut faire un compte donné ;', covers: ['q1', 'q2', 'lx-c6-e4', 'lx-c6-e5'] },
    { text: '<strong>convertir</strong> des droits entre notation symbolique et octale, et les <strong>modifier</strong> avec <code>chmod</code> ;', covers: ['q3', 'q4', 'q5', 'lx-c6-e6', 'lx-c6-e7'] },
    { text: '<strong>changer</strong> le propriétaire et le groupe d’un fichier ou d’un dossier avec <code>chown</code> et <code>chgrp</code>, en administrateur ;', covers: ['q6', 'q7', 'q8', 'lx-c6-e8', 'lx-c6-e9'] },
    { text: '<strong>appliquer</strong> les droits r, w et x à un <strong>dossier</strong> et monter un dossier partagé par un groupe ;', covers: ['q9', 'q10', 'lx-c6-e10', 'lx-c6-e12'] },
    { text: '<strong>rendre un script exécutable</strong> et le lancer de deux façons, avec <code>bash</code> et avec <code>./</code>.', covers: ['q11', 'q12', 'q13', 'lx-c6-e11', 'lx-c6-e13'] }
  ],

  blocks: [
    {
      title: 'Lire les droits : ls -l, rwx et les trois classes',
      notions: ['opt.ls-l', 'concept.droits-rwx', 'concept.classes-ugo'],
      explanation:
        '<p>Les <strong>droits d’accès</strong> d’un fichier disent qui peut le lire, le modifier ou l’exécuter. On les lit avec <code>ls -l</code>, qui affiche une ligne par entrée :</p>' +
        '<pre>-rw-rw-r-- 1 jade labo 840 3 mars 14:05 notes.md\n│└┬┘└┬┘└┬┘ │  │    │    │    │          └ nom\n│ │  │  │  │  │    │    │    └ date de dernière modification\n│ │  │  │  │  │    │    └ taille, en octets\n│ │  │  │  │  │    └ groupe propriétaire\n│ │  │  │  │  └ propriétaire\n│ │  │  │  └ nombre de liens (1 pour un fichier ordinaire)\n│ │  │  └ droits des autres\n│ │  └ droits du groupe\n│ └ droits du propriétaire\n└ type : - fichier ordinaire, d dossier, l lien symbolique</pre>' +
        '<p>Les dix premiers caractères forment le type, puis <strong>trois triplets</strong> de trois lettres, pour trois <strong>classes</strong> : le <strong>propriétaire</strong> (u, comme user), le <strong>groupe</strong> propriétaire (g) et <strong>tous les autres</strong> (o, comme others). ' +
        'Dans chaque triplet, une lettre signale un droit accordé et un tiret un droit refusé : <strong>r</strong> pour lire (read), <strong>w</strong> pour modifier (write), <strong>x</strong> pour exécuter (execute). Ici, <code>rw-</code> veut dire lecture et écriture, pas d’exécution.</p>' +
        '<p>Une seule classe s’applique à un utilisateur donné, la première qui le concerne : le propriétaire s’il l’est, sinon le groupe s’il en est membre (principal ou secondaire), sinon les autres. Les droits ne s’additionnent pas d’une classe à l’autre. ' +
        'Le compte root n’est pas arrêté par ces droits de lecture et d’écriture.</p>' +
        '<p>Quand on liste un dossier avec <code>ls -l</code>, la première ligne, « total », donne la place occupée par ses entrées. Dans le terminal simulé du cours, la date est une valeur fixe, « 12 nov. 09:30 » : seule la forme compte.</p>',
      analogy:
        'un immeuble de bureaux avec trois sortes de badges. Chaque porte porte trois étiquettes : ce que peut faire le <strong>locataire</strong>, ce que peut faire <strong>l’équipe</strong> de l’étage, ce que peut faire <strong>un visiteur</strong>. ' +
        'Le gardien lit l’étiquette de la première catégorie à laquelle vous appartenez et s’arrête là : être de l’équipe ne vous donne pas aussi les droits du visiteur.',
      worked: {
        title: 'dire ce que peuvent faire sam et ines sur un fichier',
        steps: [
          { label: 'Séparer les dix caractères', before: '-rw-rw-r-- 1 jade labo 840 3 mars 14:05 notes.md', after: 'type -, puis les triplets rw-, rw-, r--' },
          { label: 'Lire le type et les identités', before: '-  jade  labo', after: 'un fichier ordinaire, propriétaire jade, groupe labo' },
          { label: 'Trouver la classe de sam (membre de labo)', before: 'sam n’est pas jade, mais il appartient à labo', after: 'la classe groupe s’applique : rw-, il peut lire et modifier, pas exécuter' },
          { label: 'Trouver la classe d’ines (aucun lien avec le fichier)', before: 'ines n’est ni jade, ni membre de labo', after: 'la classe autres s’applique : r--, elle peut lire seulement' }
        ]
      },
      pitfall: {
        symptom: 'Une élève, propriétaire d’un fichier en <code>r--rw-rw-</code>, croit pouvoir le modifier parce que son groupe a le droit d’écrire.',
        correction: 'Une seule classe s’applique, et pour le propriétaire c’est la première : ses droits sont <code>r--</code>, il ne peut pas écrire. Le propriétaire peut toutefois changer les droits du fichier avec <code>chmod</code> (bloc 2).',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        '<strong>Dix caractères</strong> : le type, puis <strong>u g o</strong> (propriétaire, groupe, autres), trois lettres chacun, <strong>r w x</strong> ou un tiret. ' +
        '<strong>Une seule classe</strong> s’applique : la première qui vous concerne.',
      practice: ['lx-c6-e4', 'lx-c6-e5']
    },
    {
      title: 'chmod : symbolique et octal',
      notions: ['concept.droits-octal', 'concept.chmod-symbolique', 'cmd.chmod', 'opt.chmod-R'],
      explanation:
        '<p>La commande <code>chmod</code> (change mode) modifie les droits d’un fichier ; le propriétaire peut le faire pour ses fichiers, root pour tous. Elle accepte deux écritures.</p>' +
        '<p>La <strong>notation octale</strong> donne un chiffre par classe, dans l’ordre propriétaire, groupe, autres. Chaque chiffre est la somme des poids des droits accordés : <strong>r vaut 4, w vaut 2, x vaut 1</strong>, un tiret ne compte pas.</p>' +
        '<table>\n    <tr><th>Triplet</th><th>Calcul</th><th>Chiffre</th></tr>\n    <tr><td><code>rwx</code></td><td>4 + 2 + 1</td><td>7</td></tr>\n    <tr><td><code>rw-</code></td><td>4 + 2</td><td>6</td></tr>\n    <tr><td><code>r-x</code></td><td>4 + 1</td><td>5</td></tr>\n    <tr><td><code>r--</code></td><td>4</td><td>4</td></tr>\n    <tr><td><code>---</code></td><td>0</td><td>0</td></tr>\n  </table>' +
        '<p>Ainsi <code>rwxr-x---</code> se note 750 : <code>chmod 750 fichier</code>. L’octal fixe les trois classes d’un coup.</p>' +
        '<p>La <strong>notation symbolique</strong> décrit un changement : une <strong>classe</strong> (u, g, o, ou a pour toutes), une <strong>action</strong> (<code>+</code> ajoute, <code>-</code> retire, <code>=</code> fixe exactement) et des <strong>lettres</strong> (r, w, x). ' +
        'Les classes se cumulent : <code>ug+x</code> agit sur le propriétaire et le groupe, <code>go-w</code> sur le groupe et les autres, <code>u=rw,g=r,o=</code> règle les trois classes d’un coup (une classe suivie de rien n’a aucun droit). ' +
        'Écrivez toujours la classe : c’est plus lisible, et le résultat ne dépend alors de rien d’autre.</p>' +
        '<p>Piège classique : <code>=</code> remplace tous les droits de la classe, alors que <code>+</code> n’ajoute que ceux que l’on cite. Depuis le mode 440, « <code>ug=rwx</code> » donne 770 et « <code>ug+wx</code> » donne aussi 770 ; depuis 400, ils donnent respectivement 770 et 730 : les droits de départ comptent.</p>' +
        '<p>L’option <code>-R</code> rend la commande <strong>récursive</strong> : <code>chmod -R 750 dossier</code> applique le mode au dossier et à tout ce qu’il contient. Attention : elle donne le même mode aux fichiers et aux sous-dossiers.</p>' +
        '<p>Après chaque changement, on contrôle avec <code>ls -l</code> : la preuve se lit sur la sortie.</p>',
      analogy:
        'la carte d’accès d’un cabinet. L’<strong>octal</strong> est la carte remplie d’un seul coup : trois chiffres, un par catégorie de personnes. La <strong>notation symbolique</strong> est la retouche : « retirer l’accès aux visiteurs », « ajouter l’écriture à l’équipe ». ' +
        'Le signe <code>=</code> réécrit toute la case de la catégorie ; <code>+</code> et <code>-</code> n’y changent qu’une ligne.',
      worked: {
        title: 'fermer un dossier à tout le monde, sauf à son groupe en lecture',
        steps: [
          { label: 'Lire les droits de départ', before: 'ls -l → drwxr-xr-x 2 jade labo 4096 3 mars 14:05 projet', after: 'rwx pour jade, r-x pour le groupe, r-x pour les autres' },
          { label: 'Choisir le résultat voulu', before: 'propriétaire tout, groupe lecture et traversée, autres rien', after: 'rwxr-x--- : 7, 5, 0' },
          { label: 'Écrire la commande en octal', before: 'chmod 750 projet', after: 'trois chiffres : les droits des trois classes sont fixés d’un coup' },
          { label: 'Ou la retouche symbolique, avec le même résultat', before: 'chmod o-rx projet', after: 'seuls les droits r et x des autres sont retirés' },
          { label: 'Contrôler', before: 'ls -l', after: 'drwxr-x--- 2 jade labo 4096 3 mars 14:05 projet' }
        ]
      },
      pitfall: {
        symptom: 'Un élève veut ajouter l’écriture au groupe d’un fichier et tape <code>chmod g=w fichier</code> : le groupe perd la lecture qu’il avait.',
        correction: 'Le signe <code>=</code> remplace tous les droits de la classe : seul <code>w</code> reste. Pour ajouter sans rien retirer, on écrit <code>chmod g+w fichier</code>. Contrôlez toujours le résultat avec <code>ls -l</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        '<strong>r4 w2 x1</strong> : on additionne par triplet, trois chiffres dans l’ordre <strong>u g o</strong>. En symbolique : <strong>+</strong> ajoute, <strong>-</strong> retire, <strong>=</strong> remplace. <strong>-R</strong> descend dans le dossier.',
      practice: ['lx-c6-e6', 'lx-c6-e7']
    },
    {
      title: 'chown et chgrp : propriétaire et groupe d’un fichier',
      notions: ['cmd.chown', 'cmd.chgrp', 'opt.chown-R', 'opt.chgrp-R'],
      explanation:
        '<p>Chaque fichier a un <strong>propriétaire</strong> et un <strong>groupe propriétaire</strong>, visibles dans <code>ls -l</code>. Un fichier créé par root appartient à root tant qu’on ne l’a pas donné à quelqu’un d’autre.</p>' +
        '<table>\n    <tr><th>Commande</th><th>Effet</th></tr>\n    <tr><td><code>sudo chown jade fichier</code></td><td>change le propriétaire, pas le groupe</td></tr>\n    <tr><td><code>sudo chown jade:labo fichier</code></td><td>change le propriétaire et le groupe, en une seule commande</td></tr>\n    <tr><td><code>sudo chgrp labo fichier</code></td><td>change seulement le groupe propriétaire</td></tr>\n    <tr><td><code>sudo chown -R jade:labo dossier</code></td><td>idem pour le dossier et tout son contenu</td></tr>\n  </table>' +
        '<p>Donner un fichier à un autre compte est réservé à l’administrateur : un utilisateur ordinaire reçoit « Opération non permise » ; on précède donc la commande de <code>sudo</code>. ' +
        'L’option <code>-R</code> fonctionne comme pour <code>chmod</code> : la commande descend dans le dossier et touche chaque entrée. <code>chgrp -R</code> en fait autant pour le seul groupe.</p>' +
        '<p>Le groupe n’est pas le seul réglage utile : chown et chgrp changent <em>qui</em> possède le fichier, mais pas <em>ce qu’il peut faire</em>. Le plus souvent, on enchaîne les deux : on donne le fichier à un groupe, puis on règle ses droits avec <code>chmod</code>.</p>' +
        '<p>Dans le terminal simulé du cours, <code>sudo</code> ne demande aucun mot de passe, et chown et chgrp n’acceptent que des noms de comptes et de groupes (pas de numéros UID ni GID).</p>',
      analogy:
        'un registre de propriété. <code>chown</code> change le nom du <strong>titulaire</strong> sur la carte grise, ce que seule la préfecture (root) a le droit d’inscrire ; <code>chgrp</code> change la mention « <strong>attribué à l’équipe</strong> ». ' +
        'Changer le titulaire ne dit pas ce que le conducteur a le droit de faire de la voiture : c’est <code>chmod</code> qui règle cela.',
      worked: {
        title: 'donner un fichier créé par root à jade et au groupe labo',
        steps: [
          { label: 'Lire la situation', before: 'ls -l → -rw-r----- 1 root root 300 3 mars 14:05 facture.txt', after: 'propriétaire root, groupe root' },
          { label: 'Changer propriétaire et groupe d’un coup', before: 'sudo chown jade:labo facture.txt', after: 'une seule commande règle les deux, avec sudo' },
          { label: 'Contrôler', before: 'ls -l', after: '-rw-r----- 1 jade labo 300 3 mars 14:05 facture.txt' },
          { label: 'Étendre à un dossier entier', before: 'sudo chown -R jade:labo factures', after: 'le dossier et chaque entrée qu’il contient passent à jade et à labo' }
        ]
      },
      pitfall: {
        symptom: 'Un élève tape <code>chown jade facture.txt</code> sans <code>sudo</code>, lit « Opération non permise » et croit avoir mal écrit la commande.',
        correction: 'La syntaxe est correcte : c’est le droit qui manque, car seul root donne un fichier à un autre compte. Refaites la commande avec <code>sudo</code> devant, puis contrôlez avec <code>ls -l</code>.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        '<strong>chown</strong> : le <strong>propriétaire</strong> (own), et le groupe avec <code>utilisateur:groupe</code>. <strong>chgrp</strong> : le <strong>groupe</strong> seulement. <strong>-R</strong> pour tout le dossier ; pour changer le propriétaire, <strong>sudo</strong> devant (seul l’administrateur le peut).',
      practice: ['lx-c6-e8', 'lx-c6-e9']
    },
    {
      title: 'Les droits d’un dossier et le dossier partagé',
      notions: ['concept.droits-repertoire', 'opt.ls-d', 'opt.chmod-R'],
      explanation:
        '<p>Les lettres r, w et x n’ont pas le même sens sur un <strong>dossier</strong> que sur un fichier :</p>' +
        '<table>\n    <tr><th>Droit</th><th>Sur un fichier</th><th>Sur un dossier</th></tr>\n    <tr><td><code>r</code></td><td>lire le contenu</td><td>lister les noms des entrées</td></tr>\n    <tr><td><code>w</code></td><td>modifier le contenu</td><td>créer, renommer ou supprimer des entrées (avec x)</td></tr>\n    <tr><td><code>x</code></td><td>exécuter le fichier</td><td>entrer dans le dossier et le traverser</td></tr>\n  </table>' +
        '<p>Le droit <strong>x</strong> d’un dossier est la porte : sans lui, on ne peut ni y entrer avec <code>cd</code>, ni atteindre ce qu’il contient par son chemin, et r et w ne servent plus à rien. Avec x seul, on peut traverser le dossier pour atteindre un fichier dont on connaît le chemin, mais on ne peut pas lister son contenu. ' +
        'Pour supprimer un fichier, ce sont les droits <strong>du dossier</strong> qui comptent (w et x), quels que soient ceux du fichier lui-même.</p>' +
        '<p>Pour voir la ligne de droits d’un dossier lui-même, et non la liste de son contenu, on ajoute l’option <code>-d</code> : <code>ls -ld dossier</code> affiche une seule ligne, celle du dossier.</p>' +
        '<pre>jade@debian:~$ ls -ld echanges\ndrwxr-x--- 2 jade labo 4096 12 nov. 09:30 echanges</pre>' +
        '<p><strong>Monter un dossier partagé</strong> demande trois gestes, dans cet ordre : le donner au bon groupe (<code>chgrp</code>), régler ses droits (<code>chmod</code>), contrôler (<code>ls -ld</code> pour le dossier, <code>ls -l</code> pour son contenu). ' +
        'Avec <code>-R</code>, le groupe et les droits s’appliquent aussi aux fichiers qu’il contient : <code>sudo chgrp -R labo echanges</code>, <code>sudo chmod -R 770 echanges</code>.</p>',
      analogy:
        'une salle d’archives fermée à clé. Le droit <strong>x</strong> est la clé de la porte : sans elle, on ne passe pas, et les autres droits sont inutiles. Le droit <strong>r</strong> permet de lire les étiquettes des cartons sur les étagères ; ' +
        'le droit <strong>w</strong> d’en ajouter, d’en retirer, d’en renommer.',
      worked: {
        title: 'dire ce que sam et ines peuvent faire dans un dossier',
        steps: [
          { label: 'Lire la ligne du dossier', before: 'ls -ld echanges → drwxr-x--- 2 jade labo 4096 12 nov. 09:30 echanges', after: 'jade rwx, groupe labo r-x, autres ---' },
          { label: 'Cas de sam (membre de labo)', before: 'classe groupe : r-x', after: 'il peut lister (r) et entrer avec cd (x), mais pas y créer de fichier (pas de w)' },
          { label: 'Cas d’ines (ni jade, ni membre de labo)', before: 'classe autres : ---', after: 'ni lister, ni entrer, ni créer : tout est refusé' }
        ]
      },
      pitfall: {
        symptom: 'Une élève ouvre le droit de lecture d’un dossier à son groupe (<code>r--</code>) et s’étonne que <code>cd</code> soit refusé pour ses collègues.',
        correction: 'Pour entrer dans un dossier, il faut le droit <strong>x</strong>, pas r : r seul permet de lister les noms. Un dossier de travail partagé a donc besoin de <code>rwx</code> pour le groupe.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        'Sur un dossier : <strong>r</strong> = lister, <strong>x</strong> = entrer, <strong>w</strong> = modifier le contenu. Sans x, rien d’autre ne sert. <strong>ls -ld</strong> : la ligne du dossier, pas son contenu.',
      practice: ['lx-c6-e10', 'lx-c6-e12']
    },
    {
      title: 'Scripts shell : droit d’exécution, bash et ./',
      notions: ['concept.script-shell', 'concept.shebang', 'concept.droit-execution', 'concept.exec-script', 'cmd.bash'],
      explanation:
        '<p>Un <strong>script shell</strong> est un fichier texte qui contient des commandes, une par ligne, que le shell exécute dans l’ordre. Sa première ligne est en général le <strong>shebang</strong> : <code>#!</code> suivi du chemin du programme qui doit lire le script, par exemple <code>#!/bin/bash</code>.</p>' +
        '<pre>#!/bin/bash\necho "Relevé terminé"</pre>' +
        '<p>Il y a deux façons de lancer un script.</p>' +
        '<table>\n    <tr><th>Commande</th><th>Droit nécessaire</th><th>Ce qui se passe</th></tr>\n    <tr><td><code>bash script.sh</code></td><td>lecture (r)</td><td>bash lit le fichier et exécute ses commandes ; le shebang n’intervient pas</td></tr>\n    <tr><td><code>./script.sh</code></td><td>exécution (x)</td><td>le système lit le shebang et lance le programme qu’il désigne</td></tr>\n  </table>' +
        '<p>Le <strong>droit d’exécution</strong> (x) n’est pas donné à la création : un script fraîchement écrit refuse de démarrer par son chemin avec « Permission non accordée ». On le lui ajoute avec <code>chmod u+x script.sh</code> (pour le seul propriétaire) ou <code>chmod a+x script.sh</code> (pour tout le monde), puis on le lance avec <code>./script.sh</code>. ' +
        'Le <code>./</code> signifie « le fichier du dossier courant » : le shell ne cherche pas les commandes dans le dossier courant, il faut donc lui donner le chemin.</p>' +
        '<p>Dans le terminal simulé du cours, un script ne contient que des commandes du simulateur (comme <code>echo</code>) : ni variables, ni boucles, ni tests, et il ne reçoit aucun argument. ' +
        'Pour lancer un fichier par son chemin, le terminal doit y autoriser l’exécution ; un exercice vous l’indique. Les ateliers historiques de ce chapitre, eux, utilisent un vrai Bash.</p>',
      analogy:
        'une recette de cuisine. Le fichier est la recette : n’importe qui peut la <strong>lire</strong> (r) et la faire exécuter par un cuisinier, c’est <code>bash recette.sh</code>. Pour qu’elle devienne un plat que le restaurant <strong>sert tout seul</strong> (<code>./recette.sh</code>), ' +
        'il faut en plus l’inscrire à la carte, c’est le droit <strong>x</strong>, et préciser qui la prépare, c’est le shebang.',
      worked: {
        title: 'lancer un script qui vient d’être écrit',
        steps: [
          { label: 'Lancer avec bash', before: 'bash bonjour.sh', after: 'Bonjour : le droit de lecture suffit' },
          { label: 'Lancer par son chemin, sans droit x', before: './bonjour.sh', after: 'bash: ./bonjour.sh: Permission non accordée' },
          { label: 'Ajouter le droit d’exécution au propriétaire', before: 'chmod u+x bonjour.sh', after: 'ls -l montre -rwxr--r-- : le x du propriétaire est apparu' },
          { label: 'Relancer par son chemin', before: './bonjour.sh', after: 'Bonjour : le script s’exécute directement' }
        ]
      },
      pitfall: {
        symptom: 'Une élève ajoute le droit x à son script, puis tape <code>bonjour.sh</code> sans <code>./</code> : le shell répond « commande introuvable ».',
        correction: 'Le shell ne cherche pas dans le dossier courant : il faut donner le chemin, donc <code>./bonjour.sh</code>. Le droit x ne suffit pas, il faut aussi désigner le fichier par son chemin.',
        source: 'hypothèse du rédacteur, à confronter à des copies d’élèves'
      },
      mnemonic:
        'Deux façons de lancer : <strong>bash fichier</strong> (il suffit de pouvoir <strong>lire</strong>) ou <strong>./fichier</strong> (il faut <strong>x</strong>, un shebang et le chemin). <strong>chmod u+x</strong> donne le droit au propriétaire.',
      practice: ['lx-c6-e11', 'lx-c6-e13']
    }
  ],

  memo: {
    items: [
      { term: 'ls -l', line: 'dix caractères (type + trois triplets u, g, o), nombre de liens, propriétaire, groupe, taille, date, nom ; une seule classe s’applique', example: '-rw-rw-r-- 1 jade labo 840 3 mars 14:05 notes.md' },
      { term: 'Octal', line: 'r=4, w=2, x=1, un chiffre par classe dans l’ordre u g o', example: 'rwxr-x--- = 750' },
      { term: 'chmod symbolique', line: 'classe (u g o a) + action (+ - =) + lettres (r w x) ; = remplace toute la classe, + ajoute ; -R pour un dossier', example: 'chmod g+w fichier' },
      { term: 'chown et chgrp', line: 'chown change le propriétaire (utilisateur:groupe pour les deux), chgrp le groupe seul ; réservé à root : sudo ; -R pour un dossier', example: 'sudo chown -R jade:labo dossier' },
      { term: 'Dossier', line: 'r = lister, x = entrer et traverser, w = créer ou supprimer des entrées (avec x) ; ls -ld montre la ligne du dossier', example: 'ls -ld echanges' },
      { term: 'Script', line: 'shebang en première ligne ; bash fichier demande r, ./fichier demande x et le chemin ; chmod u+x donne le droit', example: 'chmod u+x script.sh' }
    ],
    pitfalls: [
      'Une seule classe s’applique : le propriétaire d’un fichier n’hérite pas des droits du groupe.',
      'En octal, on additionne par triplet : 750 et non 7 + 5 + 0.',
      '= remplace tous les droits de la classe, + n’ajoute que ceux que l’on cite.',
      'chown et chgrp ne règlent pas les droits : c’est chmod qui le fait.',
      'Sur un dossier, sans x, ni r ni w ne servent à rien.',
      'Lancé seul, un script exige ./ devant son nom (./script.sh) ; avec bash, le nom suffit (bash script.sh).'
    ]
  },

  questions: [
    {
      stem: 'Que peut faire sur un fichier « -rwxr-x--- » un compte qui n’est ni son propriétaire ni membre de son groupe ?',
      opts: [
        'Le lire et l’exécuter, comme le groupe',
        'Le lire, sans pouvoir l’exécuter',
        'Rien : la classe des autres est ---',
        'L’exécuter, sans pouvoir le lire'
      ],
      answer: 2,
      exp: 'Seule la classe « autres » lui est applicable : son triplet est ---, aucun droit.',
      refutations: {
        '0': 'Faux : r-x est le triplet du groupe ; ce compte n’en fait pas partie, c’est la classe des autres qui s’applique.',
        '1': 'Faux : le droit de lecture manque aussi à la classe des autres, dont le triplet est ---.',
        '3': 'Faux : l’exécution n’est pas accordée non plus aux autres ; tous les droits manquent.'
      },
      notions: ['concept.droits-rwx', 'concept.classes-ugo']
    },
    {
      stem: 'Dans une ligne de ls -l, que désigne le « d » du début de « drwxr-xr-x » ?',
      opts: [
        'Un dossier',
        'Un fichier ordinaire',
        'Un lien symbolique',
        'Un droit de suppression'
      ],
      answer: 0,
      exp: 'Le premier caractère donne le type : d pour un dossier, - pour un fichier ordinaire, l pour un lien symbolique.',
      refutations: {
        '1': 'Faux : un fichier ordinaire est signalé par un tiret en première position.',
        '2': 'Faux : un lien symbolique est signalé par la lettre l.',
        '3': 'Faux : les droits sont les lettres r, w et x des triplets suivants ; le premier caractère n’est pas un droit.'
      },
      notions: ['opt.ls-l']
    },
    {
      stem: 'Que vaut rw-r----- en notation octale ?',
      opts: [
        '644',
        '640',
        '604',
        '750'
      ],
      answer: 1,
      exp: 'rw- = 4 + 2 = 6, r-- = 4, --- = 0 : on obtient 640.',
      refutations: {
        '0': 'Faux : 644 donnerait aussi la lecture aux autres (r-- au lieu de ---).',
        '2': 'Faux : 604 laisserait la lecture aux autres et la retirerait au groupe (rw-, ---, r--).',
        '3': 'Faux : 750 est rwxr-x--- : le x est ajouté au propriétaire et au groupe (rwx au lieu de rw-, r-x au lieu de r--).'
      },
      notions: ['concept.droits-octal']
    },
    {
      stem: 'Un fichier est en mode 640. Quel mode a-t-il après « chmod g+w fichier » ?',
      opts: [
        '620',
        '640',
        '660',
        '600'
      ],
      answer: 2,
      exp: 'Le groupe avait r-- (4) ; l’ajout de w fait rw- (6) : le mode devient 660.',
      refutations: {
        '0': 'Faux : 620 serait le résultat de g=w, qui remplace tout le triplet du groupe ; avec + on ajoute et le groupe garde sa lecture.',
        '1': 'Faux : l’écriture est ajoutée au groupe, le mode change.',
        '3': 'Faux : 600 retirerait au groupe tous ses droits ; la commande en ajoute un.'
      },
      notions: ['concept.chmod-symbolique', 'cmd.chmod']
    },
    {
      stem: 'Un fichier est en mode 400. Quel mode a-t-il après « chmod ug+wx fichier » ?',
      opts: [
        '770',
        '700',
        '430',
        '730'
      ],
      answer: 3,
      exp: 'Le propriétaire passe de r-- à rwx (7) ; le groupe, qui n’avait rien, reçoit w et x seulement : -wx (3) ; les autres restent à 0 : 730.',
      refutations: {
        '0': 'Faux : 770 serait le résultat de ug=rwx ; avec + on n’ajoute que w et x, et le groupe n’avait pas r.',
        '1': 'Faux : le groupe reçoit aussi w et x, son chiffre n’est donc pas 0.',
        '2': 'Faux : 430 ne correspond pas à ces droits ; le propriétaire reçoit w et x en plus de r, donc 7.'
      },
      notions: ['concept.chmod-symbolique', 'concept.droits-octal']
    },
    {
      stem: 'Qui peut changer le propriétaire d’un fichier avec chown ?',
      opts: [
        'Seul root, en pratique en préfixant la commande de sudo',
        'Le propriétaire actuel du fichier',
        'Tout membre du groupe du fichier',
        'Tout utilisateur, du moment que le fichier est dans son dossier personnel'
      ],
      answer: 0,
      exp: 'Changer le propriétaire d’un fichier est réservé à l’administrateur : on précède la commande de sudo. Un utilisateur ordinaire reçoit « Opération non permise ».',
      refutations: {
        '1': 'Faux : même le propriétaire actuel ne peut pas donner son fichier à un autre compte ; la commande est refusée.',
        '2': 'Faux : l’appartenance au groupe du fichier ne donne pas ce droit.',
        '3': 'Faux : le dossier où se trouve le fichier ne change rien à la règle.'
      },
      notions: ['cmd.chown', 'cmd.sudo']
    },
    {
      stem: 'Que fait « sudo chown -R awa:compta archives » ?',
      opts: [
        'Il change seulement le propriétaire du dossier archives',
        'Il change le propriétaire et le groupe d’archives et de tout son contenu',
        'Il change seulement le groupe des fichiers de archives',
        'Il règle les droits d’archives en lecture seule'
      ],
      answer: 1,
      exp: 'utilisateur:groupe change les deux d’un coup, et -R étend la commande au dossier et à tout ce qu’il contient.',
      refutations: {
        '0': 'Faux : la forme awa:compta change aussi le groupe, et -R étend la commande au contenu.',
        '2': 'Faux : chown avec utilisateur:groupe change le propriétaire autant que le groupe, et le dossier lui-même est concerné.',
        '3': 'Faux : chown ne règle jamais les droits ; c’est chmod qui s’en occupe.'
      },
      notions: ['cmd.chown', 'opt.chown-R']
    },
    {
      stem: 'Quelle commande change seulement le groupe propriétaire de rapport.txt, sans toucher à son propriétaire ?',
      opts: [
        'sudo chgrp compta rapport.txt',
        'sudo chown compta rapport.txt',
        'sudo chmod compta rapport.txt',
        'sudo chgrp rapport.txt compta'
      ],
      answer: 0,
      exp: 'chgrp prend le nom du groupe puis celui du fichier, et ne modifie que le groupe.',
      refutations: {
        '1': 'Faux : chown compta rapport.txt ferait de compta le propriétaire du fichier, pas son groupe.',
        '2': 'Faux : chmod règle les droits et attend un mode, pas un nom de groupe.',
        '3': 'Faux : l’ordre est inversé : chgrp attend d’abord le groupe, puis le fichier.'
      },
      notions: ['cmd.chgrp']
    },
    {
      stem: 'Un dossier est en drwxr-x---, groupe compta. Que peut faire un membre de compta qui n’en est pas le propriétaire ?',
      opts: [
        'Y créer et y supprimer des fichiers, comme le fait son propriétaire',
        'Rien : seul le propriétaire y accède',
        'Seulement le lister, sans y entrer',
        'Y entrer et le lister, sans y créer de fichier'
      ],
      answer: 3,
      exp: 'La classe groupe est r-x : r permet de lister, x d’entrer ; sans w, il ne peut ni créer ni supprimer d’entrée.',
      refutations: {
        '0': 'Faux : créer ou supprimer demande le droit w, que le groupe n’a pas ici.',
        '1': 'Faux : le groupe a r-x, il accède au dossier ; seules les écritures lui sont refusées.',
        '2': 'Faux : x lui permet bien d’entrer dans le dossier, en plus de le lister.'
      },
      notions: ['concept.droits-repertoire', 'concept.classes-ugo']
    },
    {
      stem: 'Que permet le droit x sur un dossier ?',
      opts: [
        'D’afficher la liste des noms qu’il contient',
        'D’y entrer et de le traverser pour atteindre ce qu’il contient',
        'D’y créer des fichiers',
        'De le copier ailleurs sans autre droit'
      ],
      answer: 1,
      exp: 'x est le droit d’entrer dans un dossier et de le traverser, avec cd ou par un chemin qui passe par lui.',
      refutations: {
        '0': 'Faux : lister les noms est le rôle du droit r.',
        '2': 'Faux : créer des fichiers demande le droit w (et x).',
        '3': 'Faux : copier un dossier ailleurs ne se règle pas par le seul droit x.'
      },
      notions: ['concept.droits-repertoire']
    },
    {
      stem: 'À quoi sert la première ligne « #!/bin/bash » d’un script ?',
      opts: [
        'À désigner le programme qui lit le script lancé par ./',
        'À rendre le fichier exécutable pour tous les utilisateurs de la machine',
        'À désactiver le script pour qu’il ne s’exécute jamais',
        'À donner un nom au script, affiché à son lancement'
      ],
      answer: 0,
      exp: 'Le shebang désigne l’interpréteur qui exécute le script lancé directement avec ./ : ici, bash.',
      refutations: {
        '1': 'Faux : le droit d’exécution se donne avec chmod, pas avec une ligne du fichier.',
        '2': 'Faux : cette ligne a bel et bien un rôle quand le script est lancé par son chemin.',
        '3': 'Faux : le nom d’un script est celui du fichier, pas une ligne de son contenu.'
      },
      notions: ['concept.shebang', 'concept.script-shell']
    },
    {
      stem: 'Un script est en -rw-r--r--. Que donne « ./script.sh », tapé par son propriétaire ?',
      opts: [
        'Le script s’exécute normalement, car le droit de lecture suffit pour cela',
        'Le script s’ouvre dans un éditeur',
        'Le message « Aucun fichier ou dossier de ce type »',
        'Le message « Permission non accordée » : le droit x manque'
      ],
      answer: 3,
      exp: 'Lancer un fichier par son chemin demande le droit d’exécution, que ce mode ne donne à personne.',
      refutations: {
        '0': 'Faux : c’est ce que ferait bash script.sh, qui lit le fichier ; avec ./, c’est le droit x qui compte.',
        '1': 'Faux : un script lancé n’est pas ouvert dans un éditeur.',
        '2': 'Faux : le fichier existe ; ce n’est pas son absence qui est en cause mais le droit x.'
      },
      notions: ['concept.droit-execution', 'concept.exec-script']
    },
    {
      stem: 'Un script est en -rw-r--r-- et on tape « bash script.sh ». Que se passe-t-il ?',
      opts: [
        'Il est refusé, comme avec ./script.sh',
        'Bash le lit et l’exécute, sans exiger le droit x',
        'Bash rend le script exécutable',
        'Bash affiche le contenu du script sans l’exécuter'
      ],
      answer: 1,
      exp: 'bash lit le fichier : le droit de lecture suffit, et le droit x n’est pas requis.',
      refutations: {
        '0': 'Faux : le refus vient du droit x, qui ne concerne que le lancement par chemin ; bash n’en a pas besoin.',
        '2': 'Faux : bash n’écrit rien dans le fichier ; les droits ne changent qu’avec chmod.',
        '3': 'Faux : bash exécute les commandes du script, il ne se contente pas de les afficher.'
      },
      notions: ['cmd.bash', 'concept.script-shell']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Relisez les blocs 1 et 2, puis convertissez dix triplets en chiffres octaux et dix chiffres en triplets.' },
    { cls: 'mid', text: '50–69 % — Refaites les exercices avec ls -l à chaque étape, puis relisez les blocs 3 et 4 (chown, chgrp, droits d’un dossier).' },
    { cls: 'good', text: '70–94 % — Solide : expliquez la différence entre chmod g=w et chmod g+w, et entre bash script.sh et ./script.sh.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise : le cours est terminé, passez aux examens blancs et au projet intégrateur du cours.' }
  ],

  flashcards: [
    { q: 'Comment lit-on une ligne de ls -l ?', a: 'Dix caractères (le type, puis trois triplets rwx pour le propriétaire, le groupe et les autres), le nombre de liens, le propriétaire, le groupe, la taille, la date, le nom. Une seule classe s’applique à un utilisateur.' },
    { q: 'Comment passer de rwxr-x--- à l’octal ?', a: 'r vaut 4, w vaut 2, x vaut 1 : on additionne par triplet, ce qui donne 7, 5 et 0, soit 750.' },
    { q: 'chmod g=w ou chmod g+w ?', a: '= remplace tous les droits de la classe (le groupe perd sa lecture) ; + ajoute seulement w. Contrôlez avec ls -l.' },
    { q: 'chown ou chgrp ?', a: 'chown change le propriétaire (et le groupe avec utilisateur:groupe), chgrp seulement le groupe ; root seul donne un fichier à un autre compte, donc sudo ; -R descend dans un dossier.' },
    { q: 'Que veulent dire r, w et x sur un dossier ?', a: 'r : lister les noms ; x : entrer et traverser ; w : créer, renommer ou supprimer des entrées (avec x). Sans x, ni r ni w ne servent à rien.' },
    { q: 'Comment lancer un script ?', a: 'bash script.sh demande seulement le droit r ; ./script.sh demande le droit x (chmod u+x), un shebang et le chemin avec ./.' }
  ],

  /** Contrat des exercices (A.5), extrait de la source unique ./chapitre6-exercices.js. */
  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
