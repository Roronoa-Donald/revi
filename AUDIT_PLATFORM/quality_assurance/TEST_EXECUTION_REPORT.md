# Rapport d'Exécution des Suites de Tests et Smoke Checks (`quality_assurance/TEST_EXECUTION_REPORT.md`)

> [!IMPORTANT]
> **Périmètre audité** : Exécution en lecture seule et analyse ligne à ligne des **12 fichiers de tests** (`tests/*.test.js`), des scripts de vérification statique (`npm run labs:check`, `npm run courses:check`, `node scripts/sync-courses.js --check`) et des smoke tests navigateur Chromium Headless (`scripts/smoke-code-lab.js`, `scripts/smoke-sql-simulator.js`), ainsi que de notre campagne d'inspection Chromium Headless (13 captures PNG).
> **Constats consolidés de Niveau 3** : `QA-001`, `QA-004` à `QA-011` *(avec `QA-002` fusionné dans `ARCH-003` et `QA-003` fusionné dans `ARCH-002`)*.

---

## 1. Bilan d'Exécution de la Suite Officielle (`npm test` et Scripts de Vérification)

L'exécution directe de `npm test` (`node --test tests/*.test.js`) dans `/home/rd/Desktop/proba` a porté sur **12 fichiers de test** totalisant **603 assertions/sous-tests** :

| Fichier de test / Commande | Sous-tests | Passés | Échoués | Ignorés (`SKIP`) | Durée | Verdict & Analyse QA |
|---|---:|---:|---:|---:|---:|---|
| [tests/access-control.test.js](file:///home/rd/Desktop/proba/tests/access-control.test.js) | 41 | 41 | 0 | 0 | ~110 ms | `PASS` — Ne teste pas les chemins à espaces URL-encodés (`%20` : `SEC-001`). |
| [tests/ai-chat.test.js](file:///home/rd/Desktop/proba/tests/ai-chat.test.js) | 12 | 12 | 0 | 0 | ~180 ms | `PASS` — Mocke OpenRouter ; ne teste pas le contournement de rate-limit par rotation de cookie. |
| [tests/auth.test.js](file:///home/rd/Desktop/proba/tests/auth.test.js) | 22 | 22 | 0 | 0 | ~240 ms | `PASS` — Ne teste pas l'absence de `device_id` sur `/api/verify` (`SEC-005`). |
| [tests/code-help.test.js](file:///home/rd/Desktop/proba/tests/code-help.test.js) | 14 | 14 | 0 | 0 | ~150 ms | `PASS` — Teste le filtre `stripCodeBlocks` et l'auth de `/api/code-help`. |
| [tests/execute.test.js](file:///home/rd/Desktop/proba/tests/execute.test.js) | 28 | 28 | 0 | 0 | ~210 ms | `PASS` — Teste Piston/Oanor via mocks HTTP (`fetch` intercepté). |
| **[tests/exercise-solutions.test.js](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js)** | **263** | **262** | **1 (`FAIL`)** | **4 (`SKIP`)** | ~18,4 s | **`FAIL` sur `lx-c6-e3` (`QA-001`)** + **4 cours (`72` exos Java/PS/C#) ignorés (`QA-005`)** + **848 exos `analyse` non testés par exécution**. |
| [tests/exercises.test.js](file:///home/rd/Desktop/proba/tests/exercises.test.js) | 158 | 158 | 0 | 0 | ~4,2 s | `PASS` — Vérifie le schéma de base, `toClient()` et `labs:check`, mais tolère 2 tests/exo (`EXO-001`) et les `brief` mutilés (`EXO-011`). |
| [tests/impeccable-ui.test.js](file:///home/rd/Desktop/proba/tests/impeccable-ui.test.js) | 18 | 18 | 0 | 0 | ~1,1 s | `PASS` — Ne détecte pas le CSS cassé de `Cyber securite B2` (`--Cyber securite B2` : `QA-006`). |
| [tests/local-runner.test.js](file:///home/rd/Desktop/proba/tests/local-runner.test.js) | 19 | 19 | 0 | 0 | ~320 ms | `PASS` — Ne teste que quelques cas synthétiques ; ignore les 15 starters qui passent à vide (`EXO-006`). |
| [tests/no-emoji.test.js](file:///home/rd/Desktop/proba/tests/no-emoji.test.js) | 8 | 8 | 0 | 0 | ~890 ms | `PASS` — Scanne uniquement les emojis Unicode. |
| [tests/preparation.test.js](file:///home/rd/Desktop/proba/tests/preparation.test.js) | 11 | 11 | 0 | 0 | ~190 ms | `PASS` — Ne teste pas la falsification de `qcmScore` client (`SEC-011`). |
| [tests/qcm-protection.test.js](file:///home/rd/Desktop/proba/tests/qcm-protection.test.js) | 9 | 9 | 0 | 0 | ~350 ms | `PASS` — Vérifie l'absence de `data-correct` sur les examens, mais **ne vérifie jamais que `extractExamQuiz` parse les options sans les tronquer (`DATA-001` : 48/272 tronqués)** ! |
| **`npm run labs:check`** | 69 cours | 69 | 0 | 0 | ~1,8 s | `PASS` (`All 34 course code labs are in sync` — message codé en dur à `34` alors qu'il y en a `69` !). |
| **`npm run courses:check`** | 65 cours | 65 | 0 | 0 | ~3,1 s | `PASS` (`All generated courses are in sync`). |
| **`node scripts/smoke-sql-simulator.js`** | 1 cours | 1 | 0 | 0 | ~2,4 s | `PASS` — Vérifie le simulateur `sql.js` de `b1-sql/atelier.html` sous Chromium. |

---

## 2. Analyse Détaillée de l'Échec Critique de `npm test` (`QA-001` — CRITIQUE, CONFIRMÉ)

Lors de l'exécution de [tests/exercise-solutions.test.js:97](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js#L97), le test `b1-linux solutions pass all their tests` échoue de manière **100 % reproductible** sur l'exercice **`lx-c6-e3`** (*Audit de permissions d'un exécutable*) :

```text
✖ b1-linux solutions pass all their tests (412.8ms)
  AssertionError [ERR_ASSERTION]: lx-c6-e3 failed on test 1 (Cas 1):
    expected: "OUI"
    stdout:   "NON"
```

- **Preuve matérielle dans le code source ([server/exercises/b1-linux.js:701-707](file:///home/rd/Desktop/proba/server/exercises/b1-linux.js#L701-L707))** :
  ```bash
  # Solution officielle codée dans server/exercises/b1-linux.js:702
  bit_x_others="${droits:8:1}"
  ```
  Sur une chaîne de permissions `ls -l` de 10 caractères telle que `-rwxr-xr-x` (indices `0` à `9` en Bash) :
  - Indice `0` : `-` (type de fichier)
  - Indices `1..3` : `rwx` (propriétaire)
  - Indices `4..6` : `r-x` (groupe)
  - Indices `7..9` : `r-x` (autres : `7`=`r`, `8`=`-`, `9`=`x`)
  En extrayant `${droits:8:1}`, la solution officielle lit le **9e caractère (`w` des autres, qui vaut `-`)** au lieu du **10e caractère (`x` des autres, à l'indice `9` : `${droits:9:1}`)** !
- Plus grave encore, cette même erreur d'indiçage off-by-one est enseignée dans le chapitre de cours correspondant ([server/content/b1-linux/pages.js:714,723,765](file:///home/rd/Desktop/proba/server/content/b1-linux/pages.js#L714-L765), constat `PED-004`).

---

## 3. Angles Morts Majeurs de la Suite de Tests Existante (`QA-004` à `QA-011`)

### 3.1 `72` solutions d'exercices exécutables jamais testées (`SKIP` silencieux) (`QA-005` — ÉLEVÉE, CONFIRMÉ)

Dans [tests/exercise-solutions.test.js:48-75](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js#L48-L75), lorsque les compilateurs/interpréteurs `javac`/`java`, `pwsh` (PowerShell) et `mcs`/`csc`/`dotnet` (C#) sont absents de la machine locale, les suites correspondantes sont marquées `{ skip: 'toolchain unavailable' }` :
- **`rd_java`** (`18` exercices Java),
- **`rd_winserver`** (`18` exercices PowerShell),
- **`admin-vm`** (`18` exercices PowerShell),
- **`csharp`** (`18` exercices C#).
Au total, **72 solutions d'exercices exécutables (17,1 % des 420 exercices de code)** ne sont jamais compilées ni vérifiées par la CI locale.

### 3.2 `848` exercices `analyse` et `54` exercices `sql` exclus ou sous-testés dans `exercise-solutions.test.js` (`QA-004` — ÉLEVÉE, CONFIRMÉ)

[tests/exercise-solutions.test.js](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js) ne teste que les langages de programmation exécutables (`python`, `c`, `cpp`, `php`, `javascript`, `shell`) et n'exécute ni un test de non-validation des `starter` (ce qui aurait immédiatement détecté les **15 starters locaux qui valident au moins un test sans code** — `EXO-006`), ni un test de non-blocage `stdin` sur les starters `shell` (ce qui aurait détecté les **54 starters `shell` contenant `input_data="$(cat)"`** — `REV-P2-01`).

### 3.3 Absence de détection des `SyntaxError` JS et CSS invalides dans les pages générées (`QA-006` — ÉLEVÉE, CONFIRMÉ)

Ni [tests/impeccable-ui.test.js](file:///home/rd/Desktop/proba/tests/impeccable-ui.test.js), ni `npm run courses:check` ne vérifient :
1. La validité syntaxique des feuilles `assets/css/cours.css` générées (laissant passer `--Cyber securite B2` et `.Cyber securite B2nav` dans [Cyber securite B2/assets/css/cours.css:15-96](file:///home/rd/Desktop/proba/Cyber%20securite%20B2/assets/css/cours.css#L15-L96)).
2. L'absence d'erreurs console JavaScript (`pageerror`) au chargement des pages (laissant passer les `SyntaxError: Invalid or unexpected token` causées par `.split("\n")` sur deux lignes dans `b1-prog-web` et `react/atelier.html:79-80` — `PED-021`).
3. La validité syntaxique des exemples de code Python/JS/PHP affichés dans les leçons (laissant passer `IndentationError` dans `api-rest-flask`, `for x in l’extraction des champs` dans `b1-robotique`, et `.replace(/"/g, """)` dans `b1-prog-web` — `PED-004`, `PED-006`).

### 3.4 Absence de test de bout en bout sur `scripts/build.js` et `dist/` (`QA-007` — ÉLEVÉE, CONFIRMÉ)

Aucun test de la suite `npm test` ne vérifie que la liste `COURSE_DIRS` de [scripts/build.js:17-60](file:///home/rd/Desktop/proba/scripts/build.js#L17-L60) couvre les 71 cours de [server/courses.js](file:///home/rd/Desktop/proba/server/courses.js). C'est cet angle mort qui a permis à **35 cours entiers (12 B2 + 23 B3, soit 49,3 % du catalogue)** d'être totalement absents du build de production `dist/` (`ARCH-002`).

---

## 4. Synthèse des Constats Validés (`TEST_EXECUTION_REPORT`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`QA-001`** | `QA-001` | Échec reproductible de `npm test` sur la solution officielle de `lx-c6-e3` (`${droits:8:1}` au lieu de `${droits:9:1}`) | **CRITIQUE** | **CONFIRMÉ** | [tests/exercise-solutions.test.js:97](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js#L97), [server/exercises/b1-linux.js:702](file:///home/rd/Desktop/proba/server/exercises/b1-linux.js#L702) |
| **`QA-004`** | `QA-004` | Absence de test anti-validation à vide des `starter` (15 starters locaux passent $\ge 1$ test sans code) | **ÉLEVÉE** | **CONFIRMÉ** | [tests/exercise-solutions.test.js](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js) |
| **`QA-005`** | `QA-005` | `72` exercices exécutables (`rd_java`, `rd_winserver`, `admin-vm`, `csharp`) ignorés (`SKIP`) faute de toolchain local | **ÉLEVÉE** | **CONFIRMÉ** | [tests/exercise-solutions.test.js:48-75](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js#L48-L75) |
| **`QA-006`** | `QA-006` | Absence de vérification CSS/JS/exemples dans `impeccable-ui.test.js` (`Cyber securite B2` CSS cassé, `SyntaxError` `.split("\n")`) | **ÉLEVÉE** | **CONFIRMÉ** | [tests/impeccable-ui.test.js](file:///home/rd/Desktop/proba/tests/impeccable-ui.test.js) |
| **`QA-007`** | `QA-007` | Absence de test de parité entre `server/courses.js` (71 cours) et `scripts/build.js` (`dist/` amputé de 35 cours) | **ÉLEVÉE** | **CONFIRMÉ** | [scripts/build.js:17-60](file:///home/rd/Desktop/proba/scripts/build.js#L17-L60) |
