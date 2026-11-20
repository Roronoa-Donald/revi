# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-document-technique` (Élaboration de Document Technique B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-document-technique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 5. LANGUAGE_ALIGNMENT

- **Pertinence du mode `analyse`** : Pour un cours d'élaboration de document technique, l'abandon de Python au profit du mode `analyse` était indispensable, mais le maintien du format `[Cas N]` à sortie de linter machine trahit l'objectif du cours.
- **Incohérences résiduelles dans `accueil.js` / `atelier.html`** :
  - Dans `server/content/b3-document-technique/pages/accueil.js:150,155,184`, la page `atelier.html` s'intitule encore **`"Atelier de code libre"`** et **`"<h1>Atelier de Code &amp; Bac à Sable Document Technique</h1>"`** !
  - À la ligne 114 de `accueil.js`, la carte promet un *« Atelier d'analyse interactif pour valider vos algorithmes de linting Markdown »*, et la ligne 161 injecte un attribut orphelin `data-stdin="DOC_AUDIT\ntype=API_DOC..."` dans `<div class="lab" data-lab data-language="analyse">`.
  - Double échappement `&amp;amp;` présent dans `index.html`, `formules.html` et `examens.html`.

---
