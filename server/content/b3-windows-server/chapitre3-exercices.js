'use strict';

/**
 * Exercices du chapitre 3 de « Windows Server B3 » (Vague 2).
 * 100 % format `analyse`, alignés sur Support de cours Module 3.pdf (p. 1–15).
 * Toute commande/procédure Hyper-V ou Windows citée est NON VÉRIFIÉE sur hôte Windows réel.
 * Identifiants : ws3-c3-e4 à ws3-c3-e9 (ws3-c3-e1..e3 archivés sans report dans aliases.js).
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');
const entry = (spec) => contractEntry(spec, 3);

const exercises = [
  /* ---------- 1. Guidé : types de virtualisation et prérequis Hyper-V ---------- */
  entry({
    id: 'ws3-c3-e4',
    position: 1,
    title: 'Classer les types de virtualisation et contrôler les prérequis Hyper-V',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.virtualisation-types', 'concept.hyperv-prerequis-install'],
      format: 'Grille d’appariement et choix fermés (Systeminfo NON VÉRIFIÉ)',
      context: 'Vous préparez un serveur physique neuf pour accueillir Hyper-V et vérifiez d’abord la classification des technologies puis les conditions matérielles et firmware (p. 3–5, 11–12).',
      given: 'Cas 1 : quatre technologies ou protocoles à rattacher aux types de virtualisation (p. 3–4).\nCas 2 : rôle de la commande Systeminfo et indicateurs attendus en TP (p. 11–12, NON VÉRIFIÉ).\nCas 3 : liste complète des options BIOS/UEFI et prérequis RAM minimal (p. 4–5).',
      expected: 'Cas 1 : associez chaque technologie au bon type de virtualisation. Cas 2 et Cas 3 : choisissez les analyses exactes.',
      example: 'Exemple voisin (non évalué) : VMware ESXi et VirtualBox appartiennent à la virtualisation de serveurs décrite au début du § 1.2 (p. 3).',
      success: 'Quatre appariements exacts au cas 1 et deux choix exacts aux cas 2 et 3.',
      hints: [
        'Relisez la section 1.2 (p. 3–4) et le § 1.3 pour classer chaque proposition entre serveurs, stockage, réseau et avantages généraux.',
        'Consultez l’exercice 1 du TP (p. 11–12) pour repérer les lignes attendues après avoir lancé Systeminfo.',
        'Croisez les conditions matérielles minimales (§ 2.1.1) et les options firmware (§ 2.1.2) aux pages 4–5.'
      ]
    },
    starter: grid('ws3-c3-e4', 'Types de virtualisation et prérequis Hyper-V', [
      {
        label: 'Associer technologies et types de virtualisation (p. 3–4)',
        data: ['Reliez chaque technologie de gauche à sa catégorie exacte à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Hyper-V (hyperviseur de type 1)',
            'SAN / NAS / Storage Spaces / iSCSI',
            'VLAN / NVGRE / SDN',
            'Avantage : isolation des VM et haute disponibilité (failover)'
          ],
          right: [
            'Virtualisation réseau',
            'Virtualisation du stockage',
            'Bénéfice de la virtualisation',
            'Virtualisation de serveurs'
          ]
        })
      },
      {
        label: 'Vérification des prérequis via Systeminfo (p. 11–12, NON VÉRIFIÉ)',
        data: ['Quelles deux indications confirment la compatibilité Hyper-V lors de l’exercice 1 du TP ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Services Windows: Stopped et Security Log: Empty',
            'Virtualization Enabled in Firmware et Hyper-V Requirements: Yes',
            'ADUC: Disabled et DHCP Server: Offline'
          ]
        })
      },
      {
        label: 'Prérequis matériel et BIOS/UEFI complets (p. 4–5)',
        data: ['Quelle combinaison respecte intégralement le § 2.1 pour installer Hyper-V ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Intel VT-x/AMD-V, SLAT, 4 Go RAM minimum et activation DEP dans le BIOS/UEFI',
            'Processeur sans SLAT, 2 Go RAM minimum et désactivation de la virtualisation matérielle',
            'Carte réseau sans DEP et 512 Mo RAM sur Windows 7 client'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Outil iSCSI ou NAS → Virtualisation du stockage.', expected: 'virtualisation du stockage' }],
    tests: [
      { label: 'Types de virtualisation', stdin: 'cas:1', expected: '1=4 2=2 3=1 4=3' },
      { label: 'Contrôle Systeminfo TP Ex 1', stdin: 'cas:2', expected: '2' },
      { label: 'Prérequis matériel et BIOS/UEFI', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=4 2=2 3=1 4=3', '2', '1']),
    takeaway: 'La virtualisation recouvre serveurs, stockage (SAN/NAS/Storage Spaces/iSCSI) et réseau (VLAN/NVGRE/SDN) ; Hyper-V (type 1) exige VT-x/AMD-V, SLAT, DEP et 4 Go RAM min (vérifiés par Systeminfo, NON VÉRIFIÉ).'
  }),

  /* ---------- 2. Guidé : commutateurs virtuels et chemins par défaut ---------- */
  entry({
    id: 'ws3-c3-e5',
    position: 2,
    title: 'Choisir les commutateurs virtuels et localiser les chemins Hyper-V',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.vswitch-chemins'],
      format: 'Grille d’appariement et choix fermés (Hyper-V Manager NON VÉRIFIÉ)',
      context: 'Sur votre hôte Hyper-V, vous devez relier trois environnements réseau aux bons commutateurs virtuels et vérifier les chemins de stockage par défaut (p. 6–7, 13).',
      given: 'Cas 1 : trois scénarios réseau à relier aux commutateurs virtuels Hyper-V et au bon chemin sur D: (p. 6–7).\nCas 2 : emplacement par défaut des fichiers de configuration des VM dans Hyper-V Manager (p. 7, NON VÉRIFIÉ).\nCas 3 : emplacement par défaut des disques virtuels VHDX dans Hyper-V Manager (p. 7, NON VÉRIFIÉ).',
      expected: 'Cas 1 : associez chaque besoin au switch ou disque adapté. Cas 2 et Cas 3 : sélectionnez le chemin exact du support.',
      example: 'Exemple voisin (non évalué) : dans l’exercice 3 du TP (p. 13), vSwitch-LAN est un External Switch associé à la carte physique pour donner Internet à la VM.',
      success: 'Quatre appariements exacts au cas 1 et deux chemins exacts aux cas 2 et 3.',
      hints: [
        'Relisez la section 3.1 (p. 6) en comparant la portée d’accès autorisée par chacun des trois commutateurs virtuels.',
        'Consultez la section 3.2 (p. 7) pour repérer lequel des deux chemins par défaut sous C: reçoit les fichiers VM et lequel reçoit les disques VHDX.'
      ]
    },
    starter: grid('ws3-c3-e5', 'Virtual Switch et chemins par défaut', [
      {
        label: 'Associer scénarios réseau et stockage Hyper-V (p. 6–7)',
        data: ['Reliez chaque besoin à sa solution exacte.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Donner Internet et l’accès au réseau physique aux VM',
            'Faire communiquer les VM avec le serveur hôte uniquement',
            'Isoler des VM qui ne dialoguent qu’entre elles sans l’hôte',
            'Volume vers lequel on déplace souvent les VM/VHDX en entreprise'
          ],
          right: [
            'Internal Switch',
            'Disque DATA (D:)',
            'External Switch',
            'Private Switch'
          ]
        })
      },
      {
        label: 'Chemin par défaut des fichiers VM (p. 7, NON VÉRIFIÉ)',
        data: ['Où Hyper-V Manager enregistre-t-il par défaut les fichiers de configuration des VM ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'C:\\Users\\Public\\Documents\\Hyper-V',
            'C:\\ProgramData\\Microsoft\\Windows\\Hyper-V',
            'D:\\ExportVM\\Hyper-V'
          ]
        })
      },
      {
        label: 'Chemin par défaut des disques VHDX (p. 7, NON VÉRIFIÉ)',
        data: ['Où Hyper-V Manager enregistre-t-il par défaut les disques virtuels VHDX ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'C:\\ProgramData\\Microsoft\\Windows\\Hyper-V',
            'C:\\Windows\\System32\\VHDX',
            'C:\\Users\\Public\\Documents\\Hyper-V'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Switch le plus utilisé en production → External Switch.', expected: 'External Switch' }],
    tests: [
      { label: 'Virtual Switch et DATA (D:)', stdin: 'cas:1', expected: '1=3 2=1 3=4 4=2' },
      { label: 'Chemin fichiers VM', stdin: 'cas:2', expected: '2' },
      { label: 'Chemin disques VHDX', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1=3 2=1 3=4 4=2', '2', '3']),
    takeaway: 'Hyper-V distingue External (réseau physique), Internal (VM↔HOST) et Private (VM↔VM) ; par défaut les VM sont dans C:\\ProgramData\\Microsoft\\Windows\\Hyper-V et les VHDX dans C:\\Users\\Public\\Documents\\Hyper-V (souvent déplacés sur DATA D:).'
  }),

  /* ---------- 3. Semi-guidé : Gen 1/Gen 2, disques VHDX et Dynamic Memory ---------- */
  entry({
    id: 'ws3-c3-e6',
    position: 3,
    title: 'Configurer la génération de VM, les types VHDX et la mémoire dynamique',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.vm-disques-memoire'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Vous créez plusieurs machines virtuelles dans Hyper-V Manager et devez adapter la génération matérielle, le format de disque et l’allocation RAM (p. 7–8, 13–14).',
      given: 'Cas 1 : quatre réglages de VM (Gen 1, Gen 2, Dynamic Memory et disques VHD/VHDX) à relier à leur définition exacte (p. 7–8).\nCas 2 : comparaison entre disque Fixed et Dynamically expanding (p. 8).\nCas 3 : paramètres exacts de la VM « VM-ServerLAB » dans l’exercice 4 du TP (p. 13–14, NON VÉRIFIÉ).',
      expected: 'Cas 1 : associez chaque réglage à sa définition. Cas 2 et Cas 3 : choisissez les réponses exactes.',
      example: 'Exemple voisin (non évalué) : l’exercice 6 du TP ajuste ensuite la RAM de la VM de 4 Go à 6 Go et lui affecte 2 vCPU (p. 14).',
      success: 'Quatre appariements justes au cas 1 et deux choix conformes aux cas 2 et 3.',
      hints: [
        'Vérifiez au § 4.1 (p. 7) quelle génération s’appuie sur BIOS et quelle génération s’appuie sur UEFI.',
        'Dans le tableau du § 4.2 (p. 8), opposez l’allocation immédiate (plus rapide) à l’agrandissement progressif (économie d’espace) et au lien parent + enfant.',
        'Relisez les étapes 2 à 6 de l’exercice 4 du TP (p. 13–14).'
      ]
    },
    starter: grid('ws3-c3-e6', 'Générations VM, disques VHDX et Dynamic Memory', [
      {
        label: 'Associer chaque option Hyper-V à sa propriété (p. 7–8)',
        data: ['Reliez chaque paramètre de gauche à sa description exacte.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Génération 1 (Gen 1)',
            'Génération 2 (Gen 2)',
            'Disque Differencing',
            'Dynamic Memory'
          ],
          right: [
            'UEFI pour Windows 8+ / Server 2012+',
            'Snapshot modifié reposant sur parent + enfant',
            'Augmente ou réduit la RAM selon la charge',
            'BIOS pour anciens systèmes d’exploitation'
          ]
        })
      },
      {
        label: 'Arbitrage entre disque Fixed et Dynamically expanding (p. 8)',
        data: ['Quelle distinction exacte établit le tableau du § 4.2 entre Fixed et Dynamically expanding ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Fixed alloue tout l’espace dès la création (plus rapide) ; Dynamically expanding s’agrandit selon l’usage (économise l’espace)',
            'Fixed économise l’espace disque à la création ; Dynamically expanding alloue tout dès le départ',
            'Fixed fonctionne uniquement avec Gen 1 et Dynamically expanding uniquement avec Private Switch'
          ]
        })
      },
      {
        label: 'Spécifications de VM-ServerLAB dans le TP Ex. 4 (p. 13–14, NON VÉRIFIÉ)',
        data: ['Quel jeu de paramètres correspond exactement à la création de VM-ServerLAB en TP ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Generation 1, 2048 Mo statique, Private Switch, VHD Fixed 20 Go',
            'Generation 2, 4096 Mo avec mémoire dynamique, vSwitch-LAN, VHDX dynamique de 40 Go',
            'Generation 2, 16384 Mo fixe, Internal Switch, VHDX Differencing de 80 Go'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Démarrer/arrêter, pause, checkpoints, export/import → opérations de gestion des VM (§ 4.3).', expected: 'gestion VM' }],
    tests: [
      { label: 'Gen 1, Gen 2, Differencing, Dynamic Memory', stdin: 'cas:1', expected: '1=4 2=1 3=2 4=3' },
      { label: 'Fixed vs Dynamically expanding', stdin: 'cas:2', expected: '1' },
      { label: 'Paramètres VM-ServerLAB TP Ex 4', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=4 2=1 3=2 4=3', '1', '2']),
    takeaway: 'Gen 1 (BIOS) vise les vieux OS et Gen 2 (UEFI) Windows 8+/Server 2012+ ; Fixed préalloue pour la vitesse, Dynamically expanding économise l’espace, Differencing lie parent et enfant, et Dynamic Memory adapte la RAM à la charge.'
  }),

  /* ---------- 4. Semi-guidé : séquence d'installation et création VM ---------- */
  entry({
    id: 'ws3-c3-e7',
    position: 4,
    title: 'Ordonner l’installation d’Hyper-V et la création d’une VM (NON VÉRIFIÉ)',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.hyperv-prerequis-install', 'concept.vm-disques-memoire'],
      format: 'Grille de mise en ordre et choix fermé (procédure NON VÉRIFIÉE)',
      context: 'Avant de déployer un serveur de virtualisation en mode mixte graphique et PowerShell, vous reconstituez l’ordre exact des assistants Server Manager et Hyper-V Manager (p. 5–8).',
      given: 'Cas 1 : quatre phases extraites de l’installation d’Hyper-V via Server Manager (p. 5–6, NON VÉRIFIÉ).\nCas 2 : commande PowerShell rapide pour installer le rôle Hyper-V avec outils et redémarrage (p. 6, NON VÉRIFIÉ).\nCas 3 : quatre phases extraites de l’assistant de création de VM (p. 7–8, NON VÉRIFIÉ).',
      expected: 'Ordonnez les quatre étapes dans chaque assistant (cas 1 et 3) et choisissez la cmdlet PowerShell exacte au cas 2.',
      example: 'Exemple voisin (non évalué) : dans l’assistant Add Roles and Features, l’ajout de Hyper-V management tools accompagne toujours Hyper-V platform avant de choisir les cartes réseau (p. 5–6).',
      success: 'Deux séquences ordonnées exactes (cas 1 et cas 3) et commande PowerShell exacte au cas 2.',
      hints: [
        'Reprenez les 7 étapes du § 2.2 (p. 5–6) dans Server Manager depuis l’ajout de rôle jusqu’à l’achèvement de l’assistant.',
        'Pour PowerShell (p. 6) : vérifiez le nom exact de la cmdlet d’installation de rôle ainsi que ses options d’outils et de redémarrage.',
        'Consultez les 8 étapes du § 4.1 (p. 7–8) dans Hyper-V Manager pour situer l’identité de la VM, ses ressources, son stockage/ISO et le lancement.'
      ]
    },
    starter: grid('ws3-c3-e7', 'Installation Hyper-V et création de VM', [
      {
        label: 'Ordonner l’installation d’Hyper-V dans Server Manager (p. 5–6, NON VÉRIFIÉ)',
        data: ['Placez ces quatre étapes dans leur ordre chronologique d’exécution.'],
        widget: 'order ' + JSON.stringify({
          items: [
            'Ajouter Hyper-V management tools et Hyper-V platform, puis choisir les cartes réseau des switchs',
            'Terminer l’assistant et redémarrer le serveur',
            'Ouvrir Server Manager puis aller dans Manage → Add Roles and Features',
            'Sélectionner Role-based or feature-based puis cocher Hyper-V'
          ]
        })
      },
      {
        label: 'Commande PowerShell d’installation rapide d’Hyper-V (p. 6, NON VÉRIFIÉ)',
        data: ['Quelle ligne PowerShell du § 2.3 installe Hyper-V avec ses outils de gestion et redémarre le serveur ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'New-ADUser -Name Hyper-V -IncludeManagementTools -Restart',
            'Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart',
            'Get-ADGroup -Name Hyper-V -Platform -Restart'
          ]
        })
      },
      {
        label: 'Ordonner les étapes de création d’une VM dans Hyper-V Manager (p. 7–8, NON VÉRIFIÉ)',
        data: ['Placez ces quatre jalons de l’assistant dans leur ordre exact.'],
        widget: 'order ' + JSON.stringify({
          items: [
            'Créer le disque virtuel VHDX puis sélectionner l’image ISO d’installation',
            'Définir la mémoire (RAM) puis choisir le type de switch virtuel',
            'Cliquer sur New → Virtual Machine, nommer la VM et choisir Gen 1 ou Gen 2',
            'Lancer la VM et effectuer l’installation classique de l’OS'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Avant d’installer Hyper-V sur l’hôte physique → vérifier les prérequis du § 2.1 (p. 4–5).', expected: 'prérequis matériel' }],
    tests: [
      { label: 'Ordre install Hyper-V Server Manager', stdin: 'cas:1', expected: '3 4 1 2' },
      { label: 'Cmdlet PowerShell Hyper-V', stdin: 'cas:2', expected: '2' },
      { label: 'Ordre création VM', stdin: 'cas:3', expected: '3 2 1 4' }
    ],
    solution: gridSolution(['3 4 1 2', '2', '3 2 1 4']),
    takeaway: 'L’installation d’Hyper-V (Server Manager ou Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart) exige un redémarrage avant de créer des VM (Nom/Gen → RAM/Switch → VHDX/ISO → Lancement) — procédures NON VÉRIFIÉES sans hôte Windows.'
  }),

  /* ---------- 5. Semi-guidé : migrations et contenu d'export ---------- */
  entry({
    id: 'ws3-c3-e8',
    position: 5,
    title: 'Arbitrer les migrations de VM (Live, Storage, Shared Nothing) et l’exportation',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.checkpoints-migration-backup'],
      format: 'Grille d’appariement et choix fermés',
      context: 'Vous exploitez un parc de plusieurs hôtes Hyper-V et devez déplacer des VM selon les infrastructures disponibles tout en maîtrisant le contenu d’un export (p. 9–10).',
      given: 'Cas 1 : les trois types de migration définis en page 10 et l’exportation en page 9.\nCas 2 : les trois conditions préalables requises pour une Live Migration classique (p. 9–10).\nCas 3 : les trois éléments contenus dans le dossier obtenu lors d’une exportation de VM (p. 9).',
      expected: 'Cas 1 : associez chaque mode à son objet exact. Cas 2 et Cas 3 : sélectionnez les réponses complètes conformes au support.',
      example: 'Exemple voisin (non évalué) : Hyper-V autorise aussi l’exportation et l’importation manuelles d’une VM lorsqu’aucune migration en ligne n’est planifiée (p. 8–9, NON VÉRIFIÉ).',
      success: 'Quatre appariements justes au cas 1 et deux sélections exactes aux cas 2 et 3.',
      hints: [
        'Relisez la section 5.3 (p. 9–10) pour distinguer le déplacement d’une VM active, le déplacement des seuls disques et l’absence de baie commune.',
        'Vérifiez au haut du § 5.3 (p. 9–10) les trois exigences d’annuaire, de cluster et de stockage posées pour la Live Migration.',
        'Vérifiez les trois puces du § 5.2 (p. 9) sur ce que contient le dossier exporté.'
      ]
    },
    starter: grid('ws3-c3-e8', 'Migrations et exportation Hyper-V', [
      {
        label: 'Associer chaque opération à son périmètre exact (p. 9–10)',
        data: ['Reliez chaque opération de gauche à sa définition dans le support.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Live Migration',
            'Storage Migration',
            'Shared Nothing Migration',
            'Exportation d’une VM'
          ],
          right: [
            'Déplace les disques virtuels',
            'Obtient un dossier complet prêt à être réimporté',
            'Migre entre deux serveurs sans stockage partagé',
            'Déplace une VM en fonctionnement (cluster + stockage partagé)'
          ]
        })
      },
      {
        label: 'Trois prérequis obligatoires de la Live Migration (p. 9–10)',
        data: ['Quelles trois conditions doivent être réunies pour disposer de la Live Migration classique ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Serveurs en groupe de travail isolé, Private Switch et disques Differencing',
            'Serveurs membres du même domaine, Hyper-V avec Failover Clustering et stockage partagé (SAN/iSCSI/SMB)',
            'Serveurs sur deux domaines non reliés, BIOS Gen 1 et disque local C: uniquement'
          ]
        })
      },
      {
        label: 'Contenu exact d’un dossier d’exportation de VM (p. 9)',
        data: ['D’après le § 5.2, que contient le dossier produit lors de l’exportation d’une VM ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'VHDX, fichiers de configuration et snapshots',
            'Uniquement le journal Security Log et les pilotes réseau',
            'Uniquement l’image ISO du système d’exploitation hôte'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Réimporter un export sur un hôte en TP → Import Virtual Machine → Register (NON VÉRIFIÉ).', expected: 'Register' }],
    tests: [
      { label: 'Types de migration et export', stdin: 'cas:1', expected: '1=4 2=1 3=3 4=2' },
      { label: 'Prérequis Live Migration', stdin: 'cas:2', expected: '2' },
      { label: 'Contenu export VM', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['1=4 2=1 3=3 4=2', '2', '1']),
    takeaway: 'Live Migration requiert même domaine, Failover Clustering et stockage partagé (SAN/iSCSI/SMB), Storage Migration déplace les disques, Shared Nothing opère sans stockage partagé, et l’export rassemble VHDX, configuration et snapshots.'
  }),

  /* ---------- 6. Autonome : checkpoints, réimport TP et sauvegarde à chaud ---------- */
  entry({
    id: 'ws3-c3-e9',
    position: 6,
    title: 'Exploiter checkpoints, export/import Register et Windows Server Backup (NON VÉRIFIÉ)',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.checkpoints-migration-backup'],
      format: 'Grille de mise en ordre et choix fermés (procédures NON VÉRIFIÉES)',
      context: 'Vous appliquez les procédures complètes de protection et de réinstallation de VM vues en fin de module et aux exercices 6–7 du TP (p. 9–10, 14–15).',
      given: 'Cas 1 : scénario Checkpoint-Avant-MAJ de l’exercice 6 du TP (p. 9, 14, NON VÉRIFIÉ).\nCas 2 : ordre chronologique de réimportation via D:\\ExportVM dans l’exercice 7 du TP (p. 14–15, NON VÉRIFIÉ).\nCas 3 : ordre de mise en œuvre de la sauvegarde à chaud avec Windows Server Backup (p. 10, NON VÉRIFIÉ).',
      expected: 'Cas 1 : sélectionnez l’effet exact du Checkpoint. Cas 2 et Cas 3 : rangez les étapes dans leur ordre exact.',
      example: 'Exemple voisin (non évalué) : l’exercice 6 du TP utilise un Checkpoint avant d’installer une application simple comme .NET ou un rôle afin de revenir proprement en arrière (p. 14).',
      success: 'Effet exact du Checkpoint au cas 1 et deux séquences ordonnées exactes aux cas 2 et 3.',
      hints: [
        'Pour le cas 1, souvenez-vous qu’un Checkpoint capture OS, RAM, disque et configuration à l’instant de la prise (p. 9, 14).',
        'Relisez les trois étapes numérotées de l’exercice 7 du TP (p. 14–15) autour de D:\\ExportVM et de l’option Register.',
        'Relisez les trois étapes numérotées du § 5.4 (p. 10) consacré à Windows Server Backup.'
      ]
    },
    starter: grid('ws3-c3-e9', 'Checkpoints, Export/Import et Windows Server Backup', [
      {
        label: 'Restauration de Checkpoint-Avant-MAJ dans le TP Ex. 6 (p. 9, 14, NON VÉRIFIÉ)',
        data: ['Après avoir pris Checkpoint-Avant-MAJ, installé une application puis restauré le checkpoint, que constatez-vous ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'L’application installée après le checkpoint disparaît car la VM revient à l’état OS/RAM/disque/config capturé',
            'L’application reste installée mais la VM perd définitivement sa carte réseau vSwitch-LAN',
            'Le checkpoint supprime uniquement le fichier de configuration sans restaurer le disque'
          ]
        })
      },
      {
        label: 'Ordonner la procédure d’export et réimport de VM du TP Ex. 7 (p. 14–15, NON VÉRIFIÉ)',
        data: ['Placez ces trois actions dans l’ordre de l’exercice 7 du TP.'],
        widget: 'order ' + JSON.stringify({
          items: [
            'Réimporter la VM via Import Virtual Machine → Register',
            'Faire un Export de la VM dans D:\\ExportVM',
            'Supprimer la VM d’Hyper-V Manager'
          ]
        })
      },
      {
        label: 'Ordonner la sauvegarde à chaud avec Windows Server Backup (p. 10, NON VÉRIFIÉ)',
        data: ['Placez les trois étapes du § 5.4 dans l’ordre exact.'],
        widget: 'order ' + JSON.stringify({
          items: [
            'Programmer la tâche (ex. tous les jours à 23h)',
            'Installer Windows Server Backup',
            'Définir un plan (Volume, Dossier dédié Hyper-V, VHDX)'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Sauvegarde de VM en fonctionnement sans interruption planifiée → sauvegarde à chaud via Windows Server Backup (NON VÉRIFIÉE).', expected: 'sauvegarde à chaud' }],
    tests: [
      { label: 'Restauration Checkpoint TP Ex 6', stdin: 'cas:1', expected: '1' },
      { label: 'Ordre Export/Suppr/Register TP Ex 7', stdin: 'cas:2', expected: '2 3 1' },
      { label: 'Ordre Windows Server Backup', stdin: 'cas:3', expected: '2 3 1' }
    ],
    solution: gridSolution(['1', '2 3 1', '2 3 1']),
    takeaway: 'Le Checkpoint restaure OS, RAM, disque et configuration ; l’export D:\\ExportVM se réimporte par Register ; Windows Server Backup réalise la sauvegarde à chaud en installant l’outil, définissant le plan (Volume/dossier Hyper-V/VHDX) et programmant la tâche (NON VÉRIFIÉ).'
  })
];

module.exports = exercises;
