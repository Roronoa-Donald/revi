# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `infographie` (Infographie B2)
> **Navigation Cours `infographie`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `infographie` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **34/48 (70.8 % strict)**, **37/48 (77.1 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **91** tests (`[Cas N]` : 1, `[Question N]` : 17, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **4** |

---

## 1. OVERVIEW
- **Identifiant & Niveau** : `infographie` — *Infographie B2 — Colorimétrie, Vectoriel, Texturing, Modélisation 3D & Rendu PBR* (Bachelor 2, `idPrefix: ig2`).
- **Architecture de génération** : Cours généré via `scripts/generate-courses.js` et `scripts/course-kit.js` à partir de `server/content/infographie.js` (58 lignes), `server/content/infographie/chapitres-1-3.js`, `server/content/infographie/chapitres-4-6.js` (doublés par `server/content/infographie/chapitre1.js` à `chapitre6.js`) et `server/content/infographie/pages/*.js`.
- **Fichiers servis dans `infographie/`** : 17 fichiers au total, dont 13 pages HTML générées (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`), `cours.css`, `cours.js`, ainsi que **2 fichiers orphelins hérités** : `infographie/assets/css/style.css` et `infographie/assets/js/main.js`.
- **Volume & Contenu** :
  - **6 chapitres** totalisant 18 sections de cours (3/chapitre), 36 objectifs pédagogiques (6/chapitre), 36 étapes méthodologiques (6/chapitre), 19 erreurs fréquentes (`pitfalls`), **36 flashcards** (6/chapitre) et **48 questions QCM** (8/chapitre).
  - **18 exercices** (`ig2-c1-e1` à `ig2-c6-e3`, 3 par chapitre : niveaux `n1`, `n2`, `n3`) dans `server/exercises/infographie/chapitre1.js` à `chapitre6.js`, tous configurés en langage **`analyse`** (évaluation textuelle par questions/cas sans exécution de code).
- **Verdict global** : **EXERCICES D'ANALYSE GLOBALEMENT BIEN REFONDUS (17/18 EN `[Question N]`), MAIS 1 EXERCICE RÉSIDUEL BRUT `[Cas N]` (`ig2-c4-e1`) AVEC SYNTAXE F-STRING PYTHON, 0 ILLUSTRATION VISUELLE DANS UN COURS D'INFOGRAPHIE, ET BIAIS DE LONGUEUR QCM CRITIQUE (70,8 %)**. Alors que 17 des 18 exercices ont été réécrits avec de vrais scénarios métier en français, l'exercice `ig2-c4-e1` est resté un vestige mécanique `[Cas N]` demandant d'afficher `TRIANGLE: -> NORMALE: (<Nx:.3f>, <Ny:.3f>, <Nz:.3f>)`. En outre, le cours ne comporte aucune figure, image ni schéma SVG pour illustrer la colorimétrie, les courbes de Bézier ou les repères 3D, et annonce encore « 18 ateliers de programmation Python » sur sa page d'accueil.

---


---

## 7. CONSTATS_PROVISOIRES

| ID | Sévérité | Catégorie | Localisation (`fichier:ligne`) | Description factuelle & Preuve |
|---|---|---|---|---|
| `EX-C12-04` | **HAUTE** | Vestige `[Cas N]` & f-string Python | `server/exercises/infographie/chapitre4.js:5-44` (`ig2-c4-e1`) | L'exercice `ig2-c4-e1` est le seul des 18 exercices à être resté au format mécanique `[Cas N]` avec syntaxe f-string Python dans l'énoncé (`<Nx:.3f>`), préfixe tronqué obligatoire `TRIANGLE: -> NORMALE: (-0.436, 0.218, 0.873)` (rejetant les virgules françaises utilisées dans les 17 autres exercices) et takeaway robotique. |
| `PED-C12-02` | **HAUTE** | Biais QCM | `server/content/infographie/chapitre1.js` à `chapitre6.js` | **34/48 questions QCM (70,8 %)** ont la bonne réponse strictement la plus longue (37/48 = 77,1 % ex-aequo), atteignant **7/8 (87,5 %)** au Chapitre 5. |
| `PED-C12-03` | **MOYENNE** | Absence d'illustrations | `server/content/infographie/chapitre1.js` à `chapitre6.js` | **0 image et 0 schéma SVG** dans l'intégralité d'un cours d'Infographie 2D/3D (aucun visuel pour les synthèses RVB/CMJN, les courbes de Bézier, le dépliage UV, les normales 3D ou la réflexion spéculaire). |
| `LANG-C12-02` | **MOYENNE** | Rupture Métadonnées Langage | `server/content/infographie.js:47`, `server/content/infographie/pages/accueil.js` (`infographie/index.html`) | Le sous-titre du cours et la page d'accueil annoncent **« 18 ateliers de programmation Python »** alors que les 18 exercices sont des grilles d'analyse en mode `analyse` sans programmation Python. |
| `TECH-C12-02` | **BASSE** | Double échappement HTML & Fichiers orphelins | `server/content/infographie.js:31`, `server/content/infographie/chapitre1.js:10` (Ch.1-6), `infographie/assets/css/style.css`, `infographie/assets/js/main.js` | Les titres JS contiennent `&amp;` produisant `&amp;amp;` dans `infographie/index.html` (4 fois) et `simulateur-examen.html` (2 fois). Deux fichiers hérités (`assets/css/style.css`, `assets/js/main.js`) sont orphelins dans `infographie/`. |
