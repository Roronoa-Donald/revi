# Audit Pédagogique, Exercices et Alignement : `b3-sql` (SQL Avancé B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 5. LANGUAGE_ALIGNMENT
- **Alignement 100 % cohérent d'un bout à l'autre** :
  - `server/exercises/b3-sql.js` déclare `language: 'sql'` pour les 18 exercices.
  - `b3-sql/atelier.html` (`server/content/b3-sql/pages/accueil.js:158`) configure l'éditeur libre en `data-language="sql"` avec un starter SQL autonome (`SELECT 1 AS exemple;`) et avertit explicitement : *« l’exécution s’appuie sur le moteur SQLite local (WebAssembly) ou sur le service configuré ; cet éditeur ne fournit pas une base PostgreSQL de production. Les 18 exercices du cours disposent de la correction automatique. »*
  - `server/content/b3-sql/pages/accueil.js:41` et `L65` affichent `18 Exercices SQL` et `Les exercices proposent des données, des modèles pédagogiques et une correction automatique en SQLite (sql.js)`.
  - Aucune fausse promesse Python ou Bash, aucune grille `[Cas N]` artificielle : l'étudiant écrit et exécute uniquement du vrai code SQL.

---
