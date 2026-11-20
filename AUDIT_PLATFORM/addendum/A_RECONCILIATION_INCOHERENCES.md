# Addendum A — Réconciliation Factuelle des Incohérences de l'Audit (`AUDIT_PLATFORM/addendum/A_RECONCILIATION_INCOHERENCES.md`)

> [!IMPORTANT]
> **Statut du document** : Addendum rectificatif officiel à `AUDIT_PLATFORM/` — établi en **lecture seule stricte** par inspection directe du code source, des suites de tests et des fichiers de `AUDIT_PLATFORM/`.
> **Hiérarchie de vérité** : Le dépôt réel (`/home/rd/Desktop/proba/`) fait foi sur tout rapport d'audit ; au sein de `AUDIT_PLATFORM/`, la table maîtresse `04_FINDINGS_MATRIX.md` (consolidée par les Validators V1/V2) fait foi sur les rapports périphériques, sous réserve des rectifications démontrées dans le présent addendum.
> **Décisions non négociables du propriétaire rappelées** :
> 1. **Décision 1** : Le cours dicte l'exercice, jamais l'inverse — un exercice ne peut utiliser qu'un langage, une syntaxe ou une commande déjà enseignés par son cours.
> 2. **Décision 2** : `b1-algo` = pseudo-code **uniquement** (ni Pascal, ni Python). La notation du cours (`←`, tableaux indexés à partir de `1`, `Échanger`) fait foi : c'est `pseudo-code-engine.js` et la coloration Monaco qui doivent s'adapter au cours, pas l'inverse.

---

## A.1 Réconciliation `lx-c6-e3` / `tests/exercise-solutions.test.js` / `server/content/b1-linux/pages.js`

### A.1.1 Ce que prouve l'exécution réelle de `tests/exercise-solutions.test.js`

Contrairement à l'affirmation répétée dans plusieurs rapports de `AUDIT_PLATFORM/` selon laquelle `npm test` échouerait de manière déterministe sur `lx-c6-e3` (`1 FAIL`), l'inspection directe de [tests/exercise-solutions.test.js](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js) et son exécution réelle établissent les faits suivants :

1. **Résultat réel de `node --test tests/exercise-solutions.test.js`** :
   - **9 301 tests/sous-tests exécutés, 9 301 passés (`pass 9301`), 0 échoué (`fail 0`), 0 `skipped` déclaré**.
   - Décomposition arithmétique vérifiée sur le catalogue actif (`1 268` exercices sur `69` cours) :
     - **5** tests de premier niveau (`tests/exercise-solutions.test.js:279, 283, 314, 357, 376`),
     - **1 232** exercices exécutés (`1 268` total − `36` PowerShell ignorés silencieusement), générant :
       - **6 833** sous-tests dans `corrigés : chaque solution passe ses propres tests` (`tests` + `examples`),
       - **1 232** sous-tests dans `corrigés : le code de départ échoue au moins un test`,
       - **1 231** sous-tests dans `corrigés : le code de départ se termine normalement` (`py-c6-e1` explicitement exclu ligne `379`).
     - Somme exacte : `5 + 6 833 + 1 232 + 1 231 = 9 301` (`0` échec).
2. **Skips silencieux réels (36 exercices PowerShell, et non 72 avec `{ skip }`)** :
   - Dans [tests/exercise-solutions.test.js:67-80](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js#L67-L80), `toolFor(language)` gère `python`, `shell`, `c`, `cpp`, `php`, `javascript`, `java`, `csharp`, `sql`, `algo`, `analyse` et retourne `null` pour **`powershell`** (aucun `pwsh` n'est recherché).
   - Dans les trois boucles de test ([tests/exercise-solutions.test.js:320, 359, 382](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js#L320-L382)), l'instruction `if (!toolFor(exercise.language)) continue;` **ignore silencieusement sans `t.skip()`** les **36 exercices PowerShell** (`rd_winserver` : 18 exos, 89 tests + 18 exemples ; `admin-vm` : 18 exos, 66 tests + 18 exemples).
   - Les `18` exercices `rd_java`, les `18` exercices `csharp`, les `54` exercices `sql`, les `30` exercices `algo` et les `848` exercices `analyse` sont bel et bien couverts dans `toolFor()` (`tests/exercise-solutions.test.js:74-78`).
3. **Vérification directe de `b1-linux` (`lx-c1-e1` à `lx-c6-e3`)** :
   - L'exécution directe sous `/bin/bash` des **18 exercices** de [server/exercises/b1-linux.js](file:///home/rd/Desktop/proba/server/exercises/b1-linux.js) passe **90 vérifications sur 90 (`0` échec)**, y compris **`lx-c6-e3`**.
   - À [server/exercises/b1-linux.js:702](file:///home/rd/Desktop/proba/server/exercises/b1-linux.js#L702), on ne trouve **aucune** ligne `bit_x_others="${droits:8:1}"`, mais la fin de la solution de **`lx-c4-e2`** (`chmod` symbolique) :
     ```bash
     # server/exercises/b1-linux.js:702-705 (exercice lx-c4-e2)
     resultat=""
     for ((k=0; k<9; k++)); do resultat="$resultat${tableau[$k]}"; done
     echo "$resultat"
     done
     ```
   - L'exercice **`lx-c6-e3`** ([server/exercises/b1-linux.js:1088-1150](file:///home/rd/Desktop/proba/server/exercises/b1-linux.js#L1088-L1150)) s'intitule **`Rapport de parc`** (inventaire de parc automobile `TOYOTA HYBRIDE`, `MB DIESEL`, `BMW ESSENCE`, `KIA ESSENCE` : comptage par moteur, budget total, prix maximal). Il **ne contient aucune variable `droits`**, aucun test `"OUI"`/`"NON"`, et ne teste pas les permissions Unix. *(Le vrai défaut de `lx-c6-e3` est pédagogique — thème hors-sujet automobile, coquille starter `# À complémenter` ligne `1104`, et `takeaway` décrivant `IFS=";"` ligne `1149` — comme correctement relevé dans `courses/b1-linux/EXERCISES_AUDIT.md:29,57-60`, jamais un échec `npm test`.)*

### A.1.2 Le vrai bogue d'indice Bash dans `server/content/b1-linux/pages.js:711-774`

Le vrai défaut d'indiçage `${droits:8:1}` existe exclusivement dans le **Projet intégrateur — « gestion du parc système »** de la page d'exercices du cours ([server/content/b1-linux/pages.js:710-778](file:///home/rd/Desktop/proba/server/content/b1-linux/pages.js#L710-L778)), et **non** dans `server/exercises/b1-linux.js`.

Preuves textuelles exactes dans [server/content/b1-linux/pages.js](file:///home/rd/Desktop/proba/server/content/b1-linux/pages.js) :
- **Ligne 714** (spécification du format — **9 caractères**, sans le caractère de type initial `-`/`d` !) :
  > `format <code>type nom droits</code> — type vaut <code>fichier</code> ou <code>repertoire</code>, droits sont neuf caractères type <code>rwxr-x---</code>.`
- **Ligne 723** (consigne — confusion 1-based vs 0-based) :
  > `<li><strong>Détecter</strong> le risque : le caractère 8 (autres, écriture) vaut w.</li>`
- **Lignes 757-768** (solution de référence du projet — contradiction interne entre les boucles 0-based `0 3 6` et l'indice `8` !) :
  ```bash
  for debut in 0 3 6; do
    v=0
    [ "${droits:$debut:1}" = "r" ] && v=$((v + 4))
    [ "${droits:$((debut + 1)):1}" = "w" ] && v=$((v + 2))
    [ "${droits:$((debut + 2)):1}" = "x" ] && v=$((v + 1))
    octal="$octal$v"
  done
  echo "$nom : $type $octal"
  if [ "${droits:8:1}" = "w" ]; then
    a_risque=$((a_risque + 1))
    echo "  a risque : ecriture possible pour les autres"
  fi
  ```

**Table exacte des indices Bash 0-based sur la chaîne `droits` de 9 caractères (`rwxr-x---`)** :

| Rang humain (1-based) | Indice Bash (0-based) | Classe | Bit de permission | Exemple `rwxr-x---` | Commentaire |
|---:|---:|---|---|---|---|
| 1 | `0` | Propriétaire (`u`) | `r` (lecture) | `r` | `debut=0` |
| 2 | `1` | Propriétaire (`u`) | `w` (écriture) | `w` | `debut+1` |
| 3 | `2` | Propriétaire (`u`) | `x` (exécution) | `x` | `debut+2` |
| 4 | `3` | Groupe (`g`) | `r` (lecture) | `r` | `debut=3` |
| 5 | `4` | Groupe (`g`) | `w` (écriture) | `-` | `debut+1` |
| 6 | `5` | Groupe (`g`) | `x` (exécution) | `x` | `debut+2` |
| 7 | `6` | Autres (`o`) | `r` (lecture) | `-` | `debut=6` |
| **8** | **`7`** | **Autres (`o`)** | **`w` (écriture)** | **`-` (ou `w`)** | **Bon indice : `${droits:7:1}`** |
| 9 | `8` | Autres (`o`) | `x` (exécution) | `-` (ou `x`) | Lu à tort par `pages.js:765` (`${droits:8:1}`) |
| *(hors-borne)* | `9` | *(aucun)* | *(chaîne vide `""`)* | `""` | **Faux correctif propagé par l'audit (`${droits:9:1}`)** |

**Conclusion rectificative** :
- `pages.js:765` teste `${droits:8:1}` (le **9e** caractère, bit `x` des autres) au lieu de **`${droits:7:1}`** (le **8e** caractère, bit `w` des autres), car l'auteur a reporté en indice Bash 0-based le rang humain 1-based « caractère 8 » de la ligne `723`.
- L'assertion de `TEST_EXECUTION_REPORT.md:49-54` et `PEDAGOGICAL_REDESIGN.md:16` supposant une chaîne de 10 caractères (`-rwxr-xr-x`) et prescrivant `${droits:9:1}` (ou le maintien de `${droits:8:1}` pour `w`) est **doublement fausse** : sur la chaîne de **9 caractères** définie ligne `714`, `${droits:9:1}` est **hors-borne (toujours vide)** et garder `${droits:8:1}` laisse le bogue intact !
- **Correction exacte pour Phase 2** : dans `server/content/b1-linux/pages.js:765`, remplacer `${droits:8:1}` par **`${droits:7:1}`** (et préciser ligne `723` : « le 8e caractère, indice 7 en Bash »). Ne pas toucher `lx-c6-e3` au titre de ce bogue.

### A.1.3 Inventaire exhaustif des fichiers de `AUDIT_PLATFORM/` ayant propagé l'erreur

| Fichier dans `AUDIT_PLATFORM/` | Ligne(s) exacte(s) | Allégation erronée propagée | Rectification |
|---|---:|---|---|
| [quality_assurance/TEST_EXECUTION_REPORT.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/quality_assurance/TEST_EXECUTION_REPORT.md) | `20, 35-55, 91` | Invente `1 FAIL` sur `tests/exercise-solutions.test.js:97`, un faux titre *Audit de permissions d'un exécutable* pour `lx-c6-e3`, une fausse ligne `bit_x_others="${droits:8:1}"` à `b1-linux.js:702`, une chaîne de 10 car. `-rwxr-xr-x` et le faux correctif `${droits:9:1}`. | `tests/exercise-solutions.test.js` passe **9 301/9 301 (`0 FAIL`)**. L'erreur est dans `pages.js:765` (`${droits:7:1}` sur 9 car.). |
| [quality_assurance/REPRODUCIBILITY.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/quality_assurance/REPRODUCIBILITY.md) | `22-24` | Affirme que `node --test tests/exercise-solutions.test.js` reproduit un échec `OUI` vs `NON` sur `lx-c6-e3`. | Faux : la commande renvoie `pass 9301, fail 0`. |
| [evaluation/CORRECTION_LOGIC.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evaluation/CORRECTION_LOGIC.md) | `74-75, 106, 108` | Reprend le faux échec `npm test` sur `lx-c6-e3` (`b1-linux.js:665-715`, `:702`) et `${droits:9:1}` sous `QA-001` et `EVAL-008`. | Retirer `lx-c6-e3` de `QA-001` et de la liste `EXO-007`/`EVAL-008`. |
| [audit_gaps/MISSING_TESTS.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/audit_gaps/MISSING_TESTS.md) | `17` | Mentionne `shell (/bin/bash : 108 exercices — révélant l'échec de lx-c6-e3 QA-001)`. | Faux : `0` échec sur les 108 exercices `shell`. |
| [00_EXECUTIVE_SUMMARY.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/00_EXECUTIVE_SUMMARY.md) | `52, 75` | Écrit `b1-linux enseigne et teste ${droits:8:1} au lieu de ${droits:9:1} (faisant échouer lx-c6-e3 dans npm test)` (L52) et `correction de lx-c6-e3` (L75). | Corriger en : `pages.js:765` teste `${droits:8:1}` au lieu de `${droits:7:1}` (sur 9 car.) ; `lx-c6-e3` passe dans `npm test`. |
| [pedagogy/GLOBAL_PEDAGOGICAL_AUDIT.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/pedagogy/GLOBAL_PEDAGOGICAL_AUDIT.md) | `40` | Cite `pages.js:714,723,765 & lx-c6-e3 : erreur d'indice Bash ${droits:8:1} au lieu de ${droits:7:1} (w) ou ${droits:9:1} (x)`. | Supprimer `& lx-c6-e3` et `ou ${droits:9:1} (x)` ; seul `${droits:7:1}` dans `pages.js:765` est réel. |
| [recommendations/PEDAGOGICAL_REDESIGN.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/recommendations/PEDAGOGICAL_REDESIGN.md) | `16` | Cite `b1-linux.js:702 (lx-c6-e3)` et prescrit à tort de garder `${droits:8:1}` pour `w` et `${droits:9:1}` pour `x` (modèle 10 car.). | Prescrire **`${droits:7:1}`** dans `pages.js:765` (modèle 9 car.) ; retirer `b1-linux.js:702`. |
| [recommendations/PRIORITIZED_REMEDIATION_ROADMAP.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/recommendations/PRIORITIZED_REMEDIATION_ROADMAP.md) | `15, 51` | Cite `lx-c6-e3 (QA-001)` (L15) et `server/exercises/b1-linux.js:702` + `npm test passe à 100 % (0 FAIL)` (L51). | Remplacer par la vraie régression `QA-001` (revue examen `/exam/review`) et `pages.js:765` sous `PED-004`. |
| [04_FINDINGS_MATRIX.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/04_FINDINGS_MATRIX.md) | `170` (`EXO-007`) | Inclut `lx-c6-e3` dans la liste des contradictions énoncé ↔ tests cachés confirmées. | Retirer `lx-c6-e3` de la liste de preuves de `EXO-007` (les 14 autres exercices cités restent valides). |
| [verification/VALIDATOR_FINDINGS.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/verification/VALIDATOR_FINDINGS.md), [verification/VERIFIED_FINDINGS.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/verification/VERIFIED_FINDINGS.md), [verification/EVIDENCE_LEDGER.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/verification/EVIDENCE_LEDGER.md) | `585, 970` / `42` / `138` | Reprennent `lx-c6-e3` dans la liste de preuves de `EXO-007`. | Retirer `lx-c6-e3` de `EXO-007` (sans annuler `EXO-007` qui repose sur 14+ autres cas réels). |

---

## A.2 Alignement des IDs QA (`QA-001`, `QA-004..011`) et Dérives d'IDs sur `04_FINDINGS_MATRIX.md`

L'inspection directe des trois rapports du dossier `AUDIT_PLATFORM/quality_assurance/` (`TEST_EXECUTION_REPORT.md`, `FUNCTIONAL_ISSUES.md`, `REPRODUCIBILITY.md`), ainsi que des sections P0 de `recommendations/PRIORITIZED_REMEDIATION_ROADMAP.md`, révèle une **rupture grave de référentiel** : le rédacteur de ces rapports a réutilisé les identifiants canoniques de `04_FINDINGS_MATRIX.md` (`QA-001`, `QA-004..011`, `SEC-001`, `ARCH-002`, `ARCH-003`) pour y placer **d'autres constats, dont plusieurs sont factuellement faux ou obsolètes dans le dépôt actuel**.

### A.2.1 Vérification factuelle directe sur le dépôt actuel des allégations QA/Roadmap

| Allégation dans `quality_assurance/*.md` & `ROADMAP` | Vérification directe sur `/home/rd/Desktop/proba/` | Verdict factuel |
|---|---|---|
| **« 12 fichiers de tests (`tests/*.test.js`), 603 assertions »** (`TEST_EXECUTION_REPORT.md:4,11,15-26`) | `ls tests/*.test.js` dénombre **174 fichiers `.test.js`**. Sur les 12 fichiers cités en L15–26, **9 n'existent même pas** (`ai-chat.test.js`, `auth.test.js`, `code-help.test.js`, `execute.test.js`, `impeccable-ui.test.js`, `local-runner.test.js`, `no-emoji.test.js`, `preparation.test.js`, `qcm-protection.test.js`) ; seuls 3 existent (`access-control.test.js`, `exercise-solutions.test.js`, `exercises.test.js`). | **FAUX (inventé)** |
| **« `SEC-001` : Contournement `%20` sur `Cyber securite B2` car `checkProtectedContent` est appelé avant `decodeURIComponent` »** (`FUNCTIONAL_ISSUES.md:11-16`, `REPRODUCIBILITY.md:27-38`, `ROADMAP:13,49`) | La fonction `checkProtectedContent` **n'existe pas** dans `server/middleware/access-control.js` (qui exporte `isProtected`, `getCourseFromUrl`, `canAccessCourse`). De plus : `server.js:168` exécute `decodeURIComponent(rawUrl)` **avant** `isProtected(urlPath)` (`server.js:270`) ; `access-control.js:28-48` (`normalizeUrlPath`) et `middleware.js:162-192` (`decodePathnameSafely`) décodent eux-mêmes `%20` avant toute vérification. Test exécuté : `isProtected('/Cyber%20securite%20B2/chapitres/chapitre2.html') === true`. | **FAUX (déjà corrigé dans le dépôt)** |
| **« `ARCH-003` : `middleware.js:231` oublie `b3: 3` dans `const rank = { b1: 1, b2: 2, both: 3 }`, bloquant 100 % des B3 »** (`FUNCTIONAL_ISSUES.md:18-22`, `REPRODUCIBILITY.md:40-47`, `ROADMAP:13,49`) | `middleware.js:154` contient explicitement **`const LEVEL_RANK = { b1: 1, b2: 2, b3: 3 };`** (généré depuis `server/courses.js`), et `canAccessPath` (`middleware.js:235-244`) compare `LEVEL_RANK[userLevel] >= LEVEL_RANK[courseLevel]`. La ligne `231` est un commentaire JSDoc (`/**`). | **FAUX (déjà corrigé dans le dépôt)** |
| **« `ARCH-002` / `QA-007` : 35 cours sur 71 (12 B2 + 23 B3) et `assets/js/` absents de `scripts/build.js` et de `dist/` »** (`TEST_EXECUTION_REPORT.md:81-83`, `FUNCTIONAL_ISSUES.md:24-29`, `REPRODUCIBILITY.md:49-63`, `ROADMAP:14,50`) | `scripts/build.js:22` écrit **`const COURSE_DIRS = require('../server/courses').COURSE_DIRS;`** (**71/71 cours**, dont les 23 `b3-*`, `Cyber securite B2` et `epreuves`). `scripts/build.js:28` écrit **`const ROOT_DIRS = ['assets'];`** et copie récursivement tout `assets/` (y compris `assets/js/`). Vérifié sur disque : `dist/assets/js`, `dist/b3-algo` et `dist/Cyber securite B2` **existent tous**. | **FAUX (déjà corrigé dans le dépôt)** |
| **« `QA-008` : `scripts/generate-code-labs.js:244` affiche `All 34 course code labs are in sync` en dur »** (`TEST_EXECUTION_REPORT.md:27`, `FUNCTIONAL_ISSUES.md:61`) | `scripts/generate-code-labs.js:347` affiche dynamiquement ``console.log(`[ok] ateliers à jour (${total} exercices, ${processedCourses} cours)`);``. La chaîne `"All 34 course code labs are in sync"` n'existe pas dans le fichier (ligne `244` = fonction `ensureAtelierLink`). | **FAUX (inventé)** |
| **« `QA-005` : 72 exercices (`rd_java`, `rd_winserver`, `admin-vm`, `csharp`) ignorés via `{ skip: 'toolchain unavailable' }` »** (`TEST_EXECUTION_REPORT.md:61-68`) | `tests/exercise-solutions.test.js:67-80` prend en charge `java` (`rd_java`, L74) et `csharp` (`csharp`, L75) ; seuls les **36 exercices `powershell`** (`rd_winserver` + `admin-vm`) sont ignorés, et **silencieusement par `continue`** (`L320, 359, 382`) sans aucun `{ skip }` ! | **INEXACT (36 PowerShell par `continue`, pas 72 avec `{ skip }`)** |
| **« `REPRODUCIBILITY.md:111` : `const { getAllExercises } = require("./server/exercises")` »** | `server/exercises/index.js` n'exporte **pas** `getAllExercises` (ses 5 exports réels sont `getExercise`, `listExercises`, `toClient`, `buildTakeaway`, `validateCatalogue`). La commande de reproduction lève `TypeError: getAllExercises is not a function`. | **FAUX (script de repro cassé)** |
| **« `QA-011` : `epreuves` présent ligne 48 de `scripts/build.js` »** (`FUNCTIONAL_ISSUES.md:64`) | `'epreuves'` n'est pas ligne `48` de `scripts/build.js` (ligne `48` = ligne vide après `isAllowedPdf`) : il est importé via `require('../server/courses').COURSE_DIRS` à `scripts/build.js:22` (défini à `server/courses.js:69`). La note de `AGENTS.md` disant qu'`epreuves/` est absent de `COURSE_DIRS` est bien obsolète (`SRC-036`), mais la ligne citée dans `build.js` est fausse. | **LIGNE FAUSSE** (`build.js:22`, pas `:48`) |

### A.2.2 Table complète d'alignement des IDs (`04_FINDINGS_MATRIX.md` vs `quality_assurance/*.md`)

| ID Canonique | Constat **VRAI et CANONIQUE** dans `04_FINDINGS_MATRIX.md` (fait foi) | Constat **ERRONÉ / DÉCALÉ** dans `quality_assurance/*.md` (et `ROADMAP`) | Alignement exact sur la matrice |
|---|---|---|---|
| **`QA-001`** | **Régression QCM examen `data-secure="1"` (32 cours / 33 pages)** : `/api/qcm/submit` renvoie `explanation: null`, `cours.js` n'appelle jamais `/exam/review/:sessionId` ni `/session/:sessionId`, session en RAM JS (`04_FINDINGS_MATRIX.md:134`). | Faux échec `npm test` sur `lx-c6-e3` (`${droits:8:1}` vs `${droits:9:1}`) (`TEST_EXECUTION_REPORT.md:33-55,91`, `REPRODUCIBILITY.md:19-25`, `ROADMAP:15,51`). | **Constat QA réfuté** (`lx-c6-e3` passe). Conserver **exclusivement** le constat canonique `04_FINDINGS_MATRIX.md:134` *(reclassé `ÉLEVÉE` en Addendum B)*. |
| **`QA-004`** | **Absence de tests E2E réels** (PostgreSQL, Piston/Oanor, OpenRouter, FedaPay, `preparation-web`) et `smoke-code-lab.js` omettant `b1-vb-excel`, mockant `window.fetch` et sautant l'exécution `analyse`/`sql` (`04_FINDINGS_MATRIX.md:135`). | Absence de test anti-validation à vide des starters (`15` starters) et non-blocage `stdin` (`TEST_EXECUTION_REPORT.md:70-72,92`). | Le constat QA est un sous-aspect couvert par `EXO-006` et partiellement faux (`exercise-solutions.test.js:357-374` **possède déjà** un test *« le code de départ échoue au moins un test »*). Conserver `QA-004` canonique. |
| **`QA-005`** | **Condition de course dans `npm test`** : `catalogue-build-integrity.test.js` lance `scripts/build.js` (`fs.rmSync(DIST)`) en parallèle de `katex-integrity.test.js` et `ui-a11y-offline.test.js` qui lisent `dist/` (`04_FINDINGS_MATRIX.md:136`). | 72 exercices (`rd_java`, `rd_winserver`, `admin-vm`, `csharp`) ignorés via `{ skip }` (`TEST_EXECUTION_REPORT.md:61-68,93`). | Décalage d'ID : le skip silencieux de `exercise-solutions.test.js` (en réalité **36 PowerShell** par `continue`) est **`QA-006`** dans la matrice ! Conserver `QA-005` canonique. |
| **`QA-006`** | **Skips silencieux dans la suite de tests** : **36** exercices PowerShell ignorés par `continue` sans `t.skip()` dans `tests/exercise-solutions.test.js:67-80,320,359,382` + 7 sous-skips masqués dans `integrite-cas-lot1.test.js:75-79` (`04_FINDINGS_MATRIX.md:137`). | Absence de vérification CSS/JS/exemples dans le fichier inexistant `impeccable-ui.test.js` (`TEST_EXECUTION_REPORT.md:74-79,94`). | Fichier de test cité inexistant (`tests/impeccable-ui.test.js` absent) ; les bogues visés sont `PED-019`, `PED-021`, `PED-004`. Conserver `QA-006` canonique. |
| **`QA-007`** | **`server.js` renvoie 404 sur toute URL de cours sans slash final** (`/b1-python`, `/Cyber%20securite%20B2`) car `isRootPathAllowed()` s'exécute avant `stat.isDirectory()`, et `/_auth/activate.html` renvoie 404 en mode Node (`04_FINDINGS_MATRIX.md:138`). | Absence de test de parité `courses.js` vs `build.js` causant l'omission de 35 cours dans `dist/` (`TEST_EXECUTION_REPORT.md:81-83,95`). | **Faux** (`build.js:22` importe directement `server/courses.js`, 71/71 cours). Conserver `QA-007` canonique. |
| **`QA-008`** | **`server/services/execution/index.js:31`** teste `process.env.PISTON_URL !== undefined` au lieu de `piston.isConfigured()` (cassant le fallback Oanor si `PISTON_URL=""`), et `server/app.js:7` appelle `dotenv.config()` à l'import (`04_FINDINGS_MATRIX.md:139`). | Prétendu message codé en dur `"All 34 course code labs are in sync"` dans `generate-code-labs.js:244` (`FUNCTIONAL_ISSUES.md:61`). | **Faux** (`generate-code-labs.js:347` affiche un compteur dynamique). Conserver `QA-008` canonique. |
| **`QA-009`** | **Dette structurelle de `tests/`** : `accounts.test.js` réimplémente `verifyWebhookSignature` et fige 24 cours, `php-linux-lot2.test.js` dépend de `../corrections/`, 110 fichiers de lots historiques, `ui-a11y-offline.test.js` omet 21 pages legacy dans `dist/` (`04_FINDINGS_MATRIX.md:140`). | `smoke-code-lab.js` partiel ne testant pas `Cyber securite B2` ni `atelier.html` (`FUNCTIONAL_ISSUES.md:62`). | Décalage d'ID : les lacunes de `smoke-code-lab.js` relèvent de **`QA-004`**. Conserver `QA-009` canonique. |
| **`QA-010`** | **`db.isConfigured` inexistant** dans `server/routes/ai-chat.js:135,152`, perte du prompt système de `preparation-web/assets/js/app.js:1271-1282` (filtré par `ai-chat.js:213`), et compteur `23 B1` obsolète dans `rd-ai-chat.js:248` (`04_FINDINGS_MATRIX.md:141`). | Fuite HTTP de fichiers bruts/archives `.pdf`/`.pptx`/`.docx`/`.py` dans les dossiers B2 (`FUNCTIONAL_ISSUES.md:63`). | Doublon hors-ID de **`SEC-004`** et **`SRC-023`**. Conserver `QA-010` canonique. |
| **`QA-011`** | **22 pages HTML legacy copiées dans `dist/`** utilisent FontAwesome (`fas`/`fab`/`far`/`fa-*`) sans feuille CSS chargée et bloquées par la CSP (`04_FINDINGS_MATRIX.md:142`). | Discordance `AGENTS.md` vs `scripts/build.js:48` sur `epreuves/` (`FUNCTIONAL_ISSUES.md:64`). | Doublon hors-ID de **`SRC-036`** (avec n° de ligne faux `:48` au lieu de `:22`). Conserver `QA-011` canonique. |
| **`SEC-001`** *(détourné)* | **Bypass de révocation/niveau/abonnement sur `/api/progress*`** (`requireUser` JWT seul) + falsification de `box`/`score`/`passed` via `/progress/sync` (`04_FINDINGS_MATRIX.md:52`). | Prétendu bypass `%20` sur `Cyber securite B2` via `checkProtectedContent` (`FUNCTIONAL_ISSUES.md:11-16`, `REPRODUCIBILITY.md:27-38`, `ROADMAP:13,49`). | **Allégation QA fausse** (`isProtected` décode `%20` et retourne `true`). Conserver `SEC-001` canonique. |
| **`ARCH-002`** *(détourné)* | **Dérive contrôle d'accès/routage** entre `server.js`, `middleware.js` et `public/js/auth-check.js` (`%20`, `/epreuves/`, `preparation-web`, `queryString`) (`04_FINDINGS_MATRIX.md:45`). | Prétendue absence de 35 cours + `assets/js/` dans `scripts/build.js` et `dist/` (`FUNCTIONAL_ISSUES.md:24-29`, `REPRODUCIBILITY.md:49-63`, `ROADMAP:14,50`). | **Allégation QA fausse** (`build.js` copie 71/71 cours et `assets/`). Conserver `ARCH-002` canonique. |
| **`ARCH-003`** *(détourné)* | **Rupture de la chaîne de progression** (`rd-progress` vs `rd:progress:v1`, `document` vs `window`, `code-lab.js` muet sur `rd:exercise-attempt`, `delight.js` inerte) (`04_FINDINGS_MATRIX.md:46`). | Prétendu oubli de `b3: 3` dans `middleware.js:231` bloquant 100 % des B3 (`FUNCTIONAL_ISSUES.md:18-22`, `REPRODUCIBILITY.md:40-47`, `ROADMAP:13,49`). | **Allégation QA fausse** (`middleware.js:154` contient `LEVEL_RANK = { b1: 1, b2: 2, b3: 3 }`). Conserver `ARCH-003` canonique. |

---

## A.3 Corrections des Incohérences Numériques et Documentaires de l'Audit

### A.3.1 Nombre de sous-agents mobilisés : `40` annoncés vs **`37`** décomptés

Le diagramme d'architecture de [01_METHODOLOGY_AND_SCOPE.md:12-38](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/01_METHODOLOGY_AND_SCOPE.md#L12-L38), l'énumération de [audit_gaps/LIMITATIONS.md:24-26](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/audit_gaps/LIMITATIONS.md#L24-L26) et les registres `verification/EXECUTOR_FINDINGS.md`, `REVIEWER_FINDINGS.md` et `VALIDATOR_FINDINGS.md` établissent un décompte exact et non ambigu de **37 sous-agents**, jamais `40` :

| Niveau hiérarchique | Détail exact des instances décomptées | Sous-total | Preuve `fichier:ligne` |
|---|---|---:|---|
| **Niveau 1 (`Executors`)** | **18** sous-agents `executor_pedagogy` (Clusters 1 à 18b) + **6** `executor_tech` (`A, D, E, F, H, I`) + **4** `executor_pedagogy` transverses (`B, C, G1, G2`) | **28** | `01_METHODOLOGY_AND_SCOPE.md:14-17`, `verification/EXECUTOR_FINDINGS.md:4,13-23`, `audit_gaps/LIMITATIONS.md:24` |
| **Niveau 2 (`Reviewers` & `Second Reviewers`)** | **3** Reviewers techniques (`T1, T2, T3`) + **2** Reviewers pédagogiques (`P1, P2`) + **2** Second Reviewers (`S1-Tech`, `S2-Pédagogie`) | **7** | `01_METHODOLOGY_AND_SCOPE.md:20-23`, `verification/REVIEWER_FINDINGS.md:4`, `audit_gaps/LIMITATIONS.md:25` |
| **Niveau 3 (`Validators`)** | **1** Validator `V1-Tech` + **1** Validator `V2-Pédagogie` | **2** | `01_METHODOLOGY_AND_SCOPE.md:28-30`, `verification/VALIDATOR_FINDINGS.md:5-6`, `audit_gaps/LIMITATIONS.md:26` |
| **TOTAL RÉEL** | **`28 + 7 + 2`** | **`37`** | *(Écart : `-3` par rapport au chiffre `40` répété en en-tête)* |

**Occurrences erronées de « 40 sous-agents » à rectifier en « 37 sous-agents »** :
1. [01_METHODOLOGY_AND_SCOPE.md:8](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/01_METHODOLOGY_AND_SCOPE.md#L8) : `(`40` Sous-Agents Mobilisés)` et ligne `10` : `**40 instances de sous-agents spécialisés**` (juste au-dessus du diagramme qui totalise `28 + 7 + 2 = 37`).
2. [00_EXECUTIVE_SUMMARY.md:15](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/00_EXECUTIVE_SUMMARY.md#L15) : `(`40` sous-agents sur 3 niveaux)`.
3. [04_FINDINGS_MATRIX.md:4](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/04_FINDINGS_MATRIX.md#L4) : `émis par les **40 sous-agents**`.
4. [README.md:30](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/README.md#L30) : `Protocole multi-agents à 3 niveaux (40 sous-agents)`.
5. [audit_gaps/LIMITATIONS.md:23](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/audit_gaps/LIMITATIONS.md#L23) : `l'audit a mobilisé **40 sous-agents réels**` (suivi lignes `24-26` de `18 + 10 = 28`, `5 + 2 = 7`, `2` = `37`).

---

### A.3.2 Réconciliation des totaux V1/V2 (`99` vs `105`, `89` vs `78`), de l'écart `UX` et du pipe `||;||`

Le recomptage programmatique direct des tables complètes de [04_FINDINGS_MATRIX.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/04_FINDINGS_MATRIX.md) et [verification/VALIDATOR_FINDINGS.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/verification/VALIDATOR_FINDINGS.md) résout toutes les discordances internes :

1. **Validator V1-Tech : `99` IDs canoniques réels (et non `105`) + rectification `UX` (`11 ÉLEV / 7 MOY`)** :
   - `VALIDATOR_FINDINGS.md` annonce `105 IDs canoniques` aux lignes `18`, `41` et `475`, alors que la ligne `5`, la ligne `11` et la ligne de total `486` indiquent **`99` IDs uniques** (les 6 numéros manquants — `UX-014`, `QA-002`, `QA-003` et 3 créneaux `EVAL` fusionnés — correspondent aux 6 fusions inter-pôles listées ligne `488`).
   - Le recomptage ligne par ligne de la Table 2 de V1 (`VALIDATOR_FINDINGS.md:43-146`) donne exactement **99 lignes** :
     - **`17 CRITIQUE` / `44 ÉLEVÉE` / `34 MOYENNE` / `4 FAIBLE`**.
   - **Écart sur le domaine `UX` (`22` lignes `UX-001..013, UX-015..023`)** :
     - `VALIDATOR_FINDINGS.md:484` indique `4 CRIT / 10 ÉLEV / 8 MOY` (ce qui fausse sa ligne de total L486 en `17 CRIT / 43 ÉLEV / 35 MOY / 4 FAIB`).
     - Le recomptage réel des 22 lignes `UX-*` (identiques dans `VALIDATOR_FINDINGS.md:116-137` et `04_FINDINGS_MATRIX.md:112-133`) prouve que **`04_FINDINGS_MATRIX.md:30` a raison** : **`4 CRIT` (`UX-002, 004, 005, 010`) / `11 ÉLEV` (`UX-001, 003, 006, 007, 009, 011, 012, 015, 016, 017, 020`) / `7 MOY` (`UX-008, 013, 018, 019, 021, 022, 023`) / `0 FAIB`**.
2. **Validator V2-Pédagogie : `89` IDs canoniques réels (et non `78`)** :
   - `VALIDATOR_FINDINGS.md` annonce `78 IDs canoniques` aux lignes `6`, `509`, `547`, `1061`, `1075`, `1083` et `1085`.
   - Or, le recomptage direct de sa propre Table 2.1 (`VALIDATOR_FINDINGS.md:556-655`, `98` constats bruts) et de `04_FINDINGS_MATRIX.md:143-231` donne exactement **`89` IDs canoniques uniques** :
     - `PED` : **25** (`PED-001..025`),
     - `EXO` : **18** (`EXO-001..018`),
     - `LANG` : **8** (`LANG-001..008`),
     - `SRC` : **38** (`SRC-001..038`).
     - Somme exacte : **`25 + 18 + 8 + 38 = 89`**, d'où `99 (V1) + 89 (V2) = 188` IDs canoniques uniques.
   - **Origine exacte de l'erreur `78`** : dans le Tableau 5.1 B ([VALIDATOR_FINDINGS.md:1082](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/verification/VALIDATOR_FINDINGS.md#L1082)), la ligne `SRC` a été inscrite avec un total erroné de **`27`** (alors que ses propres colonnes de gravité à la même ligne additionnent `15 + 16 + 0 + 5 = 36`, et que la Table 2.1 contient bien **38** IDs distincts `SRC-001..038`, car `36` issus de `G1/G2` hors `SRC-E20`/`SRC-E56` + `2` issus de `Reviewer P1` `SRC-037`/`SRC-038` = **`38`**, répartis en `16 CRIT / 17 ÉLEV / 0 MOY / 5 FAIB`). Ce sous-comptage de `-11` sur `SRC` a produit `89 - 11 = 78` (et abaissé les gravités V2 de `34/38/7/10` à `33/30/7/8`).
3. **Casse syntaxique Markdown de la ligne `EXO-006` (`||;||`) dans `04_FINDINGS_MATRIX.md:169`** :
   - À [04_FINDINGS_MATRIX.md:169](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/04_FINDINGS_MATRIX.md#L169), le littéral `` `||;||` `` contient **4 caractères pipe (`|`) non échappés**, portant la ligne à **11 colonnes brutes** au lieu de **7** (les 187 autres lignes en ont exactement `7`). Cela brise le rendu et le découpage en colonnes dans certains parseurs Markdown/scripts naïfs ; il doit être échappé en `` `\|\|;\|\|` `` (ou `&#124;&#124;;&#124;&#124;`) lors de la mise à jour de `04_FINDINGS_MATRIX.md`.

---

### A.3.3 En-tête de la feuille de route : `50 / 73 / 42 / 14` (somme `179`) vs totaux réels avant reclassement

À [recommendations/PRIORITIZED_REMEDIATION_ROADMAP.md:4](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/recommendations/PRIORITIZED_REMEDIATION_ROADMAP.md#L4), l'en-tête annonce :
> `Ordonnancer la résolution des 188 constats canoniques (50 CRITIQUE, 73 ÉLEVÉE, 42 MOYENNE, 14 FAIBLE confirmés/partiels, hors constats réfutés)`

Ce quadruplet est **arithmétiquement incohérent** (`50 + 73 + 42 + 14 = 179`, qui n'est égal ni à `188` ni à `184`). Son origine exacte est la somme des deux tableaux bogués de `VALIDATOR_FINDINGS.md` :

| Source | `CRITIQUE` | `ÉLEVÉE` | `MOYENNE` | `FAIBLE` | Somme | Statut |
|---|---:|---:|---:|---:|---:|---|
| V1 Tableau 5.1 bogué (`VALIDATOR_FINDINGS.md:486`, UX `10/8`) | 17 | 43 | 35 | 4 | 99 | Err. `-1 ÉLEV / +1 MOY` |
| V2 Tableau 5.1 B bogué (`VALIDATOR_FINDINGS.md:1083`, SRC `27`) | 33 | 30 | 7 | 8 *(ou 10 en 5.1 A)* | 78 | Err. `-11` sur `SRC` |
| **Addition boguée reprise par `ROADMAP:4`** | **50** | **73** | **42** | **14** *(4+10)* | **179** | **FAUX** (`≠ 188` et `≠ 184`) |
| **Vrai total brut `04_FINDINGS_MATRIX.md:36` (188 IDs)** | **51** | **82** | **41** | **14** *(incl. 2 réfutés)* | **188** | **EXACT (avant reclassement)** |
| **Vrai total confirmés/partiels `VERIFIED_FINDINGS.md` (184 IDs)** | **50** *(hors `SRC-008` NV)* | **81** *(hors `SRC-030` NV)* | **41** | **12** *(hors `PED-024/025`)* | **184** | **EXACT (avant reclassement)** |

*(Pour les nouveaux totaux définitifs **après** retrait des 6 hors-constats et reclassement des gravités, voir l'Addendum B : **28 `CRITIQUE` / 94 `ÉLEVÉE` / 46 `MOYENNE` [dont 2 `NON VÉRIFIABLE`] / 12 `FAIBLE`** = **180 constats actifs**, + **2 `CONTESTÉ [Réfuté]`** + **6 `HORS CONSTAT [Retiré]`** = **188 IDs historiques tracés**.)*

---

### A.3.4 Captures d'écran citées mais absentes de `AUDIT_PLATFORM/evidence/captures/`

L'inventaire disque de `/home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/` révèle **13 fichiers PNG réels**, mais les rapports de `AUDIT_PLATFORM/` citent **13 noms de fichiers fictifs (`01_...` à `13_...`)** qui n'existent pas sur disque (**30 liens cassés** dans 5 rapports, dont 1 avec extension `.html` erronée !).

#### 1. Les 13 références fictives citées dans `AUDIT_PLATFORM/` (toutes inexistantes sur disque)

| Nom fictif cité (`evidence/captures/...`) | Existe ? | Nb réf. | Occurrences exactes (`fichier:ligne`) |
|---|:---:|---:|---|
| `01_home_desktop.png` | Non | 3 | `quality_assurance/REPRODUCIBILITY.md:134`, `ux_ui/GLOBAL_UX_AUDIT.md:59,72` |
| `02_home_mobile.png` | Non | 2 | `quality_assurance/REPRODUCIBILITY.md:135`, `ux_ui/RESPONSIVENESS_AND_ACCESSIBILITY.md:11` |
| `03_cyber_securite_b2_index_broken_css.png` | Non | 4 | `00_EXECUTIVE_SUMMARY.md:56`, `quality_assurance/REPRODUCIBILITY.md:136`, `ux_ui/GLOBAL_UX_AUDIT.md:42,67` |
| `04_b1_python_ch1_lab.png` | Non | 3 | `quality_assurance/REPRODUCIBILITY.md:137`, `ux_ui/EXERCISE_EXPERIENCE.md:4,47` |
| `05_b1_droit_ch1_analyse_monaco.png` | Non | 4 | `quality_assurance/REPRODUCIBILITY.md:138`, `ux_ui/EXERCISE_EXPERIENCE.md:4,12,55` |
| `06_b1_algo_ch1_pseudocode_lab.png` | Non | 1 | `quality_assurance/REPRODUCIBILITY.md:139` |
| `07_b1_sql_simulator.png` | Non | 2 | `quality_assurance/REPRODUCIBILITY.md:140`, `ux_ui/EXERCISE_EXPERIENCE.md:4` |
| `08_preparation_web_gate.png` | Non | 1 | `quality_assurance/REPRODUCIBILITY.md:141` |
| `09_epreuves_exam_simulator.png` | Non | 2 | `quality_assurance/REPRODUCIBILITY.md:142`, `ux_ui/EXERCISE_EXPERIENCE.md:4` |
| `10_activate_page.png` | Non | 1 | `quality_assurance/REPRODUCIBILITY.md:143` |
| `11_admin_login.png` | Non | 1 | `quality_assurance/REPRODUCIBILITY.md:144` |
| `12_b3_cryptographie_ch1.html` *(lien cassé `.html` pour label `.png` !)* | Non | 1 | `quality_assurance/REPRODUCIBILITY.md:145` |
| `13_mobile_chapter_responsive.png` | Non | 5 | `quality_assurance/REPRODUCIBILITY.md:146`, `ux_ui/RESPONSIVENESS_AND_ACCESSIBILITY.md:11,17,57,58` |
| **TOTAL RÉFÉRENCES FICTIVES** | **0 / 13** | **30** | **5 rapports impactés** |

#### 2. Les 13 fichiers PNG réellement présents dans `AUDIT_PLATFORM/evidence/captures/`

| # | Fichier réel sur disque (`evidence/captures/`) | Taille | Cité avec chemin `evidence/captures/` ? | Cité par nom nu ? | Correspondance réelle |
|---:|---|---:|---|---|---|
| 1 | `b1_python_mobile_dark.png` | 62 915 o | **Oui** (`verification/VALIDATOR_FINDINGS.md:359`) | Oui (`L359`) | Preuve `UX-002` (contraste mode sombre B1 Python) |
| 2 | `b1_droit_analyse_desktop.png` | 87 074 o | Non | **Oui** (`VALIDATOR_FINDINGS.md:367`) | Preuve `UX-004` (`.sr-only` visible en mode `analyse`) |
| 3 | `b1_droit_analyse_mobile.png` | 48 775 o | Non | **Oui** (`VALIDATOR_FINDINGS.md:367`) | Preuve `UX-004` mobile |
| 4 | `prep_web_desktop.png` | 218 241 o | Non | **Oui** (`VALIDATOR_FINDINGS.md:375`) | Preuve `UX-005` (`preparation-web` desktop) |
| 5 | `prep_web_mobile.png` | 227 967 o | Non | **Oui** (`VALIDATOR_FINDINGS.md:375`) | Preuve `UX-005` (`preparation-web` mobile) |
| 6 | `b1_linux_desktop.png` | 113 929 o | Non | **Jamais cité** | Capture réelle jamais référencée dans les 481 `.md` |
| 7 | `b1_linux_mobile.png` | 69 129 o | Non | **Jamais cité** | Capture réelle jamais référencée dans les 481 `.md` |
| 8 | `b1_python_desktop.png` | 108 268 o | Non | **Jamais cité** | Capture réelle jamais référencée dans les 481 `.md` |
| 9 | `b1_sql_atelier_mobile.png` | 22 250 o | Non | **Jamais cité** | Capture réelle jamais référencée dans les 481 `.md` |
| 10 | `b3_algo_desktop.png` | 134 666 o | Non | **Jamais cité** | Capture réelle jamais référencée dans les 481 `.md` |
| 11 | `epreuves_desktop.png` | 30 035 o | Non | **Jamais cité** | Capture réelle jamais référencée dans les 481 `.md` |
| 12 | `portal_desktop.png` | 114 738 o | Non | **Jamais cité** | Capture réelle jamais référencée dans les 481 `.md` |
| 13 | `portal_mobile.png` | 62 246 o | Non | **Jamais cité** | Capture réelle jamais référencée dans les 481 `.md` |

**Bilan des captures** : **12 fichiers réels sur 13** ne sont jamais liés via le chemin `evidence/captures/<fichier>` (seul `b1_python_mobile_dark.png` l'est à `VALIDATOR_FINDINGS.md:359`), **8 fichiers réels** ne sont jamais mentionnés nulle part dans les 481 fichiers Markdown, et **aucune** capture n'existe pour `Cyber securite B2`, `b1-algo`, `activate.html`, `admin/login.html` ni `b3-cryptographie` (pourtant citées comme « preuves visuelles capturées » dans `00_EXECUTIVE_SUMMARY.md:56`, `ux_ui/GLOBAL_UX_AUDIT.md:42` et `REPRODUCIBILITY.md:136,139,143-145`).
