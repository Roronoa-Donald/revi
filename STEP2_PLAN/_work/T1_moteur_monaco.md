# T1 — Moteur pseudo-code, Monaco, catalogue b1-algo (diagnostic, lecture seule)

Livrables : `pseudo_fixtures.json` (17 programmes), `run_pseudo_fixtures.js` (runner, `node run_pseudo_fixtures.js`),
`gen_fixtures.js` (génère le JSON), `monarch_rules_probe.js` (sonde des regex Monarch actuelles).
Moteur chargé tel quel par `require` (comme `tests/execution-engines.test.js:12`). Aucun fichier produit hors `_work/`.

## A. Fixtures et résultat réel

Chaque source est le bloc `<div class="pseudo">` du cours, plus un harnais minimal (lignes `// [h]` ajoutées,
`// [a]` adaptées) ; le runner vérifie que toute autre ligne existe mot pour mot dans le HTML cité (17/17 OK).
Sortie attendue = sortie exacte visée, le cours faisant référence.

| Id | Source cours | Couvre |
|---|---|---|
| F01 | chapitre1.html:111-122 | `←` `×`, Algorithme/Variable/Début/Fin, `Écrire "Aire = ", aire` |
| F02 | chapitre2.html:143 | `←` (échange manuel) |
| F03 | chapitre10.html:81 (Si en ligne retiré) | `≤`, `;` |
| F04 | chapitre3.html:70 | `≥`, Si/Sinon/FinSi |
| F05 | chapitre5.html:141 (squelette TantQue) | `≠`, `div`, identifiant `étapes` |
| F06 | chapitre6.html:72 + :109 | `−` (U+2212), SortirDeBoucle, `Tableau t[100]` base 0 |
| F07 | chapitre6.html:72/:85 réécrit en base 1 | `Tableau T[1..100]`, `Lire T[i]` |
| F08 | chapitre9.html:103 | recherche dichotomique : `début`/`fin`/`trouvé`, chaîne Si/Sinon Si/Sinon en ligne, base 1 |
| F09 | chapitre3.html:92 | `Sinon Si` (2 mots), un seul `FinSi` |
| F10 | chapitre3.html:92, variante | `SinonSi` (1 mot) : graphie ABSENTE du cours (0 occurrence dans b1-algo/) |
| F11 | chapitre3.html:114 | `Selon … Faire … FinSelon`, `6, 7 :`, `Sinon` en ligne |
| F12 | chapitre8.html:70 | `Tableau T[1..L, 1..C]`, `Lire T[i, j]`, `Écrire "T[", i, ",", j, "] = "` |
| F13 | chapitre8.html:343 (QCM anti-diagonale) | `T[i, j]` lecture/écriture, `T[i, n + 1 - i]` |
| F14 | chapitre6.html:124 | `Échanger t[debut] et t[imin]`, variable `debut`, `n−2` |
| F15 | chapitre7.html:70 | `Procédure … FinProcédure`, paramètre, appel, `Écrire "-" (sans saut de ligne)` |
| F16 | chapitre10.html:81 (verbatim) | `Si c Alors instruction` sans FinSi |
| F17 | chapitre2.html:70 | `Début`, `Écrire`, `Réel/Chaîne/Booléen`, `"Aïcha"` |

Remarque : le cours n'emploie jamais `Cas` (`Selon x Faire` / `v : instr` / `FinSelon`), ni `SinonSi`.

Sortie réelle du runner (moteur actuel, sources telles quelles) :

```
FAIL F01-affect-fois-ecrire | runtime_error: Variable non initialisée : "←" (ligne 8)
FAIL F02-affect-echange-manuel | runtime_error: Variable non initialisée : "temp" (ligne 3)
FAIL F03-leq-boucle | compile_error: Erreur de syntaxe à la ligne 3, colonne 11 : attendu FAIRE, obtenu "≤"
FAIL F04-geq-si-sinon-finsi | compile_error: Erreur de syntaxe à la ligne 2, colonne 9 : attendu ALORS, obtenu "≥"
FAIL F05-neq-div-identifiant-accentue | compile_error: Erreur de syntaxe à la ligne 3, colonne 16 : attendu FAIRE, obtenu "≠"
FAIL F06-moins-unicode-sortirdeboucle-base0 | runtime_error: Variable non initialisée : "n−1" (ligne 3)
FAIL F07-tableau-1-a-n | runtime_error: Caractère inattendu "." à la ligne 1, colonne 12
FAIL F08-recherche-dicho-si-en-ligne-chaine | runtime_error: Caractère inattendu "." à la ligne 1, colonne 12
FAIL F09-sinon-si-deux-mots | compile_error: Erreur de syntaxe à la ligne 2, colonne 9 : attendu ALORS, obtenu "≥"
FAIL F10-sinonsi-un-mot | compile_error: Erreur de syntaxe à la ligne 2, colonne 9 : attendu ALORS, obtenu "≥"
FAIL F11-selon-faire-finselon | compile_error: Erreur de syntaxe à la ligne 2, colonne 12 : expression inattendue "FAIRE"
FAIL F12-matrice-declaration-1-L-1-C | runtime_error: Caractère inattendu "." à la ligne 2, colonne 12
FAIL F13-matrice-acces-T-i-j-antidiagonale | runtime_error: Caractère inattendu "." à la ligne 2, colonne 12
FAIL F14-echanger-tri-selection | compile_error: Erreur de syntaxe à la ligne 6, colonne 6 : attendu IDENTIFIER, obtenu "DEBUT"
FAIL F15-procedure-parametre-appel | compile_error: Erreur de syntaxe à la ligne 5, colonne 27 : attendu ), obtenu ":"
FAIL F16-si-en-ligne-sans-finsi | compile_error: Erreur de syntaxe à la ligne 3, colonne 11 : attendu FAIRE, obtenu "≤"
FAIL F17-accents-mots-cles-et-types | runtime_error: Variable non initialisée : "←" (ligne 6)
TOTAL brut: 0 PASS / 17 FAIL (sur 17)
```

Diagnostic d'isolement (même runner, mêmes programmes, `← × − ≤ ≥ ≠` remplacés par `<- * - <= >= !=`) : 6 PASS / 11 FAIL.
PASS : F02 F03 F04 F05 F06 F17. FAIL restants : F01 (sortie `Aire =  15`, double espace), F07 F08 F12 F13 (`..`),
F09 (`attendu FIN`), F10, F11, F14 (`DEBUT`), F15, F16 (`attendu FIN, obtenu FINTANTQUE`).
Conclusion : les accents (Début, Écrire, Réel, Chaîne, à) et `div`/`mod` sont déjà bien gérés par le moteur ; le blocage 1 est
purement les symboles Unicode, les 11 autres sont des constructions de grammaire absentes.

## B. Causes d'échec dans le moteur (`assets/js/engines/pseudo-code-engine.js`)

| # | Fichier:ligne | Cause | Correctif proposé | Acceptation |
|---|---|---|---|---|
| M1 | :96-98 `isLetterChar` (`ch >= 'À'`) | Tout caractère >= U+00C0 est une lettre : `←` `×` `−` `≤` `≥` `≠` `÷` sont lexés comme identifiants (`n−1` = un nom ; `x ← 5` = trois identifiants). Cause du message trompeur « Variable non initialisée : "←" ». | Remplacer par `/[\p{L}_]/u` (lettres Unicode seules). | F06 (+ pas de régression F17) |
| M2 | :245-285 (blocs ASSIGN/opérateurs), :307 | Aucun jeton pour `←`, `×`, `÷`, `−`/`–`, `≤`, `≥`, `≠`. | Avant le bloc identifiants : `←`→ASSIGN `<-` ; `×`→OPERATOR `*` ; `÷`→`/` ; `−`,`–`→`-` ; `≤`→`<=` ; `≥`→`>=` ; `≠`→`!=`. Idem apostrophe `’` dans `Jusqu’à` (:217). | F01 F02 F03 F04 F05 F16 F17 |
| M3 | :307 liste des ponctuations, :180 nombres | `.` isolé inconnu : `1..n` lève « Caractère inattendu "." ». | Jeton `..` (DOTDOT) émis avant le littéral nombre suivant ; ne pas le confondre avec `1.5`. | F07 F12 |
| M4 | :406-422 `parseTableauDeclaration`, :956-987 `declareArray`, :989-1018 `resolveIndex` | Déclaration limitée à `[taille]` ou `[l][c]`, tableau 0-based, bornes 0..len-1. `[1..n]` et `[1..L, 1..C]` impossibles. | Accepter `[expr]` ou `[expr..expr]`, dimensions séparées par `,` OU `][` ; stocker `lo` par dimension (défaut 0 : `Tableau t[n]` reste 0..n-1, donc catalogue b1-algo.js intact) ; `resolveIndex` soustrait `lo` et formule l'erreur avec les bornes réelles (« 1 à n »). `Longueur` inchangée. | F07 F08 F12 F13 + F06 (base 0 conservée) |
| M5 | :686-711 (affectation indexée), :713 `parseReadTarget`, :836 (indexation expr) | Indices attendus en `[i][j]` ; `T[i, j]` (virgule) rejeté. | Dans les trois endroits, lire `expr (',' expr)*` dans un même crochet, puis éventuellement d'autres crochets. | F12 F13 |
| M6 | :75-86 `KEYWORDS`, :517-540 liste d'arrêt `parseStatements` | `SELON FINSELON PROCEDURE FINPROCEDURE ECHANGER SINONSI` inconnus ; `Fin Selon`/`Fin Procédure` deux mots non gérés. | Les ajouter au set et aux listes d'arrêt/deux-mots (FINSELON, FINPROCEDURE). | F09-F11 F14 F15 |
| M7 | :76 `DEBUT`/`FIN`, :286-300 | `debut`, `début`, `fin` sont toujours des mots-clés : impossible de les utiliser comme variables (`début ← 1 ; fin ← n`, `Pour debut de 0 à n−2`). Le cours les emploie ainsi (ch9:103, ch6:124). | Contextualiser dans le lexer : `DEBUT` est mot-clé seulement s'il est seul sur sa ligne (ou suivi d'un commentaire) ; `FIN` seulement en début de ligne et non suivi de `←`, `<-`, `:=`, `=`, `[`. Partout ailleurs : IDENTIFIER. | F08 F14 |
| M8 | :580-603 (`Si`) | `Sinon` appelle `parseStatements` : un `Sinon Si` imbriqué consomme le seul `FinSi` du cours (ch3:92 n'en a qu'un) → « attendu FIN ». | Si `Sinon` est suivi, sur la même ligne, de `Si` (ou si le jeton est `SINONSI`) : else-if aplati, la chaîne partage un unique `FinSi`. Un `Si` imbriqué dans un Sinon s'écrit sur une nouvelle ligne (comme `elif`). | F09 F10 |
| M9 | :580-603 (`Si`) | `Alors <instruction>` sur la même ligne est traité comme un début de bloc → exige un `FinSi` absent du cours (voir décision ci-dessous). | Si un jeton non-NEWLINE suit `Alors`/`Sinon` sur la même ligne : branche = une seule instruction, le `Si` se ferme sans `FinSi`. Un `Sinon` en début de ligne suivante se rattache au `Si` ouvert le plus proche encore sans sinon. Tolérance héritée : un `FinSi` qui suit immédiatement est consommé silencieusement. | F08 F14 F16 |
| M10 | (absent) | Pas d'instruction `Selon`. | `Selon expr Faire` NEWLINE, lignes `v1[, v2] : instruction` (constantes), `Sinon [:] instruction` optionnel, `FinSelon` ; pas de chute, premier cas égal gagne. Pas de mot `Cas` dans le cours. | F11 |
| M11 | (absent) | Pas d'instruction `Échanger a et b`. | Nouveau nœud : deux lvalues (nom + indices) séparées par `ET`/`et` (lues sans passer par `parseExpression`) ; échange via lecture des deux emplacements puis écriture. | F14 |
| M12 | :490-515 `parseFunctionDeclaration`, :1174-1210 `callFunction` (:1206 `fellThrough`) | Pas de `Procédure` ; un appel doit renvoyer une valeur sinon erreur « ne renvoie aucune valeur ». | `Procédure nom(params) … FinProcédure` : même nœud avec `isProcedure`. Appel en instruction autorisé sans `Retourner` ; `x ← proc(...)` ou usage en expression = erreur claire « une procédure ne renvoie pas de valeur ». | F15 |
| M13 | :551-570 (`Écrire`), :1050 | `Écrire "-" (sans saut de ligne)` : la parenthèse finale n'est pas parsable (`(sans …)` lu comme appel). | Après la liste d'arguments, accepter la suite littérale `( sans saut de ligne )` (insensible aux accents/casse) : flag `noNewline`, la sortie n'ajoute pas `\n`. | F15 |
| M14 | :1050 `parts.join(' ')` | `Écrire "T[", i, ",", j, "] = "` (ch8:70) et `Écrire "Aire = ", aire` (ch1:120) supposent une CONCATÉNATION (sinon `T[ 1 , 2 ] = `, `Aire =  15`). Le catalogue repose au contraire sur l'espacement (`Afficher(a, b)` : b1-algo.js:191, :586 ; `Afficher("Carre :", carre(n))` :882). | Décision D-ECRIRE : `Écrire` concatène (sémantique du cours, saut de ligne final) ; `Afficher(…)` garde la jointure par espace (héritage) → catalogue inchangé (0 `Écrire` en code dans b1-algo.js, 7 occurrences toutes en `goal`/`brief`). | F01 F12 (+ non-régression `tests/execution-engines.test.js`, `b1-algo-lot1/2`) |

Ordre d'implémentation conseillé : M1+M2 (débloque 6 fixtures) → M3+M4+M5 → M7 → M6+M8+M9 → M10 M11 M12 M13 → M14.
Garde-fous à conserver : `MAX_ARRAY_CELLS`, `MAX_DIMENSION` (:44-48) restent calculés sur `hi-lo+1`.

### Décision : `Si … Alors instruction` en ligne sans `FinSi`

Recommandation : **le moteur l'accepte ; le cours n'est pas réécrit, mais on y ajoute une phrase de définition.**

- Fréquence : 5 blocs du cours l'emploient (chapitre5.html:141 deux fois, chapitre6.html:124, chapitre9.html:103 trois fois dans une chaîne,
  chapitre10.html:81, simulateur-examen.html:73) + l'énoncé de chapitre10.html:265. Les blocs en forme longue (ch3:70, :92, formules:79) coexistent :
  le cours pratique déjà les deux formes ; les corriger revient à modifier 5 blocs d'examen-type pour une grammaire que le moteur peut lire.
- Équivalence avec l'épreuve : le Pascal des sujets écrits est `if c then instr;`, même idiome ; l'élève voit la même chose en pseudo-code.
- Ambiguïté du sinon pendant : elle n'existe que pour un `Si` en ligne imbriqué dans le `Alors` d'un autre `Si` en ligne.
  Règle déterministe (identique à Pascal) : `Sinon` se rattache au `Si` ouvert le plus proche sans sinon. La chaîne du cours
  (ch9:103 : `Si … Alors a` / `Sinon Si … Alors b` / `Sinon c`) s'analyse sans conflit : le `Sinon` ligne 3 va au `Si` de la ligne 2.
  La forme `Sinon Si` aplatie (M8) interdit l'autre lecture. Le seul piège réel est `Sinon x ← …` suivi d'une ligne `étapes ← …` (ch5:141) :
  la règle « une seule instruction » la place correctement après le `Si`.
- Cohérence : le cours n'a jamais défini la forme en ligne (ch3 ne la montre pas ; ch3:328 dit « oublier FinSi »). Il faut donc ajouter à ch3 §1
  une boîte de 2 lignes : « `Si c Alors instruction` sur une seule ligne n'a pas de `FinSi` ; dès qu'il y a plusieurs instructions, passer en bloc ».
  Cette phrase est la partie « cours » de la correction (T3). Messages pédagogiques à prévoir côté moteur : `FinSi` orphelin = « FinSi sans Si
  ouvert (un Si en ligne se ferme tout seul) ».
- Risque de rupture mesuré : aucun exercice de b1-algo.js ni test n'a `Alors <instr>` suivi de lignes jusqu'à `FinSi` (grep). Les brouillons
  d'élèves de ce type deviennent « instruction unique + FinSi orphelin » : d'où la tolérance du `FinSi` immédiat (M9).

## C. Monaco (`assets/js/code-lab.js`)

| # | Ligne(s) | Constat | Correctif | Acceptation |
|---|---|---|---|---|
| C1 | :310-318 tokenizer Monarch | `\b(...)\b` : `\b` est ASCII, donc un mot-clé qui commence ou finit par une lettre accentuée n'est jamais reconnu. Sonde (`monarch_rules_probe.js`) : `Écrire` `Début` `à` `Procédure` `FinProcédure` `Échanger` `Selon` `FinSelon` `SinonSi` → identifiant ; `←` `−` `≤` `≥` `≠` → aucun jeton ; `×` `÷` → identifiant à tort (plage `À-ɏ` :317). 16 échecs / 24. | Remplacer `\b…\b` par un tokenizer à mots : règle `[\p{L}_][\p{L}\p{N}_]*` (Monarch accepte `unicode: true`) avec `cases` `@keywords` insensible à la casse et aux accents (liste déclarée normalisée ; comparer sur la forme NFD sans diacritiques n'est pas possible en Monarch : lister les deux graphies). Ajouter keywords `procedure|finprocedure|selon|finselon|echanger|sinonsi` et `type` (`entier|reel|chaine|booleen|caractere|entiers`). Règle opérateurs : `/[←×÷−–≤≥≠]|<-|:=|==|!=|<>|<=|>=|\.\.|[=<>+\-*\/%&]/`. Supprimer `×÷` de la plage identifiant. | Test unitaire Monarch : liste de 24 lexèmes de la sonde, 0 échec (la sonde reprend la même table `want`) ; faire tourner le tokenizer réel via `monaco.editor.tokenize` en test navigateur (`scripts/smoke-code-lab.js` étendu) |
| C2 | :312 chaîne `["'][^"'\n]*["']` | `Jusqu'à choix = 1` : l'apostrophe peut ouvrir une « chaîne » dès qu'un autre guillemet suit sur la ligne. | Ne traiter `'` comme début de chaîne que s'il n'est pas précédé d'une lettre ; ou règle dédiée `Jusqu['’]à` en keyword avant les chaînes. | Lexème `Jusqu'à c = "x"` : `Jusqu'à` keyword, `"x"` string |
| C3 | :323-366 `defineTheme`, :326 | Thème choisi une seule fois (`themeReady`) d'après `data-theme` au chargement ; aucun `setTheme` ni observateur (grep : 0) : basculer clair/sombre laisse l'éditeur dans l'ancien thème. Contrastes calculés (WCAG) sur fond `#141210` : commentaire `7d7871` = 4,27:1 (< 4,5), numéros de ligne `78716c` = 3,90:1 ; clair : numéros `a8a29e` sur blanc = 2,52:1. Pas de règle pour `operator`/`identifier`/`type`/`delimiter`. | Définir deux thèmes (`latte-light`, `latte-dark`) et appeler `monaco.editor.setTheme` sur changement de `data-theme` (MutationObserver) ; commentaire sombre >= `9a948d` ; numéros de ligne >= 4,5:1 ; règles `operator` et `type` distinctes (opérateurs `←×≤≥≠` lisibles, pas de couleur seule). | Capture sombre + claire d'un bloc `algo` après bascule (même onglet) ; contrastes recalculés >= 4,5:1 |
| C4 | :294-299 `monacoLanguage` | Ne traduit que `algo`/`pseudocode`/`pseudo-code` et `analyse` ; le reste passe tel quel. Monaco n'a pas d'id `bash` : son id est `shell` (alias `sh`, extensions `.bash`) → `monaco.editor.create({language:'bash'})` retombe silencieusement en `plaintext`. Cas réel : `epreuves/index.html:1085` (`data-language="bash"`, 1 lab). Les 114 labs `shell` du dépôt sont corrects (`languages.js:38` mappe `monaco: 'shell'`). Aucun message d'erreur ni log. | Table explicite dans `monacoLanguage` : `bash|sh|zsh -> shell`, `pwsh -> powershell`, `js -> javascript`, `py -> python`, etc. ; à défaut de `monaco.languages.getLanguages()` contenant l'id, journaliser `console.warn` et afficher la pastille « sans coloration ». Corriger aussi epreuves/index.html:1085 → `shell`. | Test : pour chaque valeur distincte de `data-language` du dépôt (analyse, shell, python, sql, php, powershell, javascript, algo, c, java, bash, …) `monacoLanguage(x)` appartient à `monaco.languages.getLanguages()` ou à la liste `plaintext` autorisée (`analyse`) |
| C5 | :1530 | `ariaLabel: 'Éditeur de code Python'` codé en dur pour tous les langages (y compris pseudo-code, SQL). | Construire à partir de `self.language` (« Éditeur de pseudo-code », « Éditeur de code Bash »…). | Attribut aria du `textarea` Monaco = langage du lab |

### Règle « coloration partout ; Monaco seulement quand l'élève écrit »

État actuel : `monaco.editor.create` n'existe qu'à **un** endroit, `code-lab.js:1509` (`Lab.prototype.initEditor`), monté pour **tout** `[data-lab]`
non « analyse », sans option `readOnly` (grep : 0 occurrence). Aucun autre fichier du produit ne monte Monaco (`assets/js/`, cours, `public/`).
Conséquence : aucun bloc lecture seule n'est monté en éditeur aujourd'hui ; le non-respect de la règle est de l'autre côté :

| Constat | Fichier:ligne | Statistique |
|---|---|---|
| Blocs pseudo-code du cours = `<div class="pseudo">` + `<br>` + `&nbsp;`, police du corps, aucune coloration, pas de `<pre>` | `b1-algo/assets/css/cours.css:223-232` ; HTML cité en A | 31 blocs (chap. 1-10, formules, simulateur) |
| Blocs Pascal/Python en `<pre><code>` coloriés à la main (`<span class="k">`) | ex. chapitre6.html:73 | ~66 `<pre>` Pascal/Python (heuristique : 26 Pascal, 40 Python, 11 sans langage) |
| Zone libre : seul lab `python` de b1-algo, éditable donc légitime | atelier.html:57-80 | 1 |
| Labs d'exercices (écriture élève) : Monaco légitime | 30 `data-language="algo"` | 30 |

Correctif proposé : (1) module commun `assets/js/pseudo-grammar.js` (liste de mots-clés, symboles, regex) consommé par Monarch ET par un colorisateur
statique ; (2) dans `cours.js`, transformer chaque `.pseudo` en `<pre class="pseudo" role="region" aria-label="Pseudo-code">` avec `<span class="k|s|n|c|o">`
(sans Monaco, sans réseau) ; (3) dans `code-lab.js`, un `data-readonly` ne doit jamais monter Monaco (repli `<pre>` colorisé) ; (4) test : aucun
`.monaco-editor` dans une page sans lab éditable. Acceptation : capture visuelle (clair + sombre) de chapitre3.html (blocs `Sinon Si`, `Selon`) et
chapitre6.html (`Échanger`, `−`) montrant mots-clés, symboles `← × ≤ ≥ ≠ −` et commentaires colorés ; test DOM : `document.querySelectorAll('.pseudo').length`
= nombre de `.pseudo` colorés (`.pseudo .k` >= 1) et `0` `.monaco-editor` hors labs.

## D. Python/Pascal restants dans b1-algo (au lieu du pseudo-code)

Fait central : le catalogue exécutable est DÉJÀ en pseudo-code. `server/exercises/b1-algo.js` : 30 exercices, 30 `language: 'algo'`, 0 starter/solution
Python ou Pascal ; `course-config.js:35-40` (`b1-algo`, 10 chapitres, préfixe `algo`) ne contient aucune mention de langage. Les 30 `data-language="algo"` des
chapitres sont en phase. Les écarts sont dans le texte du cours et l'atelier :

| Constat | Fichier:ligne |
|---|---|
| Page d'accueil affirme que les exercices sont « rédigés en Python » et que Python est « l'implémentation exécutable » : FAUX (30/30 pseudo-code) | b1-algo/index.html:53, :62-64 |
| Chapitre 1 : « Dans nos ateliers interactifs … il s'exécute en Python 3 » ; colonne « Python 3 (atelier interactif) » ; encadré « Opérateurs Python utiles pour l'atelier » | chapitre1.html:124, :138, :169 |
| Atelier (« Zone libre ») = seul lab Python : `data-language="python"`, starter Python de 19 lignes, étiquette « Python » | atelier.html:58, :62-80, :87 |
| Prose de l'atelier : « votre code est envoyé à ce serveur … service sandboxé … quota » : faux pour le pseudo-code (moteur navigateur, `code-lab.js:171-179`) | atelier.html:128-134 |
| Pascal : 7 blocs `<pre>` d'exemples + colonne « Pascal (examen écrit) », volontaire (langage des sujets d'examen) | chapitre1.html:138 ; stats ci-dessous |
| Catalogue : dialecte ASCII, pas de notation du cours : `<-` 103 lignes vs `←` 1 (brief :1483) ; `*` 36 vs `×` 16 (prose) ; `Afficher` 51 lignes de code vs `Écrire` 0 ; `Tableau t[n]` 0-based 19 fois, `[1..` 0 ; en-tête « indices à partir de 0 » | b1-algo.js:26, :147, :191, :694, :1483 |

Statistiques par occurrences de mots « Pascal »/« Python » (lignes) : ch1 10/7, ch2 9/10, ch3 9/2, ch4 13/9, ch5 0/1, ch6 3/4, ch7 4/3, ch8 3/9, ch9 0/1, ch10 4/3,
formules 12/12, cartes 7/6, simulateur 3/0, atelier 0/3, index 5/3, sommaire 1/1. Blocs `<pre>` (heuristique `count_pre.js`) : 26 Pascal, 40 Python, 11 sans langage ;
31 `div.pseudo`.

Trois exemples : (1) b1-algo.js:147 `Afficher(heures, "h", minutes, "min", secondes, "s")` (dialecte moteur, pas le cours `Écrire`) ; (2) b1-algo.js:694
`Tableau t[n] : Entiers` (base 0, alors que ch8/ch9 enseignent T[1..n]) ; (3) atelier.html:68-79 tri par sélection en Python à partir du pseudo-code ch6:124.

Point d'arbitrage T3 (non tranché ici) : le cours mélange les bases (ch6 : `Tableau t[100]`, `de 0 à n−1`, `t[debut]` ; ch8/ch9 : `T[1..L,1..C]`, `début ← 1`).
L'ajout `[lo..hi]` (M4) rend les deux lisibles sans toucher au cours ; les exercices des chapitres 8-9 doivent suivre la base du chapitre correspondant.

## Récapitulatif pour l'étape 3
- Moteur : 14 causes (M1-M14) ; M1+M2 seuls font passer 6/17 ; les 3 décisions ouvertes : D-SI-INLINE (recommandé : accepter + documenter), D-ECRIRE (concaténation pour `Écrire`, espace pour `Afficher`), D-NOLF (`(sans saut de ligne)` reconnu, ou reformuler ch7:70 si refus).
- Monaco : C1 (regex accents/symboles), C3 (thème figé + contrastes), C4 (`bash` → `shell`, 1 occurrence réelle epreuves/index.html:1085), C5 ; coloration statique des 31 `.pseudo`.
- Cours/atelier : corriger les mentions « exercices en Python » (index.html:62-64, chapitre1.html:124/138/169, atelier.html) ; l'atelier Python reste une zone libre éditable valide.
