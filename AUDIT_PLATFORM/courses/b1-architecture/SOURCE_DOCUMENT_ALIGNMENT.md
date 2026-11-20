# Audit du cours : `b1-architecture` — Circuit logique & architecture des ordinateurs (`B1`) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-architecture`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

### Inventaire complet des supports bruts (57 fichiers — dossier `Circuit logique et architecture des ordinateurs/`)

Répertoire : `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Circuit logique et architecture des ordinateurs/` :

1. `Fiche revision Architecture.pdf` (783 495 B — PDF 4 p., 20 composants + Q2 `1000 Mo * 1024 = 1 024 000 Ko` + critères CPU + vidéo + attaque virale + 20 QCM + 4 exos partie B dont schémas/équations graphiques non extractibles `B/3` et `B/4`).
2. `RAPPORT DE TP-CIRCUIT LOGIQUE ET ARCHITECTURE DES ORDINATEURS (1)-1.pdf` (371 818 B — modèle de rapport TP démontage UC du 14/11/2025).
3. `RAPPORT DE TP-CIRCUIT LOGIQUE ET ARCHITECTURE DES ORDINATEURS.docx` (62 704 B — version DOCX du même modèle).
4. `Support cours_Circuit log Archi_B1_Ayivi Togbassa_CPS_24.pdf` (7 650 379 B — **support magistral principal**, 110 pages, Georges Ayivi-Togbassa, Nov 2024 : Ch1 Généralités + unités, Ch2 Numération et codage, Ch3 Combinatoire + séquentiel + analogique/logique `74HC04` + UAL, Ch4 Architecture PC + Von Neumann + CPU/bus/annexes).
5. `TP  ATO-Démontage UC.pdf` (701 313 B — fiche TP 2h du 13/11/2025 démontage/remontage PC de bureau, consigne sécurité ESD, barème /18).
6. `EXO CIRCUIT LOGIQUE/RAPPORT DE TP-CIRCUIT LOGIQUE ET ARCHITECTURE DES ORDINATEURS.docx` (944 398 B — rapport illustré groupe B1 A IT analysant un PC HP Pro Micro-ATX `LGA1155`).
7. `EXO CIRCUIT LOGIQUE/RAPPORT DE TP-CIRCUIT LOGIQUE ET ARCHITECTURE DES ORDINATEURS.pdf` (1 267 582 B — export PDF du même rapport).
8. `EXO CIRCUIT LOGIQUE/PHOTO/SERIES D'EXERCICES COLLEGE DE PARIS.pdf` (315 839 B — **document hors sujet mal classé** : *"Exercices Statistiques descriptives"*, BOUWE Abalo, 11 nov. 2025, 24 exercices de statistiques descriptives/inférentielles).
9. `EXO CIRCUIT LOGIQUE/TD Circuit logique/TD_1 Circuit log archi ordi 2025_AYIVI-T.pdf` (751 512 B — fiche TD n°1 : questions pionniers/Von Neumann/SE/quantum, exercices stockage/compression, situation-problème *« Équiper un cybercafé »*, tableau conversions bases 2/8/10/16).
10–57. **48 photographies WhatsApp** (`EXO CIRCUIT LOGIQUE/PHOTO/WhatsApp Image 2025-11-15 à ...jpg`, formats `750×1000` et `1000×750`, tailles 31 Ko à 122 Ko, incluant plusieurs doublons binaires exacts et des copies `- Copie`). L'inspection de 5 échantillons (`09.18.21_bcbf2f18 - Copie (2).jpg`, `09.18.24_8df59415.jpg`, `09.18.31_637b3f2d.jpg`, `09.18.33_232803a7.jpg`, `16.03.03_9b816eb3.jpg`) confirme qu'il s'agit des photos matérielles prises lors du TP de démontage de l'unité centrale HP Pro (`H-POPEYE-H61-uATX` LGA1155, RAM DDR3, ventirad, bloc d'alimentation ATX), **sans** photo de tableau d'exercices de portes logiques. (Liste complète des 48 noms relevée lors de l'audit ; seules 5 images ont été inspectées visuellement.)

### Analyse de l'alignement sources ↔ cours publié

- **Forte couverture des chapitres centraux** : L'essentiel du polycopié `Support cours...pdf` (Ch1 définitions/histoire/OS/unités, Ch2 bases/conversions/BCD/ASCII/signés/C1/C2, Ch3 portes/Boole/De Morgan/Karnaugh/additionneur/décodeur/multiplexeur/RS/D/JK/registres/compteurs, Ch4 von Neumann/PC/périphériques) et la quasi-totalité des questions de révision de `Fiche revision Architecture.pdf` (20 composants, critères CPU, connecteurs vidéo, QCM `DIMM`/`CMOS`/`M.2`/`PCIe x16`) ont été intégrées et clarifiées.
- **Amélioration légitime** : Ch1 distingue proprement les préfixes SI (`ko = 1000`) et IEC (`Kio = 1024`), là où le PDF p. 11/16 et `Fiche revision` Q2 mélangeaient `1 Mo = 1024 Ko` ; plusieurs coquilles du PDF (`Video Grapgics Area`, `Soutridge`, `elementatires`) ont été nettoyées.
- **Manquants par rapport aux sources** :
  - `Support cours...pdf` : `FLOPS`, `FPS`, consommation `W`, définition vs `DPI` / luminance / contraste (I.5) ; soustraction, multiplication et division binaires posées (pp. 23–24) ; **code Gray** dédié, **Unicode / UTF-8 / EBCDIC / codes-barres** (pp. 25–28) ; section **III. D'une grandeur analogique à un niveau logique (`74HC04`, seuil `Vcc/2`)** (pp. 56–58) ; **comparateur** et **démultiplexeur** détaillés ; **registres internes du CPU (`PC`, `IR`, `Accumulateur`, `Flags`, `Stack Pointer`), bus `FSB` et cycle pré-boot/boot/post-boot** (pp. 97–108).
  - `TP ATO-Démontage UC.pdf` et `TD_1` : protocole de sécurité matérielle du TP (décharge condensateurs, ESD, pâte thermique, détrompeurs) et situation-problème *« Équiper un cybercafé »* (`200 Mbps`, `400 films × 700 Mo`, `1366×768 vs 1920×1080`) non exploités.
  - Absence totale des **schémas symboliques des portes logiques** et des **chronogrammes visuels** pourtant centraux dans le PDF (pp. 32–55) et demandés à la question 6 de `Fiche revision`.
- **Ajouts non sourcés** :
  - Toutes les références **Bash/shell** (`b1-architecture.js`, `atelier.html`, encadrés des Ch2, Ch4, Ch5, Ch6).
  - La totalité de **`exercices/exercices.html`** (AMAT, IEEE 754, MESI, Amdahl, NUMA, RAID 10, TDP) sans aucun lien avec les sources de Georges Ayivi-Togbassa.
  - Document parasite **`SERIES D'EXERCICES COLLEGE DE PARIS.pdf`** (statistiques descriptives de BOUWE Abalo) présent par erreur dans l'archive brute.

---
