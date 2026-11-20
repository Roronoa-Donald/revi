# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-windows-server` — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-windows-server`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SECTION 6: SOURCE_DOCUMENT_ALIGNMENT

### 6.1 Supports Originaux Inspectés
Le dossier `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Windows_server/` (et son doublon exact `Windows_server.zip`) contient **3 supports PDF** rédigés par **M. AGOUTOCO-POKO Caleb Benaja** pour la classe **L3-IT** (*Administration Windows et Windows Server 2*) :
1. **`Support de cours Module 1 .pdf` (315 325 octets, 16 pages)** :
   - **Théorie (p.1–13)** : Rôles de l'administrateur système (p.3–4), versions et éditions de Windows Server : Essentials, Standard, Datacenter (p.5–9), choix du matériel (p.10), rôles et fonctionnalités : AD DS, DNS, DHCP, IIS, Hyper-V, File Services (p.11), modèle client-serveur (p.12), outils d'administration (`Server Manager`, `MMC`, `PowerShell`, `Windows Admin Center`, `eventvwr.msc` : journaux Application, Sécurité, Système, Setup) et commandes réseau (`ipconfig /all`, `ping`, `tracert`, `nslookup`, `netstat -an`).
   - **Travaux Pratiques (p.14–16 — 6 TP)** :
     - *TP1* : Installation de Windows Server (Desktop Experience, 4 Go RAM, 60 Go disque, 2 vCPU).
     - *TP2* : Configuration IP statique (`192.168.1.10/24`, passerelle `192.168.1.1`, DNS `8.8.8.8`).
     - *TP3* : Installer et configurer un serveur DHCP (plage + réservation).
     - *TP4* : Installer et configurer un serveur DNS (zone directe + zone inverse + enregistrement A).
     - *TP5* : Partage de fichiers et d'imprimante réseau.
     - *TP6* : Installer Remote Desktop Services (RDS) et tester la connexion Bureau à distance.
2. **`Support de cours Module 2.pdf` (481 711 octets, 20 pages)** :
   - **Théorie (p.1–18)** : Modèle d'identités (comptes locaux SAM vs comptes de domaine AD, SID, UPN, SamAccountName), comptes d'ordinateurs et de services (`gMSA`), structure des OU, authentification Kerberos vs NTLM, groupes Global / Domaine Local / Universel, méthodes **AGDLP** et **AGUDLP** (*« NE DONNEZ JAMAIS des permissions directement à un utilisateur ! »*, p.4 & p.12), GPO (ordre LSDOU, filtres WMI ex. `Version OS = Windows 10`, `RAM > 4 GB`), scripts de logon et redirection de dossiers, audit AD.
   - **Travaux Pratiques (p.19–20 — 5 TP)** :
     - *TP1* : Déployer un environnement Active Directory (rôles AD DS et DNS).
     - *TP2* : Créer `Utilisateur1`, `Utilisateur2` et le groupe `GroupeIT`.
     - *TP3* : Créer une GPO désactivant le Panneau de configuration sur une OU.
     - *TP4 (1)* : Dossier partagé avec `Modify` pour `GroupeIT` et `Read Only` pour `Utilisateur1`.
     - *TP4 (2)* : Activer l'audit des modifications AD, créer/supprimer un utilisateur et lire les journaux de sécurité.
3. **`Support de cours Module 3.pdf` (506 608 octets, 15 pages)** :
   - **Théorie (p.1–10)** : Définition de la virtualisation, Hyper-V (Type 1), prérequis matériels (SLAT, VT-x/AMD-V), switchs virtuels (Externe, Interne, Privé), VM Génération 1 vs Génération 2, disques VHD vs VHDX (Fixe, Dynamique, Différenciation), Checkpoints (Standard vs Production), Live Migration et Failover Clustering.
   - **Travaux Pratiques (p.11–15 — 5 Exercices de TP)** :
     - *Exercice 1* : Vérifier les prérequis Hyper-V avec `systeminfo` (`Virtualization Enabled in Firmware`).
     - *Exercice 2* : Installer le rôle Hyper-V via Server Manager ou PowerShell (`Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart`).
     - *Exercice 3* : Créer un commutateur virtuel Externe (`vSwitch-Externe`) et un Privé (`vSwitch-Prive`).
     - *Exercice 4* : Créer une VM (`VM-WS2022`, Gen 2, 2048 Mo RAM, 2 vCPU, disque 40 Go).
     - *Exercice 5* : Créer un checkpoint (`Avant_Config`), modifier la VM, restaurer le checkpoint, puis exporter/supprimer/réimporter la VM.

### 6.2 Fidélité et Écarts (`SRC-C16-02`)
1. **Excellente couverture conceptuelle** : Toutes les notions théoriques des Modules 1, 2 et 3 de M. Caleb AGOUTOCO-POKO (éditions, DHCP/DNS, SID, AGDLP/AGUDLP, Kerberos, OU, GPO LSDOU, WMI, audit AD, Hyper-V Gen 1/2, vSwitches, VHDX, Checkpoints, Failover Clustering) sont intégrées et approfondies avec rigueur dans les 6 chapitres de `b3-windows-server`.
2. **Quelques notions mineures du support omises ou peu développées** : Les **comptes de service gérés de groupe (`gMSA`)** (Module 2), le rôle **Remote Desktop Services (RDS)** (Module 1 TP6) et la vérification `systeminfo` / `Install-WindowsFeature -Name Hyper-V` (Module 3 Ex.1–2) sont absents des exercices.
3. **Transformation des 16 manipulations TP en questions d'analyse statique** : Si les scénarios des exercices (`ws3-c1-e1` DHCP, `ws3-c1-e2` DNS, `ws3-c2-e1` AGDLP, `ws3-c2-e3` Audit AD, `ws3-c3-e1..3` GPO, `ws3-c4-e1..2` permissions, `ws3-c5-e1..3` vSwitch/RAM/Checkpoints) reflètent bien la logique des TP des Modules 1 à 3, l'absence d'exercices demandant de rédiger les commandes CLI/PowerShell du support (`ipconfig /all`, `gpupdate /force`, `gpresult /r`, `systeminfo`, `Install-WindowsFeature`, `New-ADUser`) prive l'étudiant B3 de l'entraînement syntaxique attendu.
