'use strict';

/**
 * Chapitre 2 de « Windows Server B3 » au gabarit V2.
 * Source unique : Support de cours Module 2.pdf (AGOUTOCO-POKO Caleb Benaja, L3-IT, 2025/2026), p. 1 à 20.
 * Toute commande, attribut ou interface Windows citée depuis le support est NON VÉRIFIÉE sur machine Windows réelle.
 */

const exercises = require('./chapitre2-exercices');

const chapter = {
  template: 2,
  n: 2,
  title: 'Gestion des utilisateurs, des groupes, des permissions et des GPO',
  short: 'Utilisateurs, Groupes & GPO',
  toc: 'Modèle d’identités et AD DS (p. 3–5, 12–13), Unités Organisationnelles et délégation (p. 5–6, 18), groupes GG/DL/UG et modèles AGDLP/AGUDLP (p. 8–12), ACL et permissions NTFS/partage (p. 8, 13–14), stratégies GPO L-S-D-O, scripts logon, environnements et audit (p. 6–7, 14–20).',
  time: '≈ 2 h 45 de travail',
  free: false,
  lockLabel: 'Réservé B3 et plus',

  before: {
    why:
      '<p><strong>Situation.</strong> Une fois Windows Server installé et raccordé en IP statique, l’administrateur doit structurer l’annuaire d’entreprise : ' +
      'créer les comptes sans attribuer de droits individuels, organiser les Unités Organisationnelles (OU), déployer des stratégies de groupe (GPO), ' +
      'calculer les permissions effectives entre NTFS et partage réseau, et auditer les modifications sensibles. Ce chapitre couvre l’intégralité du <em>Support de cours Module 2.pdf</em> (p. 1–20).</p>' +
      '<p><strong>Note de vérification.</strong> Toute manipulation d’interface (ADUC, <code>Attribute Editor</code>, GPMC, Event Viewer, Delegate Control Wizard) ou script Windows (<code>.BAT</code>, <code>.CMD</code>, <code>.VBS</code>, <code>.ps1</code>) décrit ici reste <strong>NON VÉRIFIÉ</strong> faute de serveur Windows réel.</p>',
    prereqs: [
      { ref: 'Ch.1 §1–3 (bloc 1)', notion: 'concept.client-vs-server', text: 'Rôles de l’administrateur système (accès, sécurité) et capacités de Windows Server pour ADDS face à Windows Client (Module 1, p. 3–6).' },
      { ref: 'Ch.1 §4, §9 (bloc 2)', notion: 'concept.couches-client-serveur', text: 'Dialogue client–contrôleur de domaine pour l’authentification Active Directory (Module 1, p. 7, 12).' },
      { ref: 'Ch.1 §7 (bloc 4)', notion: 'concept.editions-licences-install', text: 'Adresse IP statique obligatoire d’un serveur et modes Desktop Experience / Server Core (Module 1, p. 10).' },
      { ref: 'Ch.1 §8, §10 (bloc 5)', notion: 'concept.roles-fonctionnalites-securite', text: 'Permissions NTFS et partage, et journaux d’événements dont Directory Service dans <code>eventvwr.msc</code> (Module 1, p. 11–13 — NON VÉRIFIÉE).' }
    ]
  },

  objectives: [
    { text: '<strong>modéliser</strong> les quatre objets Active Directory et administrer un compte via ADUC et <code>Attribute Editor</code> (p. 3–5, 12–13) ;', covers: ['q1', 'q2', 'q3', 'ws3-c2-e4'] },
    { text: '<strong>structurer</strong> une arborescence d’Unités Organisationnelles (OU) et déléguer des tâches ciblées sans donner les droits d’administrateur du domaine (p. 5–6, 18) ;', covers: ['q4', 'q5', 'ws3-c2-e5'] },
    { text: '<strong>appliquer</strong> les stratégies de groupes AGDLP / AGUDLP en choisissant la bonne portée (Global, Domain Local, Universal) et le bon type (p. 8–12) ;', covers: ['q6', 'q7', 'q8', 'ws3-c2-e6'] },
    { text: '<strong>calculer</strong> la permission effective entre partage et NTFS, et distinguer DACL et SACL (p. 8, 13–14) ;', covers: ['q9', 'ws3-c2-e7'] },
    { text: '<strong>prévoir</strong> le résultat d’un conflit de GPO selon l’ordre L-S-D-O, le filtrage WMI/sécurité, les profils, scripts logon et l’audit <code>Security Log</code> (p. 6–7, 14–20).', covers: ['q10', 'q11', 'q12', 'ws3-c2-e8', 'ws3-c2-e9'] }
  ],

  blocks: [
    {
      title: 'Modèle d’identités, AD DS, objets AD et administration ADUC (p. 3–5, 8, 12–13)',
      notions: ['concept.identites-adds-objets'],
      explanation:
        '<p><strong>Trois piliers et règle d’or RBAC (p. 3–4).</strong> La gestion des identités assure : ' +
        '(1) l’<strong>authentification</strong> (prouver son identité : mot de passe, certificat… via <strong>Kerberos</strong> par défaut ou <strong>NTLM</strong> en legacy, p. 8), ' +
        '(2) l’<strong>autorisation</strong> (définir les droits sur fichiers, dossiers et applications), et ' +
        '(3) l’administration centralisée. Le support pose une règle impérative : ' +
        '<em>« NE DONNEZ JAMAIS des permissions directement à un utilisateur ! Utilisez des groupes »</em> (gestion <strong>RBAC</strong> : <em>Role-Based Access Control</em>).</p>' +
        '<p><strong>Active Directory Domain Services (ADDS, p. 3, 5).</strong> Base de données centralisée hébergée sur des <strong>Domain Controllers (DC)</strong> qui se répliquent automatiquement entre eux dans le même domaine. Elle contient quatre objets principaux : ' +
        '<strong>User</strong> (employé), <strong>Group</strong> (ensemble logique d’utilisateurs), <strong>Computer</strong> (machine intégrée au domaine) et <strong>OU</strong> (conteneur pour organiser et appliquer des GPO).</p>' +
        '<p><strong>Outil ADUC et attributs avancés (p. 4–5, 12–13 — NON VÉRIFIÉ).</strong> Dans <em>Active Directory Users and Computers (ADUC)</em>, la création renseigne nom/prénom, identifiant (<code>sAMAccountName</code>), mot de passe, expiration ou changement au prochain logon et activation. ' +
        'On gère les profils, scripts logon, appartenances aux groupes et restrictions (heures, postes autorisés), et l’on peut réinitialiser, déverrouiller, désactiver/activer, déplacer vers une OU ou supprimer (action irréversible). ' +
        'L’onglet <em>Attribute Editor</em> expose 11 attributs clés (<code>mail</code>, <code>telephoneNumber</code>, <code>department</code>, <code>company</code>, <code>manager</code>, <code>memberOf</code>, <code>accountExpires</code>, <code>logonWorkstations</code>, <code>scriptPath</code>, <code>profilePath</code>, <code>homeDrive</code>/<code>homeDirectory</code>), complétés par les onglets critiques <em>Account</em> (ex. <em>User must change password at next logon</em>, <em>Password never expires</em>, <em>Account disabled</em>, <em>Smartcard required</em>), <em>Profile</em> (logon script ex. <code>logon.bat</code>, home folder, roaming profile) et <em>Environment</em> (démarrage automatique d’applications).</p>',
      analogy:
        'un annuaire d’aéroport : le guichet de contrôle vérifie votre passeport à l’entrée (authentification Kerberos), votre badge d’équipe (Group) détermine les portes auxquelles vous avez droit (autorisation RBAC), et les bornes d’embarquement (Domain Controllers) partagent toutes les mises à jour de la liste automatiquement.',
      worked: {
        title: 'paramétrer un compte temporaire dans ADUC en respectant RBAC',
        steps: [
          { label: 'Identifier l’objet et l’identifiant', before: 'Une nouvelle recrue rejoint le service accueil pour une durée limitée.', after: 'Objet utilisateur dans ADUC avec son identifiant unique sAMAccountName (NON VÉRIFIÉ).' },
          { label: 'Configurer expiration et connexion initiale', before: 'Le compte doit expirer à une date prévue et obliger un nouveau mot de passe au départ.', after: 'Attribut accountExpires et option imposant le changement de mot de passe à la prochaine ouverture de session (onglet compte, NON VÉRIFIÉE).' },
          { label: 'Attribuer les accès', before: 'On propose d’accorder les droits du dossier directement sur le compte.', after: 'Refusé : règle RBAC — on rattache le compte à un groupe via memberOf, jamais de permission directe à un utilisateur.' }
        ]
      },
      pitfall: {
        symptom: 'Accorder une permission directement à un compte utilisateur pour aller plus vite lors d’un dépannage, ou tenter d’annuler une suppression de compte dans ADUC.',
        correction: 'Ne donnez jamais de permissions directement à un utilisateur (utilisez des groupes, p. 4) et retenez que la suppression d’un compte est irréversible (préférez désactiver quand le départ est temporaire, p. 5).',
        source: 'Support de cours Module 2.pdf, p. 3–5 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« ADDS sur DC (Kerberos) : 4 objets (User, Group, Computer, OU) · Jamais de droit direct à un User (RBAC) · Supprimer = irréversible. »',
      practice: ['ws3-c2-e4']
    },
    {
      title: 'Unités Organisationnelles (OU) et délégation de contrôle (p. 5–6, 18)',
      notions: ['concept.ou-delegation'],
      explanation:
        '<p><strong>Pourquoi créer des OU (p. 5) ?</strong> Une <strong>Unité Organisationnelle (OU)</strong> répond à trois usages : ' +
        '(1) organiser logiquement utilisateurs et machines, ' +
        '(2) appliquer des stratégies de groupe (GPO) spécifiques, et ' +
        '(3) déléguer la gestion d’un périmètre (par exemple confier une OU à un technicien).</p>' +
        '<p><strong>Arborescence type et trois règles importantes (p. 6).</strong> Le schéma du support (<code>Entreprise.local</code>, p. 6) sépare au premier niveau <code>Utilisateurs</code> (contenant <em>Direction</em>, <em>RH</em>, <em>IT</em>, <em>Comptabilité</em>) et <code>Ordinateurs</code> (contenant <em>Bureaux</em>, <em>Laptops</em>, <em>Serveurs</em>). Trois règles impératives encadrent ce découpage :</p>' +
        '<ul>' +
        '<li>ne pas toucher aux conteneurs par défaut <strong>Built-in</strong> et <strong>Users</strong> ;</li>' +
        '<li>ne pas créer d’OU spécifique pour les groupes : utiliser plutôt un <strong>dossier logique</strong> ;</li>' +
        '<li>utiliser des noms clairs, courts et normalisés.</li>' +
        '</ul>' +
        '<p><strong>Délégation de contrôle (p. 18).</strong> Grâce à l’assistant <strong>Delegate Control Wizard</strong> (<em>NON VÉRIFIÉ</em>), on autorise un technicien à réinitialiser des mots de passe, créer des utilisateurs ou déplacer des objets sur son OU sans le promouvoir administrateur du domaine.</p>',
      analogy:
        'les rayons d’une bibliothèque municipale : on range les romans et les ordinateurs de salle séparément pour y appliquer des règlements différents (GPO) et confier la gestion du rayon jeunesse à un bibliothécaire (délégation) sans lui donner les clés du coffre-fort général.',
      worked: {
        title: 'organiser une succursale et déléguer le support sans droits domaine',
        steps: [
          { label: 'Créer la structure d’OU', before: 'On veut séparer postes fixes et portables d’une antenne et ne pas modifier les conteneurs natifs.', after: 'On laisse les conteneurs natifs des comptes intégrés et des utilisateurs intacts et on crée des sous-OU courtes sous le conteneur des machines (modèle p. 6).' },
          { label: 'Ranger les groupes', before: 'Un collègue crée une OU dédiée uniquement aux groupes.', after: 'Correction : on ne crée pas d’OU pour les groupes (on utilise un dossier logique).' },
          { label: 'Confier l’assistance locale', before: 'Le technicien d’antenne doit réinitialiser les mots de passe des comptes de l’antenne uniquement.', after: 'Usage de l’assistant de délégation de contrôle sur l’OU ciblée, sans statut d’administrateur du domaine (NON VÉRIFIÉ).' }
        ]
      },
      pitfall: {
        symptom: 'Donner le rôle d’administrateur du domaine à un technicien de support de niveau 1 pour qu’il réinitialise des mots de passe, ou renommer les conteneurs Built-in et Users.',
        correction: 'Les conteneurs Built-in et Users ne doivent pas être touchés (p. 6) et la délégation ciblée passe par le <em>Delegate Control Wizard</em> sur une OU précise (p. 18).',
        source: 'Support de cours Module 2.pdf, p. 5–6, 18 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« OU = Organiser, GPO, Déléguer (Delegate Control Wizard) · Pas d’OU pour les groupes · Ne pas toucher Built-in et Users. »',
      practice: ['ws3-c2-e5']
    },
    {
      title: 'Types de groupes (GG, DL, UG) et modèles AGDLP / AGUDLP (p. 8–12)',
      notions: ['concept.groupes-agdlp'],
      explanation:
        '<p><strong>Deux classifications des groupes AD (p. 9–11).</strong></p>' +
        '<table><tr><th>Critère</th><th>Catégorie</th><th>Rôle et périmètre exacts dans le support</th></tr>' +
        '<tr><td>Portée</td><td><strong>Global Group (GG)</strong></td><td>Utilisateurs/machines du <strong>même domaine</strong>, regroupés par fonction/service (ex. <code>GG_Comptabilité</code>, <code>GG_IT</code>, <code>GG_RH</code>) ; répliqués dans le domaine ; idéal pour les rôles en AGDLP.</td></tr>' +
        '<tr><td>Portée</td><td><strong>Domain Local Group (DL)</strong></td><td>Peut contenir utilisateurs et groupes de tous domaines ; sert à <strong>attribuer des permissions sur des ressources</strong> (ex. <code>DL_Acces_Dossier_Compta</code>) ; configuré sur le serveur qui héberge la ressource.</td></tr>' +
        '<tr><td>Portée</td><td><strong>Universal Group (UG)</strong></td><td>Mode <strong>forêt multi-domaines</strong> uniquement ; répliqué dans le <strong>Global Catalog</strong> ; contient tout objet de tout domaine ; ne pas abuser (forte réplication dans la forêt).</td></tr>' +
        '<tr><td>Utilisation</td><td><strong>Security Group</strong></td><td>Accorde les droits (NTFS, partage, imprimantes, GPO) — utilisé 99 % du temps en production.</td></tr>' +
        '<tr><td>Utilisation</td><td><strong>Distribution Group</strong></td><td>Uniquement pour la messagerie (Microsoft Exchange) — ne sert jamais pour la sécurité.</td></tr></table>' +
        '<p><strong>Modèles AGDLP et AGUDLP (p. 8, 11–12).</strong> En domaine unique, la méthode recommandée est <strong>AGDLP</strong> : ' +
        '<strong>A</strong>ccounts → <strong>G</strong>lobal Groups → <strong>D</strong>omain <strong>L</strong>ocal Groups → <strong>P</strong>ermissions ' +
        '(exemple du support : Pierre → membre de <code>GG_Compta</code> → membre de <code>DL_Access_Dossier_Compta</code> → permission <em>Modify</em> sur <code>\\Serveur\\Compta</code>). ' +
        'En environnement multi-domaines (forêt AD), on insère les groupes universels entre G et DL : <strong>AGUDLP</strong> (A → G → U → DL → P).</p>',
      analogy:
        'un badge de métier et une serrure de porte : votre métier est votre <em>Global Group</em> (vous êtes comptable) ; la serrure d’une salle d’archives est le <em>Domain Local Group</em> (« qui peut ouvrir ce dossier ? »). En multi-bâtiments (forêt), un passe inter-sites (<em>Universal Group</em>) relie les badges de chaque bâtiment à la serrure.',
      worked: {
        title: 'concevoir la chaîne d’accès vers une imprimante partagée en domaine unique',
        steps: [
          { label: 'Choisir le type d’utilisation', before: 'On hésite entre un groupe de distribution et un groupe de sécurité.', after: 'Groupe de sécurité obligatoire : les groupes de distribution ne gèrent que la messagerie Exchange.' },
          { label: 'Regrouper les utilisateurs du service', before: 'Plusieurs agents d’un même domaine doivent imprimer.', after: 'On place leurs comptes (A) dans un groupe global de fonction (GG).' },
          { label: 'Rattacher la ressource', before: 'Il faut accorder la permission d’imprimer sur le serveur cible.', after: 'Le groupe global devient membre d’un groupe local de domaine (DL), auquel on attribue la permission (P) : chaîne A → GG → DL → P.' }
        ]
      },
      pitfall: {
        symptom: 'Mettre un utilisateur directement dans un groupe Domain Local, ou créer des groupes de distribution pour attribuer des droits sur un dossier partagé.',
        correction: 'Respectez l’ordre AGDLP (A → GG → DL → P) en domaine unique, AGUDLP en forêt multi-domaines, et utilisez toujours des Security Groups pour les permissions (p. 10–12).',
        source: 'Support de cours Module 2.pdf, p. 9–12 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« AGDLP : l’Agent (A) va dans son Groupe métier (G), qui entre dans la Liste de la ressource (DL) qui porte la Permission (P). En forêt : ajoutez U au milieu. »',
      practice: ['ws3-c2-e6']
    },
    {
      title: 'ACL (DACL / SACL) et calcul des permissions NTFS + Partage (p. 8, 13–14)',
      notions: ['concept.acl-ntfs-partage'],
      explanation:
        '<p><strong>ACL : DACL et SACL (p. 8).</strong> L’autorisation repose sur les <strong>ACL</strong> (<em>Access Control Lists</em>), composées de deux volets : la <strong>DACL</strong> qui définit les permissions (Read, Write, Modify…) et la <strong>SACL</strong> qui gère l’audit des accès.</p>' +
        '<p><strong>Permissions NTFS standard et cumul Partage + NTFS (p. 13–14).</strong> Six permissions NTFS standard sont énumérées dans le support : ' +
        '<code>Full Control</code>, <code>Modify</code>, <code>Read &amp; Execute</code>, <code>List folder contents</code>, <code>Read</code> et <code>Write</code>. ' +
        'Elles doivent toujours viser des groupes, s’héritent automatiquement sauf désactivation, et obéissent à la règle fondamentale d’accès réseau : ' +
        '<strong>Permission effective = la plus restrictive des deux</strong> entre permission de partage et permission NTFS (exemple du support : Partage = <em>Full Control</em> et NTFS = <em>Read</em> → permission finale = <em>Read</em>).</p>',
      analogy:
        'deux portes successives vers un coffre : la porte du couloir (partage réseau) vous laisse passer avec tous vos outils (Full Control), mais la porte de la salle (NTFS) ne vous autorise qu’à consulter sur place (Read) ; au bout du compte, c’est la porte la plus étroite qui limite ce que vous pouvez faire.',
      worked: {
        title: 'déterminer le droit effectif sur un dossier partagé en réseau',
        steps: [
          { label: 'Lire le verrou de partage et le verrou NTFS', before: 'Un groupe dispose du contrôle total sur le partage réseau et uniquement du droit de lister le contenu du dossier en NTFS local.', after: 'Les deux niveaux s’appliquent lors d’un accès par le réseau.' },
          { label: 'Appliquer la règle du plus restrictif', before: 'On compare contrôle total en partage et droit de lister le contenu du dossier en NTFS.', after: 'Lister le contenu du dossier est plus restrictif que contrôle total → la permission effective est de lister le contenu du dossier uniquement.' },
          { label: 'Vérifier l’audit éventuel', before: 'On veut aussi tracer les tentatives d’ouverture du dossier.', after: 'La journalisation d’audit se configure dans la SACL (la DACL portant les permissions).' }
        ]
      },
      pitfall: {
        symptom: 'Croire que « Full Control » sur le partage réseau annule une restriction NTFS « Read », ou confondre la DACL (permissions) avec la SACL (audit).',
        correction: 'La permission effective réseau est toujours la plus restrictive entre Partage et NTFS ; DACL contrôle l’accès et SACL contrôle l’audit (p. 8, 14).',
        source: 'Support de cours Module 2.pdf, p. 8, 13–14 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« DACL = Droits · SACL = Surveillance (audit) · Partage + NTFS = la plus restrictive gagne. »',
      practice: ['ws3-c2-e7']
    },
    {
      title: 'Stratégies de groupe (GPO), ordre L-S-D-O et filtrage (p. 6–7, 14–16)',
      notions: ['concept.gpo-lsdou'],
      explanation:
        '<p><strong>GPO, sections GPMC et liaison (p. 6–7, 14–15).</strong> Administrées via la console <strong>GPMC</strong> (<em>Group Policy Management Console</em>, <em>NON VÉRIFIÉE</em>), les GPO ne s’appliquent que si elles sont liées à une OU, un domaine ou un site. ' +
        'Elles distinguent les <strong>Paramètres ordinateur</strong> (<em>Computer Configuration</em> : désactivation USB, mises à jour Windows, pare-feu Windows, scripts au démarrage, installation automatique de logiciels GPO MSI, redirection de dossiers) ' +
        'et les <strong>Paramètres utilisateur</strong> (<em>User Configuration</em> : panneau de configuration désactivé, Démarrer personnalisé, redirection Documents/Bureau, limitation d’accès aux applications, script logon/logoff).</p>' +
        '<p><strong>Ordre L-S-D-O, exceptions et filtrage (p. 7, 15–16).</strong> Les stratégies s’exécutent dans l’ordre strict ' +
        '<strong>1. Local → 2. Site → 3. Domaine → 4. OU (L-S-D-O)</strong> : en cas de conflit, la dernière GPO appliquée gagne, sauf utilisation de <em>No Override</em>, <em>Block Inheritance</em> ou <em>Enforced</em>. ' +
        'Le ciblage peut être affiné par <strong>filtrage par sécurité</strong> (ex. groupe <code>GPO_Compta</code> ou utilisateurs) ou <strong>filtrage WMI</strong> (ex. Version OS = Windows 10, RAM &gt; 4 GB, ordinateur portable uniquement).</p>',
      analogy:
        'un règlement emboîté allant du poste individuel au service précis : d’abord la consigne propre à l’ordinateur isolé (Local), puis celle du site géographique (Site), puis celle de toute l’entreprise (Domaine) et enfin celle du service ciblé (OU). Le dernier niveau lu (OU) l’emporte, sauf mention prioritaire (No Override / Enforced) ou barrage local (Block Inheritance).',
      worked: {
        title: 'arbitrer un conflit L-S-D-O et cibler les postes portables dans GPMC',
        steps: [
          { label: 'Appliquer l’ordre L-S-D-O', before: 'Une GPO liée au niveau domaine autorise un outil, mais une GPO liée à l’OU du service l’interdit sans exception.', after: 'L’ordre est local → site → domaine → OU : l’OU passe après le domaine et gagne.' },
          { label: 'Séparer ordinateur et utilisateur', before: 'On veut bloquer les mises à jour automatiques et configurer un menu de démarrage commun.', after: 'Mises à jour → configuration ordinateur ; menu de démarrage → configuration utilisateur (NON VÉRIFIÉE).' },
          { label: 'Affiner par critère machine', before: 'Une stratégie ne doit viser que les machines portables du parc.', after: 'Filtrage WMI dans GPMC (critère ordinateur portable uniquement, NON VÉRIFIÉ).' }
        ]
      },
      pitfall: {
        symptom: 'Croire qu’une GPO liée au Domaine écrase par défaut celle d’une OU, ou oublier qu’une GPO non liée à un site, domaine ou OU ne s’applique jamais.',
        correction: 'Dans L-S-D-O, l’OU s’applique en dernier et gagne par défaut (sauf No Override / Enforced / Block Inheritance), à condition que la GPO soit effectivement liée (p. 7, 15).',
        source: 'Support de cours Module 2.pdf, p. 6–7, 14–16 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« L-S-D-O (poste Local → Site → Domaine → OU) : la dernière gagne · Filtrage Sécurité (qui) ou WMI (quelle machine). »',
      practice: []
    },
    {
      title: 'Logon Scripts, Roaming Profile, Folder Redirection et audit AD (p. 16–20)',
      notions: ['concept.environnements-audit-ad'],
      explanation:
        '<p><strong>Scripts d’ouverture de session (p. 16–17 — NON VÉRIFIÉS).</strong> Les <em>Logon Scripts</em> utilisent les extensions <code>.BAT</code>, <code>.CMD</code>, <code>.VBS</code> ou PowerShell (<code>.ps1</code>) pour mapper un lecteur réseau, ajouter une imprimante, nettoyer un dossier temp ou monter un partage de fichiers.</p>' +
        '<p><strong>Roaming Profile vs Folder Redirection (p. 17).</strong> Le <strong>Roaming Profile</strong> suit l’utilisateur sur chaque poste du domaine (utile en entreprise multi-sites, mais peut engendrer des lenteurs). ' +
        'La <strong>Folder Redirection</strong> redirige <strong>Documents</strong>, <strong>Bureau</strong>, <strong>Images</strong> et <strong>AppData</strong> vers un serveur centralisé, ce qui assure un accès centralisé aux fichiers, la compatibilité avec les sauvegardes et réduit la taille du profil roaming.</p>' +
        '<p><strong>Audit et journalisation Active Directory (p. 18–20 — NON VÉRIFIÉ).</strong> Active Directory peut auditer la création/suppression d’utilisateurs, la modification d’un groupe, les connexions réussies ou échouées et l’accès aux fichiers sensibles dans <strong>Event Viewer → Security Log</strong> (exercé au dernier TP, p. 19–20).</p>',
      analogy:
        'un employé nomade qui travaille dans plusieurs agences : si tout son bureau le suit dans une lourde valise à chaque trajet (Roaming Profile), le démarrage ralentit ; en laissant ses gros classeurs (Documents, Bureau, Images, AppData) dans une salle d’archives centrale sauvegardée (Folder Redirection), pendant qu’un agent automatique prépare imprimante et dossiers à son arrivée (Logon Script) et qu’un registre à l’entrée note créations de badges et connexions (Security Log), tout reste rapide et traçable.',
      worked: {
        title: 'déployer un script d’ouverture de session, alléger le profil itinérant et vérifier l’audit AD',
        steps: [
          { label: 'Automatiser le montage d’un partage à la connexion', before: 'On doit nettoyer le dossier temp et monter un lecteur réseau dès l’ouverture de session.', after: 'Création d’un script d’ouverture de session (.BAT, .CMD, .VBS ou .ps1 — NON VÉRIFIÉ).' },
          { label: 'Éviter les lenteurs du profil itinérant', before: 'Les fichiers stockés alourdissent la copie du profil sur chaque poste multi-sites.', after: 'Activer la redirection de dossiers sur serveur centralisé : accès centralisé, sauvegardes faciles et profil itinérant allégé.' },
          { label: 'Contrôler une création puis suppression de compte', before: 'En TP, on crée un compte dans une OU puis on le supprime et on veut vérifier la trace.', after: 'Consultation de l’observateur d’événements → journal de sécurité (audit AD, NON VÉRIFIÉ).' }
        ]
      },
      pitfall: {
        symptom: 'Stocker des gigaoctets de fichiers dans un Roaming Profile sans Folder Redirection, ou chercher les événements d’audit de création de comptes AD uniquement dans ADUC.',
        correction: 'Folder Redirection (Documents, Bureau, Images, AppData) réduit justement la taille du profil roaming et permet les sauvegardes (p. 17) ; l’audit AD se consulte dans <em>Event Viewer → Security Log</em> (p. 18, NON VÉRIFIÉ).',
        source: 'Support de cours Module 2.pdf, p. 16–20 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« Scripts (.BAT/.CMD/.VBS/.ps1) au logon · Redirection (Documents, Bureau, Images, AppData) allège le Roaming · Audit AD = Security Log. »',
      practice: ['ws3-c2-e8']
    }
  ],

  memo: {
    items: [
      { term: 'ADDS, RBAC & ADUC (p. 3–5, 12–13 — NON VÉRIFIÉE)', line: 'Base centralisée sur DC (réplication auto, Kerberos défaut / NTLM legacy) ; 4 objets (User, Group, Computer, OU) ; jamais de droit direct à un User ; Attribute Editor.', example: 'sAMAccountName, memberOf, accountExpires' },
      { term: 'OU & Délégation (p. 5–6, 18 — NON VÉRIFIÉE)', line: 'Organiser, appliquer GPO, déléguer (Delegate Control Wizard). Ne pas toucher Built-in et Users ; pas d’OU pour les groupes (dossier logique).', example: 'Entreprise.local → Utilisateurs / Ordinateurs' },
      { term: 'Groupes & AGDLP / AGUDLP (p. 8–12)', line: 'GG (même domaine, fonction), DL (ressources, permissions), UG (forêt, Global Catalog). Security (99 %) vs Distribution (Exchange).', example: 'A → GG → DL → P (ou + U en forêt)' },
      { term: 'ACL & NTFS + Partage (p. 8, 13–14)', line: 'DACL = permissions (Full Control, Modify, Read & Execute, List folder contents, Read, Write) · SACL = audit · Effet = plus restrictive.', example: 'Partage Full Control + NTFS Read = Read' },
      { term: 'GPO L-S-D-O & Filtrage (p. 6–7, 14–15 — NON VÉRIFIÉE)', line: 'GPMC : Computer vs User Configuration ; ordre Local→Site→Domaine→OU (la dernière gagne sauf No Override / Block Inheritance / Enforced) ; sécurité / WMI.', example: 'WMI : Windows 10, RAM > 4 GB, portable' },
      { term: 'Scripts, Profils & Audit (p. 16–18 — NON VÉRIFIÉS)', line: 'Logon Scripts (.BAT, .CMD, .VBS, .ps1) ; Roaming Profile vs Folder Redirection (Documents, Bureau, Images, AppData) ; Event Viewer → Security Log.', example: 'Audit AD : création/suppression, groupes, connexions' }
    ],
    pitfalls: [
      'Ne jamais attribuer de permissions directement à un utilisateur : toujours passer par des groupes de sécurité (RBAC / AGDLP).',
      'La suppression d’un compte utilisateur dans ADUC est irréversible (p. 5) ; ne jamais modifier Built-in et Users (p. 6).',
      'En accès réseau, la permission effective est la plus restrictive entre Partage et NTFS — jamais la plus large.'
    ]
  },

  questions: [
    {
      id: 'ws3-c2-q1',
      stem: 'Un nouveau salarié arrive dans l’entreprise. Pourquoi la règle d’or du § 1.3 (p. 4) interdit-elle de lui donner des droits directement sur un dossier partagé ?',
      opts: [
        'Active Directory ne possède pas d’objet pour représenter un employé',
        'L’utilisateur individuel ne s’authentifie qu’avec le protocole NTLM',
        'Windows applique le modèle RBAC : droits accordés via des groupes',
        'Une permission directe provoque la suppression automatique du compte'
      ],
      answer: 2,
      refutations: {
        '0': 'Active Directory représente bien chaque employé par un objet User doté d’un sAMAccountName (p. 3–4).',
        '1': 'L’authentification par défaut dans ADDS est Kerberos, indépendamment du recours aux groupes pour les droits (p. 8).',
        '3': 'Attribuer un droit individuel ne supprime pas le compte ; cela casse la maintenabilité visée par le modèle RBAC (p. 3–4).'
      },
      exp: 'Le § 1.3 (p. 3–4) recommande la gestion basée sur des groupes (RBAC) et interdit de donner des permissions directement à un utilisateur.',
      notions: ['concept.identites-adds-objets']
    },
    {
      id: 'ws3-c2-q2',
      stem: 'Dans ADUC (Attribute Editor, p. 12), quel attribut vérifiez-vous pour savoir à quels groupes appartient un utilisateur et où son script d’ouverture de session est déclaré ?',
      opts: [
        'Respectivement memberOf et scriptPath',
        'Respectivement sAMAccountName et manager',
        'Respectivement department et profilePath',
        'Respectivement accountExpires et logonWorkstations'
      ],
      answer: 0,
      refutations: {
        '1': 'sAMAccountName est l’identifiant de connexion et manager désigne le supérieur hiérarchique (p. 4, 12).',
        '2': 'department indique le service et profilePath le chemin du profil utilisateur, non le script logon (p. 12).',
        '3': 'accountExpires fixe la fin de vie du compte et logonWorkstations limite les postes autorisés (p. 12).'
      },
      exp: 'La liste du § 9.1 (p. 12, NON VÉRIFIÉE) inclut notamment <code>memberOf</code> (groupes) et <code>scriptPath</code> (script logon).',
      notions: ['concept.identites-adds-objets']
    },
    {
      id: 'ws3-c2-q3',
      stem: 'Un employé part en congé sabbatique de six mois et reviendra ensuite. Quelle action dans ADUC (§ 2.3, p. 5) évite toute perte irréversible ?',
      opts: [
        'Supprimer son compte puis recréer le même login plus tard',
        'Modifier le conteneur Built-in pour archiver son profil',
        'Basculer son authentification vers un groupe de distribution',
        'Désactiver son compte, car la suppression est irréversible'
      ],
      answer: 3,
      refutations: {
        '0': 'Le § 2.3 (p. 5) précise explicitement que « Supprimer (irréversible) » détruit le compte définitivement.',
        '1': 'Le § 4.3 (p. 6) interdit de toucher aux conteneurs Built-in et Users.',
        '2': 'Un groupe de distribution ne sert qu’à la messagerie Exchange et n’intervient pas dans la désactivation d’un compte (p. 10).'
      },
      exp: 'La section 2.3 (p. 5) distingue « Désactiver / Activer » (réversible) de « Supprimer (irréversible) ».',
      notions: ['concept.identites-adds-objets']
    },
    {
      id: 'ws3-c2-q4',
      stem: 'Lors de la conception de l’arborescence AD d’après la page 6, un collègue veut créer une OU intitulée « Groupes_Securite » pour y ranger tous ses groupes. Quelle règle viole-t-il ?',
      opts: [
        'Créer une OU séparée par groupe pour activer Kerberos',
        'Un dossier logique remplace l’OU pour ranger les groupes',
        'Placer tous les groupes uniquement dans le conteneur Built-in',
        'Convertir chaque groupe en objet Computer avant classement'
      ],
      answer: 1,
      refutations: {
        '0': 'Kerberos fonctionne sans exiger d’OU par groupe, et multiplier des OU pour groupes contredit la règle p. 6.',
        '2': 'La première règle importante (p. 6) demande justement de ne pas toucher à Built-in et Users.',
        '3': 'Computer et Group sont deux objets AD distincts qui ne se convertissent pas l’un en l’autre (p. 3).'
      },
      exp: 'La règle 2 du § 4.3 (p. 6) énonce : « Ne pas créer d’OU pour les groupes → utiliser un dossier logique ».',
      notions: ['concept.ou-delegation']
    },
    {
      id: 'ws3-c2-q5',
      stem: 'Un technicien de proximité doit pouvoir réinitialiser les mots de passe des utilisateurs du service Comptabilité sans devenir administrateur du domaine. Quel mécanisme utilisez-vous (p. 18) ?',
      opts: [
        'L’ajout du technicien dans un Universal Group répliqué en forêt',
        'Le passage en profil Roaming sur tous les postes',
        'La création d’un script .BAT de démarrage dans Computer Configuration',
        'La délégation ciblée sur l’OU via Delegate Control Wizard'
      ],
      answer: 3,
      refutations: {
        '0': 'Un Universal Group sert aux droits inter-domaines en forêt multi-domaines, non à déléguer une OU (p. 9–10).',
        '1': 'Roaming Profile fait suivre le profil utilisateur sur plusieurs postes, sans lien avec l’administration d’OU (p. 17).',
        '2': 'Un script de démarrage s’exécute sur le PC, il ne délègue pas la gestion AD d’une OU (p. 15–16).'
      },
      exp: 'Le § 15 (p. 18) présente la délégation sur une OU via « Delegate Control Wizard » (NON VÉRIFIÉ) pour éviter d’être administrateur du domaine.',
      notions: ['concept.ou-delegation']
    },
    {
      id: 'ws3-c2-q6',
      stem: 'Vous appliquez le modèle AGDLP (p. 8, 11) pour donner l’accès Modify au dossier \\Serveur\\Compta dans un domaine unique. Quelle chaîne suit exactement la recommandation Microsoft ?',
      opts: [
        'Placer DL avant GG : Pierre → DL_Access_Dossier_Compta → GG_Compta → Modify',
        'Chaîne AGDLP : Pierre → GG_Compta → DL_Access_Dossier_Compta → Modify',
        'Passer par un UG et un groupe de distribution : Pierre → UG_Compta → Modify',
        'Donner le droit direct : Pierre → Modify sur le dossier sans groupe'
      ],
      answer: 1,
      refutations: {
        '0': 'Mettre le DL dans le GG inverse l’ordre AGDLP (Accounts → Global → Domain Local → Permissions, p. 11).',
        '2': 'Un Universal Group est inutile en domaine unique et un groupe de distribution ne gère jamais les permissions (p. 9–10).',
        '3': 'Donner un droit direct à un utilisateur viole la règle d’or RBAC de la page 4.'
      },
      exp: 'L’exemple exact de la page 11 montre : 1. Pierre → GG_Compta · 2. GG_Compta → DL_Access_Dossier_Compta · 3. DL_Access_Dossier_Compta → Modify.',
      notions: ['concept.groupes-agdlp']
    },
    {
      id: 'ws3-c2-q7',
      stem: 'Dans une entreprise composée d’une forêt à trois domaines distincts, quel rôle joue le groupe universel (UG) dans AGUDLP et quelle limite le support signale-t-il en page 10 ?',
      opts: [
        'Droits inter-domaines via Global Catalog, mais forte réplication en forêt',
        'Remplacement complet de Kerberos même sur un domaine unique isolé',
        'Gestion de la messagerie Exchange sans aucune réplication Active Directory',
        'Déploiement limité aux postes clients fonctionnant en mode Server Core'
      ],
      answer: 0,
      refutations: {
        '1': 'Les groupes universels sont disponibles uniquement en mode forêt multi-domaines et ne remplacent pas Kerberos (p. 9–10).',
        '2': 'La messagerie Exchange correspond aux groupes de distribution, pas aux groupes universels de sécurité (p. 10).',
        '3': 'Server Core est un mode d’installation de Windows Server (Module 1, p. 10), sans lien avec les Universal Groups.'
      },
      exp: 'Le § 7.1.3 (p. 10) explique que les UG sont répliqués dans le Global Catalog pour les autorisations inter-domaines et avertit : « Ne pas abuser → forte réplication dans la forêt ».',
      notions: ['concept.groupes-agdlp']
    },
    {
      id: 'ws3-c2-q8',
      stem: 'Lors de la mise en place d’un partage réseau sécurisé, un collaborateur hésite entre créer un groupe de sécurité ou un groupe de distribution (p. 10). Que devez-vous choisir ?',
      opts: [
        'Utiliser un groupe de distribution, actif aussi sur les GPO',
        'Choisir indifféremment l’un ou l’autre pour les droits NTFS',
        'Créer un groupe de sécurité, utilisé 99 % du temps pour les droits',
        'Ranger les permissions directement dans le conteneur Built-in'
      ],
      answer: 2,
      refutations: {
        '0': 'Les groupes de distribution ne servent qu’à la messagerie (Microsoft Exchange) et jamais aux droits ou GPO (p. 10).',
        '1': 'Seuls les Security Groups permettent d’accorder des droits NTFS, partage, imprimantes ou GPO (p. 10).',
        '3': 'Built-in est un conteneur par défaut qu’il ne faut pas toucher (p. 6), pas un type de groupe dédié aux partages.'
      },
      exp: 'Le § 7.2 (p. 10) oppose Security Groups (droits NTFS, partage, imprimantes, GPO — « 99 % du temps ») et Distribution Groups (Exchange uniquement).',
      notions: ['concept.groupes-agdlp']
    },
    {
      id: 'ws3-c2-q9',
      stem: 'Un dossier partagé accorde « Modify » sur le partage réseau et « Read » en permissions NTFS locales. Quel droit effectif obtient un utilisateur passant par le réseau (p. 14) ?',
      opts: [
        'Modify, car le partage réseau supplante toujours les droits NTFS',
        'Read : la permission effective est la plus restrictive',
        'Full Control, car les droits de partage et NTFS s’additionnent',
        'Aucun accès, car Modify et Read sont incompatibles en héritage'
      ],
      answer: 1,
      refutations: {
        '0': 'Le partage ne supplante jamais un droit NTFS plus strict : les deux se combinent en prenant le plus restrictif (p. 14).',
        '2': 'Les permissions de partage et NTFS ne s’additionnent pas vers le plus large mais retiennent la limite la plus basse (p. 14).',
        '3': 'L’accès reste possible en lecture (Read), car c’est l’intersection la plus restrictive qui s’applique (p. 14).'
      },
      exp: 'La règle fondamentale du § 10 (p. 14) stipule : « Permission effective = la plus restrictive des deux ».',
      notions: ['concept.acl-ntfs-partage']
    },
    {
      id: 'ws3-c2-q10',
      stem: 'Deux GPO non verrouillées entrent en conflit sur un paramètre : l’une est liée au Domaine et l’autre à l’OU où se trouve le compte. Laquelle l’emporte d’après le § 5.2 (p. 7) ?',
      opts: [
        'L’échelon Site prévaut, car il s’applique après toutes les OU',
        'Prioritaire hiérarchiquement, la stratégie du Domaine gagne toujours',
        'En local, la stratégie du poste bloque les GPO du domaine',
        'Appliquée en dernier dans L-S-D-O, la GPO de l’OU l’emporte'
      ],
      answer: 3,
      refutations: {
        '0': 'Dans L-S-D-O (Local–Site–Domain–OU), Site passe en deuxième position avant Domaine et OU (p. 7).',
        '1': 'Le Domaine passe en troisième position ; sans exception (No Override / Enforced), la dernière appliquée (OU) gagne (p. 7, 15).',
        '2': 'La stratégie Locale passe en tout premier lieu et se fait écraser par Site, Domaine puis OU (p. 7).'
      },
      exp: 'L’ordre L-S-D-O (Local → Site → Domaine → OU, p. 7) fait de l’OU le dernier maillon : « La dernière GPO appliquée gagne en cas de conflit ».',
      notions: ['concept.gpo-lsdou']
    },
    {
      id: 'ws3-c2-q11',
      stem: 'Dans GPMC (p. 14–16, NON VÉRIFIÉE), vous voulez bloquer les ports USB uniquement sur les postes portables équipés de Windows 10. Quelle configuration et quel filtrage combinez-vous ?',
      opts: [
        'Computer Configuration + WMI (Windows 10, portable)',
        'User Configuration avec un script .VBS sans aucun filtrage',
        'Attribute Editor avec un groupe de distribution Exchange',
        'DACL NTFS avec un héritage bloqué sur le dossier Documents'
      ],
      answer: 0,
      refutations: {
        '1': 'La désactivation USB relève des Paramètres ordinateur (Computer Configuration), et le ciblage OS/matériel exige WMI (p. 14–16).',
        '2': 'Attribute Editor gère les attributs d’objet AD et un groupe de distribution ne filtre aucune GPO (p. 10, 12).',
        '3': 'DACL NTFS gère les droits sur fichiers, pas le blocage des ports USB ni le modèle matériel (p. 8, 13–14).'
      },
      exp: 'Le § 11.1 (p. 14) classe la désactivation USB en Computer Configuration et le § 11.2 (p. 15–16) cite justement OS = Windows 10 et ordinateur portable en filtrage WMI.',
      notions: ['concept.gpo-lsdou']
    },
    {
      id: 'ws3-c2-q12',
      stem: 'Pourquoi déploie-t-on la « Folder Redirection » en complément du « Roaming Profile », et où audite-t-on ensuite les créations ou suppressions de comptes AD (p. 17–18) ?',
      opts: [
        'Stocker en local sans sauvegarde, puis auditer dans Attribute Editor',
        'Remplacer GPMC par ADUC, puis auditer dans Delegate Control Wizard',
        'Centraliser Documents/Bureau et auditer dans Event Viewer Security Log',
        'Supprimer Kerberos sur le domaine, puis auditer dans DNS Server'
      ],
      answer: 2,
      refutations: {
        '0': 'Folder Redirection centralise au contraire sur un serveur compatible avec les sauvegardes ; l’audit est dans Security Log (p. 17–18).',
        '1': 'GPMC gère les GPO et Delegate Control Wizard délègue une OU ; aucun ne stocke les journaux d’audit AD (p. 14, 18).',
        '3': 'Folder Redirection ne supprime pas Kerberos et DNS Server journalise le DNS, pas l’audit des comptes (p. 17–18).'
      },
      exp: 'Le § 13 (p. 17) montre que Folder Redirection centralise Documents/Bureau/Images/AppData et réduit la taille du profil roaming ; le § 14 (p. 18) indique <code>Event Viewer → Security Log</code> (NON VÉRIFIÉ).',
      notions: ['concept.environnements-audit-ad']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez le modèle AD DS, la règle d’or RBAC, les règles sur les OU et Delegate Control Wizard (p. 3–6, 18), puis refaites e4 et e5.' },
    { cls: 'mid', text: '50–69 % — Revoyez la différence entre GG, DL et UG, les chaînes AGDLP / AGUDLP et le cumul Partage + NTFS (p. 8–14).' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez l’ordre L-S-D-O des GPO, le filtrage WMI/sécurité, les scripts logon, Folder Redirection et l’audit Security Log (p. 14–18).' },
    { cls: 'top', text: '≥ 95 % — Maîtrise acquise — passez au chapitre 3 « Virtualisation avec Hyper-V ».' }
  ],

  flashcards: [
    { q: 'Quels sont les 4 objets AD principaux et la règle d’or RBAC sur les permissions (Module 2, p. 3–4) ?', a: 'User, Group, Computer, OU. Règle RBAC : ne jamais donner de permissions directement à un utilisateur, toujours utiliser des groupes.' },
    { q: 'Quelles sont les 3 règles importantes sur les Unités Organisationnelles (p. 6) ?', a: '1. Ne pas toucher à Built-in et Users · 2. Ne pas créer d’OU pour les groupes (dossier logique) · 3. Noms clairs, courts et normalisés.' },
    { q: 'Que signifient AGDLP et AGUDLP et quand passe-t-on au U (p. 8–12) ?', a: 'AGDLP (domaine simple) : Accounts → Global Groups → Domain Local Groups → Permissions. AGUDLP (forêt multi-domaines) ajoute Universal Groups (Global Catalog) entre G et DL.' },
    { q: 'Distinguez Security Group et Distribution Group (p. 10).', a: 'Security Group accorde des droits (NTFS, partage, imprimantes, GPO ; 99 % du temps). Distribution Group sert uniquement à la messagerie Exchange.' },
    { q: 'Distinguez DACL et SACL, et donnez la règle du cumul Partage + NTFS (p. 8, 14).', a: 'DACL = permissions ; SACL = audit. En réseau, la permission effective est toujours la plus restrictive entre Partage et NTFS.' },
    { q: 'Quel est l’ordre d’application des GPO et ses 3 exceptions (p. 7, 15) ?', a: 'Ordre L-S-D-O (Local → Site → Domaine → OU) ; la dernière gagne sauf No Override, Block Inheritance, Enforced. Filtrage : sécurité ou WMI.' },
    { q: 'Quelles extensions pour les Logon Scripts et quels dossiers redirige Folder Redirection (p. 16–17) ?', a: 'Logon Scripts : .BAT, .CMD, .VBS, PowerShell (.ps1). Folder Redirection : Documents, Bureau, Images, AppData vers un serveur centralisé.' },
    { q: 'Quel outil délègue une OU et quel journal trace l’audit AD (p. 18) ?', a: 'Délégation : Delegate Control Wizard. Audit AD : Event Viewer → Security Log (création/suppression, groupes, connexions, accès sensibles). (NON VÉRIFIÉ)' }
  ],

  exercises: exercises.map((e) => Object.assign({ title: e.title, takeaway: e.takeaway }, e.contract))
};

module.exports = chapter;
