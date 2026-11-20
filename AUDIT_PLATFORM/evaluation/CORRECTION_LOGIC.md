# Audit de la Logique de Correction et de Comparaison des Sorties (`evaluation/CORRECTION_LOGIC.md`)

> [!IMPORTANT]
> **Périmètre audité** : Algorithmes de normalisation et de comparaison des sorties dans [server/exercises/runner.js](file:///home/rd/Desktop/proba/server/exercises/runner.js) (`normaliseOutput`, `normaliseAnalyse`, `freeFormAnalyse`, `matchOutputs`) et leur copie client dans [assets/js/local-runner.js:32-112](file:///home/rd/Desktop/proba/assets/js/local-runner.js#L32-L112), ainsi que leur comportement réel sur les **5 755 tests** des **1 268 exercices**.
> **Constats consolidés de Niveau 3** : `EVAL-005` à `EVAL-009`, `EVAL-017`, `EXO-006`, `EXO-007`, `EXO-008`, `QA-001`.

---

## 1. Anatomie des Deux Algorithmes de Comparaison (`code` vs `analyse`)

Le moteur de correction implémente deux logiques distinctes dans [server/exercises/runner.js:31-156](file:///home/rd/Desktop/proba/server/exercises/runner.js#L31-L156) (dupliquées ligne pour ligne dans [assets/js/local-runner.js:32-112](file:///home/rd/Desktop/proba/assets/js/local-runner.js#L32-L112)) :

1. **Mode strict pour les langages de code (`normaliseOutput`, `L31-37`)** :
   - Convertit `\r\n` en `\n`, supprime les espaces en fin de ligne (`/[ \t]+$/gm`) et supprime uniquement les sauts de ligne finaux (`/\n+$/`).
   - La comparaison est ensuite un test d'égalité stricte `actualNorm === expectedNorm` (`L147`).
2. **Mode « souple » pour les 848 exercices `analyse` (`normaliseAnalyse` + `freeFormAnalyse`, `L53-149`)** :
   - `normaliseAnalyse` (`L53-89`) supprime les lignes de commentaires (`#`), les en-têtes `[Question N]` / `[Cas N]`, les préfixes `Réponse :`, puis applique `normToken()` (minuscules, suppression des accents NFD, remplacement de `[,;:|/→—–-]+` par des espaces).
   - Si l'égalité ligne à ligne échoue, `freeFormAnalyse` (`L114-137`) concatène tout le texte de l'étudiant (après suppression du `starter` ligne à ligne si l'étudiant l'a conservé) et vérifie simplement, pour chaque ligne attendue `expLine` (découpée selon le séparateur de variantes `||`), si **tous les jetons de `expLine` apparaissent comme sous-chaînes** (`studentFlat.indexOf(part) !== -1`) ou dans un `Set` de mots (`L94-112`).

---

## 2. Faux Positifs Critiques : Validation à Vide et Effondrement Sémantique en Mode `analyse`

### 2.1 Le bogue de la variante vide `||;||` dans `freeFormAnalyse` (`EVAL-006` / `EXO-006` — CRITIQUE, CONFIRMÉ)

Dans [server/exercises/runner.js:131](file:///home/rd/Desktop/proba/server/exercises/runner.js#L131) (et [assets/js/local-runner.js:97](file:///home/rd/Desktop/proba/assets/js/local-runner.js#L97)), chaque ligne attendue est découpée selon `||` puis normalisée par `normToken` :

```javascript
// server/exercises/runner.js:131
const variants = expLine.split('||').map(normToken).filter(Boolean);
if (!variants.length) continue;
const matched = variants.some((v) => lineMatchesFlat(v, studentFlat, studentWords));
```

Or `normToken(';')` remplace le point-virgule par un espace puis appelle `.trim()`, ce qui retourne **`""` (chaîne vide)** !
- Si `expLine` contient une variante composée uniquement de ponctuation (comme dans `vba-c4-e3` Test 5 : `expected: ",||;||tabulation||espace"`, où la 2e variante est `;`), `normToken` transforme `,` et `;` en `""`, filtrés par `.filter(Boolean)`, mais dès qu'une ligne attendue ne comporte que de la ponctuation (`expected: ";"`), `variants` est vide (`if (!variants.length) continue;`) et la ligne est **automatiquement validée quelle que soit la saisie** !
- Plus grave encore : dans `vba-c4-e3` (`server/exercises/b1-vb-excel.js`), le `starter` contient déjà les mots `"tabulation"` et `"espace"` dans l'énoncé en commentaire ou les libellés, si bien que `freeFormAnalyse` valide le Test 5 sans que l'apprenant écrive un seul caractère.

### 2.2 Les `15` exercices locaux dont le `starter` non modifié valide au moins un test (`EXO-006` — CRITIQUE, CONFIRMÉ)

L'exécution automatisée de `runner.runTests(exercise, exercise.starter, exercise.language)` sur les **932 exercices locaux** prouve que **15 exercices** valident au moins un test dès que l'apprenant soumet le `starter` initial sans aucune modification :

| Catégorie | Nb | Exercices concernés | Cause racine dans la logique de correction |
|---|---:|---|---|
| **Validation dès le Test 1 (et jusqu'à 100 % des tests)** | **5** | `pr-c6-e2` (`b1-projet`), `algo-c3-e1`, `algo-c7-e3`, `algo-c10-e3` (`b1-algo`), `sq-c3-e2` (`b1-sql`) | Dans `pr-c6-e2`, le `starter` contient déjà la réponse attendue ; dans `algo-c3-e1/c7-e3/c10-e3`, le starter pré-rempli produit la sortie du Test 1 ; dans `sq-c3-e2`, la requête SQL du starter retourne déjà le résultat du Test 1. |
| **Validation partielle sur les tests suivants (Tests 2 à 5)** | **10** | `vba-c4-e3` (`b1-vb-excel`), `en-c4-e3` (`b1-anglais`), `mr-c1-e1`, `mr-c3-e1` (`b1-merise`), `vt-c1-e1`, `vt-c2-e3`, `vt-c5-e1` (`b1-virtualisation`), `aw-c4-e2` (`b1-admin-windows`), `cy-c2-e2` (`b1-cyber`), `dr-c2-e2` (`b1-droit`) | Lorsque l'apprenant modifie un seul caractère du starter, le filtre `!starterLines.has(t)` ([runner.js:121](file:///home/rd/Desktop/proba/server/exercises/runner.js#L121)) cesse d'exclure les lignes modifiées ou laisse passer des jetons courts (`oui`, `non`, `1`, `2`, `a`, `b`) présents dans les intitulés des questions du `starter` ! |

### 2.3 Absence d'ordre, de négation et de correspondance par question dans `freeFormAnalyse` (`EVAL-005` — CRITIQUE, CONFIRMÉ)

Lorsque la comparaison stricte ligne à ligne (`L86-88`) échoue (par exemple parce que l'étudiant a sauté une ligne ou laissé un intitulé), `freeFormAnalyse` ([runner.js:114-137](file:///home/rd/Desktop/proba/server/exercises/runner.js#L114-L137)) écrase toutes les réponses de l'apprenant en une seule chaîne `studentFlat` :
1. **Perte totale de l'association Question $\leftrightarrow$ Réponse** : Si la Question 1 attend `oui` et la Question 2 attend `non`, toute copie contenant une fois le mot `oui` et une fois le mot `non` (même inversés : Q1=`non`, Q2=`oui`, ou en écrivant `"oui non"` sur une seule ligne) valide 100 % des deux questions.
2. **Insensibilité à la négation** : Si la réponse attendue est `" chiffrement symetrique "`, un étudiant qui écrit *"Ce n'est surtout pas du chiffrement symétrique"* valide le test à 100 % car `studentFlat.indexOf("chiffrement symetrique") !== -1` ([runner.js:97](file:///home/rd/Desktop/proba/server/exercises/runner.js#L97)).
3. **Correspondance par sous-chaîne dès 4 caractères (`L96-98`)** : Dès que la variante attendue `v` fait plus de 3 caractères (`v.length > 3`) ou contient un espace, `lineMatchesFlat` utilise `studentFlat.indexOf(v) !== -1` au lieu d'une frontière de mot. Ainsi, une réponse attendue `"port"` est validée si l'étudiant écrit `"important"` ou `"rapport"`.

---

## 3. Faux Négatifs Systémiques : Rejet de Réponses Pédagogiquement Exactes (`EVAL-007`, `EXO-008` — ÉLEVÉE, CONFIRMÉ)

Paradoxalement, alors que `freeFormAnalyse` laisse passer des réponses fausses par sous-chaîne, `normaliseAnalyse` et `normaliseOutput` rejettent des réponses parfaitement exactes :

| Type de faux négatif | Mécanisme fautif dans `runner.js` | Exemples concrets reproduits sur le corpus |
|---|---|---|
| **1. Rejet des unités physiques et informatiques (`Hz`, `kWh`, `Go`, `ms`, `%`, `€`, `FCFA`)** | Si `expected` est `"6800"` (1 seul mot $\le 3$ ou sans espace), `lineMatchesFlat` exige `studentWords.has("6800")` en mode `freeFormAnalyse`, mais en mode ligne à ligne (`L86`: `actualNorm === expectedNorm`), `"6800 hz" !== "6800"`. Et si l'étudiant colle l'unité (`"6800Hz"` ou `"8Go"`), `studentWords` contient `"6800hz"` et non `"6800"` $\to$ **`false`** dans les deux modes ! | • `vo3-c1-e3` (`b3-voip`) : attendu `"6800"`, `"6800Hz"` rejeté.<br/>• `vt-c1-e3` (`b1-virtualisation`) : attendu `"576"`, `"576kWh"` rejeté.<br/>• `vt-c2-e2` : attendu `"8"`, `"8Go"` rejeté. |
| **2. Destruction des apostrophes typographiques ou droites dans les identifiants** | `normToken` ([runner.js:40-49](file:///home/rd/Desktop/proba/server/exercises/runner.js#L40-L49)) ne remplace **pas** l'apostrophe `'` par un espace ! Ainsi `"chiffre d'affaires"` reste `"chiffre d'affaires"`, tandis que si l'attendu est écrit sans apostrophe (`"chiffre d affaires"`) ou avec `’` ($\text{U+2019}$), la chaîne diffère. | • `mr-c1-e1` (`b1-merise`) : `"chiffre d'affaires"` vs `"chiffre d affaires"` $\to$ **`false`**. |
| **3. Sensibilité aux zéros décimaux et séparateurs flottants (`3.6` vs `3.60`, `3,6` vs `3.6`)** | `normToken` remplace la virgule `,` par un **espace** (`L46`: `.replace(/[,;:|/→—–-]+/g, ' ')`) ! Donc un nombre décimal français `"3,6"` devient **`"3 6"`** (deux nombres séparés), qui ne matche jamais `"3.6"`. De même, `"3.60"` ne matche jamais `"3.6"`. | • `b1-stats`, `probabilites`, `b3-etude-quantitative`, `RD-RO` : toute réponse décimale saisie avec une virgule française (`12,5`) est transformée en `"12 5"` et rejetée face à `"12.5"`. |
| **4. Fautes d'orthographe exigées par `expected` et erreurs factuelles codées en dur** | La correction impose la chaîne exacte de `expected`, y compris lorsqu'elle contient une faute de frappe ou une erreur disciplinaire. | • `dr-c1-e1` ([server/exercises/b1-droit.js:39](file:///home/rd/Desktop/proba/server/exercises/b1-droit.js#L39)) : exige **`"arrrete"`** (avec 3 `r`) ; l'orthographe correcte `"arrete"` / `"arrêté"` échoue si la variante sans faute est absente.<br/>• `fr-c4-e1` & `fr-c4-e2` ([server/exercises/b1-fr-pro.js:567-568](file:///home/rd/Desktop/proba/server/exercises/b1-fr-pro.js#L567-L568)) : exige la faute **« je vous serai gré »** et rejette la forme académique correcte *« je vous saurai gré »*.<br/>• `ux2-c5-e2` ([server/exercises/uiux/chapitre5.js](file:///home/rd/Desktop/proba/server/exercises/uiux/chapitre5.js)) : exige **`"-0px"`** (artefact de `-0` en JS). |

---

## 4. Tests Cachés Bogués et Solutions de Référence Invalides (`EVAL-008`, `EXO-007`, `QA-001` — CRITIQUE, CONFIRMÉ)

L'audit croisé de Niveau 1 (`exec_E`, `exec_C`, `exec_H`), Niveau 2 (`Reviewer T2`, `Reviewer P2`, `Second Reviewer S2`) et Niveau 3 (`Validator V1`, `Validator V2`) a mis en évidence des contradictions directes entre les énoncés, les tests cachés et les solutions :

1. **`lx-c6-e3` ([server/exercises/b1-linux.js:665-715](file:///home/rd/Desktop/proba/server/exercises/b1-linux.js#L665-L715)) — Solution officielle en échec aux tests (`QA-001` — CRITIQUE, CONFIRMÉ)** :
   - La suite officielle `npm test` échoue sur [tests/exercise-solutions.test.js:97](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js#L97) car la `solution` de `lx-c6-e3` utilise `${droits:8:1}` (9e caractère de `-rwxr-xr-x`, soit `-`) au lieu de `${droits:9:1}` (10e caractère, soit `x`), retournant `"NON"` au lieu de `"OUI"` sur le Test 1 (`-rwxr-xr-x 755`). Cette même erreur d'indiçage est enseignée dans le cours ([server/content/b1-linux/pages.js:714,723,765](file:///home/rd/Desktop/proba/server/content/b1-linux/pages.js#L714-L765)).
2. **`fl2-c5-e2` ([server/exercises/api-rest-flask/chapitre5.js:119-120](file:///home/rd/Desktop/proba/server/exercises/api-rest-flask/chapitre5.js#L119-L120)) — Test 4 (`index 3`) violant le format de l'énoncé (`EXO-007` — CRITIQUE, PARTIELLEMENT CONFIRMÉ)** :
   - L'énoncé spécifie des entrées à 2 champs `champ:type`, mais le Test 4 (`index 3`) envoie `meta:tag:str` (3 champs séparés par `:`), provoquant un `ValueError: too many values to unpack (expected 2)` sur tout code conforme à la consigne (`k, t = line.split(':')`).
3. **`dk2-c1-e2` ([server/exercises/docker/chapitre1.js](file:///home/rd/Desktop/proba/server/exercises/docker/chapitre1.js)) — Dépassement d'entier IEEE-754 dans AWK** :
   - Le test envoie `9223372036854775807` ($2^{63}-1 > 2^{53}$), que `awk` sur 64 bits convertit en flottant double précision `9223372036854775808`, faussant la comparaison.
4. **Contradictions énoncé $\leftrightarrow$ `expected` sur les cas limites** :
   - `aw-c3-e3` (`b1-admin-windows`) : le Cas 3 (`172.20.0.15/16` vs `172.20.5.1/16`, même sous-réseau `172.20.0.0/16` mais passerelle `.254` vs `.1`) attend `"OK"` alors que la passerelle est incohérente.
   - `mr-c1-e2` (`b1-merise`) Question 5 : demande le nombre d'associations, mais `expected` (`"2"`) compte uniquement les entités.
   - `vo3-c3-e2` (`b3-voip`) Question 4 : demande le ratio de signalisation SIP (`320 / 6720 = 4,76 %`), mais `expected` attend `95,2 %` (le ratio média RTP complémentaire).
   - `web-c6-e3` (`b1-prog-web`) Test 3 : `stdin` comporte 3 commandes (`click\nclick\nreset`) alors que l'en-tête annonce `N = 2` (`"2\nclick\nclick\nreset"`).
   - `java2-c4-e3` (`rd_java`) : l'énoncé annonce une moyenne entière (`int`), mais le test attend `"14.0"` (`double`).

---

## 5. Duplication de Code Critique entre Serveur et Client (`EVAL-017` — MOYENNE, CONFIRMÉ)

Les fonctions `normaliseOutput`, `normToken`, `normaliseAnalyse`, `lineMatchesFlat`, `freeFormAnalyse` et `matchOutputs` sont intégralement copiées-collées entre :
- [server/exercises/runner.js:31-156](file:///home/rd/Desktop/proba/server/exercises/runner.js#L31-L156) (CommonJS côté Node.js), et
- [assets/js/local-runner.js:32-112](file:///home/rd/Desktop/proba/assets/js/local-runner.js#L32-L112) (IIFE navigateur).

Aucun test unitaire ne vérifie que ces deux fichiers restent synchronisés, exposant la plateforme à une divergence silencieuse entre les résultats de `npm test` (qui exécute `server/exercises/runner.js`) et le comportement réel dans le navigateur de l'étudiant (qui exécute `assets/js/local-runner.js`).

---

## 6. Synthèse des Constats Validés (`CORRECTION_LOGIC`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`EVAL-005`** | `EVAL-005` | Effondrement sémantique de `freeFormAnalyse` : perte de l'ordre des questions, insensibilité à la négation et match par sous-chaîne | **CRITIQUE** | **CONFIRMÉ** | [server/exercises/runner.js:94-137](file:///home/rd/Desktop/proba/server/exercises/runner.js#L94-L137) |
| **`EVAL-006`** | `EVAL-006` / `EXO-006` | Variante de ponctuation `||;||` réduite à `""` par `normToken` et **15 starters locaux** validant au moins un test sans modification | **CRITIQUE** | **CONFIRMÉ** | [server/exercises/runner.js:40-49,131](file:///home/rd/Desktop/proba/server/exercises/runner.js#L40-L131) |
| **`EVAL-007`** | `EVAL-007` / `EXO-008` | Faux négatifs de `normaliseAnalyse` : rejet des unités (`Hz`, `kWh`, `Go`), des virgules décimales françaises (`12,5` $\to$ `"12 5"`) et des apostrophes | **ÉLEVÉE** | **CONFIRMÉ** | [server/exercises/runner.js:40-89](file:///home/rd/Desktop/proba/server/exercises/runner.js#L40-L89) |
| **`EVAL-008`** | `EVAL-008` / `EXO-007` | Contradictions énoncé $\leftrightarrow$ `expected` (`lx-c6-e3`, `fl2-c5-e2` Test 4, `dk2-c1-e2`, `mr-c1-e2`, `vo3-c3-e2`, `dr-c1-e1`, `fr-c4-e1/e2`) | **CRITIQUE** | **PARTIELLEMENT CONFIRMÉ** | [server/exercises/b1-linux.js:702](file:///home/rd/Desktop/proba/server/exercises/b1-linux.js#L702), [server/exercises/api-rest-flask/chapitre5.js:119](file:///home/rd/Desktop/proba/server/exercises/api-rest-flask/chapitre5.js#L119) |
| **`EVAL-017`** | `EVAL-017` | Duplication manuelle de la logique de normalisation entre `server/exercises/runner.js` et `assets/js/local-runner.js` | **MOYENNE** | **CONFIRMÉ** | [server/exercises/runner.js:31-156](file:///home/rd/Desktop/proba/server/exercises/runner.js#L31-L156), [assets/js/local-runner.js:32-112](file:///home/rd/Desktop/proba/assets/js/local-runner.js#L32-L112) |
| **`QA-001`** | `QA-001` | Échec reproductible de la suite `npm test` sur `lx-c6-e3` (`${droits:8:1}` vs `${droits:9:1}`) | **CRITIQUE** | **CONFIRMÉ** | [tests/exercise-solutions.test.js:97](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js#L97) |
