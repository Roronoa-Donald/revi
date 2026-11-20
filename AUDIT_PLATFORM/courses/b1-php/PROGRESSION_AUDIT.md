# Audit du cours : b1-php — PHP (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

### Chaîne pédagogique chapitre par chapitre (8 chapitres)
1. **Ch. 1 — Premiers pas en PHP** *(Accès libre)* : PHP serveur vs CLI, `<?php`, `echo`, interpolation `"..."` vs `'...'`, variables `$`, lecture `fgets(STDIN)` + `trim()` + `(int)`.
2. **Ch. 2 — Types, opérateurs et chaînes** : `int`/`float`/`string`/`bool`, casts, `/`, `intdiv()`, `%`, `number_format()`, fonctions de chaîne (`strlen`, `strtoupper`/`strtolower`, `strrev`, `trim`, `explode`, `implode`, `str_contains`, `substr`), concaténation `.`.
3. **Ch. 3 — Conditions** : `if / else`, cascade `if / elseif / else`, opérateurs logiques `&&`, `||`, `!`, comparaison `==` vs `===`, opérateur ternaire.
4. **Ch. 4 — Boucles** : `for` croissant et décroissant, accumulateur additif (`0`) et multiplicatif (`1`), `while`, boucles imbriquées.
5. **Ch. 5 — Tableaux indexés** : Création `$tab[]`, indices `0..n-1`, `count()`, `foreach` et `for`, somme/moyenne/max initialisé à `$notes[0]`, `array_search(..., true)` avec `=== false`, tri par sélection sans `sort()`.
6. **Ch. 6 — Fonctions** : Déclaration `function nom(...)`, `return` vs `echo`, retour multiple par tableau déstructuré `[$a, $b] = ...`, portée locale, décomposition modulaire.
7. **Ch. 7 — Tableaux associatifs** : Couples `'cle' => valeur`, `isset()`, `foreach ($tab as $k => $v)`, compteur d’occurrences, maximum par clé, fusion de deux inventaires.
8. **Ch. 8 — Formulaires, sessions et PDO** *(Synthèse B1)* : `$_POST` + `??`, validation + `htmlspecialchars()` (XSS), `session_start()` + `$_SESSION`, connexion `new PDO(..., ERRMODE_EXCEPTION)` en `try/catch`, requêtes préparées (`prepare` + `execute([?])`), lecture en `foreach`.

### Ruptures de progression relevées
- **Rupture Ch. 8 ↔ Exercices du Ch. 8** : Le Ch. 8 enseigne le web serveur (`$_POST`, `$_SESSION`, `new PDO`, `prepare/execute`), mais faute d’un environnement Web/MySQL dans le runner CLI, les 3 exercices `php-c8-e1..e3` redescendent vers du **PHP CLI pur** sur tableaux associatifs (`fgets(STDIN)` + `str_contains` / `explode`), déjà pratiqués au Ch. 7 : ni `$_POST`, ni `$_SESSION`, ni la syntaxe PDO ne sont jamais réellement écrits ni testés dans un exercice interactif.
- **Rupture Ch. 6 / Exercice `php-c4-e2`** : L’énoncé de `php-c4-e2` ([server/exercises/b1-php.js:414](file:///home/rd/Desktop/proba/server/exercises/b1-php.js#L414)) interdit explicitement `array_sum()` en Ch. 4 alors que les tableaux et `array_sum()` ne sont introduits qu’au Ch. 5 (`chapitre5.html:120`).
- **Rupture Syllabus ↔ Fin du cours** : Le cours s’arrête brutalement après PDO (Ch. 8), sans aucune leçon sur **XML** (syntaxe, bien-formé vs valide, DTD/XSD, `SimpleXML`/`DOMDocument`, `xmllint`) ni sur **AJAX** (`fetch`/`XMLHttpRequest`, échange asynchrone PHP/JSON ou XML), alors que ces deux piliers forment les 2/3 du titre du syllabus officiel `B1COM0306` (« DÉVELOPPEMENT WEB : PHP, XML ET AJAX »).
- **Rupture sur le maximum avec négatifs** : Le Ch. 5 (`chapitre5.html:118`) insiste justement sur l’erreur d’initialiser `$maximum = 0` au lieu du premier élément, mais **le Ch. 7 (`chapitre7.html:123`), l’`atelier.html:81` et le corrigé d’examen 1 Ex. 3 (`simulateur-examen.html:105`) initialisent tous `$max = 0`** !

---
