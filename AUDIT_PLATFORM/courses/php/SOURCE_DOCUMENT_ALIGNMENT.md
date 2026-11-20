# Audit du cours : php — PHP POO B2 (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

- **Supports originaux disponibles** :
  - `php/COURS PHP OBJET CDP B2 IT 2026_part3.pdf` (60 pages, 6 chapitres).
  - `php/TP3 PHP OBJET CDP B2 IT 2026.pdf` (et doublon `TP3 PHP OBJET CDP B2 IT 2026 (1).pdf`).
  - `epreuves/Recueil_Epreuves_2024_2025.pdf` (pp. 14–15 : Épreuve PHP POO).
- **Comparaison chapitre par chapitre (Support PDF vs Plateforme)** :
  - **Ch1 du PDF** (« Généralités PHP » + bases procédurales pp. 4–11 + bases POO pp. 12–19) : la plateforme a judicieusement écarté les rappels procéduraux déjà vus en B1 (`b1-php`), mais a également omis les **destructeurs (`__destruct`)** présents dans le PDF (p. 14–16).
  - **Ch2 du PDF** (Héritage, Polymorphisme, Abstraction, Interfaces, pp. 20–25) → couvert dans `chapitre3.js` (et même enrichi sur PHP 8.4).
  - **Ch3 du PDF** (`include`/`require`, `__autoload`, classe `Autoloader`, Namespaces, `__NAMESPACE__`, Traits, pp. 26–34) → `chapitre4.js` garde Traits/Namespaces, mais réduit `Autoloader` à 4 lignes théoriques sans code et ignore `include_once`/`require_once` et `__NAMESPACE__`.
  - **Ch4 du PDF** (Exceptions + `set_error_handler` + `set_exception_handler`, pp. 35–38) → `chapitre5.js` garde les exceptions et ajoute le multi-catch `|`, mais omet la gestion globale (`set_error_handler`/`set_exception_handler`).
  - **Ch5 du PDF** (MySQLi procédural/objet, PDO `exec`/`query`/`prepare`/`quote`, **ORM, CRUD, Active Record, Data Mapper**, pp. 39–53) → **toute la partie MySQLi, `PDO::quote`, ORM, Active Record et Data Mapper est absente** du cours en ligne, remplacée par un motif `Repository` basique sur SQLite en mémoire.
  - **Ch6 du PDF** (« Architecture web et POO », pp. 54–60 : **MVC, routage simple, formulaires `$_GET`/`$_POST`, sessions `$_SESSION` et cookies**) → **intégralement absent** de la plateforme (remplacé par un mini-projet console `TodoList` sans web ni base de données).
  - **TP3 (`TP3 PHP OBJET CDP B2 IT 2026.pdf`) & Épreuve 2024/2025 (`Recueil_Epreuves_2024_2025.pdf:14-15`)** : le TP3 porte sur une hiérarchie `Personne`/`Client`/`Electeur`, autoloading, `Opération` + trait, `Point` + exception et `Adresse` ; l’épreuve 2024/2025 porte sur `Livre`/`LivreElectronique` + encapsulation/exceptions. Ces thèmes sont bien couverts par les chapitres 1–5 et les examens blancs, à l’exception de l’autoloading concret.

---
