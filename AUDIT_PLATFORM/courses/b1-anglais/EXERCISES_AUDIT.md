# Audit du cours : b1-anglais — Anglais des affaires (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-anglais`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Évaluation transversale sur les 12 critères (`server/exercises/b1-anglais.js`)
1. **Objectif** : Clair et fidèle aux chapitres sur `en-c1-e1..en-c6-e2` ; générique/algorithmique sur `en-c6-e3`.
2. **Préparation** : Bonne sur 16/18 exercices ; **défaillante sur `en-c2-e2`** (`got -> received`, `look forward to + -ing` absents de la leçon Ch. 2) et **critique sur `en-c6-e3`** (indices parlant de niveau CECRL B1/B2/C1 et format stdin non préparé).
3. **Consigne** : Très claire sur `en-c1-e1..en-c6-e2` (langue attendue et nombre de mots précisés). **Incomplète et contradictoire sur `en-c6-e3`** (omet le seuil d’admission dans les 3 cas !).
4. **Contexte** : Excellentes situations filées autour de **REVI Cloud**, Leo, Zoe, Marc, Sarah, M. Tanaka et Mme Deniau sur 17 exercices ; inexistant sur `en-c6-e3`.
5. **Entrées** : 17 exercices en `[Question N]` avec tableaux d’extraits très propres ; 1 exercice (`en-c6-e3`) en `# Données :` incomplet (manque la valeur de `seuil` dans les 3 cas !).
6. **Sortie & Contraintes** : Contraintes de langue et longueur bien explicitées sur les 17 premiers ; sur `en-c6-e3`, `toClient()` masque l’attendu d’exemple et `seuil` est invisible.
7. **Exemple** : Très pédagogiques dans `en-c1-e1..en-c6-e2` (explication rédigée dans `stdin`). Sur `en-c6-e3`, seul l’input brut `70\n4\n...` apparaît à l’écran sans exemple de sortie !
8. **Format (`analyse`)** : Correct pour les 17 exercices `[Question N]` ; incohérent avec l’atelier (`Bash`) et les promesses de `index.html`.
9. **Correction (`tests` & `solution`)** : Les 18 corrigés passent `runTests` (18/18), mais sur `en-c6-e3`, la solution triche en connaissant le `seuil` caché (`> 72` pour Cas 1, `<= 76` pour Cas 3) absent du `starter` visible par l’étudiant !
10. **Feedback (`takeaway`)** : Très détaillés sur `en-c1-e1..en-c6-e2` ; générique (`À retenir : Évaluer le parcours complet...`) sur `en-c6-e3`.
11. **Sur-guidage** : Modéré à élevé sur `en-c1-e1` (mots mis en gras directement dans les phrases d’énoncé !), `en-c1-e3`, `en-c4-e1`, `en-c4-e2`, `en-c6-e1`, `en-c6-e2` où les « Rappel du cours » dans `brief` rappellent les réponses exactes juste avant les questions.
12. **Difficulté** : Bien progressif de `n1` à `n3` sur chaque chapitre.

### Tableau exhaustif des 18 exercices ([server/exercises/b1-anglais.js](file:///home/rd/Desktop/proba/server/exercises/b1-anglais.js))

| ID | Ch | Niv | Titre | Mode / Tests | Évaluation 12 critères & défauts précis |
| :--- | :-: | :-: | :--- | :---: | :--- |
| `en-c1-e1` | 1 | n1 | La réunion de lancement du portail Aurora | `[Question 1..6]` (6) | **Trop facile / sur-guidé** : chaque terme cible (`deadline`, `stakeholder`, `budget`, `UAT`, `sprints`, `deployment`) est déjà mis en **gras** dans le tableau juste au-dessus des questions ! |
| `en-c1-e2` | 1 | n1 | Client ou customer ? Le fichier contacts de Lumen | `[Question 1..6]` (6) | Bon scénario de tri ; Q5 (`touch base`) et Q6 (`easy wins`) mettent aussi les expressions en **gras** dans l’énoncé. |
| `en-c1-e3` | 1 | n2 | Les faux amis du rapport d’avancement de Zoe | `[Question 1..6]` (6) | Bon exercice, mais le Rappel (`:129`) donne verbatim les réponses de Q4 (`en fait` / `bibliothèque` implicite) et Q5 (`« actually » signifie « en fait »`) ! |
| `en-c2-e1` | 2 | n1 | L’anatomie de l’email de Zoe à son directeur | `[Question 1..6]` (6) | Bon exercice S-S-B-C-S ; bien calibré pour `n1`. |
| `en-c2-e2` | 2 | n2 | Le premier email du stagiaire au client | `[Question 1..6]` (6) | **Préparation incomplète (ÉLEVÉ)** : Q3 (`got` → **`received`**, sans variante) et Q5 (`look forward to` → **`hearing`**) évaluent des points **non enseignés** dans la leçon Ch. 2. |
| `en-c2-e3` | 2 | n3 | La « reply all » catastrophe de Zoe | `[Question 1..5]` (5) | Bon exercice de synthèse sur l’incident du support. |
| `en-c3-e1` | 3 | n1 | Cinq minutes devant M. Tanaka : le plan de Leo | `[Question 1..6]` (6) | Bon étiquetage ; données bien tirées du tableau. |
| `en-c3-e2` | 3 | n2 | La Grandma Rule : expliquer la panne à Mme Deniau | `[Question 1..5]` (5) | Très bon exercice fidèle à la table du support. |
| `en-c3-e3` | 3 | n3 | Transitions et questions : les trous du passage de Leo | `[Question 1..5]` (5) | Bon exercice de complétion contextuelle + Q&A. |
| `en-c4-e1` | 4 | n1 | Le tri des -ed au stand-up quotidien | `[Question 1..6]` (6) | Bon tri phonologique (2/2/2) ; le Rappel donne déjà les règles de classement et accepte `/t/`, `t`, `/d/`, `d`, `/ɪd/`, `id` (vérifié par test!). |
| `en-c4-e2` | 4 | n2 | Sons et accents : le débriefing de l’appel avec Liverpool | `[Question 1..6]` (6) | Bon ; le Rappel (`:570`) cite cependant déjà `REcord (nom)`, `the tongue sandwich`, `h se souffle`. |
| `en-c4-e3` | 4 | n3 | Groupes de souffle et intonation au recording lab | `[Question 1..6]` (6) | Très bon exercice ; Q2/Q3 testent la notation de liaison `no-ta-tall`, `a-napple` vue en leçon. |
| `en-c5-e1` | 5 | n1 | Gonna, wanna, gotta : les deux appels de Leo | `[Question 1..6]` (6) | Bon passage familier ↔ formel. |
| `en-c5-e2` | 5 | n2 | Montante ou descendante ? L’appel avec le fournisseur | `[Question 1..6]` (6) | Très bon exercice sur paires (`You're done ?` vs `You're done.`) et questions oui/non vs WH. |
| `en-c5-e3` | 5 | n3 | Le carnet de fluidité de Leo | `[Question 1..6]` (6) | Bon exercice d’analyse de progression + philosophie du cours. |
| `en-c6-e1` | 6 | n1 | S-V-P : les phrases télégraphiques de Leo | `[Question 1..5]` (5) | **Sur-guidé** : le tableau (`:855`) donne déjà `I want to finish...` et `Could we please...` ; `takeaway`/Rappel définissent déjà S-V-P juste avant Q4. |
| `en-c6-e2` | 6 | n2 | L’accord sujet-verbe dans le rapport mensuel | `[Question 1..5]` (5) | Bon drill ; le Rappel (`:907`) donne la règle juste avant les questions. |
| **`en-c6-e3`** | **6** | **n3** | **The final assessment** | **`[Cas 1..3]` + `# Données`** (3) | **BLOQUANT / INSOLUBLE (CRITIQUE)** : Non remédié ! Le `starter` (`:959`) oublie la ligne `seuil` dans Cas 1, 2, 3 ; Cas 1 (`70, 75` → moyenne `72`) attend `verdict : entrainement` alors que l’exemple utilisait `seuil = 70` ; `examples[0].expected` est censuré côté client ; `hints[1]` (`:962`) parle hors-sujet d’identifier un niveau CECRL (`B1, B2, or C1`). |

### Détail de la défaillance critique `en-c6-e3` ([server/exercises/b1-anglais.js:952-990](file:///home/rd/Desktop/proba/server/exercises/b1-anglais.js#L952-L990))
- *Starter visible par l’apprenant* (`chapitre6.html:233-254`) :
  ```text
  [Cas 1 — Sous le seuil]
  # Données : 2
  # Données : vocabulaire 70
  # Données : emails 75
  A_COMPLETER
  ```
- *Énoncé* (`:958`) : `« L'analyse porte sur d'abord seuil (score minimal, entier). Puis il lit n lignes... Final : moyenne : M ... et verdict : admis si M ≥ seuil, verdict : entrainement sinon. »`
- *Test caché Cas 1* (`:975`) : `expected: "vocabulaire : score 70\nemails : score 75\nmoyenne : 72\nverdict : entrainement"`.
- *Preuve exécutée* : L’apprenant qui reprend le seul `seuil` affiché à l’écran (le `70` de `Cas d'exemple`, puisque `72 >= 70`) obtient logiquement `verdict : admis` — et **échoue au test 1 (`passed: 0`)** ! Le seuil attendu pour Cas 1 (75 ? 80 ?) n’existe tout simplement nulle part dans les données soumises à l’étudiant ! Qui plus est, le hint 2 (`:962`) lui conseille : `"Determine the corresponding CEFR benchmark level (B1, B2, or C1)"` qui n’a aucun rapport avec les tests.

### Audit des pages transverses (`atelier.html`, `exercices.html`, `simulateur-examen.html`)
- **[atelier.html](file:///home/rd/Desktop/proba/b1-anglais/atelier.html) ([pages.js:136-234](file:///home/rd/Desktop/proba/server/content/b1-anglais/pages.js#L136-L234))** : **CASSÉE**. Utilise `data-language="analyse"` (`:74`), mais affiche un énoncé de script Bash (`4 / form deploy / reduce gonna`), parle de `read`, `Ctrl + Entrée`, `Exécuter`, de bugs de boucle (`Compteur dans la boucle`), et d’exécution sur service distant (`:129-131`) — fonctionnalités toutes supprimées par `code-lab.js:601-603,685` pour `analyse`.
- **[exercices/exercices.html](file:///home/rd/Desktop/proba/b1-anglais/exercices/exercices.html) ([pages.js:501-580](file:///home/rd/Desktop/proba/server/content/b1-anglais/pages.js#L501-L580))** : **HORS PROGRAMME & CONTRADICTOIRE**. `sommaire.html:126` annonce *« Scripts gradués et projet final : le correcteur de courriels de l’équipe IT »*, mais la page contient des exercices génériques de B2 technique non enseignés (*Present Perfect vs Past Simple*, *API REST documentation*, *Cloud migration architectural persuasion*, *5 Whys incident post-mortem*, *Technical Communication & Specification Brief*) et un double échappement `<title>Exercices &amp;amp; dossier de synthèse</title>` (`exercices.html:6,9`).
- **[chapitres/simulateur-examen.html](file:///home/rd/Desktop/proba/b1-anglais/chapitres/simulateur-examen.html) ([pages.js:375-497](file:///home/rd/Desktop/proba/server/content/b1-anglais/pages.js#L375-L497))** : Très cohérent (2 examens blancs /20 bien bâtis sur les 4 sessions, 10 QCM alignés), à l’exception du tutoiement (`reprends`, `refais`, `cible`) dans les bandes de maîtrise (`pages.js:479-481`).

---
