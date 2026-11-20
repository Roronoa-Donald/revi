# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `preparation-web` (Preparation Web B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `preparation-web`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 5. LANGUAGE_ALIGNMENT
- **Alignement HTML / CSS / JavaScript** :
  - Les langages utilisés dans l'atelier CodeMirror 5 (`htmlmixed`, `css`, `javascript` dans `preparation-web/assets/js/app.js:124-138`) correspondent exactement à l'intitulé du module (*Preparation Web — HTML + JavaScript*).
  - L'aperçu temps réel (`previewFrame` dans `preparation-web/index.html:220-233`) injecte dynamiquement le HTML, le CSS fourni (désactivable via le bouton `Structure + CSS`) et le JS de l'apprenant, offrant une boucle de rétroaction visuelle immédiate adaptée à l'apprentissage du développement front-end.
  - Note d'homogénéité plateforme : alors que le reste de la plateforme utilise **Monaco Editor** (`assets/vendor/monaco/`), `preparation-web` charge **CodeMirror 5.65.16** depuis le CDN externe `cdnjs.cloudflare.com` (ce qui échoue hors-ligne ou sous filtrage réseau strict).

---
