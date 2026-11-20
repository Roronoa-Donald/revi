# Audit pédagogique approfondi (Section C2) — `b1-algo` (Algorithmique B1)

## 1. Fiche d'identité et verdict global

| Champ | Valeur vérifiée | Preuve (`fichier:ligne`) |
|---|---|---|
| **Cours** | Algorithmique — apprendre à penser comme une machine (B1 · INF-1002 · 3 ECTS) | `b1-algo/index.html:41-45` |
| **Mode d'édition** | Pages HTML écrites à la main (`b1-algo/chapitres/chapitre1.html..chapitre10.html`), blocs `<!-- code-labs:start -->` injectés depuis `server/exercises/b1-algo.js` | `AGENTS.md`, `b1-algo/chapitres/chapitre1.html:178-302` |
| **Fichiers sources audités** | `b1-algo/index.html` (102 l.), `b1-algo/atelier.html` (155 l.), `b1-algo/chapitres/chapitre1.html` (460 l.) à `chapitre10.html` (497 l.), `b1-algo/chapitres/formules.html` (210 l.), `server/exercises/b1-algo.js` (1594 l.), `assets/js/engines/pseudo-code-engine.js` (1409 l.), `assets/js/code-lab.js` (lignes 1–800, Monarch `294-321`) | Lecture directe + exécution de `PseudoCodeEngine.execute()` via Node.js |
| **Volume pédagogique** | **10 chapitres**, **61 QCM de chapitres** (6 par chapitre sauf Ch.7 = 7), **30 exercices** (`algo-c1-e1` à `algo-c10-e3`, `data-language="algo"` dans les chapitres ; `atelier.html` reste en `data-language="python"` !) | `chapitre1.html..chapitre10.html`, `b1-algo/atelier.html:58`, `server/exercises/b1-algo.js` |
| **Verdict pédagogique global** | **FRAGILE — NON CONFORME AUX DÉCISIONS 1 ET 2** | Le cours est encore tri-langage (Pseudo-code / Pascal / Python) avec des sections *uniquement Python* ; le moteur `pseudo-code-engine.js` échoue sur **9/9 constructions verbatim du cours** ; la coloration Monarch (`code-lab.js:315-316`) échoue sur `Début`, `Écrire`, `à`, `←`, `×`, `≤`, `≥`, `≠`, `Échanger`, `Selon`, `Procédure` ; 55/61 QCM ne réfutent pas tous leurs distracteurs et 11/61 testent Pascal ou Python. |

---

## 2. Audit spécifique de la Décision 2 (`b1-algo` = Pseudo-code UNIQUEMENT, la notation du cours fait foi)

> **Décision 2 du propriétaire** : *`b1-algo` : pseudo-code UNIQUEMENT (ni Pascal, ni Python). La notation du cours (`←`, tableaux indexés à partir de 1, `Échanger`) fait foi : c'est `pseudo-code-engine.js` et la coloration Monaco qui doivent s'adapter au cours, pas l'inverse.*

### 2.1. Cartographie des dérives Pascal / Python dans le cours actuel

Le cours n'a été migré au pseudo-code **que dans `server/exercises/b1-algo.js`** (et les blocs injectés `<!-- code-labs -->`), mais **toute l'enveloppe pédagogique du cours reste en mode tri-langage Pseudo-code + Pascal + Python** :

| Fichier | Dérives Pascal / Python prouvées (`fichier:ligne`) |
|---|---|
| `b1-algo/index.html` | `7,46,53,62-65` : « *Chaque notion est présentée trois fois : en pseudo-code (l'idée), en Pascal (le langage des TD et des épreuves) puis en Python (l'implémentation exécutable). Les exercices de code de chaque chapitre sont rédigés en Python* » — **mensonger en l'état** puisque les 30 exercices sont en `data-language="algo"` ! |
| `b1-algo/atelier.html` | `48,58,62-87` : l'atelier libre est **toujours en Python** (`data-language="python"`, `input()`, `range(n)`, `tableau.append(...)`, `print(valeur, end=" ")`). |
| `b1-algo/chapitres/formules.html` | `7,41-166` : mémo complet en 3 colonnes Pseudo-code / Pascal / Python ; les 4 trames d'algorithmes classiques (`141-166`) sont **100 % Python** (aucune en pseudo-code). |
| `chapitre1.html` | `62,124-143,169-174` : présente Pascal et Python, affirme `124` « *Dans nos ateliers interactifs ci-dessous, il s'exécute en Python 3* », et consacre un encadré entier (`168-176`) aux opérateurs Python `//` et `%` juste avant des exercices en pseudo-code ! QCM Q3 (`324-331`) teste Pascal `:=`. |
| `chapitre2.html` | `61,68,71-91,99-102,113-139,144-151,157` : code Pascal et Python partout (`var`, `integer`, `:=`, `+=`, `//`, `%`, `a, b = b, a`). QCM Q4 (`315-322`) teste Pascal `=`. |
| `chapitre3.html` | `71-85,93-101,115-120,124-134` : Pascal (`if..then..else`, `; else`, `case..of`) et Python (`elif`, `%`, `!=`). QCM Q6 (`313-320`) teste le piège `; else` de Pascal. |
| `chapitre4.html` | `59-60,70-90,98-104,119-122` : **§3 Boucles imbriquées (`116-122`) n'existe qu'en Python** (zéro pseudo-code !). 3/6 QCM testent Pascal/Python (`Q2`, `Q3`, `Q5`). |
| `chapitre5.html` | `72-79,87-95,130-133,142-155` : Pascal (`while..do`, `repeat..until`) et Python (`while True / break`, `//=`). L'exemple de terminaison (`130-133`) n'existe qu'en Python. |
| `chapitre6.html` | `69-88,91-100,110-119,125-130` : **§2 Parcourir un tableau (`90-100`) n'existe qu'en Python** (zéro pseudo-code !). QCM Q2 (`301-308`) teste Python `n - 1`. |
| `chapitre7.html` | `60,71-89,103,108-123,135-141,146-156` : **§2 Portée/référence (`108-123`), §3 Couple de retour (`135-139`) et §4 Décomposition (`146-156`) n'existent qu'en Python** (zéro pseudo-code !). QCM Q2 (`None`) et Q5 (`append`) testent Python. |
| `chapitre8.html` | `71-92,98-101,116-122,130-138,144-167` : **§2 Parcours matrice (`95-123`), §3 Code diagonales (`134-138`) et §4 Chaînes (`142-167`) n'ont AUCUN bloc pseudo-code** (seulement Pascal/Python !). QCM Q1 (`M[1][2]`) et Q5 (`len("algo")`) testent Python. |
| `chapitre9.html` | `70-72,104-113,133-143` : **§1 Tri à bulles (`70-72`) et §4 Récursivité (`133-143`) n'ont AUCUN bloc pseudo-code** (seulement Python !). |
| `chapitre10.html` | `51,60,72-79,82-105,154-158,171-182` : **§3 Correction facturation (`154-158`) et §4 File d'attente (`171-182`) n'ont AUCUN bloc pseudo-code** (seulement Python !). |

### 2.2. Notations exactes du cours vs écarts prouvés (`pseudo-code-engine.js`, `code-lab.js`, `server/exercises/b1-algo.js`)

> **Incohérence interne du cours à signaler** : le cours lui-même oscille sur l'indexation des tableaux dans ses propres blocs `.pseudo` — Ch. 6 (`chapitre6.html:72,109,124`) et `formules.html:125` utilisent déjà `0 à n−1` / `t[0]`, alors que Ch. 8 (`chapitre8.html:70,90,130-132`) et Ch. 9 (`chapitre9.html:103`) utilisent la convention **`1..n` / `T[1..L, 1..C]` / `T[i, j]`**. Conformément à la **Décision 2**, la convention canonique à retenir partout (cours + moteur + exercices) est l'indexation **à partir de 1 (`1..n`)**.

Chaque écart ci-dessous a été **vérifié par lecture du code source ET par exécution réelle** de `PseudoCodeEngine.execute()` et du regex Monarch (`code-lab.js:315-316`) :

| Notation du cours (réf. exacte) | `pseudo-code-engine.js` (`fichier:ligne` + résultat d'exécution prouvé) | Coloration Monaco (`assets/js/code-lab.js:315-316`) | Catalogue `server/exercises/b1-algo.js` (`fichier:ligne`) |
|---|---|---|---|
| **Affectation `←` (U+2190)** (`chapitre1.html:119`, `chapitre2.html:98`, `chapitre4.html:97`, `chapitre5.html:71`, `chapitre6.html:109`, `chapitre9.html:103`, `chapitre10.html:81`) | **CASSÉ** : `isLetterChar` (`pseudo-code-engine.js:97`) accepte tout `ch >= '\u00C0'` ; `←` (U+2190) n'est pas traité avant (`245-257` ne gère que `<-` et `:=`) → tokenisé en `IDENTIFIER` ! **Exécution réelle** du Ch.1 `AireRectangle` : `runtime_error \| Variable non initialisée : "←" (ligne 8)`. | **CASSÉ** : absent de la règle `operator` (`code-lab.js:316` : `<-`, `:=`, etc. sans `←`). | Utilise `<-` partout (`b1-algo.js:24,63,...`), jamais `←`. |
| **Opérateurs `×`, `≤`, `≥`, `≠`, `−`** (`chapitre1.html:119`, `chapitre3.html:70,92`, `chapitre5.html:141`, `chapitre6.html:109`, `chapitre7.html:70`, `chapitre9.html:103`, `chapitre10.html:81`) | **CASSÉ** : aucun de ces 5 symboles n'est reconnu dans le lexer (`259-320`) ; tous tombent dans `ch >= '\u00C0'` (`97`) → tokenisés en `IDENTIFIER` ! **Exécution réelle** : `compile_error \| attendu ALORS, obtenu "≥"` (Ch.3) et `attendu ALORS, obtenu "≤"` (Ch.5). | **CASSÉ** : absents de la règle `operator` (`code-lab.js:316`). | Utilise `*`, `<=`, `>=`, `<>`, `-` dans le code, mais `×`, `≥`, `≤` dans les briefs/indices (`b1-algo.js:300,519`). |
| **`Échanger a et b` / `Échanger t[debut] et t[imin]`** (`chapitre6.html:124`) | **ABSENT** : absent de `KEYWORDS` (`75-87`), du `Parser` (`543-710`) et de l'`Interpreter` (`1036-1162`). **Exécution réelle** : `compile_error \| affectation (<-) attendue après t[…]`. | **CASSÉ** : `échanger`/`echanger` absent de `code-lab.js:315`. | Remplacé par 3 lignes manuelles `temp <- ...` (`b1-algo.js:845-847,1257-1259`). |
| **Tableaux indexés à partir de 1 (`1..n`), `Tableau T[1..L, 1..C]`, `T[i, j]`** (`chapitre8.html:70,90,130-132`, `chapitre9.html:103`) | **CASSÉ** : strictement 0-based (`978,982,997,1001`) ; `..` et `,` dans `[...]` refusés (`406-416,689-692,839-842`). **Exécution réelle** : `Tableau T[1..2, 1..2]` → `Caractère inattendu "."` ; `T[3]` sur taille 3 → `Indice 3 hors des limites du tableau T (0 à 2)`. | Non impacté sur `[...]`, mais `..` non géré. | **Impose le 0-based** partout (`b1-algo.js:26,694-696,1065-1068,...`) et force des contorsions `i + 1` / `milieu + 1` (`783,1328`) pour afficher en 1-based ! |
| **`Sinon Si ... Alors ... Sinon ... FinSi`** (un seul `FinSi`, `chapitre3.html:92`, `chapitre9.html:103`) | **CASSÉ** : `parseStatement` (`590-599`) ne traite pas `Sinon Si` comme clause chaînée ; même en ASCII (`>=`), `Si ... Sinon Si ... Sinon ... FinSi` échoue : **Exécution réelle** : `compile_error \| attendu SI, obtenu ""`. | **PARTIEL** : `SinonSi` (collé) non reconnu (`code-lab.js:315`). | Obligé d'imbriquer `Sinon / Si ... FinSi / FinSi` (`b1-algo.js:313-321,1327-1337,1460-1468`) en contradiction avec ses propres indices `Sinon Si` (`300,1304,1441`) ! |
| **`Selon x Faire ... Sinon ... FinSelon`** (`chapitre3.html:114`, `formules.html:91`) | **ABSENT** : absent de `KEYWORDS` (`75-87`), `Parser` (`543-710`) et `Interpreter`. **Exécution réelle** : `compile_error \| expression inattendue "FAIRE"`. | **CASSÉ** : `selon` et `finselon` absents de `code-lab.js:315`. | Aucun exercice n'utilise `Selon` (trou pédagogique complet). |
| **`Procédure ... FinProcédure`** (`chapitre7.html:70`) | **ABSENT** : absent de `KEYWORDS` (`75-87`), `parse` (`459-463`) et `callFunction` (`1206-1208` impose un `Retourner`). **Exécution réelle** : `compile_error \| attendu ), obtenu ":"`. | **CASSÉ** : `procédure`/`procedure`, `finprocédure`/`finprocedure` absents de `code-lab.js:315`. | Aucun exercice n'utilise de `Procédure`. |
| **`Début`, `Écrire`, `à` (accents en Monarch)** (`chapitre1.html:114-120`, `chapitre4.html:69`) | OK dans le moteur (`normalizeKeyword` lignes `89-94` retire les diacritiques). | **CASSÉ** : dans `code-lab.js:315`, `début` est **absent** ; et même pour `écrire` et `à` pourtant présents dans le regex, **`\b` est ASCII-only en JS** → test prouvé : `"Début" => false`, `"Écrire" => false`, `"à" => false` ! | Les starters utilisent `Début` (non coloré !) et `Afficher(...)` au lieu de `Écrire` (`b1-algo.js:41,66,...`). |
| **`Écrire "Aire = ", aire` vs `Afficher(...)`** (`chapitre1.html:108,115,120`) | OK dans le moteur (`552-566` accepte `Écrire` sans parenthèses), mais **attention** : `PrintStatement` (`1050`) insère toujours un espace entre arguments (`parts.join(' ')`) et ajoute toujours `\n` (pas d'option « sans saut de ligne » pourtant utilisée en `chapitre7.html:70` !). | `Écrire` non coloré (bug `\b` ci-dessus). | Tous les exercices utilisent `Afficher(...)` (`b1-algo.js:66,...`), jamais `Écrire`. |
| **Prédéfinis `Formater`, `Longueur`, `Abs` et opérateur `&`** (absents du cours !) | Implémentés dans le moteur (`1212-1240,1300-1305`), mais **inconnus du cours** (Ch.2, Ch.7, Ch.8, Ch.9 ne les enseignent pas en pseudo-code). | Non colorés comme prédéfinis (`code-lab.js:315`). | **Imposés par les exercices** : `Formater` (`algo-c2-e2`, `c7-e2`, `c10-e3`), `Longueur` (`c7-e2`, `c8-e3`, `c10-e3`), `Abs` (`c9-e3`), `&` (`c3-e2`, `c6-e3`, `c8-e3`, `c9-e1`). |

---

## 3. Synthèse des 8 critères par chapitre

| Ch. | 1. Prérequis | 2. Notion expliquée avant usage | 3. Exemples résolus pas à pas | 4. Erreurs fréquentes | 5. Analogie | 6. Mnémotechnique | 7. Récapitulatif | 8. QCM compréhension + réfutation distracteurs | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| **Ch. 1** | Non | Non (Python `//`/`%` avant pseudo-code `DIV`/`MOD`) | Oui (table de trace) | Oui | Oui | Non | Oui | Partiel (2/6 compréhension ; 0/6 réfutent tous distracteurs ; 1 QCM Pascal) | **ACCEPTABLE AVEC LACUNES** |
| **Ch. 2** | Non | Non (`TantQue` en `c2-e3` + `Formater` non enseigné) | Non | Oui | Oui | Non | Oui | Partiel (3/6 compréhension ; 1/6 réfute tous distracteurs ; 1 QCM Pascal) | **FRAGILE** |
| **Ch. 3** | Non | Partiel (`Afficher`, `&` non enseignés ; `Selon` absent des exos) | Non | Oui | Oui | Non | Oui | Partiel (2/6 compréhension ; 0/6 réfutent tous distracteurs ; 1 QCM Pascal) | **ACCEPTABLE AVEC LACUNES** |
| **Ch. 4** | Non | Partiel (pseudo-code absent de §3 ; dérive Pascal/Python) | Non | Oui | Non | Non | Oui | Non (3/6 QCM Pascal/Python ; 0/6 réfutent tous distracteurs) | **FRAGILE** |
| **Ch. 5** | Non | Partiel (exemple terminaison Python seul ; `Répéter` non pratiqué) | Partiel (Syracuse code complet, trace absente) | Oui | Oui | Partiel | Oui | Partiel (3/6 compréhension ; 1/6 réfute tous distracteurs) | **ACCEPTABLE AVEC LACUNES** |
| **Ch. 6** | Non | Non (§2 Python seul ; `Échanger` non exécutable ; `&` non enseigné) | Non | Oui | Partiel | Non | Oui | Non (1/6 QCM Python ; 0/6 réfutent tous distracteurs) | **FRAGILE** |
| **Ch. 7** | Non | Non (§2-§4 Python seul ; `c7-e2` impose une globale contre le cours !) | Partiel (trace `remplacer`/`ajouter` Python) | Oui | Partiel | Non | Oui | Partiel (2/7 réfutent tous distracteurs ; 2/7 QCM Python) | **INSUFFISANT** |
| **Ch. 8** | Non | Non (§2-§4 sans pseudo-code ; 1-based cours vs 0-based exos ; `Longueur` & `Pas -1` absents) | Non | Oui | Oui | Non | Oui | Partiel (1/6 réfute tous distracteurs ; 2/6 QCM Python) | **INSUFFISANT** |
| **Ch. 9** | Non | Non (§1 & §4 sans pseudo-code ; 1-based vs 0-based ; `Abs` absent) | Oui (trace bulles + pile `Fact(3)`) | Oui | Oui | Oui | Oui | Partiel (1/6 réfute tous distracteurs ; 3/6 compréhension) | **ACCEPTABLE AVEC LACUNES** |
| **Ch. 10** | Non | Non (§3 & §4 Python seul ; `Longueur`/`Formater` non enseignés) | Oui (table de trace complète) | Oui | Oui | Oui | Oui | Non (0/6 réfutent distracteurs ; majorité déclaratif) | **ACCEPTABLE AVEC LACUNES** |

---

## 4. Audit approfondi chapitre par chapitre (Ch. 1 à Ch. 10)

### Chapitre 1 — Introduction à l'algorithmique
- **Sources** : `b1-algo/chapitres/chapitre1.html`, `server/exercises/b1-algo.js:33-151`.

| Critère | Statut | Preuve (`fichier:ligne`) & court extrait verbatim |
|---|---|---|
| **1. Prérequis annoncés** | **Non** | Aucun encadré prérequis en début de chapitre (`chapitre1.html:41-65`). |
| **2. Notion expliquée avant d'être utilisée** | **Non** | Contradiction frontale entre le cours et ses exercices : `chapitre1.html:124` affirme « *Dans nos ateliers interactifs ci-dessous, il s'exécute en Python 3* », et l'encadré `168-176` explique les opérateurs **Python** `//` et `%` pour les exercices 2 et 3 (`algo-c1-e2`, `algo-c1-e3`), alors que ces exercices sont en **pseudo-code** et exigent `DIV`, `MOD`, `<-` et `Afficher(...)` (`b1-algo.js:103,142-147`) — sans jamais avoir présenté `DIV`/`MOD` en pseudo-code (renvoyés au Ch.2 §3) ni `Afficher` ! De plus, l'algorithme du cours (`111-122`) utilise `←` et `×` qui font planter `pseudo-code-engine.js` ! |
| **3. Exemples résolus pas à pas** | **Oui** | Excellente table de trace pas à pas sur 5 lignes numérotées avec entrées `5` et `3` (`chapitre1.html:145-166` : colonnes `a`, `b`, `somme`, `doubleSomme`, `Affichage écran`, résultat `16`). |
| **4. Erreurs fréquentes** | **Oui** | Section `7. Erreurs classiques — récapitulatif` (`chapitre1.html:361-370`, 4 items) + contre-exemples d'identificateurs invalides (`91` : `1_longueur`, `prix-ht`). |
| **5. Analogie** | **Oui** | Recette du thé (`chapitre1.html:50-53,80-85` : ingrédients = entrées, étapes = instructions, tasse = sortie) + boîtes mémoire (`88-90`). |
| **6. Mnémotechnique** | **Non** | Aucun repère mnémotechnique dans le chapitre. |
| **7. Récapitulatif** | **Oui** | Section `9. Révision active` (`chapitre1.html:384-409` : résumé 5 points, checklist 4 items, 8 notions) + `8. Méthodologie` (`372-382`) + `10. Test de maîtrise` (`411-422`). |
| **8. QCM compréhension + explication des mauvaises réponses** | **Partiel** | **6 questions** (`chapitre1.html:304-359`) : Q6 (`351-358`, « *Cuire jusqu'à ce que ce soit cuit* ») teste bien la compréhension ; Q1-Q5 sont de la récitation, dont **Q3 (`324-331`) sur Pascal `:=`** (violation Décision 2). **0/6 réfutent tous les distracteurs** : Q3 (`330`) distingue `=` et `:=` mais ignore `←` ; les 5 autres se contentent d'affirmer la bonne réponse (ex. Q1 `312` : « *Un algorithme fini se termine après un nombre fini d'étapes.* »). |

- **Verdict Chapitre 1 : `ACCEPTABLE AVEC LACUNES`** — Bonne base conceptuelle et vraie table de trace, mais incohérence grave entre le texte (qui annonce Python `//`/`%` pour l'atelier) et les exercices (en pseudo-code `DIV`/`MOD`/`Afficher`), plus 1 QCM Pascal et 0 réfutation complète des distracteurs.

---

### Chapitre 2 — Variables, types et affectation
- **Sources** : `b1-algo/chapitres/chapitre2.html`, `server/exercises/b1-algo.js:156-274`.

| Critère | Statut | Preuve (`fichier:ligne`) & court extrait verbatim |
|---|---|---|
| **1. Prérequis annoncés** | **Non** | Aucun encadré prérequis (`chapitre2.html:41-64`). |
| **2. Notion expliquée avant d'être utilisée** | **Non** | **Deux violations majeures de la Décision 1** : (a) **`algo-c2-e3` (« Somme des chiffres », `chapitre2.html:246-282`, `b1-algo.js:265-268`) exige une boucle `TantQue nombre > 0 Faire ... FinTantQue`**, soit **3 chapitres AVANT** que `TantQue` ne soit enseigné au Ch.5 ! (b) **`algo-c2-e2` (« Moyenne pondérée », `chapitre2.html:216,240`, `b1-algo.js:228`) exige le prédéfini `Formater(moyenne, 2)`**, jamais enseigné nulle part dans le cours. Enfin, le cours enseigne `a ← b` mais le moteur refuse `←`. |
| **3. Exemples résolus pas à pas** | **Non** | Uniquement de courts extraits déclaratifs (`x ← 5 / x ← x + 1` `chapitre2.html:98`, `17 div 5 = 3` `120-121`, `temp ← a` `143`), sans aucune table de trace montrant l'écrasement de `a` dans l'échange raté (`a ← b ; b ← a`) ni le déroulé d'un échange réussi avec `a = 3, b = 8`. |
| **4. Erreurs fréquentes** | **Oui** | Encadré `Piège — l'échange sans case temporaire` (`chapitre2.html:153-158`) + section `7. Erreurs classiques` (`343-353`, 5 items). |
| **5. Analogie** | **Oui** | Deux dossiers physiques à échanger entre deux tiroirs à l'aide d'une troisième case (`chapitre2.html:50-52`). |
| **6. Mnémotechnique** | **Non** | Aucun mnémotechnique (notamment pour `div` vs `mod` ou `←` vs `=`). |
| **7. Récapitulatif** | **Oui** | Section `9. Révision active` (`chapitre2.html:366-391`) + `8. Méthodologie` (`355-364`) + `10. Test de maîtrise` (`393-404`). |
| **8. QCM compréhension + explication des mauvaises réponses** | **Partiel** | **6 questions** (`chapitre2.html:286-341`) : Q1-Q3 appliquent affectation/`div`/`mod`, Q4 (`315-322`) teste **Pascal `=`** (violation Décision 2). **1/6 réfute tous les distracteurs** : Q4 (`321` : « *`:=` affecte ; `=` compare (Pascal n'a pas de `==`).* »). Les 5 autres ne réfutent pas leurs distracteurs (ex. Q2 `303` n'explique pas que `3` est `17 div 5` et `3.4` est `17 / 5`). |

- **Verdict Chapitre 2 : `FRAGILE`** — Un élève au Chapitre 2 est bloqué sur `algo-c2-e3` (qui exige `TantQue`, enseigné au Ch.5) et sur `algo-c2-e2` (`Formater` jamais enseigné) ; aucun exemple n'est déroulé en table de trace, et Pascal/Python restent omniprésents.

---

### Chapitre 3 — Conditions (test alternatif)
- **Sources** : `b1-algo/chapitres/chapitre3.html`, `server/exercises/b1-algo.js:279-417`.

| Critère | Statut | Preuve (`fichier:ligne`) & court extrait verbatim |
|---|---|---|
| **1. Prérequis annoncés** | **Non** | Aucun encadré prérequis (`chapitre3.html:41-64`). |
| **2. Notion expliquée avant d'être utilisée** | **Partiel** | Les thèmes des 3 exercices (`Si/Sinon`, max de 3, année bissextile) suivent bien le chapitre, **mais** : (a) `algo-c3-e2` (`b1-algo.js:370`) utilise l'opérateur de concaténation `&` (`"Max : " & maximum & ...`) jamais enseigné dans le cours ; (b) le cours enseigne `Sinon Si ... FinSi` (`chapitre3.html:92`) et `Selon ... FinSelon` (`114`), deux syntaxes qui **plantent dans le moteur** (`pseudo-code-engine.js:590-599`), forçant `algo-c3-e1` (`b1-algo.js:315-321`) à imbriquer deux `FinSi` ; (c) `algo-c3-e3` (`b1-algo.js:407`) utilise `<>` (jamais enseigné en pseudo-code, seulement `!=` en Python ligne `132`). |
| **3. Exemples résolus pas à pas** | **Non** | Des extraits syntaxiques (`chapitre3.html:70-78,92-101,114-120,129-133`), mais aucune trace déroulée montrant, par exemple, l'évaluation booléenne étape par étape de `annee = 1900` vs `2000` vs `2024`, ou une cascade avec `note = 9` dans le bon vs le mauvais ordre. |
| **4. Erreurs fréquentes** | **Oui** | Encadré `Piège Pascal — le point-virgule avant else` (`chapitre3.html:80-85`, hors Décision 2) + section `7. Erreurs classiques` (`323-333`, 5 items pertinents sur l'ordre des tests, `FinSi`, `ET`/`OU`). |
| **5. Analogie** | **Oui** | `Niveau 1 — Intuition` (`chapitre3.html:103-108`) : « *des péages successifs sur une route : on s'arrête au premier barrière qui s'ouvre* » (coquille de genre : « *au premier barrière* »). |
| **6. Mnémotechnique** | **Non** | Aucun mnémotechnique. |
| **7. Récapitulatif** | **Oui** | Section `9. Révision active` (`chapitre3.html:346-371`) + `8. Méthodologie` (`335-344`) + `10. Test de maîtrise` (`373-384`). |
| **8. QCM compréhension + explication des mauvaises réponses** | **Partiel** | **6 questions** (`chapitre3.html:265-321`) : Q2 (nombre de branches) et Q5 (`(5 > 3) and (2 > 7)`) testent la compréhension, Q6 (`313-320`) teste **Pascal `; else`** (violation Décision 2). **0/6 réfutent tous les distracteurs** : Q1 (`273`) contraste simple/double mais les 5 autres n'expliquent pas les choix erronés. |

- **Verdict Chapitre 3 : `ACCEPTABLE AVEC LACUNES`** — Progression conceptuelle saine et bonne analogie des péages, mais absence d'exemples déroulés, piège/QCM Pascal hors Décision 2, et incompatibilité directe du moteur avec `Sinon Si` et `Selon` enseignés dans le chapitre.

---

### Chapitre 4 — Boucles : Pour
- **Sources** : `b1-algo/chapitres/chapitre4.html`, `server/exercises/b1-algo.js:422-542`.

| Critère | Statut | Preuve (`fichier:ligne`) & court extrait verbatim |
|---|---|---|
| **1. Prérequis annoncés** | **Non** | Aucun encadré prérequis (`chapitre4.html:41-63`). |
| **2. Notion expliquée avant d'être utilisée** | **Partiel** | Les 3 exercices (`table`, `somme 1..n`, `factorielle`) sont bien alignés sur le Ch.4, **mais** : (a) **§3 Boucles imbriquées (`chapitre4.html:116-122`) est écrit uniquement en Python**, sans aucun pseudo-code (violation Décision 2) ; (b) tout le bloc technique central (`80-91`) porte sur la différence Pascal (`for..to`) vs Python (`range`), qui n'a plus lieu d'être en pseudo-code pur ; (c) la décroissance (`Pas -1`) n'est jamais présentée en pseudo-code (uniquement `downto` Pascal et `range(..., -1)` Python, `88`), alors que `algo-c8-e3` exigera `Pour i De ... A 0 Pas -1 Faire` (`b1-algo.js:1198`). |
| **3. Exemples résolus pas à pas** | **Non** | Seule la sortie `1 2 3 4 5` est affichée (`chapitre4.html:74-78`). Aucune table de trace de la somme `1..n` ni de la factorielle (alors que la liste des 8 notions `359` cite « *table de trace d'une boucle* » !). |
| **4. Erreurs fréquentes** | **Oui** | Encadré `Deux pièges classiques` (`chapitre4.html:106-114` : initialisation dans la boucle, produit initialisé à 0) + `6. Erreurs classiques` (`314-324`, 5 items). |
| **5. Analogie** | **Non** | Aucun encadré d'intuition ni aucune analogie concrète dans le chapitre. |
| **6. Mnémotechnique** | **Non** | Aucun mnémotechnique. |
| **7. Récapitulatif** | **Oui** | Section `8. Révision active` (`chapitre4.html:338-363`) + `7. Méthodologie` (`326-336`) + `9. Test de maîtrise` (`365-376`). |
| **8. QCM compréhension + explication des mauvaises réponses** | **Non** | **6 questions** (`chapitre4.html:257-312`) dont **3/6 testent directement Pascal ou Python** (`Q2 for i := 1 to 5`, `Q3 range(1, 11)`, `Q5 downto`, violations Décision 2). **0/6 réfutent tous les distracteurs** (ex. Q4 `292` : « *1 est l'élément neutre de la multiplication.* » sans montrer ce qui se passe avec 0 ou −1). |

- **Verdict Chapitre 4 : `FRAGILE`** — Exercices cohérents en logique, mais le cours est massivement pollué par Pascal/Python (la moitié du QCM et toute la section §3), manque d'analogie et de table de trace de boucle, et omet la syntaxe pseudo-code `Pas -1`.

---

### Chapitre 5 — Boucles : TantQue et Répéter
- **Sources** : `b1-algo/chapitres/chapitre5.html`, `server/exercises/b1-algo.js:547-679`.

| Critère | Statut | Preuve (`fichier:ligne`) & court extrait verbatim |
|---|---|---|
| **1. Prérequis annoncés** | **Non** | Aucun encadré prérequis (`chapitre5.html:41-64`). |
| **2. Notion expliquée avant d'être utilisée** | **Partiel** | Les 3 exercices (`seuil`, `compter chiffres`, `Syracuse`) sont alignés avec `TantQue`, **mais** : (a) **l'exemple de terminaison (`chapitre5.html:130-133`) n'est écrit qu'en Python** (pas en pseudo-code) ; (b) **`Répéter...Jusqu'à` est enseigné en §2 (`81-102`) mais jamais pratiqué** dans aucun des 3 exercices (même `algo-c5-e2` qui mentionne `Répéter...Jusqu'à` dans son `takeaway` `b1-algo.js:631` résout en `TantQue`, `623-626`) ; (c) dans `algo-c5-e3` (`b1-algo.js:668`), la solution écrit `valeur <- valeur / 2` (division réelle!) alors que le cours Ch.5 (`chapitre5.html:141`) écrit `valeur ← valeur div 2`, et la syntaxe `<>` de l'indice/solution (`b1-algo.js:652,666`) n'est pas enseignée (le cours utilise `≠`). |
| **3. Exemples résolus pas à pas** | **Partiel** | L'exemple complet de Syracuse (`chapitre5.html:137-157`) explique le garde-fou `valeur ≤ 0` et donne le pseudo-code complet, mais **ne déroule aucune table de trace** (la trace `6 → 3 → ... → 1` n'apparaît que dans la note de l'exercice `271`). |
| **4. Erreurs fréquentes** | **Oui** | Section `3. La boucle infinie : l'ennemi n°1` (`chapitre5.html:111-135`, incluant le contre-exemple mathématique `x / 2` réel) + section `7. Erreurs classiques` (`344-354`, 5 items). |
| **5. Analogie** | **Oui** | `Niveau 1 — Intuition` (`chapitre5.html:104-109`) : « *TantQue ressemble à un agent qui regarde avant d'agir : s'il voit un mur dès le départ, il ne bouge pas. Répéter...Jusqu'à ressemble à quelqu'un qui agit d'abord et regarde ensuite.* » |
| **6. Mnémotechnique** | **Partiel** | `La règle des trois points` (`chapitre5.html:120-126` : 1. initialisation, 2. condition d'arrêt, 3. progression) sert de repère structuré efficace, sans formule mnémotechnique à proprement parler. |
| **7. Récapitulatif** | **Oui** | Section `9. Révision active` (`chapitre5.html:368-393`) + `8. Méthodologie` (`356-366`) + `10. Test de maîtrise` (`395-406`). |
| **8. QCM compréhension + explication des mauvaises réponses** | **Partiel** | **6 questions** (`chapitre5.html:285-342`), toutes indépendantes de Pascal/Python (bon point !), dont 3 de compréhension (`Q1`, `Q5`, `Q6`). **1/6 réfute tous les distracteurs** : Q6 (`339-340` : « *Un compteur entier positif diminué de 1 atteint 0. S'il augmente ou reste inchangé, le test reste vrai lorsqu'il est positif au départ.* »). Les 5 autres ne réfutent pas leurs distracteurs. |

- **Verdict Chapitre 5 : `ACCEPTABLE AVEC LACUNES`** — Un des chapitres conceptuellement les plus solides (excellente intuition, bonne rigueur sur la terminaison et la conjecture de Syracuse, QCM sans Pascal/Python), mais `Répéter...Jusqu'à` n'est jamais exercé, la trace de Syracuse manque dans le cours, et les blocs Pascal/Python subsistent.

---

### Chapitre 6 — Tableaux à une dimension
- **Sources** : `b1-algo/chapitres/chapitre6.html`, `server/exercises/b1-algo.js:684-861`.

| Critère | Statut | Preuve (`fichier:ligne`) & court extrait verbatim |
|---|---|---|
| **1. Prérequis annoncés** | **Non** | Aucun encadré prérequis (`chapitre6.html:41-65`). |
| **2. Notion expliquée avant d'être utilisée** | **Non** | **Multiples ruptures (Décisions 1 & 2)** : (a) **§2 Parcourir un tableau (`chapitre6.html:90-100`) n'existe qu'en Python** (`for valeur in t:`), zéro pseudo-code ! (b) Le pseudo-code du cours en Ch.6 (`72,109,124`) a lui-même dérivé vers le **0-based** (`Pour i de 0 à n−1`) par mimétisme avec Python, en contradiction avec Ch.8/Ch.9 (`1..n`) et la Décision 2 ; (c) §4 Tri par sélection (`124`) utilise **`Échanger t[debut] et t[imin]`**, mais le moteur **rejette `Échanger`** (`pseudo-code-engine.js`) ! (d) `algo-c6-e3` (`b1-algo.js:850-857`) exige de construire une chaîne par concaténation `&` (`ligne <- ligne & " "`) jamais enseignée ; (e) `SortirDeBoucle` apparaît en `chapitre6.html:109` sans jamais être défini dans le texte. |
| **3. Exemples résolus pas à pas** | **Non** | Aucune trace de recherche séquentielle ni aucune trace étape par étape du tri par sélection sur un petit tableau (ex. `[5, 2, 8, 1, 9]`). |
| **4. Erreurs fréquentes** | **Oui** | Encadré `Piège — maximum initialisé à zéro` (`chapitre6.html:102-106`) + section `7. Erreurs classiques` (`347-357`, 5 items — dont `range(1, n+1)` et `break`, artefacts Python). |
| **5. Analogie** | **Partiel** | Simple mention « *suite de cases* » (`chapitre6.html:68`), aucun encadré d'intuition ni analogie développée (ex. casiers numérotés). |
| **6. Mnémotechnique** | **Non** | Aucun mnémotechnique. |
| **7. Récapitulatif** | **Oui** | Section `9. Révision active` (`chapitre6.html:371-395`) + `8. Méthodologie` (`359-369`) + `10. Test de maîtrise` (`397-408`). |
| **8. QCM compréhension + explication des mauvaises réponses** | **Non** | **6 questions** (`chapitre6.html:290-345`) : Q2 (`301-308`) teste **Python `n − 1`** (violation Décision 2). **0/6 réfutent tous les distracteurs** : Q3 (`316`) réfute `0` mais pas `-1` ; Q5 (`334`) ne dit pas que les distracteurs 1 et 3 décrivent respectivement le tri à bulles et la dichotomie/tri fusion. |

- **Verdict Chapitre 6 : `FRAGILE`** — Section §2 entièrement en Python, absence totale de trace pas à pas du tri par sélection, conflit d'indexation 0-based vs 1-based, et mot-clé `Échanger` enseigné mais rejeté par le moteur.

---

### Chapitre 7 — Fonctions et procédures
- **Sources** : `b1-algo/chapitres/chapitre7.html`, `server/exercises/b1-algo.js:866-1050`.

| Critère | Statut | Preuve (`fichier:ligne`) & court extrait verbatim |
|---|---|---|
| **1. Prérequis annoncés** | **Non** | Aucun encadré prérequis (`chapitre7.html:41-64`). |
| **2. Notion expliquée avant d'être utilisée** | **Non** | **Rupture pédagogique et technique grave (Décisions 1 & 2)** : (a) **§2 (`108-123`), §3 (`132-141`) et §4 (`143-156`) n'ont AUCUN pseudo-code** — tout est enseigné en Python (`def`, `append`, `return moyenne, maximum`, `len(t)`) ! (b) **Auto-contradiction directe sur `algo-c7-e2`** : le cours enseigne en §2 (`105,125-130`), en QCM Q6 (`366-373`) et dans les erreurs classiques (`392`) d'**éviter les variables globales**, mais parce que `pseudo-code-engine.js` ne gère ni retour multiple ni paramètre `var` (sortie), l'exercice `algo-c7-e2` (`chapitre7.html:213-243`, `b1-algo.js:917-977`) **impose à l'élève d'utiliser une variable globale `maximum`** ! (c) `algo-c7-e2` exige aussi `Longueur(notes)` (`b1-algo.js:958,964`) et `Formater(moyenne, 2)` (`936`), jamais enseignés en pseudo-code. (d) §1 (`chapitre7.html:70`) enseigne `Procédure ... FinProcédure`, que le moteur refuse d'exécuter, et §3 (`141`) renvoie au « *module 8 avec les structures* » alors que le Ch.8 ne traite **jamais** les structures/enregistrements (il traite les matrices 2D et chaînes !). |
| **3. Exemples résolus pas à pas** | **Partiel** | Trace commentée de `remplacer(notes)` vs `ajouter(notes)` (`chapitre7.html:111-123`, mais 100 % spécifique aux objets mutables Python !). Aucun exemple pas à pas d'appel de fonction en pseudo-code avec passage de paramètres et retour. |
| **4. Erreurs fréquentes** | **Oui** | Encadré `Piège — print n'est pas return` (`chapitre7.html:91-96`, formulation Python `None`) + section `7. Erreurs classiques` (`385-395`, 5 items). |
| **5. Analogie** | **Partiel** | Simple métaphore « *brique de la décomposition* » (`chapitre7.html:52`), aucune analogie développée (ex. sous-traitant / machine entrée→sortie). |
| **6. Mnémotechnique** | **Non** | Aucun mnémotechnique. |
| **7. Récapitulatif** | **Oui** | Section `9. Révision active` (`chapitre7.html:409-433`) + `8. Méthodologie` (`397-407`) + `10. Test de maîtrise` (`435-446`). |
| **8. QCM compréhension + explication des mauvaises réponses** | **Partiel** | **7 questions** (`chapitre7.html:317-383`) : **2/7 testent Python** (`Q2 None`, `Q5 append`, violation Décision 2). **2/7 réfutent tous leurs distracteurs** : Q4 (`352-353`) et Q5 (`362-363`). Les 5 autres ne réfutent pas leurs distracteurs. |

- **Verdict Chapitre 7 : `INSUFFISANT`** — Trois des quatre sections sont uniquement en Python, un renvoi interne pointe vers des « structures au module 8 » qui n'existent pas (`chapitre7.html:141`), `Procédure` ne tourne pas dans le moteur, et `algo-c7-e2` contraint l'élève à utiliser une variable globale en contradiction frontale avec le cours et le QCM Q6 de la même page !

---

### Chapitre 8 — Tableaux à deux dimensions et chaînes
- **Sources** : `b1-algo/chapitres/chapitre8.html`, `server/exercises/b1-algo.js:1055-1206`.

| Critère | Statut | Preuve (`fichier:ligne`) & court extrait verbatim |
|---|---|---|
| **1. Prérequis annoncés** | **Non** | Aucun encadré prérequis (`chapitre8.html:41-64`). |
| **2. Notion expliquée avant d'être utilisée** | **Non** | **Ruptures cumulées (Décisions 1 & 2)** : (a) **§2 Parcours (`95-123`), §3 Code des diagonales (`134-138`) et §4 Chaînes (`142-167`) ne contiennent AUCUN bloc pseudo-code** (seulement Python et Pascal !). (b) **Conflit frontal d'indexation et de syntaxe** : §1 (`chapitre8.html:70`) enseigne `Tableau T[1..L, 1..C] : Entiers`, `Pour i de 1 à L`, `Lire T[i, j]` et §3 (`130-132`) met en avant `T[i, n + 1 - i]` en 1-based — mais `algo-c8-e1` et `algo-c8-e2` (`184-187,231-234`) imposent `Tableau m[l][c]`, `Pour i De 0 A l - 1`, `m[i][j]` et `m[i][n - 1 - i]` en 0-based (parce que le moteur plante sur `T[1..L, 1..C]` et `T[i, j]`). (c) **`algo-c8-e3`** (`293,304`, `b1-algo.js:1198-1199`) exige `Longueur(mot)`, `Pas -1` et la concaténation `&`, **trois éléments jamais enseignés en pseudo-code** dans le chapitre (seulement `length`/`len` et `range(..., -1)`). |
| **3. Exemples résolus pas à pas** | **Non** | Aucune matrice concrète tracée cellule par cellule ni trace d'inversion de mot (`bonjour` → `r` → `ru` → ...). |
| **4. Erreurs fréquentes** | **Oui** | Encadré `Piège — deux conventions d'indices` (`chapitre8.html:88-93`, tutoiement isolé « *retranscris-les* » vs vouvoiement du chapitre !) + section `7. Erreurs classiques` (`371-381`, 5 items). |
| **5. Analogie** | **Oui** | Amphithéâtre (rangées et sièges, `chapitre8.html:50-52`) + main qui descend une page / œil qui balaie la ligne (`106-110`). |
| **6. Mnémotechnique** | **Non** | Aucun mnémotechnique. |
| **7. Récapitulatif** | **Oui** | Section `9. Révision active` (`chapitre8.html:395-419`) + `8. Méthodologie` (`383-393`) + `10. Test de maîtrise` (`421-432`, tutoiement isolé « *revérifie* » en `428`). |
| **8. QCM compréhension + explication des mauvaises réponses** | **Partiel** | **6 questions** (`chapitre8.html:312-369`) : **2/6 testent Python** (`Q1 M[1][2]`, `Q5 len("algo")`, violation Décision 2). **1/6 réfute tous les distracteurs** : Q2 (`329-331`). Les 5 autres ne réfutent pas leurs distracteurs. |

- **Verdict Chapitre 8 : `INSUFFISANT`** — Trois sections sur quatre sont dépourvues de pseudo-code, la syntaxe pseudo-code enseignée en §1 (`T[1..L, 1..C]`, `T[i, j]`, 1-based) est totalement incompatible avec le moteur et contredite 110 lignes plus bas par les exercices (`m[l][c]`, `m[i][j]`, 0-based), et `algo-c8-e3` requiert `Longueur`, `Pas -1` et `&` jamais enseignés en pseudo-code.

---

### Chapitre 9 — Algorithmes classiques : tris, dichotomie, récursivité
- **Sources** : `b1-algo/chapitres/chapitre9.html`, `server/exercises/b1-algo.js:1211-1415`.

| Critère | Statut | Preuve (`fichier:ligne`) & court extrait verbatim |
|---|---|---|
| **1. Prérequis annoncés** | **Non** | Aucun encadré prérequis (`chapitre9.html:41-64`). |
| **2. Notion expliquée avant d'être utilisée** | **Non** | **Ruptures (Décisions 1 & 2)** : (a) **§1 Tri à bulles (`70-72`) et §4 Récursivité (`133-141`) n'ont AUCUN bloc pseudo-code** (seulement Python !) ; (b) §3 Dichotomie (`103`) donne un pseudo-code **1-based** (`début ← 1 ; fin ← n`, **qui en plus oublie `FinSi`** !), tandis que `algo-c9-e2` (`240,276`, `b1-algo.js:1323-1328`) impose du **0-based** et ajoute `+ 1` à l'affichage ; (c) `algo-c9-e3` (`331`, `b1-algo.js:1403`) exige `Abs(a)` (seul `abs(a)` Python est mentionné en `140,142`) ; (d) `algo-c9-e1` (`b1-algo.js:1267-1273`) exige la concaténation `&` jamais enseignée. |
| **3. Exemples résolus pas à pas** | **Oui** | Deux vrais déroulés pas à pas : **table de trace du tri à bulles** sur `5 2 8 1` (4 passages, échanges listés, `chapitre9.html:85-97`) + **schéma complet de la pile d'appels** de `Fact(3)` en descente et remontée (`154-167`), plus tableau d'appels `puissance`/`pgcd` (`144-152`). En revanche, aucune trace pas à pas de recherche dichotomique sur un tableau trié ! |
| **4. Erreurs fréquentes** | **Oui** | Encadré `Piège — un tableau non trié` (`chapitre9.html:115-120`) + section `7. Erreurs classiques` (`397-407`, 5 items). |
| **5. Analogie** | **Oui** | Dictionnaire de 1 000 pages ouvert au milieu (`chapitre9.html:50-52`) + valeur qui « remonte » comme une bulle (`68`). |
| **6. Mnémotechnique** | **Oui** | `Mnémotechnique` (`chapitre9.html:169-174`) : « *D'abord la base, ensuite la baisse* » — excellent moyen mémoriel pour structurer toute fonction récursive. |
| **7. Récapitulatif** | **Oui** | Section `9. Révision active` (`chapitre9.html:421-445`) + `8. Méthodologie` (`409-419`) + `10. Test de maîtrise` (`447-458`). |
| **8. QCM compréhension + explication des mauvaises réponses** | **Partiel** | **6 questions** (`chapitre9.html:339-395`) : 3 de compréhension (`Q3`, `Q4`, `Q6`). **1/6 réfute tous les distracteurs** : Q6 (`392-393` : « *pour a = -8, c'est 8, donc ni 0 ni a. Pour a = 0, la convention retenue donne 0.* »). Les 5 autres ne réfutent pas leurs distracteurs (ex. Q1 `347` ne précise pas que le distracteur 1 est le tri par sélection). |

- **Verdict Chapitre 9 : `ACCEPTABLE AVEC LACUNES`** — Très bon effort pédagogique sur les traces (bulles, pile `Fact(3)`), les analogies et le mnémotechnique récursif, mais dégradé par l'absence de pseudo-code en §1 et §4, l'oubli de `FinSi` en `chapitre9.html:103`, et la rupture 1-based cours vs 0-based exercices.

---

### Chapitre 10 — Du pseudo-code au programme
- **Sources** : `b1-algo/chapitres/chapitre10.html`, `server/exercises/b1-algo.js:1420-1593`.

| Critère | Statut | Preuve (`fichier:ligne`) & court extrait verbatim |
|---|---|---|
| **1. Prérequis annoncés** | **Non** | Tag « Synthèse B1 » (`chapitre10.html:45`) et rappel général en `51-52`, sans liste explicite de prérequis vérifiables. |
| **2. Notion expliquée avant d'être utilisée** | **Non** | **Ruptures (Décisions 1 & 2)** : (a) **Tout le chapitre 10 repose sur la traduction Pseudo-code → Pascal / Python** (`chapitre10.html:51,60,67-107`, violation directe de la Décision 2), ce qui rend même l'intitulé de `algo-c10-e2` (« *Traduisez-le exactement* », `265`) absurde : on demande à l'élève de traduire du pseudo-code... en pseudo-code ! (b) **§3 (`154-158`) et §4 (`171-182`) n'ont AUCUN pseudo-code** (seulement Python !). (c) `algo-c10-e3` (`307,334`, `b1-algo.js:1549,1569,1578`) requiert `Longueur` et `Formater` jamais enseignés en pseudo-code (et son `takeaway` `b1-algo.js:1592` parle hors-sujet d'une structure de données file FIFO avec défilement et capacité !). (d) Le pseudo-code §1 (`81`) utilise `Si i mod 2 = 0 Alors S ← S + i` **sans `FinSi`** (syntaxe sur une ligne non supportée par `pseudo-code-engine.js:596-599` !). |
| **3. Exemples résolus pas à pas** | **Oui** | Table de trace complète sur 6 tours (`chapitre10.html:120-131` : `n = 6`, colonnes `Tour`, `i au début`, `i mod 2 = 0 ?`, `S après`, `i après`, résultat `12`) + déroulé chiffré de la file d'attente `5, 10, 2` → attentes `0, 5, 15` (`183-184`). |
| **4. Erreurs fréquentes** | **Oui** | Tableau diagnostic `Erreur / Symptôme / Remède` (5 lignes, `chapitre10.html:143-150`) + encadré `Piège — corriger sans d'abord observer` (`160-165`) + `7. Erreurs classiques` (`399-409`, 5 items). |
| **5. Analogie** | **Oui** | `Intuition` (`chapitre10.html:109-114`) : « *Le pseudo-code est un plan d'architecte, le programme est la maison.* » |
| **6. Mnémotechnique** | **Oui** | `Mnémotechnique` (`chapitre10.html:187-192`) : « *Lire, calculer, afficher* » + rappel `La règle des trois points` (`133-139`, tutoiement isolé « *vérifie* » en `137`). |
| **7. Récapitulatif** | **Oui** | Section `9. Révision active` (`chapitre10.html:423-447`) + `8. Méthodologie` (`411-421`) + `10. Test de maîtrise` (`449-460`). |
| **8. QCM compréhension + explication des mauvaises réponses** | **Non** | **6 questions** (`chapitre10.html:342-397`) : 5 déclaratif/méthode + 1 compréhension (`Q5` première personne en file d'attente). **0/6 réfutent les distracteurs** : toutes se limitent à 1 phrase affirmant la bonne réponse. |

- **Verdict Chapitre 10 : `ACCEPTABLE AVEC LACUNES`** — Bonne synthèse méthodologique (table de trace, diagnostic par divergence, découpage en fonctions), mais son objectif même (« traduire en Pascal et en Python ») est obsolète sous la Décision 2 (rendant `algo-c10-e2` tautologique), §3-§4 sont 100 % Python, et 0/6 QCM réfutent les distracteurs.

---

## 5. Matrice complète `Notion → Introduite / Expliquée / Illustrée / Pratiquée / Évaluée` par chapitre

| Chapitre | Notion | Introduite (`fichier:ligne`) | Expliquée (Oui/Partiel/Non + réf.) | Illustrée par ex. résolu (Oui/Partiel/Non + réf.) | Pratiquée en exercice (IDs + conforme Déc.1 ?) | Évaluée en QCM (Q# + réf.) | Diagnostic (trou pédagogique / rupture) |
|---|---|---|---|---|---|---|---|
| Ch. 1 | Définition d'un algorithme (entrée → traitement → sortie) | `chapitre1.html:68-70` | Oui (`68-70`) | Oui (recette thé `80-85`) | `algo-c1-e1..e3` — Oui | Q4 (`333`) | Socle bien posé |
| Ch. 1 | Propriétés d'un algorithme : Fini, Non ambigu | `chapitre1.html:72-75` | Oui (`74-75`) | Oui (`83-84`, eau 90 °C / 3 min) | Non | Q1, Q6 (`306,351`) | Q6 très bonne question de compréhension |
| Ch. 1 | Propriétés d'un algorithme : Effectif, Général | `chapitre1.html:76-77` | Oui (`76-77`) | Partiel (aire de *n'importe quel* rectangle `77`) | `algo-c1-e1` — Oui (implicitement) | Non | Jamais évaluées en QCM |
| Ch. 1 | Variable vs Constante & règles d'identificateur (`_`, pas de chiffre initial) | `chapitre1.html:88-91` | Oui (`88-91`) | Partiel (`longueur_1` vs `1_longueur`, `prix-ht` `91`) | `algo-c1-e1..e3` — Oui | Non | Jamais évaluées en QCM Ch.1 |
| Ch. 1 | Aperçu des 5 types (`Entier`, `Réel`, `Caractère`, `Chaîne`, `Booléen`) | `chapitre1.html:92` | Partiel (renvoyé au Ch.2) | Non | `algo-c1-e1..e3` (`Entier` seul) — Oui | Non (Ch.2 Q6) | `Caractère` jamais pratiqué dans tout le cours |
| Ch. 1 | Les 3 structures de contrôle (séquence, test alternatif, boucle) | `chapitre1.html:95-101` | Oui (`95-101`) | Non | Séquence en `algo-c1-e1..e3` — Oui | Q2 (`315`) | Bonne vue d'ensemble |
| Ch. 1 | En-tête `Algorithme`, `Variable`, `Début...Fin`, `Lire`, `Écrire`, `←`, `×` | `chapitre1.html:103-122` | Oui (`104-122`) | Partiel (`AireRectangle` `111-122`) | `algo-c1-e1..e3` — **Non conforme** (`←` et `×` plantent le moteur ; exos imposent `<-`, `*`, `Afficher`) | Q4 (`333`) | **Rupture Décision 2** : le 1er algorithme du cours crashe dans `pseudo-code-engine.js` |
| Ch. 1 | Table de trace séquentielle | `chapitre1.html:145-166` | Oui (`146-166`) | Oui (`148-166`, `a=5, b=3` → `16`) | Non | Q5 (`342`) | Excellente trace pas à pas |
| Ch. 1 | Division entière et reste (`DIV`/`MOD` vs Python `//`/`%`) | `chapitre1.html:168-176` | **Partiel** (encadré enseigne Python `//` et `%`, pas pseudo-code `DIV`/`MOD` !) | Non | `algo-c1-e2`, `algo-c1-e3` — **Non conforme** (`b1-algo.js:103,142-145` exigent `DIV`/`MOD`) | Non en Ch.1 (Ch.2 Q2-Q3) | **Violation Décision 1 & 2** : texte en Python `//`/`%`, exercices en pseudo-code `DIV`/`MOD` |
| Ch. 1 | Syntaxe Pascal (`program`, `:=`, `writeln`) et Python (`input`, `print`) | `chapitre1.html:124-143` | Oui (`124-143`) | Non | Non (exercices en pseudo-code !) | Q3 (`324`, Pascal `:=`) | **Violation Décision 2** (à supprimer) |
| Ch. 2 | Déclaration `Variable nom : Type` et types `Entier`, `Réel`, `Chaîne`, `Booléen` | `chapitre2.html:66-91` | Oui (`67-91`) | Non | `algo-c2-e1..e3` — Partiel (aucun starter ne déclare de `Variable`) | Q6 (`333`) | Syntaxe `Variable` enseignée mais absente des starters Ch.2 |
| Ch. 2 | Affectation (`←`), écrasement et incrémentation (`x ← x + 1`) | `chapitre2.html:93-108` | Oui (`94-108`) | Non (2 lignes `98`, sans trace) | `algo-c2-e1..e3` — **Non conforme** (`←` rejeté par le moteur) | Q1 (`288`) | **Rupture Décision 2** (`←` → `<-`) |
| Ch. 2 | Quotient entier (`div`) | `chapitre2.html:110-121` | Oui (`111-121`) | Partiel (`17 div 5 = 3`) | `algo-c2-e3` (mixé avec `TantQue`) — Partiel | Q3 (`306`) | Section négatifs mélange Free Pascal et Python (`123-133`) |
| Ch. 2 | Reste entier (`mod`) et identité `a = (a div b) × b + (a mod b)` | `chapitre2.html:110-140` | Oui (`111-140`) | Partiel (`17 mod 5 = 2`) | `algo-c2-e3` (mixé avec `TantQue`) — Partiel | Q2 (`297`) | Identité euclidienne jamais évaluée en QCM |
| Ch. 2 | Échange de deux variables via variable temporaire `temp` | `chapitre2.html:142-158` | Oui (`143-158`) | Non (pas de trace de l'écrasement) | `algo-c2-e1` — Oui | Q5 (`324`) | Bien pratiquée ; manque une trace avant/après |
| Ch. 2 | Prédéfini `Formater(valeur, decimales)` | **Jamais introduite dans le cours** | **Non** | **Non** | `algo-c2-e2` — **Non conforme** (`chapitre2.html:216,240`, `b1-algo.js:228`) | Non | **Violation Décision 1** : prédéfini non enseigné |
| Ch. 2 | Boucle `TantQue` pour extraire les chiffres d'un entier | **Non introduite en Ch.2** (Ch.5 `chapitre5.html:66-79`) | **Non** en Ch.2 | **Non** en Ch.2 | `algo-c2-e3` — **Non conforme** (`b1-algo.js:265-268`) | Non en Ch.2 (Ch.5 Q1) | **Violation majeure Décision 1** : 3 chapitres trop tôt ! |
| Ch. 2 | Comparaison Pascal (`=` vs `:=`) | `chapitre2.html:94` | Partiel | Non | Non | Q4 (`315`) | **Violation Décision 2** |
| Ch. 3 | Test alternatif simple (`Si...Alors...FinSi`) | `chapitre3.html:66-68` | Partiel (pas de bloc pseudo-code dédié au simple) | Non | `algo-c3-e2` — Oui | Q1 (`267`) | Manque un bloc pseudo-code dédié au `Si` simple |
| Ch. 3 | Test alternatif double (`Si...Alors...Sinon...FinSi`) & opérateurs `≥`, `≤` | `chapitre3.html:67-78` | Oui (`67-78`) | Non | `algo-c3-e1`, `algo-c3-e3` — **Partiel** (`≥` du cours plante le moteur → `>=`) | Q1 (`267`) | **Rupture Décision 2** (`≥` non reconnu) |
| Ch. 3 | Cascade `Si ... Sinon Si ... Sinon ... FinSi` et ordre des seuils | `chapitre3.html:87-108` | Oui (`88-108`) | Non (analogie péages `105-107`, pas de trace) | `algo-c3-e1` — **Non conforme** (`Sinon Si` plante le moteur → 2 `FinSi` requis, `b1-algo.js:315-321`) | Q2, Q3 (`276,286`) | **Rupture Décision 2** : moteur rejette `Sinon Si` |
| Ch. 3 | Choix multiple `Selon ... Faire ... Sinon ... FinSelon` | `chapitre3.html:110-120` | Oui (`111-114`) | Non | **Non** (absent des exercices ET absent du moteur !) | Q4 (`295`) | Jamais pratiquée + **moteur ne supporte pas `Selon`** |
| Ch. 3 | Connecteurs logiques `ET`, `OU` et parenthésage | `chapitre3.html:122-134` | Partiel (exemples uniquement Pascal/Python `129-133`, zéro pseudo-code) | Non | `algo-c3-e3` — Partiel (`<>` utilisé sans avoir été enseigné en pseudo-code) | Q5 (`304`, `and` Pascal/Python) | Zéro exemple en pseudo-code ; Q5 utilise `and` |
| Ch. 3 | Connecteur logique `NON` | `chapitre3.html:127` | Partiel (1 ligne de tableau `127`, aucun exemple) | Non | Non en Ch.3 (utilisé en Ch.9 `algo-c9-e2`, `b1-algo.js:1340`) | Non | Jamais illustré ni évalué en Ch.3 |
| Ch. 3 | Concaténation de chaînes `&` | **Jamais introduite dans le cours** | **Non** | **Non** | `algo-c3-e2` — **Non conforme** (`b1-algo.js:370`) | Non | **Violation Décision 1** |
| Ch. 3 | Piège syntaxique Pascal `; else` | `chapitre3.html:80-85` | Oui (`81-84`) | Non | Non | Q6 (`313`) | **Violation Décision 2** |
| Ch. 4 | Boucle compteur `Pour i de début à fin Faire ... FinPour` (bornes incluses) | `chapitre4.html:65-78` | Oui (`66-78`) | Partiel (sortie `1..5` `74-78`) | `algo-c4-e1..e3` — Oui | Q1 (`259`) | Bien pratiquée ; `à` non coloré par Monarch (`code-lab.js:315`) |
| Ch. 4 | Boucle décroissante (`Pas -1` vs Pascal `downto` / Python `range(-1)`) | `chapitre4.html:67,88` | **Partiel** (`downto` Pascal et `range` Python ; `Pas -1` **jamais enseigné** en pseudo-code) | Non | Non en Ch.4 (requis au Ch.8 `algo-c8-e3`, `b1-algo.js:1198`) | Q5 (`295`, Pascal `downto`) | **Violation Décision 1 & 2** (`Pas -1` non enseigné) |
| Ch. 4 | Convention de bornes Pascal (`to`, incluse) vs Python (`range`, exclue) | `chapitre4.html:80-91` | Oui (`81-90`) | Non | Non | Q2, Q3 (`268,277`) | **Violation Décision 2** (2/6 QCM hors pseudo-code) |
| Ch. 4 | Accumulateur de somme (initialisé à 0 avant la boucle) | `chapitre4.html:93-110` | Oui (`94-110`) | Non (pas de table de trace) | `algo-c4-e2` — Oui | Non | Bien pratiqué, non évalué en QCM |
| Ch. 4 | Accumulateur de produit (initialisé à 1, convention `0! = 1`) | `chapitre4.html:95,111-112` | Oui (`95,111-112`) | Non | `algo-c4-e3` — Oui | Q4 (`286`) | Bien pratiqué et évalué |
| Ch. 4 | Boucles `Pour` imbriquées (produit du nombre de tours) | `chapitre4.html:116-122` | Partiel (**code Python uniquement**, zéro pseudo-code !) | Non | Non en Ch.4 (pratiqué au Ch.8 `c8-e1`) | Q6 (`304`) | **Violation Décision 2** + non pratiqué en Ch.4 |
| Ch. 5 | Boucle `TantQue ... Faire ... FinTantQue` (test avant, ≥ 0 tour) | `chapitre5.html:66-79` | Oui (`67-79`) | Non | `algo-c5-e1..e3` — Oui | Q1, Q5 (`287,324`) | Bien aligné |
| Ch. 5 | Boucle `Répéter ... Jusqu'à` (test après, ≥ 1 tour, arrêt quand vrai) | `chapitre5.html:81-109` | Oui (`82-109`) | Non | **Non** (jamais pratiquée dans aucun exercice !) | Q2, Q4, Q5 (`296,315,324`) | Expliquée et évaluée, mais zéro exercice pratique |
| Ch. 5 | Boucle infinie & règle des trois points (init, condition, progression) | `chapitre5.html:111-126` | Oui (`112-126`) | Non | `algo-c5-e1..e3` — Oui (implicitement) | Q3 (`305`) | Bonne méthode |
| Ch. 5 | Preuve de terminaison (entier décroissant vs réel divisé par 2) | `chapitre5.html:128-135` | Oui (`128-135`, code `130-133` Python uniquement) | Partiel (contre-exemple `x/2` `134-135`) | Non | Q6 (`333`) | Q6 exemplaire (réfute les 2 distracteurs) |
| Ch. 5 | Suite/conjecture de Syracuse & inégalité `≠` / `<>` | `chapitre5.html:137-157` | Oui (`138-157`, pseudo-code utilise `≠`, `div`, `×`) | Non (pas de trace dans le cours) | `algo-c5-e3` — **Partiel** (moteur refuse `≠` → `<>` ; solution utilise `/` réel au lieu de `DIV` `b1-algo.js:668`) | Non | **Rupture Décision 2** (`≠` cassé) + incohérence `/` vs `DIV` |
| Ch. 6 | Déclaration et remplissage d'un tableau 1D (`Tableau t[n]`) | `chapitre6.html:67-88` | Oui (`68-88`, mais dérive 0-based `72`) | Non | `algo-c6-e1..e3` — **Non conforme Déc.2** (0-based forcé) | Q1, Q2 (`292,301` Python) | **Violation Décision 2** (0-based + Q2 Python) |
| Ch. 6 | Parcours d'un tableau (somme en un parcours) | `chapitre6.html:90-100` | Partiel (**code Python uniquement**, zéro pseudo-code !) | Non | `algo-c6-e1` — Partiel (0-based) | Non | **Violation Décision 2** : zéro pseudo-code en §2 |
| Ch. 6 | Recherche du maximum/minimum (initialisation au 1er élément, pas à 0) | `chapitre6.html:93-106` | Oui (`102-106`, code Python `93-97`) | Non | `algo-c6-e1` — Partiel (0-based) | Q3 (`310`) | Manque le pseudo-code du parcours |
| Ch. 6 | Recherche séquentielle (première occurrence ou absent) & `SortirDeBoucle` | `chapitre6.html:108-121` | Partiel (`SortirDeBoucle` utilisé ligne `109` sans définition) | Non | `algo-c6-e2` — Partiel (sortie 1-based via `i + 1` depuis 0-based !) | Q4 (`319`) | Contorsion `i + 1` inutile si indexation 1-based |
| Ch. 6 | Tri par sélection (zone triée + recherche du minimum restant) | `chapitre6.html:123-132` | Oui (`124-132`) | Non (aucune trace étape par étape) | `algo-c6-e3` — Partiel (`&` non enseigné `b1-algo.js:853`) | Q5, Q6 (`328,337`) | Manque une trace pas à pas du tri |
| Ch. 6 | Instruction `Échanger t[a] et t[b]` | `chapitre6.html:124` | Partiel (utilisée en `124` sans définition syntaxique) | Non | `algo-c6-e3` — **Non conforme** (`Échanger` plante le moteur → 3 lignes `temp`) | Non | **Rupture Décision 2** : `Échanger` absent du moteur et de Monarch |
| Ch. 7 | Fonction (`Fonction ... Retourner ... FinFonction`) & `Retourner` ≠ `Afficher` | `chapitre7.html:66-96` | Oui (`67-96`, piège formulé avec Python `None`) | Non | `algo-c7-e1` — Oui | Q1, Q2 (`None`), Q4 (`319,328,346`) | Q2 teste Python `None` (Déc.2) |
| Ch. 7 | Procédure (`Procédure ... FinProcédure`) | `chapitre7.html:67-70` | Oui (`68,70`) | Non | **Non** (**non supportée par `pseudo-code-engine.js`** !) | Q1 (`319`) | Jamais pratiquée + **moteur ne supporte pas `Procédure`** |
| Ch. 7 | Portée locale des variables et paramètres | `chapitre7.html:98-106` | Oui (`99-106`) | Non | `algo-c7-e1`, `algo-c7-e3` — Oui | Q3 (`337`) | OK sur le concept |
| Ch. 7 | Passage de liste par référence / mutation en place (`append` Python) | `chapitre7.html:108-123` | Oui (**100 % Python** `108-123`) | Oui (`111-123`, trace Python `remplacer`/`ajouter`) | Non | Q5 (`356`, Python `append`) | **Violation Décision 2** (spécifique Python) |
| Ch. 7 | Variables globales (à éviter pour l'autonomie et les tests) | `chapitre7.html:105,125-130` | Oui (`125-130`) | Non | `algo-c7-e2` — **CONTREDIT LE COURS** (force `Variables maximum : Entier` globale !) | Q6 (`366`) | **Contradiction frontale** : l'exercice impose ce que §2 et Q6 condamnent |
| Ch. 7 | Renvoyer plusieurs valeurs (couple Python / `var` ou enregistrement Pascal) | `chapitre7.html:132-141` | Partiel (Python tuple `135-139` + faux renvoi au « module 8 » `141` !) | Non | `algo-c7-e2` — **Non conforme** (contourné par globale + `Longueur`/`Formater` non enseignés) | Non | Faux renvoi vers un Ch.8 qui ne traite pas les structures |
| Ch. 7 | Décomposition en fonctions à responsabilité unique & réutilisation | `chapitre7.html:143-156` | Partiel (**code Python uniquement** `146-155`) | Non | `algo-c7-e3` (`est_premier` + `compte_premiers`) — Oui | Q7 (`375`) | Bon exercice `c7-e3`, mais §4 manque de pseudo-code |
| Ch. 8 | Matrice 2D : déclaration `Tableau T[1..L, 1..C]` et accès `T[i, j]` | `chapitre8.html:66-93` | Oui (`67-93`, 1-based en pseudo-code `70`) | Non | `algo-c8-e1` — **Non conforme** (moteur refuse `1..L`, `T[i, j]` → impose `m[l][c]`, `m[i][j]`, 0-based) | Q1 (`314`, Python `M[1][2]`) | **Rupture majeure Décision 2** |
| Ch. 8 | Parcours complet d'une matrice par double boucle (lignes × colonnes) | `chapitre8.html:95-110` | Partiel (**code Python uniquement** `98-101`, zéro pseudo-code) | Non | `algo-c8-e1` — Partiel (0-based) | Q2 (`323`) | **Violation Décision 2** ; Q2 réfute bien ses distracteurs |
| Ch. 8 | Indice linéaire sur matrice (`//` et `%`) | `chapitre8.html:112-123` | Partiel (`<details>` 100 % Python) | Non | Non | Non (mentionné en Q2 exp `330`) | Jamais pratiqué ni évalué |
| Ch. 8 | Diagonale principale `T[i, i]` | `chapitre8.html:125-140` | Oui (`126-140`, code Python `134-138`) | Non | `algo-c8-e2` — Partiel (0-based `m[i][i]`) | Q3 (`334`) | Manque le pseudo-code |
| Ch. 8 | Anti-diagonale `T[i, n + 1 - i]` (1-based) vs `m[i][n - 1 - i]` (0-based) | `chapitre8.html:127-140` | Oui (`127-140`) | Non | `algo-c8-e2` — **Non conforme** (impose `n - 1 - i` 0-based vs `n + 1 - i` évalué en Q4) | Q4 (`343`, 1-based `n + 1 - i`) | Contradiction interne entre Q4 (1-based) et `c8-e2` (0-based) |
| Ch. 8 | Chaîne de caractères : indexation & fonction `Longueur(s)` | `chapitre8.html:142-156` | Partiel (**Pascal `length` / Python `len` uniquement** ; `Longueur` **jamais enseigné** en pseudo-code) | Non | `algo-c8-e3` — **Non conforme** (`Longueur` non enseigné ; 0-based) | Q5 (`352`, Python `len`) | **Violation Décision 1 & 2** |
| Ch. 8 | Inversion d'une chaîne par parcours décroissant (`Pas -1`) et concaténation (`&`) | `chapitre8.html:157-167` | Partiel (**Python `range(..., -1)` et `+=` uniquement** ; `Pas -1` et `&` absents) | Non | `algo-c8-e3` — **Non conforme** (`Pas -1` et `&` jamais enseignés en pseudo-code) | Q6 (`361`) | **Violation Décision 1 & 2** |
| Ch. 9 | Tri à bulles (échanges voisins, rétrécissement de zone, au plus `n - 1` passages) | `chapitre9.html:66-76` | Partiel (**code Python uniquement** `70-72`, zéro pseudo-code) | Oui (table de trace `5 2 8 1`, `88-97`) | `algo-c9-e1` — Partiel (0-based + `&` non enseigné) | Q1 (`341`) | Manque le pseudo-code complet du tri à bulles |
| Ch. 9 | Optimisation du tri à bulles par indicateur booléen d'échange | `chapitre9.html:78-83` | Oui (`79-82`, prose sans pseudo-code) | Oui (`93`, passage 4 sans échange → arrêt) | `algo-c9-e1` — Oui | Q2 (`350`) | Bien pratiqué et illustré |
| Ch. 9 | Recherche dichotomique : condition de validité (tableau trié) & complexité intuitive | `chapitre9.html:99-102,115-127` | Oui (`100-102,115-127`) | Partiel (calcul `2^10 > 1000` `124-126`) | `algo-c9-e2` — Oui | Q3 (`359`) | Bonne intuition sur l'efficacité |
| Ch. 9 | Recherche dichotomique : calcul du `milieu` et mise à jour des bornes (`début`/`fin`) | `chapitre9.html:103-113` | Oui (`103` 1-based **avec `FinSi` manquant** ; `104-113` Python 0-based) | Non (pas de trace dichotomique) | `algo-c9-e2` — **Non conforme** (0-based + `milieu + 1` vs 1-based du cours `103`) | Q4 (`368`, 1-based) | Bug syntaxique (`FinSi` oublié) + rupture 1-based/0-based |
| Ch. 9 | Récursivité : cas de base, cas récursif, pile d'appels (`Call Stack`) | `chapitre9.html:129-174` | Partiel (**code Python uniquement** `133-136`, zéro pseudo-code !) | Oui (pile `Fact(3)` `154-167` + table `puissance` `146-147`) | `algo-c9-e3` (`puissance`) — Oui | Q5 (`377`) | Excellente pédagogie de la pile, mais zéro pseudo-code |
| Ch. 9 | Algorithme d'Euclide récursif (`pgcd(a, b)`, cas négatifs `Abs(a)`, `pgcd(0,0)=0`) | `chapitre9.html:138-152` | Partiel (`abs(a)` Python `140,142`, pas `Abs` pseudo-code) | Partiel (table d'appels `148-151`) | `algo-c9-e3` — Partiel (`Abs` non enseigné en pseudo-code) | Q6 (`386`) | Q6 exemplaire (réfute les 2 distracteurs) |
| Ch. 10 | Traduction fidèle Pseudo-code → Pascal / Python (table d'équivalence) | `chapitre10.html:67-114` | Oui (`68-114`, mais `Si` sans `FinSi` ligne `81` !) | Partiel (somme des pairs traduite `81-105`) | `algo-c10-e2` — **Absurde sous Déc.2** (demande de traduire du pseudo-code en pseudo-code !) | Q1 (`344`) | **Violation centrale Décision 2** : section à recentrer sur le pseudo-code seul |
| Ch. 10 | Table de trace complète d'un algorithme à boucle (toutes variables + sortie) | `chapitre10.html:116-139` | Oui (`117-139`) | Oui (`121-131`, 6 tours pour `n = 6` → `12`) | Non | Q2, Q4 (`353,371`) | Bonne trace complète |
| Ch. 10 | Diagnostic et correction d'un algorithme par divergence (remises dégressives) | `chapitre10.html:141-165` | Partiel (tableau `143-150` + code remède **Python seul** `154-158`) | Non (pas de trace montrant la divergence) | `algo-c10-e1` — Partiel (impose 2 `FinSi` car `Sinon Si` cassé) | Q3 (`362`) | Manque la version pseudo-code + trace de divergence |
| Ch. 10 | Assemblage modulaire « Lire, calculer, afficher » (file d'attente) | `chapitre10.html:167-192` | Partiel (**code Python uniquement** `171-182`) | Partiel (calcul chiffré `5, 10, 2` → `20`, `6.67` `183-184`) | `algo-c10-e3` — **Non conforme** (`Longueur` et `Formater` jamais enseignés ; `takeaway` FIFO hors-sujet `b1-algo.js:1592`) | Q5, Q6 (`380,389`) | Zéro pseudo-code + `takeaway` hors-sujet |

---

## 6. Synthèse des priorités de remédiation prouvées (alignées Décisions 1 & 2)

1. **Adapter `assets/js/engines/pseudo-code-engine.js` à la notation du cours (Décision 2)** :
   - Supporter `←` (U+2190), `×`, `≤`, `≥`, `≠`, `−` dans le lexer (avant `isLetterChar` `pseudo-code-engine.js:97,245-319`).
   - Supporter les tableaux **indexés à partir de 1 (`1..n`)**, les déclarations à bornes `Tableau T[1..n]` et `Tableau T[1..L, 1..C]`, et l'accès `T[i, j]` (`pseudo-code-engine.js:406-422,686-699,836-844,956-1013`).
   - Ajouter `Échanger a et b` (`Échanger t[i] et t[j]`), `Sinon Si ... Alors`, `Selon ... Faire ... Sinon ... FinSelon`, et `Procédure ... FinProcédure` (ainsi que des paramètres en sortie `var`/enregistrement ou retour multiple pour éliminer la variable globale de `algo-c7-e2`).
2. **Corriger la coloration Monarch (`assets/js/code-lab.js:315-316`)** :
   - Remplacer `\b...\b` (cassé sur les lettres accentuées en début/fin de mot comme `Écrire` et `à`) par des frontières compatibles Unicode, ajouter `début`, `sinonsi`, `selon`, `finselon`, `échanger`/`echanger`, `procédure`/`procedure`, `finprocédure`/`finprocedure`, les prédéfinis (`Longueur`, `Formater`, `Abs`), et les opérateurs `←`, `×`, `≤`, `≥`, `≠`, `−`.
3. **Purger intégralement Pascal et Python de `b1-algo/` (Décision 2)** :
   - Réécrire `index.html`, `atelier.html` (`data-language="algo"`), `formules.html`, les 10 chapitres (notamment les sections 100 % Python de Ch.4 §3, Ch.6 §2, Ch.7 §2-§4, Ch.8 §2-§4, Ch.9 §1 & §4, Ch.10 §3-§4), les 11/61 QCM Pascal/Python, et unifier Ch.6 en indexation `1..n`.
4. **Corriger les violations de la Décision 1 dans les exercices (`server/exercises/b1-algo.js`)** :
   - Déplacer ou remplacer `algo-c2-e3` (exige `TantQue` en Ch.2) par un exercice purement séquentiel (`div`/`mod` sur un nombre à 3 chiffres fixé).
   - Enseigner explicitement `Formater`, `Longueur`, `Abs`, `Pas -1`, `SortirDeBoucle`, `&` dans le cours avant tout exercice qui les requiert (ou aligner les exercices sur `Écrire` sans nécessiter `&`).
   - Supprimer la variable globale dans `algo-c7-e2` (en contradiction avec Ch.7 §2 et Q6), ajouter des exercices sur `Selon`, `Répéter...Jusqu'à` et `Procédure`, et corriger le `takeaway` hors-sujet de `algo-c10-e3` (`b1-algo.js:1592`), les coquilles (`chapitre3.html:105` « *au premier barrière* », `chapitre8.html:91,428` et `chapitre10.html:137` tutoiements isolés, `chapitre7.html:141` faux renvoi « module 8 structures », `chapitre9.html:103` et `chapitre10.html:81` `FinSi` oubliés).
5. **Enrichir les QCM (55/61 sans réfutation complète)** : expliquer systématiquement pourquoi chaque distracteur est faux, et ajouter des exemples résolus pas à pas dans les chapitres 2, 3, 4, 6 et 8.
