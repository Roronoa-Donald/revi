# Audit du cours : `uiux` — UI/UX Design B2 — Conception Centrée Utilisateur, Ergonomie Cognitive & Accessibilité Universelle (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `uiux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
- **Aucun support de cours brut ou sujet d'examen dans `proba_archives_raw/` ni dans `epreuves/Recueil_Epreuves_2024_2025.pdf`** : Le cours s'appuie sur les standards internationaux officiels (ISO 9241-210, Design Council, NN/g, W3C WCAG 2.1, Material Design, Apple HIG).
- **Présence de 19 fichiers parasites/orphelins dans le dossier servi `uiux/`** :
  - **17 photographies JPEG en vrac** à la racine de `uiux/` : `"1 (1).jpeg"`, `"1 (9).jpeg"`, `"1 (10).jpeg"` jusqu'à `"1 (24).jpeg"` (provenant d'un ancien dump d'images non référencées par le cours).
  - **2 fichiers assets obsolètes** : `uiux/assets/css/style.css` et `uiux/assets/js/main.js`.
  - **Double échappement `&amp;amp;`** dans `uiux/index.html`, `uiux/chapitres/formules.html` et `uiux/chapitres/simulateur-examen.html` à cause de `&amp;` dans [server/content/uiux.js](file:///home/rd/Desktop/proba/server/content/uiux.js#L31).
