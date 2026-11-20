# Audit du cours : `sql` — SQL & SGBD Relationnels (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT
- **Continuité spiralaire B1 (`b1-sql`) → B2 (`sql`) → B3 (`b3-sql`)** :
  - La section 1 du Chapitre 1 (`server/content/sql/chapitre1.js`) explicite clairement la progression spiralaire B1 → B2 → B3 :
    - B1 (`b1-sql`) : initiation aux tables simples, `SELECT ... WHERE`, `JOIN` élémentaire et agrégats de base.
    - B2 (`sql`) : intégrité référentielle avancée, logique tri-valuée (`TRUE`, `FALSE`, `UNKNOWN`) et `COALESCE`, sous-requêtes corrélées (`EXISTS` vs piège du `NOT IN` en présence de `NULL`), fonctions analytiques de fenêtrage (`OVER (PARTITION BY ... ORDER BY ...)`, `RANK`, `DENSE_RANK`, `ROW_NUMBER`, `LAG`, `LEAD`), CTE (`WITH`), transactions ACID, niveaux d'isolation ANSI, deadlocks, vues, triggers (`OLD`/`NEW`) et index B-Tree / `EXPLAIN`.
- **Contrôle d'accès (`free`)** : `free: true` sur Ch.1, `free: false` explicite sur Ch.2 à Ch.6.

---
