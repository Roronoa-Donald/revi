# Audit du cours : rd_winserver — Windows Server B2 (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `rd_winserver`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Sauvegarde des données (`server/content/rd_winserver/chapitre1.js:1-171`)
- **A. Intro (`situation`, `objectives`)** : `L16-26`. Bonne accroche (erreur humaine, disque, rançongiciel) et 4 objectifs clairs (3 types de sauvegarde, règle 3-2-1, étapes d’un plan, PCA/PRA).
- **B. Explication** : `L28-110`.
  - **Encart PowerShell (`L30-32`)** : `"Prérequis intégré : Initiation à la syntaxe des cmdlets PowerShell pour les ateliers"`. Explique `Verbe-Nom`, `$seuil = [int][Console]::ReadLine()` et `Write-Output "Texte : $valeur"`. **Double défaut** : (1) utilise `[Console]::ReadLine()` au lieu de `[Console]::In.ReadLine()` employé dans tous les exercices et corrigés ; (2) n’explique ni les boucles `for`, ni les conditions `if`, ni `-and/-eq/-ge` exigés par les 3 exercices du chapitre même !
  - **Contenu sauvegarde (`L34-109`)** : explique clairement complète, incrémentielle et différentielle + tableau comparatif (`L69-77`), règle 3-2-1 (plus moderne `3-2-1-1-0` `L94-103`), 4 étapes d’un plan, PCA vs PRA.
- **C. Exemples** : `L60, L79-80, L88-90`. Clairs mais aucun exemple concret de commande `wbadmin` ou de planification réelle Windows Server (reporté à Ch6).
- **D. Mémorisation** : `L123-171`. Complète (`pitfalls`, `method`, `summary`, `checklist`, `notions`, `flashcards`). **Coquille grave à `L149`** : `'Je distinguez les trois types sans hésiter.'` ; **faute de tutoiement/vouvoiement à `L160`** : `'passe à la haute disponibilité'` après `'Reprenez'` (`L157`) et `'Entraînez-vous'` (`L158`). Manque d’accents dans les flashcards `L165-166` (`Incrementielle`, `Differentielle`).
- **E. Vérification / QCM** : `L112-120` (8 QCM, tous à **3 options**). Distribution `[3, 3, 2]`, `4/8` biais option la plus longue. **Faute d’orthographe à `L114`** (`'Une incrementalielle'`), accents absents à `L113, L115-117` (`Differentielle`, `Incrementielle`, `Complete`). Aucun QCM sur la syntaxe PowerShell ni sur la règle `3-2-1-1-0`.
- **Verdict chapitre** : **Clair sur les concepts de sauvegarde, mais défaillant sur le prérequis PowerShell des exercices et entaché de coquilles (`incrementalielle`, `Je distinguez`, tutoiement `passe`).**

### Chapitre 2 — Haute disponibilité (`server/content/rd_winserver/chapitre2.js:1-154`)
- **A. Intro** : `L16-26`. Claire et réaliste (banque, hôpital, e-commerce).
- **B. Explication** : `L28-93`.
  - Couvre HA vs sauvegarde (`L38-41`), les 3 piliers (redondance, failover, supervision `L45-64`), tableau SLA (`L70-75`) : le tableau **corrige heureusement l’erreur mathématique de la source PPTX** (`99,99 %` → `52 min 34 s` au lieu de `4,38 h` dans le PPTX source).
  - Section `La HA virtualisée` (`L81-92`) cite Proxmox et VMware vSphere (sans Hyper-V Failover Clustering pourtant au cœur de Windows Server !). L’histoire `Histoire HAUTE DISPONIBILITE.pdf` (TechNova) présente dans les archives n’est pas exploitée.
- **C. Exemples** : `L48-55` (deux serveurs web, load balancer, Zabbix/Nagios). Clairs mais conceptuels.
- **D. Mémorisation** : `L106-154`. **Mélange tu/vous dans `bands` (`L140-143`)** : `'Revois les trois piliers'` (tu), `'Entraînez-vous'` (vous), `'enchaîne sur le clustering'` (tu).
- **E. Vérification / QCM** : `L95-104` (8 QCM, tous à 3 options). Distribution `[2, 2, 4]`, **5/8 (`62,5 %`) biais d’option longue**.
- **Verdict chapitre** : **Pédagogiquement lisible, SLA mathématiquement corrigés, mais niveau purement généraliste (aucun outil Windows Failover Cluster) et incohérence de registre `Revois/enchaîne/Entraînez-vous`.**

### Chapitre 3 — Clustering (`server/content/rd_winserver/chapitre3.js:1-158`)
- **A. Intro** : `L16-26`. Bonne introduction (plusieurs machines agissant comme un seul système).
- **B. Explication** : `L28-97`.
  - Explique quorum (`L43-47`), active-passive vs active-active (`L50-62`), load balancing vs failover cluster (`L64-77`), grid cluster et tableau récapitulatif (`L79-90`).
  - Manque total de mise en contexte Windows Server Failover Clustering (WSFC : témoin de disque / partage de fichiers / Cloud Witness, CSV — Cluster Shared Volumes, `Get-ClusterNode`, `Get-ClusterQuorum` alors que ces cmdlets sont cités dans les énoncés des exercices Ch2 et Ch3 !).
- **C. Exemples** : `L54-62, L68-71, L82`. Exemples e-commerce, SQL Server sur SAN, calcul scientifique.
- **D. Mémorisation** : `L110-158`. **Coquille grammaticale à `L137`** : `'Je distinguez les cinq types de clusters.'` ; **tutoiement à `L147`** (`'enchaîne sur la maintenance'`) après `'Reprenez'`/`'Entraînez-vous'`.
- **E. Vérification / QCM** : `L99-108` (8 QCM, tous à 3 options). Distribution `[3, 3, 2]`, **`6/8` (`75 %`) biais option longue** (ex. `L103` `'Sous-utilisation du nœud passif'` vs `'Aucune tolérance'`/`'Trop rapide'`).
- **Verdict chapitre** : **Clair comme fiche d’architecture distribuée, mais déconnecté de Windows Server (WSFC) et abîmé par `Je distinguez` + biais QCM 75 %.**

### Chapitre 4 — Maintenance de Windows Server (`server/content/rd_winserver/chapitre4.js:1-157`)
- **A. Intro** : `L16-26`. Claire (préventive, corrective, évolutive).
- **B. Explication** : `L28-96`.
  - Outils cités (`L50-55`) : Task Manager, Resource Monitor, Performance Monitor, Disk Management, `netstat`, `ping`, Wireshark, Event Viewer. Bonne mise en garde avant mise à jour (`L40-44`).
  - **ERREUR / LACUNE DANS LE TABLEAU DE TEMPÉRATURE (`L65-70`)** :
    - `Normal : 30 – 60 °C` (`L66`)
    - `Chaud : 60 – 80 °C` (`L67`) — **chevauchement ambigu à `60 °C`** !
    - `Danger : > 85 °C` (`L68`) — **trou complet entre `80 °C` et `85 °C`** (les températures 81–84 °C ne sont dans aucune catégorie !)
    - `Critique : > 95 °C` (`L69`) — hérité directement d’une table approximative de `MAINTENANCE DE WINDOWS SERVER.pptx` slide 7, **et contredit directement l’exercice `ws2-c4-e2`** (`< 60`, `60–84`, `85–94`, `>= 95`).
- **C. Exemples** : `L66-73, L84-90`. Mentionnent `Restart-Service`, `ping`, `tracert`, `nslookup`, migration `2012 R2 → 2016 → 2019 → 2022`.
- **D. Mémorisation** : `L109-157`. Répète la plage trouée (`normal 30-60 °C, danger > 85 °C, critique > 95 °C` à `L129` et `30-60 °C, chaud 60-80 °C` à `L154`). **Tutoiement à `L146`** (`'enchaîne sur la virtualisation'`).
- **E. Vérification / QCM** : `L98-107` (8 QCM, tous à 3 options). Distribution `[3, 3, 2]`, **`5/8` (`62,5 %`) biais option longue**. `C4Q5` (`L103`) teste `Température « danger » du CPU ? -> > 85 °C`.
- **Verdict chapitre** : **Bloquant sur le plan technique à cause de la plage 80–85 °C absente/contradictoire avec `ws2-c4-e2`, plus tutoiement final.**

### Chapitre 5 — GPO avancées, Réplication AD, Rôles FSMO & Virtualisation Hyper-V / VMware (`server/content/rd_winserver/chapitre5.js:1-206`)
- **A. Intro** : `L17-30`. Ambition énorme : mélanger gouvernance AD avancée (GPO, KCC, 5 FSMO) et bases de la virtualisation (Hyper-V + VMware ESXi + NAT/Bridge/Host-Only + VMDK/VHDX + vCPU).
- **B. Explication** : `L32-141`.
  - Sections 1–2 (`L34-66`) : condensé très dense de GPO (LSDOU, Block Inheritance, Enforced, Security Filtering, WQL WMI, Loopback, `gpresult`, `New-GPLink`, `Invoke-GPUpdate`) et de réplication AD multi-sites (KCC, 3 sauts, 15s/3s, Site Links IP/SMTP, Bridgehead, `repadmin`, 5 FSMO, `netdom query fsmo`, `Move-ADDirectoryServerOperationMasterRole`). **Techniquement exact, mais aucune progression B1→B2**, aucun schéma de site/sous-réseau, aucun exercice pratique associé.
  - Sections 3–6 (`L68-141`) : bascule sans transition vers les bases d’hyperviseurs (Type 1/2, Hyper-V Gen1/Gen2, vSwitch External/Internal/Private, puis VMware ESXi/vCenter/vSphere Client, NAT/Bridge/Host-Only, ISO/VMDK/VHDX, thin provisioning avec lien Broadcom `L123`, CPU Ready Time). **Hétérogénéité thématique extrême** : l’étudiant passe en 20 lignes d’exchange/adprep et `ntdsutil`/FSMO à « Qu’est-ce qu’un hyperviseur de type 1 ? ».
- **C. Exemples** : `L41, L44, L64, L80-83` (dont exemple ESXi `Max`, copié de la virtualisation générale).
- **D. Mémorisation** : `L156-206`. 8 flashcards (`L197-204`). Cohérente en `vous` (`enchaînez` `L193`).
- **E. Vérification / QCM** : `L143-154` (10 QCM à 3 options). Distribution `[3, 4, 3]`, **`6/10` (`60 %`) biais option longue**. Seules 2 questions sur 10 (`L152-153`) portent sur GPO/FSMO ; 0 sur la réplication KCC, 0 sur Hyper-V Gen1/2 ou vSwitch.
- **Verdict chapitre** : **Chapitre « fourre-tout » à deux cœurs mal soudés (AD avancé non exercé + bases virtualisation VMware/Hyper-V).**

### Chapitre 6 — Windows Server Backup (`wbadmin`, VSS), FSRM, WSUS, Surveillance & Snapshots VM (`server/content/rd_winserver/chapitre6.js:1-196`)
- **A. Intro** : `L17-30`. Fusionne deux sujets disparates : administration native Windows Server (`wbadmin`, VSS, DSRM, FSRM, WSUS, Event Viewer/PerfMon) et cycle de vie des VM (snapshots, clones, templates, vMotion, Veeam).
- **B. Explication** : `L32-131`.
  - Sections 1–2 (`L34-57`) : `wbadmin`, VSS (Requestor/Writer/Provider), DSRM autoritative/non-autoritative, BMR, FSRM quotas Hard/Soft + File Screening, WSUS, Event Viewer (`4624`, `4625`, `4720`, `4740`, `1102`), PerfMon. Très compact (tableau dense sans cas pas-à-pas), et **aucun de ces sujets n’est mis en œuvre dans les 3 exercices du chapitre**.
  - Sections 3–6 (`L59-131`) : snapshots / Hyper-V checkpoints (avec lien Microsoft Learn `L65`), clones complets/liés, templates, vMotion (nuance courte pause de bascule), Cluster HA et Veeam.
- **C. Exemples** : `L43, L51-54, L62-65, L107-111`. Syntaxe `wbadmin` et `Get-WinEvent` montrée uniquement en code statique jamais exécuté.
- **D. Mémorisation** : `L146-196`. 8 flashcards (`L187-194`). Cohérente en `vous`.
- **E. Vérification / QCM** : `L133-144` (10 QCM à 3 options). Distribution `[4, 3, 3]`. **Biais psychométrique critique : `10/10` (`100 %` !) ont la bonne réponse comme option la plus longue** (`9/9` parmi les longueurs strictement maximales !). Seules 2/10 portent sur VSS/FSRM (`L142-143`), 0 sur `wbadmin` BMR, DSRM, WSUS ou Event Viewer.
- **Verdict chapitre** : **Très bonne matière ajoutée en Ch6 §1–2 sur le fond, mais non pratiquée en exercice, soudée artificiellement aux snapshots VMware, et QCM 100 % biaisés par la longueur.**

### Pages annexes et héritées (`rd_winserver/chapitres/qcm-100.html` + fichiers résiduels)
- **`rd_winserver/chapitres/qcm-100.html`** (339 lignes, non lié depuis la navigation générée mais accessible directement en HTTP) : ancien quiz 100 QCM à 4 options sur l’ancienne structure à 5 chapitres ; **distribution `[6, 72, 17, 5]` (72 % de réponse B) et `81/100` biais option longue**, avec réponses en clair dans le JS client.
- **Fichiers résiduels non nettoyés dans `rd_winserver/`** : 4 doublons PPTX exacts (`Haute disponibilit...pptx` / `Haute_disponibilit...pptx`, `MAINTENANCE DE WINDOWS SERVER (1).pptx` / `.pptx`, `la Sauvegarde des donnes (1).pptx` / `.pptx`, `snapshot vm (1).pptx` / `.pptx`), 2 PDFs bruts, 4 photos `WhatsApp Image 2026-03-01*.jpeg`, script `extract_pptx.py`, et anciens scripts `assets/js/exercises.js` (46,8 Ko, « Windows Server 2022 Exercise Engine » à 144 questions statiques), `gamification.js`, `download.js`, `main.js`.

---
