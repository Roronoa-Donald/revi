# Audit Pédagogique, Exercices, Langage & Sources — `b3-virtualisation` (Virtualisation Avancée B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-virtualisation`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 4: EXERCISES_AUDIT

### Évaluation sur les 12 critères pédagogiques & techniques (`server/exercises/b3-virtualisation/b3-virtualisation.js`)
1. **Alignement avec la leçon** : **Rupture critique sur `vrt3-c6-e1`** (`XenServer Dom0/DomU/PV/HVM` placé en Ch.6 et utilisant `PV`/`HVM` jamais enseignés dans le cours). Décalage partiel sur `vrt3-c1-e3` (`CONTAINER` non traité en Ch.1), `vrt3-c4-e3` (formule `8000` kbits non donnée en Ch.4) et `vrt3-c5-e3` (seuil `spread > 30 %` non expliqué en Ch.5).
2. **Progression intra-chapitre (`n1 → n2 → n3`)** : Degrés de complexité numérique réalistes, mais 100 % des exercices sont de même nature mécanique (remplissage de lignes `CLE:VALEUR | ...`).
3. **Clarté des consignes** : Les formules sont explicitement récrites dans les `brief`, mais exprimées en **pseudo-code Python** (`int(...)`, `max(0.0, ...)`, `uuid[:8]`, `:.1f`, `:.2f`).
4. **Format de réponse explicite** : Format `CLE:VALEUR` strictement spécifié (`:.1f`, `:.2f`, `+`), mais peu naturel pour un travail manuel sans programme.
5. **Cohérence Starter / Exemple / Tests** : Le `starter` donne les cas `[Cas 1]`, `[Cas 2]`, `[Cas 3]` (sans `[Exemple]`) ; la `solution` contient `[Exemple]` mais `runner.js` ne l'exige pas (`noEx=3/3 PASS`).
6. **Faisabilité humaine & robustesse du correcteur (`runner.js`)** : **Très rigide & sujet aux pièges d'arrondi** — Vérifié par exécution sous `runner.runTests` :
   - `vrt3-c1-e1` : écrire `RATIO_CORE:4:1` (comme le cours écrit `2:1`, `4:1`) au lieu de `4.00:1` → **`0/3 FAIL`**.
   - `vrt3-c1-e2` : écrire `0GB` au lieu de `0.0GB` → **`0/3 FAIL`**.
   - `vrt3-c1-e3` : omettre le signe `+` devant `20.0%` (`OVERHEAD_LAT:20.0%`) → **`0/3 FAIL`**.
   - `vrt3-c3-e1` : écrire `160%` au lieu de `160.0%` → **`0/3 FAIL`**.
   - **`vrt3-c6-e3` (Piège mathématique d'arrondi interne)** : en Cas 1 (`SIZE_GB=2048`, `3%`, `30j`, `dedup=2.0`), `inc_gb = 30.72`, affiché `INC:30.7GB` ; `TOTAL_CHAIN` attend `1024 + 29 × 30.72 = 1914.9GB`. Un étudiant faisant l'addition avec la valeur affichée `30.7` obtient `1914.3GB` et échoue !
   - **`vrt3-c2-e3` et `vrt3-c5-e2` (Multi-étapes laborieuses à la main)** : `vrt3-c2-e3` Cas 3 demande à la main `(8000/14000)*16000 + 2000 = 11142.9` etc. sur 6 pools et 3 cas — fastidieux sans Python pour un exercice censé être fait « à la main » en mode `analyse`.
7. **Qualité des indices (`hints`)** : Précis et progressifs (3 indices par exercice, **0 tutoiement** vérifié).
8. **Qualité des `takeaway`** : Concis et justes sur les 18 exercices (une phrase métier par fiche).
9. **Exécution technique (`solution` vs `empty starter`)** : **`18/18` solutions passent (`3/3` chacune)**, **`0/18` starters passent à vide (`0/3`)** (vérifié via `runner.runTests`).
10. **Fuites de tests / solutions côté client** : Aucune fuite (`toClient()` purge `tests`, `solution`, et `expected` des exemples). `ex0EqualsAnyTest = false` partout.
11. **Authenticité métier B3** : Bons modèles quantitatifs Datacenter (surallocation, TPS/Ballooning, snapshots deltas, Resource Pools, Thin/Thick, vSAN SPBM, MPIO, VLAN/Hardening/Token Bucket, vMotion/HA/DRS, VDI/CBT), **mais** la modalité `analyse` transforme ces algorithmes conçus pour Python en recopie manuelle fastidieuse de chaînes `CLE:VALEUR` (sans jamais faire exécuter ni `PowerCLI` ni `Python`).
12. **Accessibilité / Registre** : Vouvoiement respecté partout.

### Tableau exhaustif des 18 exercices (`b3-virtualisation`)

| ID | Ch | Titre réel (`b3-virtualisation.js`) | Lang. | Format | Clarté | Faisabilité humaine & pièges `runner.js` | Solution PASS / Empty | Verdict |
|---|---|---|---|---|---|---|---|---|
| `vrt3-c1-e1` | 1 (`n1`) | Calculateur de Ratio de Surallocation CPU (vCPU-to-pCPU Overcommitment) | `analyse` | `[Cas N]` (3 cas) | Bonne (formules claires) | **Rigide** : `4:1` au lieu de `4.00:1` → `0/3 FAIL` | **3/3 PASS** / 0/3 | **À revoir** |
| `vrt3-c1-e2` | 1 (`n2`) | Estimateur de Mémoire Vive & Gestion des Mécanismes de Récupération (Ballooning, TPS, Swap) | `analyse` | `[Cas N]` (3 cas) | Bonne (**titre faux** dans `exercices.html`) | **Rigide** : `0GB` au lieu de `0.0GB` → `0/3 FAIL` | **3/3 PASS** / 0/3 | **Problématique** |
| `vrt3-c1-e3` | 1 (`n3`) | Comparateur de Performance I/O & Latence Hyperviseur (Type 1 vs Type 2 vs Conteneur) | `analyse` | `[Cas N]` (3 cas) | Bonne (**titre faux** dans `exercices.html` ; `CONTAINER` hors Ch.1) | **Rigide** : `20.0%` sans `+` → `0/3 FAIL` | **3/3 PASS** / 0/3 | **Problématique** |
| `vrt3-c2-e1` | 2 (`n1`) | Parseur de Fichier de Configuration VM .vmx & Validateur d'Options Matérielles | `analyse` | `[Cas N]` (3 cas) | Bonne | **Correcte** (exercice de parsing visuel trivial à la main) | **3/3 PASS** / 0/3 | **Acceptable** |
| `vrt3-c2-e2` | 2 (`n2`) | Calculateur d'Espace Disque & Arborescence de Snapshots VM (Delta VMDKs) | `analyse` | `[Cas N]` (3 cas) | Bonne | **Rigide** (format `.1f`/`.2f` obligatoire sur 6 VMs) | **3/3 PASS** / 0/3 | **Acceptable** |
| `vrt3-c2-e3` | 2 (`n3`) | Ordonnanceur de Pools de Ressources vCenter (Shares, Reservations, Limits CPU) | `analyse` | `[Cas N]` (3 cas) | Bonne | **Fastidieux à la main** (divisions par 14 000 à 1 décimale sur plusieurs pools) | **3/3 PASS** / 0/3 | **À revoir** |
| `vrt3-c3-e1` | 3 (`n1`) | Dimensionneur de Datastores VMFS & Provisionnement de Disques (Thin vs Thick) | `analyse` | `[Cas N]` (3 cas) | Bonne (**titre faux** dans `exercices.html`) | **Rigide** : `160%` sans `.0` → `0/3 FAIL` | **3/3 PASS** / 0/3 | **Problématique** |
| `vrt3-c3-e2` | 3 (`n2`) | Calculateur de Capacité Utile vSAN & Politiques SPBM (FTT / RAID-1 / RAID-5) | `analyse` | `[Cas N]` (3 cas) | Bonne | **Rigide** (`.2f` obligatoire : `20.00TB`, `1.50x`) | **3/3 PASS** / 0/3 | **Acceptable** |
| `vrt3-c3-e3` | 3 (`n3`) | Moteur d'Arbitrage Multipathing MPIO (Round Robin & Fixed) | `analyse` | `[Cas N]` (3 cas) | Bonne (**titre faux** dans `exercices.html`) | **Correcte** (simulation pas à pas claire) | **3/3 PASS** / 0/3 | **Problématique** |
| `vrt3-c4-e1` | 4 (`n1`) | Validateur de Configuration vSwitch & Modes de Balisage VLAN (VST, EST, VGT) | `analyse` | `[Cas N]` (3 cas) | Bonne | **Bonne** (pas de décimales) | **3/3 PASS** / 0/3 | **Acceptable** |
| `vrt3-c4-e2` | 4 (`n2`) | Simulateur de Politiques de Sécurité vSwitch (Promiscuous, MAC Changes, Forged Transmits) | `analyse` | `[Cas N]` (3 cas) | Bonne | **Rigide** (`66.7%`, `0.0%` obligatoires) | **3/3 PASS** / 0/3 | **Acceptable** |
| `vrt3-c4-e3` | 4 (`n3`) | Calculateur de Régulation de Trafic Réseau (Traffic Shaping : Average, Peak, Burst Size) | `analyse` | `[Cas N]` (3 cas) | Moyenne (formule `8000 kb` absente de Ch.4) | **Fastidieux** (`.2f` et divisions répétées `1600000/77.0` à la main) | **3/3 PASS** / 0/3 | **À revoir** |
| `vrt3-c5-e1` | 5 (`n1`) | Modèle simplifié de deux passes de pré-copie vMotion | `analyse` | `[Cas N]` (3 cas) | Bonne (hypothèses explicites ; `1000` vs `1024` dans examen) | **Rigide** (`0.0MB`, `13.3s`) | **3/3 PASS** / 0/3 | **À revoir** |
| `vrt3-c5-e2` | 5 (`n2`) | Calculateur d'Admission Control vSphere HA (Pourcentage de Cluster Réservé) | `analyse` | `[Cas N]` (3 cas) | Bonne | **Rigide** (`.1f` obligatoire sur GHz/GB/%) | **3/3 PASS** / 0/3 | **Acceptable** |
| `vrt3-c5-e3` | 5 (`n3`) | Moteur de Recommandations DRS & Règles d'Anti-Affinité | `analyse` | `[Cas N]` (3 cas) | Moyenne (seuil `spread > 30%` absent de Ch.5) | **Correcte** (`MIGRATE ... FROM ... TO ...` / `SPREAD:10.0%`) | **3/3 PASS** / 0/3 | **Acceptable** |
| `vrt3-c6-e1` | 6 (`n1`) | Parseur de Métadonnées XenServer / Citrix Hypervisor & Rôles Dom0 / DomU | `analyse` | `[Cas N]` (3 cas) | **Rupture critique** (`PV`/`HVM` jamais enseignés, hors thème Ch.6, **titre faux** dans `exercices.html`) | **Non faisable sans source externe** sur le cours seul | **3/3 PASS** / 0/3 | **Critique** |
| `vrt3-c6-e2` | 6 (`n2`) | Dimensionneur de Catalogue VDI (Postes Virtuels, IOPS par Utilisateur, RAM & Stockage) | `analyse` | `[Cas N]` (3 cas) | Bonne (formule `CONCURRENT_PCT` hors `formules.html`) | **Bonne** (calculs entiers simples) | **3/3 PASS** / 0/3 | **Acceptable** |
| `vrt3-c6-e3` | 6 (`n3`) | Calculateur de RPO/RTO & Volumétrie Sauvegarde Incrémentielle CBT (Changed Block Tracking) | `analyse` | `[Cas N]` (3 cas) | Moyenne (**titre faux** dans `exercices.html`, `/DEDUP_RATIO` absent de `formules.html`) | **Piège d'arrondi** : Cas 1 `30.72` arrondi en `30.7` donne `1914.3` au lieu de `1914.9` | **3/3 PASS** / 0/3 | **Problématique** |

---
