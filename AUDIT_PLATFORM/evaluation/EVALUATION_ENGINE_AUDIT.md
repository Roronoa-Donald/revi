# Audit du Moteur d'Évaluation et d'Exécution (`evaluation/EVALUATION_ENGINE_AUDIT.md`)

> [!IMPORTANT]
> **Périmètre audité** : Chaîne complète d'évaluation des exercices — route serveur [server/routes/exercises.js](file:///home/rd/Desktop/proba/server/routes/exercises.js), moteur serveur [server/exercises/runner.js](file:///home/rd/Desktop/proba/server/exercises/runner.js), adaptateurs d'exécution [server/services/execution/index.js](file:///home/rd/Desktop/proba/server/services/execution/index.js), [piston.js](file:///home/rd/Desktop/proba/server/services/execution/piston.js), [oanor.js](file:///home/rd/Desktop/proba/server/services/execution/oanor.js), [budget.js](file:///home/rd/Desktop/proba/server/services/execution/budget.js), et moteur client hors-ligne [assets/js/local-runner.js](file:///home/rd/Desktop/proba/assets/js/local-runner.js), [assets/js/pseudo-code-engine.js](file:///home/rd/Desktop/proba/assets/js/pseudo-code-engine.js) et `sql.js` (WebAssembly).
> **Constats consolidés de Niveau 3** : `EVAL-001` à `EVAL-018`, `MON-001` à `MON-004`, `DATA-007`, `SEC-011`, `QA-001`.

---

## 1. Architecture Bifurquée du Système d'Évaluation

L'évaluation d'un exercice sur la plateforme ne suit pas un pipeline unifié : elle bifurque dès le navigateur dans [assets/js/code-lab.js:487-576](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L487-L576) selon le langage configuré sur l'exercice (`window.RDLocalRunner.isLocal(language)` dans [assets/js/local-runner.js:24-26](file:///home/rd/Desktop/proba/assets/js/local-runner.js#L24-L26)).

```mermaid
flowchart TD
    Click["Clic Apprenant : 'Exécuter' ou 'Valider l'exercice'"]
    CheckLocal{"RDLocalRunner.isLocal(lang) ?<br/>(analyse, algo, sql)"}
    Click --> CheckLocal

    subgraph Client["Voie A — Évaluation 100 % Client (932 / 1 268 exercices = 73,5 %)"]
        FetchTests["GET /api/exercise/tests?id=...<br/>(1re validation uniquement, puis cache mémoire)"]
        LocalRun["window.RDLocalRunner.grade(code, tests)<br/>• analyse : matchOutputs() en JS navigateur<br/>• algo : RDPseudoCode.run() (boucles max 50 000)<br/>• sql : SQL.Database() WebAssembly (sql.js)"]
        FetchTests --> LocalRun
    end

    subgraph Server["Voie B — Évaluation Serveur (336 / 1 268 exercices = 26,5 %)"]
        PostSubmit["POST /api/exercise/submit { exerciseId, code, language }"]
        AuthQuota["requireUser() + consumeQuota(uid, tests.length)"]
        RunnerLoop["runner.runTests(exercise, code, language)<br/>Boucle séquentielle à court-circuit sur chaque test"]
        Provider{"PISTON_URL ou OANOR_API_KEY ?"}
        Piston["piston.execute()<br/>POST /api/v2/execute (timeout 20s)"]
        Oanor["oanor.execute()<br/>POST /execute (fallback)"]
        Err503["HTTP 503 NO_PROVIDER<br/>(Défaut hors-ligne : 100 % d'échec)"]
        PostSubmit --> AuthQuota --> RunnerLoop --> Provider
        Provider -->|Configuré| Piston
        Piston -->|Échec réseau/5xx| Oanor
        Provider -->|Absent| Err503
    end

    CheckLocal -->|Oui : 848 analyse, 30 algo, 54 sql| FetchTests
    CheckLocal -->|Non : py, sh, js, php, c, cpp, java, ps1, cs| PostSubmit
```

### Répartition quantitative exacte des `1 268` exercices (`69` catalogues)

| Voie d'évaluation | Langages / moteurs | Cours | Exercices | % du corpus (`1 268`) | % des labs de code (`420`) | Dépendance externe |
|---|---|---:|---:|---:|---:|---|
| **Voie A1 — `analyse` (Client)** | Comparaison de chaînes (`freeFormAnalyse`) | 47 | **848** | 66,9 % | — | Aucune (après `GET /api/exercise/tests`) |
| **Voie A2 — `algo` (Client)** | Interpréteur `RDPseudoCode` (`pseudo-code-engine.js`) | 1 (`b1-algo`) | **30** | 2,4 % | 7,1 % | Aucune |
| **Voie A3 — `sql` (Client)** | SQLite 3 compilé en WebAssembly (`sql.js`) | 3 (`b1-sql`, `sql`, `b3-sql`) | **54** | 4,3 % | 12,9 % | Aucune |
| **Sous-total Voie A (Client)** | **`analyse`, `algo`, `sql`** | **50** *(+ `b1-sql` sim)* | **932** | **73,5 %** | **20,0 %** | **Fonctionne sans fournisseur tiers** |
| **Voie B — Serveur (`runner.js`)** | `shell` (108), `python` (54), `php` (42), `javascript` (36), `powershell` (36), `c` (21), `java` (18), `csharp` (18), `cpp` (3) | 19 | **336** | **26,5 %** | **80,0 %** | **Exige `PISTON_URL` ou `OANOR_API_KEY` (sinon HTTP 503)** |
| **Total Plateforme** | **12 identifiants de langages** | **69 catalogues** | **1 268** | **100,0 %** | **100,0 %** | — |

---

## 2. Défaillances Architecturales et Fonctionnelles du Moteur d'Évaluation

### 2.1 Fuite intégrale des tests « cachés » vers le navigateur (`EVAL-002` — CRITIQUE, CONFIRMÉ)

Dans [server/routes/exercises.js:34-49](file:///home/rd/Desktop/proba/server/routes/exercises.js#L34-L49), l'endpoint `GET /api/exercise/tests?id=<exerciseId>` retourne en clair le tableau complet `exercise.tests` (incluant `stdin`, `expected` et les variantes alternatives `||`) pour les **932 exercices** en `analyse`, `algo` et `sql` :

```javascript
// server/routes/exercises.js:43-48
const LOCAL_TEST_LANGS = new Set(['analyse', 'algo', 'sql']);
if (!LOCAL_TEST_LANGS.has(exercise.language)) {
    return reply.code(403).send({ error: 'Tests exécutés côté serveur pour ce langage.' });
}
return reply.send({
    id: exercise.id,
    language: exercise.language,
    tests: (exercise.tests || []).map((t, i) => ({
        index: i + 1, name: t.name || ('Test ' + (i + 1)),
        stdin: t.stdin || '', expected: t.expected || '', setup: t.setup || '',
    })),
});
```

- **Conséquence directe** : Un simple appel `fetch('/api/exercise/tests?id=...')` ou l'inspection de l'onglet *Network* / de la variable `localTestsCache` dans [assets/js/code-lab.js:489-499](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L489-L499) expose 100 % des réponses attendues de **73,5 % des exercices de la plateforme**, contournant la garantie affichée dans [server/exercises/index.js:110-124](file:///home/rd/Desktop/proba/server/exercises/index.js#L110-L124) (`toClient() never exposes tests or solutions`).
- **Validation côté serveur inexistante pour ces 932 exercices (`EVAL-001` — CRITIQUE, CONFIRMÉ)** : Pour `analyse`, `algo` et `sql`, `gradeLocal()` ([assets/js/code-lab.js:502-527](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L502-L527)) n'envoie jamais le résultat au serveur et se contente de `localStorage.setItem(solvedKey(exId), '1')`.

### 2.2 Panne systémique HTTP 503 des 336 exercices de code serveur sans fournisseur externe (`MON-004` / `LANG-005` — CRITIQUE, CONFIRMÉ)

Lorsque ni `PISTON_URL` ni `OANOR_API_KEY` ne sont définis dans l'environnement ([server/services/execution/index.js:100-108](file:///home/rd/Desktop/proba/server/services/execution/index.js#L100-L108)), toute tentative d'exécution (`/api/execute`) ou de soumission (`/api/exercise/submit`) sur les **336 exercices** en Python, Bash, JavaScript, PHP, C, C++, Java, PowerShell et C# échoue immédiatement avec **HTTP 503 (`NO_PROVIDER`)**, alors même que `node`, `/bin/bash`, `python3`, `gcc`/`g++` et le binaire portable [tools/php-cli/php](file:///home/rd/Desktop/proba/tools/php-cli/php) sont utilisés localement par [tests/exercise-solutions.test.js](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js) !

### 2.3 Goulet d'étranglement séquentiel et épuisement du quota journalier sur `/api/exercise/submit` (`EVAL-003` — ÉLEVÉE, CONFIRMÉ)

Pour un exercice serveur comportant $N$ tests (jusqu'à 7 tests par exercice), [server/routes/exercises.js:87-105](file:///home/rd/Desktop/proba/server/routes/exercises.js#L87-L105) et [server/exercises/runner.js:158-228](file:///home/rd/Desktop/proba/server/exercises/runner.js#L158-L228) présentent trois défauts combinés :
1. **Facturation anticipée de $N$ unités de quota avant le court-circuit** : `consumeQuota(qKey, exercise.tests.length)` ([server/routes/exercises.js:88](file:///home/rd/Desktop/proba/server/routes/exercises.js#L88)) débite immédiatement 4 à 7 exécutions sur le plafond quotidien de **40 exécutions/jour/utilisateur** ([server/services/execution/budget.js:11-12](file:///home/rd/Desktop/proba/server/services/execution/budget.js#L11-L12)), même lorsque le Test 1 échoue dès la première requête et que `runner.runTests` s'arrête par court-circuit (`short-circuit`) sans jamais exécuter les tests 2 à $N$. En 6 à 8 clics sur « Valider l'exercice », l'étudiant épuise son quota journalier (`429 QUOTA_EXCEEDED`).
2. **Absence de remboursement en cas d'indisponibilité fournisseur (`502`/`503`)** : Contrairement à `/api/execute` qui n'appelle `consumeQuota(key, 1)` qu'après le succès de `executeCode` ([server/routes/execute.js:46-57](file:///home/rd/Desktop/proba/server/routes/execute.js#L46-L57)), `/api/exercise/submit` débite le quota **avant** `runTests()` ([server/routes/exercises.js:88-96](file:///home/rd/Desktop/proba/server/routes/exercises.js#L88-L96)) et ne le recrédite jamais si Piston/Oanor renvoie `502` ou `503`.
3. **Latence cumulée $N \times \text{RTT}$** : Les tests sont envoyés un par un séquentiellement à Piston/Oanor (avec re-compilation C/C++/Java/C# à chaque test). Sur un exercice Java ou C# à 5 tests, une soumission valide nécessite 5 compilations distantes successives.

### 2.4 Divergence de contrat sur `language` dans `/api/exercise/submit` (`EVAL-004` — MOYENNE, CONFIRMÉ)

Dans [server/routes/exercises.js:76-84](file:///home/rd/Desktop/proba/server/routes/exercises.js#L76-L84), la route accepte un champ optionnel `body.language` et autorise un langage différent de `exercise.language` uniquement si `exercise.allowedLanguages` le contient ; mais dans les **69 catalogues**, aucun exercice ne définit `allowedLanguages`. Pourtant, sur les pages d'atelier (`atelier.html` ou chapitres multi-langages), l'attribut `data-languages="1"` ([assets/js/code-lab.js:244-258](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L244-L258)) permet à l'apprenant de changer le sélecteur de langage dans l'interface, provoquant un rejet `400 Ce langage n'est pas autorisé pour cet exercice` lors de la soumission.

---

## 3. Audit des Exécuteurs Spécialisés (`pseudo-code-engine.js`, `sql.js`, `epreuves`, `preparation-web`)

### 3.1 Interpréteur de pseudo-code [assets/js/pseudo-code-engine.js](file:///home/rd/Desktop/proba/assets/js/pseudo-code-engine.js) (`EVAL-015`, `PED-001` — ÉLEVÉE, CONFIRMÉ)

1. **Conflit d'indexation des tableaux (`0..n-1` dans le moteur vs `1..n` dans le cours)** :
   - Le cours [b1-algo/chapitres/chapitre6.html:85](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre6.html#L85) enseigne formellement : *« En algorithmique, les indices commencent généralement à 1 : notes[1] est le premier élément, notes[5] est le dernier »*.
   - Or l'interpréteur [assets/js/pseudo-code-engine.js:31](file:///home/rd/Desktop/proba/assets/js/pseudo-code-engine.js#L31) implémente des tableaux JavaScript indexés à partir de **`0`** (`0..n-1`), et les starters/solutions de `server/exercises/b1-algo.js` utilisent l'indiçage `0`. Un apprenant qui applique la règle du cours obtient un décalage d'indice ou `undefined`.
2. **Exécution synchrone sur le thread UI principal** :
   - La garde `MAX_STEPS = 50000` ([assets/js/pseudo-code-engine.js:18](file:///home/rd/Desktop/proba/assets/js/pseudo-code-engine.js#L18)) s'exécute de manière synchrone sur le thread principal du navigateur (sans Web Worker), bloquant le rendu pendant l'évaluation de 4 à 6 tests successifs en cas de boucle quasi-infinie.

### 3.2 Moteur SQLite WebAssembly (`sql.js`) dans [assets/js/local-runner.js:116-198](file:///home/rd/Desktop/proba/assets/js/local-runner.js#L116-L198) (`EVAL-016`, `PED-003`, `SRC-026` — ÉLEVÉE, CONFIRMÉ)

1. **Incompatibilité de dialecte SGBD avec les cours enseignés** :
   - En `b1-sql` Ch.6, le cours enseigne l'administration **MySQL** (`CREATE USER`, `GRANT`, `REVOKE`, `SHOW GRANTS`), commandes qui lèvent une erreur de syntaxe immédiate dans SQLite (`near "GRANT": syntax error`).
   - En `b3-sql`, le cours enseigne **PostgreSQL 16** (`EXPLAIN (ANALYZE, BUFFERS)`, `GIN`/`BRIN`, `pg_stat_statements`, MVCC `xmin`/`xmax`), mais les 18 exercices de [server/exercises/b3-sql/](file:///home/rd/Desktop/proba/server/exercises/b3-sql/) sont exécutés dans SQLite (`pragma_index_info`, `sqlite_master`).
2. **Formatage implicite des résultats (`join('|')`)** :
   - [assets/js/local-runner.js:158-167](file:///home/rd/Desktop/proba/assets/js/local-runner.js#L158-L167) concatène chaque ligne de `db.exec(sql)` avec le séparateur `|` (`row.map(v => v === null ? 'NULL' : String(v)).join('|')`), sans que ce format de sérialisation interne soit documenté pour l'apprenant lorsqu'il lit le diff `Attendu` vs `Obtenu`.

### 3.3 Moteur d'évaluation factice de `epreuves/index.html` (`EVAL-010` / `EXO-010` — CRITIQUE, CONFIRMÉ)

Dans [epreuves/index.html:1656-1663,1799-1806](file:///home/rd/Desktop/proba/epreuves/index.html#L1656-L1806), le calcul de la note finale d'examen sur 20 est vicié par deux défauts critiques :
1. **Attribution inconditionnelle de `10 / 10` à la partie pratique** :
   ```javascript
   // epreuves/index.html:1799, 1805
   const total20 = Math.round((qcmScore10 + 10) * 10) / 10;
   // ...
   <td><strong>10 / 10</strong></td><td><span class="ep-status ep-status--ok">Validé</span></td>
   ```
   Un étudiant qui soumet une copie blanche (`0/10` au QCM et code non touché) obtient automatiquement **`10 / 20` (« Admis — Mention Passable »)**.
2. **Pré-remplissage des 8 solutions complètes dans `data-lab-starter`** : Les 8 sujets d'examen de [epreuves/index.html:741-1632](file:///home/rd/Desktop/proba/epreuves/index.html#L741-L1632) injectent directement le corrigé complet dans l'éditeur au chargement de la page.

### 3.4 Validation par expressions régulières contournable dans `preparation-web` (`EVAL-011` / `SEC-011` — ÉLEVÉE, CONFIRMÉ)

Dans [server/routes/preparation.js:177-303,513-552](file:///home/rd/Desktop/proba/server/routes/preparation.js#L177-L552) :
1. Les 12 projets Web sont « corrigés » sur le serveur uniquement par présence de motifs regex statiques (`checks` testant `<!DOCTYPE html>`, `<h1`, `display\s*:\s*flex`, `addEventListener`, etc.) sur la chaîne `code` concaténée, sans exécution DOM ni vérification du rendu. Un bloc de commentaires contenant les mots-clés valide 100 % des critères.
2. Le score QCM (`body.qcmScore`) est envoyé directement par le client dans `POST /api/preparation/submit-project` ([server/routes/preparation.js:513,545-546](file:///home/rd/Desktop/proba/server/routes/preparation.js#L513-L546)) et cru sur parole (`Number(body.qcmScore) >= 70`) sans recalcul serveur.

---

## 4. Synthèse des Constats Validés (`EVALUATION_ENGINE_AUDIT`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`EVAL-001`** | `EVAL-001` | Absence de persistance serveur des validations d'exercices (`localStorage` seul sur les 69 cours) | **CRITIQUE** | **CONFIRMÉ** | [assets/js/code-lab.js:354-366](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L354-L366), [server/routes/exercises.js:90-105](file:///home/rd/Desktop/proba/server/routes/exercises.js#L90-L105) |
| **`EVAL-002`** | `EVAL-002` | Fuite intégrale des tests cachés (`expected` + variantes `||`) via `GET /api/exercise/tests` sur 932 exercices | **CRITIQUE** | **CONFIRMÉ** | [server/routes/exercises.js:34-49](file:///home/rd/Desktop/proba/server/routes/exercises.js#L34-L49) |
| **`EVAL-003`** | `EVAL-003` | Débit anticipé de `tests.length` sur le quota journalier avant court-circuit ou erreur `502`/`503` | **ÉLEVÉE** | **CONFIRMÉ** | [server/routes/exercises.js:88-96](file:///home/rd/Desktop/proba/server/routes/exercises.js#L88-L96), [server/services/execution/budget.js:11-55](file:///home/rd/Desktop/proba/server/services/execution/budget.js#L11-L55) |
| **`EVAL-004`** | `EVAL-004` | Rejet `400` lors du changement de langage dans les ateliers munis de `data-languages="1"` | **MOYENNE** | **CONFIRMÉ** | [server/routes/exercises.js:76-84](file:///home/rd/Desktop/proba/server/routes/exercises.js#L76-L84) |
| **`EVAL-010`** | `EVAL-010` / `EXO-010` | Notation truquée (`+ 10/20` d'office) et 8/8 solutions pré-remplies dans `epreuves/index.html` | **CRITIQUE** | **CONFIRMÉ** | [epreuves/index.html:741-1632,1799,1805](file:///home/rd/Desktop/proba/epreuves/index.html#L1799-L1806) |
| **`EVAL-011`** | `EVAL-011` / `SEC-011` | Validation statique par regex contournable et `qcmScore` client non vérifié dans `preparation-web` | **ÉLEVÉE** | **CONFIRMÉ** | [server/routes/preparation.js:177-303,513,545](file:///home/rd/Desktop/proba/server/routes/preparation.js#L177-L546) |
| **`EVAL-015`** | `EVAL-015` | Interpréteur `pseudo-code-engine.js` synchrone (thread UI) et indiçage `0..n-1` contredisant le cours (`1..n`) | **ÉLEVÉE** | **CONFIRMÉ** | [assets/js/pseudo-code-engine.js:18,31](file:///home/rd/Desktop/proba/assets/js/pseudo-code-engine.js#L18-L31) |
| **`EVAL-016`** | `EVAL-016` | Incompatibilité SQLite (`sql.js`) avec les syntaxes MySQL (`GRANT`) et PostgreSQL 16 enseignées | **ÉLEVÉE** | **CONFIRMÉ** | [assets/js/local-runner.js:116-198](file:///home/rd/Desktop/proba/assets/js/local-runner.js#L116-L198) |
