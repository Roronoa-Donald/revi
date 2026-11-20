# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `infographie` (Infographie B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `infographie`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 5. LANGUAGE_ALIGNMENT
- **Pertinence du mode `analyse` vs Rupture dans les métadonnées (`Python`)** :
  - Le passage des exercices d'Infographie B2 en mode `analyse` (`infographie/atelier.html` : `data-language="analyse"`) est pédagogiquement pertinent : il permet de faire calculer des conversions RVB/Hex, des poids d'affiches 300 DPI, des points de Bézier, des coordonnées UV et des budgets VRAM sans imposer de parsing `sys.stdin` en Python.
  - **Toutefois, les métadonnées et la page d'accueil n'ont pas été mises à jour** :
    - `server/content/infographie.js:47` proclame toujours : *« Six chapitres complets combinant théories de l’image, algorithmes géométriques, 18 ateliers de programmation Python et QCM d’évaluation »*.
    - `server/content/infographie/pages/accueil.js` (`infographie/index.html`) mentionne encore **Python** dans la présentation des ateliers.
    - `AGENTS.md` décrit encore `infographie/` comme ayant `18 Python exercises`.

---
