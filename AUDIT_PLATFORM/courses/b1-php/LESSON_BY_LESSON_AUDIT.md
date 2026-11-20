# Audit du cours : b1-php — PHP (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Premiers pas en PHP ([chapitre1.html](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre1.html))
- **A. Intro** : Mise en situation claire reliant formulaire web et exécution serveur (`:48-53`), objectifs mesurables (`:55-64`).
- **B. Explication** : Très progressive : différence serveur Web vs CLI (`:71-75`), `<?php` sans `?>` final (`:88-94`), piège `'...'` vs `"..."` (`:100-104`), variables `$`, trame `trim(fgets(STDIN))` (`:119-128`). *Défaut de rendu grave* : la boîte `.pseudo` (`:122`) et le tableau de trace (`:148-150`) écrivent `$prix`, `$quantite`, `$total` en texte nu hors `<code>`, provoquant une **collision KaTeX `$ ... $`**.
- **C. Exemples** : Programme complet prix × quantité + trace pas à pas (`:138-152`), lisible et juste.
- **D. Mémorisation** : Encadrés Intuition, Erreurs classiques (note : `:351` `$prix, pas $x` déclenche aussi KaTeX), Méthodologie, Résumé et 8 notions claires.
- **E. Vérification / QCM** : 6 QCM pertinents et sans ambiguïté ; toutefois l’explication Q2 (`:294`: `$nom, $total : le dollar préfixe toute variable`) est rendue en maths KaTeX hors `<code>`.

### Chapitre 2 — Types, opérateurs et chaînes ([chapitre2.html](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre2.html))
- **A. Intro** : Concrète (bug prix tronqué `59 EUR` et casse `'CLAVIER'` vs `'clavier'`, `:48-53`).
- **B. Explication** : Table des 4 types (`int`, `float`, `string`, `bool`), cast explicite dès la lecture (`:66-85`), distinction `/` décimal vs `intdiv()` vs `%` (`:87-108`), `number_format($x, 2, '.', '')` (`:110-118`), tableau des 8 fonctions de chaîne (`:120-136`) et immuabilité (`:138-142`).
- **C. Exemples** : Exemples courts et clairs (`number_format(13.666)` → `13.67`, `2.5` → `2.50`). *Manque léger* : aucun exemple exécuté d’`explode()`/`implode()` ou de `substr()` dans des situations multi-champs avant le Ch. 7, et note que `str_contains()` exige PHP 8+ (bon à signaler pour B1 face à `CoursPHP.pdf` de 2012 qui utilise PHP 5).
- **D. Mémorisation** : Solide (5 pièges, 5 étapes, checklist, 8 notions, `:327-376`).
- **E. Vérification / QCM** : 6 QCM clairs (`:270-325`), bien alignés avec les exercices `php-c2-e1..e3`.

### Chapitre 3 — Conditions ([chapitre3.html](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre3.html))
- **A. Intro** : Livraison 50 EUR, mot de passe, mentions (`:48-54`).
- **B. Explication** : Test simple/double (`:67-85`), piège `if ($nom = "admin")` (`:86-91`), cascade `if / elseif / else` et règle d’ordre décroissant (`:93-113`), `&&`, `||`, `!` et priorité (`:115-134`), `==` vs `===` (`:135-145`), ternaire (`:146-151`).
- **C. Exemples** : Lisibles et directement exploitables dans les 3 exercices.
- **D. Mémorisation** : Pertinente (`elseif` vs `elif`, bornes, ordre de cascade).
- **E. Vérification / QCM** : 6 QCM pertinents (`:272-327`), y compris `12 <= $age <= 17` comme distracteur réaliste issu de Python (`:295`).

### Chapitre 4 — Boucles ([chapitre4.html](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre4.html))
- **A. Intro** : Répétition table, somme, compte à rebours (`:48-54`).
- **B. Explication** : 3 parties du `for` avec table de trace (`:67-87`), borne `<` vs `<=` (`:88-93`), pas négatif (`:95-108`), accumulateurs `0` vs `1` (`:109-130`), `while` et ses 3 règles (`:132-143`), boucles imbriquées (`:144-149`, renvoi au cours d’algorithmique). *Défaut de rendu* : l’en-tête du tableau de trace `:80` (`$i (début)`, `$i <= 5 ?`, `$i (après pas)`) contient 3 `$i` dans la même balise/ligne HTML et déclenche KaTeX hors `<code>` !
- **C. Exemples** : Compte à rebours, somme, puissances de 2 (`:71-124`) — préparent directement `php-c4-e1..e3`.
- **D. Mémorisation** : Solide ; à `:361` `$i <= $n` hors `<code>` provoque une collision KaTeX.
- **E. Vérification / QCM** : **Défaut double à la Q2 (`:285-293`)** : les 3 options écrivent `for ($i = n; ...)` et `for ($i = 1; $i >= n; ...)` en **oubliant le `$` obligatoire sur la variable `$n`** (pourtant souligné partout en Ch. 1 et Mémo `:212` !), et les 2 `$i` de chaque `<button class="opt">` sans `<code>` déclenchent **KaTeX sur `= n;` et `= 1;`** !

### Chapitre 5 — Tableaux indexés ([chapitre5.html](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre5.html))
- **A. Intro & B. Explication** : Bonne introduction (`0..n-1`, `$tab[]`, `foreach` vs `for`, somme + maximum initialisé à `$notes[0]`, `array_search` avec `=== false`, tri par sélection avec temporaire ou `[$a, $b] = [$b, $a]`, `:48-156`).
- **C. Exemples** : Complets (y compris lecture STDIN en boucle et tri par sélection détaillé, `:78-156`).
- **D. Mémorisation** : Bonne insistance sur `$notes[0]` vs `0` et `=== false` (`:362-410`), toutefois `:296` et `:318-320` dans Q2 contiennent `$tab`/`$v` hors `<code>` (collision KaTeX potentielle si 2 `$` dans le même bouton : `$tab[0] = $v;`!).
- **E. Vérification / QCM** : 6 QCM pertinents (`:305-360`), avec Q2 (`$tab[0] = $v;` / `$tab[] = $v;` / `push($tab, $v);`) rendu via KaTeX faute de balises `<code>` dans les `<button class="opt">` (`:318-319`).

### Chapitre 6 — Fonctions ([chapitre6.html](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre6.html))
- **A. Intro & B. Explication** : Claire sur `function`, `return` vs `echo`, retour de couple par tableau `[...]`, portée locale (sans `global`), décomposition. *Défaut rédactionnel mineur* : `:78` contient une faute de français (« La déclaration exécute rien » sans « n’ », déjà repérée).
- **C. Exemples** : Bons exemples (prix ticket, couple `stats()`).
- **D. Mémorisation** : Complète (`:368-416`).
- **E. Vérification / QCM** : 6 QCM corrects (`:311-366`), mais Q1 `:316` (`function $calcul($n)`) et Q4 `:342` (`return [$moyenne, $maximum];`) ont 2 `$` hors `<code>`, capturés par KaTeX !

### Chapitre 7 — Tableaux associatifs ([chapitre7.html](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre7.html))
- **A. Intro & B. Explication** : Excellente passerelle entre tableau associatif et ligne de résultat PDO (`:48-53`). Syntaxe `=>`, `isset()`, `foreach ($stock as $nom => $quantite)`, compteur d’occurrences, maximum par clé, `fusionner($a, $b)`. *Défaut technique + rendu* :
  - `:109` `($compteur[$mot]++ sur null)` hors `<code>` déclenche KaTeX !
  - `:123` initialise `$max = 0;` dans l’exemple de maximum par clé (en rupture avec le principe enseigné au Ch. 5 `:118` si des valeurs étaient nulles ou négatives ; de plus `''` comme `$refMax` si tout est `0`).
- **C. Exemples** : Très bien alignés avec les exercices `c7-e1..e3`.
- **D. Mémorisation** : Solide ; `:376` `foreach ($tab as $cle => $valeur)` hors `<code>` déclenche KaTeX.
- **E. Vérification / QCM** : **Question dupliquée** : Q6 `:342` (`Sous quelle forme PDO rend-il chaque ligne de résultat ?`) anticipe une notion du Ch. 8 et se retrouve **identique mot pour mot** en `chapitre8.html:342` ! Q2 `:303` (`foreach ($tab as $cle => $valeur)`) et Q4 `:318` (`isset($tab[$cle])`) déclenchent KaTeX.

### Chapitre 8 — Formulaires, sessions et PDO ([chapitre8.html](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre8.html))
- **A. Intro & B. Explication** : Synthèse bien structurée de `$_POST ?? ''`, validation + `htmlspecialchars()`, `session_start()` + `$_SESSION`, `new PDO(..., ERRMODE_EXCEPTION)` en `try/catch`, `prepare()` + `execute([...])` (`:48-157`). *Manques par rapport au cours B1 brut* : n’aborde ni `$_GET`, ni `FILTER_VALIDATE_EMAIL` / `filter_var()`, ni `PDO::FETCH_ASSOC` / `fetch()` / `fetchAll()` explicitement (le cours itère directement `foreach ($stmt as $ligne)` qui renvoie aussi les indices numériques `0, 1, ...` par défaut si `FETCH_ASSOC` n’est pas configuré dans le constructeur PDO — alors même que `cartes.html:103` et `b1-php.js:1039` mentionnent `PDO::FETCH_ASSOC` !), ni aucune notion de **XML** ou **AJAX**.
- **C. Exemples** : Trames PDO `SELECT`/`INSERT` propres et sécurisées (`:110-142`).
- **D. Mémorisation** : Solide (`:352-400`).
- **E. Vérification / QCM** : 6 QCM (`:295-350`), avec faute grammaticale en Q3 `:315` (*« Quelle fonction à appeler avant d'utiliser $_SESSION ? »* — sans verbe principal) et **doublon exact** en Q6 `:342` avec `chapitre7.html:342`.

---
