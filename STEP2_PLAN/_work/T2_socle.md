# T2 - Socle technique : faits vérifiés (lecture seule)

Date des mesures : 2026-11-19/20. Tout est issu du code réel (Node en lecture seule). Scripts de preuve dans `STEP2_PLAN/_work/` : `lint_proto.js`, `lint_proto_output.txt`, `leak_check.js`, `stdin_scan.js`, `stdin_scan2.js`, `exo006_check.js`, `exo006_local.js`.

## 1. Terminal simulé

### 1.1 Existe-t-il ? NON
| Preuve | Fait |
|---|---|
| `server/content/b1-linux.js:10-12` | Seule occurrence dans le code : commentaire « six chapitres qui s'exercent tous en Bash : le terminal simulé lit le même langage que le vrai terminal de la salle TP ». C'est une intention de rédaction, pas un composant. |
| `prompt_creation_cours_interactif.md:673` | « Linux : terminal simulé » : un cahier des charges, jamais implémenté. |
| grep `terminal simul`, `xterm`, `fake terminal`, `shell simul` hors node_modules/dist/vendor | 2 fichiers seulement (ci-dessus). Aucun JS dans `assets/js/`, `server/`, `scripts/`, `b1-linux/`. |
| `b1-linux/atelier.html:96-127` (source `server/content/b1-linux/pages.js:153-210`) | La « simulation » = un script Bash `read -r n` + boucle, qui lit sur stdin un inventaire factice (« fichier notes.txt »). Le texte l'assume : « rien n'est vraiment écrit sur disque » (`pages.js:210`). Pas de prompt, pas de `ls`/`cd`/`chmod` réels. |
| `assets/js/execution-router.js:44-77` (`BROWSER_LANGUAGES`) | Aucune entrée `shell`/`bash`. Les 108 exercices `shell` partent au serveur (Piston/Oanor). |
| Les 18 exercices `b1-linux` | Tous `language:'shell'` ; un exercice = un script qui lit stdin et imprime ; correction par comparaison de stdout (`runner.js`). Les commandes enseignées (`chmod`, `ln -s`, `find`...) ne sont jamais exécutées : elles sont « simulées » par des `read`. |

Autres simulateurs existants (précédent de greffe) : `assets/js/engines/asm-simulator.js` (742 l., widget `data-asm-simulator`, hors code-lab, chargé par `<script defer>` dans `server/content/assembleur/chapitre1/3/4/5/6.js`) ; `pseudo-code-engine.js` (1409 l.) ; `sql-wasm-engine.js`.

### 1.2 Briques réutilisables
| Brique | Fichier:ligne | Contrat réel |
|---|---|---|
| Contrat de résultat | `assets/js/engines/engine-interface.js:15-26, 59-76` | UMD navigateur/Node. `createResult({status, stdout, stderr, compileError, exitCode, executionTime, provenance, provider, userMessage, warnings})`. Statuts : success, runtime_error, compile_error, timeout, cancelled, api_error, rate_limited, unsupported. Plafonds 50 000 car., 2000 lignes, 6 s. |
| Moteur = module UMD | `pseudo-code-engine.js:42-43, 1355` | Expose `execute(code, stdin, options)` -> résultat `createResult` (promesse ou valeur). Aucune interface formelle au-delà de cette signature. |
| Exécution en worker | `assets/js/engines/worker-runner.js:36-175` | `new WorkerRunner(workerUrl,{timeoutMs,providerName}).run({code,stdin,language,options})` ; message `{type:'EXECUTE',code,stdin,options}` -> le worker répond `{type:'DONE',result}` ; timeout 6 s -> statut timeout (exit 124) ; `terminate()` -> cancelled (130). Exemple : `sql-worker.js` (38 l.) fait `importScripts(engine-interface, sql-wasm-engine)` puis `self.SqlWasmEngine.execute`. |
| Choix du moteur navigateur | `assets/js/execution-router.js:44-77` (table `BROWSER_LANGUAGES` : `type` = worker / pseudo / sql) ; `execute()` l. 130-215 : si langage dans la table -> local, sinon `ServerEngine` (`/api/execute`) ; `supportsBrowser()` l. 87 ; `getProvenanceInfo()` l. 97 (badge Navigateur/Serveur). |
| Chargement côté page | `assets/js/code-lab.js:208-215` (`loadRouter` enchaîne `loadScript` de chaque moteur) ; `code-lab.js:1600-1630` (`Lab.run` -> `router.execute(self.language, code, stdinEl.value)`). Repli si routeur indisponible : `code-lab.js:217-260`. |
| Correction serveur d'un moteur « navigateur » | `server/services/execution/local-worker.js:7-9` : `kind==='sql' ? require(sql-wasm-engine) : require(pseudo-code-engine)` ; `local-runner.js:31-34` (`canHandle` = analyse/algo/sql) et `:279-286` (`run`). Les moteurs UMD tournent donc aussi en Node (worker_threads, timeout 2500 ms). Greffer un `shell-sim` = ajouter un `kind` ici (3 lignes) + un id dans `canHandle`. |
| Soumission | `assets/js/code-lab.js:1743` : `POST /api/exercise/submit {exerciseId, code}` ; le client ne corrige JAMAIS. `server/routes/exercises.js:215-320` (`publicFeedback`), `:480-510` (reveal). |
| Correcteur séquentiel | `server/exercises/runner.js:271-391` (`runTests`) : `tests.slice(0, MAX_TESTS=7)`, un `execute({language, code, stdin})` par test, arrêt au 1er échec (`wrong_output`/compile/runtime), `verifyFirstExample` ajoute l'exemple affiché en dernier test, `requiredShebang` vérifie la ligne 1. |
| Formats de test | `{label, stdin, expected, hint?, mode:'exact'|comparator:'exact'|'fraction_reduite', tolerance?}` ; `matchOutputs` (`runner.js:189-247`) : normalisation `normalizeOutput`, JSON structuré, tolérance numérique ; `analyse` : `expected` à variantes séparées par `||` (l. 256-261), normalisations libres (`matchAnalyseVariant` l. 151-). |
| `analyse` | `local-runner.js:174-270` `runAnalyse(code, stdin)` : stdin = sélecteur (`cas:N`, `critere:x`, `cle:x`, `ligne:N`, `lignes:a-b`) ; extrait la section/ligne de la réponse de l'élève, puis `matchOutputs`. Aucun processus : pur texte. |
| Whitelist langage | `server/services/execution/languages.js:20-43` (cf. 3c). |

Limite structurelle : le contrat de test est `stdin -> stdout`. Il n'existe AUCUN test « par état » (FS final, droits, variables). Un moteur shell simulé exige donc d'ajouter un type de test.

### 1.3 Interface minimale proposée (moteur `shell-sim`, UMD, ≤25 l.)
```
// assets/js/engines/shell-sim-engine.js  (navigateur + Node, mêmes règles que pseudo-code-engine)
ShellSim.execute(script, stdin, options) -> Promise<createResult>
  options = {
    fs: { "/home/user": {type:"dir",mode:"755",owner:"user"}, "/home/user/a.txt":{type:"file",mode:"644",content:"..."} },
    user: {name:"user", uid:1000, gid:1000}, cwd: "/home/user",
    allow: ["ls","cd","pwd","cat","echo","mkdir","touch","cp","mv","rm","rmdir","ln","chmod","find","head","tail","wc","grep","sort"],
    maxSteps: 5000, timeoutMs: 2000
  }
Résultat : createResult(...) + champ ajouté { fsState: <snapshot JSON déterministe>, cmdLog: [...] }
Règles : liste blanche stricte (commande hors liste -> "bash: x : commande introuvable", exit 127) ;
  FS en mémoire, aucune E/S réelle ; sortie déterministe (ls trié, dates figées, UID fixes) ;
  parseur Bash minimal : pipes, > >> <, ; && ||, variables, $(...), if/for/while, [ ], read.
Test « par sortie » : inchangé {stdin, expected}.
Test « par état » (nouveau) : { fsBefore, expectFs: [{path, exists?, type?, mode?, content?, linkTo?}], expectCwd?, expectStdout? }
  -> runner.js : après execute, comparer result.fsState aux assertions (un seul ajout à matchOutputs/runTests).
Intégration : BROWSER_LANGUAGES['shell-sim'] = {type:'shellsim'} ; local-worker.js kind 'shellsim' ;
  languages.js : entrée id 'shell-sim' (Bash simulé, sans appel fournisseur) ; Monaco = 'shell'.
```
Précaution : ne pas réutiliser l'id `shell` (108 exercices dépendent de Piston et du vrai Bash) ; ajouter un nouvel id et migrer exercice par exercice.

### 1.4 Commandes réellement enseignées par chapitre (b1-linux, sections de leçon, extraction brute `lint_proto.js --vocab`, blocs `<code>`/`<pre><code>`)
Note : `chapitres-1-3.js` = Ch.1, 2, 3 ; `chapitres-4-6.js` = Ch.4, 5, 6. Le Ch.1 contient en plus la boîte « Avant les ateliers : la structure minimale d'un script Bash » (section 7).
| Ch. | Titre | Commandes / options vues en code | Constructions Bash vues en code |
|---|---|---|---|
| 1 | Système GNU/Linux | echo, ls, mkdir, pwd, touch, read(-r), test/[ ], bash, gcc (prose) | read, if, while, case, for ((;;)), arithmétique ((..)), tableau indexé `t=( )`, `${#v}`, `${v:o:l}` |
| 2 | Arborescence, FS | df (-h), du (-ks), mount, umount, fdisk ; noms de FS : ext2, ext3, ext4, reiserfs, xfs, vfat ; périphériques hda, sda | local |
| 3 | Commandes de base | basename, cat, cd, cp, echo, find (-name, -type), head, ln (-s), ls (-a), man, mkdir, more, mv, passwd, pwd, read -r, rm, rmdir, tail, touch ; chmod seulement en prose | `${v##*/}` `${v%%:*}` `${v#*:}`, `IFS=`, `<<<`, `$((10#$n))`, redirections `>` `>>` |
| 4 | Partitions, droits d'installation | apt, df -h, du, lsblk, su, sudo, swapon ; vim (prose) | (aucune) |
| 5 | Utilisateurs et groupes | du, groupadd, groupdel, passwd, useradd, userdel, usermod (-d, -l, -m), users, w, who, whoami | (aucune) |
| 6 | Droits d'accès (TP2) | chgrp (-R), chmod (-R), chown (-R), echo, ls (-l, -Rl), read -r, type, `[ ] -ge` | arithmétique, case, for ((;;)), if, while |
Bruit connu de l'extraction (non filtré) : mots français/valeurs dans les blocs (Awa, Bonjour, noyau, fichier1...). Les sous-commandes et options hors code (prose) ne sont pas comptées.

## 2. Registre `notions.json` et linter « le cours dicte l'exercice »

### 2.1 État existant utile
| Fait | Preuve |
|---|---|
| Chaque chapitre porte déjà un champ libre `notions` (8-9 chaînes) | `server/content/b1-linux/chapitres-1-3.js` champ `notions` (ex. Ch.1 : « système d'exploitation, UNIX, GNU, GPL, copyleft, liberté 0-1-2-3, noyau, distribution, shell »), normalisé à 8 par `scripts/course-kit.js:1026-1048` et rendu « Les 8 notions à connaître » (l. 1110). Aucun ne couvre `read`, `for`, `if`, `[ ]` au Ch.1 : lues strictement, les 3 exercices Ch.1 sont hors notions. |
| `scripts/notions-cards-extra.json` existe (lu par `course-kit.js:684`) | précédent de JSON de données dans `scripts/`. |

### 2.2 Schéma proposé
Emplacement : `server/content/<course>/notions.json` (un fichier par cours, versionné avec le contenu ; lu par le générateur et par le linter, jamais servi au navigateur). Alternative : `server/content/notions/<course>.json`.
```json
{ "course": "b1-linux", "lang": "bash", "version": 1,
  "notions": [
    { "id": "bash.read",        "kind": "command",   "match": ["read", "read -r"], "chapter": 1, "taught": "section 'structure minimale d'un script'" },
    { "id": "bash.if",          "kind": "construct", "match": ["if", "[ ]", "test"], "chapter": 1 },
    { "id": "bash.for-c",       "kind": "construct", "match": ["for ((;;))"], "chapter": 1 },
    { "id": "bash.substr",      "kind": "construct", "match": ["${v:o:l}"], "chapter": 1 },
    { "id": "fs.pwd",           "kind": "command",   "match": ["pwd", "ls", "mkdir", "touch"], "chapter": 1 },
    { "id": "fs.df",            "kind": "command",   "match": ["df", "df -h", "du", "du -ks"], "chapter": 2 },
    { "id": "link.ln-s",        "kind": "command",   "match": ["ln", "ln -s"], "chapter": 3 },
    { "id": "perm.chmod",       "kind": "command",   "match": ["chmod", "chown", "chgrp", "ls -l"], "chapter": 6 }
  ],
  "exceptions": [ { "exercise": "lx-c2-e3", "item": "printf", "reason": "formatage de sortie imposé par le test, expliqué dans l'énoncé", "approvedBy": "relecteur", "expires": "2027-03-01" } ]
}
```
Champs : `id` stable ; `kind` ∈ command | option | construct | concept ; `match` = jetons détectables ; `chapter` = première introduction (source de vérité unique, remplace les 8 notions libres) ; le chapitre peut aussi lister `notions: [id...]` pour l'affichage.

### 2.3 Extraction par langage
| Langage | Éléments extraits (consigne, starter, solution, indices) | Outil |
|---|---|---|
| bash (`shell`) | 1er mot de chaque commande simple (après `\|`, `;`, `&&`, `$(...)`, mots-clés `then/do`), options accolées, constructions par regex (`declare -A`, `${v:o:l}`, `[[ ]]`, `for ((`, `<<<`, `${!t[@]}`, fonctions) ; commentaires retirés ; fonctions définies dans la solution ignorées | tokenizer maison (prototype ci-dessous) |
| python | modules `import`, builtins appelés, méthodes `.xxx(`, mots-clés (`def`, `for`, `try`, `lambda`, comprehension) | `ast` via python3 en sous-processus (lecture) ou regex ; Skulpt non requis |
| php | fonctions natives `\w+\(`, `class`, `->`, `namespace` | `token_get_all` (binaire `tools/php-cli/`) ou regex |
| js | identifiants appelés, mots-clés, API (`readline`, `.map`, `=>`) | `acorn`/`node --check` ou regex |
| sql | mots-clés (`SELECT`, `JOIN`, `GROUP BY`, `HAVING`, sous-requête, `CREATE TABLE`) | regex insensible casse sur la solution |
| pseudo-code | mots-clés français (`Pour`, `TantQue`, `Répéter`, `Fonction`, `Tableau`) | regex sur le dialecte (`pseudo-code-engine.js:1-30` liste le dialecte) |
| texte (`analyse`) | termes entre `<code>` / `**`, formules, sigles de la consigne ; comparaison avec `notions` + lexique du chapitre | liste fermée de termes par cours ; pas d'analyse syntaxique |
Règle d'acceptation : pour un exercice du chapitre `k`, tout élément extrait de la solution, du starter, de la consigne `<code>` et des indices doit avoir `notion.chapter <= k`. Sinon : constat « notion hors cours » (avec chapitre où elle est enseignée, ou « jamais »).
Faux positifs : (a) mots français ambigus (`du`, `type`, `file`, `test`, `date`) : lecture limitée aux spans `<code>`/backticks et à une liste fermée de commandes en prose ; (b) variables et noms de fonctions utilisateur : exclus (affectations, `for x in`, fonctions définies localement) ; (c) valeurs littérales (noms de fichiers, nombres) : ignorées ; (d) éléments de l'énoncé de test (`stdin`) : ignorés.
Exceptions : section `exceptions` du JSON (exercice + élément + raison + date d'expiration + approbateur) ; le linter échoue si une exception est expirée, si elle ne correspond plus à rien, ou si `reason` est vide.

### 2.4 Faisabilité : prototype `lint_proto.js` (b1-linux, sortie réelle dans `lint_proto_output.txt`)
Corpus : vocabulaire de code des `sections` des Ch.<=k (lenient : inclut la boîte « structure minimale d'un script Bash » du Ch.1). Commande : `node STEP2_PLAN/_work/lint_proto.js`.
| Mesure | Résultat réel |
|---|---|
| Exercices analysés | 18 |
| Signalés sur la SOLUTION (commande/option/construction hors leçons <= chapitre) | **13 / 18** |
| Signalés sur le TEXTE (consigne, objectif, indices, takeaway) | 4 (lx-c2-e1, lx-c2-e2, lx-c2-e3, lx-c4-e1) |
| Union solution + texte | **14 / 18** |
| OK : lx-c1-e1, lx-c1-e2, lx-c2-e1 (solution), lx-c4-e3, lx-c6-e2 | 5 sans constat sur la solution |
Cas connus :
| Cas attendu | Sort-il ? |
|---|---|
| Exercice Bash au Ch.1 | **Partiellement.** Sur le corpus « sections » : 1/3 (lx-c1-e3 : `for x in` jamais vu) car le Ch.1 contient la boîte de « premier script » (read, if, while, case, for ((;;))). Sur le corpus « `notions` du chapitre » : 3/3 (aucune notion Bash au Ch.1). Décision de conception : le registre `notions.json` doit trancher (le langage Bash est-il introduit au Ch.1 ou non). |
| `declare -A` | **Oui** : lx-c2-e3 et lx-c5-e2, « jamais vu » dans les leçons. Le 3e constat prévu (page `pages.js:690`) est la solution du projet intégrateur : le prototype ne lit que les exercices, à étendre. |
| `printf` | **Oui** : lx-c2-e3, lx-c3-e2, lx-c5-e3, lx-c6-e1, « jamais vu ». (`pages.js:643` hors périmètre du prototype.) |
| `ls -l` avant Ch.6 | **Oui** (texte) : lx-c2-e1 (brief, goal, takeaway), lx-c2-e2 (brief), lx-c4-e1 (brief, goal) ; vu seulement au Ch.6. |
| `ln -s` avant Ch.3 | **Oui** (texte) : lx-c2-e3 (brief) ; vu au Ch.3. |
| `chmod` avant Ch.6 | **Oui** (texte) : lx-c2-e2 (goal) ; en prose au Ch.3, enseigné en code au Ch.6. Aucun usage de chmod/ls -l/ln dans les SOLUTIONS : ces cas ne sortent que par le balayage du texte. |
Limites du prototype : opérateurs `test` (`-gt`, `-lt`, `-ge`, `-z`, `-n`) comptés comme options de `test/[ ]` (6 constats probablement trop sévères) ; pas de lecture des starters/indices en code ; 1 faux positif français (`du`) corrigé en cours de route ; les pages `pages.js` (projet intégrateur, examens) ne sont pas lues.

## 3. Bugs connus

### 3a. `${droits:8:1}` (CONFIRMÉ)
| Élément | Fait |
|---|---|
| `server/content/b1-linux/pages.js:765` | `if [ "${droits:8:1}" = "w" ]; then`. Ligne 714 : « droits sont neuf caractères type `rwxr-x---` ». Ligne 723 : « le caractère 8 (autres, écriture) vaut w » (8e caractère = indice 7). |
| Preuve Bash | `d="rwxr-xrw-"; ${#d}=9 ; ${d:7:1}=w ; ${d:8:1}=-`. Index 8 = « autres : exécution » : le test sert x et non w. |
| Correctif | `pages.js:765` : `${droits:8:1}` -> `${droits:7:1}`. Même bug dans le cours B2 : `server/content/linux/pages.js:728`. Pages générées à régénérer : `b1-linux/exercices/exercices.html`, `linux/exercices/exercices.html` (`npm run courses`). |
| Test d'acceptation | `grep -rn 'droits:8:1'` hors node_modules/dist = 0 ; `npm run courses:check` vert ; exécuter la solution de référence avec `3\nfichier a rwxr-xrw-\n...` et vérifier la ligne « a risque ». |

### 3b. `data-stdin` pollué (compte exact, `stdin_scan.js`, `stdin_scan2.js`)
Définition retenue (NON VÉRIFIÉ si c'est celle du propriétaire) : pour `data-language="analyse"`, `data-stdin` n'a de sens que comme sélecteur (`cas:N`...) car la zone stdin est masquée (`code-lab.js:601-602, 1569`) et il n'y a pas de bouton Exécuter (`:685`). Toute autre valeur = pollution.
| Périmètre | Pollué | Détail |
|---|---|---|
| `atelier.html` B1 (23 cours à atelier) | **0** | 17 analyse : `data-stdin=""` ; b1-algebre, b1-stats sans attribut ; b1-python/c-cpp/php/algo/sql : stdin d'exemple valide pour un vrai langage. |
| `atelier.html` B2 | **7** | Cyber securite B2 (`Secr3t_P@ssw0rd2026`), assembleur (`TEST-ASM`), ccna, droit (`600000000`), erp-si, ingenierie-besoin, masterclass-apprendre. (RD-RO et probabilites = `cas:1`, valide ; infographie/uiux/uml sans attribut.) |
| `atelier.html` B3 | **18** | agile, anglais, cloud-azure, cloud-computing, cryptographie, devops, document-technique, etude-quantitative, firewall, google-cloud, hacking, pfsense, reseau-lan, supervision, veille, virtualisation, voip, windows-server. |
| Total ateliers analyse pollués | **25** (+ 2 sélecteurs valides, 20 vides) | |
| `b1-algo/atelier.html:58-61` | 0 | `data-language="python"`, stdin `5\n5\n2\n8\n1\n9` : valide (le cours « algo » a un atelier Python). |
| `epreuves/` | **0** | aucun `data-stdin` (fichier `epreuves/index.html` : 8 `data-language` de filtre). |
| Labs de chapitre (analyse) | **848** | chaque exercice analyse reçoit `data-stdin` = stdin du 1er exemple. |
Origine : (i) ateliers : valeur écrite à la main dans `server/content/<cours>/pages/accueil.js` (ex. `b3-linux/pages/accueil.js:159`, `ccna/pages/accueil.js:122`, `cyber-securite-b2/pages/accueil.js:156`) ou `server/content/<cours>/pages.js` (B1 : `data-stdin=""`, ex. `b1-linux/pages.js:157`) : copie d'un gabarit de lab « code » ; (ii) chapitres : `scripts/generate-code-labs.js:157` `'     data-stdin="' + escAttr(example.stdin) + '">'` sans test sur `isAnalyse` (la variable existe déjà l. 110-125).
Correctif (<=6 l.) : `generate-code-labs.js:157` -> émettre `data-stdin` seulement si `!isAnalyse` ; dans les `accueil.js` des 25 cours, remplacer la valeur par `""` ; garde dans `tests/exercises.test.js` : tout `data-language="analyse"` doit avoir `data-stdin` vide ou sélecteur.
Test : `node STEP2_PLAN/_work/stdin_scan2.js` -> `atelier:pollue` = 0 et `other:pollue` = 0.

### 3c. `server/services/execution/languages.js`
| Problème | Ligne | Effet |
|---|---|---|
| `algo` et `analyse` dans la liste blanche FOURNISSEUR avec un faux id fournisseur (`oanor:'algo'`, `oanor:'analyse'`) | 41-42 | Ces langages ne sont jamais envoyés à Piston/Oanor (`localRunner.canHandle` les intercepte, `index.js:387`) : donnée fausse/trompeuse ; `PISTON_LANG_MAP` (`piston.js:92-97`) n'a ni algo ni analyse. |
| `matchDeclared` ne garde que ce que le fournisseur annonce | 81 | Dès que `/v1/languages` répond, `algo`, `analyse`, `sql` (si non annoncé) DISPARAISSENT de `/api/execute/languages` ; ils n'y figurent qu'en repli statique (`listLanguages`, `:58-61`, qui ne filtre que `analyse`, donc `algo` est annoncé comme langage « serveur »). |
| Alias non résolus : `getLanguage` ne cherche que `id` (`BY_ID`, l. 45-50) | 38, 41, 45-50 | `bash`, `sh`, `pseudocode`, `pseudo-code` sont refusés par `validate` (`index.js:63-66`) alors que `local-runner.js:9` et `piston.js:92-94` les acceptent. |
| Shell = id `shell`, libellé « Bash », `oanor:'bash'` | 38 | Les exercices disent `shell` (108) mais `LANGUAGE_PITFALLS` (`server/exercises/index.js:184`) est indexé `bash` : le conseil « Bash » du `takeaway` automatique ne s'applique à aucun exercice `shell`. |
| Aucun id pour pseudo-code **simulé** ni shell simulé ; pas de champ `engine` (`browser`/`server`/`local`) | 20-43 | La table sait « quel id », pas « quel moteur » : la vérité est dupliquée dans `execution-router.js:44-77` et `local-runner.js:9-11`. |
Correctif : ajouter `engine: 'provider'|'local'|'text'` à chaque entrée ; retirer `oanor` des entrées locales ; faire résoudre `aliases` par `getLanguage` ; clé `shell` dans `LANGUAGE_PITFALLS` ; matchDeclared ne filtre que `engine==='provider'`.
Test : `getLanguage('bash').id === 'shell'` ; `/api/execute/languages` contient algo/sql/analyse même avec fournisseur répondant ; `tests` existants verts.

### 3d. Fuite de la réponse attendue côté client (`leak_check.js`)
Résultat réel sur les 1268 exercices (69 cours) :
| Test | Résultat |
|---|---|
| Clés renvoyées par `toClient()` | `id, course, chapter, level, title, goal, brief, starter, language, hints, examples` : pas de `tests`, `solution`, `hidden`, `takeaway`. 0 fuite de ces champs. |
| `examples[].expected` | Présent pour **420** exercices non-analyse (+1 deuxième exemple) : c'est la sortie de l'exemple VISIBLE (voulu). Pour les 848 `analyse` : `toClient` ne garde que `{stdin}` (`index.js:113-116`) : **0** `expected` côté client. |
| Exemple visible identique à un test caché | **71** exercices dont l'`expected` de l'exemple égale celui d'un test caché : ce test n'est pas réellement caché. Pas une fuite de code, mais un test redondant (à diversifier). |
| Retour de `/api/exercise/submit` | `publicFeedback` (`routes/exercises.js:215-320`) : pour un test caché, ni `expected` ni `stdin` (redaction `redactHiddenSecrets` l. 120-131) ; `expected` renvoyé seulement pour l'exemple affiché (l. 299-300, 316). `analyse` : `actual` seulement. |
| Reveal | `routes/exercises.js:488-510` renvoie `solution` après `solution_revealed` : voulu. |
Conclusion : pas de fuite des tests/solutions par `toClient`. Risque résiduel : `diagnoseMismatch` (l. 132-166) renvoie une catégorie construite à partir de l'attendu caché (indice faible) ; 71 doublons exemple/test.
Test d'acceptation : `node STEP2_PLAN/_work/leak_check.js` -> `leaks by kind` ne contient aucun `tests|solution|hidden` ; ajouter un test qui impose `examples[0].expected !== tests[*].expected`.

### 3e. EXO-006 (pipes non échappés) : l'hypothèse ne tient pas
| Fait | Preuve |
|---|---|
| L'ID `EXO-006` de `AUDIT_PLATFORM/04_FINDINGS_MATRIX.md:171` ne concerne PAS le rendu des pipes : starters validant des tests à vide, variante vide `\|\|;\|\|` (`runner.js:131` dans l'état audité), variables omises, 54/108 starters `shell` piégés par `input_data="$(cat)"`. Les `&#124;&#124;` de la matrice sont l'échappement Markdown de `\|\|` dans une cellule de tableau, pas un bug produit. | matrice l. 171 ; `exercises/ASSESSMENT_FAIRNESS.md:25-67` |
| `runner.js` a changé depuis l'audit : la ligne 131 est dans `cleanAnalyse` ; le séparateur de variantes est `expected.split('||')` (`runner.js:256-261`) | lecture |
| `||` comme séparateur de variantes : présent dans **2148 / 4074** tests `analyse` ; 0 test dont toutes les variantes sont vides (`exo006_check.js`) : plus de test acceptant la réponse vide par ce biais | script |
| Cellules `<td>/<th>` des énoncés contenant `\|` : **0** ; rendu HTML des énoncés : `scripts/generate-code-labs.js:59-81` (`escText`, `richHtml`, `renderHint`) échappe `&<>` | script |
| Risque réel : un `expected` légitime contenant `||` (commande Bash `a \|\| b`) serait découpé en variantes (valeur acceptée = chacune des moitiés). Non observé dans les données. | `runner.js:256` |
| Starters qui valident déjà >=1 test, mesurés maintenant | analyse **2** (`pr-c6-e2` 1/6, `vba-c4-e3` 1/5 ; 0 au test 1 sauf 1 cas) ; algo **6** (`algo-c3-e1`, `algo-c7-e1`, `algo-c7-e2`, `algo-c7-e3`, `algo-c10-e1` 3/7, `algo-c10-e3`) ; sql **7** (`sq-c1-e3`, `sq-c3-e2`, `sq-c5-e1`, `sq-c6-e3`, `sql2-c3-e3` 2/4, `sql3-c1-e2`, `sql3-c5-e2`) = **15** (confirme le « 15 » de l'audit, mais la répartition par langage diffère). Python/JS/shell/C/PHP/Java/PowerShell/C#: NON VÉRIFIÉ (pas de fournisseur d'exécution). |
Correctif (<=6 l.) : (1) `matchOutputs` : refuser tout test dont l'`expected` normalisé est vide, et exiger au moins un test échoué pour le starter dans le linter de catalogue (`validateCatalogue`, `index.js:129`) ; (2) échapper un `||` littéral par `\|\|` dans `expected` ou changer de séparateur ; (3) les 15 starters : rendre le test 1 non trivial.
Test : `validateCatalogue()` + une passe `starter -> runTests` qui doit renvoyer 0 test validé pour chaque exercice (script `exo006_check.js` + `exo006_local.js` à intégrer).

## 4. Exécution : comptes par moteur (`leak_check.js`)
Registre : `server/exercises/index.js` (1268 exercices, 69 cours dont `b1-vb-excel`, absent du texte d'AGENTS.md). Correction : toujours côté serveur (`/api/exercise/submit`).
| Langage | Nb | Bouton « Exécuter » | Correction (`execute()` -> `index.js:387-411`) | Fournisseur requis | Local possible ? |
|---|---|---|---|---|---|
| analyse | 848 | aucun | `local-runner.runAnalyse` (texte pur) | non | déjà local |
| python | 54 | navigateur (Skulpt, `skulpt-worker.js`) | Piston/Oanor (`local-runner.runPython` = 503) | **oui** | Skulpt sous worker Node possible (à écrire) |
| javascript | 36 | navigateur (`javascript-worker.js`) | Piston/Oanor (`runJavaScript` = 503) | **oui** | `vm`/worker Node avec sandbox (à écrire) |
| algo (pseudo-code) | 30 | navigateur | local (`runPseudoCode`) | non | déjà local |
| sql | 54 | navigateur (sql.js WASM) | local (`runSql`, worker) | non | déjà local |
| shell (bash) | 108 | serveur | Piston/Oanor | **oui** | **shell simulé** (cf. 1.3) : 6 cours x 18 : b1-linux, linux, b1-git, b3-github, b3-linux, docker |
| powershell | 36 | serveur | Piston/Oanor | **oui** | non réaliste (simulateur PowerShell) |
| php | 42 | serveur | Piston/Oanor | **oui** | non (binaire `tools/php-cli/` côté serveur seulement) |
| c | 21 | serveur | Piston/Oanor | **oui** | non |
| cpp | 3 | serveur | Piston/Oanor | **oui** | non |
| java | 18 | serveur | Piston/Oanor | **oui** | non |
| csharp | 18 | serveur | Piston/Oanor | **oui** | non |
| **Total** | **1268** | | | | |
Synthèse :
- Non-analyse : **420** exercices de code (1268 - 848).
- Sans fournisseur distant (analyse exclu) : algo 30 + sql 54 = **84** corrigeables localement.
- Dépendants d'un fournisseur distant pour la CORRECTION : **336 / 420 (80 %)** = python 54 + js 36 + shell 108 + powershell 36 + php 42 + c 21 + cpp 3 + java 18 + csharp 18. **Le chiffre 336 / 420 est confirmé.**
- Dépendants d'un fournisseur pour le simple « Exécuter » (aucun moteur navigateur) : **246** (336 - 54 python - 36 JS), car Python et JS s'exécutent déjà dans le navigateur mais sont corrigés à distance.
- Gain par moteur local : shell simulé -108 (>= 54 si les starters `$(cat)` restent), Skulpt/JS en correction locale -90 ; reste 138 (php, c, cpp, java, csharp, powershell) qui exigeront toujours un fournisseur.
Environnement : `PISTON_URL` / `OANOR_API_KEY` absents -> `execute()` lève `not_configured` (`index.js:407-411`) -> 503. NON VÉRIFIÉ : configuration de production (`vercel.json:13`, `render.yaml:23` cités par l'audit, non relus).

## 5. Progression : état réel
### 5.1 L'énoncé du propriétaire est inexact
La progression n'est PAS « uniquement en localStorage » : il existe un backend complet et utilisé pour les exercices.
| Couche | Fait |
|---|---|
| Tables (migration `server/migrations/006_student_progress_and_exams.sql`, `007_...`) | `user_chapter_progress (user_id, course_id, chapter_num, mastery_checked, updated_at, PK triple)` ; `user_exercise_attempts (user_id, exercise_id, attempts_count, solved, best_passed, total_tests, last_code, solution_revealed, updated_at, PK (user_id, exercise_id))` ; `user_flashcard_leitner (user_id, course_id, card_hash, box, next_review_at, PK triple)` ; `qcm_exam_sessions` ; `execution_quota_daily` ; `user_practice_exams` (007) ; `preparation_progress` (section Préparation Web, `db.js:287-417`). |
| Endpoints (`server/routes/progress.js`) | `GET /api/progress[?course=]` (résumé : chapitres, exercices, Leitner, examens), `POST /api/progress/chapter`, `/flashcard`, `/sync`. Tous derrière `requireUser`. |
| Écriture serveur d'un exercice | `server/routes/exercises.js:79, 500` -> `db.upsertExerciseAttempt` à chaque soumission/reveal : `solved`, `best_passed`, `attempts_count` calculés par le SERVEUR. `/api/progress/sync` ne peut écrire que `last_code` (brouillon), jamais `solved` (`progress.js:134-165`). Anti-triche exercices : déjà en place. |
| Client | `assets/js/progress-sync.js` (415 l., injecté sur toutes les pages par `server.js:159`, `scripts/build.js:38`) : clé `rd:progress:v1` (l. 17) ; écoute `rd:chapter-mastery`, `rd:flashcard-review`, `rd:exercise-attempt`, `rd:exam-completed` (l. 367-370) ; POST si connecté. |

### 5.2 Clés localStorage (4 systèmes, non reliés)
| Clé | Écrit par | Lu par |
|---|---|---|
| `rd:progress:v1` | `progress-sync.js:17, 38` | `progress-sync.js` seul |
| `rd-progress` | **personne** (grep : aucun `setItem`) | `index.html:2107` (portail « Reprendre ») |
| `<storeKey>` ex. `b1lx:progress` (`server/content/b1-linux.js:36`, injecté `course-kit.js:339`) -> `{ch1:{done:true}}` | `assets/js/cours.js:436-439, 452-457` (case « chapitre maîtrisé ») | `cours.js` ; ramassé par `progress-sync.js:116-135` |
| `cours-progress-v1` | `assets/js/progress.js:13` | `progress.js` (API globale, usage non vérifié) |
| `cours-xp-v1` | `assets/js/delight.js:20` | `delight.js` |
| brouillons / tentative de lab | `code-lab.js:525, 541, 1140-1158` | `code-lab.js` |

### 5.3 La chaîne est-elle cassée aujourd'hui ? OUI, à 3 endroits (vérifiés)
| # | Rupture | Preuve | Effet |
|---|---|---|---|
| 1 | Événement et écouteur sur des cibles différentes : `progress-sync.js:210, 239` fait `document.dispatchEvent(new CustomEvent('rd:progress-loaded', ...))` (bulles = false par défaut) ; le portail écoute `window.addEventListener('rd:progress-loaded', ...)` (`index.html:2153`) | lecture | l'événement n'atteint jamais `window` : le portail ne reçoit jamais le résumé serveur |
| 2 | Repli du portail sur `rd-progress` (`index.html:2107`), clé que personne n'écrit | grep | `rdProgress = null` -> la carte « Reprendre » et les barres restent vides |
| 3 | `code-lab.js` n'émet jamais `rd:exercise-attempt` (aucune occurrence de `rd:` dans le fichier) ; `delight.js` écoute des événements que personne n'envoie | grep | côté client : pas de progression d'exercice localement ; côté serveur la ligne est quand même écrite par `/api/exercise/submit` pour un utilisateur connecté (donc seul le visiteur anonyme perd ses exercices) |
Rupture annexe (4) : `collectLegacyCourseProgress` (`progress-sync.js:116-135`) déduit le `courseId` par `key.replace(/_progress$|^revi_progress_/, '')` ; la clé réelle est `b1lx:progress` (séparateur `:`), donc `courseId` devient `b1lx:progress` (au lieu de `b1-linux`) pour la migration des cases cochées. Écrit via `cours.js` l'événement `rd:chapter-mastery` porte, lui, le bon `courseId` (`getCourseId()` = 1er segment d'URL, `cours.js:287-293`) : le flux en direct fonctionne, la reprise de l'historique local non. NON VÉRIFIÉ en navigateur (analyse de code seulement).
Autres risques : `courseId` accepté sans liste blanche ni longueur (`progress.js:48, 72, 109`) ; `exerciseId` du sync non validé contre le registre (lignes brouillon pour des ids inexistants).

### 5.4 Modèle serveur minimal recommandé
Ne pas créer de table : l'existant couvre le besoin ; seulement durcir.
| Besoin | Décision |
|---|---|
| Exercice | `user_exercise_attempts` suffit (PK `(user_id, exercise_id)` = idempotence ; `GREATEST` pour `best_passed`, `solved = solved OR new`). Ajouter : `first_solved_at TIMESTAMPTZ NULL` (posé une seule fois côté serveur), `course_id` dérivé du registre à l'écriture (pour les agrégats), CHECK `best_passed <= total_tests`. |
| Chapitre | `user_chapter_progress` inchangé (auto-évaluation par case : pas sensible à la triche) ; valider `course_id` contre `server/courses.js` et `chapter_num` <= nb de chapitres de `course-config.js`. |
| Anti-triche score | Score/XP dérivé uniquement de `solved`, `best_passed`, `solution_revealed` écrits par `/api/exercise/submit` ; ne jamais accepter ces champs du client (déjà le cas) ; tout XP calculé côté serveur à partir de `first_solved_at` (pas de `+= n` répétable). |
| Idempotence | rejouer `/api/progress/sync` ne change rien (upserts commutatifs) ; ajouter une clé `Idempotency-Key` seulement si on ajoute du score cumulatif. |
| Client | Une seule clé locale (`rd:progress:v1`), un seul événement (`rd:progress-loaded` sur `window` ET `document`, ou `bubbles:true`), `code-lab.js` émet `rd:exercise-attempt` après réponse de `/api/exercise/submit` ; supprimer la lecture de `rd-progress`. |
Test d'acceptation : (i) connecté : résoudre `lx-c1-e1` -> `GET /api/progress` renvoie `solved:true` ; (ii) portail : après `rd:progress-loaded`, `.card__progress` non vide ; (iii) cocher « chapitre maîtrisé » -> ligne `user_chapter_progress` avec `course_id = b1-linux` ; (iv) POST `/api/progress/sync` avec `solved:true` forgé -> `solved` reste `false`.

### 5.5 Recommandation de calendrier
Corriger les ruptures 1-3 est un travail de quelques lignes (événement, clé, émission depuis `code-lab.js`) et ne dépend ni du contenu ni du moteur : l'engager à l'étape 3 ne retarde PAS le contenu, à condition de ne PAS ajouter de nouvelle table ni de gamification serveur à ce stade. Reporter : `first_solved_at`/XP, validation de `courseId` (peut suivre). Condition : ne pas toucher au schéma sans migration `010_*.sql` (cf. `db.js` crée/migre au démarrage : extra prudence).
