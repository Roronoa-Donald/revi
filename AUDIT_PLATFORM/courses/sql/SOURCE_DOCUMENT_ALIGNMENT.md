# Audit du cours : `sql` — SQL & SGBD Relationnels (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
- **Fichier brut `sql/cours_ecommerce_sql.html` et ancien site modulaire `sql/modules/mod01-ddl.html` à `mod12-triggers.html`** :
  - Le dossier public `sql/` contient encore l'intégralité de l'ancien cours SQL e-commerce (`cours_ecommerce_sql.html`) et les 16 pages HTML de l'ancienne architecture en 12 modules (`mod01-ddl.html` à `mod12-triggers.html`, `modules/cartes.html`, `modules/formules.html`, `modules/rappels.html`, `sql/simulateur-examen.html`), ainsi que les pages `sql/chapitres/examens.html` et `sql/chapitres/exercices.html` et 10 anciens scripts JS/CSS (`sql-engine.js`, `transaction-visualizer.js`, `drag-drop.js`, `gamification.js`, etc.).
  - Toute la matière pédagogique de ces 12 anciens modules (DDL, contraintes, DML, `SELECT`, calculs, chaînes, dates/NULL, jointures, logique `CASE`, transactions, procédures/vues, triggers) a été consolidée et approfondie dans les 6 chapitres de `server/content/sql/chapitre1.js` à `chapitre6.js`.
  - En revanche, conserver ces 29 fichiers orphelins dans `sql/` expose trois générations différentes d'interfaces sur les mêmes URLs publiques.

---
