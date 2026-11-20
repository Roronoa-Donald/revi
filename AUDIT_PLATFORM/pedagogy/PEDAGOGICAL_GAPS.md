# Audit des Lacunes Pédagogiques et des Écarts aux Supports Sources (`pedagogy/PEDAGOGICAL_GAPS.md`)

> [!IMPORTANT]
> **Périmètre audité** : Confrontation systématique entre les **71 cours publiés sur la plateforme** et les **supports de cours officiels, syllabi, TD, TP et annales d'examen** conservés dans `/home/rd/Desktop/proba_archives_raw/` (`10 487` fichiers) et dans les répertoires de cours, ainsi que le recensement des notions évaluées sans jamais avoir été enseignées.
> **Constats consolidés de Niveau 3** : `PED-007`, `PED-009`, `SRC-001` à `SRC-038`.

---

## 1. Synthèse des Trahisons et Omissions Majeures des Supports Sources Officiels (`SRC-001` à `SRC-034`)

### 1.1 Tableau récapitulatif des 20 écarts critiques et élevés aux supports de l'école

| ID Canonique | Cours (`slug`) | Niveau | Support officiel de référence (Archive) | Lacune, omission ou substitution constatée sur la plateforme | Gravité | Statut Niveau 3 |
|---|---|---|---|---|---|---|
| **`SRC-001`** | `b1-projet` | B1 | `Proje/CDP_COURS_PROJET TUTEURE 2 - CONCEP APP MONITORING .pdf` (26 p.) | Support officiel ignoré à 100 % et remplacé par un tutoriel Python/Tkinter/PostgreSQL (`b1/tutoriel_projet.pdf`) + un 3e sujet de gestion des stages dans `exercices.html`. | **CRITIQUE** | **CONFIRMÉ** |
| **`SRC-002`** | `b1-php` | B1 | `SYLLABUS_Développement Web PHP ,XML et AJAX.pdf` (`B1COM0306`), `xml.pdf` (70 p.), `TP1.pdf` | Omission complète des **2/3 du syllabus officiel** : `XML`, `DOM`, `SimpleXML`, `XPath`, `DTD/XSD`, `AJAX` (`XMLHttpRequest`/`fetch`) et `MySQLi` ont **`0` occurrence** dans les 8 chapitres. | **CRITIQUE** | **CONFIRMÉ** |
| **`SRC-003`** | `admin-vm` | B2 | `administration machine virtuel/` (16 PDFs d'Elom Mensah : 100 % Linux / KVM / Proxmox VE / PBS) | Les 18 exercices de code sont en **PowerShell (Windows/Hyper-V)** ; Proxmox Backup Server (`PBS`, Modules 3–5 des PDFs) a **`0` occurrence** dans le cours. | **CRITIQUE** | **CONFIRMÉ** |
| **`SRC-004`** | `rd_winserver` | B2 | `rd_winserver/Cours Windows server 2016 -1.pdf` + 4 photos WhatsApp intruses | Les 4 photos WhatsApp sont en réalité l'examen Admin VM de B. Abalo (*Max, l'Administrateur Virtuose* : ESXi, vMotion, Veeam), contaminant Windows Server B2. | **CRITIQUE** | **CONFIRMÉ** |
| **`SRC-005`** | `b1-algo` | B1 | `cours B1 IT/Algorithmique/` (11 PDFs : variables, SI, boucles en Pascal) | Greffe aux Chapitres 6 à 10 du programme de **Bachelor 3** (`ALGO_B3.pdf` : tris, procédures par référence, récursivité, pointeurs et listes chaînées). | **CRITIQUE** | **CONFIRMÉ** |
| **`SRC-006`** | `Cyber securite B2` | B2 | `Cyber securite B2/*.pdf` (`Loi 2018-026`, ANCy, CRC, cas *AmaZEN*, TP Cisco *Port-Security*, *Wanna Cry.pdf*) | Omission totale du cadre cyber togolais (`2018-026`, `ANCy`, `CRC` = `0` occ.), du cas fil rouge *AmaZEN* (`0` occ.) et du lab *Port-Security* (`0` occ.). | **CRITIQUE** | **PARTIELLEMENT CONFIRMÉ** |
| **`SRC-007`** | `droit` & `b1-droit` | B2 / B1 | `Droit_Informatique_CDP_B2 IT_MILILA_2026_vf.pdf` (Togo) & PDF B1 (52 p.) | Les 3 exercices Ch.1 de `droit` B2 évaluent du droit français (SARL/SAS 20 000 €, dol, clause pénale = `0` occ. dans le PDF) ; `b1-droit` Ch.6 est extrapolé hors du PDF de 52 p. | **CRITIQUE** | **CONFIRMÉ** |
| **`SRC-024`** | `b3-firewall` | B3 | `COURS_B3/SEMESTRE I/firwall/Support de cours Module 2 .pdf` (4,06 Mo) | Le fichier PDF du Module 2 est composé à **100 % d'octets nuls (`0x00`)** ; `b3-firewall.js:44` ne cite que les Modules 1 et 3. | **CRITIQUE** | **CONFIRMÉ** |
| **`SRC-025`** | `b3-devops` & `b3-document-technique` | B3 | `CC_Devops.docx` (copie d'étudiante) & `document_technique.docx` (rapport TP de 6 étudiants) | Deux cours B3 entiers sont construits à partir de **devoirs rendus par des étudiants** érigés en supports officiels, pendant que le vrai `Support_Elaboration Document Technique.pdf` dormait dans `Linux/` (`SRC-031`). | **CRITIQUE** | **CONFIRMÉ** |
| **`SRC-026`** | `b3-sql` | B3 | `Cours BDR SQL et Structures de donnees CDP 2025 Part 1.pdf` (tronqué p. 65/102) | `Part 2` absente : omission totale du **Ch.5 (Structures de données en C : listes, arbres, hachage)** et du **Ch.6 (JPA/Hibernate, PDO, MVC)**, remplacés par du PostgreSQL 16 testé sous SQLite. | **CRITIQUE** | **CONFIRMÉ** |
| **`SRC-027`** | `b3-etude-quantitative` | B3 | Supports de M. Tchangai + TP `EXERCICE 2 - UTILISATION DE EXCEL.xlsx` (100 salariés, 21 onglets TCD) | **`0` occurrence de `SPSS` (SPSS 29)** et **`0` occurrence d'`Excel`** dans tout le cours et les exercices. | **CRITIQUE** | **CONFIRMÉ** |
| **`SRC-029`** | `epreuves` | B1 / B3 | Annales B1 et B3 (`Exam 2026_Management_de_projet_agile.docx`, `Quiz_Agile.html`, etc.) | **Zéro sujet B1 et zéro sujet B3** dans `epreuves/index.html` (8 sujets B2 uniquement, verrouillé `b2`). | **CRITIQUE** | **CONFIRMÉ** |
| **`SRC-009`** | `b1-fr-pro` | B1 | `©Cours_0002_06_Les figures de styles.pdf` (11 p.) + `Vocabulaire carrière_Sujet.pdf` | Omission complète des **figures de style** (`métaphore`, `anaphore`, `oxymore`, `litote` = `0` occ.) et du dossier vocabulaire carrière. | **ÉLEVÉE** | **CONFIRMÉ** |
| **`SRC-010`** | `b1-c-cpp` | B1 | `Cours C.pdf` & `Langage C.pptx` (12,68 Mo) + `Chap_1_Notions_de_base C++.pdf` | Omission de l'allocation dynamique (`malloc`/`calloc`/`free` = `0` occ.) au Ch.6 ; absence de `FILE *` dans les exos Ch.7 ; extrapolation POO C++ au Ch.8. | **ÉLEVÉE** | **CONFIRMÉ** |
| **`SRC-011`** | `b1-admin-windows` | B1 | `Chap. 3_Gestion_Unite_Organisation_Compte_Utilisateur.pptx` (Dr Kpegouni) | Commandes PowerShell AD et `dsadd`/`dsmod`/`dsquery` stockées en images PNG dans le PPTX, jamais transcrites dans le cours (`0` bloc de syntaxe au Ch.5). | **ÉLEVÉE** | **CONFIRMÉ** |
| **`SRC-012`** | `b1-linux` | B1 | `cours B1 IT/Linux/Chap.1..4.pdf` | Omission de la gestion des processus (`ps`, `top`, `kill`, `htop` = `0` occ.) pourtant annoncée au sommaire du Chap. 1 PDF. | **ÉLEVÉE** | **CONFIRMÉ** |
| **`SRC-016`** | `probabilites` | B2 | `probabilites/cours/*.pdf` & `Recueil_Epreuves_2024_2025.pdf` pp. 1–3 | Omission dans les leçons de la formule de Bayes, des probabilités totales et des couples $(X,Y)$ (**5/8 exercices de l'examen officiel**), remplacés par un Ch.6 extrapolé (Markov/Tchebychev/TCL). | **ÉLEVÉE** | **CONFIRMÉ** |
| **`SRC-018`** | `uiux` | B2 | `uiux/1 (1)..(24).jpeg` (7 photos `1 (2)..(8)` manquantes) | Omission de Bootstrap, Tailwind, WAVE et Lighthouse (`0` occ.) présents dans le cahier manuscrit. | **ÉLEVÉE** | **CONFIRMÉ** |
| **`SRC-032`** | `b3-algo` | B3 | `ALGO_B3.pdf` (100 p.) + `TD1..8.pdf` (M. Ajavon) | Suppression du Ch.6 (*Listes chaînées, Piles, Files*), des tris classiques et des 8 TD en pseudo-code (déplacés en B1). | **ÉLEVÉE** | **CONFIRMÉ** |
| **`SRC-034`** | `epreuves` (PDF) | B2 | `old_exam/1 (1..21).jpeg` vs `generate_exam_pdf.py` / `Recueil_Epreuves_2024_2025.pdf` | **6 corruptions de transcription** : contrainte 1 du PL de RO omise (*Farine de blé* `10x1 + 4x2 <= 300`, rendant le problème insoluble), RO Q7 dénaturée, C# Ex.1 Q2 inversé, Java Ex.2 taux `t %` $\to$ `4 %`, Java Ex.3 sans ses 3 diagrammes UML. | **ÉLEVÉE** | **CONFIRMÉ** |

> [!NOTE]
> **Rectification Niveau 3 sur `b3-supervision` (`SRC-033` — `PARTIELLEMENT CONFIRMÉ`)** : Contrairement à ce qu'affirmait le rapport initial de Niveau 1 (`exec_G2`), les outils **Prometheus, Grafana et ELK** ne sont pas inventés hors support : ils figurent explicitement aux **pages 1, 3, 4, 9 et 24–25 (§3.3.5)** du PDF officiel `UPDATE_CDP_COURS_Supervision système et réseaux.pdf`. L'écart réel aux sources porte uniquement sur l'omission des **2 PDF de TP Nagios** (`TP Supervision...pdf`) et l'extrapolation du Chapitre 6 (SRE / Error Budget).

---

## 2. Les `15` Cours Publiés Sans Support de Cours Original dans les Archives (`SRC-008`, `SRC-030` — NON VÉRIFIABLE AVEC LES MOYENS DISPONIBLES)

Pour **15 cours sur 71** (plus `preparation-web`), aucun support de cours magistral original (PDF, PPTX, DOCX de cours) n'est présent ni dans `/home/rd/Desktop/proba_archives_raw/`, ni dans le dépôt actif :
- **10 cours B2 sans aucun fichier source** : `linux`, `react`, `api-rest-flask`, `erp-si`, `ingenierie-besoin`, `masterclass-apprendre`, `sql`, `docker`, `infographie` (+ `preparation-web`).
- **3 cours B2 disposant uniquement d'une épreuve d'examen dans `old_exam/` (sans cours)** : `rd_java`, `csharp`, `ccna`.
- **2 cours B3 sans dossier de cours dédié dans `COURS_B3/`** : `b3-github`, `b3-pfsense` *(pfSense n'apparaissant que dans 2 PDF de TP rangés dans `firwall/`)*.

Conformément aux règles méthodologiques de l'audit, l'absence physique de ces archives est **confirmée à 100 %**, et la conformité de ces 15 cours à un éventuel syllabus interne non fourni est classée **`NON VÉRIFIABLE AVEC LES MOYENS DISPONIBLES`**.

---

## 3. Décrochage des Pages `exercices/exercices.html` B1 et Absence de Corrigés sur `16` Dossiers de Synthèse (`PED-009` — ÉLEVÉE, CONFIRMÉ)

Sur **16 cours B1 générés** (`b1-algebre`, `b1-anglais`, `b1-reseaux`, `b1-bureautique`, `b1-ccna1`, `b1-architecture`, `b1-robotique`, `b1-cyber`, `b1-droit`, `b1-fr-pro`, `b1-merise`, `b1-projet`, `b1-sql`, `b1-stats`, `b1-vb-excel`, `b1-virtualisation`), la page `exercices/exercices.html` présente deux lacunes systématiques :
1. **Évaluation de compétences avancées de B2/B3 jamais abordées dans les 6 chapitres B1** :
   - `b1-reseaux` demande de calculer l'élection du Root Bridge **STP (802.1D)** et de configurer du **NAT/PAT** ;
   - `b1-virtualisation` demande une architecture **Proxmox VE / VMware vMotion / iSCSI / VLAN tagging** (alors que le cours B1 est un conte d'initiation de 6 chapitres sans aucune technologie d'entreprise) ;
   - `b1-bureautique` demande **`RECHERCHEV` (`VLOOKUP`) et des Tableaux Croisés Dynamiques** jamais expliqués dans les leçons ;
   - `b1-robotique` demande un **Modèle Géométrique Direct (MGD) à 2 degrés de liberté ($\cos, \sin$)** et un correcteur **PID complet** ;
   - `b1-architecture` demande le calcul de l'**AMAT** (hiérarchie de caches L1/L2), le décodage **IEEE-754** et la **loi d'Amdahl**.
2. **Absence totale de corrigé sur les 16 projets/dossiers de fin de page** : Alors que les 4 exercices d'entraînement de `exercices.html` possèdent un bloc `<details><summary>Voir le corrigé</summary>`, la section finale *« Cahier des charges du Dossier / Projet B1 »* n'en comporte aucun sur les 16 cours.
