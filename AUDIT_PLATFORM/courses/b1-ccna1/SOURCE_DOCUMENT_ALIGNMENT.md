# Audit du cours : `b1-ccna1` — CCNA 1 (`B1`) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-ccna1`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

- **Inventaire complet des supports bruts** (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/CCNA1/`, **2 fichiers**) :
  1. `COURS CCNA1_CDP_PROF AHOULOUMI.pdf` (144 pages, inspecté intégralement via `pdftotext` — support complet couvrant introduction, histoire, équipements, câbles UTP/fibre, OSI/TCP-IP, Ethernet/SOHO/trames, WAN/IPv4/routage, CLI IOS et configuration de base du switch Catalyst 2960).
  2. `CHAPITRE 1_2_3_COURS CCNA1_CDP_PROF AHOULOUMI.pptx` (65 slides, inspecté intégralement via Python `zipfile` + XML — version diaporama des 3 premiers chapitres du PDF).
- **Manquants par rapport aux sources** :
  - **Historique** (PDF pp. 7–17 : télégraphe Chappe/Morse, Bell, ARPANET) non repris (choix éditorial acceptable en B1).
  - **Wi-Fi d'entreprise** (PDF pp. 22–23 : point d'accès autonome vs léger et contrôleur WLC) absent de Ch1/Ch3.
  - **Fibre optique détaillée** (PDF pp. 36–38, 72 : multimode saut/gradient d'indice, sources LED vs laser, tableau comparatif des portées 500 m / 40 km) fortement simplifiée.
  - **Pratique CLI pas-à-pas** (PDF pp. 108–119 : configuration port série PuTTY `9600-8N1`, `?` aide contextuelle, complétion `Tab`, `hostname harold`) et liste des serveurs d'authentification externes `TACACS+` / `RADIUS` (PDF p. 124) absents des chapitres 5–6.
  - **Slide 44 PPTX / PDF p. 46** : utilisent explicitement **"Internet"** pour la couche 3 du modèle TCP/IP à 5 couches (contrairement à Ch2 `chapitres-1-3.js:214` qui a remplacé par `"réseau"`, tout en laissant `"internet"` dans les exercices).
- **Ajouts et corrections bénéfiques par l'auteur** :
  - Correction d'une erreur physique dans `PDF` p. 37 (`1310 nm` donné comme minimum d'atténuation de la silice corrigé en **`1550 nm`** dans Ch1 et le QCM).
  - Actualisation normative Cisco IOS XE 17.10 : durée `exec-timeout` par défaut (`5` → `10 min`) et taille minimale de clé RSA SSH (`768` bits → **`2048 bits`**), liens officiels Cisco ajoutés.
- **Ajouts non sourcés** :
  - Toute la couche **Bash** (`b1-ccna1.js`, `atelier.html`) et l'ensemble d'**`exercices/exercices.html`** (IPv6, Port Security, `ping`, `traceroute`, `banner motd`, `service password-encryption`) sont absents des deux supports sources du Prof. Ahoulioumi.

---
