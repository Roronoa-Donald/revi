# Audit Pédagogique, Exercices et Alignement : `b3-sql` (SQL Avancé B3) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## 6. SOURCE_DOCUMENT_ALIGNMENT
- **Supports bruts inspectés dans `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/SQL/`** (et `sql.zip`) :
  1. `Cours BDR SQL et Structures de donnees CDP 2025 Part 1.pdf` (2 704 870 octets, 141 584 car. extraits) :
     - **Chapitre 1 (pp. 4–14) : Rappels et Fondements des Bases de Données** — MCD, MLD, Normalisation (1NF, 2NF, 3NF, BCNF), tables, clés, intégrité référentielle.
     - **Chapitre 2 (pp. 15–35) : Langage SQL Avancé** — Requêtes conditionnelles et `CASE`, jointures, sous-requêtes, vues, fonctions d'agrégation et **fonctions analytiques (`OVER`, `PARTITION BY`)**, gestion des dates, chaînes, conversions et expressions régulières.
     - **Chapitre 3 (pp. 36–55) : Programmation SQL** — **Structure de PL/pgSQL** (affectation, affichage, variables, structures de contrôle), **création de fonctions et procédures stockées**, **création et utilisation des triggers**, **transactions & contrôle de concurrence (`COMMIT`, `ROLLBACK`, `SAVEPOINT`)**, gestion des droits (`GRANT`, `REVOKE`).
     - **Chapitre 4 (pp. 56–65) : Optimisation de Performance** — **Indexation (B-Tree, Hash, index composés)**, **Plans d'exécution (`EXPLAIN`, `EXPLAIN ANALYZE`)**, optimisation des requêtes SQL, **Partitionnement (vertical, horizontal)** et organisation physique (chemins d'accès).
     - **Chapitre 5 (pp. 66+) : Structures de Données** — Rappels en langage C (tableaux, pointeurs, listes chaînées).
  2. `TD1 BDR_SQL_SD CDP IT 2025_26.pdf` (12 090 car.) et `exercice.pdf` (3 870 car.) : exercices de modélisation MCD/MLD/dépendances fonctionnelles et requêtes SQL (gestion des formations d'employés, gestion de projets, boutique en ligne).
  3. `Projets BDR SQL et SDD_CDP 2025_2026..pdf` (1 157 car.) : 7 sujets de mini-projets d'applications web avec BDR/SQL (bibliothèque, école, clinique, location de véhicules, parc informatique, agence immobilière, gestion de salles).
- **Évaluation de la fidélité** :
  - **Excellente couverture des Chapitres 2, 3 et 4 du PDF officiel B3** : Le cours en ligne `b3-sql` couvre avec une profondeur supérieure l'intégralité du programme SQL Avancé du PDF enseignant : fonctions analytiques `OVER (PARTITION BY ...)` + `CASE` (Ch.4 & Ch.6), programmation **PL/pgSQL**, fonctions/procédures, triggers, transactions et sécurité (Ch.1 & Ch.5), **indexation B-Tree/Hash/composés**, plans **`EXPLAIN` / `EXPLAIN ANALYZE`**, **partitionnement** et organisation physique (Ch.2, Ch.3 & Ch.6).
  - **Répartition cohérente avec B1/B2 et `b3-algo`** :
    - Le Chapitre 1 du PDF source (rappels MCD/MLD et normalisation 1NF–BCNF) ainsi que les exercices de MCD de `TD1` et `exercice.pdf` sont déjà traités en détail dans `b1-merise`, `b1-sql` et `sql` (B2) ; `b3-sql` le signale explicitement dès l'encadré du Chapitre 1 (`chapitre1.js:28-33`).
    - Le Chapitre 5 du PDF source (« Structures de Données — Rappel en langage C : tableaux, listes ») est un module d'algorithmique/structures de données qui a sa place dans `b1-c-cpp` / `b3-algo` et non dans un cours de SGBD relationnel.
  - **Suggestion mineure** : Mentionner dans `b3-sql` les expressions régulières POSIX PostgreSQL (`~`, `~*`, `SIMILAR TO`, `REGEXP_REPLACE`) et les `SAVEPOINT` qui figurent aux Chapitres 2.V.4 et 3.IV du PDF source.

---
