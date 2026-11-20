# Audit du cours : b1-sql — Bases de données & SQL — interroger une base (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| `SELECT *`, projection, `DISTINCT`, `ORDER BY` | Ch.1 (`chapitres-1-3.js:154-184`) | Oui (Ch.1 + Ch.3) | Oui (`Marque`, `Voiture`) | Oui (`sq-c1-e1..e3`, `m1`, `m3`) | Oui (`sq-c1-e1..e3`, QCM Ch.3) | SQL SQLite (`SELECT`) — Ch.1 QCM l'omet |
| `NULL`, PK, FK, modèle relationnel | Ch.1 (`chapitres-1-3.js:119-151`) | Oui | Oui (`Voiture`/`Marque`) | Partiel (`sq-c2-e1`, `sq-c3-e3`) | Oui (QCM Ch.1 Q3/Q5, Examen Q1/Q2) | Conceptuel / SQLite |
| Types MySQL (`DECIMAL`, `INT`, `CHAR`, `VARCHAR`, `DATE`) | Ch.2 (`chapitres-1-3.js:270-336`) | Oui | Oui (tableaux MySQL) | **Non / Conflit** (`sq-c2-e1` rejette `VARCHAR`) | Oui (QCM Ch.2 Q1–Q4) | Théorie MySQL vs tests SQLite (`TEXT`/`INTEGER`) |
| `CREATE TABLE`, `INSERT`, `DEFAULT`, `NOT NULL`, `UNIQUE` | Ch.2 (`chapitres-1-3.js:339-370`) | Oui (PK `NOT NULL` SQLite non expliquée) | Oui (`PARC_SQL`) | Oui (`sq-c2-e1`, `sq-c2-e2`) | Oui (QCM Ch.2 Q5, Examen 2 Ex.1) | SQL SQLite (`pragma_table_info`) |
| `IF NOT EXISTS` | **Non** (`0` dans le cours) | **Non** | **Non** | **Non** | **Oui (QCM Ch.2 Q6 `394`)** | SQL DDL (rupture évaluation sans cours) |
| `ALTER TABLE ... ADD COLUMN` | Ch.2 (`chapitres-1-3.js:372-384`) + Ch.6 (`474`) | Oui | Oui (`garantie_mois`) | Oui (`sq-c2-e3`) | Partiel (QCM Ch.6 Q3) | SQL SQLite |
| `WHERE`, `BETWEEN`, `IN`, `LIKE`, `IS NULL`, `LIMIT` | Ch.3 (`chapitres-1-3.js:496-565`) | Oui | Oui | Oui (`sq-c3-e1..e3`, `m2`, `m4`) | Oui (QCM Ch.3, Examen 1 Ex.1) | SQL SQLite |
| `INNER JOIN`, `LEFT JOIN`, table N–N, alias | Ch.4 (`chapitres-4-6.js:62-170`) | Oui | Oui (`VoitureEquipement`) | Oui (`sq-c4-e1..e3`, `m5`, `m6`) | Oui (QCM Ch.4, Examen 1 Ex.3) | SQL SQLite (`m6` cassée car 0 lignes) |
| `RIGHT JOIN` | Mention 1 ligne tableau (`chapitres-4-6.js:124`) | **Non** | **Non** | `exercices.html` (`pages.js:601,607`) | **Non** | SQL non couvert en profondeur |
| `COUNT`/`SUM`/`AVG`/`MIN`/`MAX`, `GROUP BY`, `HAVING` | Ch.5 (`chapitres-4-6.js:247-358`) | Oui | Oui | Oui (`sq-c5-e1..e3`, `m7`, `m8`) | Oui (QCM Ch.5, Examen 1 Ex.2/4) | SQL SQLite |
| `UPDATE ... WHERE`, `DELETE ... WHERE`, `DROP TABLE` | Ch.6 (`chapitres-4-6.js:442-485`) | Oui | Oui | Oui (`sq-c6-e1`, `sq-c6-e2`) | Oui (QCM Ch.6 Q1–Q2, Examen 2 Ex.2/4) | SQL SQLite |
| `CREATE USER`, `GRANT`, `REVOKE`, `GRANT OPTION` | Ch.6 (`chapitres-4-6.js:488-553`) | Oui | Oui (MySQL 8.4) | **Non (aucun atelier exécutable)** | Oui (QCM Ch.6 Q4–Q6, Examen Q9–Q10, Examen 2 Ex.3) | Syntaxe MySQL non exécutable en SQLite |
| Sous-requête dans `WHERE` (`IN`, `EXISTS`, `NOT EXISTS`) | Phrase 1 ligne Ch.5 (`chapitres-4-6.js:327`) | **Non** | **Non** | `sq-c6-e3` + `exercices.html` (`pages.js:615`) | `sq-c6-e3` (mais `INNER JOIN` passe !) | SQL SQLite |
| Transactions (`BEGIN`/`COMMIT`/`ROLLBACK`), Vues, Index, `EXPLAIN QUERY PLAN` | **Non** (`0` dans Ch.1–6) | **Non** | **Non** | `exercices.html` (`pages.js:616-633`) | Mentionné dans cahier des charges Dossier vide | SQL avancé (hors programme Ch.1–6) |

---
