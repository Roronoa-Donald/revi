# Audit Pédagogique, Exercices et Alignement : `b3-sql` (SQL Avancé B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT

### Chapitre 1 : Transactions ACID, Journalisation WAL & Niveaux d’Isolation ANSI (`server/content/b3-sql/chapitre1.js`, `free: true`)
- **Structure & Contenu** : Situation (891 car.), 6 objectifs, 4 sections HTML (~8,6 Ko), 6 étapes de méthode, 4 pitfalls, 6 points de synthèse, 6 items `checklist`, 8 `notions`, 6 flashcards.
- **Qualité pédagogique** : Très grande précision technique sur PostgreSQL : distinction entre `synchronous_commit = on` et `off`, absence de passe UNDO globale dans PostgreSQL grâce à MVCC (contrairement à Oracle/InnoDB), et nuance importante sur le fait que `xmin`/`xmax` ne suffisent pas à eux seuls sans le statut de commit (CLOG/`pg_xact`) et le snapshot actif.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 3/8 (37,5 %) strict** (`Q1`, `Q4`, `Q5`).

### Chapitre 2 : Indexation B-Tree, Hash, GIN & Optimisation Physique du Stockage (`server/content/b3-sql/chapitre2.js`, `free: false`)
- **Structure & Contenu** : Situation (738 car.), 6 objectifs, 3 sections HTML (~5,9 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Explique concrètement l'anatomie d'une page de 8 Kio PostgreSQL (`PageHeaderData`, `ItemIdData`, tuples `ctid = (page, offset)`), pourquoi un index B-Tree sur `UPPER(nom)` exige un index fonctionnel, quand choisir GIN (`@>`, `?`, `@@`) vs BRIN (séries temporelles corrélées physiquement), le rôle du `fillfactor` pour les mises à jour *HOT (Heap-Only Tuple)*, et la formule exacte de déclenchement d'`autovacuum` ($\text{n\_dead\_tup} > \text{threshold} + \text{scale\_factor} \times \text{n\_live\_tup}$).
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 5/8 (62,5 %) strict** (`Q3`, `Q4`, `Q6`, `Q7`, `Q8`).

### Chapitre 3 : Analyse des Plans d’Exécution EXPLAIN (ANALYZE, BUFFERS) & Optimiseur CBO (`server/content/b3-sql/chapitre3.js`, `free: false`)
- **Structure & Contenu** : Situation (920 car.), 6 objectifs, 3 sections HTML (~5,8 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Démystifie la sortie `cost=startup..total rows=.. width=.. (actual time=.. rows=.. loops=..)` (en insistant sur le fait que `actual time` est une moyenne par itération à multiplier par `loops`), le rôle du `Bitmap Index Scan` + `Bitmap Heap Scan` (et le passage en mode `lossy` par page quand `work_mem` est dépassé), ainsi que les statistiques `pg_stats` (`null_frac`, `n_distinct`, `most_common_vals`, `correlation`) et les statistiques étendues `CREATE STATISTICS` pour colonnes corrélées.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 3/8 (37,5 %) strict, 5/8 (62,5 %) ex-aequo** (`Q2`, `Q3`, `Q5` stricts ; `Q1`, `Q8` ex-aequo).

### Chapitre 4 : Fonctions de Fenêtrage (Window Functions) & Requêtes Hiérarchiques (CTEs Récursives) (`server/content/b3-sql/chapitre4.js`, `free: false`)
- **Structure & Contenu** : Situation (799 car.), 6 objectifs, 3 sections HTML (~6,5 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Explique l'ordre logique d'évaluation SQL (pourquoi une fonction de fenêtrage ne peut jamais apparaître dans `WHERE` ou `GROUP BY`), le piège classique de `LAST_VALUE()` avec le cadre par défaut `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, et la mécanique du point fixe de `WITH RECURSIVE` (Working Table vs Intermediate Table) avec la clause standard `CYCLE` de PostgreSQL 14+.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 5/8 (62,5 %) strict, 6/8 (75,0 %) ex-aequo**.

### Chapitre 5 : Procédures Stockées PL/pgSQL, Déclencheurs (Triggers) & Row-Level Security (RLS) (`server/content/b3-sql/chapitre5.js`, `free: false`)
- **Structure & Contenu** : Situation (594 car.), 6 objectifs, 3 sections HTML (~7,4 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Distingue soigneusement procédures (`CALL`, gestion transactionnelle possible hors bloc d'exception) et fonctions, triggers `BEFORE` (modification de `NEW` ou annulation via `RETURN NULL`) vs `AFTER` (journalisation dans la même transaction), politiques RLS (`USING` pour la visibilité lecture/update/delete vs `WITH CHECK` pour l'insertion/écriture, contournement `BYPASSRLS` et propriétaire de table), et `EXECUTE format('%I', col) USING val` en PL/pgSQL.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 6/8 (75,0 %) strict** (`Q2`, `Q3`, `Q4`, `Q5`, `Q6`, `Q7`).

### Chapitre 6 : Partitionnement Déclaratif, Réplication WAL & Haute Disponibilité (HA) (`server/content/b3-sql/chapitre6.js`, `free: false`)
- **Structure & Contenu** : Situation (959 car.), 6 objectifs, 3 sections HTML (~6,0 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Couvre `PARTITION BY RANGE / LIST / HASH`, la contrainte PostgreSQL imposant que toute clé primaire ou contrainte `UNIQUE` globale contienne la clé de partitionnement, l'élagage statique vs dynamique (`enable_partition_pruning`), le dimensionnement de `max_wal_size` et `checkpoint_completion_target`, la réplication en streaming (`walsender`/`walreceiver`, Replication Slots et risque de saturation disque en cas de standby morte) et le consensus distribué Patroni (DCS Raft/etcd pour éviter le *Split-Brain*).
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 6/8 (75,0 %) strict, 7/8 (87,5 %) ex-aequo** (`Q1`, `Q2`, `Q3`, `Q4`, `Q6`, `Q7` stricts ; `Q8` ex-aequo).

---
