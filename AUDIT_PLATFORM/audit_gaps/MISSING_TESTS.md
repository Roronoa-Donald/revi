# Inventaire des Tests Manquants et Angles Morts de la Suite QA (`audit_gaps/MISSING_TESTS.md`)

> [!IMPORTANT]
> **Objectif** : Documenter avec précision les **72 solutions d'exercices exécutables non vérifiées localement** faute de compilateurs système installés (`javac`, `pwsh`, `csc`/`mcs`), ainsi que les **10 familles de tests automatisés manquantes** dans `tests/*.test.js` qui ont laissé passer les 50 constats `CRITIQUE` de cet audit.
> **Constats associés** : `QA-001`, `QA-004` à `QA-011`.

---

## 1. Les `72` Solutions d'Exercices Exécutables Non Compilées Localement (`QA-005`)

Lors de l'exécution de [tests/exercise-solutions.test.js:48-75](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js#L48-L75), le script détecte les compilateurs présents sur la machine hôte :
- **Exécutés et vérifiés localement (`348 / 420` exercices exécutables + `848` exercices `analyse` via notre script `export_exercises_grid.js` = `1 196 / 1 268` exercices testés à l'exécution, soit `94,3 %`)** :
  - `python` (`python3` : 54 exercices),
  - `c` / `cpp` (`gcc` / `g++` : 24 exercices),
  - `php` (`tools/php-cli/php` : 42 exercices),
  - `javascript` (`node` : 36 exercices),
  - `shell` (`/bin/bash` : 108 exercices — révélant l'échec de `lx-c6-e3` `QA-001`),
  - `algo` (`assets/js/pseudo-code-engine.js` : 30 exercices),
  - `sql` (`b1-sql/assets/vendor/sqljs/sql-wasm.js` : 54 exercices),
  - `analyse` (`server/exercises/runner.js` : 848 exercices).
- **Non exécutés dynamiquement faute de runtime installé sur l'environnement Linux d'audit (`72 / 1 268` exercices = `5,7 %`, marqués `SKIP` par `exercise-solutions.test.js`)** :

| Catalogue | Langage | Nb d'exercices | Raison du `SKIP` dans `tests/exercise-solutions.test.js` | Ce qui a pu être vérifié statiquement pendant l'audit |
|---|---|---:|---|---|
| **`rd_java`** | `java` | **18** | Absence de `javac` / `java` (JDK) sur l'hôte Linux local. | Analyse statique AST/texte des 18 starters, solutions et tests (détection du désaccord `int` vs `"14.0"` dans `java2-c4-e3` — `EXO-007`). |
| **`rd_winserver`** | `powershell` | **18** | Absence de `pwsh` (PowerShell Core) sur l'hôte Linux local. | Analyse statique des 18 starters, solutions et tests (détection du conflit `[Console]::In.ReadLine()` vs `[Console]::ReadLine()` — `LANG-001`, et du trou thermique `80–85 °C` dans `ws2-c4-e2` — `PED-004`). |
| **`admin-vm`** | `powershell` | **18** | Absence de `pwsh` (PowerShell Core) sur l'hôte Linux local. | Analyse statique des 18 starters, solutions et tests (détection des 3 exercices à seulement 2 tests `vm2-c2-e1..e3` — `EXO-001`, et de l'incohérence globale PowerShell vs cours Proxmox — `SRC-003`). |
| **`csharp`** | `csharp` | **18** | Absence de `mcs` / `csc` / `dotnet` (.NET SDK / Mono) sur l'hôte Linux local. | Analyse statique des 18 starters, solutions et tests dans `server/exercises/csharp.js` et des 6 fichiers morts `server/exercises/csharp/chapitre1..6.js` (détection de `csb2-c1-e2` à 144 lignes sans POO — `EXO-007` / `LANG-001`). |

---

## 2. Les `10` Suites de Tests Automatisés Manquantes dans `/home/rd/Desktop/proba/tests/`

Le tableau ci-dessous récapitule les tests qui manquent aujourd'hui dans la suite `npm test` et dont l'absence explique directement pourquoi des régressions critiques ont atteint la branche principale :

| # | Test manquant dans `tests/` | Constats qui auraient été interceptés dès la CI | Spécification du test à ajouter en Phase 2 |
|---:|---|---|---|
| 1 | **Test de non-validation des `starter` à vide** | **`EXO-006`** (15 starters locaux validant $\ge 1$ test sans code, dont 5 dès le Test 1 + bogue `||;||` sur `vba-c4-e3`) | Boucler sur les 1 268 exercices et exécuter `runner.runTests(ex, ex.starter)` : exiger `res.passed === false` et `res.passedTests === 0`. |
| 2 | **Test d'exécution des solutions `analyse`, `algo` et `sql` dans `exercise-solutions.test.js`** | **`EXO-004`**, **`EXO-007`**, **`EXO-008`** | Étendre `tests/exercise-solutions.test.js` aux 932 exercices locaux (`analyse`, `algo`, `sql`) via `runner.matchOutputs` / `RDLocalRunner`. |
| 3 | **Test d'intégrité de parsing sur `server/routes/qcm.js` (`extractExamQuiz`)** | **`DATA-001` / `PED-013`** (**48 / 272 QCM d'examen B1 tronqués** sur `\'`) | Comparer la sortie de `extractExamQuiz` avec l'objet JS évalué pour les 28 cours et vérifier qu'aucune option ne se termine au milieu d'un mot avant une apostrophe. |
| 4 | **Test de parité de build `server/courses.js` $\leftrightarrow$ `scripts/build.js` $\leftrightarrow$ `middleware.js`** | **`ARCH-002`** (35 cours et `assets/js/` omis de `dist/`), **`ARCH-003`** (`b3: 3` omis de `middleware.js:231`) | Vérifier que `COURSE_DIRS` dans `scripts/build.js` est égal à `Object.keys(COURSES)` et que `middleware.js` accorde les mêmes droits que `access-control.js` pour `b1`, `b2`, `b3`, `both`. |
| 5 | **Test de contournement d'accès par encodage URL (`%20`, double slash, casse)** | **`SEC-001`** (`/Cyber%20securite%20B2/chapitres/chapitre2.html` servi en `200 OK` sans clé) | Dans `tests/access-control.test.js`, tester toutes les routes protégées avec `encodeURIComponent` (`%20`), `//` et variations de casse via le gestionnaire HTTP complet. |
| 6 | **Test de validité syntaxique CSS et JS sur les pages générées** | **`UX-001` / `PED-019`** (`--Cyber securite B2` CSS cassé), **`PED-021`** (`SyntaxError` `.split("\n")` sur `b1-prog-web` et `react/atelier.html`), **`PED-004`** (`echapper()` `"""`) | Parser chaque fichier `assets/css/cours.css` pour interdire tout espace dans un nom de variable/classe CSS, et compiler chaque bloc `<script>` inline avec `new vm.Script(code)`. |
| 7 | **Test d'intégrité grammaticale et HTML des énoncés (`brief`) et exemples (`examples[0].expected`)** | **`EXO-005`** (307/310 `[Cas N]` sans attendu visible), **`EXO-011`** (67 `brief` mutilés ou avec `</code>` orpheline), **`PED-006`** (`l’extraction des champs`) | Vérifier l'équilibre des balises `<code>...</code>` et `<strong>...</strong>` dans chaque `brief`, l'absence des chaînes corrompues `l’extraction des champs` / `de manière méthodique`, et la présence de `examples[0].expected`. |
| 8 | **Test psychométrique des banques QCM (longueur, distribution `[A,B,C,D]`, unicité des options)** | **`PED-012`** (biais 57,0 % / jusqu'à 87,5 %), **`PED-013`** (`99/100 A` sur `admin-vm`, doublon `erp-si`), **`PED-014`** (cours à 24–32 QCM au lieu de 48) | Vérifier pour chaque cours : `qcm.length >= 48`, 4 options distinctes par question, chaque position A/B/C/D entre 15 % et 35 %, et biais de longueur strict $\le 35\,\%$. |
| 9 | **Test d'intégrité des flashcards et compteurs `cartes.html`** | **`PED-010`** (12 cartes PHP amputées de `$var` dans `b1-php`, 10 `cartes.html` annonçant `36` cartes à tort) | Vérifier que le nombre de `.fcard` dans `cartes.html` correspond au nombre annoncé dans `<p class="lead">` et qu'aucun bloc `<code>` de `b1-php` ne commence par un opérateur binaire (`===`, `->`) sans opérande gauche. |
| 10 | **Test anti-piège `stdin` sur les starters `shell`** | **`EXO-006` / `REV-P2-01`** (54/108 starters `shell` vidant `stdin` avec `input_data="$(cat)"`) | Interdire `input_data="$(cat)"` dans `exercise.starter` pour tous les exercices `language: "shell"`. |
