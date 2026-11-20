# Audit du cours : php — PHP POO B2 (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Classe, `__construct`, `$this`, `->`, `new` | Oui (Ch1, `chapitre1.js:30-82`) | Oui | Oui (PHP 7.0 sans types de propriétés) | Oui (`php2-c1-e1..e3`) | Oui (Ch1 QCM, Exam Q1) | PHP / QCM |
| Interface fluide (`return $this`) | Ch2 (`chapitre2.js:50`) | Oui | Mention syntaxique | **Dès Ch1** (`php2-c1-e2`) | Oui (`C2Q8`) | PHP (ordre inversé) |
| Encapsulation, `const`, `self::`, `static` | Oui (Ch2, `chapitre2.js:30-77`) | Oui | Oui | Oui (`php2-c2-e1..e3`) | Oui (Ch2 QCM, Exam Q2/8/10) | PHP / QCM |
| `extends`, `parent::`, `abstract`, `interface` | Oui (Ch3, `chapitre3.js:31-79`) | Oui (+ mention PHP 8.4) | Oui (`Cercle` incomplet `L72`) | Oui (`php2-c3-e1..e3`) | Oui (Ch3 QCM, Exam Q3/4) | PHP / QCM |
| Traits (`use`, `insteadof`, `as`), `namespace` | Oui (Ch4, `chapitre4.js:30-71`) | Oui | Oui (1 fichier simulé) | Oui (`php2-c4-e1..e3`) | Oui (Ch4 QCM, Exam Q5/9) | PHP / QCM |
| Autoloading (`spl_autoload_register`) | Oui (Ch4, `chapitre4.js:69-75`) | Théorique seule | **Non (0 code)** | **Non (0 exercice)** | Oui (`C4Q7` QCM seul) | Concept sans code |
| Exceptions, `extends Exception`, `finally`, multi-catch | Oui (Ch5, `chapitre5.js:30-76`) | **Fausse sur `Exception` vs `Throwable` (`L62`)** | Oui | Oui (`php2-c5-e1..e3`) | Oui (Ch5 QCM `C5Q7` erroné, Exam Q6) | PHP / QCM |
| PDO (`sqlite::memory:`, `prepare`, `execute`) | Oui (Ch6, `chapitre6.js:30-59`) | Partielle (**manque `exec`, `fetchColumn`, faute `ERRORMODE_EXCEPTION`**) | Partielle (aucun `SELECT`) | Oui (`php2-c6-e1`) | Oui (Ch6 QCM `C6Q3` faute, Exam Q7) | PHP / SQLite / QCM |
| Patron `Repository` & architecture en couches | Oui (Ch6, `chapitre6.js:62-84`) | Oui | Oui (`ContactDepot`, `TodoList`) | En mémoire seule (`php2-c6-e2/e3`, sans PDO) | Oui (`C6Q6..C6Q8`) | PHP |

**Explication des ruptures** :
1. **Rupture technique PHP 7/8 (`Throwable` vs `Exception`)** : le cours déclare que `catch (Exception $e)` attrape « tout » (`chapitre5.js:62, 87`), ce qui est faux depuis PHP 7.0 où les `Error` (`DivisionByZeroError`, `TypeError`, etc.) implémentent `Throwable` sans étendre `Exception`.
2. **Rupture séquentielle (`return $this`)** : l’enchaînement fluide est demandé dès `php2-c1-e2` alors qu’il est expliqué au chapitre 2 (`chapitre2.js:50`).
3. **Rupture enseignement/pratique sur PDO et l’autoloading** : `spl_autoload_register` n’a ni exemple ni exercice ; `PDO::exec()` et `PDOStatement::fetchColumn()` utilisés dans `php2-c6-e1` ne sont pas enseignés dans la leçon Ch6.
4. **Surface KaTeX (`course-kit.js:655-659`)** : le script KaTeX scrute les `$...$` dans le DOM texte de toutes les pages PHP où abondent `$this`, `$solde`, `$pdo`, `$e`, `$TVA`. Vérification sur les 13 HTML générés : aucune paire de `$` ne cohabite aujourd’hui dans un même nœud texte contigu (0 rendu mathématique parasite constaté actuellement, mais fragilité structurelle latente dès qu’un paragraphe mentionne deux variables `$a` et `$b`).

---
