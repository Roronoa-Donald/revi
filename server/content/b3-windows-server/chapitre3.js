'use strict';

/**
 * Chapitre 3 de « Windows Server B3 » au gabarit V2.
 * Source unique : Support de cours Module 3.pdf (AGOUTOCO-POKO Caleb Benaja, L3-IT, 2025/2026), p. 1 à 15.
 * Toute commande PowerShell/Systeminfo ou manipulation Hyper-V Manager citée est NON VÉRIFIÉE sur machine Windows réelle.
 */

const exercises = require('./chapitre3-exercices');

const chapter = {
  template: 2,
  n: 3,
  title: 'Virtualisation avec Hyper-V',
  short: 'Virtualisation Hyper-V',
  toc: 'Types et avantages de la virtualisation (p. 3–4), prérequis matériel/BIOS et installation d’Hyper-V via Server Manager et PowerShell (p. 4–6, 11–12), commutateurs virtuels et chemins par défaut (p. 6–7, 13), création de VM Gen 1/Gen 2, disques VHDX et Dynamic Memory (p. 7–8, 13–14), checkpoints, export/import, migrations et sauvegarde à chaud (p. 9–10, 14–15).',
  time: '≈ 2 h 30 de travail',
  free: false,
  lockLabel: 'Réservé B3 et plus',

  before: {
    why:
      '<p><strong>Situation.</strong> Plutôt que d’acheter un serveur physique distinct pour chaque rôle (contrôleur de domaine, serveur web, machine de test), ' +
      'l’entreprise consolide plusieurs systèmes d’exploitation isolés sur un même hôte grâce à la virtualisation. ' +
      'Sous Windows Server, cette brique repose sur <strong>Hyper-V</strong>. Ce chapitre suit intégralement le <em>Support de cours Module 3.pdf</em> (p. 1–15).</p>' +
      '<p><strong>Note de vérification.</strong> Aucun hôte Hyper-V ni serveur Windows réel n’étant disponible ici, ' +
      '<strong>toute commande (<code>Systeminfo</code>, <code>Install-WindowsFeature</code>) et procédure GUI (Server Manager, Hyper-V Manager, <code>Import Virtual Machine → Register</code>, Windows Server Backup) est NON VÉRIFIÉE en exécution réelle</strong>.</p>',
    prereqs: [
      { ref: 'Ch.1 §6–7 (bloc 4)', notion: 'concept.editions-licences-install', text: 'Éditions Standard (2 VM Hyper-V), Datacenter (virtualisation illimitée) et mode Server Core (Module 1, p. 9–10).' },
      { ref: 'Ch.1 §8 (bloc 5)', notion: 'concept.roles-fonctionnalites-securite', text: 'Rôles Server Manager et cmdlet <code>Install-WindowsFeature</code> (Module 1, p. 11 — NON VÉRIFIÉE).' },
      { ref: 'Ch.2 §1, §3 (bloc 1)', notion: 'concept.identites-adds-objets', text: 'Domaines et contrôleurs de domaine Active Directory Domain Services (ADDS, Module 2, p. 3, 5).' }
    ]
  },

  objectives: [
    { text: '<strong>distinguer</strong> les trois types de virtualisation (serveurs, stockage, réseau) et vérifier les prérequis matériel/BIOS et l’installation d’Hyper-V (p. 3–6, 11–12) ;', covers: ['q1', 'q2', 'q3', 'ws3-c3-e4', 'ws3-c3-e7'] },
    { text: '<strong>choisir</strong> le commutateur virtuel adapté (External, Internal, Private) et localiser les chemins par défaut Hyper-V (p. 6–7, 13) ;', covers: ['q4', 'q5', 'ws3-c3-e5'] },
    { text: '<strong>configurer</strong> une VM (Gen 1 vs Gen 2, disques Fixed / Dynamically expanding / Differencing, Dynamic Memory, p. 7–8, 13–14) ;', covers: ['q6', 'q7', 'q8', 'ws3-c3-e6', 'ws3-c3-e7'] },
    { text: '<strong>planifier</strong> checkpoints, export/import (Register), migrations (Live, Storage, Shared Nothing) et sauvegarde à chaud Windows Server Backup (p. 9–10, 14–15).', covers: ['q9', 'q10', 'q11', 'q12', 'ws3-c3-e8', 'ws3-c3-e9'] }
  ],

  blocks: [
    {
      title: 'Virtualisation, prérequis matériels/BIOS et installation d’Hyper-V (p. 3–6, 11–12)',
      notions: ['concept.virtualisation-types', 'concept.hyperv-prerequis-install'],
      explanation:
        '<p><strong>Définition, trois types et avantages (p. 3–4).</strong> La <strong>virtualisation</strong> exécute plusieurs systèmes d’exploitation (VM — machines virtuelles) sur une seule machine physique grâce à un <strong>hyperviseur</strong> qui isole les environnements, partage RAM/CPU/stockage/réseau et optimise les coûts. ' +
        'Le support recense trois types : (1) <strong>virtualisation de serveurs</strong> (<em>Hyper-V</em>, <em>VMware ESXi</em>, <em>VirtualBox</em>…), (2) <strong>virtualisation du stockage</strong> (<em>SAN</em>, <em>NAS</em>, <em>Storage Spaces</em>, <em>iSCSI</em>) et (3) <strong>virtualisation réseau</strong> (switch virtuel, VLAN, NVGRE, SDN). ' +
        'Ses sept avantages sont : réduction des coûts matériels, isolation entre VM, rapidité de déploiement, sauvegarde/restauration simples, haute disponibilité (<em>failover</em>), test/formation sans risques et optimisation énergétique.</p>' +
        '<p><strong>Hyper-V et prérequis (p. 4–5, 11–12).</strong> <strong>Hyper-V</strong> est un <strong>hyperviseur de type 1</strong> intégré à Windows Server (2012, 2016, 2019, 2022) et à Windows 10/11 Pro. ' +
        'Il exige côté matériel un processeur compatible <strong>Intel VT-x</strong> ou <strong>AMD-V</strong>, le support <strong>SLAT</strong> (<em>Second Level Address Translation</em>), <strong>4 Go de RAM minimum</strong> (le TP requiert 8 Go sur l’hôte et 40 Go libres) et de l’espace disque, et côté BIOS/UEFI l’activation de <em>Intel VT-x / AMD-V</em>, <em>Virtualization</em>, <em>Hardware-assisted virtualization</em> et <strong>DEP</strong> (<em>Data Execution Prevention</em>). ' +
        'Le contrôle rapide en TP passe par <code>Systeminfo</code> (<em>NON VÉRIFIÉE</em>) pour vérifier <code>Virtualization Enabled in Firmware</code> et <code>Hyper-V Requirements: Yes</code>.</p>' +
        '<p><strong>Installation via Server Manager ou PowerShell (p. 5–6 — NON VÉRIFIÉ).</strong> Dans <em>Server Manager</em> : (1) ouvrir Server Manager → (2) <em>Manage → Add Roles and Features</em> → (3) <em>Role-based or feature-based</em> → (4) cocher <em>Hyper-V</em> → (5) ajouter <em>Hyper-V management tools</em> et <em>Hyper-V platform</em> → (6) choisir les cartes réseau des switchs virtuels → (7) terminer et redémarrer. ' +
        'En PowerShell (méthode rapide) : <code>Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart</code>.</p>',
      analogy:
        'un immeuble de bureaux modulaire : au lieu de construire un bâtiment indépendant pour chaque équipe (un serveur physique par rôle), un terrain unique (l’hôte physique avec VT-x/SLAT) porte plusieurs bureaux cloisonnés (les VM) gérés par un syndic technique (l’hyperviseur de type 1) qui répartit électricité, espace et accès réseau.',
      worked: {
        title: 'classer un projet de virtualisation puis installer Hyper-V sur un serveur neuf',
        steps: [
          { label: 'Classer les briques par type de virtualisation', before: 'Le projet regroupe machines virtuelles Hyper-V, stockage SAN/iSCSI et VLAN réseau.', after: 'Serveurs (Hyper-V), stockage (SAN/iSCSI) et réseau (VLAN) d’après le § 1.2 (p. 3–4).' },
          { label: 'Contrôler le matériel et le microprogramme', before: 'Un hôte dispose d’un processeur récent mais l’installation refuse Hyper-V.', after: 'On vérifie le support matériel (VT-x/AMD-V, SLAT, RAM minimale), on active l’assistance matérielle à la virtualisation et la protection DEP dans le BIOS/UEFI, puis on lance la commande de vérification du microprogramme du TP (NON VÉRIFIÉE).' },
          { label: 'Installer via le gestionnaire de serveur ou PowerShell', before: 'L’assistant propose deux sous-ensembles et on dispose aussi d’un hôte sans interface graphique.', after: 'Gestionnaire de serveur (outils de gestion + plateforme Hyper-V + commutateurs + redémarrage) ou Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart (NON VÉRIFIÉE).' }
        ]
      },
      pitfall: {
        symptom: 'Oublier d’activer le DEP (Data Execution Prevention) ou la virtualisation dans le BIOS/UEFI avant de lancer l’ajout du rôle Hyper-V.',
        correction: 'Vérifiez d’abord <code>Systeminfo</code> (<em>Virtualization Enabled in Firmware</em> et <em>Hyper-V Requirements: Yes</em>, NON VÉRIFIÉ) et l’ensemble des prérequis matériel/BIOS listés aux pages 4–5.',
        source: 'Support de cours Module 3.pdf, p. 4–6, 11–12 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« Prérequis = VT-x/AMD-V + SLAT + DEP + 4 Go RAM · Install = tools + platform + reboot ou Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart (NON VÉRIFIÉE). »',
      practice: ['ws3-c3-e4']
    },
    {
      title: 'Commutateurs virtuels (External, Internal, Private) et chemins par défaut (p. 6–7, 13)',
      notions: ['concept.vswitch-chemins'],
      explanation:
        '<p><strong>Les trois types de commutateurs virtuels (Virtual Switch, p. 6).</strong></p>' +
        '<table><tr><th>Type de switch (p. 6)</th><th>Portée de communication</th><th>Usage typique</th></tr>' +
        '<tr><td><strong>External Switch</strong></td><td>Connecté à la carte réseau physique → accès Internet et LAN</td><td>Le plus utilisé (TP Ex. 3 : <code>vSwitch-LAN</code>)</td></tr>' +
        '<tr><td><strong>Internal Switch</strong></td><td>Communication entre VM et hôte (HOST) uniquement</td><td>Tests ou administration hôte ↔ VM sans sortie Internet</td></tr>' +
        '<tr><td><strong>Private Switch</strong></td><td>Communication uniquement entre les VM (isolée de l’hôte et du réseau physique)</td><td>Maquette fermée de plusieurs VM en vase clos</td></tr></table>' +
        '<p><strong>Chemins par défaut dans Hyper-V Manager (p. 7 — NON VÉRIFIÉ).</strong> Par défaut, Hyper-V stocke les fichiers de configuration des VM dans <code>C:\\ProgramData\\Microsoft\\Windows\\Hyper-V</code> et les disques virtuels VHDX dans <code>C:\\Users\\Public\\Documents\\Hyper-V</code>. ' +
        'En entreprise, ces emplacements sont souvent déplacés vers un disque <code>DATA (D:)</code> afin de ne pas saturer le volume système <code>C:</code>.</p>',
      analogy:
        'trois types de réseaux téléphoniques dans un hôtel : la ligne extérieure (<em>External</em>) appelle le monde entier via le standard, l’interphone interne (<em>Internal</em>) relie les chambres à la réception de l’hôte, et le talkie-walkie entre collègues (<em>Private</em>) ne relie que les chambres entre elles sans joindre la réception.',
      worked: {
        title: 'choisir les commutateurs et les dossiers d’un laboratoire de maquettes',
        steps: [
          { label: 'Isoler deux VM d’attaque/défense', before: 'Deux VM doivent s’échanger des paquets sans jamais toucher ni l’hôte physique ni le réseau d’entreprise.', after: 'Commutateur privé : communication uniquement entre VM.' },
          { label: 'Connecter la VM de mise à jour', before: 'Une VM doit télécharger ses paquets depuis Internet via la carte physique de l’hôte.', after: 'Commutateur externe : relié à la carte réseau physique.' },
          { label: 'Éviter de remplir C: avec les disques VHDX', before: 'Par défaut les VHDX et les configurations iraient sur le disque système C:.', after: 'En entreprise on déplace ces chemins par défaut vers un volume dédié aux données D: (console de gestion Hyper-V NON VÉRIFIÉE).' }
        ]
      },
      pitfall: {
        symptom: 'Confondre Internal Switch et Private Switch en pensant que le Private Switch permet encore à l’hôte physique de dialoguer avec les VM.',
        correction: 'Internal = VM ↔ HOST ; Private = uniquement VM ↔ VM (sans l’hôte ni le réseau physique). Seul External accède à la carte physique et à Internet (p. 6).',
        source: 'Support de cours Module 3.pdf, p. 6–7 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« External = réseau physique/Internet · Internal = VM + HOST · Private = VM entre elles seules. »',
      practice: ['ws3-c3-e5']
    },
    {
      title: 'Création de VM (Gen 1/Gen 2), disques VHD/VHDX et Dynamic Memory (p. 7–8, 13–14)',
      notions: ['concept.vm-disques-memoire'],
      explanation:
        '<p><strong>Création d’une VM en huit étapes dans Hyper-V Manager (p. 7–8 — NON VÉRIFIÉ).</strong> ' +
        '(1) <em>New → Virtual Machine</em> → (2) nom et emplacement → (3) génération : <strong>Gen 1</strong> (<em>BIOS</em>, pour anciens OS) ou <strong>Gen 2</strong> (<em>UEFI</em>, pour Windows 8+ / Server 2012+) → (4) mémoire RAM → (5) type de switch → (6) création du disque VHDX → (7) sélection de l’ISO (Windows Server ou Linux) → (8) lancement et installation classique.</p>' +
        '<p><strong>Trois types de disques virtuels VHD/VHDX (p. 8).</strong></p>' +
        '<table><tr><th>Type (p. 8)</th><th>Comportement exact</th></tr>' +
        '<tr><td><strong>Fixed</strong></td><td>Alloue tout l’espace dès la création (plus rapide).</td></tr>' +
        '<tr><td><strong>Dynamically expanding</strong></td><td>S’agrandit selon l’usage (économise l’espace disque).</td></tr>' +
        '<tr><td><strong>Differencing</strong></td><td>Disque lié à un parent (« snapshot modifié, parent + enfant »).</td></tr></table>' +
        '<p><strong>Gestion et RAM dynamique (p. 8).</strong> Les actions courantes sur une VM sont démarrer/arrêter, mettre en pause, prendre des checkpoints (snapshots), exporter/importer et ajuster CPU/RAM/réseau. ' +
        'La fonction <strong>Dynamic Memory</strong> permet à la VM d’augmenter ou de réduire sa RAM selon sa charge.</p>',
      analogy:
        'choisir l’emballage d’un colis : <em>Fixed</em> réserve immédiatement une grande caisse rigide (performance rapide dès le départ), <em>Dynamically expanding</em> utilise un sac extensible qui grandit au fil des objets ajoutés (économie de place), et <em>Differencing</em> pose un calque transparent sur un dessin parent intact.',
      worked: {
        title: 'paramétrer une VM serveur moderne et son stockage dans Hyper-V',
        steps: [
          { label: 'Choisir la génération', before: 'On déploie un système serveur moderne compatible UEFI.', after: 'Génération 2 (UEFI), réservée aux OS récents alors que la génération 1 (BIOS) vise les vieux systèmes (console de gestion Hyper-V NON VÉRIFIÉE).' },
          { label: 'Sélectionner le type de disque selon la priorité', before: 'On hésite entre vitesse maximale de production et économie d’espace sur un hôte de test.', after: 'Production rapide → disque de taille fixe (alloue tout dès la création) ; économie d’espace → disque à extension dynamique ; modèle parent + enfant → disque de différenciation.' },
          { label: 'Optimiser la mémoire de plusieurs VM', before: 'Les VM n’utilisent pas toute leur RAM en même temps.', after: 'Activer la mémoire dynamique pour adapter automatiquement la RAM à la charge.' }
        ]
      },
      pitfall: {
        symptom: 'Créer une VM Gen 2 pour démarrer un très vieux système ne gérant pas UEFI, ou croire qu’un disque Fixed économise l’espace disque à la création.',
        correction: 'Gen 1 = BIOS pour vieux OS, Gen 2 = UEFI pour Windows 8+ / Server 2012+ ; c’est <em>Dynamically expanding</em> qui économise l’espace alors que <em>Fixed</em> alloue tout dès la création pour être plus rapide (p. 7–8).',
        source: 'Support de cours Module 3.pdf, p. 7–8 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« Gen 1 = BIOS (vieux OS) · Gen 2 = UEFI · Disques : Fixed (tout/rapide), Dynamic (s’agrandit), Differencing (parent+enfant). »',
      practice: ['ws3-c3-e6', 'ws3-c3-e7']
    },
    {
      title: 'Checkpoints, export/import, migrations et sauvegarde à chaud (p. 9–10, 14–15)',
      notions: ['concept.checkpoints-migration-backup'],
      explanation:
        '<p><strong>Checkpoints (Snapshots) et Export/Import (p. 9, 14–15 — NON VÉRIFIÉ).</strong> Un <strong>Checkpoint</strong> capture l’état complet d’une VM (OS, RAM, disque, configuration) — très utile pour tester avant une mise à jour (TP Ex. 6 : <code>Checkpoint-Avant-MAJ</code> puis restauration si une application doit disparaître). ' +
        'L’<strong>exportation</strong> d’une VM produit un dossier contenant le <strong>VHDX</strong>, les <strong>fichiers de configuration</strong> et les <strong>snapshots</strong> ; en TP Ex. 7, la réimportation après suppression utilise <code>Import Virtual Machine → Register</code>.</p>' +
        '<p><strong>Migrations d’une VM (p. 9–10).</strong> La <strong>Live Migration</strong> déplace une VM en fonctionnement à trois conditions : ' +
        '(1) serveurs membres du même domaine, (2) Hyper-V configuré avec <strong>Failover Clustering</strong>, (3) <strong>stockage partagé</strong> (SAN / iSCSI / SMB). ' +
        'Trois variantes existent : <strong>Live Migration</strong> (VM allumée en fonctionnement), <strong>Storage Migration</strong> (déplace les disques) et <strong>Shared Nothing Migration</strong> (entre deux serveurs sans stockage partagé).</p>' +
        '<p><strong>Sauvegarde avec Windows Server Backup (p. 10 — NON VÉRIFIÉ).</strong> Hyper-V supporte la <strong>sauvegarde à chaud</strong> : ' +
        '(1) installer <em>Windows Server Backup</em> → (2) définir un plan (Volume, Dossier dédié Hyper-V, VHDX) → (3) programmer la tâche (par exemple tous les jours à 23h).</p>',
      analogy:
        'un chantier de rénovation : le <em>Checkpoint</em> est une photo exacte avant travaux permettant de revenir en arrière si un test échoue ; l’<em>Export</em> emballe plans (config), meubles (VHDX) et photos (snapshots) dans une caisse ; la <em>Live Migration</em> déménage l’équipe pendant qu’elle continue de travailler ; <em>Windows Server Backup</em> archive à chaud chaque soir.',
      worked: {
        title: 'choisir entre point de contrôle, exportation, type de migration et sauvegarde à chaud',
        steps: [
          { label: 'Avant d’installer un correctif risqué', before: 'On veut revenir en un clic à l’état OS + RAM + disque + config si le test échoue.', after: 'Créer un point de contrôle (instantané) avant l’installation (NON VÉRIFIÉ).' },
          { label: 'Déplacer une VM entre deux hôtes sans baie SAN/iSCSI/SMB', before: 'Deux serveurs ne disposent d’aucun stockage partagé.', after: 'Migration sans stockage partagé (la migration à chaud classique exige même domaine, basculement en cluster et stockage partagé).' },
          { label: 'Assurer la sauvegarde quotidienne planifiée', before: 'On veut sauvegarder les VM sans les arrêter chaque nuit.', after: 'Installer l’outil de sauvegarde intégré de Windows, cibler volume / dossier dédié / disques virtuels et planifier la tâche à chaud (NON VÉRIFIÉE).' }
        ]
      },
      pitfall: {
        symptom: 'Tenter une Live Migration classique en cluster sans stockage partagé ni appartenance au même domaine, ou oublier que l’export contient à la fois VHDX, configuration et snapshots.',
        correction: 'Sans stockage partagé, utilisez <em>Shared Nothing Migration</em> ; la Live Migration classique impose même domaine, Failover Clustering et stockage partagé (SAN/iSCSI/SMB, p. 9–10).',
        source: 'Support de cours Module 3.pdf, p. 9–10 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« Live Migration = même domaine + Failover Clustering + stockage partagé (SAN/iSCSI/SMB) · Sans stockage partagé = Shared Nothing Migration · Backup à chaud = Windows Server Backup. »',
      practice: ['ws3-c3-e8']
    }
  ],

  memo: {
    items: [
      { term: '3 types de virtualisation (p. 3–4)', line: 'Serveurs (Hyper-V, ESXi, VirtualBox) · Stockage (SAN, NAS, Storage Spaces, iSCSI) · Réseau (switch virtuel, VLAN, NVGRE, SDN).', example: 'Hyper-V = hyperviseur de type 1' },
      { term: 'Prérequis & Install Hyper-V (p. 4–6, 11–12)', line: 'Intel VT-x/AMD-V, SLAT, 4 Go RAM min, BIOS/UEFI (VT-x/AMD-V, Virtualization, DEP) ; Systeminfo ; Server Manager (tools + platform) ou Install-WindowsFeature.', example: 'Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart (NON VÉRIFIÉ)' },
      { term: 'Virtual Switch & Chemins (p. 6–7)', line: 'External (physique/Internet), Internal (VM ↔ HOST), Private (VM ↔ VM). Config : C:\\ProgramData\\Microsoft\\Windows\\Hyper-V ; VHDX : C:\\Users\\Public\\Documents\\Hyper-V.', example: 'Déplacés vers DATA (D:) en entreprise' },
      { term: 'VM & Disques VHD/VHDX (p. 7–8)', line: 'Gen 1 (BIOS, vieux OS) vs Gen 2 (UEFI, Win 8+/Server 2012+) · Fixed (tout alloué, rapide), Dynamically expanding (économe), Differencing (parent+enfant) · Dynamic Memory.', example: '8 étapes New → Virtual Machine' },
      { term: 'Checkpoints & Export/Import (p. 9, 14–15)', line: 'Checkpoint capture OS, RAM, Disque, Config · Export produit dossier (VHDX + config + snapshots) · Réimport TP : Register.', example: 'Test avant mise à jour' },
      { term: 'Migrations & Backup (p. 9–10)', line: 'Live Migration (même domaine + Failover Clustering + SAN/iSCSI/SMB), Storage Migration (disques), Shared Nothing (sans stockage partagé). Backup à chaud : Windows Server Backup.', example: 'Plan : Volume, dossier Hyper-V, VHDX, tâche 23h' }
    ],
    pitfalls: [
      'Private Switch isole totalement les VM : même l’hôte physique ne communique pas avec elles (contrairement à Internal Switch, p. 6).',
      'Live Migration classique échoue sans stockage partagé (SAN/iSCSI/SMB), Failover Clustering et même domaine ; sans stockage partagé, choisir Shared Nothing Migration (p. 9–10).',
      'Toute commande/procédure Hyper-V (Systeminfo, Install-WindowsFeature, Hyper-V Manager, Windows Server Backup) est NON VÉRIFIÉE sur hôte réel.'
    ]
  },

  questions: [
    {
      id: 'ws3-c3-q1',
      stem: 'Dans la classification du § 1.2 (p. 3–4), quels outils ou protocoles relèvent de la virtualisation du stockage plutôt que de la virtualisation de serveurs ou réseau ?',
      opts: [
        'Hyper-V, VMware ESXi et VirtualBox sur un hôte physique',
        'SAN, NAS, Storage Spaces et iSCSI pour le stockage',
        'Switch virtuel, VLAN, NVGRE et SDN côté réseau',
        'Checkpoint-Avant-MAJ et Export vers D:\\ExportVM'
      ],
      answer: 1,
      refutations: {
        '0': 'Hyper-V, VMware ESXi et VirtualBox illustrent la virtualisation de serveurs (p. 3).',
        '2': 'Switch virtuel, VLAN, NVGRE et SDN correspondent à la virtualisation réseau (p. 4).',
        '3': 'Checkpoints et export sont des opérations d’exploitation sur une VM, pas un type de virtualisation du stockage (p. 9, 14).'
      },
      exp: 'Le § 1.2.2 (p. 3) cite textuellement « SAN, NAS, Storage Spaces, iSCSI » pour la virtualisation du stockage.',
      notions: ['concept.virtualisation-types']
    },
    {
      id: 'ws3-c3-q2',
      stem: 'Avant de déployer Hyper-V sur Windows Server, quelles options BIOS/UEFI faut-il activer en plus du processeur VT-x / AMD-V et du support SLAT (p. 4–5) ?',
      opts: [
        'Dynamic Memory et Storage Migration sur le volume système',
        'Private Switch et l’emplacement C:\\Users\\Public\\Documents',
        'Uniquement le démarrage BIOS hérité de Génération 1',
        'Virtualization, Hardware-assisted virtualization et DEP'
      ],
      answer: 3,
      refutations: {
        '0': 'Dynamic Memory et Storage Migration sont des fonctions Hyper-V post-installation, non des réglages BIOS/UEFI (p. 8, 10).',
        '1': 'Les switchs et chemins se règlent dans Hyper-V Manager après installation du rôle (p. 6–7).',
        '2': 'Gen 1 / Gen 2 concerne la création d’une VM dans Hyper-V, pas le BIOS/UEFI requis sur l’hôte (p. 5, 7).'
      },
      exp: 'La section 2.1 (p. 5) liste pour BIOS/UEFI : Intel VT-x / AMD-V, Virtualization, Hardware-assisted virtualization et Data Execution Prevention (DEP).',
      notions: ['concept.hyperv-prerequis-install']
    },
    {
      id: 'ws3-c3-q3',
      stem: 'En TP (p. 11–12), vous vérifiez les prérequis Hyper-V par ligne de commande avant d’installer le rôle via PowerShell. Quelles sorties et cmdlet indique le support (NON VÉRIFIÉ) ?',
      opts: [
        'Systeminfo + Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart',
        'ipconfig /all suivi de New-ADUser -Name Hyper-V -IncludeManagementTools -Restart',
        'sfc /scannow suivi de Add-ADGroupMember -Name Hyper-V -IncludeManagementTools',
        'tasklist suivi de chkdsk -Name Hyper-V -IncludeManagementTools -Restart'
      ],
      answer: 0,
      refutations: {
        '1': 'ipconfig /all et New-ADUser relèvent du réseau et d’Active Directory, non d’Hyper-V (Module 1 p. 8).',
        '2': 'sfc /scannow et Add-ADGroupMember ne vérifient ni n’installent Hyper-V (Module 1 p. 8).',
        '3': 'tasklist et chkdsk sont des commandes de diagnostic processus/disque, sans rapport avec l’ajout du rôle Hyper-V (Module 1 p. 8).'
      },
      exp: 'Le § 2.3 (p. 6) donne <code>Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart</code> et l’exercice 1 du TP (p. 11–12) vérifie <code>Systeminfo</code> (<code>Virtualization Enabled in Firmware</code>, <code>Hyper-V Requirements: Yes</code>) — NON VÉRIFIÉ.',
      notions: ['concept.hyperv-prerequis-install']
    },
    {
      id: 'ws3-c3-q4',
      stem: 'Vous créez deux VM de test qui doivent communiquer uniquement avec le serveur hôte physique mais rester isolées du réseau physique de l’entreprise. Quel switch virtuel configurez-vous (p. 6) ?',
      opts: [
        'External Switch relié à la carte réseau physique de l’hôte',
        'Private Switch limité aux échanges entre les deux VM seules',
        'Internal Switch, limité aux échanges entre VM et HOST',
        'vSwitch-LAN connecté au réseau physique avec accès Internet'
      ],
      answer: 2,
      refutations: {
        '0': 'External Switch connecte les VM au réseau physique et permet l’accès à Internet (p. 6).',
        '1': 'Private Switch autorise la communication entre VM uniquement, en excluant le serveur hôte (p. 6).',
        '3': 'vSwitch-LAN dans le TP Ex. 3 est justement un External Switch donnant accès à Internet (p. 13).'
      },
      exp: 'Le § 3.1 (p. 6) définit l’Internal Switch pour la communication entre VM et HOST uniquement.',
      notions: ['concept.vswitch-chemins']
    },
    {
      id: 'ws3-c3-q5',
      stem: 'Pourquoi déplace-t-on souvent les emplacements par défaut de Hyper-V Manager (NON VÉRIFIÉ) vers un disque DATA (D:) en entreprise (p. 7) ?',
      opts: [
        'Éviter de saturer C: (ProgramData et Public\\Documents)',
        'Hyper-V refuse de créer un disque VHDX sur une partition contenant Windows',
        'Convertir automatiquement les disques Fixed en Differencing lors d’un export',
        'Seuls les contrôleurs de domaine écrivent dans C:\\ProgramData\\Microsoft\\Windows\\Hyper-V'
      ],
      answer: 0,
      refutations: {
        '1': 'Hyper-V utilise justement C:\\ProgramData\\Microsoft\\Windows\\Hyper-V et C:\\Users\\Public\\Documents\\Hyper-V par défaut (p. 7).',
        '2': 'Déplacer le chemin de stockage vers D: ne change pas le format Fixed en Differencing (p. 7–8).',
        '3': 'Le chemin C:\\ProgramData\\Microsoft\\Windows\\Hyper-V est le répertoire par défaut d’Hyper-V, sans lien avec les DC (p. 7).'
      },
      exp: 'Le § 3.2 (p. 7) indique les chemins par défaut sur C: et précise qu’ils sont souvent déplacés vers DATA (D:) en entreprise.',
      notions: ['concept.vswitch-chemins']
    },
    {
      id: 'ws3-c3-q6',
      stem: 'Vous devez installer un ancien système d’exploitation incompatible UEFI dans une VM, sur un disque virtuel qui alloue toute sa taille dès le départ pour être plus rapide. Quel choix faites-vous (p. 7–8) ?',
      opts: [
        'Une VM Gen 2 (UEFI) avec disque Dynamically expanding',
        'Pour vieux OS : Gen 1 (BIOS) et disque Differencing',
        'Avec Gen 2 (UEFI) et disque Fixed préalloué',
        'En Gen 1 (BIOS) avec disque Fixed préalloué'
      ],
      answer: 3,
      refutations: {
        '0': 'Gen 2 utilise UEFI (pour Windows 8+ / Server 2012+) et Dynamically expanding privilégie l’économie d’espace, pas l’allocation immédiate (p. 7–8).',
        '1': 'Differencing sert à un snapshot modifié parent + enfant, non à une allocation complète pour performance (p. 8).',
        '2': 'Un vieux système d’exploitation incompatible UEFI requiert la Génération 1 (BIOS), pas la Génération 2 (p. 7).'
      },
      exp: 'Les § 4.1 et 4.2 (p. 7–8) associent Gen 1 (BIOS) aux anciens OS et le type Fixed à une allocation totale dès la création (« plus rapide »).',
      notions: ['concept.vm-disques-memoire']
    },
    {
      id: 'ws3-c3-q7',
      stem: 'À quoi sert précisément un disque virtuel VHD/VHDX de type « Differencing » selon le tableau de la page 8 ?',
      opts: [
        'Ajuster la mémoire RAM de la VM selon la charge observée',
        'Disque enfant lié à un parent (snapshot modifié)',
        'Allouer immédiatement toute la capacité pour accélérer les accès',
        'Partager la carte réseau physique entre plusieurs hôtes en cluster'
      ],
      answer: 1,
      refutations: {
        '0': 'L’ajustement de mémoire selon la charge est assuré par Dynamic Memory, pas par un type de disque (p. 8).',
        '2': 'Allouer tout l’espace dès la création pour plus de rapidité décrit le type Fixed (p. 8).',
        '3': 'Le partage réseau relève des commutateurs virtuels et de la virtualisation réseau (p. 4, 6).'
      },
      exp: 'Le tableau du § 4.2 (p. 8) définit textuellement <code>Differencing</code> comme « Snapshot modifié, parent + enfant ».',
      notions: ['concept.vm-disques-memoire']
    },
    {
      id: 'ws3-c3-q8',
      stem: 'Lors de l’exercice 4 du TP (p. 13–14), la VM « VM-ServerLAB » reçoit 4096 Mo avec « mémoire dynamique activée ». Quel est l’effet de la RAM dynamique (Dynamic Memory, p. 8) ?',
      opts: [
        'Figée à 4096 Mo, la RAM ne varie jamais selon la charge',
        'Déplacés automatiquement, les VHDX passent vers D:\\ExportVM',
        'Selon sa charge, la VM augmente ou réduit sa mémoire RAM',
        'Basculée sans stockage partagé, la VM change de serveur'
      ],
      answer: 2,
      refutations: {
        '0': 'Une RAM figée correspond à la mémoire statique ; Dynamic Memory fait justement varier l’allocation (p. 8).',
        '1': 'D:\\ExportVM est le chemin d’export manuel utilisé dans l’exercice 7 du TP (p. 14).',
        '3': 'Le déplacement d’une VM entre hôtes sans stockage partagé est la Shared Nothing Migration (p. 10).'
      },
      exp: 'Le § 4.3 (p. 8) indique : « RAM dynamique (Dynamic Memory) — La VM peut augmenter ou réduire sa RAM selon charge ».',
      notions: ['concept.vm-disques-memoire']
    },
    {
      id: 'ws3-c3-q9',
      stem: 'Avant de déployer une mise à jour risquée en laboratoire (TP Ex. 6, p. 14), vous créez un Checkpoint. Quels éléments d’une VM un Checkpoint capture-t-il d’après le § 5.1 (p. 9) ?',
      opts: [
        'Seul le fichier VHDX sur disque sans la mémoire RAM',
        'Les réglages BIOS/UEFI de la machine physique hôte',
        'Exclusivement les journaux Security Log d’Active Directory',
        'L’état complet de la VM : OS, RAM, disque, configuration'
      ],
      answer: 3,
      refutations: {
        '0': 'Le support page 9 coche explicitement OS, RAM, Disque et Configuration pour le Checkpoint.',
        '1': 'Un Checkpoint capture l’état de la VM, pas la configuration BIOS/UEFI de l’hôte physique (p. 9).',
        '2': 'Security Log relève de l’audit AD dans Event Viewer (Module 2, p. 18), non d’un Checkpoint Hyper-V.'
      },
      exp: 'Le § 5.1 (p. 9) énonce : « Checkpoints (Snapshots) — Permettent de capturer l’état complet d’une VM : OS, RAM, Disque, Configuration ».',
      notions: ['concept.checkpoints-migration-backup']
    },
    {
      id: 'ws3-c3-q10',
      stem: 'Vous souhaitez déplacer une VM allumée d’un serveur Hyper-V vers un second serveur du même domaine, mais sans aucun stockage partagé (ni SAN, ni iSCSI, ni SMB). Quelle migration utilisez-vous (p. 9–10) ?',
      opts: [
        'Storage Migration, qui déplace les disques sur le même hôte',
        'Shared Nothing Migration, entre serveurs sans stockage partagé',
        'Live Migration classique avec Failover Clustering sans domaine',
        'Export dans ProgramData suivi d’un redémarrage en Server Core'
      ],
      answer: 1,
      refutations: {
        '0': 'Storage Migration déplace les disques virtuels, alors que la migration sans stockage partagé entre deux serveurs est nommée Shared Nothing Migration (p. 10).',
        '2': 'La Live Migration classique exige à la fois même domaine, Failover Clustering et stockage partagé SAN/iSCSI/SMB (p. 9–10).',
        '3': 'Server Core est un mode d’installation serveur (Module 1, p. 10) sans rapport avec la migration à chaud.'
      },
      exp: 'Le § 5.3 (p. 10) définit <code>Shared Nothing Migration</code> comme une migration « Entre deux serveurs sans stockage partagé ».',
      notions: ['concept.checkpoints-migration-backup']
    },
    {
      id: 'ws3-c3-q11',
      stem: 'Dans l’exercice 7 du TP (p. 14–15), après avoir exporté une VM dans D:\\ExportVM puis supprimé la VM d’Hyper-V, que contient le dossier exporté et comment la réimporter (NON VÉRIFIÉ) ?',
      opts: [
        'Uniquement l’ISO d’installation, puis réimport via Systeminfo',
        'Seulement les logs DNS, puis réimport via services.msc',
        'VHDX, configuration et snapshots ; réimport via Register',
        'La mémoire RAM seule, puis réimport via Windows Server Backup'
      ],
      answer: 2,
      refutations: {
        '0': 'L’export ne contient pas l’ISO seul et Systeminfo sert à vérifier les prérequis Hyper-V (p. 9, 11–12).',
        '1': 'Les logs DNS ne sont pas exportés avec une VM et services.msc gère les services Windows (Module 1, p. 7).',
        '3': 'Windows Server Backup sert à la sauvegarde à chaud planifiée ; la réimportation en TP Ex. 7 passe par <code>Import Virtual Machine → Register</code> (p. 10, 15).'
      },
      exp: 'Le § 5.2 (p. 9) liste VHDX, fichiers de configuration et snapshots pour l’export, et le TP Ex. 7 (p. 15) indique <code>Import Virtual Machine → Register</code> (NON VÉRIFIÉ).',
      notions: ['concept.checkpoints-migration-backup']
    },
    {
      id: 'ws3-c3-q12',
      stem: 'Comment mettre en place une sauvegarde quotidienne automatique de vos VM Hyper-V sans les éteindre d’après le § 5.4 (p. 10, NON VÉRIFIÉ) ?',
      opts: [
        'Windows Server Backup : installer, plan, tâche 23h',
        'Couper tous les Private Switch à 23h puis copier manuellement C:\\ProgramData',
        'Désactiver Dynamic Memory puis convertir chaque VM de Gen 2 vers Gen 1',
        'Supprimer la VM dans Hyper-V Manager puis exécuter Add-ADGroupMember à 23h'
      ],
      answer: 0,
      refutations: {
        '1': 'La sauvegarde à chaud passe par Windows Server Backup et non par une coupure des switchs ni une copie brute (p. 10).',
        '2': 'On ne convertit pas une VM Gen 2 en Gen 1 et Dynamic Memory n’a aucun lien avec la sauvegarde (p. 7–8, 10).',
        '3': 'Supprimer une VM ne la sauvegarde pas et Add-ADGroupMember gère les groupes AD (Module 1, p. 8).'
      },
      exp: 'Le § 5.4 (p. 10, NON VÉRIFIÉ) précise qu’Hyper-V supporte la sauvegarde à chaud via Windows Server Backup : installation, plan (Volume / Dossier dédié Hyper-V / VHDX) et tâche programmée (ex. 23h).',
      notions: ['concept.checkpoints-migration-backup']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez les 3 types de virtualisation, les prérequis BIOS/UEFI Hyper-V et l’installation Server Manager / PowerShell (p. 3–6, 11–12), puis refaites e4 et e5.' },
    { cls: 'mid', text: '50–69 % — Revoyez External/Internal/Private Switch, les chemins par défaut, Gen 1 vs Gen 2 et les trois types de disques VHDX (p. 6–8).' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez les prérequis de Live Migration, l’export/import Register, les checkpoints et Windows Server Backup à chaud (p. 9–10, 14–15).' },
    { cls: 'top', text: '≥ 95 % — Maîtrise acquise — passez à l’atelier d’analyse libre, aux cartes de révision et aux deux examens blancs.' }
  ],

  flashcards: [
    { q: 'Quels sont les 3 types de virtualisation cités dans le Module 3 (p. 3–4) ?', a: 'Serveurs (Hyper-V, VMware ESXi, VirtualBox) · Stockage (SAN, NAS, Storage Spaces, iSCSI) · Réseau (Switch virtuel, VLAN, NVGRE, SDN).' },
    { q: 'Quels prérequis matériel et BIOS/UEFI exige Hyper-V (type 1, p. 4–5, 11–12) ?', a: 'Matériel : Intel VT-x ou AMD-V, SLAT, 4 Go RAM min, disque. BIOS/UEFI : VT-x/AMD-V, Virtualization, Hardware-assisted virtualization, DEP. Contrôle TP : Systeminfo (NON VÉRIFIÉ).' },
    { q: 'Comment installer Hyper-V en PowerShell et dans Server Manager (p. 5–6) ?', a: 'Server Manager → Manage → Add Roles and Features → Role-based → Hyper-V (management tools + platform) → switchs → reboot ; ou PowerShell : Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart (NON VÉRIFIÉ).' },
    { q: 'Distinguez External, Internal et Private Switch dans Hyper-V (p. 6).', a: 'External : relié au réseau physique (Internet) · Internal : VM ↔ HOST uniquement · Private : VM ↔ VM uniquement.' },
    { q: 'Quels sont les 2 chemins par défaut Hyper-V sur C: (p. 7) ?', a: 'Fichiers VM : C:\\ProgramData\\Microsoft\\Windows\\Hyper-V · Disques VHDX : C:\\Users\\Public\\Documents\\Hyper-V (souvent déplacés vers DATA D: en entreprise).' },
    { q: 'Distinguez Gen 1 / Gen 2 et les 3 types de disques VHD/VHDX (p. 7–8).', a: 'Gen 1 = BIOS (vieux OS) ; Gen 2 = UEFI (Win 8+ / Server 2012+). Disques : Fixed (tout alloué, plus rapide), Dynamically expanding (s’agrandit), Differencing (parent + enfant).' },
    { q: 'Quels sont les 3 prérequis de la Live Migration et les 2 autres types de migration (p. 9–10) ?', a: 'Prérequis Live Migration : même domaine, Failover Clustering, stockage partagé (SAN/iSCSI/SMB). Autres : Storage Migration (disques) et Shared Nothing Migration (sans stockage partagé).' },
    { q: 'Que contient un Export de VM et comment fonctionne la sauvegarde à chaud (p. 9–10, 15) ?', a: 'Export : VHDX + fichiers de configuration + snapshots (réimport TP : Register). Sauvegarde à chaud : Windows Server Backup (Volume, dossier Hyper-V, VHDX, tâche programmée 23h) — NON VÉRIFIÉE.' }
  ],

  exercises: exercises.map((e) => Object.assign({ title: e.title, takeaway: e.takeaway }, e.contract))
};

module.exports = chapter;
