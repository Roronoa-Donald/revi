# Audit du cours : `assembleur` — Architecture & Programmation en Assembleur (B2)
> **Navigation Cours `assembleur`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `assembleur` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **24/48 (50 % strict)**, **36/48 (75 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **72** tests (`[Cas N]` : 18, `[Question N]` : 0, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

---

## OVERVIEW
- **Identifiant et Niveau** : `assembleur` (`idPrefix: asm2`, niveau Bachelor 2 / `b2`, Cluster 10 — Architecture Bas Niveau).
- **Titre déclaré** : *« Architecture & Programmation en Assembleur B2 — Du Transistor au Noyau Linux »* (`server/content/assembleur.js:31`).
- **Architecture de génération** : Module principal `server/content/assembleur.js` + 13 sous-modules dans `server/content/assembleur/` (`chapitre1.js` à `chapitre6.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, `pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`, `pages/helpers.js`).
- **Pages HTML servies (`assembleur/`)** : 24 fichiers au total, dont les 13 pages du kit **plus 11 fichiers bruts/orphelins exposés directement dans le dossier public** : 5 PDF comprenant **les vrais sujets de Contrôle Continu et d'Examen Final 2024-2025 du Collège de Paris Supérieur** (`Architecture et Programmation en Assembleur.pdf`, `CC_2024_2025_CdP_B2A_.pdf`, `CC_2024_2025_CdP_B2B_.pdf`, `EF_Architecture_Programmation_Assembleur_2024_2025_CdP_B2A_B_ (1).pdf`, `main.pdf`), une photo WhatsApp (`WhatsApp Image 2026-04-21 at 09.35.03.jpeg`), et 5 fichiers HTML/JS/CSS legacy (`chapitres/examens.html`, `chapitres/exercices.html`, `qcm-100.js`, `assets/css/style.css`, `assets/js/main.js`).
- **Catalogue d'exercices** : `server/exercises/assembleur.js` (832 lignes, 18 exercices `asm2-c1-e1` à `asm2-c6-e3`, tous en pseudo-langage `analyse` au format `[Cas N]`).
- **Verdict synthétique** : Le cours théorique (`server/content/assembleur/chapitre1.js` à `chapitre6.js`, ~1 800 lignes) est d'une excellente densité technique et présente l'immense mérite d'inclure à la fois l'architecture **x86 / x86_64 (NASM, ELF, cdecl, System V ABI)** et l'architecture **microcontrôleur AVR ATmega328P (Harvard, Flash/SRAM/EEPROM, registres DDR/PORT/PIN, instructions LDI/LDS/STS/IN/OUT)** exigée par les examens officiels du Collège de Paris Supérieur. En revanche :
  1. **Rupture sur l'atelier pratique (`language: "analyse"`) et vestiges d'énoncés Python dans les indices** : l'étudiant n'écrit jamais une seule ligne de code assembleur (ni NASM x86 ni AVR) dans les 18 exercices, qui ont été convertis en grilles de calcul manuel `[Cas N]`. Pire, **les indices (`hints`) de `asm2-c2-e1`, `asm2-c5-e1` et `asm2-c6-e3` contiennent encore du code Python copié-collé de l'ancienne version Python** (`Convertissez avec int(val_hex, 16)`, `Formate avec {:016X}`, `Initialisez un dictionnaire reg = {"EAX": 0...}`) qui n'a aucun sens pour un étudiant remplissant une grille texte `[Cas 1]` !
  2. **Fuite de sujets d'examens officiels et d'une image WhatsApp dans le dossier public `assembleur/`** : les PDF `CC_2024_2025_CdP_B2A_.pdf`, `CC_2024_2025_CdP_B2B_.pdf`, `EF_Architecture_Programmation_Assembleur_2024_2025_CdP_B2A_B_ (1).pdf` et `WhatsApp Image 2026-04-21 at 09.35.03.jpeg` sont servis publiquement dans le dossier du cours.
  3. **Double échappement `&amp;amp;` dans `assembleur/index.html`** et **biais de longueur dans les QCM** (24/48 = 50,0 % strict, **36/48 = 75,0 % ex-aequo** sur 4 options).

---


---

## CONSTATS_PROVISOIRES

### `EXO-C10-ASM-01` — Vestiges de code Python dans les indices (`hints`) et phrases tronquées dans les énoncés (`brief`) après conversion en `analyse`
- **Gravité** : Majeure
- **Preuves** : `server/exercises/assembleur.js:144, 148` (`asm2-c2-e1` : `int(val_hex, 16)`, `{:016X}`, `chaque cas. 0x1122334455667788 ).`), `L156` (`asm2-c2-e2` : `chaque cas..255)`), `L204` (`asm2-c3-e3`), `L252, 256` (`asm2-c5-e1` : `reg = {"EAX": 0...}`, `int(source)`), `L288` (`asm2-c6-e1`), `L316` (`asm2-c6-e3` : `[ebp+{4 + 4*k}]`).
- **Impact** : Déroute complètement l'apprenant qui travaille dans une grille de texte `[Cas N]` et reçoit des consignes de programmation Python ainsi que des phrases grammaticalement cassées.
- **Remédiation** : Nettoyer les 5 `brief` tronqués (ainsi que les balises LaTeX brutes `$A - B$` dans `asm2-c2-e3`, `asm2-c5-e3`, `asm2-c6-e2`) et réécrire en français méthodologique (vouvoiement, sans syntaxe Python) les `hints` de `asm2-c1-e2`, `asm2-c1-e3`, `asm2-c2-e1`, `asm2-c3-e1`, `asm2-c4-e1`, `asm2-c5-e1` et `asm2-c6-e3`.

### `SRC-C10-ASM-01` — Fuite de 5 PDF bruts (dont 3 sujets d'examen CC/EF), d'une image WhatsApp et de 5 fichiers legacy dans `assembleur/`
- **Gravité** : Majeure
- **Preuves** : `assembleur/CC_2024_2025_CdP_B2A_.pdf`, `assembleur/CC_2024_2025_CdP_B2B_.pdf`, `assembleur/EF_Architecture_Programmation_Assembleur_2024_2025_CdP_B2A_B_ (1).pdf`, `assembleur/Architecture et Programmation en Assembleur.pdf`, `assembleur/main.pdf`, `assembleur/WhatsApp Image 2026-04-21 at 09.35.03.jpeg`, `assembleur/chapitres/examens.html`, `assembleur/chapitres/exercices.html`, `assembleur/qcm-100.js`.
- **Impact** : Expose publiquement les PDF d'épreuves officielles et alourdit le build statique `dist/` de plus de 12 Mo de fichiers non protégés ou dupliqués.
- **Remédiation** : Déplacer les 5 PDF et l'image WhatsApp vers `/home/rd/Desktop/proba_archives_raw/` et supprimer les 5 fichiers HTML/JS/CSS legacy du dossier `assembleur/`.

### `PED-C10-ASM-01` — Double échappement HTML `&amp;amp;` dans `server/content/assembleur.js` et les titres de chapitres
- **Gravité** : Mineure
- **Preuves** : `server/content/assembleur.js:31` (`Architecture &amp; Programmation`), `server/content/assembleur/chapitre1.js:10` à `chapitre6.js:10` (produisant `&amp;amp;` dans `assembleur/index.html`).
- **Impact** : Affiche littéralement `&amp;` au lieu de `&` dans certains titres de la page d'accueil.
- **Remédiation** : Remplacer `&amp;` par `&` dans les chaînes JS passées au moteur de templating du kit (qui échappe déjà le HTML).
