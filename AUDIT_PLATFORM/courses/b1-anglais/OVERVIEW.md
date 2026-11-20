# Audit du cours : b1-anglais — Anglais des affaires (B1)
> **Navigation Cours `b1-anglais`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-anglais` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **33/48 (68.8 % strict)**, **34/48 (70.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **30** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **100** tests (`[Cas N]` : 1, `[Question N]` : 17, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant du cours** : `b1-anglais` ([server/courses.js](file:///home/rd/Desktop/proba/server/courses.js), [server/content/b1-anglais.js](file:///home/rd/Desktop/proba/server/content/b1-anglais.js))
- **Domaine & Niveau** : Anglais des affaires pour professionnels de l’informatique (*Business English for IT Professionals* : vocabulaire métier, faux amis, emails professionnels CLEAR, présentations orales & *Grandma Rule*, prononciation, registres et requêtes polies), **Bachelor 1 (B1)**.
- **Architecture éditoriale** : Cours **généré** par `scripts/generate-courses.js` depuis `server/content/b1-anglais.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, et `server/exercises/b1-anglais.js`.
- **Statistiques exactes observées** :
  - **6 chapitres** (`chapitre1.html` à `chapitre6.html`), Ch. 1 en accès libre, Ch. 2–6 protégés.
  - **48 QCM de chapitre** (8 questions par chapitre × 6) + **10 QCM finaux** sur [simulateur-examen.html](file:///home/rd/Desktop/proba/b1-anglais/chapitres/simulateur-examen.html), soit **58 QCM**, plus **8 exercices rédigés** en 2 examens blancs (4 × 5 pts = `/20` chacun).
  - **30 flashcards** (5 cartes par chapitre × 6) sur [cartes.html](file:///home/rd/Desktop/proba/b1-anglais/chapitres/cartes.html).
  - **18 exercices interactifs de chapitre** (`en-c1-e1` à `en-c6-e3`, 3 par chapitre), tous en mode `language: "analyse"` : **17** réécrits en `[Question N]` contextualisés, et **1 exercice résiduel non remédié (`en-c6-e3`)** au format `[Cas N]` avec `# Données :`. Techniquement, les **18 corrigés passent à 18/18** dans `runTests` — **mais `en-c6-e3` est pratiquement insoluble par un étudiant**.
  - **1 atelier** ([atelier.html](file:///home/rd/Desktop/proba/b1-anglais/atelier.html)) et **1 page d’exercices supplémentaires + dossier de synthèse** ([exercices/exercices.html](file:///home/rd/Desktop/proba/b1-anglais/exercices/exercices.html)).
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Aucun prérequis formel mentionné ; progression accessible dès B1 sur la base du parcours narratif de Leo.
  - *Réels* : Niveau scolaire A2+/B1 en anglais écrit (temps de base : *Past Simple* / `did`, modaux `could`/`would`, structure des questions), mais certaines tâches (`en-c2-e2` avec gérondif après *look forward to*, ou `exercices/exercices.html` avec *Present Perfect*, documentation API REST, post-mortem *5 Whys*) supposent des connaissances grammaticales ou d’anglais technique non enseignées dans le cours.
- **Objectifs annoncés** (`server/content/b1-anglais/pages.js:42-52`, `b1-anglais/index.html:70-81`) :
  - Utiliser le vocabulaire business/IT, éviter les faux amis, distinguer *client* vs *customer* et *business* vs *casual*, rédiger un email complet (5 parties + CLEAR), structurer une présentation (30s/2min/30s + *Grandma Rule*), prononcer `/θ/`, `/ð/`, `/h/`, `-ed`, accent et intonation, appliquer la grammaire S-V-P et réussir l’évaluation finale des 4 compétences.
- **Verdict critique global** : **INCOHÉRENT / À CORRIGER D’URGENCE SUR L’ATELIER, `exercices.html` ET `en-c6-e3` (bon cœur de cours, mais 1 exercice final insoluble et des pages transverses mensongères)**.
  - **Points solides** : Les 6 chapitres, le Mémo ([formules.html](file:///home/rd/Desktop/proba/b1-anglais/chapitres/formules.html)), les 30 flashcards, le simulateur d’examen et les 17 exercices `en-c1-e1..en-c6-e2` suivent fidèlement et intelligemment les 4 sessions de Dorcas Tchogoue (fil rouge de Leo, méthode CLEAR, *Grandma Rule*, phonétique et *Bad Business English*).
  - **Défaillances rédhibitoires** :
    1. **`en-c6-e3` (« The final assessment ») est insoluble et incohérent** ([server/exercises/b1-anglais.js:952-990](file:///home/rd/Desktop/proba/server/exercises/b1-anglais.js#L952-L990)) : laissé à l’état d’ébauche algorithmique, son `starter` omet le paramètre `seuil` dans `[Cas 1]`, `[Cas 2]` et `[Cas 3]` (pourtant la moyenne `72` du Cas 1 échoue si le seuil était `70` comme dans l’exemple caché !), `toClient()` masque l’attendu d’exemple, et les `hints` demandent à l’apprenant de *« Determine the corresponding CEFR benchmark level (B1, B2, or C1) »*, qui n’existe nulle part dans les tests !
    2. **Mensonge Bash dans `index.html`, `sommaire.html` et `atelier.html`** : `b1-anglais.js:45-46` (`index.html:7`) proclame *« Chaque mécanisme est scripté en Bash et réellement exécuté dans la page »* ; `atelier.html:63-131` demande de saisir 5 lignes dans `Entrée du programme`, d’exécuter un script avec `read` et Ctrl+Entrée et décrit des bugs de boucle Bash (`Compteur dans la boucle`), sur un composant `data-language="analyse"` qui n’a ni bouton **Exécuter**, ni `stdin`, ni console !
    3. **Page `exercices/exercices.html` totalement déconnectée du cours** (`pages.js:501-580`, `exercices.html:56-123`) : malgré `sommaire.html:126` promettant des *« Scripts gradués et projet final : le correcteur de courriels de l’équipe IT »*, `exercices.html` contient des exercices génériques de niveau B2/C1 non enseignés ici (*Present Perfect vs Past Simple*, documentation d’API REST, architecture cloud, *post-mortem 5 Whys*, négociation contradictoire et *Technical Communication & Specification Brief*).
    4. **Gaps linguistiques & sur-guidage** : L’exercice `en-c2-e2` évalue `got -> received` et `look forward to + hearing` sans que ces points aient été enseignés dans la leçon du Ch. 2 ; à l’inverse, plusieurs exercices `[Question N]` soufflent les réponses dans leur « Rappel du cours ».

---


---

## CONSTATS_PROVISOIRES

- **`EXO-C01-05` — Gravité : `CRITIQUE` — Exercice final `en-c6-e3` (« The final assessment ») insoluble par omission de données d’entrée et indices hors-sujet**
  - **Preuves** : [server/exercises/b1-anglais.js:952-990](file:///home/rd/Desktop/proba/server/exercises/b1-anglais.js#L952-L990) (`chapitre6.html:228-285`). Le `starter` (`:959`) oublie la ligne `seuil` dans `[Cas 1]`, `[Cas 2]` et `[Cas 3]` alors que l’énoncé déclare *« d'abord seuil (score minimal, entier) »* ; Cas 1 (`70, 75` → moyenne `72`) attend `verdict : entrainement` alors que le seul exemple visible affiche `seuil = 70` (et masque `expected` via `toClient()`) ; `hints[1]` (`:962`) demande de déterminer un niveau CECRL (`B1, B2, or C1`) inexistant dans les tests.
  - **Impact** : Dernier exercice du cours impossible à résoudre sans deviner un seuil caché absent de l’énoncé.
  - **Remédiation** : Réécrire `en-c6-e3` sur le modèle `[Question N]` des 17 autres exercices (un bulletin chiffré des 4 compétences *vocabulary, emails, presentations, pronunciation* avec le seuil clairement donné dans le tableau, le calcul de la moyenne, le verdict et le plan de remédiation sur la compétence la plus faible).

- **`LANG-C01-06` — Gravité : `CRITIQUE` — Atelier Bash non exécutable et promesses mensongères sur `index.html` et `atelier.html`**
  - **Preuves** : [server/content/b1-anglais.js:45-46](file:///home/rd/Desktop/proba/server/content/b1-anglais.js#L45-L46) (`index.html:7`) prétend que *« Chaque mécanisme est scripté en Bash et réellement exécuté dans la page »* ; [b1-anglais/atelier.html:63-131](file:///home/rd/Desktop/proba/b1-anglais/atelier.html#L63-L131) (`pages.js:140-230`) embarque un bloc `data-language="analyse"` sans bouton Exécuter ni console, tout en donnant des consignes pour un script Bash (`read`, `Ctrl + Entrée`, `4 / form deploy / reduce gonna`, erreur `Compteur dans la boucle`).
  - **Impact** : Incompréhension totale et incohérence manifeste pour un cours de langue anglaise B1.
  - **Remédiation** : Supprimer toute mention de Bash, de `read`, d’exécution serveur et de boucles dans `b1-anglais.js` et `pages.js:136-234`, et transformer `atelier.html` en véritable grille d’analyse rédactionnelle libre (ex. réécriture d’un email ou d’un discours selon CLEAR / registre).

- **`SRC-C01-03` — Gravité : `CRITIQUE` — Page `exercices/exercices.html` hors programme (Present Perfect, API REST, Cloud, 5 Whys) et en contradiction avec `sommaire.html`**
  - **Preuves** : [b1-anglais/sommaire.html:126](file:///home/rd/Desktop/proba/b1-anglais/sommaire.html#L126) annonce *« Scripts gradués et projet final : le correcteur de courriels de l’équipe IT »* ; [b1-anglais/exercices/exercices.html:56-123](file:///home/rd/Desktop/proba/b1-anglais/exercices/exercices.html#L56-L123) (`pages.js:501-580`) propose *Present Perfect vs Past Simple*, documentation d’API REST, architecture de migration cloud, post-mortem *5 Whys* et *Specification Brief* — notions absentes des 6 chapitres et des 4 PDFs sources. Double échappement `&amp;amp;` dans `<title>` (`exercices.html:6,9`).
  - **Impact** : Évaluation déconnectée du cours enseigné et tromperie par rapport au sommaire.
  - **Remédiation** : Remplacer le contenu générique de `pages.js:501-580` par des exercices pratiques alignés sur les 4 sessions (transformation d’emails CLEAR, rédaction de *hooks/roadmaps*, tri phonétique `-ed` et `/θ/` vs `/ð/`, réécriture de *Bad Business English* S-V-P et projet correcteur d’emails), et corriger le titre sans `&amp;`.

- **`EXO-C01-06` — Gravité : `ÉLEVÉE` — Rupture leçon → exercice dans `en-c2-e2` (`received` et `look forward to + -ing`) et sur-guidage de 6 exercices**
  - **Preuves** : [server/exercises/b1-anglais.js:243-282](file:///home/rd/Desktop/proba/server/exercises/b1-anglais.js#L243-L282) exige `received` (Q3) sans synonyme et `hearing` après `look forward to` (Q5), deux points absents du Ch. 2 (`chapitres-1-3.js:155-290`). Inversement, `en-c1-e1`, `e2`, `e3`, `en-c4-e2`, `en-c6-e1`, `e2` soufflent les réponses en gras ou dans le Rappel du cours de `brief`.
  - **Impact** : Q3 de `en-c2-e2` teste une connaissance non enseignée ; à l’inverse, plusieurs exercices vérifient peu l’acquis réel.
  - **Remédiation** : Ajouter une courte rubrique « Formules et structures de l’email » en Ch. 2 (`look forward to + V-ing`, registre `get → receive`) et alléger les rappels spoiler dans `brief`.

- **`PED-C01-07` — Gravité : `MOYENNE` — Fautes typographiques/orthographiques, mélange tu/vous et incohérence « 15 mots vs 10 »**
  - **Preuves** : `"Taquer le h"` (`chapitres-4-6.js:99`, `chapitre4.html:384`), `"reprennez"` (`:138`, `chapitre4.html:445`), `"l'av dernier"` / `"l'av-dernier"` (`:196,223`, `chapitre5.html:363`), `"complete"` sans accent (`:314,349`, `chapitre6.html:85,298`) ; tutoiement Ch. 1–3/simulateur vs vouvoiement Ch. 4–6 ; Ch. 1 cite « 15 mots » (`chapitres-1-3.js:115`) pour 10 définis et omet `circle back / I'll take action / could you elaborate?` de Session 1 ; `index.html:98` affiche un cadenas sans mention « Accès libre » pour le Ch. 1.
  - **Impact** : Manque de finition dans un cours portant précisément sur la rigueur rédactionnelle et le registre.
  - **Remédiation** : Corriger toutes les coquilles, unifier le vouvoiement, inclure les 15 termes/expressions promis en Ch. 1 et afficher « Accès libre » pour Ch. 1 sur `index.html`.
