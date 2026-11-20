# Audit du cours : `b1-bureautique` — Bureautique (`B1`)
> **Navigation Cours `b1-bureautique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-bureautique` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **26/48 (54.2 % strict)**, **33/48 (68.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **30** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **104** tests (`[Cas N]` : 1, `[Question N]` : 17, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / Parcours** : `b1-bureautique` (`Bureautique B1 — Word, Excel, PowerPoint`), niveau **Bachelor 1**, mode **généré** (`scripts/generate-courses.js` + `scripts/generate-code-labs.js`).
- **Périmètre inspecté** :
  - Contenu JS : `server/content/b1-bureautique.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`.
  - Pages HTML générées (13 fichiers) : `index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`.
  - Catalogue d'exercices : `server/exercises/b1-bureautique.js` (18 exercices, `bu-c1-e1` à `bu-c6-e3`), moteur `runner.js`, `routes/qcm.js`, `routes/exercises.js`.
  - Supports bruts (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/Bureautique/Supports de cours Bureautique.zip`, 1 archive contenant **3 PDF**) : `Support de cours Word.pdf`, `Support de cours EXCEL.pdf`, `Support de cours PowerPoint.pdf` (tous extraits et lus intégralement via Python `zipfile` + `pdftotext`).
- **Prérequis déclarés vs réels** : Aucun prérequis logiciel préalable (initiation Word, Excel, PowerPoint). En pratique, les chapitres 1–6 restent très accessibles pour un débutant, **sauf** deux ruptures : (1) la page `exercices/exercices.html` suppose la maîtrise d'un tableur avancé (références `$A$1`, `RECHERCHEV`, `INDEX`/`EQUIV`, TCD, graphiques, macros) non enseigné dans le cours ; (2) les descriptions d'interface supposent un environnement **Office 2007** (*Bouton Office*, *7 onglets par défaut*) qui déconcertera un apprenant travaillant en 2026 sur Office 2016/365 ou LibreOffice.
- **Objectifs annoncés** : Maîtriser l'interface et la mise en page Word, la prise en main et les formules Excel (statistiques, textes, `SI`, compteurs conditionnels) et la création/diffusion d'un diaporama PowerPoint.
- **Statistiques exactes observées** :
  - Chapitres : **6** (Word Ch1–Ch2, Excel Ch3–Ch5, PowerPoint Ch6)
  - QCM de chapitres : **48** questions (`8 × 6`, 0 défaut structurel dans les HTML générés)
  - Banque `mastery` (`pages.js:449`) : **10** questions (dont **1 corrompue** au parsing côté `server/routes/qcm.js:128`)
  - Flashcards (`cartes.html`) : **30** cartes
  - Examens blancs (`simulateur-examen.html`) : **2** sujets + 10 QCM finaux
  - Exercices (`server/exercises/b1-bureautique.js`) : **18** (`3 × 6` chapitres), tous en `language: "analyse"` (`Étude de cas`). Exécution automatisée des `solution` via `runner.js` + `execService.execute` : **18/18 passent** (avec tolérance vérifiée sur les espaces autour de `>=` et l'absence d'accents).
- **Appréciation structurée** : Ce cours présente **la meilleure réécriture d'exercices du Cluster 02** : **17 exercices sur 18** ont été transformés en études de cas contextualisées réalistes (Togo Distribution, Clinique Saint-Joseph, Librairie des Nations) avec questions numérotées `[Question 1..6]`. Cependant, il souffre encore de défauts majeurs : (1) des promesses et instructions **Bash** obsolètes partout (`index.html`, `sommaire.html`, `chapitre5.html`, `formules.html`, et surtout `atelier.html` qui décrit des boutons et une zone `Entrée du programme` absents de l'UI `analyse`) ; (2) un exercice oublié lors de la refonte, **`bu-c5-e3`** (« Le SI imbriqué »), resté sous forme de grille Bash `[Cas N]` avec format de sortie caché ; (3) un découplage total de **`exercices/exercices.html`** (`pages.js:504-578`), hors programme B1 de bout en bout ; (4) un cours collé sur **Office 2007** issu d'un polycopié de lycée (`2nde G2/G3`, `Terminale G2`) omettant tableaux/images Word et graphiques Excel.

---


---

## CONSTATS_PROVISOIRES

- **`LANG-C02-02` — Gravité : CRITIQUE** — **Annonces Bash et UI cassée dans `atelier.html` (`analyse`), `chapitre5.html` et `formules.html`**
  - *Preuves exactes* : `server/content/b1-bureautique.js:11-13,45`, `chapitres-4-6.js:169` (*« if/elif/else »*), `pages.js:143-220` (`Ctrl + Entrée exécute le script`, `Entrée du programme`, `read`, `déplie... saisis-les`, *"Trois lignes attendues"* pour 4 affichées), `pages.js:329` (`"bash : if / elif / else — meme ordre, memes bornes"`). En mode `analyse`, `code-lab.js` masque `stdinBlock` et `runBtn`.
  - *Impact* : L'apprenant en bureautique B1 est confronté à un tutoriel inutilisable et à de la syntaxe Bash/Python hors sujet au beau milieu d'un cours Excel.
  - *Remédiation* : Purger toutes les mentions Bash / `if/elif/else` / `Entrée du programme` / `Ctrl+Entrée` de `b1-bureautique.js`, `chapitres-4-6.js`, `pages.js` (`atelier.html` et `formules.html`), et rédiger `atelier.html` au vouvoiement pour l'éditeur d'étude de cas réel.

- **`EXO-C02-06` — Gravité : CRITIQUE** — **`bu-c5-e3` (« Le SI imbriqué ») non converti : grille Bash, `n` manquant et format de sortie masqué**
  - *Preuves exactes* : `server/exercises/b1-bureautique.js:801-839` (`chapitre5.html:250-292`) : `brief` demande *« d'abord n, puis n lignes « eleve note » »* alors que `starter` n'a pas de ligne `n` (`# Données : ana 16`), `examples[0].expected` est supprimé côté client (`index.js:117-119`, `generate-code-labs.js:125`), `routes/exercises.js:266-267` masque `test.hint`, et `hints[2]` interdit *"espace superflu"* sur une sortie qui en exige autour de `:` et dans `tres bien`.
  - *Impact* : Seul exercice sur 18 où l'élève devine un format texte caché au lieu de pratiquer le `=SI(B2>=16;"Très bien";SI(...))` Excel du chapitre.
  - *Remédiation* : Refondre `bu-c5-e3` sur le modèle `[Question N]` des 17 autres exercices en y demandant l'écriture réelle d'une formule `=SI(...)` imbriquée et son évaluation aux valeurs limites.

- **`PED-C02-03` — Gravité : CRITIQUE** — **Page `exercices/exercices.html` hors programme**
  - *Preuves exactes* : `server/content/b1-bureautique/pages.js:504-578`, `b1-bureautique/exercices/exercices.html` : évalue `$A$1`/`$A1`, mise en forme conditionnelle, styles `Titre 1`/`Titre 2`, sauts de section, `SI(ET/OU)`, `RECHERCHEV`, `INDEX`/`EQUIV`, TCD, graphiques, KPI/segments, `SOMME.SI.ENS`, validation, protection par mot de passe, macros, `#N/A`, `#DIV/0!`. Aucune de ces notions ne figure dans Ch1–Ch6.
  - *Impact* : Échec et incompréhension garantis pour l'étudiant B1 qui vient de suivre un cours d'initiation bureautique.
  - *Remédiation* : Aligner `exercices/exercices.html` sur le programme réel des 6 chapitres (Word mise en forme/taquets, Excel formules stats/texte/`SI`/`NB.SI`/`SOMME.SI`, PowerPoint minutage) ou compléter le cours si ces notions avancées sont requises en B1.

- **`EXO-C02-07` — Gravité : ÉLEVÉE** — **Corruption de `mastery` M9 par la regex de `server/routes/qcm.js`**
  - *Preuves exactes* : `server/content/b1-bureautique/pages.js:449-475` (M9 : `opts: ['du plus strict au plus large', 'du plus large au plus strict', 'dans n\'importe quel ordre']`) + test exécuté contre `server/routes/qcm.js:124,128` : produit `["du plus strict au plus large", "du plus large au plus strict", "dans n\\"]`.
  - *Impact* : Le 3e choix affiché via l'API `/api/qcm/*` est tronqué en `"dans n\\"`.
  - *Remédiation* : Corriger le parseur dans `qcm.js:124-135` (ou utiliser des apostrophes typographiques `’` dans `pages.js`).

- **`PED-C02-04` — Gravité : MOYENNE** — **Anachronisme Office 2007 non signalé et omissions importantes des PDF sources**
  - *Preuves exactes* : `Support de cours Word/EXCEL/PowerPoint.pdf` (Office 2007, lycée `2nde/Tle G2`) repris littéralement en Ch1–Ch6 (*Bouton Office*, *Mise en page > Thèmes/Filigrane*, *7 onglets* Excel), tout en omettant Tableaux/Images/Colonnes/Sauts de section (Word PDF II.3, III.2, III.5), `MODE`, mise en page Excel et graphiques (Excel PDF).
  - *Impact* : L'apprenant de 2026 sur Microsoft 365 ou LibreOffice ne retrouve pas les intitulés décrits (*Bouton Office* → *Fichier*, Word *Conception*) et reste désarmé sur les tableaux Word, références `$A$1` et graphiques Excel.
  - *Remédiation* : Ajouter un encart de correspondance Office 2007 ↔ Office 2016+/365 (`Bouton Office` = `Fichier`, `Mise en page` → `Conception` pour thèmes/filigrane sous Word) et intégrer tableaux Word, références absolues `$` et graphiques de base.

- **`EXO-C02-08` — Gravité : MOYENNE** — **Spoilers « Rappel du cours » dans les énoncés `[Question N]` et coquilles mineures**
  - *Preuves exactes* : `server/exercises/b1-bureautique.js` (`bu-c1-e1`, `e2`, `bu-c2-e3`, `bu-c3-e1..e3`, `bu-c4-e1`, `e3`, `bu-c6-e2`, `e3`) incluent un rappel qui livre mot pour mot les réponses juste avant Q1–Q6 ; coquille `"elle répère"` (`bu-c6-e1`) ; faute `"sans espaces superflues"` (`bu-c4-e1..e3`, `bu-c5-e1..e2`).
  - *Impact* : Réduit l'effort de restitution active et nuit au soin éditorial.
  - *Remédiation* : Retirer les réponses explicites des encarts de rappel dans `brief` et corriger *"repère"* / *"superflus"*.
