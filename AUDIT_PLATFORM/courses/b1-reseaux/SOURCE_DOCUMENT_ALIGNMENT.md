# Audit du cours : `b1-reseaux` — Architecture des réseaux (`B1`) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-reseaux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

- **Inventaire complet des supports bruts** (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/Architecture réseau/`, **12 fichiers**) :
  1. `ARCHITECTURE DES RESEAUX - COLLEGE DE PARIS -1.pdf` (82 pages extraites via `pdftotext` — support principal : types de réseaux, topologies, supports, OSI, TCP/IP, adressage, sous-réseaux, puis chapitres avancés pp. 72–82).
  2. `ARCHITECTURE DES RESEAUX - COLLEGE DE PARIS -2.pdf` (27 pages extraites — doublon des chapitres de base + partie Télécoms & WAN pp. 5–27 : PSTN, câbles télécom, xDSL, GSM, FTTH).
  3. `ARCHITECTURE DES RESEAUX - COLLEGE DE PARIS -3.pdf` (15 pages extraites — initiation TP Cisco Packet Tracer et configuration de base d'un switch/terminaux).
  4. `projet1.fls` (archive ZIP Filius 2.9.4 contenant le XML d'une topologie simulée de poste/switch/serveur — inspectée en XML).
  5–12. `video  du cours/Media01.mp4` à `Media08.mp4` (8 séquences vidéo binaires — **non transcrites / non visionnées** ; seule la structure du dossier et les noms ont été inventoriés).
- **Manquants importants par rapport aux sources** :
  - **PDF1 (pp. 72–82)** : Cloud et virtualisation, Campus LAN vs Data center, flux North/South vs East/West, architecture Spine & Leaf, SDN/NFV et Cisco ACI totalement absents du cours publié.
  - **PDF2 (pp. 5–27)** : Tout le volet Télécoms & WAN (PSTN, modems, xDSL, liaisons mobiles GSM, fibre FTTH) omis.
  - **PDF3 (pp. 5–15) & `projet1.fls`** : Toute la dimension TP de simulation réseau (Packet Tracer et Filius) est absente, remplacée artificiellement par l'ancien atelier Bash puis les grilles texte `analyse`.
- **Ajouts et corrections légitimes apportés par le cours publié** :
  - Correction bienvenue de fautes graves présentes dans `PDF1` : `PDF1` définissait par erreur `PAN = Campus Area Network` (corrigé en `Personal Area Network`) et `CAN = Controller Area Network` en contexte LAN (corrigé en `Campus` / échelle locale).
  - Enrichissement par des références normatives externes exactes absentes des PDF (RFC 1512, RFC 3021 pour `/31`, RFC 4301 IPsec, RFC 9542 OUI/MA-L).
- **Déformations / régressions par rapport aux sources** :
  - L'adaptation de l'atelier en scripts Bash puis en grilles texte `analyse` dénature la pratique réseau réelle (topologies `projet1.fls` / Packet Tracer) tout en créant une erreur (`trame c1`) et une contradiction (`hint 3` de `re-c5-e3`) absentes du support PDF d'origine.

---
