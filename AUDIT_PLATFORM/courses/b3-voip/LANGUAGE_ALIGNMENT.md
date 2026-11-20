# Audit Pédagogique, Exercices, Langage & Sources — `b3-voip` (Téléphonie VoIP B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-voip`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 5: LANGUAGE_ALIGNMENT

| Dimension | Constat vérifié | Preuve exacte |
|---|---|---|
| **Langage / outil enseigné dans le cours** | **Configuration Asterisk** (`/etc/asterisk/sip.conf`, `extensions.conf`, `voicemail.conf`, `queues.conf`), CLI `asterisk -rvvv`, `iptables` / `fail2ban`, analyse Wireshark/SDP | `chapitre3.js`, `chapitre4.js`, `chapitre6.js` |
| **Langage configuré dans les 18 exercices & l'atelier** | **`analyse`** (comparateur de chaînes côté serveur `runner.js` — zéro compilation, zéro exécution de code, zéro Asterisk/Bash/Python) | `server/exercises/b3-voip/b3-voip.js`, `b3-voip/atelier.html`, `b3-voip/chapitres/chapitre1..6.html` (`data-language="analyse"`) |
| **Éditeur client (Monaco) & Runtime** | Monaco s'ouvre en mode texte brut pour des blocs `[Question N]` / `[Cas N]` ; `atelier.html` expose un `data-stdin="INVITE sip:706438029@voip.lan\nCODEC G.711 PCMA\nERLANG_B TRAFIC=6.0 CANAUX=10"` purement factice | `b3-voip/pages/accueil.js:243-250` |
| **Promesses trompeuses sur l'accueil (`index.html`)** | Statbar : **`18 Exercices de code exécutables`** ; Carte : **`18 Ateliers de Programmation Pratique`** (*« pour coder et simuler... »*) | `server/content/b3-voip/pages/accueil.js:109,133-134` |
| **Promesses trompeuses sur le sommaire (`sommaire.html`)** | Carte : **`Atelier de Code`** (*« Console interactive intégrée avec éditeur Monaco pour tester vos algorithmes de traitement ToIP... »*) | `server/content/b3-voip/pages/accueil.js:190-191` |
| **Promesses trompeuses sur l'atelier (`atelier.html`)** | Titre `<h1>` : **`Atelier de Code Interactif — Téléphonie VoIP & ToIP`** ; Meta description : **`Console interactive Python 3 pour concevoir et tester des algorithmes de téléphonie IP, Asterisk et traitement audio.`** | `server/content/b3-voip/pages/accueil.js:239-240,272` |
| **Promesses trompeuses sur le catalogue (`exercices.html`)** | Fil d'Ariane : **`Ateliers de code`** ; `<h1>` : **`Catalogue des 18 Ateliers de Code Interactifs`** ; Lead : **`18 ateliers de programmation pratique`** ; Meta description : **`Inventaire des 18 ateliers de code interactifs Python 3 du cours Téléphonie VoIP B3.`** | `server/content/b3-voip/pages/examens-exercices.js:609,639-640,652` |
| **Contradictions internes aux exercices** | `vo3-c1-e1` brief écrit `int(BITRATE_KBPS * 1000 * PTIME_MS / 1000 / 8)` (expression Python) dans un exercice `analyse` qui attend du texte rempli à la main | `server/exercises/b3-voip/b3-voip.js:5-12` |

---
