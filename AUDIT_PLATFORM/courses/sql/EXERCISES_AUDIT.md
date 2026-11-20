# Audit du cours : `sql` — SQL & SGBD Relationnels (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/sql.js`)

| ID | Ch. | Niv. | Langage | Titre | Tests | Exécution SQLite | Starter vide | Anomalies détectées |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :--- |
| `sql2-c1-e1` | 1 | `n1` | `sql` | Création de table avec contraintes PRIMARY KEY, UNIQUE et CHECK | 5 | PASS (5/5) | Rejeté (0/5) | RAS (vérifie `pragma_table_info` + insertions invalides rejetées) |
| `sql2-c1-e2` | 1 | `n2` | `sql` | Clé étrangère et intégrité référentielle (FOREIGN KEY) | 6 | PASS (6/6) | Rejeté (0/6) | RAS (vérifie `pragma_foreign_key_list`) |
| `sql2-c1-e3` | 1 | `n3` | `sql` | Clé primaire composite sur une table associative | 5 | PASS (5/5) | Rejeté (0/5) | RAS (vérifie `pk` composite 1 et 2 + rejet des doublons) |
| `sql2-c2-e1` | 2 | `n1` | `sql` | Normalisation de texte avec UPPER et LENGTH | 5 | PASS (5/5) | Rejeté (0/5) | RAS |
| `sql2-c2-e2` | 2 | `n2` | `sql` | Gestion des valeurs nulles avec COALESCE | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `sql2-c2-e3` | 2 | `n3` | `sql` | Calcul financier arrondi avec ROUND | 5 | PASS (5/5) | Rejeté (0/5) | RAS (contexte TVA 18 % UEMOA/Togo) |
| `sql2-c3-e1` | 3 | `n1` | `sql` | Classification conditionnelle avec CASE WHEN | 5 | PASS (5/5) | Rejeté (0/5) | RAS |
| `sql2-c3-e2` | 3 | `n2` | `sql` | Sous-requête scalaire : filtrer au-dessus de la moyenne globale | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `sql2-c3-e3` | 3 | `n3` | `sql` | Détecter l'absence de correspondance avec NOT EXISTS | 4 | PASS (4/4) | Rejeté (0/4) | RAS (inclut un test avec `client_id` NULL qui piège `NOT IN`) |
| `sql2-c4-e1` | 4 | `n1` | `sql` | Classement par partition avec RANK() OVER | 3 | PASS (3/3) | Rejeté (0/3) | Le brief omet de préciser le tri tertiaire `nom ASC` en cas d'ex-aequo |
| `sql2-c4-e2` | 4 | `n2` | `sql` | Cumul glissant avec SUM() OVER (ORDER BY ...) | 5 | PASS (5/5) | Rejeté (0/5) | RAS |
| `sql2-c4-e3` | 4 | `n3` | `sql` | Expression de table commune (CTE WITH ... AS) | 5 | PASS (5/5) | Rejeté (0/5) | RAS |
| `sql2-c5-e1` | 5 | `n1` | `sql` | Virement bancaire atomique entre deux comptes | 3 | PASS (3/3) | Rejeté (0/3) | RAS |
| `sql2-c5-e2` | 5 | `n2` | `sql` | Validation atomique d'une commande et décrémentation de stock | 3 | PASS (3/3) | Rejeté (0/3) | RAS |
| `sql2-c5-e3` | 5 | `n3` | `sql` | Audit de cohérence comptable (Écriture débit / crédit équilibrée) | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `sql2-c6-e1` | 6 | `n1` | `sql` | Créer une vue relationnelle (CREATE VIEW) | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `sql2-c6-e2` | 6 | `n2` | `sql` | Déclencheur d'audit automatique (CREATE TRIGGER AFTER UPDATE) | 5 | PASS (5/5) | Rejeté (0/5) | RAS (précise explicitement la syntaxe SQLite de l'atelier) |
| `sql2-c6-e3` | 6 | `n3` | `sql` | Créer un index composite pour accélérer les recherches | 5 | PASS (5/5) | Rejeté (0/5) | RAS (vérifie l'existence et l'ordre des colonnes de l'index via `pragma_index_info`) |

### Zoom sur un détail d'énoncé à préciser (`sql2-c4-e1`)
- Dans `sql2-c4-e1` (`server/exercises/sql.js:454-493`), le `brief` demande d'afficher les résultats *« triés par departement croissant puis rang croissant »*, tandis que `hints[1]` et `solution` trient par `ORDER BY departement ASC, rang ASC, nom ASC`. Sur le Test 2 (*Ex-aequo dans un département*, où `'A'` et `'B'` ont le même salaire `300000` et le même `rang = 1`), l'ordre d'insertion (`'A'` puis `'B'`) coïncide heureusement avec `nom ASC`, mais il est préférable de mentionner `puis nom croissant` dans le `brief`.

---
