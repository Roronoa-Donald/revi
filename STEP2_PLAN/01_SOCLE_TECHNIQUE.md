# 01 — Socle technique à planifier (Vague 0)

> Aucune modification du produit. Preuves détaillées : `_work/T1_moteur_monaco.md` (moteur, Monaco, `b1-algo`), `_work/T2_socle.md` (terminal, registre, linter, bugs, exécution, progression), scripts exécutables dans `_work/`.
> Pour chaque point : cause, `fichier:ligne`, correctif, test d'acceptation. « NON VÉRIFIÉ » = non mesuré.

## Sommaire des décisions techniques (à valider, voir `05_RISQUES_ET_QUESTIONS.md`)

| Réf. | Décision proposée | Justification courte |
|---|---|---|
| D-SI | `Si c Alors instruction` en ligne (sans `FinSi`) : **le moteur l'accepte**, le cours reçoit une phrase de définition au Ch.3 | 5 blocs du cours l'emploient (`chapitre5.html:141`, `chapitre6.html:124`, `chapitre9.html:103`, `chapitre10.html:81`, `simulateur-examen.html:73`) ; même idiome que le `if … then instr;` des sujets d'examen ; le sinon pendant se rattache au `Si` ouvert le plus proche (règle Pascal) |
| D-ECRIRE | `Écrire` **concatène** (sémantique du cours) ; `Afficher(...)` garde la jointure par espace (héritage) | le cours écrit `Écrire "Aire = ", aire` ; le catalogue actuel s'appuie sur `Afficher` (`server/exercises/b1-algo.js:191,586,882`) → aucune régression catalogue |
| D-BASE | le moteur accepte `Tableau T[lo..hi]` ; **défaut 0** si `[n]` | le cours mélange base 0 (`chapitre6.html:72`) et base 1 (`chapitre8.html:70`, `chapitre9.html:103`) ; le propriétaire interdit de passer le cours en base 0 : le moteur lit les deux, le **cours** sera unifié en base 1 à la reconstruction (Vague 2) |
| D-TERM | nouvel id d'exécution **`shell-sim`** (jamais réutiliser `shell`) | 108 exercices dépendent du vrai Bash (Piston/Oanor) et migrent un par un |
| D-LINT | linter en mode **strict par chapitre « migré »**, rapport seul ailleurs | le catalogue actuel contient des centaines de violations ; un linter rouge dès le jour 1 bloquerait tout |

---

## 1. Moteur pseudo-code — `assets/js/engines/pseudo-code-engine.js` (1409 l.)

**État mesuré** : `node STEP2_PLAN/_work/run_pseudo_fixtures.js` → **0 PASS / 17 FAIL** (17 programmes tirés des blocs `.pseudo` du cours, chaque ligne non harnais vérifiée mot pour mot contre `b1-algo/chapitres/*.html`). Avec `← × − ≤ ≥ ≠` remplacés par `<- * - <= >= !=` : 6 PASS / 11 FAIL. Donc : accents et `div`/`mod` sont **déjà** gérés ; il manque les symboles Unicode et 11 constructions.

Jeu de non-régression : `STEP2_PLAN/_work/pseudo_fixtures.json` (17 cas ; F01 `←×`, F02 `←`, F03 `≤`, F04 `≥`, F05 `≠ div`, F06 `−` + base 0, F07 `T[1..100]`, F08 dichotomie base 1, F09 `Sinon Si`, F10 `SinonSi`, F11 `Selon`, F12 `T[1..L,1..C]`, F13 `T[i,j]`, F14 `Échanger`, F15 `Procédure`, F16 `Si` en ligne, F17 accents). **Critère de sortie : 17/17.** À rejouer aussi : `tests/execution-engines.test.js` et les tests `b1-algo-lot1/2` (30 exercices existants, dialecte `<-`/`Afficher`).

| # | `fichier:ligne` | Cause | Correctif | Acceptation |
|---|---|---|---|---|
| M1 | `pseudo-code-engine.js:96-98` `isLetterChar` (`ch >= 'À'`) | tout caractère ≥ U+00C0 est une lettre : `← × − ≤ ≥ ≠ ÷` lexés comme identifiants ; message trompeur « Variable non initialisée : "←" » | `/[\p{L}_]/u` | F06, pas de régression F17 |
| M2 | `:245-285`, `:307` | aucun jeton pour `← × ÷ − – ≤ ≥ ≠` ni l'apostrophe typographique `’` (`Jusqu’à`, `:217`) | mapper vers `<-`, `*`, `/`, `-`, `<=`, `>=`, `!=` avant le bloc identifiants | F01 F02 F03 F04 F05 F16 F17 |
| M3 | `:180` nombres, `:307` | `.` isolé inconnu : `1..n` lève « Caractère inattendu "." » | jeton `..` émis avant le littéral suivant ; ne pas casser `1.5` | F07 F12 |
| M4 | `:406-422`, `:956-987`, `:989-1018` | déclaration limitée à `[taille]`/`[l][c]`, bornes 0..len-1 | `[expr]` ou `[expr..expr]`, dimensions séparées par `,` ou `][` ; `lo` stocké par dimension (défaut 0) ; message d'erreur avec les vraies bornes ; `MAX_ARRAY_CELLS`/`MAX_DIMENSION` (`:44-48`) calculés sur `hi-lo+1` | F07 F08 F12 F13 ; F06 inchangé |
| M5 | `:686-711`, `:713`, `:836` | indices seulement en `[i][j]` ; `T[i, j]` rejeté | lire `expr (',' expr)*` dans un crochet | F12 F13 |
| M6 | `:75-86` `KEYWORDS`, `:517-540` | `SELON FINSELON PROCEDURE FINPROCEDURE ECHANGER SINONSI` inconnus ; `Fin Selon`/`Fin Procédure` (2 mots) non gérés | ajouter aux ensembles et aux listes d'arrêt | F09 F10 F11 F14 F15 |
| M7 | `:76`, `:286-300` | `debut`, `début`, `fin` toujours mots-clés : `début ← 1` impossible, alors que le cours l'emploie (`chapitre9.html:103`, `chapitre6.html:124`) | `DEBUT` mot-clé seulement seul sur sa ligne ; `FIN` seulement en début de ligne et non suivi de `←`, `<-`, `:=`, `=`, `[` | F08 F14 |
| M8 | `:580-603` | `Sinon Si` imbriqué consomme l'unique `FinSi` du cours (`chapitre3.html:92`) | `Sinon` suivi de `Si` sur la même ligne (ou jeton `SINONSI`) = else-if aplati, un seul `FinSi` ; un `Si` imbriqué s'écrit sur une nouvelle ligne | F09 F10 |
| M9 | `:580-603` | `Alors <instruction>` en ligne traité comme début de bloc → exige un `FinSi` absent du cours | si un jeton non-NEWLINE suit `Alors`/`Sinon` : une seule instruction, le `Si` se ferme seul ; `Sinon` en début de ligne suivante se rattache au `Si` ouvert le plus proche sans sinon ; `FinSi` immédiat toléré ; `FinSi` orphelin = « FinSi sans Si ouvert (un Si en ligne se ferme tout seul) » | F08 F14 F16 |
| M10 | (absent) | pas de `Selon` | `Selon expr Faire` ; lignes `v1[, v2] : instr` ; `Sinon [:] instr` ; `FinSelon` ; pas de chute | F11 |
| M11 | (absent) | pas de `Échanger a et b` | nœud à deux lvalues séparées par `et` ; lecture des deux puis écriture | F14 |
| M12 | `:490-515`, `:1174-1210` (`fellThrough` `:1206`) | pas de `Procédure` ; tout appel doit renvoyer une valeur | `Procédure … FinProcédure` = fonction `isProcedure` ; usage en expression → erreur claire | F15 |
| M13 | `:551-570`, `:1050` | `Écrire "-" (sans saut de ligne)` : parenthèse finale non parsable | accepter la suite littérale `( sans saut de ligne )` (insensible casse/accents) | F15 |
| M14 | `:1050` `parts.join(' ')` | `Écrire` doit concaténer (`Aire = 15`, pas `Aire =  15`) | D-ECRIRE ; `Afficher` inchangé | F01 F12 + tests existants |

Ordre : M1+M2 (débloque 6) → M3-M5 → M7 → M6+M8+M9 → M10-M13 → M14.

**`Si` en ligne : décision et risque.** Recommandation D-SI ci-dessus. Risque mesuré : aucun exercice de `server/exercises/b1-algo.js` ni test n'a `Alors <instr>` suivi de lignes jusqu'à un `FinSi` (grep T1) ; les brouillons d'élèves de ce type deviennent « instruction unique + `FinSi` orphelin », d'où la tolérance du `FinSi` immédiat. Phrase à ajouter au cours (Vague 2, `chapitre3.html` §1) : « `Si c Alors instruction` sur une seule ligne n'a pas de `FinSi` ; dès qu'il y a plusieurs instructions, passer en bloc. » Alternative écartée : réécrire les 5 blocs (modifierait des exemples d'examen-type pour une grammaire que le moteur peut lire).

**Ce que M1-M14 ne règlent pas** (à planifier avec le cours, Vague 2) : `b1-algo/index.html:53,62-64`, `chapitre1.html:124,138,169` et `atelier.html:58-80,128-134` disent que les exercices sont « en Python » (faux : 30/30 `algo`) ; l'atelier est le seul lab `python` (zone libre éditable, valide mais à passer en pseudo-code par Décision 2) ; le catalogue emploie `<-`, `Afficher`, base 0 (`b1-algo.js:26,147,191,694,1483`) et non la notation du cours : les **30 exercices sont à réécrire dans la notation du cours** (`←`, `Écrire`, base 1). Cette précision **corrige** l'addendum D.3, qui parlait de « 30 exercices en Python » : ils sont en pseudo-code, dans le mauvais dialecte.

## 2. Monaco — `assets/js/code-lab.js` (2107 l.)

| # | Ligne | Constat | Correctif | Acceptation |
|---|---|---|---|---|
| C1 | `:310-318` | `\b…\b` est ASCII : `Écrire Début à Procédure FinProcédure Échanger Selon FinSelon SinonSi` non reconnus ; `← − ≤ ≥ ≠` sans jeton ; `× ÷` pris pour identifiants (plage `À-ɏ`, `:317`). Sonde : 16 échecs / 24 (`_work/monarch_rules_probe.js`) | tokenizer à mots `[\p{L}_][\p{L}\p{N}_]*` (`unicode: true`), mots-clés listés dans les deux graphies (avec et sans accent), types (`entier reel chaine booleen caractere`), opérateurs `/[←×÷−–≤≥≠]\|<-\|:=\|==\|!=\|<>\|<=\|>=\|\.\.\|[=<>+\-*\/%&]/` ; **source unique** `assets/js/pseudo-grammar.js` partagée avec le coloriseur statique (§2.1) | test Monarch sur les 24 lexèmes, 0 échec ; test navigateur `monaco.editor.tokenize` dans `scripts/smoke-code-lab.js` |
| C2 | `:312` | `Jusqu'à c = 1` : l'apostrophe peut ouvrir une « chaîne » | `'` début de chaîne seulement s'il n'est pas précédé d'une lettre | `Jusqu'à c = "x"` : keyword + string |
| C3 | `:323-366`, `:326` | thème figé au chargement (`themeReady`) ; pas de `setTheme` sur bascule clair/sombre. Contrastes WCAG calculés sur `#141210` : commentaire `7d7871` = 4,27:1 (< 4,5) ; numéros de ligne `78716c` = 3,90:1 ; clair `a8a29e` sur blanc = 2,52:1 ; pas de règle `operator`/`type` | deux thèmes + `monaco.editor.setTheme` sur `data-theme` (MutationObserver) ; commentaire sombre ≥ `9a948d` ; numéros de ligne ≥ 4,5:1 ; couleurs distinctes pour opérateurs/types | capture claire + sombre après bascule dans le même onglet ; contrastes recalculés ≥ 4,5:1 |
| C4 | `:294-299` `monacoLanguage` | ne traduit que `algo`/`pseudocode`/`analyse` ; Monaco n'a pas d'id `bash` (id = `shell`) → repli **silencieux** en `plaintext`. Cas réel : `epreuves/index.html:1085` (`data-language="bash"`). Les 114 labs `shell` sont corrects (`languages.js:38` mappe `monaco: 'shell'`) | table explicite `bash|sh|zsh→shell`, `pwsh→powershell`, `js→javascript`, `py→python` ; `console.warn` + pastille « sans coloration » si l'id n'existe pas ; corriger `epreuves/index.html:1085` | pour chaque valeur distincte de `data-language` du dépôt, `monacoLanguage(x)` ∈ `monaco.languages.getLanguages()` ou liste `plaintext` autorisée (`analyse`) |
| C5 | `:1530` | `ariaLabel: 'Éditeur de code Python'` pour tous les langages | dériver de `self.language` | attribut aria = langage du lab |

### 2.1 Règle « coloration partout ; Monaco seulement quand l'élève écrit »

État mesuré : `monaco.editor.create` n'existe qu'**un** endroit (`code-lab.js:1509`, `Lab.prototype.initEditor`), monté pour tout `[data-lab]` non `analyse`, sans option `readOnly` ; aucun autre fichier ne monte Monaco. Aucun bloc en lecture seule n'est donc monté en éditeur aujourd'hui. L'écart est inverse : **31 blocs `.pseudo`** de `b1-algo` (`<div>` + `<br>` + `&nbsp;`, `b1-algo/assets/css/cours.css:223-232`) n'ont **aucune** coloration ; ~66 `<pre>` Pascal/Python sont coloriés à la main (`<span class="k">`).

Correctif : (1) `assets/js/pseudo-grammar.js` partagé ; (2) `cours.js` transforme chaque `.pseudo` en `<pre class="pseudo" role="region" aria-label="Pseudo-code">` avec `<span class="k|s|n|c|o">` (sans Monaco ni réseau) ; (3) `data-readonly` ne monte jamais Monaco (repli `<pre>` colorisé) ; (4) **règle générale** : tout bloc de code a une coloration ou est un `<pre>` préformaté, jamais un éditeur. Acceptation : test DOM `0` `.monaco-editor` hors labs éditables ; chaque `.pseudo` contient ≥ 1 `.k` ; captures claire + sombre de `chapitre3.html` (`Sinon Si`, `Selon`) et `chapitre6.html` (`Échanger`, `−`).

Mapping `bash`/`shell` : voir C4 (jamais de repli silencieux).

## 3. Registre des notions — `server/content/<cours>/notions.json`

**État existant** : chaque chapitre a déjà un champ libre `notions` (8-9 chaînes, ex. Ch.1 `chapitres-1-3.js:194`), normalisé à 8 par `scripts/course-kit.js:1026-1048` et rendu « Les 8 notions à connaître » (`:1110`). Aucune n'est une commande ou une syntaxe ; elles ne servent à aucune vérification. Précédent de JSON de données : `scripts/notions-cards-extra.json` (`course-kit.js:684`).

**Schéma retenu** (un fichier par cours, versionné avec le contenu, lu par le générateur et le linter, jamais servi au navigateur) :

```json
{ "course": "b1-linux", "lang": "bash", "version": 1,
  "migrated": { "1": true },
  "notions": [
    { "id": "cmd.pwd", "kind": "command", "match": ["pwd"], "chapter": 1 },
    { "id": "cmd.ls", "kind": "command", "match": ["ls"], "chapter": 1 },
    { "id": "perm.chmod", "kind": "command", "match": ["chmod","chown","chgrp","ls -l"], "chapter": 6 }
  ],
  "exceptions": [ { "exercise": "…", "item": "…", "reason": "…", "approvedBy": "relecteur", "expires": "AAAA-MM-JJ" } ]
}
```

`kind` ∈ `command | option | construct | concept` ; `match` = jetons détectables ; `chapter` = **première introduction (source de vérité unique)** ; `migrated[k] = true` ⇒ le chapitre `k` est soumis au linter strict (D-LINT). Les champs libres `notions` des chapitres deviennent dérivés (générés depuis ce registre, pour l'affichage).
Acceptation : `npm run courses:check` vert ; chaque id référencé par un exercice, un QCM ou un prérequis existe ; un test échoue si une notion n'a pas de `chapter`.

## 4. Linter « le cours dicte l'exercice » — `scripts/lint-course-dictates-exercise.js` + `tests/course-dictates-exercise.test.js`

**Règle d'acceptation** : pour un exercice du chapitre `k`, tout élément extrait de la consigne (`<code>`/backticks), du starter, de la solution et des indices doit avoir `notion.chapter <= k`. Sinon : constat « notion hors cours (enseignée au Ch.X / jamais) ».

| Langage | Éléments extraits | Outil |
|---|---|---|
| bash (`shell`, `shell-sim`) | 1er mot de chaque commande simple (après `\|`, `;`, `&&`, `$(...)`, `then/do`), options accolées, constructions par regex (`declare -A`, `${v:o:l}`, `[[ ]]`, `for ((`, `<<<`, `${!t[@]}`, fonctions) ; commentaires retirés ; fonctions définies localement ignorées | tokenizer maison (prototype) |
| python | `import`, builtins appelés, méthodes `.xxx(`, mots-clés (`def`, `try`, `lambda`, compréhensions) | `ast` via python3 (sous-processus, lecture) |
| php | fonctions natives, `class`, `->`, `namespace` | `token_get_all` (`tools/php-cli/`) ou regex |
| js | identifiants appelés, mots-clés, API (`readline`, `.map`, `=>`) | `acorn` ou regex |
| sql | mots-clés (`JOIN`, `GROUP BY`, `HAVING`, sous-requête, `CREATE TABLE`) | regex insensible à la casse |
| pseudo-code | mots-clés français (`Pour`, `TantQue`, `Répéter`, `Fonction`, `Tableau`, `Selon`, `Procédure`) | regex sur la grammaire (`pseudo-grammar.js`) |
| texte (`analyse`) | termes entre `<code>`/`**`, formules, sigles de la consigne | liste fermée de termes par cours ; pas d'analyse syntaxique |

Faux positifs maîtrisés : mots français ambigus (`du`, `type`, `file`, `test`, `date`) → lecture limitée aux spans `<code>` et à une liste fermée ; variables/fonctions utilisateur exclues ; valeurs littérales ignorées ; `stdin` des tests ignoré. Exceptions : section `exceptions` du registre (exercice + élément + raison non vide + date d'expiration + approbateur) ; le linter échoue si une exception est expirée, orpheline ou sans raison.

**Faisabilité mesurée** (`node STEP2_PLAN/_work/lint_proto.js`, sortie `_work/lint_proto_output.txt`) : sur les 18 exercices `b1-linux`, **13/18 signalés sur la solution, 14/18 avec le texte** (consigne, objectif, indices, `takeaway`).

| Cas connu | Sort ? |
|---|---|
| Exercice Bash au Ch.1 | **Selon le registre**. Corpus « sections » : 1/3 (la boîte « structure minimale d'un script » du Ch.1 enseigne `read`, `if`, `while`, `case`, `for ((;;))`). Corpus « notions du chapitre » : 3/3. Le registre tranche, et la reconstruction retire cette boîte du Ch.1 (`03_GABARIT_PEDAGOGIQUE.md` B.0). |
| `declare -A` | oui (`lx-c2-e3`, `lx-c5-e2`) ; le cas `pages.js:690` n'est pas couvert (le prototype ne lit que les exercices) |
| `printf` | oui (`lx-c2-e3`, `lx-c3-e2`, `lx-c5-e3`, `lx-c6-e1`) ; `pages.js:643` non couvert |
| `ls -l`, `ln -s`, `chmod` avant leur chapitre | oui **seulement par le texte** (aucun usage dans les solutions) |
| `py-c5-e3` JSON, `b3-linux` Ch.1-2, `docker` Ch.3-4 | **NON VÉRIFIÉ** (prototype limité à `b1-linux`) |

Limites du prototype à lever : opérateurs `test` (`-gt`, `-z`…) comptés comme options (≈ 6 constats trop sévères) ; starters et indices en code non lus ; `pages.js` (projet intégrateur, examens) non lu.
Acceptation : le linter **échoue** sur les cas connus ci-dessus tant qu'ils ne sont pas corrigés, **passe à 0** sur tout chapitre `migrated`, et **reste rapport seul** (`--report`) ailleurs (D-LINT). Une copie du rapport par vague est archivée dans `STEP3_LOG/`.

## 5. Terminal simulé — brique n°1

**Existe-t-il déjà un composant ? NON** (vérifié). Seule occurrence : le commentaire `server/content/b1-linux.js:10-12` (« le terminal simulé lit le même langage que le vrai terminal »), plus un cahier des charges jamais implémenté (`prompt_creation_cours_interactif.md:673`). `b1-linux/atelier.html:96-127` n'est qu'un script Bash `read -r` sur stdin (`server/content/b1-linux/pages.js:153-210`) ; aucune entrée `shell`/`bash` dans `assets/js/execution-router.js:44-77` : les 108 exercices `shell` partent au serveur.

**Briques réutilisables** : contrat de résultat UMD `assets/js/engines/engine-interface.js:15-26,59-76` ; `worker-runner.js:36-175` (timeout 6 s, `terminate()`) ; table `BROWSER_LANGUAGES` `execution-router.js:44-77` ; chargement `code-lab.js:208-215` ; **correction côté serveur d'un moteur UMD** `server/services/execution/local-worker.js:7-9` et `local-runner.js:31-34,279-286` (ajouter un `kind` = ~3 lignes + id dans `canHandle`) ; correcteur séquentiel `server/exercises/runner.js:271-391`. Précédents de simulateurs : `asm-simulator.js` (742 l.), `sql-wasm-engine.js`.
**Limite structurelle** : le contrat de test est `stdin → stdout` ; il n'existe **aucun test par état** (système de fichiers final, répertoire courant). Il faut en ajouter un type.

**Interface minimale** (`assets/js/engines/shell-sim-engine.js`, UMD, navigateur + Node) :

```
ShellSim.execute(script, stdin, options) -> Promise<createResult + {fsState, cmdLog}>
options = { fs, user, cwd, allow: [...commandes], maxSteps: 5000, timeoutMs: 2000 }
règles  : liste blanche stricte (hors liste → "bash: x : commande introuvable", exit 127) ;
          FS en mémoire, aucune E/S réelle ; sortie déterministe (ls trié, dates figées, UID fixes) ;
          parseur minimal (pipes, > >> <, ; && ||, variables, $(...), [ ]) étendu par chapitre
test par sortie : {stdin, expected}  (inchangé)
test par état   : {fsBefore, expectFs:[{path, exists?, type?, mode?, content?, linkTo?}], expectCwd?, expectStdout?, expectCmds?}
intégration : BROWSER_LANGUAGES['shell-sim'] ; local-worker kind 'shellsim' ; languages.js id 'shell-sim'
```

**`allow` est calculé** : toutes les notions `kind: command` du registre avec `chapter <= k` (c'est ce qui rend la Décision 1 *exécutable* : une commande non enseignée est refusée par le moteur, pas seulement par le linter).

**Version 1 (Vague 0)** : uniquement les 5 commandes du Ch.1 (`whoami pwd echo uname ls`), le test par état et le mode « session guidée » (consigne affichée après chaque commande) — suffisant pour le pilote. Les extensions par cours suivent le registre :

| Famille | Cours | Commandes à enseigner puis simuler (liste brute extraite des leçons `b1-linux`, à confirmer par cours) | Vague |
|---|---|---|---|
| Linux | `b1-linux`, `linux`, `b3-linux` | `cd cp mv rm mkdir rmdir touch cat head tail ln -s find chmod chown chgrp useradd groupadd usermod …` | 1-2 |
| Git | `b1-git`, `b3-github` | `git init/add/commit/status/log/branch/merge …` (simulateur dédié, même contrat) | 3 |
| Docker | `docker` | `docker run/ps/images/build/exec …` (registre d'images fictif) | 3 |
| Cisco IOS | `b1-ccna1`, `ccna`, `b3-reseau-lan` | `enable configure terminal interface …` | 3 |

Risque : chaque famille est un petit interpréteur ; Git/Docker/IOS sont des chantiers de plusieurs jours chacun (**NON ESTIMÉ avec précision**, voir `04_PLAN_PAR_VAGUES.md`). Précaution de migration : ne jamais réutiliser l'id `shell` ; migrer exercice par exercice.
Acceptation (Vague 0) : (i) les 3 exercices terminal du Ch.1 pilote (`lx-c1-e3`, `e4`, `e7`) réussis avec leur solution **par le moteur** ; (ii) une commande hors liste est refusée avec message d'aide ; (iii) deux exécutions identiques → `fsState` et sortie strictement identiques ; (iv) test `tests/shell-sim.test.js` (Node, sans fournisseur).

## 6. Exécution distante — dépendance à Piston/Oanor

Mesuré (`_work/leak_check.js`) : **1 268 exercices = 848 `analyse` + 420 de code**. Correction toujours côté serveur (`/api/exercise/submit`).

| Langage | Nb | Correction aujourd'hui | Fournisseur distant requis ? | Local possible ? |
|---|---:|---|---|---|
| analyse | 848 | `local-runner.runAnalyse` (texte pur) | non | déjà local |
| algo (pseudo-code) | 30 | local (`runPseudoCode`) | non | déjà local |
| sql | 54 | local (`runSql`) | non | déjà local |
| shell (bash) | 108 | Piston/Oanor | **oui** | **`shell-sim`** : 6 cours × 18 (`b1-linux`, `linux`, `b1-git`, `b3-github`, `b3-linux`, `docker`) |
| python | 54 | Piston/Oanor (Skulpt côté « Exécuter ») | **oui** | Skulpt sous worker Node (à écrire) ; limites MON-001 : 31/54 échouent dans Skulpt |
| javascript | 36 | Piston/Oanor | **oui** | `vm`/worker Node sandboxé (à écrire) |
| powershell | 36 | Piston/Oanor (`pwsh` absent : tests ignorés, `exercise-solutions.test.js:67-79`) | **oui** | non réaliste |
| php 42 · c 21 · cpp 3 · java 18 · csharp 18 | 102 | Piston/Oanor | **oui** | non |

**336/420 (80 %) dépendent d'un fournisseur distant pour la correction — chiffre confirmé**. 246 en dépendent aussi pour « Exécuter ». Gain réaliste : `shell-sim` −108 ; correction locale Python/JS −90 ; reste **138** (php, c, cpp, java, csharp, powershell) qui exigeront toujours un fournisseur. Production (`PISTON_URL`, `OANOR_API_KEY`, `vercel.json:13`, `render.yaml:23`) : **NON VÉRIFIÉ**.

## 7. Bugs connus

| Bug | Cause (`fichier:ligne`) | Correctif | Test d'acceptation |
|---|---|---|---|
| `${droits:8:1}` | `server/content/b1-linux/pages.js:765` ; chaîne de 9 caractères (`:714`), « le caractère 8 (autres, écriture) » (`:723`) ; indice 8 = `x` des autres. **Même bug** : `server/content/linux/pages.js:728` | `:8:1` → `:7:1` aux deux endroits ; régénérer `b1-linux/exercices/exercices.html` et `linux/exercices/exercices.html` (`npm run courses`) | `grep -rn 'droits:8:1'` = 0 ; `npm run courses:check` vert ; la solution de référence sur `3 / fichier a rwxr-xrw- …` classe « à risque » |
| `data-stdin` pollué (`atelier.html`) | (i) valeur écrite à la main dans `server/content/<cours>/pages/accueil.js` (ex. `b3-linux/pages/accueil.js:159`, `ccna/pages/accueil.js:122`) ; (ii) chapitres : `scripts/generate-code-labs.js:157` émet `data-stdin` sans test sur `isAnalyse` (variable disponible `:110-125`) | `:157` n'émet que si `!isAnalyse` ; valeur `""` dans les `accueil.js` concernés ; garde dans `tests/exercises.test.js` | `node STEP2_PLAN/_work/stdin_scan2.js` → `atelier:pollue = 0` |
| `b1-algo/atelier.html` | Python `data-language="python"` (`:58`) | → pseudo-code (Décision 2) | smoke-code-lab sur l'atelier |
| `languages.js` | `algo`/`analyse` listés comme langages fournisseur avec faux ids (`:41-42`) ; `matchDeclared` (`:81`) les fait disparaître de `/api/execute/languages` dès que le fournisseur répond ; alias non résolus (`getLanguage` ne cherche que `id`, `:45-50`) : `bash`/`sh`/`pseudocode` refusés par `validate` (`index.js:63-66`) ; `LANGUAGE_PITFALLS` indexé `bash` (`server/exercises/index.js:184`) au lieu de `shell` | champ `engine: 'provider'\|'local'\|'text'` ; retirer `oanor` des entrées locales ; résoudre `aliases` ; clé `shell` ; `matchDeclared` ne filtre que `engine==='provider'` | `getLanguage('bash').id === 'shell'` ; algo/sql/analyse présents même quand le fournisseur répond |
| Fuite côté client (`toClient()`) | `server/exercises/index.js:105-120` | **aucune fuite de `tests`/`solution`/`hidden`** (mesuré sur 1 268). `examples[].expected` est voulu pour les 420 non-`analyse` ; pour les 848 `analyse` seul `{stdin}` part. **Résiduel** : 71 exercices dont l'exemple visible égale un test « caché » (test redondant) ; `diagnoseMismatch` (`routes/exercises.js:132-166`) donne une catégorie issue de l'attendu caché | test imposant `examples[0].expected !== tests[*].expected` ; `node STEP2_PLAN/_work/leak_check.js` → aucun `tests\|solution\|hidden` |
| EXO-006 | **l'hypothèse « pipes non échappés » ne tient pas** : les `&#124;&#124;` de la matrice sont l'échappement Markdown d'un `\|\|` dans une cellule (`04_FINDINGS_MATRIX.md:171`) ; le séparateur de variantes `\|\|` est dans `runner.js:256-261` (2 148 / 4 074 tests `analyse`) ; 0 test à variantes toutes vides ; 0 cellule HTML contenant `\|` | le vrai défaut = **starters qui valident déjà ≥ 1 test** : 15 mesurés (`analyse` 2 : `pr-c6-e2`, `vba-c4-e3` ; `algo` 6 ; `sql` 7), autres langages NON VÉRIFIÉ ; risque latent : un `expected` contenant `\|\|` serait découpé | `validateCatalogue()` (`index.js:129`) + passe « starter → runTests = 0 test validé » ; refuser tout `expected` normalisé vide |

`data-stdin` : **25** ateliers pollués selon la définition stricte de T2 (7 B2 + 18 B3 ; `cas:N` = sélecteur valide, non compté), contre 30 dans E (définition large) ; **NON TRANCHÉ**, à valider avec le propriétaire (`05`).

## 8. Progression

**L'énoncé « uniquement en localStorage » est inexact** (vérifié) : il existe un backend complet — migrations `server/migrations/006_student_progress_and_exams.sql` et `007_*` ; tables `user_chapter_progress`, `user_exercise_attempts`, `user_flashcard_leitner`, `qcm_exam_sessions`, `user_practice_exams`, `execution_quota_daily`, `preparation_progress` ; routes `GET /api/progress`, `POST /api/progress/chapter|flashcard|sync` (`server/routes/progress.js`, toutes `requireUser`) ; client `assets/js/progress-sync.js` (415 l.). Les exercices sont écrits **par le serveur** à chaque soumission (`routes/exercises.js:79,500`) ; `/sync` ne peut écrire que `last_code` (`progress.js:134-165`) : l'anti-triche exercices est déjà en place. Triche restante : `box` Leitner, scores d'examen, chapitres (SEC-001 confirmé par V1a).

**La chaîne est cassée à 3 endroits** (ARCH-003 confirmé, V1a) : (1) `progress-sync.js:210,239` émet `rd:progress-loaded` sur `document` sans bulle, le portail écoute sur `window` (`index.html:2153`) ; (2) le portail se replie sur la clé `rd-progress` (`index.html:2107`) que **personne** n'écrit ; (3) `code-lab.js` n'émet jamais `rd:exercise-attempt` (et `delight.js` écoute des événements jamais émis). Quatre clés locales non reliées : `rd:progress:v1`, `rd-progress`, `<storeKey>` (ex. `b1lx:progress`), `cours-progress-v1`/`cours-xp-v1`.

**Modèle serveur minimal recommandé : ne pas créer de table.** Durcir l'existant : `user_exercise_attempts` (PK `(user_id, exercise_id)` = idempotence ; `GREATEST` pour `best_passed`) + `first_solved_at TIMESTAMPTZ NULL` posé une fois côté serveur + `CHECK best_passed <= total_tests` ; valider `course_id` contre `server/courses.js` et `chapter_num` contre `course-config.js` (aujourd'hui aucune liste blanche, `progress.js:48,72,109`) ; client : une seule clé `rd:progress:v1`, `rd:progress-loaded` sur `window` ET `document`, `code-lab.js` émet `rd:exercise-attempt` après `/api/exercise/submit`, supprimer `rd-progress`.
**Calendrier** : réparer les ruptures 1-3 = quelques lignes ; **ne retarde pas le contenu** → à engager en Vague 0 (lot « hygiène », 1 j). Reporter : `first_solved_at`/XP et validation `courseId` (migration `010_*.sql` : `server/db.js` crée/migre au démarrage, **extra prudence**).
Acceptation : (i) connecté, résoudre `lx-c1-e1` → `GET /api/progress` renvoie `solved:true` ; (ii) après `rd:progress-loaded`, `.card__progress` non vide ; (iii) cocher « chapitre maîtrisé » → ligne `user_chapter_progress` avec `course_id = b1-linux` ; (iv) `POST /api/progress/sync` avec `solved:true` forgé → `solved` reste `false`.
*Rupture annexe (NON VÉRIFIÉ en navigateur)* : `collectLegacyCourseProgress` (`progress-sync.js:116-135`) déduit `courseId` = `b1lx:progress` au lieu de `b1-linux` pour l'historique local.
