'use strict';

/**
 * Chapitre 2 de « Linux B3 — Gestion des utilisateurs et des groupes » au gabarit V2 (Vague 2).
 * Support unique : COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx (Diapos 11, 12 et 14).
 *
 * Noms réservés aux exemples résolus de ce chapitre (absents des exercices lx3-c2-e4..e10) :
 * delphine, olivier, renaud, celine, archives, edition, 45, 120, 15, 2027-04-20, /srv/edition, deploy.sh, srv-perm.
 */

const exercises = require('./chapitre2-exercices');

const chapter = {
  template: 2,
  n: 2,
  free: false,
  lockLabel: 'Réservé B3 et plus',
  title: 'Permissions, propriété et politique de mots de passe',
  short: 'Permissions & Mots de passe',
  toc: 'Droits classiques rwx et notation octale (chmod 750, danger chmod 777), propriétaire et groupe (chown, chgrp), héritage setgid (chmod g+s), expiration et verrouillage (chage -M, passwd -l/-e), complexité PAM avec pam_pwquality.so.',
  time: '≈ 2 h 15 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Créer des comptes et des groupes ne suffit pas si tous les fichiers restent ouverts en lecture-écriture à tout le monde, ou si des mots de passe faibles ne sont jamais renouvelés ni verrouillés au départ d’un collaborateur (Diapos 11, 12 et 14).</p>' +
      '<p>Ce deuxième chapitre applique la seconde moitié du support <em>Gestion des utilisateurs - L3</em> : contrôler précisément qui lit, modifie ou exécute chaque ressource, assurer l’héritage de groupe avec <code>setgid</code>, et durcir le cycle de vie des mots de passe avec <code>chage</code>, <code>passwd</code> et PAM.</p>',
    prereqs: [
      { ref: 'Ch.1 §2', notion: 'cmd.sudo', text: 'Exécuter les commandes d’administration avec <code>sudo</code> et programmer l’expiration d’un compte avec <code>usermod -e</code>.' },
      { ref: 'Ch.1 §3', notion: 'concept.groupe-secondaire', text: 'Distinguer groupe primaire et groupes secondaires pour partager des dossiers entre membres d’une même équipe.' },
      { ref: 'Ch.1 §5', notion: 'concept.shadow-fichier', text: 'Reconnaître les champs de <code>/etc/shadow</code> (empreinte, marqueur <code>!</code>, dernier changement, durée maximale, date d’expiration).' }
    ]
  },

  objectives: [
    { text: '<strong>lire et appliquer</strong> les permissions classiques <code>rwx</code> en notation octale (notamment <code>chmod 750</code>) et justifier l’interdiction de <code>chmod 777</code> (Diapos 11 et 14) ;', covers: ['q1', 'q2', 'q3', 'lx3-c2-e4', 'lx3-c2-e5'] },
    { text: '<strong>changer</strong> le propriétaire et le groupe avec <code>chown</code> et <code>chgrp</code>, et expliquer l’effet du bit <code>setgid</code> (<code>chmod g+s</code>) sur un dossier partagé (Diapos 11 et 14) ;', covers: ['q4', 'q5', 'q6', 'lx3-c2-e5', 'lx3-c2-e6', 'lx3-c2-e10'] },
    { text: '<strong>piloter</strong> l’expiration et le verrouillage des comptes dans <code>/etc/shadow</code> avec <code>chage -M</code>, <code>passwd -l</code> et <code>passwd -e</code> (Diapo 12) ;', covers: ['q7', 'q8', 'q9', 'lx3-c2-e7', 'lx3-c2-e8', 'lx3-c2-e10'] },
    { text: '<strong>interpréter</strong> une règle PAM <code>pam_pwquality.so</code> (<code>minlen</code>, <code>dcredit</code>, <code>ucredit</code>, <code>lcredit</code>) pour évaluer la conformité d’un mot de passe (Diapo 12).', covers: ['q10', 'q11', 'q12', 'lx3-c2-e9'] }
  ],

  blocks: [
    {
      title: 'Droits classiques rwx, notation octale et interdiction de chmod 777',
      notions: ['concept.droits-rwx', 'concept.notation-octale', 'concept.chmod-777', 'cmd.chmod'],
      explanation:
        '<p>Sous Linux, les permissions classiques s’appliquent à trois classes distinctes (Diapo 11) : l’<strong>Utilisateur propriétaire</strong> (<code>u</code>), le <strong>Groupe</strong> (<code>g</code>) et les <strong>Autres</strong> (<code>o</code>). Pour chaque classe, trois droits existent : lecture (<code>r</code> = 4), écriture (<code>w</code> = 2) et exécution (<code>x</code> = 1).</p>' +
        '<p>On additionne les poids pour former un nombre octal à trois chiffres :</p>' +
        '<pre>chmod 750 deploy.sh   # 7 (rwx) pour u, 5 (r-x) pour g, 0 (---) pour o → rwxr-x---</pre>' +
        '<p>Avec <code>750</code>, le propriétaire peut lire, modifier et exécuter le script ; les membres du groupe peuvent le lire et l’exécuter ; les autres utilisateurs n’ont aucun accès (Diapo 11).</p>' +
        '<p><strong>Erreur critique à ne jamais commettre (Diapo 14)</strong> : lancer <code>chmod 777</code> pour « débloquer un problème de droits ». <code>777</code> (<code>rwxrwxrwx</code>) ouvre la lecture, la modification et l’exécution à tous les comptes présents sur la machine, brisant immédiatement l’isolation.</p>',
      analogy:
        'une salle de coffres à trois niveaux de clé : le titulaire (<code>u</code>) ouvre, ajoute et retire (<code>rwx</code> = 7) ; son équipe autorisée (<code>g</code>) consulte et utilise le matériel (<code>r-x</code> = 5) ; le public extérieur (<code>o</code>) trouve porte close (<code>---</code> = 0). Taper <code>chmod 777</code> revient à décrocher la porte de ses gonds.',
      worked: {
        title: 'calculer un mode octal adapté au script deploy.sh',
        steps: [
          { label: 'Droits du propriétaire (u)', before: 'delphine doit lire, modifier et exécuter deploy.sh', after: 'rwx = 4 + 2 + 1 = 7' },
          { label: 'Droits du groupe (g)', before: 'le groupe edition doit seulement lire le script', after: 'r-- = 4 + 0 + 0 = 4' },
          { label: 'Droits des autres (o)', before: 'aucun accès pour les autres comptes sur srv-perm', after: '--- = 0 → chmod 740 deploy.sh' }
        ]
      },
      pitfall: {
        symptom: 'Un administrateur rencontre une erreur « Permission non accordée » sur un script et tape <code>chmod 777 deploy.sh</code>.',
        correction: 'N’utilisez jamais <code>chmod 777</code> (Diapo 14) : n’importe quel compte compromis (y compris un service web) pourrait remplacer le contenu du script. Ajustez plutôt le groupe propriétaire et appliquez un mode minimal comme <code>750</code>.',
        source: 'Diapos 11 et 14 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        '<strong>4-2-1 = r-w-x</strong> ; <strong>750</strong> = « 7 pour moi, 5 pour l’équipe, 0 pour dehors » ; <strong>777 = porte grande ouverte, interdit</strong>.',
      practice: ['lx3-c2-e4']
    },
    {
      title: 'Propriété (chown, chgrp) et héritage de groupe setgid (chmod g+s)',
      notions: ['concept.propriete', 'concept.setgid', 'cmd.chown', 'cmd.chgrp'],
      explanation:
        '<p>La Diapo 14 rappelle une bonne pratique structurante : <strong>utiliser des groupes plutôt que des permissions individuelles</strong>. Trois commandes de la Diapo 11 organisent la propriété et le partage d’équipe :</p>' +
        '<ul>' +
        '  <li><code>sudo chown delphine:edition deploy.sh</code> : modifie à la fois le <strong>propriétaire</strong> (<code>delphine</code>) et le <strong>groupe</strong> (<code>edition</code>) du fichier ;</li>' +
        '  <li><code>sudo chgrp archives /srv/edition</code> : modifie <strong>uniquement le groupe</strong> sans toucher au propriétaire ;</li>' +
        '  <li><code>sudo chmod g+s /srv/edition</code> : active le bit spécial <strong><code>setgid</code></strong> sur le répertoire. Désormais, tout nouveau fichier créé dans <code>/srv/edition</code> hérite automatiquement du groupe du répertoire (<code>archives</code> ou <code>edition</code>), et non du groupe primaire personnel de l’utilisateur qui l’a créé (Diapo 11).</li>' +
        '</ul>' +
        '<p><em>Note sur le simulateur de ce cours</em> : <code>chown</code>, <code>chgrp</code> et <code>chmod</code> en notation octale sont simulés en mémoire ; le bit spécial <code>setgid</code> (<code>chmod g+s</code>) n’est pas exécuté dans le terminal simulé et s’évalue uniquement en exercice d’analyse.</p>',
      analogy:
        'une chemise de dossier d’équipe tamponnée « Service Édition » : dès qu’un membre y glisse une nouvelle feuille, le tampon du classeur (<code>setgid</code>) s’applique automatiquement sur la feuille pour que toute l’équipe puisse la relire.',
      worked: {
        title: 'préparer le répertoire partagé /srv/edition pour l’équipe',
        steps: [
          { label: 'Attribuer le script au bon couple propriétaire:groupe', before: 'deploy.sh appartient à root:root', after: 'sudo chown delphine:edition /srv/edition/deploy.sh' },
          { label: 'Attribuer le groupe du dossier', before: '/srv/edition a le groupe root', after: 'sudo chgrp edition /srv/edition' },
          { label: 'Activer l’héritage de groupe', before: 'les nouveaux fichiers d’olivier prenaient le groupe olivier', after: 'sudo chmod g+s /srv/edition fait hériter automatiquement du groupe edition' }
        ]
      },
      pitfall: {
        symptom: 'Deux collègues appartiennent au groupe <code>edition</code>, travaillent dans <code>/srv/edition</code>, mais ne peuvent pas lire les nouveaux fichiers créés par l’autre.',
        correction: 'Sans <code>chmod g+s /srv/edition</code>, chaque fichier créé prend le groupe primaire personnel de son auteur au lieu du groupe partagé <code>edition</code>. Le bit <code>setgid</code> résout précisément ce problème (Diapo 11).',
        source: 'Diapo 11 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        '<code>chown u:g</code> change les deux, <code>chgrp g</code> change le groupe seul, <code>chmod g+s</code> = « <strong>g</strong>roupe <strong>s</strong>uit le dossier ».',
      practice: ['lx3-c2-e5', 'lx3-c2-e6']
    },
    {
      title: 'Politiques de mots de passe : chage -M et passwd -l/-e',
      notions: ['concept.politique-mot-de-passe', 'cmd.chage', 'opt.chage-M', 'cmd.passwd', 'opt.passwd-l', 'opt.passwd-e'],
      explanation:
        '<p>Pour limiter la fenêtre d’exposition d’un mot de passe volé et maîtriser le départ d’un utilisateur, le support présente trois commandes d’administration qui écrivent directement dans <code>/etc/shadow</code> (Diapo 12) :</p>' +
        '<ul>' +
        '  <li><code>sudo chage -M 45 renaud</code> : fixe la durée maximale de validité du mot de passe à <strong>45 jours</strong> (5e champ de <code>/etc/shadow</code>) ; au-delà, le système oblige l’utilisateur à le renouveler ;</li>' +
        '  <li><code>sudo passwd -l renaud</code> : <strong>verrouille</strong> (<em>lock</em>) immédiatement le compte en préfixant son empreinte dans <code>/etc/shadow</code> par <code>!</code>, sans effacer ses fichiers ;</li>' +
        '  <li><code>sudo passwd -e renaud</code> : <strong>expire</strong> le mot de passe en mettant le 3e champ de <code>/etc/shadow</code> à <code>0</code>, ce qui force l’utilisateur à choisir un nouveau mot de passe dès sa prochaine connexion.</li>' +
        '</ul>' +
        '<p>Rappel du chapitre 1 (Diapo 5) : pour programmer la date d’expiration absolue d’un compte entier (8e champ de <code>/etc/shadow</code>), on utilise <code>sudo usermod -e AAAA-MM-JJ login</code>.</p>' +
        '<p><em>Note sur le simulateur de ce cours</em> : <code>chage -M</code>, <code>passwd -l</code>, <code>passwd -e</code> et <code>usermod -e</code> mettent à jour le fichier <code>/etc/shadow</code> simulé en mémoire ; aucune commande réelle avec <code>sudo</code> n’est exécutée sur la machine hôte.</p>',
      analogy:
        'une carte d’accès temporaire : <code>chage -M</code> fixe tous les combien de jours il faut renouveler son code PIN, <code>passwd -e</code> oblige à changer le code dès le prochain passage au tourniquet, et <code>passwd -l</code> désactive instantanément le badge en cas de perte.',
      worked: {
        title: 'appliquer un cycle de vie complet au compte renaud sur srv-perm',
        steps: [
          { label: 'Limiter la durée du mot de passe', before: '5e champ de renaud illimité', after: 'sudo chage -M 45 renaud fait passer le 5e champ à 45' },
          { label: 'Forcer un changement immédiat au prochain login', before: '3e champ = 19850', after: 'sudo passwd -e renaud remet le 3e champ à 0' },
          { label: 'Verrouiller un compte en cas d’incident', before: 'empreinte active de celine dans /etc/shadow', after: 'sudo passwd -l celine ajoute le préfixe « ! » devant l’empreinte' }
        ]
      },
      pitfall: {
        symptom: 'Un étudiant confond <code>passwd -l</code> (verrouiller) et <code>passwd -e</code> (forcer le renouvellement), et verrouille le compte d’un nouvel arrivant qui ne peut plus du tout se connecter.',
        correction: '<code>passwd -e</code> (<em>expire</em>) laisse l’utilisateur se connecter une fois pour changer son mot de passe immédiatement ; <code>passwd -l</code> (<em>lock</em>) bloque toute connexion par mot de passe.',
        source: 'Diapo 12 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        '<code>chage -M</code> = <strong>M</strong>ax jours de mot de passe, <code>passwd -l</code> = <strong>l</strong>ock (verrou), <code>passwd -e</code> = <strong>e</strong>xpire au prochain login.',
      practice: ['lx3-c2-e7', 'lx3-c2-e8', 'lx3-c2-e10']
    },
    {
      title: 'Durcissement avancé des mots de passe via PAM (pam_pwquality.so)',
      notions: ['concept.pam-pwquality'],
      explanation:
        '<p>Au-delà de la durée de validité, Linux impose des règles de complexité lors du choix d’un mot de passe grâce à <strong>PAM</strong> (<em>Pluggable Authentication Modules</em>) et au module <code>pam_pwquality.so</code> (Diapo 12) :</p>' +
        '<pre>password requisite pam_pwquality.so minlen=12 dcredit=-1 ucredit=-1 lcredit=-1</pre>' +
        '<ul>' +
        '  <li><code>password requisite pam_pwquality.so</code> : applique le contrôle de qualité lors du changement de mot de passe ; avec <code>requisite</code>, un mot de passe non conforme est immédiatement refusé ;</li>' +
        '  <li><code>minlen=12</code> : longueur minimale de <strong>12 caractères</strong> ;</li>' +
        '  <li><code>dcredit=-1</code> : impose au moins <strong>1 chiffre</strong> (<em>digit</em>) ;</li>' +
        '  <li><code>ucredit=-1</code> : impose au moins <strong>1 lettre majuscule</strong> (<em>uppercase</em>) ;</li>' +
        '  <li><code>lcredit=-1</code> : impose au moins <strong>1 lettre minuscule</strong> (<em>lowercase</em>).</li>' +
        '</ul>' +
        '<p>La convention des options <code>*credit</code> est fondamentale : une valeur <strong>négative</strong> (<code>-1</code>, <code>-2</code>…) fixe un <strong>nombre minimal obligatoire</strong> de caractères de cette catégorie. Cette configuration PAM est évaluée uniquement en exercice d’analyse (sans simulation système).</p>',
      analogy:
        'le vigile d’une salle d’examen qui vérifie quatre critères sur la copie avant d’accepter le dépôt : au moins 12 pages (<code>minlen=12</code>), au moins 1 chiffre (<code>dcredit=-1</code>), au moins 1 majuscule (<code>ucredit=-1</code>) et au moins 1 minuscule (<code>lcredit=-1</code>) ; si un seul manque, il refuse immédiatement (<code>requisite</code>).',
      worked: {
        title: 'vérifier des mots de passe fictifs contre une règle PAM à 15 caractères',
        steps: [
          { label: 'Lire la règle cible', before: 'password requisite pam_pwquality.so minlen=15 dcredit=-1 ucredit=-1 lcredit=-1', after: 'exige ≥ 15 caractères, ≥ 1 chiffre, ≥ 1 majuscule, ≥ 1 minuscule' },
          { label: 'Tester « Archive2027! » (trop court)', before: 'contient majuscule, minuscule et chiffre mais moins de 15 caractères', after: 'refusé par minlen=15' },
          { label: 'Tester « EditionServeur2027 » (18 car.)', before: '18 ≥ 15, majuscules E/S, minuscules, chiffres 2/0/2/7', after: 'accepté : les quatre critères sont remplis' }
        ]
      },
      pitfall: {
        symptom: 'Un élève lit <code>dcredit=-1</code> et croit que le signe moins signifie « interdire les chiffres ».',
        correction: 'Dans <code>pam_pwquality.so</code>, un crédit négatif <code>-N</code> signifie au contraire « <strong>exiger au moins N caractères</strong> de cette classe » (Diapo 12).',
        source: 'Diapo 12 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        'Chaque préfixe suit son mot anglais : <code>d</code> = <strong>d</strong>igit (chiffre), <code>u</code> = <strong>u</strong>pper (majuscule), <code>l</code> = <strong>l</strong>ower (minuscule) ; et un <strong>moins (-1)</strong> veut dire « <strong>au moins 1</strong> ».',
      practice: ['lx3-c2-e9']
    }
  ],

  memo: {
    items: [
      { term: 'Permissions octales (Diapos 11, 14)', line: 'Classes u (propriétaire), g (groupe), o (autres) ; poids r=4, w=2, x=1. chmod 750 = rwxr-x--- ; chmod 777 proscrit.', example: 'chmod 750 deploy.sh' },
      { term: 'Propriété & setgid (Diapo 11)', line: 'chown user:group change les deux · chgrp group change le groupe seul · chmod g+s active setgid (héritage du groupe du dossier).', example: 'sudo chown delphine:edition deploy.sh && sudo chmod g+s /srv/edition' },
      { term: 'chage & passwd (Diapo 12)', line: 'chage -M N (expiration du mot de passe à N jours) · passwd -l (verrouillage !) · passwd -e (renouvellement forcé au prochain login).', example: 'sudo chage -M 45 renaud && sudo passwd -e renaud' },
      { term: 'PAM pam_pwquality.so (Diapo 12)', line: 'password requisite pam_pwquality.so minlen=12 dcredit=-1 ucredit=-1 lcredit=-1 (≥12 car., ≥1 chiffre, ≥1 majuscule, ≥1 minuscule).', example: 'ReseauB3Linux26 → conforme' }
    ],
    pitfalls: [
      'Ne jamais lancer chmod 777 pour résoudre un blocage de droits (ouvre la ressource à tous les comptes, Diapo 14).',
      'Sans chmod g+s sur un dossier partagé, les nouveaux fichiers prennent le groupe primaire de leur auteur et non le groupe d’équipe.',
      'Ne pas confondre passwd -l (verrouille le compte) et passwd -e (oblige à changer le mot de passe au prochain login).',
      'Dans pam_pwquality.so, un crédit négatif (-1) impose au moins 1 caractère de la classe, il ne l’interdit pas.'
    ]
  },

  questions: [
    {
      stem: 'À quelle chaîne de droits correspond la commande chmod 750 fichier (Diapo 11) ?',
      opts: [
        'rwxrwxr-x (propriétaire et groupe rwx, autres r-x).',
        'rwxr-x--- (u: rwx, g: r-x, o: aucun droit).',
        'rw-r----- (propriétaire rw, groupe r, autres aucun droit).',
        'rwxr-xr-x (propriétaire rwx, groupe et autres r-x).'
      ],
      answer: 1,
      exp: '7 = rwx (4+2+1), 5 = r-x (4+1), 0 = --- : chmod 750 donne rwxr-x--- (Diapo 11).',
      refutations: {
        '0': 'Faux : rwxrwxr-x correspond au mode octal 775, pas 750.',
        '2': 'Faux : rw-r----- correspond au mode octal 640 car aucun bit d’exécution n’est présent.',
        '3': 'Faux : rwxr-xr-x correspond au mode octal 755 et laisse les autres lire et exécuter.'
      },
      notions: ['concept.droits-rwx', 'concept.notation-octale', 'cmd.chmod']
    },
    {
      stem: 'Pourquoi la Diapo 14 range-t-elle chmod 777 dans les commandes à ne jamais faire ?',
      opts: [
        'Tous les utilisateurs du système obtiennent lecture, écriture et exécution.',
        'Le fichier serait supprimé définitivement dès que le groupe propriétaire est vide.',
        'Seul l’administrateur root perdrait l’accès au bit setgid sur le répertoire.',
        'Aucun script Bash ne pourrait plus être exécuté par son propre propriétaire.'
      ],
      answer: 0,
      exp: 'chmod 777 ouvre la porte à tous les utilisateurs (u, g et o ont rwx) et compromet la sécurité (Diapo 14).',
      refutations: {
        '1': 'Faux : chmod modifie uniquement les bits de permission et ne supprime jamais un fichier.',
        '2': 'Faux : 777 concerne les droits rwx de base et ne bloque en rien root.',
        '3': 'Faux : au contraire, 777 accorde le droit d’exécution à tout le monde, y compris le propriétaire.'
      },
      notions: ['concept.chmod-777', 'concept.droits-rwx']
    },
    {
      stem: 'Quelle bonne pratique la Diapo 14 recommande-t-elle pour organiser l’accès à des ressources partagées ?',
      opts: [
        'Attribuer le droit 777 à chaque dossier commun pour éviter les appels au support.',
        'Donner le mot de passe root aux chefs de projet pour qu’ils copient les fichiers.',
        'Placer tous les fichiers d’équipe dans /etc/shadow pour les protéger.',
        'S’appuyer sur des groupes plutôt que de multiplier des permissions individuelles.'
      ],
      answer: 3,
      exp: 'La Diapo 14 recommande d’utiliser des groupes plutôt que des permissions individuelles.',
      refutations: {
        '0': 'Faux : chmod 777 est explicitement cité dans les erreurs à éviter absolument.',
        '1': 'Faux : partager le mot de passe root détruit l’isolation des tâches et la traçabilité individuelle (Diapo 2).',
        '2': 'Faux : /etc/shadow est un fichier système réservé aux mots de passe, pas un répertoire de travail.'
      },
      notions: ['concept.propriete', 'concept.droits-rwx']
    },
    {
      stem: 'Quelle commande modifie à la fois le propriétaire en alice et le groupe en webdev sur script.sh (Diapo 11) ?',
      opts: [
        'sudo chgrp alice:webdev script.sh',
        'sudo chmod alice:webdev script.sh',
        'sudo chown alice:webdev script.sh',
        'sudo usermod alice:webdev script.sh'
      ],
      answer: 2,
      exp: 'chown utilisateur:groupe fichier modifie simultanément le propriétaire et le groupe (Diapo 11).',
      refutations: {
        '0': 'Faux : chgrp ne modifie que le groupe et n’accepte pas un couple utilisateur:groupe.',
        '1': 'Faux : chmod modifie les permissions (rwx / octal), jamais le propriétaire ni le groupe.',
        '3': 'Faux : usermod agit sur un compte utilisateur, pas sur la propriété d’un fichier.'
      },
      notions: ['cmd.chown', 'concept.propriete']
    },
    {
      stem: 'Quel rôle précis joue la commande sudo chgrp dev dossier/ (Diapo 11) ?',
      opts: [
        'Elle change uniquement le groupe propriétaire du répertoire en dev.',
        'Elle supprime le groupe dev puis recrée le répertoire vide.',
        'Elle active automatiquement le bit setgid sur tous les fichiers du serveur.',
        'Elle ajoute le répertoire dossier/ dans le fichier /etc/group.'
      ],
      answer: 0,
      exp: 'chgrp change le groupe seul, sans modifier l’utilisateur propriétaire (Diapo 11).',
      refutations: {
        '1': 'Faux : chgrp ne supprime ni le groupe ni le contenu du répertoire.',
        '2': 'Faux : l’activation du bit setgid passe par chmod g+s, pas par chgrp.',
        '3': 'Faux : /etc/group recense les groupes et leurs membres, jamais les chemins de dossiers.'
      },
      notions: ['cmd.chgrp', 'concept.propriete']
    },
    {
      stem: 'Quel effet produit la commande chmod g+s /srv/web sur un dossier partagé (Diapo 11) ?',
      opts: [
        'Elle retire le droit d’écriture au groupe sur l’ensemble de /srv/web.',
        'Elle fait hériter les nouveaux fichiers du groupe du dossier (setgid).',
        'Elle convertit tous les fichiers du dossier en scripts shell exécutables.',
        'Elle chiffre les noms des fichiers pour les utilisateurs hors du groupe sudo.'
      ],
      answer: 1,
      exp: 'chmod g+s active le bit setgid sur le répertoire : les nouveaux fichiers héritent du groupe du dossier (Diapo 11).',
      refutations: {
        '0': 'Faux : le signe + ajoute le bit spécial s au groupe et ne retire aucun droit w.',
        '2': 'Faux : le bit setgid sur un dossier contrôle l’héritage de groupe, pas le droit d’exécution des fichiers.',
        '3': 'Faux : chmod n’effectue aucun chiffrement de noms ou de contenus de fichiers.'
      },
      notions: ['concept.setgid', 'cmd.chmod']
    },
    {
      stem: 'Que configure exactement la commande sudo chage -M 90 utilisateur (Diapo 12) ?',
      opts: [
        'Elle verrouille définitivement le compte au bout de 90 connexions.',
        'Elle impose un mot de passe d’au moins 90 caractères dans PAM.',
        'Elle crée un dossier personnel de 90 mégaoctets sous /home.',
        'Elle fixe à 90 jours la durée maximale avant expiration du mot de passe.'
      ],
      answer: 3,
      exp: 'chage -M 90 fait expirer le mot de passe au bout de 90 jours (Diapo 12).',
      refutations: {
        '0': 'Faux : chage -M compte une durée en jours dans /etc/shadow, pas un nombre de connexions.',
        '1': 'Faux : la longueur minimale du mot de passe relève de PAM (minlen), pas de chage -M.',
        '2': 'Faux : chage ne gère aucun quota disque ni création de répertoire.'
      },
      notions: ['cmd.chage', 'opt.chage-M', 'concept.politique-mot-de-passe']
    },
    {
      stem: 'Quelle commande force un utilisateur à changer son mot de passe dès sa prochaine connexion (Diapo 12) ?',
      opts: [
        'Verrouiller le compte avec sudo passwd -l utilisateur',
        'Expirer le secret via sudo passwd -e utilisateur',
        'Limiter l’âge à 90 jours avec sudo chage -M 90 utilisateur',
        'Restreindre le fichier avec sudo chmod 700 /etc/shadow'
      ],
      answer: 1,
      exp: 'passwd -e (expire) met le 3e champ de /etc/shadow à 0 et force le changement au prochain login (Diapo 12).',
      refutations: {
        '0': 'Faux : passwd -l verrouille le compte (préfixe !) et empêche la connexion par mot de passe.',
        '2': 'Faux : chage -M 90 fixe une validité maximale de 90 jours mais n’impose pas un renouvellement immédiat dès le prochain login.',
        '3': 'Faux : modifier les permissions de /etc/shadow ne force aucun utilisateur à changer son mot de passe.'
      },
      notions: ['cmd.passwd', 'opt.passwd-e', 'concept.politique-mot-de-passe']
    },
    {
      stem: 'Que fait la commande sudo passwd -l utilisateur sur /etc/shadow (Diapo 12) ?',
      opts: [
        'Elle affiche en clair le dernier mot de passe saisi par l’utilisateur.',
        'Elle supprime la ligne du compte dans /etc/passwd et /etc/shadow.',
        'Elle verrouille le compte en préfixant son empreinte de mot de passe par « ! ».',
        'Elle allonge automatiquement la durée de validité à 99999 jours.'
      ],
      answer: 2,
      exp: 'passwd -l verrouille le compte en plaçant « ! » devant son empreinte dans /etc/shadow (Diapos 10 et 12).',
      refutations: {
        '0': 'Faux : un mot de passe haché dans /etc/shadow n’est jamais récupérable ni affiché en clair.',
        '1': 'Faux : verrouiller un compte conserve ses entrées système et ses fichiers personnels.',
        '3': 'Faux : c’est chage -M qui modifie la durée maximale de validité, pas passwd -l.'
      },
      notions: ['cmd.passwd', 'opt.passwd-l']
    },
    {
      stem: 'Dans la ligne PAM password requisite pam_pwquality.so minlen=12 dcredit=-1 ucredit=-1 lcredit=-1 (Diapo 12), que signifie ucredit=-1 ?',
      opts: [
        'Exiger au moins une lettre majuscule dans le mot de passe.',
        'Interdire toute lettre majuscule dans le mot de passe choisi.',
        'Limiter le compte à une seule session utilisateur simultanée.',
        'Retirer un point de longueur au mot de passe pour chaque chiffre.'
      ],
      answer: 0,
      exp: 'Dans pam_pwquality.so, ucredit=-1 impose au moins 1 lettre majuscule (uppercase) (Diapo 12).',
      refutations: {
        '1': 'Faux : une valeur négative dans pam_pwquality.so exprime un minimum obligatoire, jamais une interdiction.',
        '2': 'Faux : pam_pwquality.so vérifie la robustesse du mot de passe, pas le nombre de sessions ouvertes.',
        '3': 'Faux : un crédit négatif n’enlève pas de longueur ; il impose la présence d’au moins un caractère de la classe.'
      },
      notions: ['concept.pam-pwquality']
    },
    {
      stem: 'Dans cette même règle PAM (minlen=12 dcredit=-1 ucredit=-1 lcredit=-1), que contrôle dcredit=-1 (Diapo 12) ?',
      opts: [
        'Un répertoire personnel obligatoire créé automatiquement sous /home.',
        'Le délai maximal d’un jour avant suppression du compte expiré.',
        'La présence obligatoire d’au moins un chiffre dans le mot de passe.',
        'L’obligation de changer le mot de passe tous les douze jours.'
      ],
      answer: 2,
      exp: 'dcredit=-1 (digit credit) exige au moins un chiffre dans le mot de passe (Diapo 12).',
      refutations: {
        '0': 'Faux : la création du dossier personnel est gérée par useradd -m, sans rapport avec PAM.',
        '1': 'Faux : l’expiration du compte est gérée par usermod -e, pas par dcredit.',
        '3': 'Faux : la périodicité de changement relève de chage -M, pas de pam_pwquality.so.'
      },
      notions: ['concept.pam-pwquality']
    },
    {
      stem: 'Parmi ces quatre mots de passe fictifs, lequel respecte minlen=12 dcredit=-1 ucredit=-1 lcredit=-1 (Diapo 12) ?',
      opts: [
        'Linux2026',
        'portailweb2026',
        'RESEAUB3LINUX2026',
        'ReseauB3Linux26'
      ],
      answer: 3,
      exp: 'ReseauB3Linux26 compte 15 caractères (≥ 12) et contient majuscules, minuscules et chiffres (Diapo 12).',
      refutations: {
        '0': 'Faux : Linux2026 ne compte que 9 caractères, ce qui échoue sur minlen=12.',
        '1': 'Faux : portailweb2026 ne contient aucune majuscule et échoue sur ucredit=-1.',
        '2': 'Faux : RESEAUB3LINUX2026 ne contient aucune minuscule et échoue sur lcredit=-1.'
      },
      notions: ['concept.pam-pwquality', 'concept.politique-mot-de-passe']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez les poids r=4, w=2, x=1 (Bloc 1) et les rôles respectifs de chown, chgrp et chmod g+s (Bloc 2).' },
    { cls: 'mid', text: '50–69 % — Retravaillez la distinction entre chage -M, passwd -l et passwd -e (Bloc 3), puis la convention négative de PAM (Bloc 4).' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez les quatre critères de pam_pwquality.so sur des cas limites avant de passer à la suite.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise : passez au chapitre 3, « Délégation sudo / visudo, audit et bonnes pratiques ».' }
  ],

  flashcards: [
    { q: 'Que signifie chmod 750 fichier (Diapo 11) ?', a: 'rwxr-x--- : le propriétaire a lecture/écriture/exécution (7), le groupe a lecture/exécution (5), les autres n’ont aucun droit (0).' },
    { q: 'Quelle est la différence entre chown et chgrp (Diapo 11) ?', a: 'chown modifie le propriétaire (et le groupe avec user:group), tandis que chgrp modifie uniquement le groupe.' },
    { q: 'À quoi sert chmod g+s sur un répertoire partagé (Diapo 11) ?', a: 'Il active le bit setgid : tout nouveau fichier créé dans ce répertoire hérite automatiquement du groupe du répertoire.' },
    { q: 'Que font chage -M 90, passwd -l et passwd -e (Diapo 12) ?', a: 'chage -M 90 fait expirer le mot de passe après 90 jours ; passwd -l verrouille le compte (!) ; passwd -e force le changement au prochain login.' },
    { q: 'Que vérifie pam_pwquality.so minlen=12 dcredit=-1 ucredit=-1 lcredit=-1 (Diapo 12) ?', a: 'Au moins 12 caractères, au moins 1 chiffre (dcredit), 1 majuscule (ucredit) et 1 minuscule (lcredit).' },
    { q: 'Pourquoi chmod 777 est-il interdit en production (Diapo 14) ?', a: 'Parce qu’il accorde lecture, écriture et exécution à tous les comptes du système, brisant l’isolation et la sécurité.' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
