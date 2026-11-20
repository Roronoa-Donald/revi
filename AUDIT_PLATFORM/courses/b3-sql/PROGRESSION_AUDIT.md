# Audit Pédagogique, Exercices et Alignement : `b3-sql` (SQL Avancé B3) — Audit de la Progression Pédagogique
> **Navigation Cours `b3-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 2. PROGRESSION_AUDIT
- **Continuité spiralaire B1 → B2 → B3 (`b1-sql` → `sql` B2 → `b3-sql`)** :
  - En B1 (`b1-sql`), l'apprenant découvre le modèle relationnel, le DDL (`CREATE TABLE`, contraintes), le DML (`SELECT`, `WHERE`, `GROUP BY`, `HAVING`), les jointures internes/externes et les sous-requêtes via un simulateur SQLite client (`sql.js`).
  - En B2 (`sql`), il consolide la normalisation 3NF/BCNF, les vues standard et matérialisées, les fonctions analytiques de base, les triggers applicatifs et l'usage développeur des transactions ACID (avec 18 exercices SQL exécutables).
  - En B3 (`b3-sql`), le Chapitre 1 (`server/content/b3-sql/chapitre1.js:28-33`) ouvre sur un **encadré explicite de progression spiralaire B1 → B2 → B3** qui positionne clairement le curseur B3 sur **l'ingénierie interne SGBD & DBA PostgreSQL 16** :
    1. Concurrence interne : WAL (`pg_wal`), niveaux d'isolation ANSI + MVCC (`xmin`/`xmax`, snapshots), verrous 2PL (S/X, `FOR SHARE`/`FOR UPDATE`) et graphe d'attente de deadlocks (`Wait-For Graph`, erreur `40P01`) (Ch.1).
    2. Stockage physique & indexation : pages de 8 Kio (`ctid`), B-Tree n-aire, Hash, GIN (JSONB/Full-Text), GiST, BRIN, index partiels, `fillfactor`, dead tuples et seuils `autovacuum` (Ch.2).
    3. Optimiseur CBO & Plans d'exécution : formules de coût (`seq_page_cost`, `cpu_tuple_cost`), lecture de `EXPLAIN (ANALYZE, BUFFERS)`, `Seq Scan` vs `Index Scan` vs `Bitmap Heap Scan` vs `Index-Only Scan` (Visibility Map), `Nested Loop` vs `Hash Join` vs `Merge Join`, `work_mem` et statistiques `pg_statistic` (Ch.3).
    4. SQL analytique avancé : fonctions de fenêtrage (`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LAG`, `LEAD`), cadrage `ROWS/RANGE BETWEEN` (piège du défaut `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`), et CTE récursives `WITH RECURSIVE` avec garde anti-cycle (Ch.4).
    5. Programmation serveur & Sécurité : `PL/pgSQL`, triggers `BEFORE`/`AFTER` avec `NEW`/`OLD`, politiques `Row-Level Security (RLS)` (`USING` vs `WITH CHECK`, `FORCE ROW LEVEL SECURITY`) et requêtes paramétrées contre les injections SQL (Ch.5).
    6. Architecture distribuée & HA : partitionnement déclaratif (`RANGE`, `LIST`, `HASH`) et *Partition Pruning*, checkpoints WAL, réplication en streaming synchrone/asynchrone, calcul de lag LSN et failover automatique Patroni/etcd (Ch.6).

---
