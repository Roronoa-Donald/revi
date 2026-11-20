# Audit du cours : `masterclass-apprendre` — Masterclass Apprendre à apprendre (B2)
> **Navigation Cours `masterclass-apprendre`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `masterclass-apprendre` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **32/48 (66.7 % strict)**, **35/48 (72.9 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **54** tests (`[Cas N]` : 18, `[Question N]` : 0, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (PARTIELLEMENT CONFIRMÉ) : L’affichage littéral `Sources : undefined.` (`chapitres/examens.html:61`) est confirmé. En revanche, les « 5 boîtes vides » dans `chapitres/exercices.html` et les « liens 404 internes » sont **réfutés** : `scripts/course-kit.js:707-713` gère l’appel `box()` à 3 arguments (texte 100 % présent) et `resolveCoursePath` (`course-kit.js:359-401`) réécrit automatiquement les liens vers `chapitres/exercices.html` et `chapitres/examens.html`.

---

## OVERVIEW

- **Intitulé officiel** : *Masterclass Apprendre à apprendre B2 — Sciences Cognitives, Mémorisation & Pratique Délibérée* (`server/content/masterclass-apprendre.js:31`).
- **Niveau cible** : Bachelor 2 (`b2`), identifiant d'exercices `mc2`.
- **Architecture du contenu** : Cours généré via `scripts/generate-courses.js` à partir de `server/content/masterclass-apprendre.js` et de 13 sous-modules dans `server/content/masterclass-apprendre/`.
- **Volume** : 6 chapitres, 48 questions QCM (8 par chapitre), 36 flashcards (6 par chapitre), 18 exercices (`server/exercises/masterclass-apprendre.js`) tous configurés en `lang: "analyse"` au format `[Cas N]` (0 au format `[Question N]`), 1 atelier (`atelier.html`), 1 fiche mémo (`chapitres/formules.html`), et 2 pages transversales générées à des chemins non standards (`chapitres/examens.html` et `chapitres/exercices.html`).
- **Verdict synthétique** : Si le corpus théorique des 6 chapitres (Atkinson-Shiffrin, Sweller, Hebb, Roediger & Karpicke, Feynman, Ebbinghaus, Leitner, Wozniak SM-2, Paivio, Novak, Loci, Ericsson, Rohrer & Taylor, Flavell, Kleitman, Brier) est riche et passionnant, l'implémentation technique et pratique du cours présente **cinq défaillances critiques** :
  1. **Liens 404 sur les pages d'exercices et d'examens blancs** : `examens-exercices.js` génère `chapitres/examens.html` et `chapitres/exercices.html` au lieu des chemins standards `chapitres/simulateur-examen.html` et `exercices/exercices.html` ciblés par `index.html`, `sommaire.html` et la barre latérale du kit !
  2. **Appels cassés à `box()` et `disclaimer()` dans `examens-exercices.js`** : les 5 appels `box('info', 'Titre', html)` omettent le 3e argument `icon` requis par `course-kit.js` (les boîtes d'ateliers et du projet PAHP sont donc rendues **totalement vides** dans `chapitres/exercices.html` !), et `disclaimer('Ces sujets...')` affiche `Sources : undefined.` dans `chapitres/examens.html`.
  3. **18/18 exercices sont d'anciens exercices Python convertis mécaniquement en grilles `[Cas N]`** (aucun exercice n'a été refondu en étude de cas `[Question N]`), avec des indices donnant des formules Python (`minutes // 25`, `round(...)`, `exp(-t / S)`) et dont 3 exercices (`mc2-c1-e2`, `mc2-c1-e3`, `mc2-c5-e3`) avouent dans leur propre énoncé appliquer des seuils fictifs dépourvus de sens cognitif.
  4. **Indice 3 mathématiquement faux dans `mc2-c6-e1`** : l'indice prescrit `cycles = minutes // 25`, ce qui donne $140 // 25 = 5$ cycles pour le Cas 2 (`140 min`) alors que la solution attend 4 cycles ($3 \times 30 + 45 = 135\text{ min}$).
  5. **Biais de longueur massif dans les QCM** : **32/48 (66,7 %)** strictement les plus longues (35/48 = 72,9 % ex-aequo), culminant à **8/8 (100 %)** au chapitre 4.

---


---

## CONSTATS_PROVISOIRES

- **`PED-C09-07`** | **Gravité : Critique** | **Liens 404 vers les exercices et les examens blancs + boîtes vides (`box()` à 3 arguments) + `Sources : undefined.` dans `examens-exercices.js`**
  - *Preuves* : `server/content/masterclass-apprendre/pages/accueil.js:55-56,99,101` (liens vers `exercices/exercices.html` et `chapitres/simulateur-examen.html`) vs `pages/examens-exercices.js:150,234` (génération de `chapitres/examens.html` et `chapitres/exercices.html`) ; `pages/examens-exercices.js:144` (`disclaimer('Ces sujets...')` $\to$ `Sources : undefined.`) ; `pages/examens-exercices.js:170,176,182,191,217` (`box()` appelé à 3 arguments au lieu de 4, rendant toutes les boîtes vides).
  - *Impact* : Deux pages principales du cours sont inaccessibles (404) depuis l'accueil, le sommaire et le menu latéral ; et lorsqu'on ouvre `chapitres/exercices.html` directement, les 3 ateliers et le projet intégrateur PAHP sont vides.
  - *Remédiation* : Aligner `examens-exercices.js` sur les chemins standards `'chapitres/simulateur-examen.html'` et `'exercices/exercices.html'` (avec chemins relatifs `../`), ajouter l'argument `icon` aux 5 appels `box()`, et passer `course` à `disclaimer(course, '...')`.

- **`EXO-C09-04`** | **Gravité : Majeure** | **18/18 exercices figés en grilles `[Cas N]` issues d'anciens scripts Python, dont 3 exercices à règles « fictives » et 1 indice mathématiquement faux (`mc2-c6-e1`)**
  - *Preuves* : `server/exercises/masterclass-apprendre.js:1-745` ; `mc2-c6-e1` (L652 : indice `cycles = minutes // 25` donnant 5 cycles pour 140 min au lieu de 4) ; `mc2-c1-e2` (L49), `mc2-c1-e3` (L90), `mc2-c5-e3` (L582).
  - *Impact* : Au lieu d'analyser de vraies situations d'apprentissage, l'apprenant fait du calcul mental de formatage de chaînes ou applique des règles explicitement déclarées fausses ; dans `mc2-c6-e1`, suivre l'indice 3 fait échouer le Cas 2.
  - *Remédiation* : Refondre les exercices (en particulier `mc2-c1-e2`, `mc2-c1-e3`, `mc2-c2-e3`, `mc2-c5-e3`, `mc2-c6-e1`) en études de cas méthodologiques au format `[Question N]`, et corriger la formule Pomodoro dans `mc2-c6-e1`.

- **`PED-C09-08`** | **Gravité : Majeure** | **Biais de longueur massif dans les QCM (66,7 % strict, 72,9 % ex-aequo, 100 % au Ch. 4) et contradictions internes (Sweller, Miller)**
  - *Preuves* : `server/content/masterclass-apprendre/chapitre4.js:87-96` (8/8 bonnes réponses les plus longues), `chapitre5.js:91-100` (6/8 strict, 7/8 ex-aequo), `chapitre6.js:93-102` (6/8), `chapitre2.js:88-97` (5/8) ; contradiction entre `chapitre1.js:55` et `chapitre1.js:147` / `cartes-formules.js:54`.
  - *Impact* : Les QCM se valident sans lecture par la longueur des options ; les flashcards et le mémo contredisent le corps du chapitre 1 sur l'additivité de la charge cognitive.
  - *Remédiation* : Rééquilibrer la longueur des options QCM (en priorité au Ch. 4) et harmoniser la formulation de la théorie de Sweller et de l'empan de mémoire de travail entre le chapitre 1, ses flashcards et le mémo.

- **`LANG-C09-04`** | **Gravité : Majeure** | **Promesses d'exécution Python mensongères sur `atelier.html` / `pages.js` et remplacements textuels corrompus (*« un grille d'analyse »*, *« de manière méthodique »*)**
  - *Preuves* : `server/content/masterclass-apprendre/pages/accueil.js:40,90,110,122-162`, `pages.js:27`, `pages/examens-exercices.js:182-183`.
  - *Impact* : L'atelier libre promet un interpréteur Python et un simulateur JSON `CARD-777` mais charge un validateur statique `analyse` avec un starter sans rapport.
  - *Remédiation* : Nettoyer toutes les références à Python dans `accueil.js` et `pages.js`, et aligner le starter de `atelier.html` avec son exemple.

- **`SRC-C09-04`** | **Gravité : Mineure** | **Fichiers résiduels et pages orphelines dans `masterclass-apprendre/`**
  - *Preuves* : `masterclass-apprendre/qcm-100.js`, `assets/css/style.css`, `assets/js/main.js`, `assets/js/qcm-page.js`, `chapitres/examens.html`, `chapitres/exercices.html`.
  - *Impact* : Fichiers obsolètes servis dans le dossier statique du cours.
  - *Remédiation* : Supprimer les fichiers orphelins après alignement des chemins de génération.
