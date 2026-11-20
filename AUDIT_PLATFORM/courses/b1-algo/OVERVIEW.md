# Audit du cours : b1-algo — Algorithmique (B1)
> **Navigation Cours `b1-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-algo` (Niveau **B1**, type : `manual`) |
| **Chapitres & Accès** | **10** chapitres (1 gratuit / 9 protégés — badge Ch. 2 : `N/A`) |
| **QCM de chapitre** | **61** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **34/61 (55.7 % strict)**, **40/61 (65.6 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[21, 20, 20, 0]` |
| **Flashcards** | **73** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **30** exercices (algo: 30) totalisant **102** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `python` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant du cours** : `b1-algo` ([server/courses.js](file:///home/rd/Desktop/proba/server/courses.js), [server/exercises/b1-algo.js](file:///home/rd/Desktop/proba/server/exercises/b1-algo.js))
- **Domaine & Niveau** : Algorithmique fondamentale (pseudo-code, Pascal, Python 3 : variables, conditionnelles, boucles, tableaux 1D/2D, sous-programmes, tris, dichotomie, récursivité, complexité), **Bachelor 1 (B1)**.
- **Architecture éditoriale** : Cours **rédigé à la main en HTML** (`b1-algo/index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html`..`chapitre10.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`), avec injection des labs de code depuis `server/exercises/b1-algo.js` par `scripts/generate-code-labs.js`.
- **Statistiques exactes observées** :
  - **10 chapitres** (`chapitre1.html` à `chapitre10.html`) : Ch. 1 en accès libre (`sommaire.html`), Ch. 2–10 protégés.
  - **61 QCM de chapitre** (6 questions par chapitre pour Ch. 1–6 et Ch. 8–10 ; **7** questions en Ch. 7) + **10 QCM dans le simulateur d’examen** ([simulateur-examen.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/simulateur-examen.html)), soit **71 QCM**, plus **9 exercices écrits** en 2 examens blancs (5 dans l’examen 1, 4 dans l’examen 2).
  - **73 flashcards** réparties sur 10 modules sur [cartes.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/cartes.html) (`<div class="fc">`).
  - **30 exercices interactifs de chapitre** (`algo-c1-e1` à `algo-c10-e3`, 3 par chapitre), tous en mode exécutable `language: "algo"` (interpréteur pseudo-code local `assets/js/engines/pseudo-code-engine.js` et `local-runner.js`). Techniquement, les **30 solutions de référence passent à 30/30** via `runTests(ex, ex.solution, { execute: execution.execute })`.
  - **1 atelier bac à sable** ([atelier.html](file:///home/rd/Desktop/proba/b1-algo/atelier.html)) en **`data-language="python"`** (!) et **1 page d’exercices supplémentaires + projet intégrateur** ([exercices/exercices.html](file:///home/rd/Desktop/proba/b1-algo/exercices/exercices.html)) avec corrigés exclusivement en **Python** (sauf Examen 2 Ex. 1 en Pascal).
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Aucun prérequis de programmation ; discipline qui précède tout langage (`index.html:46`).
  - *Réels* : Arithmétique des entiers (division euclidienne, modulo), littératie logicielle de base, puis dès le Ch. 6–10 : compréhension parallèle du pseudo-code universitaire, du Pascal (`array[1..n]`, `var`, `begin..end`), de **Python 3** (`range`, `list`, `int(input())`, `print()`, récursivité, slicing/listes 2D — présentés sans cours complet de Python !) **et d’un quatrième dialecte non documenté dans les leçons** (celui de `pseudo-code-engine.js`).
- **Objectifs annoncés** (`b1-algo/index.html:50-58`) :
  - Écrire un algorithme structuré, utiliser variables/boucles/conditions/tableaux/fonctions/tris/recherche dichotomique/récursivité, **« traduire un pseudo-code en Pascal et en Python »**, lire le coût temporel d’une boucle.
- **Verdict critique global** : **NON CONFORME / RUPTURE GRAVE DE LANGAGE ET DE DIALECTE (trahison de la promesse pédagogique malgré un corps de cours bien écrit)**.
  - **Points solides** : Les explications des 10 chapitres (tables de trace, intuition des boucles, pièges d’initialisation, décomposition fonctionnelle, recherche/tris, récursivité) sont pédagogiquement riches, progressives et concrètes, et les 30 exercices sont techniquement résolubles avec des tests pertinents.
  - **Défaillances rédhibitoires** :
    1. **Mensonge explicite sur le langage d’exécution dans `index.html` et `chapitre1.html`** : `index.html:63-65` affirme *« Les exercices de code de chaque chapitre sont rédigés en Python »* ; `chapitre1.html:124,169-175` indique explicitement à l’apprenant *« Dans nos ateliers interactifs ci-dessous, il s’exécute en Python 3 (où `int(input())`... `print()`... `//` ... `%`) »* juste au-dessus de **3 exercices qui s’exécutent en `data-language="algo"` (pseudo-code)** et rejettent Python ! À l’inverse, `atelier.html:58`, `exercices/exercices.html:42` et `simulateur-examen.html` utilisent **Python** !
    2. **Incompatibilité frontale entre le pseudo-code enseigné dans les leçons/Mémo et l’interpréteur `pseudo-code-engine.js` des 30 exercices** (prouvée par exécution réelle) :
       - La flèche Unicode **`←`** enseignée dans Ch. 1–10, `formules.html`, `cartes.html` et le QCM échoue à l’exécution (`runtime_error: Variable non initialisée : "←"`).
       - L’indexation à partir de **1** (`Pour i de 1 à n Faire Lire t[i]`, `Tableau T[1..L, 1..C]`) enseignée dans les leçons Ch. 6, 8, 9 échoue (`runtime_error: Indice n hors des limites du tableau (0 à n-1)`).
       - L’instruction **`Échanger t[debut] et t[imin]`** enseignée en Ch. 6/8/9 échoue (`runtime_error: Variable non initialisée : "Échanger"`).
       - **`//`** enseigné au Ch. 1 §4 (`chapitre1.html:172`) comme division entière est interprété comme un commentaire de fin de ligne (`compile_error`).
       - Symétriquement, les 30 exercices utilisent `<-`, `Tableau t[n] : Entiers` (0-based), `SortirDeBoucle`, `Pas -1`, **`Formater(x, 2)`**, **`Longueur(...)`** et l’opérateur **`&`** de concaténation — **dont plusieurs (`Formater` au Ch. 2, `&` au Ch. 3 et Ch. 8) ne sont JAMAIS enseignés dans le cours** !
    3. **5 `takeaway` faux ou incohérents dans `server/exercises/b1-algo.js`** (notamment `algo-c3-e1` avec des seuils erronés `>= 12, >= 10` au lieu de `>= 10, >= 8` !), un barème d’examen blanc à **16/20** au lieu de `/20`, du KaTeX cassé dans `cartes.html:116`, et l’absence totale de supports originaux pour les chapitres 6 à 10.

---


---

## CONSTATS_PROVISOIRES

- **`LANG-C01-04` — Gravité : `CRITIQUE` — Contradiction frontale Python vs Pseudo-code `algo` entre le cours, l’atelier, les exercices et le simulateur**
  - **Preuves** : [b1-algo/index.html:63-65](file:///home/rd/Desktop/proba/b1-algo/index.html#L63-L65) et [chapitre1.html:124,169-175](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre1.html#L124) promettent que les ateliers des chapitres s’exécutent en **Python 3** (`int(input())`, `print()`, `//`, `%`) ; [atelier.html:58](file:///home/rd/Desktop/proba/b1-algo/atelier.html#L58), [exercices.html:42,77-194](file:///home/rd/Desktop/proba/b1-algo/exercices/exercices.html#L42) et [simulateur-examen.html:147-205](file:///home/rd/Desktop/proba/b1-algo/chapitres/simulateur-examen.html#L147) utilisent **Python** ; mais les **30 exercices des chapitres 1–10** s’exécutent exclusivement en `data-language="algo"` (interpréteur pseudo-code `pseudo-code-engine.js`).
  - **Impact** : Un étudiant qui suit littéralement la consigne de Ch. 1 §3 et écrit du Python dans `algo-c1-e1` obtient une erreur de syntaxe immédiate dès la première ligne.
  - **Remédiation** : Décider explicitement d’une cohérence unique : soit aligner `index.html`, `chapitre1.html`, `atelier.html` et `exercices.html` sur le dialecte exact du pseudo-code exécutable `algo` (tout en gardant Python/Pascal en parallèle comparatif), soit activer le sélecteur multi-langages Python/`algo` si le cours veut réellement évaluer les deux.

- **`LANG-C01-05` — Gravité : `CRITIQUE` — Le pseudo-code enseigné dans les leçons et le Mémo fait planter l’interpréteur `pseudo-code-engine.js` des 30 exercices**
  - **Preuves** (toutes vérifiées par exécution sur `execution.execute`) :
    - `←` (enseigné dans Ch. 1–10 et [formules.html:45](file:///home/rd/Desktop/proba/b1-algo/chapitres/formules.html#L45)) → `runtime_error: Variable non initialisée : "←"`.
    - Tableaux 1-based `Pour i de 1 à n Faire Lire t[i]` (Ch. 6/8/9, `chapitre8.html:70`, `chapitre9.html:103`) → `runtime_error: Indice n hors des limites du tableau`.
    - `Échanger a et b` (`chapitre6.html:124`) → `runtime_error: Variable non initialisée : "Échanger"`.
    - `//` (`chapitre1.html:172`) → `compile_error` car `//` est un commentaire en `pseudo-code-engine.js:158`.
    - Symétriquement, `Formater()`, `Longueur()`, `&`, `SortirDeBoucle`, `Tableau t[n]` et `Pas -1` exigés par les 30 exercices ne sont pas documentés systématiquement dans les leçons ou le Mémo.
  - **Impact** : Piège constant entre la théorie du cours et la pratique interactive des chapitres.
  - **Remédiation** : Mettre à jour `formules.html` et chaque encadré Pseudo-code des chapitres avec la table exacte des syntaxes acceptées (ou étendre `pseudo-code-engine.js` pour supporter `←` — audit uniquement, ne pas modifier ! — et aligner Ch. 6/8/9 sur l’indexation à 0 pour l’atelier exécutable).

- **`EXO-C01-04` — Gravité : `ÉLEVÉE` — 5 `takeaway` faux ou contradictoires et contradiction de règle de programmation en `algo-c7-e2`**
  - **Preuves** : [server/exercises/b1-algo.js](file:///home/rd/Desktop/proba/server/exercises/b1-algo.js) : `algo-c1-e2:108` (décrit somme de sous-totaux au lieu de remise), **`algo-c3-e1:324`** (seuils faux `>= 12, >= 10` au lieu de `>= 10, >= 8`), `algo-c6-e2:795` (dit `-1` au lieu de `"absent"`), **`algo-c7-e2:978`** (oblige une variable globale malgré Ch. 7 §2 et QCM `:350-366` qui l’interdisent, tout en vantant une « structure de retour »), `algo-c10-e3:1592` (parle de file FIFO taille/capacité absente du cours et de l’énoncé).
  - **Impact** : Après réussite de l’exercice, la plateforme affiche à l’étudiant des règles fausses qui contredisent l’énoncé qu’il vient de résoudre ou la leçon du chapitre !
  - **Remédiation** : Corriger les 5 `takeaway` de `b1-algo.js`, remplacer la globale forcée de `algo-c7-e2` (ex. deux fonctions distinctes `moyenne_notes` et `max_notes`, ou retour formaté), et renommer/recontextualiser `algo-c10-e2` (« traduire vers Python » ou reformuler).

- **`PED-C01-06` — Gravité : `ÉLEVÉE` — Barème faux (`/16` au lieu de `/20`) et mélange de langages/tutoiement dans `simulateur-examen.html` + KaTeX cassé dans `cartes.html`**
  - **Preuves** : [b1-algo/chapitres/simulateur-examen.html:42,147-205](file:///home/rd/Desktop/proba/b1-algo/chapitres/simulateur-examen.html#L42) annonce `/20` mais l’Examen 2 somme à `4+4+4+4 = 16`, mêle tutoiement (`Traduis`, `affiche`, `explique` `:110,121`) et vouvoiement, et donne des corrigés Python sans lecture d’entrée (`:186`). [b1-algo/chapitres/cartes.html:50,59,116](file:///home/rd/Desktop/proba/b1-algo/chapitres/cartes.html#L50) présente une formule KaTeX cassée `(\log n)$.` et une carte dupliquée en Module 1.
  - **Impact** : Simulation d’examen trompeuse et flashcard dégradée visuellement.
  - **Remédiation** : Compléter l’Examen 2 à `/20` (ou passer à 5 pts/exo), harmoniser le vouvoiement et le langage (Pascal/pseudo-code comme annoncé en Ch. 1), corriger `$\mathcal{O}(\log n)$` et supprimer le doublon dans `cartes.html`.

- **`SRC-C01-02` — Gravité : `MOYENNE` — Extension éditoriale Ch. 6–10 non sourcée dans `Algorithmique/` et présence d’un script parasite dans les archives**
  - **Preuves** : Les 12 polycopiés + 43 fichiers TP `.pas` de `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Algorithmique/` s’arrêtent au module boucles (Ch. 1–5) en Pseudo-code/Pascal ; Ch. 6–10 et Python 3 sont absents des supports bruts ; `pratique de pascal/noel.py/joyeux_noel.py` contient du texte personnel déplacé.
  - **Impact** : Décalage possible avec l’évaluation réelle en présentiel si l’enseignant reste sur Pseudo-code/Pascal (Ch. 1–5 + tableaux en Pascal `1..n`) et risque de confusion via Python.
  - **Remédiation** : Vérifier le syllabus réel INF-1002 ; si Ch. 6–10 font partie d’un second semestre ou d’un autre polycopié, archiver le support manquant ; retirer `noel.py` des archives de référence si tri ultérieur.
