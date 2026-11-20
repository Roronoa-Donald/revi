# Audit du cours : b1-sql — Bases de données & SQL — interroger une base (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Architecture générale** : Progression classique et globalement logique sur 6 chapitres pour un B1 :
  1. **Ch.1** — Modèle relationnel, SGBD, clés primaires/étrangères, `NULL`, et prise en main immédiate de `SELECT` (`*`, projection, `DISTINCT`, `ORDER BY`).
  2. **Ch.2** — Types de données (MySQL + SQLite), `CREATE TABLE`, `INSERT INTO`, `ALTER TABLE ... ADD COLUMN`.
  3. **Ch.3** — Filtrage `WHERE` (`=`, `<`, `>`, `BETWEEN`, `IN`, `LIKE`, `IS NULL`), tris multi-colonnes `ORDER BY`, `LIMIT`.
  4. **Ch.4** — Produit cartésien vs jointures : `INNER JOIN`, `LEFT JOIN`, table d'association N–N, alias.
  5. **Ch.5** — Fonctions d'agrégation (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`), `GROUP BY`, `HAVING`, ordre des clauses.
  6. **Ch.6** — LMD destructif (`UPDATE ... WHERE`, `DELETE ... WHERE`), `ALTER TABLE` (`DROP COLUMN`, `MODIFY COLUMN`), administration MySQL (`CREATE USER`, `GRANT`, `REVOKE`).
- **Ruptures et sauts dans la progression** :
  - **Double saut en fin de Ch.6 (`sq-c6-e3`)** : alors que le Ch.6 traite exclusivement `UPDATE`, `DELETE`, `ALTER TABLE`, `CREATE USER` et `GRANT`/`REVOKE`, le 3e exercice du chapitre (`server/exercises/b1-sql.js:798-824`, `sq-c6-e3`) demande brutalement une **sous-requête dans `WHERE`** (`IN (SELECT ...)`). Cette notion n'apparaît dans aucun cours des Ch.1–6, hormis une incidente de deux lignes en Ch.5 (`chapitres-4-6.js:327`).
  - **Saut dans `exercices/exercices.html` (`server/content/b1-sql/pages.js:601, 613-646`)** : la section *Application* impose `RIGHT JOIN` (mentionné en une seule ligne de tableau sans exemple en Ch.4, `chapitres-4-6.js:124`) et la section *Raisonnement* bascule sans transition vers `EXISTS`/`NOT EXISTS`, transactions `BEGIN`/`COMMIT`/`ROLLBACK`, vues `CREATE VIEW`, `substr()`, index `CREATE INDEX` et `EXPLAIN QUERY PLAN` — aucune de ces 6 notions n'étant enseignée dans le cours.
  - **Glissement dialectal non maîtrisé (MySQL vs SQLite)** : Ch.2 enseigne abondamment `TINYINT`..`BIGINT`, `DECIMAL`, `CHAR(x)`/`VARCHAR(x)` (`chapitres-1-3.js:270-314`) et `DATE` (`317-336`), alors que le premier exercice du chapitre (`sq-c2-e1`) exige `TEXT` et rejette `VARCHAR(50)` (`0/5 wrong_output`). De même Ch.6 passe la moitié de son cours sur `CREATE USER`/`GRANT`/`REVOKE` (inexécutables dans SQLite), sans aucun atelier exécutable ni simulation correspondante — seuls des QCM et un exercice papier en `simulateur-examen.html`.
  - **Prérequis Merise / algèbre relationnelle absents** : les supports bruts B1 (`COURS.FBDcomplet 1.pdf`, `EXO-SQL.docx`, `TUTO-AnalyseSI.pdf`) commencent par MCD/MLD et algèbre relationnelle ($\sigma, \pi, \bowtie$) avant SQL ; le cours web évacue totalement l'algèbre relationnelle et réduit le relationnel à un encart informel en Ch.1 (`chapitres-1-3.js:119-151`) tout en affichant un *Dossier de synthèse* « Modélisation DDL / ACID / indexation » vide (`pages.js:635-646`).

---
