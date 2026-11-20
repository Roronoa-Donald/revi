# Audit du cours : `sql` — SQL & SGBD Relationnels (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Dimension | Attendu Pédagogique (B2 SQL) | Implémentation actuelle | Verdict |
| :--- | :--- | :--- | :--- |
| **Langage d'exercice** | Requêtes SQL réelles exécutées sur un moteur relationnel | `language: "sql"` exécuté sur SQLite (`sql.js`) avec tests d'invariants DDL/DML/Triggers/Index | **100 % ALIGNÉ (EXEMPLAIRE)** |
| **Documentation interne (`AGENTS.md`)** | Refléter le vrai langage du catalogue | `AGENTS.md` affirme encore *« sql/ (SQL B2, idPrefix sql2, 18 Python exercises) »* | **DÉRIVE DOCUMENTAIRE** |
| **Qualité des tests cachés** | Tester les contraintes SQL (et pas seulement un `SELECT` figé) | Les tests utilisent `-- VERIFY:` avec `pragma_table_info`, `pragma_foreign_key_list`, `pragma_index_info` et `INSERT OR IGNORE` pour prouver que les contraintes `CHECK`, `UNIQUE`, `PRIMARY KEY` et les `TRIGGER` fonctionnent réellement | **EXCELLENCE TECHNIQUE** |

---
