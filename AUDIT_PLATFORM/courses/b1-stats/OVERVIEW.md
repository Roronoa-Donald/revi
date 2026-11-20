# Audit du cours : b1-stats — Statistique descriptive — décrire une population (B1)
> **Navigation Cours `b1-stats`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-stats` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **36** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **12/36 (33.3 % strict)**, **20/36 (55.6 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 0]` |
| **Flashcards** | **26** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **64** tests (`[Cas N]` : 13, `[Question N]` : 5, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / dossier** : `b1-stats` (`server/courses.js`, `server/content/b1-stats.js`, `server/exercises/b1-stats.js`)
- **Niveau** : B1 (Licence 1 / Bachelor 1 IT)
- **Pages HTML générées** : 13 pages (`index.html`, `sommaire.html`, `atelier.html`, `exercices/exercices.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`), toutes synchronisées (`node scripts/generate-courses.js --check b1-stats` sans écart) et sans `undefined` ni lien cassé.
- **Chapitres** : 6 chapitres (Ch.1 gratuit : *Vocabulaire et séries statistiques* ; Ch.2–6 protégés : *Effectifs, fréquences et cumuls*, *Tendance centrale : moyenne, médiane, mode*, *Mesures de dispersion*, *Représentations graphiques*, *Corrélation et régression*).
- **Évaluations et activités** :
  - **18 exercices** (`st-c1-e1` à `st-c6-e3`, tous déclarés `language: "analyse"`, 3 par chapitre, 3 à 5 cas/questions par exercice). `18/18` solutions passent via `runTests` (`execution.execute`), `0/18` starters passent.
  - **Contradiction frontale sur le langage d'exercice** : `server/content/b1-stats.js:40` décrit explicitement le cours comme *« Théorie, exercices Python exécutés dans la page, QCM et examens blancs. »*, les chapitres 4, 5 et 6 embarquent des sections *Labo Python appliqué*, mais **aucun exercice n'est en Python** : tous les 18 exercices sont en mode `analyse` (`Brouillon` / `Vérifier mes réponses`, sans console ni bouton `Exécuter`).
  - **Zone libre** (`atelier.html`, `data-language="analyse"` sans `data-exercise`) : simple zone de brouillon non exécutée et non corrigée.
  - **QCM de chapitres** : 36 questions (`6 × 6`, `data-correct` présent dans le DOM HTML).
  - **Flashcards** (`chapitres/cartes.html`) : 26 cartes avec suivi Leitner.
  - **Examens blancs** (`chapitres/simulateur-examen.html`) : 2 sujets écrits (2 h, `/20`) + **QCM final** de 10 questions (`data-secure="1"`).
  - **Page `exercices/exercices.html`** : 3 blocs (*Entraînement rapide*, *Application*, *Raisonnement*) avec corrigés + un *Projet intégrateur — Dossier d'Analyse Statistique & Décision*.
- **Sources archivées correspondantes** (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/STATISTIQUE DESCRIPTIVE/`) : `STAT DESCRIPTIVES.pdf` (BOUWE Abalo, 10 nov. 2025, 2 332 lignes non vides), `test.xlsx` (57 lignes d'âges), `EXO STAT DESCRIPTIVE/SERIES D'EXERCICES COLLEGE DE PARIS.pdf` (BOUWE Abalo, 11 nov. 2025, 737 lignes), `EXO STAT DESCRIPTIVE/Copie de test(1).xlsx`, `EXO STAT DESCRIPTIVE/base de données.xlsx` (15 lignes dépenses quotidiennes), `EXO STAT DESCRIPTIVE/fwdstatitistiquedescriptives.zip` (4 sujets de devoir/examen Collège de Paris + série d'exercices).
- **Verdict synthétique** : Cours au contenu théorique globalement clair et fidèle aux chapitres 1–3 de BOUWE Abalo, mais gravement compromis par **trois défauts majeurs** : (1) **une migration inachevée de Python vers `analyse`** qui laisse **13 exercices sur 18** (`st-c2-e2` et `st-c3-e1` à `st-c6-e3`) dans un format `STDIN/STDOUT` codé pour des programmes Python (`# Données : 4`, `Cas 1..3`, indices mentionnant `f"{valeur:.2f}"`, `int()`, `float()`, `math`, `quantile(valeurs, p)`, `expected` masqué côté client en mode `analyse`) tout en promettant sur l'accueil *« exercices Python exécutés dans la page »* ; (2) **une erreur mathématique grossière dans le tableau de cours du Chapitre 2** (`2/10 = 0,10` et somme des fréquences affichées `0,10 + 0,05 + 0,15 + 0,20 = 0,50` déclarée égale à `1,00`) ; (3) **une fragilité critique du correcteur sur les 13 exercices hérités** (`11.5` échoue contre `11.50`, `17.5` échoue contre `17.50`, `2.50` échoue contre `2.5000`, `-0.4` échoue contre `-0.4000`, `1 20,00%` échoue contre `1 20.00`, `[0 ; 2[` échoue contre `0.00 2.00`), aggravée par un indice `st-c5-e3` contredisant la convention de rang du cours.

---


---

## CONSTATS_PROVISOIRES

- **EXO-C06-04 [CRITIQUE]** — **13 exercices sur 18 (`st-c2-e2` et `st-c3-e1` à `st-c6-e3`) sont des exercices Python STDIN/STDOUT inachevés en mode `analyse`, aux données opaques et à l'exemple attendu caché**
  - *Preuve* : `server/exercises/b1-stats.js:216-256, 309-800` (blocs `[Cas N]`, `# Données : n`, `examples[0].expected` masqué côté élève par `server/exercises/index.js:117-119` et `scripts/generate-code-labs.js:125`) + indices Python explicites (`f"{valeur:.2f}"` L226, `int()`/`float()` L360, `pense à importer math` L482, `quantile(valeurs, p)` L646).
  - *Impact* : l'apprenant reçoit une pile de nombres non libellés (ex. 8 lignes indiscernables dans `st-c5-e2:607` ou `n, x..., y...` dans `st-c6-e1:685`) sans savoir dans quel format répondre (unité, nombre de décimales, saut de ligne, crochets).
  - *Remédiation* : réécrire ces 13 exercices au format contextualisé `[Question N]` déjà utilisé avec succès pour `st-c1-e1..e3`, `st-c2-e1` et `st-c2-e3` (énoncé narratif, tableau HTML, exemple entièrement commenté dans `example.stdin`, questions explicites sur le format attendu).

- **EXO-C06-05 [CRITIQUE]** — **Absence de tolérance numérique et comparaison rigide sur les zéros finaux (`11.5` vs `11.50`, `2.50` vs `2.5000`, `-0.4` vs `-0.4000`, `1 20,00%`, `[0 ; 2[`)**
  - *Preuve* : vérifications `node -e` via `runTests` : `st-c3-e1` `11.5 -> 2/3 FAIL` (`cas:3` attend `11.50`) ; `st-c3-e2` `17.5 -> 0/3 FAIL` ; `st-c5-e3` `1 1.5 3 4.5 5 -> 0/3 FAIL` ; `st-c6-e1` `2.50 -> 0/3 FAIL` ; `st-c6-e2` `-0.4 -> 2/3 FAIL` ; `st-c2-e2` `1 20,00% -> 0/3 FAIL` ; `st-c5-e1` `[0 ; 2[ -> 0/3 FAIL`. Cause technique : `server/exercises/runner.js:147` retire `.0+` uniquement après un entier (`3.00 -> 3`) mais échoue sur `11.50` ou `2.5000`, et aucun test de `b1-stats` n'utilise `tolerance`.
  - *Remédiation* : dans les tests numériques `analyse`, utiliser `tolerance` (ex. `0.01`) ou lister les variantes acceptées ; découper les résultats multi-valeurs en questions séparées `[Question N]` au lieu d'une ligne `min Q1 med Q3 max`.

- **PED-C06-04 [CRITIQUE]** — **Erreur arithmétique grave dans le tableau statistique du Chapitre 2 (`2/10 = 0,10` et somme `0,50` marquée `1,00`)**
  - *Preuve* : `server/content/b1-stats/chapitres-1-3.js:226-232` (`8|2|0,10|2`, `9|1|0,05|3`, `12|3|0,15|6`, `15|4|0,20|10`, `Total|10|1,00|—`, alors que $2+1+3+4=10$ et $0{,}10+0{,}05+0{,}15+0{,}20 = 0{,}50 \neq 1{,}00$).
  - *Impact* : enseigne faux le calcul de $f_i = n_i/N$ dès le chapitre 2 et contredit le paragraphe de contrôle situé immédiatement dessous (`233-235`).
  - *Remédiation* : corriger les fréquences en `0,20`, `0,10`, `0,30`, `0,40` (ou passer l'effectif total à 20 avec des effectifs doublés et `ECC` à 20).

- **LANG-C06-02 [CRITIQUE]** — **Contradiction frontale sur la nature du cours (« exercices Python exécutés dans la page » vs 18 exercices `analyse`) et indice faux sur la formule des quartiles (`st-c5-e3`)**
  - *Preuve* : `server/content/b1-stats.js:40` (*« exercices Python exécutés dans la page »*), `chapitres-4-6.js:127-135, 303-311, 489-497` (*Labo Python appliqué*), vs `server/exercises/b1-stats.js` (`18/18` en `language: "analyse"`). Et `server/exercises/b1-stats.js:648` (`rang 0.25*(n-1)`) contredit le cours (`chapitres-1-3.js:428`, `(n+1)*p`) et ses propres tests (`cas:1` `[1..5]` attend `Q1 = 1.50` et non `2.00`).
  - *Remédiation* : mettre en cohérence `b1-stats.js:40` avec le mode réel du cours (ou créer de vrais exercices Python distincts), et corriger `st-c5-e3` `hints[0]` et `hints[2]` pour supprimer `quantile(...)` et `0.25*(n-1)`.

- **PED-C06-05 [ÉLEVÉE]** — **Renvois erronés des 6 chapitres vers un « atelier gradué par niveau » inexistant et désalignement du Chapitre 5**
  - *Preuve* : `chapitres-1-3.js:184, 344, 519` et `chapitres-4-6.js:183, 359, 545` (*« Refaites les exercices de niveau X de l'atelier du chapitre Y »*) alors que `b1-stats/atelier.html` (`pages.js:154-184`) n'offre qu'une *Zone libre* sans évaluation ni niveaux. De plus, au Chapitre 5 (*Représentations graphiques*), aucun des 3 exercices (`st-c5-e1..e3`) ne travaille ni les graphiques, ni les densités à amplitudes inégales, ni l'interprétation d'une boîte à moustaches / barrières de Tukey.
  - *Remédiation* : renvoyer vers les exercices du chapitre (ou ajouter de vrais exercices à `atelier.html`) et doter le Chapitre 5 d'exercices contextualisés sur densité d'histogramme, angles de diagramme circulaire et lecture/valeurs atypiques d'une boîte à moustaches.

- **PED-C06-06 [MOYENNE]** — **Projet intégrateur vide, notations discordantes (`n_{ij}`, `IQR` vs `EI`, $R^2$ hors cours) et série dupliquée en examen blanc**
  - *Preuve* : `server/content/b1-stats/pages.js:320` (`cov(x,y)` avec $n_{ij}$ jamais enseigné), `pages.js:541` (`IQR` au lieu de `EI`), `pages.js:557-568` (*Projet intégrateur* sans dataset ni questions ni corrigé, mentionnant $R^2 = r^2$ absent du cours), `pages.js:417-420` (Examen 2 Ex.2 recycle la série exacte `(2, 4, 4, 5, 7, 8, 9, 11, 12, 15)` du Ch.3).
  - *Remédiation* : alimenter le *Projet intégrateur* avec un jeu de données réel (ex. issu de `test.xlsx` ou `base de données.xlsx`) avec questions et corrigé détaillé, unifier `EI`, aligner `cov` dans `formules.html` et renouveler la série de l'Examen 2 Ex.2.
