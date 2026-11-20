# Audit du cours : php — PHP POO B2 (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Objets et classes (`server/content/php/chapitre1.js:1-144`)
- **A. Intro** : `L16-26`. Mise en situation concrète opposant tableau associatif sans garantie et classe métier. 4 objectifs mesurables.
- **B. Explication** : `L30-82`. Explication claire de classe (moule) vs objet (instance), `__construct()`, `$this`, typage de retour `: string`, différence `.` vs `->`, visibilité `private`. En revanche, les propriétés de `Point` (`L51`) restent non typées (`private $x;`).
- **C. Exemples** : `L51`, `L66`, `L76-78`. Minimalistes mais lisibles.
- **D. Mémorisation** : `L96-143`. **Tutoiement résiduel dans `mastery` (`L130`, `L133`)** dans la source JS (`Réécris`, `passe`), partiellement réécrit côté rendu mais `chapitre1.js` reste incohérent.
- **E. Vérification / QCM** : `L85-94` (8 QCM). Propres, sans doublon.
- **Verdict chapitre** : **Solide introduction POO ; style PHP 7.0 non typé sur les propriétés.**

### Chapitre 2 — Encapsulation, constantes et membres statiques (`server/content/php/chapitre2.js:1-138`)
- **A. Intro** : `L16-26`. Claire.
- **B. Explication** : `L30-77`. Bonne justification de `private`, `getter`/`setter` avec validation (`InvalidArgumentException` utilisée à `L49` avant même d’avoir vu les exceptions au Ch5 — léger prérequis anticipé mais compréhensible), interface fluide (`return $this`), `const TVA = 18.0` / `self::TVA` sans `$`, et `static` (`self::$nombre`).
- **C. Exemples** : `L36`, `L49`, `L60`, `L72`. Bien ciblés et directement réutilisables en `php2-c2-e1..e3`.
- **D. Mémorisation** : `L90-137`. **Tutoiement dans `mastery` (`L127` : `passe`)**.
- **E. Vérification / QCM** : `L79-88` (8 QCM). Pertinentes (`C2Q5` piège `const $TVA`, `C2Q7` `$this` absent en `static`).
- **Verdict chapitre** : **Très cohérent pédagogiquement.**

### Chapitre 3 — Héritage, classes abstraites et interfaces (`server/content/php/chapitre3.js:1-141`)
- **A. Intro** : `L16-27`. Claire et bien motivée.
- **B. Explication** : `L31-79`. Couvre `extends`, `protected`, `parent::__construct()`, `abstract class` / `abstract public function`, polymorphisme, `interface` / `implements`. Mention intéressante et techniquement juste de PHP 8.4 (`{ get; }` / `{ set; }` en interface, `L69-77`), même si cela tranche avec l’absence totale de typage de propriétés dans tout le reste du cours.
- **C. Exemples** : `L36`, `L46`, `L59`, `L72`. Note : `Cercle` à `L72` utilise `$this->r` sans l’avoir déclaré ni initialisé dans cet extrait (extrait tronqué).
- **D. Mémorisation** : `L93-140`. **Tutoiement dans `mastery` (`L127` : `Revois`, `L130` : `passe`)**.
- **E. Vérification / QCM** : `L82-91` (8 QCM). Bonnes questions (`C3Q7` sur PHP 8.4 précise).
- **Verdict chapitre** : **Bon chapitre, mais code de `Cercle` incomplet (`$this->r` non déclaré) et contraste PHP 8.4 / PHP 7.0.**

### Chapitre 4 — Traits, namespaces et chargement des classes (`server/content/php/chapitre4.js:1-139`)
- **A. Intro** : `L16-26`. Bonne mise en contexte (classes non apparentées + collisions de noms).
- **B. Explication** : `L30-77`. Claire sur `trait`, `use`, `insteadof`, `as`, `namespace`, `use ... as`. **Manque majeur d’exemple sur `spl_autoload_register()` (`L72-75`)** : la fonction est décrite en prose sans aucune ligne de syntaxe PHP montrant comment enregistrer la fonction anonyme `spl_autoload_register(function (string $class) { ... })` !
- **C. Exemples** : `L35`, `L46`, `L59`, `L71`. Manque un exemple exécutable d’autoloader (alors que le PDF officiel pages 28–30 consacre un module entier à la création d’une classe `Autoloader`).
- **D. Mémorisation** : `L91-138`. **Coquille d’accent à `L134`** : `'Role de insteadof ?'` (« Role » sans accent circonflexe). **Tutoiement `mastery` `L128` (`passe`).**
- **E. Vérification / QCM** : `L80-89` (8 QCM). **Coquille de grammaire dans `C4Q1` `exp` (`L81`)** : `'Un trait fournit des méthodes qu’on importer avec use dans une classe.'` (« qu’on importer » au lieu de « qu’on importe »).
- **Verdict chapitre** : **Correct sur traits/namespaces, insuffisant sur l’autoloading (0 exemple de code) ; 2 coquilles (`L81`, `L134`).**

### Chapitre 5 — Erreurs et exceptions (`server/content/php/chapitre5.js:1-139`)
- **A. Intro** : `L16-26`. Bonne accroche sur la résilience applicative.
- **B. Explication** : `L30-77`.
  - **ERREUR CONCEPTUELLE GRAVE (`L62` & `L87`)** :
    - `L62` : `'<code>catch (Exception $e)</code> attrape <strong>tout</strong>, y compris des erreurs qu’on ne savait pas prévoir.'`
    - `L87` (`C5Q7`) : `{ stem: 'Attraper (Exception $e) attrape…', opts: ['seulement Exception', 'rien', 'tous les types du langage'], correct: 2, exp: 'Exception est la racine : elle attrape très large, parfois trop.' }`
    - **C’est faux en PHP 7 et PHP 8** (et la plateforme embarque PHP 8.5.8 !). Depuis PHP 7.0, la racine de la hiérarchie est l’interface **`Throwable`**, dont héritent **deux branches distinctes** : `Exception` et `Error` (`TypeError`, `DivisionByZeroError`, `ValueError`, `ParseError`, `ArithmeticError`). Un bloc `catch (Exception $e)` n’attrape **pas** les `Error` (`intdiv(1, 0)` lève `DivisionByZeroError`, qui contourne `catch (Exception $e)` !). De plus, la section 1 (`L32`) cite la division par zéro comme une « erreur » sans jamais expliquer `Throwable` vs `Error` vs `Exception` !
- **C. Exemples** : `L50`, `L60`, `L73`. Propres pour `throw`, exception personnalisée, multi-catch et `finally`.
- **D. Mémorisation** : `L91-138`. Cohérente mais propage l’omission de `Throwable`.
- **E. Vérification / QCM** : `L80-89` (8 QCM). **`C5Q7` (`L87`) enseigne une contre-vérité technique.**
- **Verdict chapitre** : **Bloquant techniquement sur `Exception` vs `Throwable` (`L62`, `L87`).**

### Chapitre 6 — PDO, dépôt de données et architecture (`server/content/php/chapitre6.js:1-146`)
- **A. Intro** : `L16-26`. Claire sur la séparation dépôt/métier et l’injection SQL.
- **B. Explication** : `L30-84`.
  - **Erreur de constante répétée (`L36`, `L90`, `L100`, `L130`)** : le code exemple écrit bien `PDO::ERRMODE_EXCEPTION` (`L35`), mais le texte (`L36`), le QCM `C6Q3` (`L90` : `'Pourquoi ERRORMODE_EXCEPTION ?'`), les pièges (`L100`) et `notions` (`L130`) omettent parfois `PDO::` ou écrivent **`ERRORMODE_EXCEPTION`** (avec un `O` en trop dans `C6Q3` : `ERRORMODE` au lieu de `ERRMODE` !).
  - **Manque de méthodes PDO de lecture/création** : Ch6 ne montre ni `PDO::exec("CREATE TABLE ...")`, ni `query()->fetch()`, `fetchAll()`, `fetchColumn()` — alors que l’exercice `php2-c6-e1` (`server/exercises/php.js:819-861`) demande de créer une table SQLite et de récupérer la ligne insérée (`fetchColumn()` n’est montré qu’à la ligne 166 de `chapitre6.html`? Rectification : `fetchColumn()` apparaît dans `php/chapitres/chapitre6.html` L166 ? Non, `fetchColumn` apparaît uniquement dans `server/exercises/php.js:854` et dans son hint — vérifié : absent de `server/content/php/chapitre6.js` ! Wait : vérifions `php/chapitres/chapitre6.html:166` déjà vu en step 101 : `La lecture se fait simplement : $pdo->query('SELECT nom FROM contacts LIMIT 1')->fetchColumn().` provient en fait du rendu de `php2-c6-e1` `hints` dans `chapitre6.html`!). Donc **aucune section de leçon n’enseigne `exec()`, `query()`, `fetch()`, `fetchAll()` ni `fetchColumn()`**.
  - **Déconnexion du mini-projet ToDo List (`L78-82` & `php2-c6-e3`)** : la section 4 du chapitre « PDO, dépôt de données et architecture » et le TP final `php2-c6-e3` n’utilisent **ni PDO, ni dépôt, ni base de données** — `TodoList` est un simple tableau PHP `$this->taches = []` en mémoire !
- **C. Exemples** : `L34-35`, `L51-52`, `L66`, `L78`. Propres en syntaxe (mais propriétés non typées et aucune requête `SELECT`).
- **D. Mémorisation** : `L98-145`. Répète `ERRMODE_EXCEPTION` sans `PDO::` (`L100`).
- **E. Vérification / QCM** : `L87-96` (8 QCM). **`C6Q3` (`L90`) contient la faute `ERRORMODE_EXCEPTION`.**
- **Verdict chapitre** : **Incomplet sur PDO (`SELECT`/`fetch`/`exec`), faute `ERRORMODE_EXCEPTION` (`L90`), et projet Ch6 sans PDO.**

---
