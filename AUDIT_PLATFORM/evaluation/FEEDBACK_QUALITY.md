# Audit de la Qualité du Retour Pédagogique (Feedback, Indices et Tuteur IA) (`evaluation/FEEDBACK_QUALITY.md`)

> [!IMPORTANT]
> **Périmètre audité** : Retour d'évaluation fourni à l'apprenant après exécution ou soumission d'un exercice ([assets/js/code-lab.js:405-576](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L405-L576), [server/exercises/runner.js:186-225](file:///home/rd/Desktop/proba/server/exercises/runner.js#L186-L225)), système d'indices gradués (`hints`), bilans de fin d'exercice (`takeaway`), et tuteur IA (`/api/code-help` dans [server/routes/exercises.js:114-224](file:///home/rd/Desktop/proba/server/routes/exercises.js#L114-L224)).
> **Constats consolidés de Niveau 3** : `EVAL-009`, `EVAL-012`, `EVAL-018`, `MON-010`, `MON-011`, `EXO-002`, `EXO-005`, `LANG-003`, `PED-017`.

---

## 1. Anatomie du Retour d'Évaluation dans le Code Lab (`code-lab.js`)

Lorsqu'un apprenant clique sur **« Valider l'exercice »**, l'interface affiche le résultat retourné par `runner.runTests` (ou `RDLocalRunner.grade`) via `renderGradingResult()` ([assets/js/code-lab.js:405-470](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L405-L470)) :

1. **En cas de succès (`passed === true`)** :
   - Affiche la liste des tests validés (`Test 1 : ... ✓`) et débloque l'encadré `takeaway` (*« À retenir »*) s'il existe dans le DOM.
   - **Absence totale d'accès à la solution de référence** : Même après avoir validé 100 % des tests, l'apprenant ne peut jamais consulter `exercise.solution` pour comparer sa démarche avec le corrigé canonique (`toClient()` supprime `solution` et aucun endpoint `/api/exercise/solution` n'existe).
2. **En cas d'échec (`passed === false`)** :
   - Le moteur s'arrête au **premier test en échec** (court-circuit).
   - Si le test échoué est le **Test 1** (`firstFailure.index === 1`), l'interface affiche `Entrée (stdin)`, `Attendu (expected)` et `Obtenu (stdout/stderr)` ([server/exercises/runner.js:201-212](file:///home/rd/Desktop/proba/server/exercises/runner.js#L201-L212)).
   - Si le test échoué est un **test caché (`index >= 2`)**, `runner.js:206-210` masque `stdin` et `expected` et renvoie uniquement :
     ```json
     { "index": 2, "name": "Cas 2", "passed": false, "hidden": true, "hint": "Vérifiez les cas limites et le format de sortie." }
     ```

---

## 2. Cinq Défaillances Majeures du Feedback d'Exercice

### 2.1 Le piège aveugle des `307 / 310` exercices `[Cas N]` : attendu masqué avant le 1er échec, puis masqué à nouveau dès le Cas 2 (`EXO-005`, `EVAL-009` — CRITIQUE, CONFIRMÉ)

Sur les **310 exercices `[Cas N]`** du mode `analyse` :
1. **Avant soumission** : [server/exercises/index.js:117-119](file:///home/rd/Desktop/proba/server/exercises/index.js#L117-L119) (`toClient()`) et [scripts/generate-code-labs.js:125](file:///home/rd/Desktop/proba/scripts/generate-code-labs.js#L125) n'injectent que `examples[0].input` dans le bloc « Exemple » visible sous l'énoncé, en supprimant `examples[0].expected`. Sur **307 / 310 exercices (`99,0 %`)**, l'apprenant ne voit aucun exemple complet de la sortie attendue (et sur **305 / 310**, même pas la première ligne).
2. **Au Cas 1** : L'apprenant est forcé de soumettre une première réponse à l'aveugle pour découvrir `firstFailure.expected` du Test 1 dans la console d'erreur.
3. **Aux Cas 2, 3 et 4 (`index >= 2`)** : Comme chaque cas (`[Cas 2]`, `[Cas 3]`, `[Cas 4]`) correspond à un test d'indice `index >= 2`, le moteur le traite comme un **test caché (`hidden: true`)** ! Lorsqu'un apprenant se trompe d'unité, d'arrondi ou de format au `[Cas 2]`, l'interface refuse d'afficher ce qui était attendu ou ce qui a été comparé, et affiche uniquement le message générique : *« Test caché échoué — Vérifiez les cas limites et le format de sortie »* ([assets/js/local-runner.js:230-239](file:///home/rd/Desktop/proba/assets/js/local-runner.js#L230-L239)).
   - Pourtant, dans un exercice `[Cas N]`, les données des Cas 2, 3 et 4 ne sont nullement « cachées » puisqu'elles sont écrites en toutes lettres dans le `starter` sous les yeux de l'apprenant !

### 2.2 Exposition brute des chaînes multi-variantes `a||b||c` dans le feedback du Test 1 (`EVAL-009` — MOYENNE, CONFIRMÉ)

Lorsque l'apprenant échoue au Test 1 (`index === 1`) d'un exercice `analyse`, `runner.js:204` et `local-runner.js:228` renvoient directement la chaîne brute `test.expected` sans formater le séparateur interne de variantes `||`.
- L'apprenant voit alors s'afficher dans la console :
  `Attendu : 150000||150 000||150000 fcfa||150 000 fcfa`
  ou `Attendu : confidentialite||confidentialité||secret`, ce qui expose la plomberie interne du comparateur regex au lieu d'une correction lisible.

### 2.3 Absence totale de diagnostic granulaire par question sur les `538` exercices `[Question N]` (`EVAL-009` — ÉLEVÉE, CONFIRMÉ)

Dans les **538 exercices `[Question N]`** (où un seul test vérifie simultanément 4 à 6 questions `[Question 1]` à `[Question 6]`), lorsque l'une des 6 réponses de l'apprenant est erronée :
- En comparaison stricte, `firstFailure` affiche le bloc complet des 6 réponses attendues d'un seul tenant (dévoilant immédiatement la solution des 5 autres questions !), ou bien
- En mode `freeFormAnalyse`, le moteur signale simplement que le test global a échoué sans jamais indiquer **laquelle des 6 questions (`[Question 1]` à `[Question 6]`)** est fausse.

### 2.4 Bilan pédagogique (`takeaway`) généré mécaniquement sur `130` exercices (`EXO-002` — MOYENNE, CONFIRMÉ)

Sur **130 exercices répartis dans 29 cours** (les 20 exercices de `RD-RO` et les 110 exercices `[Cas N]` des 28 cours hybrides), l'encadré `takeaway` affiché après réussite est un texte généré par gabarit :
> `À retenir : <répétition mécanique du titre>. Repère : <1re ligne brute de expected>.`

Ce texte n'explique ni la formule mathématique, ni le raisonnement métier permettant de passer des données d'entrée au résultat.

### 2.5 Fuites d'instructions Python/Bash dans les `hints` de `> 43` exercices `analyse` (`LANG-003` — ÉLEVÉE, CONFIRMÉ)

Plus de **43 exercices** configurés en mode `analyse` (ou `shell` dans `b3-linux`) fournissent des indices (`hints`) qui ordonnent à l'apprenant d'écrire du code Python (`split()`, `strip()`, `int(val, 16)`, division entière `//`, dictionnaire `{}`) alors que l'éditeur ne dispose d'aucun interpréteur Python et compare uniquement du texte statique :
- Exemples vérifiés : `b3-anglais` (`an3-c1-e1`, `an3-c2-e1..c6-e2`), `b3-pfsense` (`pf3-c1-e2`, `pf3-c3-e2`, `pf3-c5-e2`), `b3-linux` (`lx3-c3-e1` en `shell` conseillant l'opérateur Python `//` et `int(val, 16)`), `RD-RO` (`ro2-c2-e1`), `b3-virtualisation` (`vrt3-c1-e1`), `b3-document-technique` (`dt3-c4-e3`).

---

## 3. Audit du Tuteur IA (`/api/code-help`) (`EVAL-012`, `MON-010`, `MON-011` — ÉLEVÉE, CONFIRMÉ)

Le bouton **« Demander un indice au tuteur »** dans le Code Lab appelle `POST /api/code-help` ([server/routes/exercises.js:114-224](file:///home/rd/Desktop/proba/server/routes/exercises.js#L114-L224)). Quatre problèmes affectent ce composant :

1. **Indisponibilité totale hors-ligne / sans `OPENROUTER_API_KEY` (`503`)** : Si la clé OpenRouter n'est pas configurée ou si le fournisseur externe est lent (> 18 s), l'appel échoue avec `503 Le tuteur IA n'est pas configuré sur ce serveur`.
2. **Contexte aveugle aux tests échoués (`MON-010` — MOYENNE, CONFIRMÉ)** : Dans [assets/js/code-lab.js:583-618](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L583-L618), le client envoie `{ exerciseId, code, error: state.lastError }`, mais `state.lastError` n'est renseigné que lors d'une erreur d'exécution brute (`stderr`) et **jamais** lorsqu'un test de validation échoue avec une sortie incorrecte (`passed === false`). Le tuteur IA reçoit donc `error: ""` et ignore quel test ou quel cas bloque l'apprenant.
3. **Inadaptation du prompt système aux 848 exercices `analyse` (`EVAL-012` — ÉLEVÉE, CONFIRMÉ)** : Le prompt système codé en dur dans [server/routes/exercises.js:122-135](file:///home/rd/Desktop/proba/server/routes/exercises.js#L122-L135) définit le tuteur comme un *« tuteur de programmation Socratique »* et parle de *« code de l'étudiant »* et de *« bogue »*, y compris lorsque l'apprenant répond à un cas pratique de Droit, de Français Professionnel, d'Anglais ou de Comptabilité ERP en mode `analyse`.
4. **Filtre anti-code `stripCodeBlocks` destructeur sur les formules et notations (`EVAL-018` — FAIBLE, CONFIRMÉ)** : La fonction `stripCodeBlocks()` ([server/routes/exercises.js:137-145](file:///home/rd/Desktop/proba/server/routes/exercises.js#L137-L145)) remplace tout bloc entouré de triples backticks par `[ extrait de code retiré — à vous de l'écrire ! ]`, même lorsque le LLM utilise un bloc Markdown pour afficher un schéma tabulaire Merise, une trame réseau ou une formule mathématique.

---

## 4. Feedback des QCM en Mode Entraînement vs Mode Examen (`PED-017` — MOYENNE, CONFIRMÉ)

Dans [scripts/templates/cours.js:116-188](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L116-L188) :
- En mode standard (chapitres), l'explication du QCM est injectée dans le DOM par le générateur avec `innerHTML`, ce qui interprète correctement les balises `<code>`.
- En revanche, en **mode Examen chronométré** ([scripts/templates/cours.js:172](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L172)), le script de correction exécute :
  ```javascript
  exp.textContent = det.explanation;
  ```
  Dès que l'explication contient des balises HTML (`<code>...</code>`, `<strong>`, `&rarr;`), l'étudiant voit s'afficher les balises brutes non interprétées à l'écran (ex. `Utilisez <code>git rebase</code>`).

---

## 5. Synthèse des Constats Validés (`FEEDBACK_QUALITY`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`EXO-005`** | `EXO-E05` | Opacité des `310` exercices `[Cas N]` : `307/310` masquent `examples[0].expected` avant soumission, puis masquent les Cas 2–4 comme « tests cachés » | **CRITIQUE** | **CONFIRMÉ** | [server/exercises/index.js:117-119](file:///home/rd/Desktop/proba/server/exercises/index.js#L117-L119), [server/exercises/runner.js:206-210](file:///home/rd/Desktop/proba/server/exercises/runner.js#L206-L210) |
| **`EVAL-009`** | `EVAL-009` | Feedback d'échec brut (`a||b||c` exposé au Test 1, divulgation groupée ou absence de ciblage par question sur les 538 `[Question N]`) | **ÉLEVÉE** | **CONFIRMÉ** | [server/exercises/runner.js:201-212](file:///home/rd/Desktop/proba/server/exercises/runner.js#L201-L212), [assets/js/local-runner.js:225-239](file:///home/rd/Desktop/proba/assets/js/local-runner.js#L225-L239) |
| **`EVAL-012`** | `EVAL-012` | Tuteur IA (`/api/code-help`) aveugle au test échoué (`lastError` vide) et prompté comme tuteur de code sur les 848 exercices `analyse` | **ÉLEVÉE** | **CONFIRMÉ** | [server/routes/exercises.js:122-135](file:///home/rd/Desktop/proba/server/routes/exercises.js#L122-L135), [assets/js/code-lab.js:583-618](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L583-L618) |
| **`LANG-003`** | `EXO-E13` | Plus de `43` exercices `analyse` (et `b3-linux` en `shell`) donnant des indices de programmation Python (`split()`, `//`, `int(val, 16)`) | **ÉLEVÉE** | **CONFIRMÉ** | `server/exercises/{b3-anglais,b3-pfsense,b3-linux,RD-RO}/*` |
| **`EXO-002`** | `EXO-E02` | Bilans `takeaway` mécaniques (`"À retenir : ... Repère : ..."`) sans explication méthodologique sur `130` exercices (`29` cours) | **MOYENNE** | **CONFIRMÉ** | `server/exercises/{RD-RO,b3-*}/*` |
| **`PED-017`** | `PED-E19` | Affichage de balises `<code>` brutes dans le feedback d'examen QCM via `exp.textContent = det.explanation` | **MOYENNE** | **CONFIRMÉ** | [scripts/templates/cours.js:172](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L172) |
| **`EVAL-018`** | `EVAL-018` | Censure aveugle des blocs Markdown non-code par `stripCodeBlocks()` dans `/api/code-help` | **FAIBLE** | **CONFIRMÉ** | [server/routes/exercises.js:137-145](file:///home/rd/Desktop/proba/server/routes/exercises.js#L137-L145) |
