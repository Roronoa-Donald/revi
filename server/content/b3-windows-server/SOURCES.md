# Sources du cours `b3-windows-server` (Vague 2)

Support unique d'origine (archive du cours) :
`/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Windows_server/`
Enseignant : **AGOUTOCO-POKO Caleb Benaja** — *Administration Windows et Windows Server 2*, Classes : L3-IT, Année universitaire : 2025/2026.

> **Statut de vérification technique.** Aucun environnement Windows Server réel ni interpréteur PowerShell Windows (`pwsh`/WinRM/Hyper-V/ADDS) n'est disponible sur la machine hôte Linux. Par conséquent, **toute commande, cmdlet PowerShell et procédure de configuration Windows issue des supports ci-dessous est explicitement marquée `NON VÉRIFIÉE`** contre un serveur Windows réel.

## Découpage strict en 3 chapitres (1 chapitre par Module PDF)

### Chapitre 1 — Module 1 : Introduction à l'administration Windows (`Support de cours Module 1 .pdf`, 16 pages)
- **p. 1–2** : Page de titre et intitulé du Module 1.
- **p. 3–4 (§ 1.1–1.6)** : Les 6 rôles de l'administrateur système (serveurs, utilisateurs/accès, réseau, sécurité, support technique, supervision/optimisation).
- **p. 4–6 (§ 2–3)** : Panorama Windows Client (7, 8.1, 10, 11) et Windows Server (2012/2012 R2 fin support étendu 2023, 2016, 2019, 2022), 6 apports clés (ADDS, DNS/DHCP, SMB, IIS, Hyper-V, GPO), tableau comparatif Client vs Server et exemples concrets (200 employés, IIS, VM de test).
- **p. 6–7 (§ 4)** : Couches du système Windows (`explorer.exe`, Services `services.msc` dont ADDS, DHCP Server, DNS Server, `wuauserv`, Print Spooler, Noyau/Kernel, Matériel/pilotes).
- **p. 7–8 (§ 5)** : Lignes de commande essentielles : réseau (`ipconfig /all`, `ping`, `nslookup`, `tracert`, `netstat -ano`), système (`sfc /scannow`, `chkdsk`, `tasklist`, `shutdown /r`), Active Directory PowerShell (`Get-ADUser`, `New-ADUser`, `Get-ADGroup`, `Add-ADGroupMember`).
- **p. 9 (§ 6)** : Éditions (Standard : 2 VM Hyper-V, Datacenter : illimité + SDN + Storage Spaces Direct, Essentials : ≤ 25 utilisateurs) et concepts de licence (CAL, par cœur).
- **p. 10 (§ 7)** : Prérequis matériels (RAM min 4 Go / reco 16+ Go, CPU 64 bits multi-cœur, SSD, NIC Gbit), modes Desktop Experience vs Server Core, adresse IP statique (IP, masque, passerelle, DNS).
- **p. 11–13 (§ 8–10)** : Rôles vs fonctionnalités (`Server Manager` / `Install-WindowsFeature`), modèle client-serveur (DNS, Active Directory), sécurité (permissions NTFS & partage, UAC, 5 journaux `eventvwr.msc` : Application, Sécurité, Système, DNS Server, Directory Service).
- **p. 14–16 (TP1–TP6)** : TP1 Installation (Desktop Experience, 4 Go RAM, 60 Go disque, 2 vCPU), TP2 IP statique (`192.168.1.10`, `255.255.255.0`, `192.168.1.1`, `8.8.8.8`), TP3 DHCP, TP4 DNS, TP5 Partage fichiers/imprimantes, TP6 RDS.

### Chapitre 2 — Module 2 : Gestion des utilisateurs et des groupes (`Support de cours Module 2.pdf`, 20 pages)
- **p. 1–2** : Page de titre et intitulé du Module 2.
- **p. 3–4 (§ 1)** : Modèle d'identités (authentification, autorisation, administration centralisée), ADDS (base centralisée, Kerberos), 4 objets AD (User, Group, Computer, OU), règle d'or RBAC (« NE DONNEZ JAMAIS des permissions directement à un utilisateur ! »).
- **p. 4–5 (§ 2–3)** : ADUC (`sAMAccountName`, paramètres création/configuration/actions dont suppression irréversible), Domain Controllers (DC) et réplication automatique entre DC du domaine.
- **p. 5–6 (§ 4)** : Unités Organisationnelles (OU), schéma image p. 6 (`Entreprise.local` → `Utilisateurs/{Direction,RH,IT,Comptabilité}` et `Ordinateurs/{Bureaux,Laptops,Serveurs}`), 3 règles importantes (ne pas toucher Built-in et Users, ne pas créer d'OU pour les groupes, noms courts et normalisés).
- **p. 6–7 (§ 5)** : GPO (définition, liaison OU/domaine/site, ordre `L-S-D-O` : Local–Site–Domain–OU, la dernière gagne).
- **p. 8 (§ 6)** : Authentification Kerberos (défaut) vs NTLM (legacy), autorisation ACL (`DACL` permissions vs `SACL` audit), introduction AGDLP (`Accounts → Global Groups → Domain Local Groups → Permissions`).
- **p. 9–12 (§ 7–8)** : Groupes par portée (GG, DL, UG répliqués Global Catalog en mode forêt multi-domaines) et par utilisation (Security 99 % vs Distribution Exchange), stratégies AGDLP (`A→G→DL→P`) et AGUDLP (`A→G→U→DL→P`).
- **p. 12–13 (§ 9)** : Attributs avancés (`Attribute Editor` : `mail`, `telephoneNumber`, `department`, `company`, `manager`, `memberOf`, `accountExpires`, `logonWorkstations`, `scriptPath`, `profilePath`, `homeDrive`/`homeDirectory`) et onglets critiques (Account, Profile, Environment).
- **p. 13–14 (§ 10)** : Permissions NTFS standard (Full Control, Modify, Read & Execute, List folder contents, Read, Write), héritage, règle cumul Partage + NTFS = la plus restrictive des deux.
- **p. 14–16 (§ 11–12)** : GPMC, Computer vs User Configuration, filtrage par sécurité vs WMI (`Windows 10`, `RAM > 4 GB`, portable), exceptions (`No Override`, `Block Inheritance`, `Enforced`), Logon Scripts (`.BAT`, `.CMD`, `.VBS`, `.ps1`).
- **p. 17–20 (§ 13–15, TP1–TP4)** : Roaming Profile vs Folder Redirection (Documents, Bureau, Images, AppData), audit AD (`Event Viewer → Security Log`), délégation (`Delegate Control Wizard`), TPs AD/groupes/GPO/permissions/audit.

### Chapitre 3 — Module 3 : Virtualisation avec Hyper-V (`Support de cours Module 3.pdf`, 15 pages)
- **p. 1–2** : Page de titre et intitulé du Module 3.
- **p. 3–4 (§ 1)** : Définition virtualisation/hyperviseur, 3 types (serveurs : Hyper-V, ESXi, VirtualBox ; stockage : SAN, NAS, Storage Spaces, iSCSI ; réseau : switch virtuel, VLAN, NVGRE, SDN), 7 avantages.
- **p. 4–6 (§ 2)** : Hyper-V hyperviseur type 1 (Windows Server 2012/2016/2019/2022, Windows 10/11 Pro), prérequis matériel/BIOS (`Intel VT-x`/`AMD-V`, `SLAT`, 4 Go RAM min, `DEP`), installation Server Manager (7 étapes, Manage → Add Roles and Features → Role-based or feature-based → management tools + platform → switchs → redémarrer), installation PowerShell (`Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart`).
- **p. 6–7 (§ 3)** : 3 commutateurs virtuels (`External Switch`, `Internal Switch`, `Private Switch`) et chemins par défaut (`C:\ProgramData\Microsoft\Windows\Hyper-V`, `C:\Users\Public\Documents\Hyper-V`, déplacement vers `D:`).
- **p. 7–8 (§ 4)** : Création de VM (8 étapes, Gen 1 BIOS vs Gen 2 UEFI Windows 8+/Server 2012+), types VHD/VHDX (`Fixed`, `Dynamically expanding`, `Differencing`), gestion et `Dynamic Memory`.
- **p. 9–10 (§ 5)** : Checkpoints/Snapshots (OS, RAM, Disque, Config), Export (`VHDX`, fichiers de config, snapshots), Live Migration (3 prérequis : même domaine, Failover Clustering, stockage partagé SAN/iSCSI/SMB) + Storage Migration + Shared Nothing Migration, Windows Server Backup (sauvegarde à chaud, volume/dossier dédié/VHDX, planification 23h).
- **p. 11–15 (TP Exercices 1–7)** : `Systeminfo` (`Virtualization Enabled in Firmware`, `Hyper-V Requirements: Yes`), 8 Go RAM / 40 Go libres pour le TP, vSwitch `vSwitch-LAN`, VM `VM-ServerLAB` (Gen 2, 4096 Mo Dynamic Memory, VHDX dynamique 40 Go), checkpoint `Checkpoint-Avant-MAJ`, Export `D:\ExportVM` et Import `Register`.
