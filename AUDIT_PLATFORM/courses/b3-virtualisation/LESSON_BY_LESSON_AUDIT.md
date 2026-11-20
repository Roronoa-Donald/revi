# Audit Pédagogique, Exercices, Langage & Sources — `b3-virtualisation` (Virtualisation Avancée B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-virtualisation`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 3: LESSON_BY_LESSON_AUDIT

### Métadonnées & `leadParts`
- `server/content/b3-virtualisation.js` n'utilise pas `leadParts` (non supporté par `course-kit.js`). Le texte `lead` est affiché en entier dans `b3-virtualisation/index.html`, où il annonce *« 18 études de cas pratiques et méthodologiques »*, contredit aussitôt par la statbar et `atelier.html` / `exercices.html` (qui promettent `Python 3` et `18 exercices de code exécutables`).
- **Double titre & entité `&amp;amp;`** : `b3-virtualisation/index.html:6,9` affiche `<title>Virtualisation Avancée B3 — Virtualisation Avancée B3 — ... &amp;amp; ...</title>` (4 `&amp;amp;` dans `index.html`, 2 dans `formules.html`, 2 dans `examen-blanc.html`).

### Audit chapitre par chapitre (`server/content/b3-virtualisation/chapitre1.js` à `chapitre6.js`)

| Ch. | Titre & Accès | Sections & Clarté | QCM (n, dist, biais longueur) | Flashcards | Défauts précis observés |
|---|---|---|---|---|---|
| **Ch.1** | *Architectures d'Hyperviseurs Avancées & Dimensionnement Serveurs* (`free: true`) | 4 sections (2 147, 1 873, 1 193, 1 261 car.), 1 `<pre>`, 1 tableau NUMA. Clair et nuancé (distingue cœurs physiques pCPU et threads HT). | **8 QCM** (`4` opts)<br>Dist `[2,2,2,2]`<br>Strict : **5/8 (62,5 %)**<br>Ex-aequo : **6/8 (75,0 %)** | **6** (cohérentes) | **Biais de longueur élevé (75 % ex-aequo)**. La comparaison avec **Conteneur (`CONTAINER`)** testée en `vrt3-c1-e3` n'est pas abordée dans les sections du Ch.1. |
| **Ch.2** | *Déploiement vCenter, Cycle de Vie des VM & Gestion des Ressources* (`free: false`, `Réservé B3 et plus`) | 4 sections (1 308, 1 200, 1 091, 899 car.), 1 `<pre>`, 1 tableau anatomie fichiers VM. Très structuré. | **8 QCM** (`4` opts)<br>Dist `[2,2,2,2]`<br>Strict : **5/8 (62,5 %)**<br>Ex-aequo : **5/8 (62,5 %)** | **6** (cohérentes) | **Biais de longueur élevé (62,5 % strict)** ; aucun exemple chiffré de calcul d'allocation `Resource Pool` avant `vrt3-c2-e3`. |
| **Ch.3** | *Stockage Virtuel Datastores, VMFS-6 & Architectures Hyperconvergées vSAN* (`free: false`, `Réservé B3 et plus`) | 4 sections (1 541, 1 183, 1 121, 1 053 car.), 1 tableau PSP, 0 `<pre>`. Clair sur SAN/NAS, VAAI ATS, NMP, vSAN SPBM. | **8 QCM** (`4` opts)<br>Dist `[2,2,2,2]`<br>Strict : **3/8 (37,5 %)**<br>Ex-aequo : **3/8 (37,5 %)** | **6** (cohérentes) | Seul chapitre sans biais de longueur (`37,5 %`), mais l'exemple chiffré vSAN (multiplicateurs + Slack Space 20 % + seuil alerte 85 %) n'est pas posé en formule avant `vrt3-c3-e2`. |
| **Ch.4** | *Réseau Virtuel, Commutation Standard & Distribuée (vSwitch & VDS)* (`free: false`, `Réservé B3 et plus`) | 4 sections (1 220, 959, 1 458, 1 436 car.), 2 tableaux (VMkernel, Sécurité Port Groups), 0 `<pre>`. Clair sur VST/EST/VGT et L2 hardening. | **8 QCM** (`4` opts)<br>Dist `[2,2,2,2]`<br>Strict : **5/8 (62,5 %)**<br>Ex-aequo : **6/8 (75,0 %)** | **6** (cohérentes) | **Biais de longueur élevé (75 % ex-aequo)**. La section `Traffic Shaping` ne donne ni les formules `Token Bucket` ni l'unité réseau `1 Mo = 8 000 kb` pourtant exigées en `vrt3-c4-e3`. |
| **Ch.5** | *Haute Disponibilité, Clustering & Mobilité (HA, DRS & vMotion)* (`free: false`, `Réservé B3 et plus`) | 4 sections (1 222, 1 057, 1 199, 1 673 car.), 1 `<pre>`, 1 tableau Admission Control. Bonne prudence sur la pause vMotion (citation Broadcom 500 ms objectif non garanti). | **8 QCM** (`4` opts)<br>Dist `[2,2,2,2]`<br>Strict : **8/8 (100,0 %)**<br>Ex-aequo : **8/8 (100,0 %)** | **6** (cohérentes) | **BIAIS CRITIQUE : 8/8 (100,0 %) des bonnes réponses sont strictement les options les plus longues.** `S3` ne définit pas la règle de spread DRS `max - min > 30 %` utilisée dans `vrt3-c5-e3`. |
| **Ch.6** | *Sauvegarde Avancée (CBT), Sécurité & Virtualisation du Poste de Travail (VDI)* (`free: false`, `Réservé B3 et plus`) | 4 sections (1 320, 1 463, 1 144, 1 085 car.), 1 `<pre>`, 1 tableau durcissement. Très clair sur CBT/VADP/VSS, Lockdown/TPM et VDI/Boot Storm. | **8 QCM** (`4` opts)<br>Dist `[2,2,2,2]`<br>Strict : **5/8 (62,5 %)**<br>Ex-aequo : **6/8 (75,0 %)** | **6** (cohérentes) | **Biais de longueur élevé (75 % ex-aequo)**. **Omission totale de XenServer `Dom0`/`DomU` et `PV`/`HVM`**, pourtant évalués en `vrt3-c6-e1` ! |

- **Bilan QCM global (`48` questions)** : Distribution parfaite `[12, 12, 12, 12]`. **0 tutoiement** (vérifié avec frontières Unicode). **Biais de longueur critique : 31/48 (64,6 %) strict et 34/48 (70,8 %) ex-aequo** (`100 %` en Ch.5 ; `75 %` en Ch.1, Ch.4, Ch.6).
- **Bilan Flashcards global** : **36 cartes** (`6 × 6`), toutes thématiquement alignées sur leur chapitre et conformes au compteur affiché.

### Pages transversales (`server/content/b3-virtualisation/pages/`)
- **`index.html` (`accueil.js:760-839`)** : Statbar annonce **`18 Exercices de code exécutables`** (`L792`) ; carte méthodologie annonce **`18 Ateliers de Programmation Pratique`** (*« pour coder et simuler... »*, `L816-817`).
- **`sommaire.html` (`accueil.js:843-905`)** : Carte **`Atelier de Code`** (`L874`) tout en parlant en dessous d'« *Atelier d'analyse interactif* ».
- **`atelier.html` (`accueil.js:909-963`)** : `<h1>` **`Atelier de Code Interactif`**, description meta **`Console interactive Python 3 pour concevoir et tester des algorithmes de virtualisation VMware, vSAN et gestion de cluster`** (`L958`), widget `data-language="analyse"` avec `data-stdin` factice (`ESXI_OVERCOMMIT...`).
- **`chapitres/cartes.html` (`cartes-formules.js:979-1010`)** : Conforme (`36` fiches = `36` réelles).
- **`chapitres/formules.html` (`cartes-formules.js:1015-1106`)** :
  - **Incohérence formule CBT (`L1036`)** : Écrit `Delta_Go = Volume_Provisionne_Go * Taux_Changement_Journalier`, en omettant `/ DEDUP_RATIO` utilisé dans `vrt3-c6-e3`.
  - **Incohérence formule VDI (`L1037`)** : Écrit `IOPS_Total = N_utilisateurs * IOPS_Profil * (1 + Marge_Boot_Storm)` (et non `active_users`, tandis que `vrt3-c6-e2` applique `CONCURRENT_PCT` sans marge Boot Storm).
- **`chapitres/examen-blanc.html` (`examens-exercices.js:1122-1271`)** : Deux épreuves structurées (CC 1 h 30, EF 2 h 00) avec corrigés détaillés. **Divergence d'unités vMotion** (`L1237`) : l'Examen Final convertit `64 Go = 65 536 Mo` et `1 Gbps` utile (80 %) = `102.4 Mo/s` (base binaire `1024`), alors que l'exercice `vrt3-c5-e1` impose la base décimale (`1 Go = 1000 Mo`, `1 Gbit = 1000 Mbit`, `1 Gbps * 0.8 = 100 Mo/s`).
- **`chapitres/exercices.html` (`examens-exercices.js:1275-1343`)** :
  - **Promesses fausses** : Titre `Catalogue des 18 Ateliers de Programmation Pratique`, meta `Répertoire complet des 18 ateliers Python 3...` (`L1338`).
  - **Désynchronisation majeure du catalogue (`L1309-1326`)** : **6 exercices sur 18** affichent un intitulé et un objectif faux par rapport aux exercices réels de `server/exercises/b3-virtualisation/b3-virtualisation.js` :
    1. `vrt3-c1-e2` annoncé *« Optimiseur de Placement NUMA & Détection Cross-Socket »* → réel : *« Estimateur de Mémoire Vive & Gestion des Mécanismes de Récupération (Ballooning, TPS, Swap) »*.
    2. `vrt3-c1-e3` annoncé *« Comparateur de Provisioning VMDK (Thin, Zeroed, Eager) »* → réel : *« Comparateur de Performance I/O & Latence Hyperviseur (Type 1 vs Type 2 vs Conteneur) »*.
    3. `vrt3-c3-e1` annoncé *« Dimensionneur de Datastores VMFS & Multipathing NMP »* → réel : *« Dimensionneur de Datastores VMFS & Provisionnement de Disques (Thin vs Thick) »*.
    4. `vrt3-c3-e3` annoncé *« Simulateur d'Alignement iSCSI & Optimisation MTU Jumbo »* → réel : *« Moteur d'Arbitrage Multipathing MPIO (Round Robin & Fixed) »*.
    5. `vrt3-c6-e1` annoncé *« Estimateur de Fenêtre de Sauvegarde CBT & Rétention »* → réel : *« Parseur de Métadonnées XenServer / Citrix Hypervisor & Rôles Dom0 / DomU »*.
    6. `vrt3-c6-e3` annoncé *« Évaluateur de Score de Durcissement Sécurité ESXi »* → réel : *« Calculateur de RPO/RTO & Volumétrie Sauvegarde Incrémentielle CBT (Changed Block Tracking) »*.

---
