'use strict';

/**
 * Chapitre 1 de « Windows Server B3 » au gabarit V2.
 * Source unique : Support de cours Module 1 .pdf (AGOUTOCO-POKO Caleb Benaja, L3-IT, 2025/2026), p. 1 à 16.
 * Toute commande ou procédure de configuration Windows citée depuis le support est NON VÉRIFIÉE sur machine Windows réelle.
 */

const exercises = require('./chapitre1-exercices');

const chapter = {
  template: 2,
  n: 1,
  title: 'Introduction à l’administration Windows et Windows Server',
  short: 'Introduction Windows Server',
  toc: 'Six rôles de l’administrateur système (p. 3–4), Windows Client vs Windows Server (p. 4–6), architecture et modèle client-serveur (p. 6–7, 12), commandes réseau/système/AD (p. 7–8), éditions, licences, installation et IP statique (p. 9–10, 14–15), rôles/fonctionnalités et sécurité (p. 11–13, 15–16).',
  time: '≈ 2 h 30 de travail',
  free: true,

  before: {
    why:
      '<p><strong>Situation.</strong> Au démarrage d’une infrastructure d’entreprise sous Windows, il ne suffit pas d’installer des postes bureautiques : ' +
      'il faut choisir entre Windows Client et Windows Server, dimensionner l’édition et le matériel, configurer une adresse IP statique, distinguer rôles et fonctionnalités ' +
      'et savoir lire services, commandes et journaux d’événements. Ce chapitre couvre intégralement le <em>Support de cours Module 1 .pdf</em> (p. 1–16).</p>' +
      '<p><strong>Note de vérification.</strong> Aucun serveur Windows réel n’étant disponible dans l’environnement de la plateforme, ' +
      '<strong>toute commande et configuration Windows issue du support est NON VÉRIFIÉE en exécution réelle</strong>.</p>',
    prereqs: []
  },

  objectives: [
    { text: '<strong>associer</strong> une mission d’exploitation à l’un des six rôles de l’administrateur système et <strong>choisir</strong> entre Windows Client et Windows Server (p. 3–6) ;', covers: ['q1', 'q2', 'q3', 'ws3-c1-e4'] },
    { text: '<strong>ordonner</strong> les quatre couches d’architecture Windows et expliquer un échange client-serveur (p. 6–7, 12) ;', covers: ['q4', 'q5', 'ws3-c1-e5'] },
    { text: '<strong>sélectionner</strong> la commande réseau, système ou Active Directory PowerShell adaptée à un diagnostic (p. 7–8) ;', covers: ['q6', 'q7', 'ws3-c1-e6'] },
    { text: '<strong>dimensionner</strong> l’édition (Standard, Datacenter, Essentials), le mode d’installation, l’enchaînement TP1–TP2 et l’IP statique (p. 9–10, 14–15) ;', covers: ['q8', 'q9', 'q10', 'ws3-c1-e7', 'ws3-c1-e8', 'ws3-c1-e9'] },
    { text: '<strong>distinguer</strong> rôle et fonctionnalité, et <strong>associer</strong> le contrôle UAC et les cinq journaux <code>eventvwr.msc</code> aux incidents (p. 11–13).', covers: ['q11', 'q12', 'ws3-c1-e8', 'ws3-c1-e9'] }
  ],

  blocks: [
    {
      title: 'Rôles de l’administrateur système et panorama Client vs Server (p. 3–6)',
      notions: ['concept.roles-admin-sys', 'concept.client-vs-server'],
      explanation:
        '<p><strong>Les six rôles de l’administrateur système (p. 3–4).</strong> Responsable du bon fonctionnement des systèmes d’information, l’administrateur couvre six domaines :</p>' +
        '<table><tr><th>Rôle (p. 3–4)</th><th>Activités principales dans le support</th></tr>' +
        '<tr><td><strong>1. Gestion des serveurs</strong></td><td>Installation, configuration et maintenance des serveurs Windows ; gestion des rôles (ADDS, DNS, DHCP, Web Server).</td></tr>' +
        '<tr><td><strong>2. Gestion des utilisateurs et des accès</strong></td><td>Création et gestion des comptes, attribution des droits et permissions (NTFS, partages), mots de passe et stratégies de sécurité.</td></tr>' +
        '<tr><td><strong>3. Gestion du réseau</strong></td><td>Configuration des adresses IP, administration DNS/DHCP, accès distant (VPN, RDP).</td></tr>' +
        '<tr><td><strong>4. Sécurité</strong></td><td>Mises à jour de sécurité, antivirus et pare-feu, surveillance des journaux d’événements (logs), sauvegarde et restauration.</td></tr>' +
        '<tr><td><strong>5. Support technique</strong></td><td>Résolution des incidents sur serveurs et postes utilisateurs ; rédaction de documentation et de procédures.</td></tr>' +
        '<tr><td><strong>6. Supervision et optimisation</strong></td><td>Surveillance des performances (CPU, RAM, disque, services) et optimisation des ressources.</td></tr></table>' +
        '<p><strong>Windows Client vs Windows Server (p. 4–6).</strong> Les systèmes <em>Client</em> (Windows 7 et 8.1 en fin de support ; Windows 10 et 11 actuels) servent à la bureautique, la navigation et la productivité sur poste. ' +
        'Les systèmes <em>Server</em> (2012/2012 R2 en fin de support étendu en 2023, puis 2016, 2019 et 2022 présenté comme dernière version du support) hébergent les services réseau d’entreprise : Active Directory (ADDS), DNS/DHCP intégrés en rôles, serveur de fichiers (SMB), serveur web (IIS), Hyper-V et gestion avancée par GPO.</p>' +
        '<table><tr><th>Critère (p. 5–6)</th><th>Windows Client (10/11)</th><th>Windows Server (2016/2019/2022)</th></tr>' +
        '<tr><td><strong>Active Directory</strong></td><td>Peut rejoindre un domaine</td><td>Peut créer et gérer un domaine</td></tr>' +
        '<tr><td><strong>DNS / DHCP</strong></td><td>Non intégrés</td><td>Disponibles comme rôles</td></tr>' +
        '<tr><td><strong>Utilisateurs simultanés</strong></td><td>1 utilisateur interactif</td><td>Plusieurs sessions (RDP, services)</td></tr>' +
        '<tr><td><strong>Matériel &amp; Virtualisation</strong></td><td>PC normal ; Hyper-V facultatif</td><td>CPU multiples, RAID ; Hyper-V complet et optimisé</td></tr>' +
        '<tr><td><strong>Sécurité &amp; Mises à jour</strong></td><td>Standard ; Windows Update</td><td>Avancée (GPO, WSUS, RDS) ; WSUS + config avancée</td></tr></table>',
      analogy:
        'une gare ferroviaire comparée à une voiture particulière : la voiture (Windows Client) transporte confortablement un conducteur dans ses déplacements quotidiens ; la gare (Windows Server) coordonne plusieurs quais, aiguillages et voyageurs en simultané grâce à des services permanents.',
      worked: {
        title: 'arbitrer poste client ou serveur pour un atelier de menuiserie',
        steps: [
          { label: 'Poste de secrétariat', before: 'Saisie de devis bureautiques par une seule personne connectée localement.', after: 'Poste client Windows : usage bureautique et 1 utilisateur interactif.' },
          { label: 'Serveur de fichiers et authentification du domaine', before: 'Gestion centralisée des comptes, partages SMB et politiques GPO pour tout le site.', after: 'Serveur Windows : seul capable de créer et gérer un domaine ADDS avec rôles intégrés.' },
          { label: 'Rôle mobilisé lors du suivi CPU/RAM', before: 'L’administrateur contrôle la charge disque et mémoire du serveur.', after: 'Rôle « supervision et optimisation » (p. 4).' }
        ]
      },
      pitfall: {
        symptom: 'Croire que Windows 10/11 peut créer et héberger nativement un contrôleur de domaine Active Directory avec rôles DNS/DHCP intégrés.',
        correction: 'Un poste Windows Client peut seulement rejoindre un domaine ; la création d’un domaine ADDS et l’ajout des rôles DNS/DHCP exigent Windows Server (p. 5).',
        source: 'Support de cours Module 1 .pdf, p. 5–6 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« Client = 1 utilisateur qui rejoint ; Server = multi-sessions, domaine et rôles. »',
      practice: ['ws3-c1-e4']
    },
    {
      title: 'Architecture en couches de Windows et modèle client-serveur (p. 6–7, 12)',
      notions: ['concept.couches-client-serveur'],
      explanation:
        '<p><strong>Quatre couches principales du système Windows (p. 6–7).</strong> Du haut vers le bas :</p>' +
        '<ol>' +
        '<li><strong>Interface utilisateur (Shell) :</strong> <code>explorer.exe</code> (Menu Démarrer, bureau, barre des tâches) assure l’interaction avec l’utilisateur.</li>' +
        '<li><strong>Services Windows :</strong> programmes d’arrière-plan administrés via la console <code>services.msc</code> (<em>NON VÉRIFIÉE</em>) — par exemple <em>Active Directory Domain Services</em>, <em>DHCP Server</em>, <em>DNS Server</em>, <em>Windows Update</em> (<code>wuauserv</code>) et <em>Print Spooler</em> (impression).</li>' +
        '<li><strong>Noyau (Kernel) :</strong> gère la mémoire, les processus et les pilotes (drivers), et contrôle l’accès aux ressources système.</li>' +
        '<li><strong>Matériel :</strong> pilotes (drivers), disques, mémoire, CPU et carte réseau.</li>' +
        '</ol>' +
        '<p><strong>Modèle client-serveur (p. 12).</strong> Un serveur fournit des services ; un client les consomme. ' +
        'Dans l’exemple DNS, le client envoie la requête « Donne-moi l’IP de google.com » et le serveur DNS renvoie l’adresse IP. ' +
        'Dans l’exemple Active Directory, le client demande une authentification et le contrôleur de domaine vérifie l’utilisateur et le mot de passe.</p>',
      analogy:
        'un immeuble de bureaux : la réception (<code>explorer.exe</code>) accueille les visiteurs, les services techniques en sous-sol (<code>services.msc</code>) assurent chauffage et courrier en continu, le chef de sécurité (noyau) régule l’accès aux salles et le bâtiment physique (matériel) porte l’ensemble.',
      worked: {
        title: 'diagnostiquer un blocage d’impression au niveau d’une couche Windows',
        steps: [
          { label: 'Symptôme sur la clinique', before: 'Aucun document ne s’imprime depuis plusieurs postes alors que le bureau graphique répond normalement.', after: 'L’interface utilisateur (explorer.exe) n’est pas en cause.' },
          { label: 'Couche ciblée', before: 'L’impression repose sur le service d’arrière-plan du spouleur d’impression.', after: 'Couche des services Windows, administrée via services.msc (p. 7, NON VÉRIFIÉE).' },
          { label: 'Vérification client-serveur si l’ouverture de session échoue aussi', before: 'Le client demande une authentification à distance.', after: 'C’est le contrôleur de domaine ADDS qui vérifie utilisateur et mot de passe (modèle client-serveur).' }
        ]
      },
      pitfall: {
        symptom: 'Confondre le shell graphique (<code>explorer.exe</code>) avec le noyau (Kernel), ou chercher à redémarrer un service d’impression en fermant simplement la fenêtre du bureau.',
        correction: 'Seul le noyau gère la mémoire, les processus et les pilotes ; les services comme <code>wuauserv</code> ou <em>Print Spooler</em> tournent en arrière-plan sous le contrôle de <code>services.msc</code> (p. 6–7).',
        source: 'Support de cours Module 1 .pdf, p. 6–7 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« Shell en haut, Services en fond (<code>services.msc</code>), Noyau aux commandes, Matériel en bas. »',
      practice: ['ws3-c1-e5']
    },
    {
      title: 'Commandes essentielles réseau, système et Active Directory PowerShell (p. 7–8)',
      notions: ['concept.commandes-admin'],
      explanation:
        '<p>Le support regroupe trois familles de commandes d’administration (toutes <strong>NON VÉRIFIÉES</strong> ici faute d’environnement Windows réel) :</p>' +
        '<table><tr><th>Famille</th><th>Commande (p. 8)</th><th>Rôle exact dans le support</th></tr>' +
        '<tr><td>Réseau</td><td><code>ipconfig /all</code></td><td>Voir la configuration IP complète</td></tr>' +
        '<tr><td>Réseau</td><td><code>ping adresse</code></td><td>Tester la connectivité</td></tr>' +
        '<tr><td>Réseau</td><td><code>nslookup nom</code></td><td>Tester la résolution DNS</td></tr>' +
        '<tr><td>Réseau</td><td><code>tracert adresse</code></td><td>Tracer le chemin réseau</td></tr>' +
        '<tr><td>Réseau</td><td><code>netstat -ano</code></td><td>Voir les connexions réseau actives</td></tr>' +
        '<tr><td>Système</td><td><code>sfc /scannow</code></td><td>Réparer les fichiers système</td></tr>' +
        '<tr><td>Système</td><td><code>chkdsk</code></td><td>Vérifier l’intégrité du disque</td></tr>' +
        '<tr><td>Système</td><td><code>tasklist</code></td><td>Voir les processus actifs</td></tr>' +
        '<tr><td>Système</td><td><code>shutdown /r</code></td><td>Redémarrer à distance / le serveur</td></tr>' +
        '<tr><td>AD PowerShell</td><td><code>Get-ADUser</code> / <code>New-ADUser</code></td><td>Rechercher un utilisateur AD / Créer un utilisateur</td></tr>' +
        '<tr><td>AD PowerShell</td><td><code>Get-ADGroup</code> / <code>Add-ADGroupMember</code></td><td>Voir les groupes / Ajouter un utilisateur dans un groupe</td></tr></table>',
      analogy:
        'la trousse d’outils d’un mécanicien répartie en trois tiroirs : un multimètre pour le câblage (commandes réseau), une clé dynamométrique pour le moteur local (commandes système) et un registre d’atelier pour les badges d’accès (cmdlets Active Directory PowerShell).',
      worked: {
        title: 'enchaîner trois diagnostics lors d’une lenteur applicative sur un poste',
        steps: [
          { label: 'Contrôler la résolution de nom', before: 'L’utilisateur accède à l’intranet par IP mais pas par son nom.', after: 'Commande réseau nslookup pour tester la résolution DNS (NON VÉRIFIÉE).' },
          { label: 'Vérifier les connexions réseau actives', before: 'On soupçonne une connexion réseau bloquée ou suspecte.', after: 'Commande netstat -ano pour lister les connexions actives (NON VÉRIFIÉE).' },
          { label: 'Contrôler les fichiers système', before: 'Des erreurs Windows apparaissent au lancement d’outils.', after: 'Commande sfc /scannow pour réparer les fichiers système (NON VÉRIFIÉE).' }
        ]
      },
      pitfall: {
        symptom: 'Lancer <code>ping</code> quand seule la résolution de nom DNS pose problème, ou confondre <code>chkdsk</code> (intégrité du disque) avec <code>sfc /scannow</code> (fichiers système Windows).',
        correction: 'Associez chaque commande à sa cible exacte : DNS → <code>nslookup</code>, chemin réseau → <code>tracert</code>, disque → <code>chkdsk</code>, fichiers système → <code>sfc /scannow</code> (p. 8).',
        source: 'Support de cours Module 1 .pdf, p. 8 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« Réseau : ip-ping-ns-trace-netstat ; Système : sfc-chkdsk-tasklist-shutdown ; AD : Get/New-ADUser, Get-ADGroup, Add-ADGroupMember. »',
      practice: ['ws3-c1-e6']
    },
    {
      title: 'Éditions, licences, prérequis d’installation et adresse IP statique (p. 9–10, 14–15)',
      notions: ['concept.editions-licences-install'],
      explanation:
        '<p><strong>Trois éditions et concepts de licence (p. 9).</strong></p>' +
        '<ul>' +
        '<li><strong>Standard :</strong> idéale pour les PME ; supporte <strong>2 machines virtuelles Hyper-V</strong>.</li>' +
        '<li><strong>Datacenter :</strong> idéale pour les grands datacenters ; <strong>virtualisation illimitée</strong> et fonctions réseau avancées (<em>SDN</em>, <em>Storage Spaces Direct</em>).</li>' +
        '<li><strong>Essentials :</strong> version légère pour petites entreprises <strong>≤ 25 utilisateurs</strong>.</li>' +
        '<li><strong>Licences :</strong> <strong>CAL</strong> (<em>Client Access Licence</em>) et <strong>licence par cœur</strong> (<em>cores</em>).</li>' +
        '</ul>' +
        '<p><strong>Prérequis matériels, modes et déroulé TP1 (p. 10, 14).</strong> Minimum 4 Go de RAM (recommandé 16+ Go), CPU 64 bits multi-cœur, disque SSD recommandé, carte réseau NIC Gbit. ' +
        'Deux modes existent : <strong>Desktop Experience</strong> (avec interface graphique GUI) et <strong>Server Core</strong> (sans interface graphique, administration via PowerShell). ' +
        'En TP1 (<em>NON VÉRIFIÉ</em>), l’installation démarre la VM (4 Go RAM, 2 vCPU) sur l’<strong>image ISO</strong>, choisit <strong>Desktop Experience</strong>, crée une <strong>partition d’au moins 60 Go</strong>, configure le mot de passe administrateur puis vérifie l’installation dans <strong>Server Manager</strong>.</p>' +
        '<p><strong>Adresse IP statique obligatoire et TP2 (p. 10, 14–15).</strong> Un serveur ne doit jamais utiliser une adresse IP dynamique (DHCP). Il faut configurer quatre paramètres IPv4 via <em>Server Manager &gt; Local Server &gt; Ethernet &gt; Propriétés IPv4</em> (exemple du TP2 : <code>192.168.1.10</code>, masque <code>255.255.255.0</code>, passerelle <code>192.168.1.1</code>, DNS <code>8.8.8.8</code>), puis vérifier via <code>ipconfig</code> et <code>ping 8.8.8.8</code> (<em>NON VÉRIFIÉE</em>).</p>',
      analogy:
        'choisir un véhicule utilitaire et lui attribuer une place de parking nominative : Essentials pour une camionnette légère (≤ 25), Standard pour deux remorques (2 VM), Datacenter pour une flotte illimitée, et l’IP statique comme un numéro de quai fixe que les clients retrouvent toujours au même endroit.',
      worked: {
        title: 'préparer l’édition et le mode d’un serveur sans interface graphique',
        steps: [
          { label: 'Identifier la contrainte d’hébergement', before: 'Un grand datacenter veut déployer plus de huit VM et activer les espaces de stockage directs.', after: 'Édition Datacenter (virtualisation illimitée, réseau SDN et espaces de stockage directs, p. 9).' },
          { label: 'Choisir le mode minimal', before: 'L’équipe souhaite limiter la surface graphique et administrer entièrement en PowerShell.', after: 'Mode cœur de serveur (sans interface graphique, administration via PowerShell).' },
          { label: 'Fixer la règle d’adressage', before: 'On propose de laisser le serveur en DHCP automatique.', after: 'Refusé : un serveur doit recevoir une adresse IP statique (IP, masque, passerelle, DNS).' }
        ]
      },
      pitfall: {
        symptom: 'Laisser un contrôleur de domaine ou un serveur DNS en adressage DHCP dynamique, ou choisir l’édition Standard pour héberger une dizaine de VM Hyper-V sans limite.',
        correction: 'Un serveur exige une IP statique (p. 10) et l’édition Standard ne couvre que 2 VM Hyper-V : au-delà, il faut Datacenter (p. 9).',
        source: 'Support de cours Module 1 .pdf, p. 9–10 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« 25 = Essentials ; 2 VM = Standard ; Illimité + SDN = Datacenter ; Server Core = PowerShell sans GUI. »',
      practice: ['ws3-c1-e7']
    },
    {
      title: 'Rôles vs fonctionnalités et fondamentaux de sécurité (p. 11–13, 15–16)',
      notions: ['concept.roles-fonctionnalites-securite'],
      explanation:
        '<p><strong>Rôles et fonctionnalités (p. 11).</strong> Un <strong>rôle</strong> est un <em>service principal</em> fourni par le serveur (ADDS, DNS Server, DHCP Server, Web Server IIS, Hyper-V). ' +
        'Une <strong>fonctionnalité</strong> est une <em>option complémentaire</em> (.NET Framework, DHCP Tools, Telnet Client, BitLocker, Windows Defender). ' +
        'L’ajout se fait via <strong>Server Manager</strong> ou PowerShell avec <code>Install-WindowsFeature</code> (<em>NON VÉRIFIÉE</em>). Les TP3 à TP6 (p. 15–16) appliquent DHCP, DNS (zone directe/inverse, enregistrement A), partage fichiers/imprimantes et Remote Desktop Services (RDS).</p>' +
        '<p><strong>Sécurité fondamentale (p. 12–13).</strong> Windows sépare deux niveaux de permissions : <strong>NTFS</strong> (lecture, écriture…) et <strong>partage</strong> (<em>Share permissions</em>). ' +
        'L’<strong>UAC</strong> (<em>User Account Control</em>) empêche les programmes d’obtenir des privilèges élevés sans confirmation. ' +
        'Enfin, la console <code>eventvwr.msc</code> (<em>NON VÉRIFIÉE</em>) donne accès à cinq journaux d’événements : <em>Application</em>, <em>Sécurité</em>, <em>Système</em>, <em>DNS Server</em> et <em>Directory Service</em> (AD).</p>',
      analogy:
        'un hôpital : les rôles sont les grands services médicaux (radiologie, chirurgie = DNS, ADDS, IIS), les fonctionnalités sont les équipements d’appoint (générateur, stérilisateur = BitLocker, .NET Framework), l’UAC est le badge à double confirmation avant d’entrer au bloc et <code>eventvwr.msc</code> est le registre des entrées par service.',
      worked: {
        title: 'classer des ajouts du gestionnaire de serveur et lire un incident dans eventvwr.msc',
        steps: [
          { label: 'Distinguer service principal et option', before: 'On ajoute un serveur web (IIS) puis BitLocker sur la machine.', after: 'IIS est un rôle (service principal) ; BitLocker est une fonctionnalité (option complémentaire).' },
          { label: 'Protéger l’élévation de privilèges', before: 'Un programme tente d’installer un pilote sans demander confirmation.', after: 'Le mécanisme UAC bloque l’élévation silencieuse sans confirmation.' },
          { label: 'Choisir le journal dans eventvwr.msc', before: 'On enquête sur un échec d’annuaire puis sur un échec de résolution de noms côté serveur.', after: 'Respectivement le journal du service d’annuaire (AD) et le journal du service DNS (NON VÉRIFIÉE).' }
        ]
      },
      pitfall: {
        symptom: 'Classer BitLocker ou .NET Framework parmi les « rôles », ou chercher les événements propres à Active Directory uniquement dans le journal Application.',
        correction: 'BitLocker, .NET Framework, DHCP Tools, Telnet Client et Windows Defender sont des fonctionnalités ; les événements AD disposent du journal dédié <em>Directory Service</em> dans <code>eventvwr.msc</code> (p. 11, 13).',
        source: 'Support de cours Module 1 .pdf, p. 11–13 (symptôme : hypothèse pédagogique)'
      },
      mnemonic: '« Rôle = métier du serveur (ADDS/DNS/DHCP/IIS/Hyper-V) ; Fonctionnalité = outil/option (.NET, BitLocker, Defender) ; 5 journaux = Appli, Sécu, Sys, DNS, Directory Service. »',
      practice: ['ws3-c1-e8']
    }
  ],

  memo: {
    items: [
      { term: '6 rôles admin (p. 3–4)', line: 'Serveurs, utilisateurs/accès, réseau, sécurité, support technique, supervision/optimisation.', example: 'Documenter = support ; logs/MAJ = sécurité' },
      { term: 'Client vs Server (p. 4–6)', line: 'Client (7, 8.1 fin support ; 10, 11) rejoint un domaine ; Server (2012/R2 fin 2023 ; 2016, 2019, 2022) gère domaine, rôles, RDP/WSUS/GPO.', example: '1 interactif vs multi-sessions RDP' },
      { term: '4 couches & Client-Serveur (p. 6–7, 12 — NON VÉRIFIÉE)', line: 'Shell (explorer.exe) → Services (services.msc : ADDS, DHCP, DNS, wuauserv, Print Spooler) → Noyau → Matériel.', example: 'DNS répond IP ; DC vérifie mot de passe' },
      { term: 'Commandes clés (p. 8 — NON VÉRIFIÉE)', line: 'Réseau (ipconfig /all, ping, nslookup, tracert, netstat -ano), Système (sfc /scannow, chkdsk, tasklist, shutdown /r), AD PS (Get/New-ADUser, Get-ADGroup, Add-ADGroupMember).', example: 'nslookup teste le DNS' },
      { term: 'Éditions & Installation (p. 9–10)', line: 'Standard (2 VM), Datacenter (illimité, SDN, Storage Spaces Direct), Essentials (≤ 25) ; CAL & par cœur ; Desktop Experience vs Server Core ; IP statique obligatoire.', example: 'RAM min 4 Go (reco 16+ Go), CPU 64 bits, SSD, NIC Gbit' },
      { term: 'Rôles, Fonctionnalités & Sécurité (p. 11–13 — NON VÉRIFIÉE)', line: 'Rôle = service principal ; Fonctionnalité = option (Install-WindowsFeature) ; NTFS + Partage ; UAC ; 5 journaux eventvwr.msc.', example: 'BitLocker = fonctionnalité ; IIS = rôle' }
    ],
    pitfalls: [
      'Un poste Windows Client ne crée jamais de domaine Active Directory (il peut seulement en rejoindre un).',
      'Un serveur ne doit jamais recevoir d’adresse IP dynamique DHCP : IP, masque, passerelle et DNS doivent être statiques (p. 10).',
      'Toute commande/configuration Windows du support est marquée NON VÉRIFIÉE faute d’hôte Windows Server réel.'
    ]
  },

  questions: [
    {
      id: 'ws3-c1-q1',
      stem: 'Un administrateur rédige les procédures d’intervention après avoir réparé un poste utilisateur en panne. Quel rôle principal de la liste pages 3–4 exerce-t-il ?',
      opts: [
        'La gestion des serveurs, limitée aux rôles DNS et serveur web',
        'Support technique : incidents, documentation et procédures',
        'Supervision et optimisation de la charge CPU et mémoire',
        'La sécurité dédiée aux antivirus, pare-feu et sauvegardes'
      ],
      answer: 1,
      refutations: {
        '0': 'La gestion des serveurs porte sur l’installation, la configuration et les rôles serveur, pas sur la rédaction de procédures post-incident (p. 3).',
        '2': 'La supervision et optimisation concerne la surveillance CPU, RAM, disque et services (p. 4).',
        '3': 'La sécurité regroupe mises à jour, antivirus, pare-feu, logs et sauvegardes, pas le support de postes (p. 3).'
      },
      exp: 'Le § 1.5 « Support technique » (p. 4) réunit explicitement la résolution des incidents sur serveurs/postes et la documentation / procédures.',
      notions: ['concept.roles-admin-sys']
    },
    {
      id: 'ws3-c1-q2',
      stem: 'Pour héberger un contrôleur de domaine desservant 200 employés et déployer des stratégies de groupe centralisées, quel système faut-il choisir selon le tableau des pages 5–6 ?',
      opts: [
        'Windows 10, apte à créer un domaine ADDS de petite taille',
        'Windows 11, conçu pour plusieurs sessions RDP simultanées',
        'Windows 8.1, limité à une seule session interactive locale',
        'Windows Server, capable de créer et gérer un domaine AD DS'
      ],
      answer: 3,
      refutations: {
        '0': 'Un Windows Client peut rejoindre un domaine mais ne peut ni créer ni gérer un domaine AD DS (p. 5).',
        '1': 'Windows Client reste limité à 1 utilisateur interactif et n’inclut pas les rôles serveur ADDS/DNS/DHCP (p. 5).',
        '2': 'Windows 8.1 est en fin de support et reste un système client incapable d’héberger un contrôleur de domaine (p. 4–5).'
      },
      exp: 'L’exemple concret de la page 6 cite explicitement Windows Server (2019) pour un contrôleur de domaine de 200 employés.',
      notions: ['concept.client-vs-server']
    },
    {
      id: 'ws3-c1-q3',
      stem: 'Dans une PME, un serveur ancien tourne encore sous Windows Server 2012 R2. Quel fait le support mentionne-t-il en page 5 à propos de cette version ?',
      opts: [
        'Windows Server 2012 / 2012 R2 (fin de support étendu : 2023)',
        'La dernière version récente de la gamme serveur Microsoft',
        'Un système bloqué uniquement en mode sans interface Server Core',
        'Un serveur privé d’Active Directory et du partage SMB réseau'
      ],
      answer: 0,
      refutations: {
        '1': 'Dans le support (p. 5), la dernière version citée est Windows Server 2022, pas 2012 R2.',
        '2': 'Server Core est un mode d’installation optionnel, non imposé sur Windows Server 2012 R2 (p. 10).',
        '3': 'Active Directory et SMB existent bien sur Windows Server 2012 R2 ; ce qui change est la fin de support étendu.'
      },
      exp: 'La page 5 indique textuellement « Windows Server 2012 / 2012 R2 (fin de support étendu : 2023) ».',
      notions: ['concept.client-vs-server']
    },
    {
      id: 'ws3-c1-q4',
      stem: 'La couche des Services Windows regroupe les programmes fonctionnant en arrière-plan (p. 7, NON VÉRIFIÉE). Laquelle de ces associations désigne le service Windows Update ?',
      opts: [
        'Print Spooler, dédié à l’impression locale et réseau',
        'Le shell explorer.exe affichant bureau et barre des tâches',
        'Le service d’arrière-plan wuauserv dans services.msc',
        'La console eventvwr.msc lisant les journaux de sécurité'
      ],
      answer: 2,
      refutations: {
        '0': 'Print Spooler est le service d’impression en arrière-plan, distinct de Windows Update (p. 7).',
        '1': 'explorer.exe appartient à la couche Shell (interface utilisateur), pas au service Windows Update (p. 6).',
        '3': 'eventvwr.msc est la console d’observateur d’événements, pas le service Windows Update (p. 13).'
      },
      exp: 'La page 7 associe explicitement « Windows Update (wuauserv) » et la console « services.msc » (NON VÉRIFIÉE).',
      notions: ['concept.couches-client-serveur']
    },
    {
      id: 'ws3-c1-q5',
      stem: 'Quelle couche du système Windows contrôle directement la mémoire, les processus, les pilotes et l’accès aux ressources système (p. 7) ?',
      opts: [
        'Le noyau (Kernel), entre les services et le matériel',
        'L’interface explorer.exe au sommet du système',
        'Le modèle client-serveur d’authentification AD',
        'Les journaux Directory Service dans eventvwr.msc'
      ],
      answer: 0,
      refutations: {
        '1': 'explorer.exe assure uniquement l’interaction graphique (Menu Démarrer, bureau, barre des tâches, p. 6).',
        '2': 'Le modèle client-serveur décrit un échange réseau applicatif entre client et serveur, pas une couche interne du noyau (p. 12).',
        '3': 'Les journaux d’événements servent au diagnostic/audit, sans gérer la mémoire ni les processus (p. 13).'
      },
      exp: 'Le § 4.1 (p. 7) attribue au noyau (Kernel) la gestion de la mémoire, des processus, des drivers et du contrôle d’accès aux ressources.',
      notions: ['concept.couches-client-serveur']
    },
    {
      id: 'ws3-c1-q6',
      stem: 'Un poste joint au domaine ne parvient plus à joindre l’intranet par son nom alors que le ping vers son IP répond. Quelle commande du tableau p. 8 cible le diagnostic DNS (NON VÉRIFIÉE) ?',
      opts: [
        'sfc /scannow pour réparer les fichiers réseau locaux',
        'chkdsk pour inspecter les secteurs défectueux du disque',
        'tasklist pour afficher et stopper les processus actifs',
        'nslookup nom, dédiée au test de résolution DNS'
      ],
      answer: 3,
      refutations: {
        '0': 'sfc /scannow répare les fichiers système locaux et ne teste pas la résolution de noms DNS (p. 8).',
        '1': 'chkdsk vérifie l’intégrité du disque dur, sans rapport avec la résolution DNS (p. 8).',
        '2': 'tasklist affiche les processus actifs en local et n’interroge aucun serveur DNS (p. 8).'
      },
      exp: 'Le tableau des commandes réseau (p. 8) définit <code>nslookup nom</code> pour tester la résolution DNS (commande NON VÉRIFIÉE hors Windows réel).',
      notions: ['concept.commandes-admin']
    },
    {
      id: 'ws3-c1-q7',
      stem: 'Dans un script PowerShell Active Directory d’après la page 8, quelle cmdlet permet d’intégrer un compte existant à un groupe (NON VÉRIFIÉE) ?',
      opts: [
        'Get-ADGroup, qui permet de lister tous les groupes AD',
        'Add-ADGroupMember pour ajouter un compte au groupe',
        'New-ADUser, qui crée seulement un utilisateur',
        'Install-WindowsFeature pour ajouter un rôle Windows'
      ],
      answer: 1,
      refutations: {
        '0': 'Get-ADGroup sert uniquement à consulter/voir les groupes, sans modifier leur liste de membres (p. 8).',
        '2': 'New-ADUser crée un compte utilisateur et ne l’ajoute pas à un groupe existant (p. 8).',
        '3': 'Install-WindowsFeature (NON VÉRIFIÉE) installe un rôle ou une fonctionnalité sur le serveur, pas un membre AD (p. 11).'
      },
      exp: 'Le tableau Active Directory PowerShell (p. 8) associe <code>Add-ADGroupMember</code> à « Ajouter un utilisateur dans un groupe » (NON VÉRIFIÉE).',
      notions: ['concept.commandes-admin']
    },
    {
      id: 'ws3-c1-q8',
      stem: 'Une entreprise de 18 salariés veut installer un serveur économique sans dépasser ce petit effectif. Quelle édition Windows Server du § 6 (p. 9) correspond précisément à ce besoin ?',
      opts: [
        'Pour les grands datacenters SDN : l’édition Datacenter',
        'Destinée aux PME avec deux VM : l’édition Standard',
        'Calibrée pour ≤ 25 utilisateurs : l’édition Essentials',
        'Sur poste client bureautique : l’édition Windows 11'
      ],
      answer: 2,
      refutations: {
        '0': 'Datacenter cible les grands datacenters avec virtualisation illimitée et Storage Spaces Direct (p. 9).',
        '1': 'Standard vise des PME avec besoin de 2 VM Hyper-V, alors qu’Essentials est calibré pour ≤ 25 utilisateurs (p. 9).',
        '3': 'Windows 11 est un système Client ne fournissant pas les rôles d’un Windows Server (p. 4–5).'
      },
      exp: 'Le § 6.3 (p. 9) définit Essentials comme une « version légère pour petites entreprises ≤ 25 utilisateurs ».',
      notions: ['concept.editions-licences-install']
    },
    {
      id: 'ws3-c1-q9',
      stem: 'Pourquoi l’administrateur choisit-il le mode « Server Core » lors du déploiement d’un serveur dédié en datacenter (p. 10) ?',
      opts: [
        'Obliger le serveur à recevoir une adresse IP par DHCP',
        'Supprimer les licences CAL et la licence par cœur',
        'Exécuter des applications bureautiques en local',
        'Administrer via PowerShell sans interface graphique'
      ],
      answer: 3,
      refutations: {
        '0': 'Un serveur ne doit jamais utiliser une IP dynamique DHCP, quel que soit son mode d’installation (p. 10).',
        '1': 'Server Core est un mode d’installation, non une exemption des licences CAL et par cœur (p. 9–10).',
        '2': 'La bureautique locale est l’usage de Windows Client ; Server Core est justement sans interface graphique (p. 4, 10).'
      },
      exp: 'Le tableau du § 7.2 (p. 10) oppose Desktop Experience (avec GUI) et Server Core (sans interface graphique, administration via PowerShell).',
      notions: ['concept.editions-licences-install']
    },
    {
      id: 'ws3-c1-q10',
      stem: 'Au cours du TP2 (p. 14–15), on attribue au serveur l’IP statique 192.168.1.10 et le masque 255.255.255.0. Pourquoi refuse-t-on le DHCP sur ce serveur ?',
      opts: [
        'Aucun client IPv4 n’existe sur Windows Server',
        'Un serveur exige une IP fixe joignable par les clients',
        'Le DHCP interdit d’indiquer une passerelle réseau',
        'En statique, aucun masque de sous-réseau n’est requis'
      ],
      answer: 1,
      refutations: {
        '0': 'Windows Server gère IPv4 nativement ; le TP2 configure justement les propriétés du protocole IPv4 (p. 14).',
        '2': 'DHCP distribue lui aussi une passerelle aux clients ; la contrainte est qu’un serveur ne doit pas changer d’IP (p. 10).',
        '3': 'Le masque de sous-réseau est explicitement l’un des quatre champs obligatoires avec l’IP, la passerelle et le DNS (p. 10).'
      },
      exp: 'Le § 7.3 (p. 10) impose qu’un serveur n’utilise jamais une adresse IP dynamique (DHCP) et définisse IP, masque, passerelle et DNS.',
      notions: ['concept.editions-licences-install']
    },
    {
      id: 'ws3-c1-q11',
      stem: 'Dans Server Manager (p. 11), un étudiant coche « BitLocker » et « .NET Framework » en pensant installer de nouveaux rôles serveur. Quelle rectification faut-il lui apporter ?',
      opts: [
        'Ces deux modules appartiennent au noyau Kernel',
        'Il s’agit de deux licences d’accès client CAL',
        'On parle ici de fonctionnalités complémentaires',
        'BitLocker est un rôle mais .NET est une option'
      ],
      answer: 2,
      refutations: {
        '0': 'BitLocker et .NET Framework s’installent bien via Server Manager ou Install-WindowsFeature, hors du noyau (p. 11).',
        '1': 'Les CAL sont des licences d’accès client, sans rapport avec la liste des fonctionnalités techniques (p. 9, 11).',
        '3': 'Le § 8.2 (p. 11) range à la fois .NET Framework et BitLocker dans la liste des fonctionnalités.'
      },
      exp: 'Le § 8 (p. 11) sépare les rôles (services principaux : ADDS, DNS, DHCP, IIS, Hyper-V) des fonctionnalités (options : .NET Framework, DHCP Tools, Telnet Client, BitLocker, Windows Defender).',
      notions: ['concept.roles-fonctionnalites-securite']
    },
    {
      id: 'ws3-c1-q12',
      stem: 'Un administrateur veut bloquer une exécution silencieuse de programmes avec privilèges élevés et auditer ensuite les événements d’Active Directory dans <code>eventvwr.msc</code> (NON VÉRIFIÉE). Quels deux éléments du § 10 (p. 12–13) associe-t-il ?',
      opts: [
        'Le contrôle UAC et le journal Directory Service',
        'L’outil chkdsk et le service Print Spooler dans services.msc',
        'Les licences CAL par cœur et le rôle Web Server IIS',
        'Le mode Server Core et l’outil Telnet Client du serveur'
      ],
      answer: 0,
      refutations: {
        '1': 'chkdsk vérifie le disque et Print Spooler gère l’impression : aucun des deux ne bloque l’élévation ni n’audite AD (p. 7–8).',
        '2': 'CAL concerne les licences et IIS l’hébergement web, pas le contrôle de privilèges ni l’audit AD (p. 9, 11).',
        '3': 'Server Core supprime la GUI et Telnet Client est un outil de test réseau, hors sécurité UAC et logs AD (p. 10–11).'
      },
      exp: 'L’UAC (§ 10.2, p. 12) empêche les privilèges élevés sans confirmation et le journal Directory Service (AD) dans <code>eventvwr.msc</code> (§ 10.3, p. 13, NON VÉRIFIÉ) trace les événements AD.',
      notions: ['concept.roles-fonctionnalites-securite']
    }
  ],

  mastery: [
    { cls: 'low', text: '&lt; 50 % — Reprenez les 6 rôles d’administrateur, Client vs Server et les 4 couches Windows (p. 3–7), puis refaites les exercices guidés e4 et e5.' },
    { cls: 'mid', text: '50–69 % — Revoyez les commandes (réseau, système, AD PowerShell), les trois éditions et la règle d’IP statique (p. 8–10).' },
    { cls: 'good', text: '70–94 % — Solide : vérifiez la différence entre rôles et fonctionnalités, l’UAC et les 5 journaux de eventvwr.msc (p. 11–13).' },
    { cls: 'top', text: '≥ 95 % — Maîtrise acquise — passez au chapitre 2 « Gestion des utilisateurs, des groupes, des permissions et des GPO ».' }
  ],

  flashcards: [
    { q: 'Quels sont les 6 rôles d’un administrateur système (Module 1, p. 3–4) ?', a: '1. Gestion des serveurs · 2. Utilisateurs et accès · 3. Réseau · 4. Sécurité · 5. Support technique · 6. Supervision et optimisation.' },
    { q: 'Quelle est la différence majeure sur Active Directory et DNS/DHCP entre Windows Client et Server (p. 5) ?', a: 'Windows Client peut seulement rejoindre un domaine et n’intègre pas DNS/DHCP ; Windows Server crée/gère un domaine AD DS et fournit DNS/DHCP en rôles.' },
    { q: 'Citez les 4 couches de l’architecture Windows et la console des services (p. 6–7).', a: 'Interface Shell (explorer.exe) → Services Windows (services.msc : ADDS, DHCP, DNS, wuauserv, Print Spooler) → Noyau (Kernel) → Matériel. (NON VÉRIFIÉ)' },
    { q: 'À quoi servent nslookup, netstat -ano, sfc /scannow et Add-ADGroupMember (p. 8) ?', a: 'nslookup : test DNS · netstat -ano : connexions actives · sfc /scannow : réparer fichiers système · Add-ADGroupMember : ajouter un utilisateur dans un groupe AD. (NON VÉRIFIÉ)' },
    { q: 'Distinguez les 3 éditions Windows Server : Standard, Datacenter, Essentials (p. 9).', a: 'Standard : PME, 2 VM Hyper-V · Datacenter : grands datacenters, virtualisation illimitée, SDN, Storage Spaces Direct · Essentials : ≤ 25 utilisateurs.' },
    { q: 'Quelle différence entre Desktop Experience et Server Core, et quelle règle pour l’IP serveur (p. 10) ?', a: 'Desktop Experience inclut la GUI ; Server Core est sans GUI (PowerShell). Un serveur doit toujours avoir une IP statique (IP, masque, passerelle, DNS).' },
    { q: 'Distinguez Rôle et Fonctionnalité et citez la cmdlet associée (p. 11).', a: 'Rôle = service principal (ADDS, DNS, DHCP, IIS, Hyper-V). Fonctionnalité = option (.NET, BitLocker, Defender, DHCP Tools, Telnet Client). Cmdlet : Install-WindowsFeature (NON VÉRIFIÉ).' },
    { q: 'Quels sont les 2 niveaux de permissions, le rôle de l’UAC et les 5 journaux de eventvwr.msc (p. 12–13) ?', a: 'Permissions NTFS et Partage ; UAC bloque les privilèges élevés sans confirmation ; journaux : Application, Sécurité, Système, DNS Server, Directory Service (AD). (NON VÉRIFIÉ)' }
  ],

  exercises: exercises.map((e) => Object.assign({ title: e.title, takeaway: e.takeaway }, e.contract))
};

module.exports = chapter;
