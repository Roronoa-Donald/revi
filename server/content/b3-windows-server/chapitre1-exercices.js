'use strict';

/**
 * Exercices du chapitre 1 de « Windows Server B3 » (Vague 2).
 * 100 % format `analyse`, alignés sur Support de cours Module 1 .pdf (p. 1–16).
 * Toute commande/procédure Windows citée est NON VÉRIFIÉE sur hôte Windows réel.
 * Identifiants : ws3-c1-e4 à ws3-c1-e9 (ws3-c1-e1..e3 archivés sans report dans aliases.js).
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');
const entry = (spec) => contractEntry(spec, 1);

const exercises = [
  /* ---------- 1. Guidé : 6 rôles et Client vs Server ---------- */
  entry({
    id: 'ws3-c1-e4',
    position: 1,
    title: 'Associer les rôles de l’administrateur système et choisir Client ou Server',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.roles-admin-sys', 'concept.client-vs-server'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Vous prenez en main le parc informatique de la PME Garage Sokodé et devez classer vos missions hebdomadaires puis arbitrer le choix du système d’exploitation (p. 3–6).',
      given: 'Cas 1 : quatre activités techniques à relier aux six rôles de l’administrateur système (p. 3–4).\nCas 2 : déploiement d’un contrôleur de domaine pour 200 employés (p. 6).\nCas 3 : identification d’une version Windows Server ayant atteint sa fin de support étendu en 2023 (p. 5).',
      expected: 'Cas 1 : associez chaque activité au bon rôle. Cas 2 et Cas 3 : choisissez la réponse conforme au support.',
      example: 'Exemple voisin (non évalué) : rédiger une procédure après dépannage d’un poste relève du rôle « Support technique » (p. 4).',
      success: 'Quatre appariements exacts au cas 1 et deux choix exacts aux cas 2 et 3.',
      hints: [
        'Relisez la liste des six rôles (p. 3–4) : séparez bien ce qui touche aux journaux/antivirus, aux performances CPU/RAM, aux adresses IP et aux rôles serveur.',
        'Comparez les colonnes Windows Client et Windows Server du tableau page 5 sur la gestion d’un domaine Active Directory.',
        'Repérez la date 2023 indiquée entre parenthèses à la section 2.2 (p. 5).'
      ]
    },
    starter: grid('ws3-c1-e4', 'Rôles admin et Client vs Server', [
      {
        label: 'Relier quatre missions à leur rôle d’administrateur (p. 3–4)',
        data: ['Associez chaque activité de gauche au rôle exact du support à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Installer les mises à jour et surveiller les journaux (logs)',
            'Surveiller les performances CPU, RAM, disque et services',
            'Configurer les adresses IP et l’accès distant VPN/RDP',
            'Déployer et maintenir les rôles ADDS et Web Server'
          ],
          right: [
            'Gestion du réseau',
            'Supervision et optimisation',
            'Gestion des serveurs',
            'Sécurité'
          ]
        })
      },
      {
        label: 'Choix système pour un contrôleur de domaine de 200 employés (p. 5–6)',
        data: ['Quel système faut-il retenir selon le tableau comparatif et l’exemple concret des pages 5–6 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Windows 10, qui crée et gère un domaine ADDS nativement',
            'Windows Server (ex. 2019), apte à créer et gérer un domaine ADDS',
            'Windows 11, conçu pour plusieurs sessions RDP simultanées de domaine'
          ]
        })
      },
      {
        label: 'Version Windows Server en fin de support étendu en 2023 (p. 5)',
        data: ['D’après le § 2.2, quelle génération serveur a atteint la fin de son support étendu en 2023 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Windows Server 2012 / 2012 R2',
            'Windows Server 2019',
            'Windows Server 2022'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Poste bureautique pour un employé → Windows 10/11 (Client).', expected: 'choix conforme' }],
    tests: [
      { label: 'Quatre rôles admin', stdin: 'cas:1', expected: '1=4 2=2 3=1 4=3' },
      { label: 'Contrôleur de domaine 200 employés', stdin: 'cas:2', expected: '2' },
      { label: 'Fin de support étendu 2023', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=4 2=2 3=1 4=3', '2', '1']),
    takeaway: 'L’administrateur système couvre six domaines complémentaires ; seul Windows Server peut créer un domaine ADDS et héberger ses rôles réseau.'
  }),

  /* ---------- 2. Guidé : 4 couches Windows et client-serveur ---------- */
  entry({
    id: 'ws3-c1-e5',
    position: 2,
    title: 'Ordonner les couches Windows et relier services et modèle client-serveur',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.couches-client-serveur'],
      format: 'Grille de mise en ordre, appariement et choix fermé',
      context: 'Lors d’un audit technique à la Librairie Atakpamé, vous vérifiez l’organisation interne du système Windows et le rôle des échanges client-serveur (p. 6–7, 12).',
      given: 'Cas 1 : les quatre couches principales de Windows (p. 6–7) à ranger de la plus haute (interface) vers la plus basse (matériel).\nCas 2 : quatre composants système ou consoles (p. 6–7, NON VÉRIFIÉ).\nCas 3 : rôle du contrôleur de domaine dans l’exemple client-serveur (p. 12).',
      expected: 'Cas 1 : ordonnez les quatre couches de haut en bas. Cas 2 : associez chaque composant à son rôle. Cas 3 : choisissez la description exacte.',
      example: 'Exemple voisin (non évalué) : dans l’exemple DNS de la page 12, le client demande l’IP d’un nom et le serveur DNS renvoie l’adresse IP.',
      success: 'Ordre exact des quatre couches au cas 1, quatre associations exactes au cas 2 et choix conforme au cas 3.',
      hints: [
        'Partez de ce que voit l’utilisateur sur son écran pour descendre jusqu’au matériel physique (p. 6–7).',
        'Distinguez le shell graphique de la console qui gère les programmes d’arrière-plan (p. 6–7).',
        'Relisez les deux exemples du § 9 en page 12.'
      ]
    },
    starter: grid('ws3-c1-e5', 'Couches Windows et client-serveur', [
      {
        label: 'Ordonner les quatre couches du système Windows de haut en bas (p. 6–7)',
        data: ['Placez la couche la plus haute (interface) en premier jusqu’au matériel en dernier.'],
        widget: 'order ' + JSON.stringify({
          items: [
            'Le noyau (Kernel : mémoire, processus, drivers)',
            'Les services Windows (arrière-plan)',
            'Le matériel (pilotes, disques, CPU, RAM, carte réseau)',
            'L’interface utilisateur Shell (bureau, barre des tâches)'
          ]
        })
      },
      {
        label: 'Relier composants et consoles aux couches Windows (p. 6–7, NON VÉRIFIÉ)',
        data: ['Associez chaque élément technique à sa fonction exacte.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'explorer.exe',
            'wuauserv',
            'Print Spooler',
            'services.msc'
          ],
          right: [
            'Service d’impression en arrière-plan',
            'Console pour démarrer/arrêter les services',
            'Shell (Menu Démarrer, bureau, barre des tâches)',
            'Service Windows Update'
          ]
        })
      },
      {
        label: 'Échange client-serveur Active Directory (p. 12)',
        data: ['Dans l’exemple Active Directory du § 9, que fait chaque acteur ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Le client vérifie le mot de passe en local pendant que le contrôleur stocke le fond d’écran',
            'Le contrôleur de domaine envoie la requête DNS et le client ouvre explorer.exe',
            'Le client demande une authentification et le contrôleur de domaine vérifie utilisateur et mot de passe'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Couche gérant disques, CPU et drivers matériels → Le matériel.', expected: 'couche 4' }],
    tests: [
      { label: 'Ordre des 4 couches', stdin: 'cas:1', expected: '4 2 1 3' },
      { label: 'Composants Shell et Services', stdin: 'cas:2', expected: '1=3 2=4 3=1 4=2' },
      { label: 'Client-serveur Active Directory', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['4 2 1 3', '1=3 2=4 3=1 4=2', '3']),
    takeaway: 'Windows s’organise de haut en bas en Shell (explorer.exe), Services (services.msc), Noyau (Kernel) et Matériel ; les services répondent aux clients selon le modèle client-serveur.'
  }),

  /* ---------- 3. Semi-guidé : commandes réseau, système et AD PowerShell ---------- */
  entry({
    id: 'ws3-c1-e6',
    position: 3,
    title: 'Sélectionner les commandes réseau, système et PowerShell AD (NON VÉRIFIÉ)',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.commandes-admin'],
      format: 'Grille d’appariement et choix fermé (commandes NON VÉRIFIÉES sur serveur Windows réel)',
      context: 'La Pharmacie Tsévié rencontre des incidents de connectivité, de fichiers système corrompus et de gestion de comptes AD (p. 8).',
      given: 'Cas 1 : quatre besoins réseau à associer aux commandes de diagnostic (p. 8, NON VÉRIFIÉ).\nCas 2 : quatre tâches de maintenance locale/système à associer aux commandes système (p. 8, NON VÉRIFIÉ).\nCas 3 : création d’un compte puis ajout dans un groupe avec les cmdlets PowerShell AD (p. 8, NON VÉRIFIÉ).',
      expected: 'Associez chaque besoin à sa commande exacte aux cas 1 et 2, puis choisissez l’enchaînement PowerShell exact au cas 3.',
      example: 'Exemple voisin (non évalué) : tester la simple connectivité vers une adresse IP se fait avec ping adresse (p. 8, NON VÉRIFIÉ).',
      success: 'Huit appariements justes (4 + 4) et choix PowerShell conforme au support.',
      hints: [
        'Pour les commandes réseau (p. 8), distinguez configuration locale complète, résolution de nom, tracé d’itinéraire et connexions actives.',
        'Pour les commandes système (p. 8), séparez fichiers système Windows, disque, processus et redémarrage.',
        'Les cmdlets PowerShell du § 5 distinguent consultation (Get-*) et action (New-*, Add-*).'
      ]
    },
    starter: grid('ws3-c1-e6', 'Commandes essentielles (NON VÉRIFIÉ)', [
      {
        label: 'Associer chaque diagnostic réseau à sa commande (p. 8, NON VÉRIFIÉ)',
        data: ['Reliez chaque besoin à la commande du support.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Voir la configuration IP complète',
            'Tester la résolution DNS d’un nom',
            'Tracer le chemin réseau vers une adresse',
            'Voir les connexions réseau actives'
          ],
          right: [
            'netstat -ano',
            'tracert adresse',
            'ipconfig /all',
            'nslookup nom'
          ]
        })
      },
      {
        label: 'Associer chaque tâche système à sa commande (p. 8, NON VÉRIFIÉ)',
        data: ['Reliez chaque action système à sa commande du support.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Réparer les fichiers système',
            'Vérifier l’intégrité du disque',
            'Voir les processus actifs',
            'Redémarrer le serveur à distance'
          ],
          right: [
            'chkdsk',
            'shutdown /r',
            'sfc /scannow',
            'tasklist'
          ]
        })
      },
      {
        label: 'Enchaînement PowerShell Active Directory (p. 8, NON VÉRIFIÉ)',
        data: ['Quelles deux cmdlets PowerShell créent un utilisateur puis l’ajoutent à un groupe AD ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Get-ADUser puis Get-ADGroup',
            'New-ADUser puis Add-ADGroupMember',
            'Get-ADGroup puis New-ADUser'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Lister les utilisateurs AD existants → Get-ADUser (NON VÉRIFIÉ).', expected: 'cmdlet de recherche' }],
    tests: [
      { label: 'Commandes réseau', stdin: 'cas:1', expected: '1=3 2=4 3=2 4=1' },
      { label: 'Commandes système', stdin: 'cas:2', expected: '1=3 2=1 3=4 4=2' },
      { label: 'Cmdlets création et ajout groupe AD', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=4 3=2 4=1', '1=3 2=1 3=4 4=2', '2']),
    takeaway: 'Le support distingue commandes réseau (ipconfig /all, ping, nslookup, tracert, netstat -ano), système (sfc /scannow, chkdsk, tasklist, shutdown /r) et PowerShell AD (Get/New-ADUser, Get-ADGroup, Add-ADGroupMember) — toutes NON VÉRIFIÉES sans hôte Windows.'
  }),

  /* ---------- 4. Semi-guidé : éditions, seuils et modes d'installation ---------- */
  entry({
    id: 'ws3-c1-e7',
    position: 4,
    title: 'Dimensionner les éditions Windows Server et choisir le mode d’installation',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.editions-licences-install'],
      format: 'Saisie numérique et choix fermé',
      context: 'La société Transport Bassar déploie plusieurs serveurs et vérifie les limites exactes des éditions et modes d’installation du support (p. 9–10).',
      given: 'Cas 1 : nombre maximal de machines virtuelles Hyper-V couvertes par l’édition Standard (p. 9).\nCas 2 : effectif maximal d’utilisateurs autorisé par l’édition Essentials (p. 9).\nCas 3 : choix de l’édition et du mode pour un grand datacenter utilisant Storage Spaces Direct sans interface graphique (p. 9–10).',
      expected: 'Cas 1 et Cas 2 : saisissez le nombre entier exact. Cas 3 : choisissez la combinaison édition + mode conforme au support.',
      example: 'Exemple voisin (non évalué) : pour la configuration matérielle recommandée en RAM, le support indique 16 Go ou plus (réponse numérique : 16).',
      success: 'Deux entiers exacts aux cas 1 et 2 et choix exact au cas 3.',
      hints: [
        'Relisez les sections 6.1 et 6.3 (p. 9) : l’un fixe le nombre de VM Hyper-V pour une PME, l’autre le plafond d’utilisateurs.',
        'Pour un grand datacenter avec SDN / Storage Spaces Direct et administration PowerShell sans GUI, croisez les § 6.2 et 7.2.'
      ]
    },
    starter: grid('ws3-c1-e7', 'Éditions et modes Windows Server', [
      {
        label: 'Nombre de VM Hyper-V incluses dans l’édition Standard (p. 9)',
        data: ['Combien de machines virtuelles Hyper-V supporte l’édition Windows Server Standard ?'],
        widget: 'number'
      },
      {
        label: 'Plafond d’utilisateurs pour Windows Server Essentials (p. 9)',
        data: ['Quel est le nombre maximal d’utilisateurs pour l’édition Essentials ?'],
        widget: 'number'
      },
      {
        label: 'Grand datacenter avec Storage Spaces Direct sans interface graphique (p. 9–10)',
        data: ['Quelle combinaison d’édition et de mode d’installation répond à ce cahier des charges ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Édition Datacenter en mode Server Core',
            'Édition Standard en mode Desktop Experience',
            'Édition Essentials en mode Server Core'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'RAM minimale requise pour installer Windows Server → 4 Go.', expected: '4' }],
    tests: [
      { label: 'VM Hyper-V Standard', stdin: 'cas:1', expected: '2', mode: 'exact' },
      { label: 'Utilisateurs max Essentials', stdin: 'cas:2', expected: '25', mode: 'exact' },
      { label: 'Datacenter + Server Core', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['2', '25', '1']),
    takeaway: 'Standard couvre 2 VM Hyper-V, Essentials est limité à 25 utilisateurs, Datacenter apporte virtualisation illimitée / SDN / Storage Spaces Direct, et Server Core supprime la GUI au profit de PowerShell.'
  }),

  /* ---------- 5. Semi-guidé : rôles vs fonctionnalités et IP statique ---------- */
  entry({
    id: 'ws3-c1-e8',
    position: 5,
    title: 'Classer rôles et fonctionnalités et valider la configuration IP et matérielle',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.roles-fonctionnalites-securite', 'concept.editions-licences-install'],
      format: 'Grille d’appariement et choix fermés (cmdlets NON VÉRIFIÉES)',
      context: 'Vous préparez la mise en service d’un serveur d’infrastructure pour la Boulangerie Savalou : ajout de composants via Server Manager et paramétrage réseau initial (p. 10–11, 14–15).',
      given: 'Cas 1 : quatre composants Windows Server à classer comme rôle ou fonctionnalité (p. 11).\nCas 2 : règle d’adressage IP d’un serveur et quatre paramètres IPv4 à fixer (p. 10).\nCas 3 : cmdlet PowerShell d’installation (NON VÉRIFIÉE) et prérequis de RAM du § 7.1 (p. 10–11).',
      expected: 'Cas 1 : associez chaque composant à « Rôle » ou « Fonctionnalité ». Cas 2 et Cas 3 : sélectionnez l’analyse conforme.',
      example: 'Exemple voisin (non évalué) : l’ajout d’un service principal comme ADDS ou DNS Server constitue un rôle installé via Server Manager (p. 11, NON VÉRIFIÉ).',
      success: 'Quatre classifications exactes au cas 1 et deux choix complets aux cas 2 et 3.',
      hints: [
        'Séparez les services réseau principaux du serveur (p. 11, § 8.1) des options complémentaires (§ 8.2).',
        'Rappelez-vous l’interdiction stricte du § 7.3 sur l’IP dynamique et les quatre champs IPv4 attendus.',
        'Vérifiez le nom exact de la cmdlet au § 8.2 et les deux seuils de RAM (minimum vs recommandé) au § 7.1.'
      ]
    },
    starter: grid('ws3-c1-e8', 'Rôles, fonctionnalités et IP statique', [
      {
        label: 'Classer quatre éléments : rôle ou fonctionnalité (p. 11)',
        data: ['Associez chaque élément de gauche à sa catégorie exacte.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Web Server (IIS)',
            'BitLocker',
            'DHCP Server',
            'Telnet Client'
          ],
          right: [
            'Rôle (service principal)',
            'Fonctionnalité (option complémentaire)'
          ]
        })
      },
      {
        label: 'Règle d’adressage IP statique d’un serveur (p. 10)',
        data: ['Quelle règle et quels quatre paramètres s’appliquent à tout Windows Server ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Utiliser DHCP par défaut et définir uniquement une passerelle',
            'Laisser le serveur en DHCP avec deux cartes réseau sans DNS',
            'Ne jamais utiliser DHCP : fixer IP, masque de sous-réseau, passerelle et DNS'
          ]
        })
      },
      {
        label: 'Cmdlet d’installation et prérequis RAM du serveur (p. 10–11, NON VÉRIFIÉ)',
        data: ['Quelle proposition respecte à la fois le § 7.1 (RAM) et le § 8.2 (PowerShell) ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'New-ADUser ; RAM minimale 2 Go, recommandée 8 Go',
            'Install-WindowsFeature ; RAM minimale 4 Go, recommandée 16+ Go',
            'Add-ADGroupMember ; RAM minimale 16 Go, recommandée 64 Go'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Ajouter Windows Defender → Fonctionnalité (option complémentaire).', expected: 'fonctionnalité' }],
    tests: [
      { label: 'Rôles vs fonctionnalités', stdin: 'cas:1', expected: '1=1 2=2 3=1 4=2' },
      { label: 'IP statique obligatoire', stdin: 'cas:2', expected: '3' },
      { label: 'Install-WindowsFeature et RAM', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=1 2=2 3=1 4=2', '3', '2']),
    takeaway: 'Les rôles (ADDS, DNS, DHCP, IIS, Hyper-V) et fonctionnalités (.NET, DHCP Tools, Telnet Client, BitLocker, Defender) s’ajoutent via Server Manager ou Install-WindowsFeature (NON VÉRIFIÉ), sur un serveur doté d’une IP statique complète.'
  }),

  /* ---------- 6. Autonome : sécurité, UAC, journaux et séquence TP1-TP2 ---------- */
  entry({
    id: 'ws3-c1-e9',
    position: 6,
    title: 'Analyser la sécurité UAC, les journaux eventvwr.msc et le déploiement TP1–TP2',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.roles-fonctionnalites-securite', 'concept.couches-client-serveur', 'concept.editions-licences-install', 'concept.commandes-admin'],
      format: 'Grille de synthèse : choix fermé, appariement et mise en ordre (procédure NON VÉRIFIÉE)',
      context: 'Vous intervenez sur le serveur neuf du Studio Kpalimé pour vérifier le mécanisme UAC, orienter l’audit dans eventvwr.msc et dérouler l’enchaînement des TP1 et TP2 (p. 12–15).',
      given: 'Cas 1 : définition exacte du modèle UAC (User Account Control, p. 12).\nCas 2 : quatre incidents à relier au bon journal de eventvwr.msc (p. 13, NON VÉRIFIÉ).\nCas 3 : quatre étapes extraites des TP1 et TP2 à remettre dans l’ordre d’exécution (p. 14–15, NON VÉRIFIÉ).',
      expected: 'Cas 1 : sélectionnez le rôle exact de l’UAC. Cas 2 : associez chaque incident à son journal. Cas 3 : rangez les quatre étapes du TP1 au TP2 dans l’ordre.',
      example: 'Exemple voisin (non évalué) : pour diagnostiquer un plantage d’application bureautique, on consulte le journal Application dans eventvwr.msc (p. 13, NON VÉRIFIÉ).',
      success: 'Choix UAC conforme, quatre associations de journaux exactes et séquence TP1–TP2 ordonnée.',
      hints: [
        'Relisez la section 10.2 (p. 12) pour identifier le mécanisme de confirmation utilisateur avant l’obtention de droits accrus.',
        'Les cinq journaux de la p. 13 incluent Application, Sécurité, Système, DNS Server et Directory Service (AD).',
        'Commencez par l’installation du système et sa vérification initiale (TP1), puis terminez par le paramétrage réseau (TP2).'
      ]
    },
    starter: grid('ws3-c1-e9', 'Sécurité, journaux et séquence TP1–TP2', [
      {
        label: 'Rôle exact du modèle UAC (p. 12)',
        data: ['Que garantit l’UAC (User Account Control) sur un système Windows ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Empêcher les programmes d’obtenir des privilèges élevés sans confirmation',
            'Remplacer les permissions NTFS et de partage par un seul niveau global',
            'Attribuer automatiquement une adresse IP dynamique via DHCP'
          ]
        })
      },
      {
        label: 'Orienter quatre diagnostics dans eventvwr.msc (p. 13, NON VÉRIFIÉ)',
        data: ['Reliez chaque incident à son journal dans l’observateur d’événements.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Incident d’annuaire Active Directory',
            'Erreur du service de résolution de noms DNS',
            'Événement lié aux accès et à la sécurité',
            'Alerte au niveau du système Windows'
          ],
          right: [
            'Système',
            'Sécurité',
            'Directory Service (AD)',
            'DNS Server'
          ]
        })
      },
      {
        label: 'Enchaînement chronologique TP1 puis TP2 (p. 14–15, NON VÉRIFIÉ)',
        data: ['Remettez ces quatre étapes dans leur ordre d’exécution réel.'],
        widget: 'order ' + JSON.stringify({
          items: [
            'Configurer l’IP statique IPv4 dans Local Server > Ethernet puis vérifier par ipconfig',
            'Sélectionner Desktop Experience et créer une partition de 60 Go minimum',
            'Vérifier l’installation dans Server Manager avant de passer à la configuration réseau',
            'Démarrer la VM (4 Go RAM, 2 vCPU) sur l’image ISO Windows Server'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Vérifier la connectivité finale du TP2 → ping 8.8.8.8 (NON VÉRIFIÉ).', expected: 'vérification finale' }],
    tests: [
      { label: 'Définition UAC', stdin: 'cas:1', expected: '1' },
      { label: 'Journaux eventvwr.msc', stdin: 'cas:2', expected: '1=3 2=4 3=2 4=1' },
      { label: 'Ordre TP1 puis TP2', stdin: 'cas:3', expected: '4 2 3 1' }
    ],
    solution: gridSolution(['1', '1=3 2=4 3=2 4=1', '4 2 3 1']),
    takeaway: 'La sécurité Windows repose sur NTFS + Partage, l’UAC contre l’élévation silencieuse et les 5 journaux de eventvwr.msc ; le déploiement suit l’installation (Desktop Experience, 4 Go RAM / 60 Go disque) puis l’IP statique.'
  })
];

module.exports = exercises;
