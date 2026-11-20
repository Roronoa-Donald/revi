# Audit du cours : `sql` — SQL & SGBD Relationnels (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Modélisation Relationnelle, DDL & Contraintes d'Intégrité (`server/content/sql/chapitre1.js`, 250 lignes)
- **Structure** : 5 objectifs, 4 sections, 5 pièges, 6 flashcards, 5 questions QCM.
- **Qualité pédagogique** : Explique très bien pourquoi les montants financiers exigent un type décimal exact `DECIMAL(p, s)` (ou centimes entiers) plutôt que `FLOAT`, et comment fonctionnent `ON DELETE CASCADE`, `RESTRICT` et `SET NULL`.
- **Audit QCM Ch.1** : 5 questions (`dist=[1, 2, 1, 1]`). **Biais de longueur maximal : 5/5 (100 % strict)** des bonnes réponses sont les plus longues.

### Chapitre 2 — Manipulation des Données (DML), Filtrage & Fonctions Scalaires (`server/content/sql/chapitre2.js`, 243 lignes)
- **Structure** : 5 objectifs, 3 sections, 5 pièges, 6 flashcards, 5 questions QCM.
- **Qualité pédagogique** : Traitement exemplaire de la logique tri-valuée de Codd (`NULL = NULL` vaut `UNKNOWN`, nécessité de `IS NULL` et `COALESCE`).
- **Audit QCM Ch.2** : 5 questions (`dist=[2, 1, 1, 1]`), biais strict 2/5 (40,0 %).

### Chapitre 3 — Jointures Multi-tables, Sous-requêtes & Expressions Conditionnelles (`server/content/sql/chapitre3.js`, 252 lignes)
- **Structure** : 5 objectifs, 3 sections, 5 pièges, 6 flashcards, 5 questions QCM.
- **Qualité pédagogique** : Démonstration rigoureuse du piège critique de `WHERE id NOT IN (SELECT ...)` qui retourne 0 ligne dès que la sous-requête contient un seul `NULL`, justifiant l'emploi systématique de `WHERE NOT EXISTS (...)`.
- **Audit QCM Ch.3** : 5 questions (`dist=[1, 0, 2, 2]`), biais strict 3/5 (60,0 %).

### Chapitre 4 — Agrégation Avancée, GROUP BY, HAVING & Fonctions de Fenêtrage (`server/content/sql/chapitre4.js`, 234 lignes)
- **Structure** : 5 objectifs, 3 sections, 5 pièges, 6 flashcards, 5 questions QCM.
- **Qualité pédagogique** : Excellente pédagogie sur les fonctions de fenêtrage (`OVER (PARTITION BY ... ORDER BY ...)`), la différence entre `ROW_NUMBER()`, `RANK()` et `DENSE_RANK()`, ainsi que `LAG()` et `LEAD()`.
- **Audit QCM Ch.4** : 5 questions (`dist=[1, 2, 1, 1]`), biais strict 2/5 (40,0 %), ex-aequo 3/5 (60,0 %).

### Chapitre 5 — Transactions ACID, Concurrence & Niveaux d'Isolation (`server/content/sql/chapitre5.js`, 239 lignes)
- **Structure** : 5 objectifs, 3 sections, 5 pièges, 6 flashcards, 5 questions QCM.
- **Qualité pédagogique** : Tableau comparatif précis des 3 phénomènes de lecture (Dirty Read, Non-Repeatable Read, Phantom Read) face aux 4 niveaux d'isolation ANSI (`READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`), et explication de la prévention des *deadlocks* par ordonnancement déterministe des verrous.
- **Audit QCM Ch.5** : 5 questions (`dist=[1, 2, 1, 1]`), biais strict 3/5 (60,0 %).

### Chapitre 6 — Vues, Procédures Stockées, Déclencheurs (Triggers) & Optimisation (`server/content/sql/chapitre6.js`, 259 lignes)
- **Structure** : 5 objectifs, 3 sections, 5 pièges, 6 flashcards, 5 questions QCM.
- **Qualité pédagogique** : Explique clairement le compromis des index B-Tree ($O(\log N)$ en lecture mais surcoût en écriture `INSERT`/`UPDATE`/`DELETE`), la règle du préfixe gauche (*leftmost prefix*) sur un index composite `(col1, col2)`, et la distinction entre syntaxe de trigger SQLite (utilisée dans l'atelier) et PostgreSQL/MySQL.
- **Audit QCM Ch.6** : 5 questions (`dist=[2, 1, 1, 1]`), **biais strict 4/5 (80,0 %)**.

---
