# Inventaire des supports des 71 cours, écarts cours/supports et bilan `docker` / `b3-linux`

Date : 2026-11-24 — Branche locale : `vague-0` — **Aucun contenu de cours modifié.**
Sources vérifiées par script : `server/courses.js` (71 cours : 24 B1, 24 B2, 23 B3), `server/exercises/course-config.js`, `STEP2_PLAN/02_FORMATS_71_COURS.md`, `STEP3_LOG/VAGUE2/RAPPORT_*.md`, `/home/rd/Desktop/proba_archives_raw/` (archives brutes) et supports PDF/PPTX/DOCX encore présents dans les dossiers du dépôt.

---

## 1. Synthèse de la couverture des 71 cours

| Niveau | Total | Avec support enseignant dans `proba_archives_raw` | Support uniquement dans le dépôt (absent de `proba_archives_raw`) | Support partiel / atypique (copies étudiants, révisions ou PDF corrompu) | Aucun support nulle part | Livrés (`RAPPORT_*.md`) |
|---|---:|---:|---:|---:|---:|---:|
| **B1** | 24 | 24 | 0 | 0 | 0 | **4** (`b1-linux`, `b1-algo`, `b1-python`, `b1-droit`) |
| **B2** | 24 | 6 (`admin-vm`, `droit`, `rd_winserver`, `uml`, `Cyber securite B2` via ZIP, `epreuves` via `root_clutter`) | 4 (`assembleur`, `php`, `probabilites`, `RD-RO`) | 0 | **14** (dont `docker`) | **0** |
| **B3** | 23 | 19 | 0 | 2 (`b3-devops` : CC étudiant ; `b3-agile` : révisions/examens sans diapos) | **2** (`b3-github`, `b3-pfsense` dédié — pfSense mentionné dans `firwall/`) | **3** (`b3-linux`, `b3-veille`, `b3-windows-server`) |
| **Total** | **71** | **49** | **4** | **2** | **16** | **7** |

---

## 2. Inventaire détaillé des 71 cours

Légende :
- **Ch. support** : unités mesurées dans les fichiers supports (chapitres/modules/séances/diapos/pages via `pdfinfo`, `pdftotext`, XML ZIP).
- **Ch. cours** : nombre de chapitres publiés dans `server/exercises/course-config.js` et `<cours>/chapitres/chapitre*.html`.
- **Format** : format principal (et secondaire) issu de `STEP2_PLAN/02_FORMATS_71_COURS.md` (mis à jour pour les cours livrés V2).
- **Statut** : `livré` si `STEP3_LOG/VAGUE2/RAPPORT_<cours>.md` existe, sinon `à faire`.

### 2.1 Bachelor 1 (24 cours)

| # | Cours | Chemin du support dans `proba_archives_raw` | Ch. support | Ch. cours | Format | Statut |
|---|---|---|---:|---:|---|---|
| 1 | `b1-admin-windows` | `cours B1 IT/ADMIN_WINDOWS/` (`Chap. 1` 58p, `Chap. 2` 24p, `Chap. 3` 34 diapos) | 3 chapitres | 6 | Texte structuré | à faire |
| 2 | `b1-algebre` | `cours B1 IT/Algèbre linéaire/` (`cours_AL_IT_OK.pdf` 67p, tomes 1 & 2, 2 corrigés CC) | 5 chapitres (`cours_AL_IT_OK`) | 6 | Saisie numérique | à faire |
| 3 | `b1-algo` | `cours B1 IT/Algorithmique/` (6 PDF de cours : Intro, Pascal, `0003`..`0006`, + 4 PDF TD) | **5 chapitres** (s'arrête aux boucles ; Ch. 6–10 absents) | 10 | Éditeur pseudo-code | **livré** |
| 4 | `b1-anglais` | `cours B1 IT/Anglais des affaires/` (`Session 1..4 - B1 IT.pdf`, 138p) | 4 sessions | 6 | Texte structuré | à faire |
| 5 | `b1-reseaux` | `cours B1 IT/Architecture réseau/` (`ARCHITECTURE DES RESEAUX ... -1..3.pdf`, 200p + 8 vidéos) | 3 parties | 6 | Saisie numérique | à faire |
| 6 | `b1-bureautique` | `cours B1 IT/Bureautique/Supports de cours Bureautique.zip` (Word, Excel, PowerPoint PDF) | 3 modules (Word, Excel, PPT) | 6 | Texte structuré (+ Saisie num.) | à faire |
| 7 | `b1-ccna1` | `cours B1 IT/CCNA1/` (`COURS CCNA1_CDP_PROF AHOULOUMI.pdf` 143p + `CHAPITRE 1_2_3...pptx` 65 diapos) | 6 chapitres | 6 | Terminal simulé (IOS) + Saisie num. | à faire |
| 8 | `b1-architecture` | `cours B1 IT/Circuit logique et architecture des ordinateurs/` (`Support cours...pdf` 110p + TP/TD) | 4 chapitres | 6 | Saisie numérique | à faire |
| 9 | `b1-robotique` | `cours B1 IT/CLUB DE ROBOTIQUE/` (`seance_tp_club_robotique_v2.pdf` 7p, `logique.pdf` 9p, `ARDUINO_Exercices...pdf` 20p) | 3 documents (séance TP + logique + exercices) | 6 | Éditeur langage (Python) | à faire |
| 10 | `b1-cyber` | `cours B1 IT/Cyber Sécurité/Introduction à la Cyber Sécurité B1 IT 2024 - 2025 (1).pdf` (203p) | 7 chapitres | 6 | Texte structuré | à faire |
| 11 | `b1-droit` | `cours B1 IT/DROIT/Introduction au Droit_B1 IT_cdp_MILILA_2026_VF.pdf` (52p) + `TPE...pdf` | 4 chapitres (Ch. I–IV ; Ch. 6 du cours étiqueté hors programme) | 6 (5 sourcés + 1 compl.) | Texte structuré (`analyse`) | **livré** |
| 12 | `b1-fr-pro` | `cours B1 IT/FR pro/` (`CDPS, 2026 (1)_Séance 1` & `Séance 2`, 24 PDF) | 2 séances (6 modules fautes + figures/registres/lettre) | 6 | Texte structuré | à faire |
| 13 | `b1-git` | `cours B1 IT/Git/` (`git_quotidien.pdf` 15p, aide-mémoire 2p, `TP1..5.docx`, `Projet...docx`) | 1 guide + 5 TP + 1 projet | 6 | Terminal simulé (Git) | à faire |
| 14 | `b1-c-cpp` | `cours B1 IT/Langage C et C+/` (`Cours C.pdf` 52p, `Chap_1_Notions_de_base C++.pdf` 13p, 7 PPTX C) | 12 chapitres C (7 PPTX) + 1 chapitre C++ | 8 | Éditeur langage (C/C++) | à faire |
| 15 | `b1-linux` | `cours B1 IT/LINUX/` (`Chap.1..5` PDF : 76p + `TP2_Droit_Acces_Fichier_Unix.pdf` 1p + note 247o) | **5 chapitres + 1 TP** (0 support Bash scripting) | 6 (+ 2 Bash en attente) | Terminal simulé (`shell-sim`) + Bash | **livré** (Ch. 1–6 ; 2 ch. Bash à décider) |
| 16 | `b1-merise` | `cours B1 IT/Modélisation (MERISE)/` (`SUPPORT_CONCEPTION_MEDELISATION_SI.pdf` 83p + tutos AnalyseSI) | 4 chapitres | 6 | Texte structuré | à faire |
| 17 | `b1-php` | `cours B1 IT/php/` (`CoursPHP.pdf` 63p, `Cours-PHP-PDO.pdf` 42p, `xml.pdf` 70p, `SYLLABUS`, `TP1`, `connexion_php_mysql.docx`) | 3 supports (PHP, PDO, XML) + TP1 | 8 | Éditeur langage (PHP) | à faire |
| 18 | `b1-prog-web` | `cours B1 IT/Prog WEB/` (`Module 01..04` : Intro 11p, HTML 19p, CSS 21p, JS 25p + livre HTML5/CSS3 151p) | 4 modules (+ livre 10 chapitres) | 6 | Éditeur langage (HTML/CSS/JS) | à faire |
| 19 | `b1-projet` | `cours B1 IT/Proje/CDP_COURS_PROJET TUTEURE 2 - CONCEP APP MONITORING .pdf` (26p) *(+ `b1/tutoriel_projet.pdf` 16p)* | 3 parties (cahier des charges monitoring) | 6 | Texte structuré (+ Python) | à faire |
| 20 | `b1-python` | `cours B1 IT/PYTHON/` (`Fondamentaux_Python.pdf` 224p, `INITIATION-PYTHON.pdf` 91p, 1 DST, 2 EF) | 5 modules (`Fondamentaux_Python`) | 6 | Éditeur langage (Python / Skulpt) | **livré** |
| 21 | `b1-sql` | `cours B1 IT/SQL/` (`COURS.FBDcomplet 1.pdf` 76p, `SUPPORT_BDD_SQL_IT-B1_LITE.pdf` 64p, `EXO-SQL.docx`, scripts `.sql`) | 2–3 chapitres par support (FBD + SQL Lite) | 6 | Éditeur langage (SQL / SQLite WASM) | à faire |
| 22 | `b1-stats` | `cours B1 IT/STATISTIQUE DESCRIPTIVE/` (`STAT DESCRIPTIVES.pdf` 113p + séries d'exercices/examens) | 4 chapitres | 6 | Saisie numérique | à faire |
| 23 | `b1-vb-excel` | `cours B1 IT/VB Excel/support1.pdf` (46p, Dr TCHAZINO) | 1 support unique (sections VBA, 46p) | 6 | Éditeur langage (VBA — moteur à arbitrer) | à faire |
| 24 | `b1-virtualisation` | `cours B1 IT/Virtualisation des serveurs/Le serveur fainéant et les machines ambitieuses histoire.docx` (2 198 car.) | 1 récit unique (2 pages) | 6 | Texte structuré (+ Saisie num.) | à faire |

### 2.2 Bachelor 2 (24 cours)

| # | Cours | Chemin du support dans `proba_archives_raw` | Ch. support | Ch. cours | Format | Statut |
|---|---|---|---:|---:|---|---|
| 25 | `linux` | **aucun** | 0 | 6 | Terminal simulé + Bash | à faire |
| 26 | `php` | **aucun** dans `proba_archives_raw` *(présent dans le dépôt : `php/COURS PHP OBJET CDP B2 IT 2026_part3.pdf` 53p + `TP3`)* | 6 chapitres (dépôt) | 6 | Éditeur langage (PHP) | à faire |
| 27 | `probabilites` | **aucun** dans `proba_archives_raw` *(présent dans le dépôt : `probabilites/cours/Prépa_Cours_*.pdf` 3 fichiers 31p + 7 TD)* | 3 chapitres (dépôt) | 6 | Saisie numérique | à faire |
| 28 | `rd_java` | **aucun** | 0 | 6 | Éditeur langage (Java) | à faire |
| 29 | `rd_winserver` | `cours windows/` (`MAINTENANCE-DE-WINDOWS-SERVER.txt`, `2.la-Sauvegarde...txt`, `3.Haute-disponibilité...txt`) *(+ PPTX/PDF originaux dans le dépôt `rd_winserver/` : 4 PPTX + 2 PDF)* | 3 modules txt (+ 1 PPTX snapshot dans le dépôt) | 6 | Texte structuré (+ PowerShell) | à faire |
| 30 | `admin-vm` | `administration machine virtuel/administration machine virtuel/` (Prérequis + Intro + Modules 2 à 6 détaillés/slides + Syllabus + TP PBS ; `TP_Module6.pdf` corrompu) | 6 modules + prérequis | 6 | Texte structuré (+ Saisie num.) | à faire |
| 31 | `droit` | `droitb2/droitb2/` (`Droit_Informatique_CDP_B2 IT_MILILA_2026_vf.pdf` 56p, `RGPD TOGO.pdf` 20p, `RGPD UE.pdf` 88p, questions/TPE) | 3 chapitres (`Droit_Informatique`) + 2 textes RGPD | 6 | Texte structuré | à faire |
| 32 | `react` | **aucun** | 0 | 6 | Éditeur langage (JSX/React — à arbitrer) | à faire |
| 33 | `api-rest-flask` | **aucun** | 0 | 6 | Éditeur langage (Python/Flask — à arbitrer) | à faire |
| 34 | `erp-si` | **aucun** | 0 | 6 | Texte structuré | à faire |
| 35 | `ingenierie-besoin` | **aucun** | 0 | 6 | Texte structuré | à faire |
| 36 | `masterclass-apprendre` | **aucun** | 0 | 6 | Texte structuré (+ Saisie num.) | à faire |
| 37 | `RD-RO` | **aucun** dans `proba_archives_raw` *(présent dans le dépôt : `RD-RO/RO-Cours-Complet-Bases-Detaillees.pdf` 19p, `ref/Algo simplexe.pdf` 14p, `RO-slide1.pdf` 25p, 10 exos, QCM, annales)* | 4 chapitres + slides/annales (dépôt) | 6 | Saisie numérique | à faire |
| 38 | `assembleur` | **aucun** dans `proba_archives_raw` *(présent dans le dépôt : `assembleur/Architecture et Programmation en Assembleur.pdf` 166p, `main.pdf` 100p, 2 CC, 1 EF)* | 6 sections (dépôt) | 6 | Éditeur langage (x86/NASM — à arbitrer) | à faire |
| 39 | `Cyber securite B2` | `Archives_Projets_ZIP/Cyber securite B2.zip` *(et mêmes 16 PDF/PPTX présents dans `Cyber securite B2/` ; `sujet cybersecurite principale (2).pdf` illisible)* | 15 documents thématiques (DAY1, Attaques, Crypto, Nmap, Snort, Firewall, WannaCry, Togo…) | 6 | Texte structuré (+ Terminal) | à faire |
| 40 | `sql` | **aucun** | 0 | 6 | Éditeur langage (SQL / SQLite WASM) | à faire |
| 41 | `csharp` | **aucun** | 0 | 6 | Éditeur langage (C#) | à faire |
| 42 | `ccna` | **aucun** | 0 | 6 | Terminal simulé (IOS) + Saisie num. | à faire |
| 43 | `uml` | `root_clutter/UML 2.0.pdf` (100p, James ADEOLA) | 6 chapitres (`01` à `06`) | 6 | Texte structuré | à faire |
| 44 | `uiux` | **aucun** | 0 | 6 | Texte structuré (+ Saisie num.) | à faire |
| 45 | `docker` | **aucun** *(ni dans `proba_archives_raw`, ni dans `docker/`)* | **0** | 6 | Terminal simulé (Docker) + Texte structuré | à faire **(bloqué : aucun support)** |
| 46 | `infographie` | **aucun** | 0 | 6 | Saisie numérique | à faire |
| 47 | `preparation-web` | **aucun** (module de 12 projets web pratiques conçus pour la plateforme) | 0 | 0 (12 projets) | Éditeur dédié HTML/CSS/JS | à faire |
| 48 | `epreuves` | `root_clutter/Recueil_Epreuves_2024_2025.pdf` (21p) & `Epreuves_Groupées.pdf` (21p) *(+ `epreuves/Recueil_Epreuves_2024_2025.pdf`)* | 1 recueil (6 épreuves) | 0 (8 labs + PDF) | Éditeur langage (mixte) | à faire |

### 2.3 Bachelor 3 (23 cours)

| # | Cours | Chemin du support dans `proba_archives_raw` | Ch. support | Ch. cours | Format | Statut |
|---|---|---|---:|---:|---|---|
| 49 | `b3-algo` | `COURS_B3/SEMESTRE I/Algorithmique/` (`ALGO_B3.pdf` 100p, `tablo_proced.pdf` 24p, 7 fiches exercices/TP) | 6 chapitres (`ALGO_B3.pdf`) + 1 fascicule tableaux/procédures | 6 | Éditeur langage (Python 3 — à arbitrer) | à faire |
| 50 | `b3-cloud-computing` | `COURS_B3/SEMESTRE I/Cloud_computer/COURS CLOUD COMPUTING CDPS ITB3.pdf` (36p) | 3 chapitres (Ch. I–III) | 6 | Texte structuré (+ Saisie num.) | à faire |
| 51 | `b3-devops` | `COURS_B3/SEMESTRE I/Devops/CC_Devops.docx` *(attention : copie de contrôle continu d'une étudiante, aucun support de cours enseignant)* | 0 cours (1 copie CC) | 6 | Texte structuré (+ Saisie num.) | à faire |
| 52 | `b3-document-technique` | `COURS_B3/SEMESTRE I/Linux/Support_Elaboration Document Technique.pdf` (24p, Yan NYAKU — **rangé par erreur dans `Linux/`**) *(+ `Document_technique/document_technique.docx` : guide étudiant Git)* | 1 support de 24p | 6 | Texte structuré | à faire |
| 53 | `b3-etude-quantitative` | `COURS_B3/SEMESTRE I/Etude_quantitative_qualitative/` (`PRESENTATION DE COURS...pptx` 55 diapos, `GUIDE REDACTION MEMOIRE` 27p, Excel) | 1 présentation (55 diapos) + 1 guide mémoire | 6 | Saisie numérique (+ Texte structuré) | à faire |
| 54 | `b3-firewall` | `COURS_B3/SEMESTRE I/firwall/` (`Support de cours Module 1 .pdf` 9p, `Module 2 .pdf` **corrompu/illisible**, `Module 3 .pdf` 8p) | 3 modules (dont 1 corrompu) | 6 | Texte structuré (+ Terminal) | à faire |
| 55 | `b3-github` | **aucun** dossier dédié *(seul un guide étudiant « Logiciel Git pour Windows » existe dans `COURS_B3/SEMESTRE I/Document_technique/document_technique.docx`)* | 0 | 6 | Terminal simulé (Git) + Texte structuré | à faire |
| 56 | `b3-linux` | `COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx` (14 diapos) | 1 support (14 diapos -> 3 chapitres V2) | 3 | Terminal simulé (`shell-sim`) + `analyse` | **livré** |
| 57 | `b3-agile` | `COURS_B3/SEMESTRE I/Methode agiles/Révisions_Agile/` (`Synthèse Méthodologique.md`, 2 PDF examens, `Quiz_Agile.html`, audio `.m4a` ; pas de support magistral) | 1 synthèse de révision + 2 examens | 6 | Texte structuré (+ Saisie num.) | à faire |
| 58 | `b3-pfsense` | **aucun** dossier dédié *(pfSense est traité dans `COURS_B3/SEMESTRE I/firwall/Support de cours Module 1 .pdf` et `Module 3 .pdf`)* | 0 dédié (partagé avec `firwall/`) | 6 | Texte structuré (+ Terminal) | à faire |
| 59 | `b3-reseau-lan` | `COURS_B3/SEMESTRE I/Reseau_Lan/CDP_COURS Réseaux Informatiques  Réseaux LAN-WAN et Interconnexion.pptx` (86 diapos) | 1 présentation (86 diapos) | 6 | Terminal simulé (IOS) + Saisie num. | à faire |
| 60 | `b3-sql` | `COURS_B3/SEMESTRE I/SQL/sql/sql/` (`Cours BDR SQL et Structures de donnees CDP 2025 Part 1.pdf` 65p, TD1, exercice, Projets) | 6 chapitres (`Part 1`) | 6 | Éditeur langage (SQL PostgreSQL — à arbitrer) | à faire |
| 61 | `b3-veille` | `COURS_B3/SEMESTRE I/veille technologique/VEILLE TECHNOLOGIQUE.pdf` (27p, Yan NYAKU) | 1 support (27p) | 3 | Analyse (widgets fermés) | **livré** |
| 62 | `b3-windows-server` | `COURS_B3/SEMESTRE I/Windows_server/` (`Support de cours Module 1 .pdf` 16p, `Module 2.pdf` 20p, `Module 3.pdf` 15p) | 3 modules | 3 | Analyse (widgets fermés) | **livré** |
| 63 | `b3-anglais` | `COURS_B3/Semestre II/Anglais/` (`Session 1 - B3 IT.pdf` 52p, `Session 2 - B3 IT.pdf` 44p) | 2 sessions | 6 | Texte structuré | à faire |
| 64 | `b3-cloud-azure` | `COURS_B3/Semestre II/Cloud Azure/` (`Support de cours Module 1..3.pdf`, 32p) | 3 modules | 6 | Texte structuré | à faire |
| 65 | `b3-cryptographie` | `COURS_B3/Semestre II/Cryptographie/` (`PolyCrypto2010.pdf` 216p/13 ch., `crypto.pdf` 836p, `ch_crypto.pdf` 23p, `CRYPTOGRAPHIE.docx`, TD, TP) | 13 chapitres (`PolyCrypto2010`) + polycopiés/TD/TP | 6 | Saisie numérique (+ Texte structuré) | à faire |
| 66 | `b3-google-cloud` | `COURS_B3/Semestre II/Google Cloud/` (`Support de cours Module 1..4.pdf`, 50p) | 4 modules | 6 | Texte structuré | à faire |
| 67 | `b3-hacking` | `COURS_B3/Semestre II/hacking/Cours CEH.pdf` (94p) | 1 support CEH (94p) | 6 | Terminal simulé + Texte structuré | à faire |
| 68 | `b3-cloud-aws` | `COURS_B3/Semestre II/Services Cloud AWS/` (`Support de cours Module 1.pdf` 19p, `Support de cours Module 2.doc.pdf` 16p) | 2 modules | 6 | Texte structuré | à faire |
| 69 | `b3-supervision` | `COURS_B3/Semestre II/Supervision/` (`UPDATE_CDP_COURS_Supervision...pdf` 26p, `..._UPDATE.pdf` 20p, `.pptx` 14 diapos, 2 procédures Nagios) | 3 parties + 2 procédures Nagios | 6 | Texte structuré (+ Saisie num.) | à faire |
| 70 | `b3-voip` | `COURS_B3/Semestre II/Telephonie_voix_IP/` (`Pratique ToIP VoIP.pdf` 16p, `Reseaux Locaux.pdf` 44p, `Topologie réseaux.pdf` 15p) | 3 documents (dont 1 spécifique VoIP/ToIP) | 6 | Texte structuré (+ Saisie num.) | à faire |
| 71 | `b3-virtualisation` | `COURS_B3/Semestre II/virtulisation/` (`Support de cours Module 1..4.pdf`, 41p) | 4 modules | 6 | Saisie numérique (+ Texte structuré) | à faire |

### 2.4 Cas particulier : les 2 chapitres Bash restants de `b1-linux`

- **Verdict : NON, les supports `cours B1 IT/LINUX/Chap.1..5` et `TP2_Droit_Acces_Fichier_Unix.pdf` NE COUVRENT PAS le scripting Bash.**
- Preuve mesurée sur les 7 fichiers du dossier (`Chap.1_Systeme_Linux.pdf` 21p, `Chap.2_Systeme_Fichier.pdf` 16p, `Chap.3_Installation_Debian_12.pdf` 17p, `Chap.4_Commandes_de_Base_Unix.pdf` 14p, `Chap.5_Gestion_des_Utilisateurs_et_Groupe.pdf` 8p, `TP2_Droit_Acces_Fichier_Unix.pdf` 1p, `New Text Document.txt` 247o) :
  - `Chap.1_Systeme_Linux.pdf` (page 2, *Objectifs généraux du cours*) annonce bien deux objectifs finaux : « Gérer les processus ; Écrire des scripts Shell ».
  - Mais **aucun support de cours correspondant n'est présent dans les archives** : **0 occurrence** de `#!/bin/bash`, `#!/bin/sh`, `read`, `if`, `then`, `fi`, `case`, `esac`, `for`, `while`, `until`, `declare`, `function`, `${...}`, `awk`, `sed`, `grep` ou `|` dans l'ensemble des 6 PDF et du fichier texte.
  - Sur les 20 notions du chapitre sentinelle `Ch.7` de `server/content/b1-linux/notions.json`, **16/20** (toutes les notions de scripting Bash + `vim` + `basename`) sont totalement absentes des supports ; seules 4 commandes déjà citées en passant dans `Chap.5` p. 7 (`who`, `w`, `users`) et `TP2` (`ls -Rl`) y figurent.
- **Conséquence** : ajouter 2 chapitres de scripting Bash à `b1-linux` pour absorber les 18 ateliers `legacy` reviendrait à publier du contenu **non sourcé** (en contradiction avec la règle « le support de l'enseignant dicte le cours »), sauf si le propriétaire fournit les chapitres manquants du Dr Abasse KPEGOUNI ou décide explicitement de les étiqueter en complément hors programme / de retirer les 18 ateliers historiques `legacy`.

---

## 3. Audit par script : commandes et notions présentes dans le cours et absentes du support (`b1-linux`, `b1-algo`, `b1-python`)

Script exécuté (lecture seule, aucun contenu modifié) :
```bash
python3 STEP3_LOG/VAGUE2/audit_notions_vs_supports.py
```
Code de sortie : `0`.

### 3.1 `b1-linux` (vs `cours B1 IT/LINUX/` : `Chap.1..5`, `TP2`, `New Text Document.txt`)
- **Commandes, options et constructions (Ch. 1–6) absentes des supports (19)** :
  - Ch. 1 : `uname`, `uname -r`
  - Ch. 2 : `df -h` *(le support cite `df` seul et `du -ks`, pas `df -h`)*
  - Ch. 3 : `cp -r` *(le support cite `cp` sans `-r`, et `rm -f`/`-rf`)*
  - Ch. 4 : `lsblk`, `sudo`, `swapon`, `apt upgrade` *(le support utilise `su -` et `apt full-upgrade`, jamais `sudo` ni `apt upgrade`)*
  - Ch. 5 : `groups`, `id`, `useradd -m`, `useradd -s`, `useradd -g`, `useradd -G`, `usermod -G`, `usermod -aG` *(le support montre uniquement `useradd toto`, `userdel -r`, `usermod -d ... -m`, `usermod -l`, `passwd`, `whoami`, `who`, `users`, `w`, `groupadd`, `groupdel`)*
  - Ch. 6 : `bash`, `exec` (exécution `./script.sh`), `ls -d`
- **Notions / concepts (Ch. 1–6) absents des supports (14)** :
  - Ch. 2 : `chemin absolu`, `chemin relatif`
  - Ch. 3 : `joker` (`*`, `?`)
  - Ch. 4 : `/etc/fstab`, `image ISO`, `machine virtuelle`, `netinst`, `partitionnement guidé` / `manuel`, `swap` (partition d'échange), `UEFI` / `BIOS` / `partition système EFI`
  - Ch. 5 : `groupe secondaire`
  - Ch. 6 : `droits d'un répertoire` / `traverser un répertoire`, `script shell`, `shebang`
- **Notions sentinelle Ch. 7 (scripting Bash, 16/20 absentes)** : `read`, `read -r`, `if`, `while`, `case`, `for-arith`, `for-in`, `[ ... ]`, `$((...))`, tableaux, sous-chaînes `${...}`, longueur `${#...}`, pipe `|`, fonctions Bash, `basename`, `vim`.

### 3.2 `b1-algo` (vs `cours B1 IT/Algorithmique/` : 12 PDF/PPTX, hors `.pas`)
Le support B1 ne couvre que les **5 premiers thèmes** (Introduction, Pascal, Corps d'un algorithme, Lecture/Écriture/Affectation, Conditions TAS/TAD, Boucles `Pour`/`TantQue`/`Répéter`). **Tout le bloc Ch. 6 à Ch. 10 du cours n'a aucun support B1.**
- **Constructions pseudo-code (Ch. 1–10) absentes des supports (9)** :
  - Ch. 2 : `DIV` *(seul `MOD` apparaît dans `0006`, jamais `DIV`)*, `Formater`
  - Ch. 3 : `Selon` / `FinSelon`
  - Ch. 5 : `SortirDeBoucle`
  - Ch. 6 : `Échanger`, `Tableau` (structure de données 1D)
  - Ch. 7 : `Fonction` / `Retourner` / `FinFonction`, `Procédure` / `FinProcédure`
  - Ch. 8 : `Tableau 2D`
- **Notions / concepts (Ch. 1–10) absents des supports (13)** :
  - Ch. 1 : `table de trace`
  - Ch. 2 : `permutation` / `variable temporaire`
  - Ch. 4 : `accumulateur` / `élément neutre`
  - Ch. 6 : `recherche séquentielle`, `tri par sélection`
  - Ch. 7 : `prédicat` / `fonction booléenne`
  - Ch. 8 : `diagonale` / `anti-diagonale` (matrices)
  - Ch. 9 : `recherche dichotomique`, `récursivité` (`cas de base`, `appel récursif`), `tri à bulles` (`drapeau`)
  - Ch. 10 : `cahier des charges` / `spécification` / `conception`, `débogage` / `cas limites` / `frontière`, `architecture modulaire` / `file d'attente`

### 3.3 `b1-python` (vs `cours B1 IT/PYTHON/` : 5 PDF officiels, 332 pages au total)
La couverture par `Fondamentaux_Python.pdf` (224p) et `INITIATION-PYTHON.pdf` (91p) est **quasi complète** (34/35 notions de `notions.json` présentes).
- **Item de `notions.json` absent des supports (1)** :
  - Ch. 2 : `py.str-case` -> `.upper()` *(seul `.isupper()` figure dans les PDF ; `.lower()` est présent)*
- **Méthodes/fonctions présentes dans `chapitre1..6.js` et absentes des supports (4)** :
  - `.upper()`, `.rstrip()` *(seul `.strip()` est dans les PDF)*, `json.loads()` et `json.dumps()` *(les PDF enseignent `json.load()` et `json.dump()` sur fichiers, pas les variantes chaînes `loads`/`dumps`)*
- **Exceptions nommées dans `chapitre1..6.js` et absentes des supports (3)** :
  - `AttributeError`, `TabError`, `UnboundLocalError`

---

## 4. Point sur `docker` : support et simulateur

1. **Support dans `proba_archives_raw` et dans le dépôt : AUCUN.**
   - Vérification exhaustive des répertoires et des archives `.zip` de `/home/rd/Desktop/proba_archives_raw` et du dossier `docker/` du dépôt : **0 PDF, 0 PPTX, 0 DOCX, 0 support enseignant**. Les seules occurrences du mot `docker` dans les archives sont des copies antérieures du site lui-même (`revi-mu-plateforme/`, captures `docs_legacy/`).
   - **Arrêt acté** : aucun travail de reconstruction ne peut démarrer sur `docker` sans support enseignant (ou décision écrite explicite du propriétaire).
2. **Commandes Docker du cours actuel vs simulateur existant (`shell-sim-engine.js`)** :
   - Le seul terminal simulé du dépôt (`assets/js/engines/shell-sim-engine.js`) implémente **29 commandes Linux uniquement** (`bash`, `cat`, `cd`, `chage`, `chgrp`, `chmod`, `chown`, `cp`, `echo`, `find`, `getent`, `groupadd`, `groupdel`, `groups`, `id`, `ln`, `ls`, `mkdir`, `mv`, `passwd`, `pwd`, `rm`, `sudo`, `touch`, `uname`, `useradd`, `userdel`, `usermod`, `whoami`).
   - **Commandes Docker gérées par le simulateur : 0 / 35** (aucun gestionnaire `docker`, ni dans `shell-sim-engine.js`, ni dans `assets/js/execution-router.js`, ni dans `server/services/execution/languages.js`).
   - **Commandes Docker présentes dans `server/content/docker/chapitre1..6.js` (35 sous-commandes, toutes NON gérées)** :
     - Images & registre : `docker pull`, `docker push`, `docker images`, `docker tag`, `docker rmi`, `docker history`, `docker login`, `docker image prune`, `docker system df`, `docker build`
     - Cycle de vie conteneurs : `docker run`, `docker create`, `docker start`, `docker stop`, `docker kill`, `docker pause`, `docker unpause`, `docker rm`, `docker ps`, `docker exec`, `docker attach`, `docker logs`, `docker inspect`, `docker top`, `docker stats`, `docker info`
     - Réseau & volumes : `docker network create`, `docker volume create`
     - Compose : `docker compose up`, `docker compose down`, `docker compose ps`, `docker compose logs`, `docker compose stop`, `docker compose rm`, `docker compose delete`
   - Les 18 exercices actuels de `server/exercises/docker.js` sont tous en `language: 'shell'` (scripts `awk` hors programme, 0 commande `docker`).

---

## 5. Coût de `b3-linux` et explication du linter (10 exercices contrôlés sur 20)

### 5.1 Répartition exacte du coût de la session `abfece75-f322-4e38-9e4a-1429f7f95dfd` (+ 3 relecteurs)

Mesure directe sur `/home/rd/.gemini/antigravity/brain/abfece75-f322-4e38-9e4a-1429f7f95dfd/.system_generated/logs/transcript.jsonl` (steps 0–765) et les 3 transcriptions des subagents `code-reviewer` (`61ccf7f9`, `42a20df1`, `afa64102`) :

| Poste | Steps | Appels LLM | `output_tokens` | `input_tokens` | `cache_read_tokens` |
|---|---|---:|---:|---:|---:|
| **A. Travaux hors `b3-linux` (préalables + nettoyage 28 chapitres)** | **0–355** | **116** | **150 661** | **1 401 266** | **24 899 403** |
| — `A_FAIRE.md` (`c81f801e`) | 0–167 | 65 | 52 818 | 287 405 | 9 385 340 |
| — Recherche archives `b3-linux` + automatisation §4 (`a33c066d`) | 168–226 | 24 | 36 035 | 319 626 | 6 209 567 |
| — **Nettoyage des 28 chapitres livrés** (`check-v2-chapter.js` + 4 biais G8 `b1-linux`/`b1-algo`) | **227–265** | **10** | **10 477** | **679 482** | **2 632 434** |
| — **Alignement PDF `b1-droit` Ch. 1–5 + Ch. 6 complément + `SOURCES.md`** (`184e1693`) | **266–355** | **17** | **51 331** | **114 753** | **6 672 062** |
| **B. Construction de `b3-linux` seul (commit `4b4ce78b`)** | **356–765 + 3 sub.** | **154** | **339 666** | **1 126 722** | **37 610 805** |
| — Analyse PPTX + extension `shell-sim-engine.js` + tests `shell-sim` | 356–419 | 16 | 14 069 | 117 207 | 6 310 209 |
| — Archivage non-sourcés + rédaction Ch. 1–3, 20 exercices, 7 pages, `notions.json` | 420–596 | 44 | 127 287 | 207 207 | 8 705 732 |
| — 3 relecteurs indépendants A.6 (`61ccf7f9` 38 309 / `42a20df1` 35 276 / `afa64102` 37 372) | subagents | 51 | 110 957 | 695 424 | 7 087 708 |
| — Cycle de correction après relecteurs + journaux `b3-linux-ch1..3.md` | 597–675 | 18 | 58 208 | 103 241 | 5 567 416 |
| — Adaptation 12 bancs de tests + vérifs + captures + build + rapport + commit | 676–765 | 25 | 29 145 | 103 643 | 9 939 740 |
| **TOTAL SESSION + SUBAGENTS** | **0–765 + 3 sub.** | **270** | **490 327** | **2 527 988** | **62 510 208** |

Remarques de réconciliation avec `RAPPORT_b3-linux.md` :
- Le rapport initial avait coupé à `step 389 / 390` (imputant à tort aux « Préalables » les steps 356–389, soit le début de `b3-linux` et l'édition de `shell-sim-engine.js`) et arrêté le comptage au step 758 (avant écriture du rapport et commit aux steps 760–764).
- En réaffectant exactement par commit : **nettoyage des 28 chapitres seuls = 10 477 `output_tokens`** (**61 808** en incluant la mise en conformité PDF de `b1-droit` dans le même commit `184e1693`), contre **339 666 `output_tokens` pour la construction de `b3-linux`** (soit **113 222 jetons de sortie / chapitre**, dont **42 429 / chapitre** pour la rédaction initiale, **36 986 / chapitre** pour la relecture indépendante, **19 403 / chapitre** pour le cycle de correction, **4 690 / chapitre** pour `shell-sim` et **9 715 / chapitre** pour les 12 bancs de tests et vérifications).

### 5.2 Pourquoi `lint-course-dictates-exercise.js` n'a contrôlé que 10 exercices sur 20 pour `b3-linux`

Preuve dans `scripts/lint-course-dictates-exercise.js` (lignes 32 et 258–260) et sortie de `node scripts/lint-course-dictates-exercise.js --course b3-linux --json` :
- Un fichier `notions.json` déclare un **seul** langage (`"lang": "bash"` dans `server/content/b3-linux/notions.json`).
- Le linter mappe les langages d'exercices via `LANG_OF = { shell: 'bash', 'shell-sim': 'bash', bash: 'bash', algo: 'pseudo', pseudo: 'pseudo', python: 'python', analyse: 'analyse' }` (ligne 32), puis filtre strictement :
  ```js
  const linted = exercises.filter((e) => LANG_OF[e.language] === lang);
  result.uncovered = uncoveredOf(exercises.filter((e) => LANG_OF[e.language] !== lang));
  result.checked = linted.length;
  ```
- Comme `b3-linux` comporte **10 exercices `shell-sim`** (`LANG_OF['shell-sim'] === 'bash'` -> contrôlés) et **10 exercices `analyse`** (`LANG_OF['analyse'] === 'analyse' !== 'bash'`), ces 10 exercices `analyse` sont automatiquement classés dans `uncovered` (`"uncovered": [{"language": "analyse", "exercises": 10, "courses": ["b3-linux"]}]`, `"checked": 10`) et ne sont **pas vérifiés** par l'extracteur `analyse` (`extractAnalyseConcepts`) dans un cours dont le registre a `lang: "bash"`. *(Le même angle mort existe sur tout cours mixte `shell-sim`/`python`/`pseudo` + `analyse`, comme `b1-linux`.)*
