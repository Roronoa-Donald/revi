# Audit Pédagogique, Exercices et Alignement : `b3-sql` (SQL Avancé B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT
- **Catalogue** : 18 exercices (`sql3-c1-e1` à `sql3-c6-e3`, 3 par chapitre : `n1`, `n2`, `n3`) dans `server/exercises/b3-sql.js`.
- **Exécution & Robustesse** :
  - **18/18 solutions SQL officielles passent** tous les tests (`solution=PASS`, 75 cas de tests cumulés sur les 18 exercices).
  - **0/18 starter ne passe à vide** (`starter_vide_passe=0`) : chaque starter contient une requête SQL valide mais incomplète (ex. `SELECT DISTINCT tx_id FROM wal_journal;` sans le `WHERE NOT EXISTS`).
- **Qualité pédagogique et ingéniosité des 18 exercices SQL** :
  - Comme le moteur d'exécution en ligne exécute du SQL dans un environnement SQLite (`sql.js` / exécuteur SQL), l'auteur des exercices a intelligemment conçu des **schémas relationnels compatibles SQLite et PostgreSQL** qui font pratiquer de vraies requêtes SQL avancées tout en avertissant honnêtement l'étudiant lorsqu'il s'agit d'une table de simulation du catalogue PostgreSQL :
    - **Ch.1** : `sql3-c1-e1` (sous-requête corrélée `NOT EXISTS` avec gestion des `NULL` sur un journal transactionnel `wal_journal`), `sql3-c1-e2` (filtrage de visibilité `xmin < 50 AND (xmax = 0 OR xmax >= 50)` sur `mvcc_tuples`), `sql3-c1-e3` (auto-jointure `INNER JOIN` sur `pg_locks_sim` pour extraire les couples `(pid_bloque, pid_bloqueur, ressource)`).
    - **Ch.2** : `sql3-c2-e1` (calcul de cardinalité `COUNT(DISTINCT ...)`), `sql3-c2-e2` (création effective d'un index partiel `CREATE INDEX idx_cmd_en_cours ON commandes(client_id) WHERE statut = 'EN_COURS';` supporté nativement par SQLite et PostgreSQL, vérifié par les tests cachés dans `sqlite_master` !), `sql3-c2-e3` (formule `n_dead_tup > 50 + 0.20 * n_live_tup` sur `pg_stat_user_tables_sim`).
    - **Ch.3** : `sql3-c3-e1` (calcul du coût CBO Seq Scan `ROUND(relpages * 1.0 + reltuples * 0.01, 2)` sur `pg_class_sim`), `sql3-c3-e2` (calcul du Cache Hit Ratio flottant `ROUND(blks_hit * 100.0 / (blks_hit + blks_read), 2)` sur `pg_stat_database_sim`), `sql3-c3-e3` (création d'index couvrant composite `CREATE INDEX idx_cmd_annee_montant ON commandes(annee, montant)` + agrégation SARGable).
    - **Ch.4** : `sql3-c4-e1` (fonction de fenêtrage `LAG(ca, 1, 0) OVER (ORDER BY mois ASC)`), `sql3-c4-e2` (Top-2 par département avec `DENSE_RANK() OVER (PARTITION BY departement ORDER BY salaire DESC)` encapsulé dans une CTE `WITH classement AS (...)`), `sql3-c4-e3` (parcours hiérarchique d'organigramme avec `WITH RECURSIVE hierarchie(id, nom, niveau) AS (...)`).
    - **Ch.5** : `sql3-c5-e1` (création d'un vrai trigger conditionnel `CREATE TRIGGER trg_alerte_decouvert AFTER UPDATE ON comptes FOR EACH ROW WHEN NEW.solde < 0 BEGIN ... END;`), `sql3-c5-e2` (création d'une vue d'isolation multi-tenant `CREATE VIEW v_dossiers_rls AS ...` avec bypass `SUPERADMIN`), `sql3-c5-e3` (maintien transactionnel d'une table de synthèse `stats_clients` par trigger `AFTER INSERT`).
    - **Ch.6** : `sql3-c6-e1` (routage et agrégation par partition trimestrielle avec `CASE WHEN`), `sql3-c6-e2` (calcul du lag de réplication `sent_lsn_mb - replay_lsn_mb` sur `pg_stat_replication_sim`), `sql3-c6-e3` (élection du meilleur réplica candidat au failover Patroni avec `WHERE role = 'REPLICA' AND healthy = 1 ORDER BY received_lsn DESC, priority DESC LIMIT 1`).

---
