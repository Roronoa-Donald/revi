# Audit du cours : `b3-etude-quantitative` — Étude Quantitative & Qualitative B3 (B3)
> **Navigation Cours `b3-etude-quantitative`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-etude-quantitative` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **42/48 (87.5 % strict)**, **43/48 (89.6 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **104** tests (`[Cas N]` : 3, `[Question N]` : 15, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **4** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (CONFIRMÉ) : Le rapport initial du Cluster 14 indiquait par erreur `0/48 (0,0 %)` de biais de longueur QCM (`build_briefings.js:89` ignorait `c.quiz`). La mesure réelle directe sur `server/content/b3-etude-quantitative/` établit un biais strict record de **`42 / 48 (87,5 %)`** et **`43 / 48 (89,6 %)`** (`45/48` avec balises) ex-æquo inclus.

---

## OVERVIEW
- **Identifiant et Niveau** : `b3-etude-quantitative` (`idPrefix: eq3`, niveau Bachelor 3 / `b3`, Cluster 14 — Méthodologie & Recherche Appliquée).
- **Titre déclaré** : *« Étude Quantitative & Qualitative B3 — Méthodologie, Échantillonnage, Statistiques & Mémoire »* (`server/content/b3-etude-quantitative.js:31`).
- **Architecture de génération** : Module principal `server/content/b3-etude-quantitative.js` + 13 sous-modules dans `server/content/b3-etude-quantitative/` (`chapitre1.js` à `chapitre6.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, `pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`, `pages/helpers.js`).
- **Pages HTML servies (`b3-etude-quantitative/`)** : 15 fichiers (les 13 pages HTML du standard B3 incluant `chapitres/examens.html` et `chapitres/exercices.html`, plus `assets/css/cours.css` et `assets/js/cours.js`).
- **Catalogue d'exercices** : `server/exercises/b3-etude-quantitative.js` agrégeant `server/exercises/b3-etude-quantitative/chapitre1.js` à `chapitre6.js` (18 exercices, `eq3-c1-e1` à `eq3-c6-e3`, tous en pseudo-langage `analyse`).
- **Verdict synthétique** : Le contenu théorique des 6 chapitres est d'une excellente tenue académique et méthodologique (paradigmes épistémologiques, échantillonnage de Cochran avec correction FPC, métrologie de Likert et d'Osgood, entretiens semi-directifs et kappa de Cohen / accord de Miles & Huberman, test d'indépendance du $\chi^2$ et $r$ de Pearson, analyse thématique de Bardin, indice de Jaccard et structure du mémoire professionnel CDP Sup). Les **48 questions QCM** (8 par chapitre) affichent un **biais de longueur de 0,0 % (0/48)** et une distribution parfaitement équilibrée (`[12, 12, 12, 12]`), accompagnées de **36 flashcards** et **0 corruption regex `mastery`**. En revanche, l'audit relève **quatre anomalies notables** :
  1. **Hétérogénéité de format dans les 18 exercices `analyse`** : 15 exercices ont été refondus au format pédagogique `[Question N]` (réponses courtes ou numériques), mais **3 exercices (`eq3-c2-e2`, `eq3-c2-e3`, `eq3-c4-e3`) sont restés au format rigide `[Cas N]`** exigeant de l'étudiant de saisir à la main des sorties machine strictes (`STRATIFICATION: CampusTech (N_TOTAL=1000, n_CIBLE=150)\n  - INFO: N_pop=600 (W=60.0%) -> n_sonde=90 (60.0%)...`, `AUDIT_QUOTAS: ...`, `ACCORD_OBSERVATEURS: ...`).
  2. **Promesses trompeuses d'un environnement d'exécution de code en temps réel** dans `server/content/b3-etude-quantitative/pages/accueil.js:150,155,184` (*« Atelier de code libre »*, *« Atelier de Code & Bac à Sable Statistiques & Enquêtes »*) et `pages/examens-exercices.js:173-174` (*« Catalogue des 18 Ateliers Pratiques de Programmation de manière méthodique »*, *« exécution en temps réel dans le navigateur »*), alors que le mode `analyse` est une simple grille de texte statique.
  3. **Omission de la pratique tableur / outils statistiques (`EXERCICE 2 - UTILISATION DE EXCEL.xlsx`)** : le support brut officiel comporte un classeur Excel de 21 feuilles de dépouillement d'enquête et la diapositive 52 du PPTX prévoit l'introduction à **SPSS et Excel**, absents des ateliers.
  4. **Double échappement HTML `&amp;amp;` (4 occurrences)** dans `b3-etude-quantitative/index.html`.

---


---

## CONSTATS_PROVISOIRES

### `EXO-C14-EQ3-01` — Migration inachevée de 3 exercices (`eq3-c2-e2`, `eq3-c2-e3`, `eq3-c4-e3`) restés au format machine `[Cas N]` et coquille de consigne dans le starter de `eq3-c1-e3`
- **Gravité** : Majeure
- **Preuves** : `server/exercises/b3-etude-quantitative/chapitre2.js:66-176` (`eq3-c2-e2` et `eq3-c2-e3`), `server/exercises/b3-etude-quantitative/chapitre4.js:123-180` (`eq3-c4-e3`), et `server/exercises/b3-etude-quantitative/chapitre1.js:146` (`eq3-c1-e3` : `# la question 4 attend un nombre` alors que c'est la question 6).
- **Impact** : Rompt l'homogénéité des 15 autres exercices `[Question N]` et oblige l'étudiant, sur `eq3-c2-e2`, à dactylographier sans la moindre faute d'espace 6 blocs multi-lignes de répartition par plus forts restes sous contraintes de planchers.
- **Remédiation** : Convertir `eq3-c2-e2`, `eq3-c2-e3` et `eq3-c4-e3` au format `[Question 1 — ...]` à 6 questions unitaires comme les 15 autres exercices du cours, et corriger `question 4` en `question 6` dans le commentaire du starter de `eq3-c1-e3`.

### `LANG-C14-EQ3-01` — Promesses trompeuses d'un « Atelier de code libre » et d'« Ateliers Pratiques de Programmation » avec exécution temps réel
- **Gravité** : Moyenne
- **Preuves** : `server/content/b3-etude-quantitative/pages/accueil.js:150,155,184` (*« Atelier de code libre »*, *« Atelier de Code & Bac à Sable Statistiques & Enquêtes »*) et `server/content/b3-etude-quantitative/pages/examens-exercices.js:173-174` (*« Catalogue des 18 Ateliers Pratiques de Programmation de manière méthodique »*, *« exécution en temps réel dans le navigateur »*), ainsi que 4 occurrences de `&amp;amp;` dans `b3-etude-quantitative/index.html`.
- **Impact** : Crée une confusion sur la nature de l'outil (`data-language="analyse"` est un comparateur de réponses textuelles, non un interpréteur de code).
- **Remédiation** : Remplacer les mentions *« Atelier de code libre »* et *« Ateliers Pratiques de Programmation »* par *« Atelier d'études de cas & calculs méthodologiques »* et supprimer le double échappement `&amp;` dans les chaînes passées à `esc()`.

### `SRC-C14-EQ3-01` — Non-exploitation du support pratique `EXERCICE 2 - UTILISATION DE EXCEL.xlsx` (dépouillement d'enquête sur tableur) et écart avec le plan en 10 rubriques du guide PDF CDP Sup
- **Gravité** : Mineure
- **Preuves** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Etude_quantitative_qualitative/EXERCICE 2 - UTILISATION DE EXCEL.xlsx` (21 feuilles Excel), diapositive 52 du `.pptx` (*« SPSS – EXCEL »*), et `CDP SUP -GUIDE REDACTION MEMOIRE (1).pdf` (rubriques 1 à 11 vs les 6 piliers de `server/content/b3-etude-quantitative/chapitre6.js`).
- **Impact** : L'étudiant ne retrouve pas les exercices de dépouillement Excel du cours présentiel ni la nomenclature exacte des 10 sections du guide de mémoire CDP Sup.
- **Remédiation** : Ajouter dans le Chapitre 5 ou 6 un encadré méthodologique sur le dépouillement d'enquête sous tableur (formules `NB.SI`, `MOYENNE`, tableaux croisés dynamiques) et mentionner explicitement la correspondance entre les 6 piliers synthétiques et les 10 rubriques du guide officiel CDP Sup.
