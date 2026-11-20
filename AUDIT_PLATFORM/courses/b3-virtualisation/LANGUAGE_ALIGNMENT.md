# Audit Pédagogique, Exercices, Langage & Sources — `b3-virtualisation` (Virtualisation Avancée B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-virtualisation`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 5: LANGUAGE_ALIGNMENT

| Dimension | Constat vérifié | Preuve exacte |
|---|---|---|
| **Technologies enseignées dans le cours** | Administration **VMware vSphere 7/8** (ESXi, VCSA, vSAN, VDS, HA/DRS/vMotion, CBT, Horizon/Citrix VDI), commandes isolées (`vmkping`, `PowerCLI` seulement dans les PDF bruts) | `chapitre1.js` à `chapitre6.js` |
| **Langage configuré dans les 18 exercices & l'atelier** | **`analyse`** (comparateur de texte normalisé `runner.js`, zéro exécution de code Python, zéro PowerCLI) ; les 18 exercices sont d'anciens exercices Python (`int()`, `uuid[:8]`, `:.2f`) reconvertis en saisie manuelle de sorties `[Cas N]` | `server/exercises/b3-virtualisation/b3-virtualisation.js`, `b3-virtualisation/atelier.html`, `chapitre1..6.html` (`data-language="analyse"`) |
| **Éditeur client (Monaco) & Runtime** | Éditeur texte libre sans exécution ni langage ; `atelier.html` injecte un `data-stdin` factice (`ESXI_OVERCOMMIT VCPUS=56 PCPUS=16\nVSAN_SPBM FTT=1 RAID1\nVMOTION_ESTIMATE RAM_GB=16 NET_GBPS=10`) sans lecteur sous-jacent | `b3-virtualisation/pages/accueil.js:929-936` |
| **Promesses trompeuses sur l'accueil (`index.html`)** | Statbar : **`18 Exercices de code exécutables`** ; Carte : **`18 Ateliers de Programmation Pratique`** (*« pour coder et simuler... »*) | `server/content/b3-virtualisation/pages/accueil.js:792,816-817` |
| **Promesses trompeuses sur le sommaire (`sommaire.html`)** | Carte : **`Atelier de Code`** | `server/content/b3-virtualisation/pages/accueil.js:874` |
| **Promesses trompeuses sur l'atelier (`atelier.html`)** | Titre `<h1>` : **`Atelier de Code Interactif — Virtualisation Avancée Datacenter`** ; Meta description : **`Console interactive Python 3 pour concevoir et tester des algorithmes de virtualisation VMware, vSAN et gestion de cluster.`** | `server/content/b3-virtualisation/pages/accueil.js:925,958` |
| **Promesses trompeuses sur le catalogue (`exercices.html`)** | Fil d'Ariane : **`Ateliers de programmation`** ; `<h1>` : **`Catalogue des 18 Ateliers de Programmation Pratique`** ; Meta description : **`Répertoire complet des 18 ateliers Python 3 du cours Virtualisation Avancée B3...`** | `server/content/b3-virtualisation/pages/examens-exercices.js:1279,1299,1337-1338` |
| **Impact pédagogique** | L'apprenant lit qu'il va programmer 18 ateliers en Python 3 sur un laboratoire exécutable, puis doit recopier manuellement des dizaines de chaînes formatées au dixième près (`PROFILE:Quick-Burst \| BURST_TIME:0.40s \| ...`) conçues à l'origine pour la fonction `print(f"...")` de Python. | — |

---
