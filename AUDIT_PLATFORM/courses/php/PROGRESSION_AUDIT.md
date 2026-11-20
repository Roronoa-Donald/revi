# Audit du cours : php — PHP POO B2 (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Progression globale et niveau B2** :
  - Enchaînement logique très propre : Ch1 Classes/objets → Ch2 Encapsulation/`const`/`static` → Ch3 Héritage/`abstract`/`interface` → Ch4 Traits/`namespace`/autoloading → Ch5 Exceptions → Ch6 PDO/`Repository`/Architecture en couches + ToDo List.
  - L’articulation après `b1-php` (PHP procédural : variables, boucles, tableaux, fonctions, formulaires/sessions/PDO procédural) est globalement pertinente, sans redondance procédurale excessive (à la différence du PDF brut qui réexpliquait `if`/`for`/fonctions en pages 4–11).
- **Sauts de complexité et lacunes par rapport au niveau B2 Web** :
  - **Ch6 (`PDO`)** saute directement à `sqlite::memory:` en 1 seule ligne de code sans expliquer le pilote SQLite, la création de schéma DDL (`CREATE TABLE`), ni les méthodes `fetch()`, `fetchAll()`, `fetchColumn()` pourtant requises dès `php2-c6-e1` (`fetchColumn()` utilisé à `server/exercises/php.js:854` et indiqué seulement dans les hints, absent du cours Ch6!).
  - **`spl_autoload_register` (Ch4)** est uniquement expliqué théoriquement (`chapitre4.js:69-75`), jamais illustré par un exemple de code ni pratiqué dans un exercice.
  - **Décalage de version PHP** : `chapitre3.js:69-77` présente les *property hooks* d’interface de **PHP 8.4** (`{ get; }`, `{ set; }`), mais **100 % des exemples et des 18 solutions** (`chapitre1.js:51`, `chapitre2.js:36`, `chapitre6.js:66`, `server/exercises/php.js:35-964`) utilisent des **propriétés non typées** (`private $x;`, `private $solde;`) héritées de PHP 7.0 (les propriétés typées `private float $solde;` datent pourtant de PHP 7.4 en 2019, et la promotion de constructeur de PHP 8.0).

---
