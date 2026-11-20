# Audit du cours : `react` — React (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `react`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
- **Alignement avec `scripts/questions-react.js` et `react/qcm-100.js`** :
  - Le cours cite `scripts/questions-react.js` et la documentation officielle `react.dev` (`server/content/react.js:34`). Le contenu théorique est parfaitement aligné avec les recommandations actuelles de `react.dev` (functional components first, Vite au lieu de CRA, immutabilité, états dérivés).
- **Fichiers résiduels orphelins dans `react/`** :
  - `react/qcm-100.js` (1 303 lignes, 100 questions de l'ancienne version), `react/assets/css/style.css`, `react/assets/js/main.js` et `react/assets/js/qcm-page.js` sont toujours présents dans le dossier servi `react/` alors que les nouvelles pages générées utilisent uniquement `react/assets/js/qcm.js` (50 questions issues des 6 chapitres) et `react/assets/js/cours.js`.

---
