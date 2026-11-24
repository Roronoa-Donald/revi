'use strict';

/**
 * Chapitre 3 de « Linux B3 — Gestion des utilisateurs et des groupes » au gabarit V2 (Vague 2).
 * Support unique : COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx (Diapos 2, 13 et 14).
 *
 * Noms réservés aux exemples résolus de ce chapitre (absents des exercices lx3-c3-e4..e9) :
 * fabien, valerie, guillaume, exploit, apache2, 1015, 1022, srv-audit-demo.
 */

const exercises = require('./chapitre3-exercices');

const chapter = {
  template: 2,
  n: 3,
  free: false,
  lockLabel: 'Réservé B3 et plus',
  title: 'Délégation sudo / visudo, audit et bonnes pratiques',
  short: 'sudo & Audit',
  toc: 'Gestion fine des droits avec visudo et /etc/sudoers (règle utilisateur, règle de groupe %admin, restriction de commande exacte, NOPASSWD: à limiter), journalisation Defaults logfile="/var/log/sudo.log", audit des comptes (getent passwd, awk) et erreurs critiques à éviter.',
  time: '≈ 2 h 00 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Sur un serveur Linux en production, donner le mot de passe <code>root</code> à toute l’équipe d’exploitation détruit la traçabilité et le moindre privilège. ' +
      'À l’inverse, bloquer toutes les tâches administratives paralyse le travail quotidien : un opérateur doit parfois vérifier l’état d’un service ou lancer une sauvegarde sans disposer d’un contrôle total sur la machine (Diapo 13).</p>' +
      '<p>Ce troisième et dernier chapitre clôt le support <em>Gestion des utilisateurs - L3</em> : déléguer précisément avec <code>sudo</code> et <code>visudo</code>, journaliser chaque élévation de privilège, auditer les comptes présents et éliminer les erreurs fatales de production (Diapos 2, 13 et 14).</p>',
    prereqs: [
      { ref: 'Ch.1 §1', notion: 'concept.tracabilite', text: 'Relier chaque action à un UID et aux journaux système (<code>/var/log/auth.log</code>, <code>journalctl</code>).' },
      { ref: 'Ch.1 §2', notion: 'opt.usermod-aG', text: 'Ajouter un compte à un groupe secondaire sans effacer ses autres groupes avec <code>sudo usermod -aG</code>.' },
      { ref: 'Ch.1 §3', notion: 'cmd.id', text: 'Inspecter l’UID, le GID primaire et les groupes secondaires d’un compte avec <code>id</code>.' },
      { ref: 'Ch.1 §4', notion: 'cmd.getent', text: 'Interroger la base des comptes avec <code>getent passwd</code> et lire les 7 champs de <code>/etc/passwd</code>.' },
      { ref: 'Ch.2 §1', notion: 'concept.chmod-777', text: 'Appliquer des permissions par groupes et bannir <code>chmod 777</code>.' },
      { ref: 'Ch.2 §3', notion: 'opt.passwd-l', text: 'Verrouiller un compte à risque avec <code>sudo passwd -l</code> et borner les mots de passe avec <code>chage -M</code>.' }
    ]
  },

  objectives: [
    { text: '<strong>lire et concevoir</strong> une règle <code>/etc/sudoers</code> en utilisant toujours <code>visudo</code> pour vérifier la syntaxe avant enregistrement (Diapo 13) ;', covers: ['q1', 'q2', 'q3', 'lx3-c3-e4', 'lx3-c3-e9'] },
    { text: '<strong>distinguer</strong> une délégation nominative sur commande exacte, une règle de groupe (<code>%admin</code>) et les précautions liées à <code>NOPASSWD:</code> (Diapo 13) ;', covers: ['q4', 'q5', 'q6', 'lx3-c3-e5', 'lx3-c3-e9'] },
    { text: '<strong>activer</strong> la journalisation des commandes <code>sudo</code> via <code>Defaults logfile="/var/log/sudo.log"</code> et <strong>auditer</strong> les comptes humains avec <code>getent passwd</code> et <code>awk</code> (Diapos 2 et 14) ;', covers: ['q7', 'q8', 'q9', 'lx3-c3-e6', 'lx3-c3-e7'] },
    { text: '<strong>détecter et corriger</strong> les erreurs critiques en production : <code>chmod 777</code>, édition manuelle de <code>/etc/passwd</code> et comptes de test résiduels (Diapo 14).', covers: ['q10', 'q11', 'q12', 'lx3-c3-e8', 'lx3-c3-e9'] }
  ],

  blocks: [
    {
      title: 'Délégation fine avec sudo et édition sécurisée par visudo',
      notions: ['concept.visudo', 'concept.sudo-regle'],
      explanation:
        '<p>Plutôt que de partager le compte <code>root</code>, Linux permet une gestion fine des privilèges avec <code>sudo</code>, configuré dans <code>/etc/sudoers</code>. ' +
        'La règle d’or de la Diapo 13 est impérative : <strong>utilisez toujours <code>visudo</code></strong>, car cet outil verrouille le fichier et <strong>vérifie la syntaxe avant l’enregistrement</strong>. Une simple faute de frappe enregistrée directement avec un éditeur ordinaire peut casser <code>sudo</code> et bloquer l’administration.</p>' +
        '<p>Une règle nominative suit la structure en quatre parties (Diapo 13) :</p>' +
        '<pre>fabien ALL=(root) /usr/bin/systemctl status apache2\n  │     │    │                └ commande exacte autorisée (pas plus !)\n  │     │    └ compte cible sous lequel exécuter la commande (root)\n  │     └ hôtes concernés (ALL = n’importe quel hôte)\n  └ utilisateur autorisé</pre>' +
        '<p>Cette règle n’autorise <code>fabien</code> qu’à exécuter exactement <code>/usr/bin/systemctl status apache2</code> sous <code>root</code> — ni <code>restart</code>, ni <code>stop</code>, ni aucun autre binaire. ' +
        '<em>Note sur le simulateur</em> : <code>visudo</code> et <code>/etc/sudoers</code> ne sont pas simulés ; ils s’évaluent uniquement en exercices d’analyse.</p>',
      analogy:
        'un mandat signé chez le notaire : il nomme précisément le mandataire (<code>fabien</code>), le périmètre géographique (<code>ALL</code>), la qualité au nom de laquelle il signe (<code>(root)</code>) et l’acte unique autorisé (la commande exacte), après relecture juridique obligatoire (<code>visudo</code>).',
      worked: {
        title: 'décomposer la délégation de fabien sur srv-audit-demo',
        steps: [
          { label: 'Ouvrir le fichier sans risque', before: 'besoin de modifier /etc/sudoers', after: 'lancer sudo visudo pour bénéficier du contrôle de syntaxe' },
          { label: 'Identifier bénéficiaire et cible', before: 'fabien ALL=(root) /usr/bin/systemctl status apache2', after: 'fabien agit depuis tout hôte (ALL) avec les privilèges de root' },
          { label: 'Vérifier la borne de privilège', before: 'fabien tente sudo /usr/bin/systemctl stop apache2', after: 'refusé : seule la commande exacte status apache2 est autorisée' }
        ]
      },
      pitfall: {
        symptom: 'Un administrateur ouvre <code>/etc/sudoers</code> directement dans un éditeur classique, oublie une parenthèse et sauvegarde.',
        correction: 'Toute commande <code>sudo</code> échoue alors sur erreur de syntaxe. Utilisez systématiquement <code>visudo</code>, qui refuse d’enregistrer une règle mal formée (Diapo 13).',
        source: 'Diapo 13 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        '<strong>QUI HÔTE=(CIBLE) COMMANDE</strong> — et toujours par <strong><code>visudo</code></strong> (« <strong>vi</strong>sualiser et <strong>v</strong>érifier sudoers »).',
      practice: ['lx3-c3-e4']
    },
    {
      title: 'Règles de groupe (%admin) et garde-fous autour de NOPASSWD:',
      notions: ['concept.sudo-groupe', 'concept.sudo-nopasswd'],
      explanation:
        '<p>La Diapo 13 présente deux autres formes courantes dans <code>/etc/sudoers</code>, qui répondent à des besoins distincts :</p>' +
        '<ul>' +
        '  <li><strong>Délégation à un groupe entier</strong> : on préfixe le nom du groupe par le caractère <code>%</code> :<br>' +
        '    <code>%exploit ALL=(ALL:ALL) ALL</code><br>' +
        '    Chaque membre du groupe <code>exploit</code> peut exécuter toutes les commandes (<code>ALL</code>), sur tout hôte (<code>ALL</code>), en tant que n’importe quel utilisateur et n’importe quel groupe (<code>(ALL:ALL)</code>). Cette forme s’aligne sur la recommandation de gérer les droits par groupes (Diapo 14), à réserver aux administrateurs qualifiés ;</li>' +
        '  <li><strong>Exécution sans mot de passe (<code>NOPASSWD:</code>)</strong> :<br>' +
        '    <code>valerie ALL=(ALL) NOPASSWD: /usr/bin/rsync</code><br>' +
        '    Utile pour une tâche automatisée précise (par exemple une sauvegarde), mais la Diapo 13 avertit explicitement : <strong>à limiter !</strong> Si le compte ou une session ouverte est compromis, l’attaquant exécute immédiatement la commande privilégiée sans jamais avoir à connaître le mot de passe.</li>' +
        '</ul>',
      analogy:
        'le préfixe <code>%</code> donne le passe d’étage à tous les membres du service d’astreinte d’un seul coup ; <code>NOPASSWD:</code> retire le digicode devant une porte technique précise — acceptable pour un automate de sauvegarde sur une seule machine, mais dangereux si on l’étend à toutes les portes.',
      worked: {
        title: 'comparer une délégation de groupe et une exception NOPASSWD:',
        steps: [
          { label: 'Reconnaître une règle de groupe', before: '%exploit ALL=(ALL:ALL) ALL', after: 'le préfixe % désigne le groupe exploit (pas un utilisateur nommé exploit)' },
          { label: 'Vérifier la portée de (ALL:ALL) ALL', before: 'guillaume est ajouté au groupe exploit via usermod -aG', after: 'guillaume hérite des droits administrateurs avec demande de mot de passe' },
          { label: 'Borner NOPASSWD:', before: 'valerie ALL=(ALL) NOPASSWD: /usr/bin/tar', after: 'uniquement /usr/bin/tar est exempté de mot de passe, jamais ALL' }
        ]
      },
      pitfall: {
        symptom: 'Pour éviter de taper son mot de passe, un administrateur écrit <code>%exploit ALL=(ALL) NOPASSWD: ALL</code>.',
        correction: 'Combiner <code>NOPASSWD:</code> et <code>ALL</code> supprime toute barrière d’authentification sur l’ensemble des commandes root : la moindre session volée donne instantanément le contrôle total du serveur (Diapo 13).',
        source: 'Diapo 13 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        '<strong><code>%</code> = groupe</strong> ; <strong><code>NOPASSWD:</code> = exception ciblée sur UNE commande, jamais sur <code>ALL</code></strong>.',
      practice: ['lx3-c3-e5']
    },
    {
      title: 'Journaliser sudo et auditer les comptes (Defaults logfile, getent passwd, awk)',
      notions: ['concept.sudo-logfile', 'concept.audit-comptes', 'cmd.awk', 'opt.awk-F'],
      explanation:
        '<p>Déléguer des droits impose de garder une trace vérifiable (traçabilité, Diapo 2) et de passer régulièrement les comptes en revue (Diapo 14) :</p>' +
        '<ul>' +
        '  <li><strong>Journaliser tous les accès <code>sudo</code> (Diapo 14)</strong> : ajouter dans <code>visudo</code> la directive :<br>' +
        '    <code>Defaults logfile="/var/log/sudo.log"</code><br>' +
        '    Chaque commande exécutée via <code>sudo</code> (auteur, date, commande) est enregistrée dans ce journal dédié, en complément de <code>/var/log/auth.log</code> et <code>journalctl</code> ;</li>' +
        '  <li><strong>Auditer tous les comptes avec <code>getent passwd</code> (Diapo 14)</strong> : affiche l’ensemble de la base des comptes au format <code>/etc/passwd</code> sans ouvrir le fichier à la main ;</li>' +
        '  <li><strong>Filtrer les comptes humains (UID ≥ 1000) avec <code>awk</code> (Diapo 14)</strong> :<br>' +
        '    <code>awk -F: \'$3 >= 1000 {print $1}\' /etc/passwd</code><br>' +
        '    L’option <code>-F:</code> définit le séparateur deux-points, <code>$3 >= 1000</code> sélectionne les lignes dont le 3e champ (l’UID) atteint le seuil standard des comptes ordinaires (Diapo 6), et <code>{print $1}</code> affiche uniquement le 1er champ (le login).</li>' +
        '</ul>' +
        '<p><em>Note sur le simulateur</em> : <code>getent passwd</code> et <code>id</code> s’exécutent dans le terminal simulé ; la commande <code>awk</code> et la directive <code>Defaults logfile</code> s’évaluent en analyse.</p>',
      analogy:
        'un registre de caisse couplé à un inventaire mensuel : <code>Defaults logfile</code> note chaque ouverture du coffre (qui, quand, quelle opération) et la commande <code>awk</code> extrait en un coup d’œil la liste des comptes ordinaires (UID ≥ 1000) présents dans le registre.',
      worked: {
        title: 'filtrer les comptes humains sur un extrait de srv-audit-demo',
        steps: [
          { label: 'Extrait /etc/passwd examiné', before: 'root (UID 0), daemon (UID 1), fabien (UID 1015), valerie (UID 1022)', after: 'quatre lignes au total, deux comptes système et deux comptes humains' },
          { label: 'Appliquer le filtre awk sur le troisième champ', before: 'séparateur deux-points et test du seuil des comptes ordinaires sur $3', after: '0 et 1 sont écartés ; 1015 et 1022 passent le filtre' },
          { label: 'Lire la sortie affichée', before: 'impression du premier champ ($1)', after: 'deux lignes : fabien puis valerie' }
        ]
      },
      pitfall: {
        symptom: 'Un étudiant écrit <code>awk \'$3 >= 1000 {print $1}\' /etc/passwd</code> en oubliant l’option <code>-F:</code>.',
        correction: 'Par défaut, <code>awk</code> découpe aux espaces : toute une ligne de <code>/etc/passwd</code> sans espace reste dans <code>$1</code> et <code>$3</code> est vide. L’option <code>-F:</code> est indispensable pour lire les champs séparés par deux-points (Diapo 14).',
        source: 'Diapo 14 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        '<code>Defaults logfile="/var/log/sudo.log"</code> trace <strong>sudo</strong> ; <code>awk -F: \'$3 >= 1000 {print $1}\'</code> filtre <strong>$3 = UID</strong> et imprime <strong>$1 = login</strong>.',
      practice: ['lx3-c3-e6']
    },
    {
      title: 'Bonnes pratiques et erreurs critiques à bannir en production',
      notions: ['concept.bonnes-pratiques'],
      explanation:
        '<p>La Diapo 14 conclut le cours par une liste de contrôle opérationnelle à appliquer sur chaque serveur Linux avant toute mise en production :</p>' +
        '<table>' +
        '  <thead><tr><th>À faire systématiquement (Diapo 14)</th><th>À ne jamais faire (Diapo 14)</th></tr></thead>' +
        '  <tbody>' +
        '    <tr><td>Auditer régulièrement les comptes avec <code>getent passwd</code> ou <code>awk -F: \'$3 >= 1000 {print $1}\' /etc/passwd</code>.</td><td>Exécuter <code>chmod 777</code> (ouvre la porte à tous les utilisateurs du système).</td></tr>' +
        '    <tr><td>Organiser les accès par groupes plutôt que par permissions individuelles.</td><td>Éditer <code>/etc/passwd</code> à la main (risque de corruption du fichier système).</td></tr>' +
        '    <tr><td>Journaliser les accès <code>sudo</code> avec <code>Defaults logfile="/var/log/sudo.log"</code> dans <code>visudo</code>.</td><td>Laisser des comptes de test (<code>test</code>, <code>admin123</code>) actifs en production.</td></tr>' +
        '  </tbody>' +
        '</table>' +
        '<p>Lorsqu’un audit révèle un compte de test résiduel, on le verrouille immédiatement (<code>sudo passwd -l</code>) ou on le supprime proprement ; lorsqu’un mot de passe n’a pas d’expiration, on le borne avec <code>sudo chage -M</code>.</p>',
      analogy:
        'la check-list pré-vol d’un pilote : trois vérifications actives (inventaire des comptes, gestion par groupes, boîte noire <code>sudo.log</code>) et trois interdits absolus (pas de porte laissée en <code>777</code>, pas de bricolage à la main dans <code>/etc/passwd</code>, pas de clé d’essai oubliée sur le tableau de bord).',
      worked: {
        title: 'traiter un compte d’essai repéré lors de la revue de srv-audit-demo',
        steps: [
          { label: 'Détecter le compte intrus', before: 'getent passwd affiche un compte temporaire hors liste validée', after: 'contrôler ses groupes avec id pour mesurer son exposition' },
          { label: 'Neutraliser l’accès immédiatement', before: 'empreinte active dans /etc/shadow', after: 'sudo passwd -l bloque toute authentification par mot de passe' },
          { label: 'Vérifier la conformité globale', before: 'permissions et règles sudoers', after: 'vérifier l’absence de droits ouverts à tous et la présence de journalisation sudo' }
        ]
      },
      pitfall: {
        symptom: 'Une équipe laisse un compte <code>test</code> ou <code>admin123</code> créé pendant l’installation en se disant qu’elle « le supprimera plus tard ».',
        correction: 'Les comptes de test portent presque toujours des mots de passe faibles et sont ciblés en priorité par les scanners automatisés. Ils doivent être verrouillés ou supprimés avant toute mise en production (Diapo 14).',
        source: 'Diapo 14 — Gestion des utilisateurs - L3.pptx'
      },
      mnemonic:
        '<strong>3 réflexes (Auditer, Grouper, Journaliser)</strong> et <strong>3 interdits (777, /etc/passwd à la main, comptes test/admin123)</strong>.',
      practice: ['lx3-c3-e7', 'lx3-c3-e8', 'lx3-c3-e9']
    }
  ],

  memo: {
    items: [
      { term: 'visudo & règle nominative (Diapo 13)', line: 'Toujours éditer /etc/sudoers avec visudo (contrôle syntaxique). Forme : QUI HÔTE=(CIBLE) commande_exacte.', example: 'fabien ALL=(root) /usr/bin/systemctl status apache2' },
      { term: 'Groupe & NOPASSWD (Diapo 13)', line: 'Préfixe % = groupe entier · NOPASSWD: exempte du mot de passe mais reste strictement à limiter à une commande précise.', example: '%exploit ALL=(ALL:ALL) ALL' },
      { term: 'Journalisation sudo (Diapo 14)', line: 'Activer un journal dédié dans visudo pour tracer chaque élévation de privilège.', example: 'Defaults logfile="/var/log/sudo.log"' },
      { term: 'Audit des comptes (Diapo 14)', line: 'Lister la base via getent passwd ou isoler les comptes humains (UID ≥ 1000) avec awk -F:.', example: 'awk -F: \'$3 >= 1000 {print $1}\' /etc/passwd' },
      { term: 'Trois interdits (Diapo 14)', line: 'Jamais chmod 777, jamais d’édition manuelle de /etc/passwd, jamais de comptes test ou admin123 en production.', example: 'sudo passwd -l admin123' }
    ],
    pitfalls: [
      'Éditer /etc/sudoers sans visudo risque de casser sudo à la moindre faute de syntaxe.',
      'Combiner NOPASSWD: avec ALL supprime toute authentification sur l’ensemble des privilèges root.',
      'Oublier -F: dans awk sur /etc/passwd découpe aux espaces au lieu des deux-points et fausse $3.',
      'Laisser des comptes de test (test, admin123) en production offre une porte d’entrée triviale.'
    ]
  },

  questions: [
    {
      stem: 'Pourquoi faut-il toujours utiliser visudo pour modifier les règles de /etc/sudoers (Diapo 13) ?',
      opts: [
        'Un compte root secondaire sans mot de passe est créé automatiquement.',
        'La syntaxe est contrôlée avant tout enregistrement sur le disque local.',
        'Le fichier /etc/sudoers devient lisible par tous les comptes ordinaires.',
        'Tous les comptes dont l’UID est inférieur à 1000 sont supprimés aussitôt.'
      ],
      answer: 1,
      exp: 'visudo contrôle la syntaxe avant sauvegarde afin d’éviter de casser sudo sur le serveur (Diapo 13).',
      refutations: {
        '0': 'Faux : visudo ne crée jamais de compte utilisateur ni de compte root secondaire.',
        '2': 'Faux : /etc/sudoers reste protégé en lecture/écriture ; visudo ne le rend pas public.',
        '3': 'Faux : visudo édite uniquement les règles sudoers et ne touche pas aux comptes système.'
      },
      notions: ['concept.visudo']
    },
    {
      stem: 'Que permet exactement la règle « alice ALL=(root) /usr/bin/systemctl status nginx » (Diapo 13) ?',
      opts: [
        'Lancer uniquement cette commande précise avec les privilèges de root.',
        'Exécuter n’importe quelle commande système en tant que root pour alice.',
        'Permettre au groupe alice de redémarrer l’ensemble des services réseau.',
        'Modifier /etc/passwd librement sans jamais saisir de mot de passe.'
      ],
      answer: 0,
      exp: 'La règle accorde à alice, depuis tout hôte, uniquement la commande exacte indiquée sous (root), et rien de plus (Diapo 13).',
      refutations: {
        '1': 'Faux : la commande n’est pas ALL ; alice est strictement bornée à systemctl status nginx.',
        '2': 'Faux : sans préfixe %, alice désigne un utilisateur individuel, et seule la sous-commande status est permise.',
        '3': 'Faux : la règle ne comporte pas NOPASSWD et n’autorise pas l’édition de /etc/passwd.'
      },
      notions: ['concept.sudo-regle']
    },
    {
      stem: 'Dans la règle « alice ALL=(root) /usr/bin/systemctl status nginx », que représente le premier ALL (Diapo 13) ?',
      opts: [
        'Chaque fichier présent dans le répertoire personnel /home/alice.',
        'Tous les groupes secondaires auxquels alice appartient sur le poste.',
        'Toutes les sous-commandes acceptées par le binaire systemctl.',
        'N’importe quel hôte sur lequel ce fichier sudoers est déployé.'
      ],
      answer: 3,
      exp: 'Le bloc situé juste après le nom d’utilisateur indique les hôtes autorisés : ALL signifie depuis n’importe quel hôte (Diapo 13).',
      refutations: {
        '0': 'Faux : le premier ALL ne désigne pas des fichiers du répertoire personnel.',
        '1': 'Faux : les groupes sont indiqués dans le champ cible (user:group), pas avant le signe =.',
        '2': 'Faux : les commandes autorisées se placent tout à la fin de la règle, après les parenthèses.'
      },
      notions: ['concept.sudo-regle']
    },
    {
      stem: 'Comment désigne-t-on un groupe dans une règle de /etc/sudoers (Diapo 13) ?',
      opts: [
        'En ajoutant l’extension .group à la fin du nom dans /etc/sudoers.',
        'En encadrant le nom du groupe par des guillemets doubles.',
        'En plaçant le préfixe % devant le nom du groupe (ex: %admin).',
        'En remplaçant le nom du groupe par son chemin sous /etc/group.'
      ],
      answer: 2,
      exp: 'Dans /etc/sudoers, le caractère % devant un nom désigne un groupe, comme %admin ALL=(ALL:ALL) ALL (Diapo 13).',
      refutations: {
        '0': 'Faux : sudoers n’utilise pas de suffixe .group pour reconnaître un groupe.',
        '1': 'Faux : les guillemets doubles ne distinguent pas un groupe d’un utilisateur dans sudoers.',
        '3': 'Faux : on ne passe jamais le chemin /etc/group en tête d’une règle sudoers.'
      },
      notions: ['concept.sudo-groupe']
    },
    {
      stem: 'Que signifie la règle « %admin ALL=(ALL:ALL) ALL » (Diapo 13) ?',
      opts: [
        'Les membres d’admin exécutent toutes commandes sous tout compte ou groupe.',
        'Seul l’utilisateur nommé admin peut consulter le statut des services sans mot de passe.',
        'Le groupe admin est supprimé automatiquement si aucun compte n’a l’UID 1000.',
        'Tous les utilisateurs de la machine peuvent modifier les fichiers du groupe admin.'
      ],
      answer: 0,
      exp: '%admin vise le groupe admin, sur tout hôte (ALL), en tant que tout utilisateur et tout groupe (ALL:ALL), pour toutes les commandes (ALL) (Diapo 13).',
      refutations: {
        '1': 'Faux : le préfixe % désigne un groupe entier et la règle ne contient pas NOPASSWD:.',
        '2': 'Faux : une règle sudoers définit des délégations d’exécution, jamais la suppression de groupes.',
        '3': 'Faux : seuls les membres du groupe admin bénéficient de cette règle, pas tous les comptes.'
      },
      notions: ['concept.sudo-groupe', 'concept.sudo-regle']
    },
    {
      stem: 'Quelle précaution le support énonce-t-il au sujet de « backup ALL=(ALL) NOPASSWD: /usr/bin/rsync » (Diapo 13) ?',
      opts: [
        'Généraliser NOPASSWD: ALL à tous les utilisateurs pour réduire les tickets.',
        'Limiter NOPASSWD: aux rares commandes précises où c’est requis.',
        'Remplacer le chemin absolu /usr/bin/rsync par un simple nom relatif sans dossier.',
        'Désactiver /var/log/sudo.log dès qu’une règle NOPASSWD: est présente.'
      ],
      answer: 1,
      exp: 'La Diapo 13 indique explicitement que NOPASSWD: (exécution sans mot de passe) est à limiter.',
      refutations: {
        '0': 'Faux : généraliser NOPASSWD: ALL ouvre une faille majeure sur l’ensemble des privilèges root.',
        '2': 'Faux : les règles sudoers requièrent des chemins absolus précis pour éviter les détournements de binaire.',
        '3': 'Faux : au contraire, une délégation sans mot de passe rend la journalisation encore plus nécessaire.'
      },
      notions: ['concept.sudo-nopasswd']
    },
    {
      stem: 'Quelle directive dans visudo active la journalisation dédiée des accès sudo (Diapo 14) ?',
      opts: [
        'Logging sudo="/etc/shadow"',
        'NOPASSWD logfile="/var/log/sudo.log"',
        'Defaults logfile="/var/log/sudo.log"',
        'Audit passwd="/var/log/sudo.log"'
      ],
      answer: 2,
      exp: 'La Diapo 14 donne la directive exacte : Defaults logfile="/var/log/sudo.log" dans visudo.',
      refutations: {
        '0': 'Faux : Logging n’est pas une directive sudoers et /etc/shadow ne reçoit jamais de journaux.',
        '1': 'Faux : NOPASSWD: est une balise de règle utilisateur, pas une directive de journalisation.',
        '3': 'Faux : Audit passwd n’existe pas dans la syntaxe de /etc/sudoers.'
      },
      notions: ['concept.sudo-logfile', 'concept.visudo']
    },
    {
      stem: 'Que sélectionne la commande d’audit « awk -F: \'$3 >= 1000 {print $1}\' /etc/passwd » (Diapo 14) ?',
      opts: [
        'Les mots de passe en clair de tous les comptes ayant au moins 1000 fichiers.',
        'Les noms des groupes vides qui peuvent être supprimés par groupdel.',
        'Les numéros de ligne des fichiers modifiés dans /var/log/sudo.log.',
        'Les logins ($1) des comptes dont l’UID ($3) est supérieur ou égal à 1000.'
      ],
      answer: 3,
      exp: 'Avec le séparateur « : » (-F:), $3 est l’UID et $1 est le login : la commande liste les comptes humains à partir de 1000 (Diapo 14).',
      refutations: {
        '0': 'Faux : /etc/passwd ne contient aucun mot de passe en clair ni compteur de fichiers.',
        '1': 'Faux : la commande lit /etc/passwd (utilisateurs), pas /etc/group.',
        '2': 'Faux : le fichier lu en entrée est /etc/passwd, pas /var/log/sudo.log.'
      },
      notions: ['concept.audit-comptes', 'cmd.awk', 'opt.awk-F']
    },
    {
      stem: 'Pourquoi utilise-t-on l’option -F: dans « awk -F: \'$3 >= 1000 {print $1}\' /etc/passwd » (Diapo 14) ?',
      opts: [
        'Pour indiquer que les champs sont séparés par deux-points (:).',
        'Pour forcer awk à réécrire directement les champs modifiés dans /etc/passwd.',
        'Pour filtrer uniquement les comptes dont le shell se termine par /bin/bash.',
        'Pour afficher uniquement les lignes verrouillées par un point d’exclamation.'
      ],
      answer: 0,
      exp: 'Chaque ligne de /etc/passwd sépare ses sept champs par « : » ; -F: indique ce séparateur de champ à awk (Diapos 9 et 14).',
      refutations: {
        '1': 'Faux : awk agit ici en lecture seule et ne modifie jamais /etc/passwd.',
        '2': 'Faux : le test porte sur $3 >= 1000 (l’UID), pas sur le septième champ (shell).',
        '3': 'Faux : les marqueurs de verrouillage « ! » se trouvent dans /etc/shadow, pas dans /etc/passwd.'
      },
      notions: ['cmd.awk', 'opt.awk-F']
    },
    {
      stem: 'Parmi ces actions, laquelle est explicitement classée dans « À ne jamais faire » par la Diapo 14 ?',
      opts: [
        'Consulter la liste des comptes avec getent passwd.',
        'Éditer le fichier /etc/passwd à la main dans un éditeur de texte.',
        'Configurer la journalisation sudo avec Defaults logfile.',
        'Regrouper les utilisateurs d’une même équipe dans un groupe dédié.'
      ],
      answer: 1,
      exp: 'Éditer /etc/passwd à la main risque de corrompre le fichier système et figure dans les erreurs à ne jamais faire (Diapo 14).',
      refutations: {
        '0': 'Faux : auditer les comptes avec getent passwd est une bonne pratique recommandée.',
        '2': 'Faux : journaliser les accès sudo fait partie des trois réflexes « À faire ».',
        '3': 'Faux : utiliser des groupes plutôt que des permissions individuelles est recommandé.'
      },
      notions: ['concept.bonnes-pratiques', 'concept.audit-comptes']
    },
    {
      stem: 'Pourquoi faut-il éliminer les comptes de test comme « test » ou « admin123 » avant la mise en production (Diapo 14) ?',
      opts: [
        'Linux interdit de créer plus de deux comptes ayant un UID supérieur à 1000.',
        'Ces comptes empêchent automatiquement le fonctionnement de journalctl.',
        'Ils constituent une surface d’attaque évidente et non maîtrisée en production.',
        'La commande getent passwd refuse d’afficher un login contenant des chiffres.'
      ],
      answer: 2,
      exp: 'Laisser des comptes de test (test, admin123) en production expose le serveur à des compromissions faciles (Diapo 14).',
      refutations: {
        '0': 'Faux : Linux accepte des milliers de comptes humains au-delà de l’UID 1000.',
        '1': 'Faux : la présence d’un compte utilisateur n’empêche pas le fonctionnement de journalctl.',
        '3': 'Faux : getent passwd affiche tous les logins valides, qu’ils contiennent ou non des chiffres.'
      },
      notions: ['concept.bonnes-pratiques']
    },
    {
      stem: 'Lors d’un audit, vous découvrez un compte de test résiduel encore actif. Quelle action immédiate du cours neutralise sa connexion par mot de passe ?',
      opts: [
        'Lancer chmod 777 sur son répertoire personnel sous /home.',
        'Ouvrir /etc/passwd dans un éditeur texte pour effacer sa ligne à la main.',
        'Lui ajouter une règle NOPASSWD: ALL dans /etc/sudoers.',
        'Verrouiller le compte avec sudo passwd -l avant nettoyage complet.'
      ],
      answer: 3,
      exp: 'sudo passwd -l verrouille immédiatement le compte dans /etc/shadow sans risquer de corrompre /etc/passwd (Diapos 12 et 14).',
      refutations: {
        '0': 'Faux : chmod 777 aggrave la faille en ouvrant le dossier à tout le monde.',
        '1': 'Faux : éditer /etc/passwd à la main est proscrit par la Diapo 14 (risque de corruption).',
        '2': 'Faux : ajouter NOPASSWD: ALL donnerait tous les droits root à un compte suspect.'
      },
      notions: ['concept.bonnes-pratiques', 'concept.audit-comptes']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Relisez les quatre parties d’une règle sudoers et le rôle de visudo (Bloc 1) ainsi que les trois interdits (Bloc 4).' },
    { cls: 'mid', text: '50–69 % — Revoyez le préfixe de groupe %, les garde-fous de NOPASSWD: et la directive Defaults logfile (Blocs 2 et 3).' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez la syntaxe exacte d’awk -F: sur /etc/passwd avant de passer aux examens blancs.' },
    { cls: 'top', text: '≥ 95 % — Maîtrise : enchaînez avec l’atelier d’audit et les deux examens blancs corrigés.' }
  ],

  flashcards: [
    { q: 'Pourquoi doit-on toujours éditer /etc/sudoers avec visudo (Diapo 13) ?', a: 'visudo vérifie la syntaxe avant l’enregistrement et évite de bloquer sudo par une erreur de saisie.' },
    { q: 'Que signifie « alice ALL=(root) /usr/bin/systemctl status nginx » (Diapo 13) ?', a: 'alice peut exécuter uniquement cette commande exacte, depuis tout hôte, avec les privilèges de root.' },
    { q: 'Que signifie le préfixe % dans « %admin ALL=(ALL:ALL) ALL » (Diapo 13) ?', a: 'Il désigne un groupe entier (admin) et non un utilisateur individuel.' },
    { q: 'Comment activer la journalisation des commandes sudo dans visudo (Diapo 14) ?', a: 'En ajoutant la directive Defaults logfile="/var/log/sudo.log".' },
    { q: 'Comment lister les logins humains (UID ≥ 1000) depuis /etc/passwd avec awk (Diapo 14) ?', a: 'awk -F: \'$3 >= 1000 {print $1}\' /etc/passwd.' },
    { q: 'Quelles sont les trois erreurs à ne jamais commettre en production (Diapo 14) ?', a: 'Exécuter chmod 777, éditer /etc/passwd à la main et laisser des comptes de test (test, admin123) actifs.' }
  ],

  exercises: exercises.map((e) => e.contract)
};

module.exports = chapter;
