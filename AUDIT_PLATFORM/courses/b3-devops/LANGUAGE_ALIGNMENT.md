# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-devops` (DevOps B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-devops`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 5. LANGUAGE_ALIGNMENT

- **Pertinence du mode `analyse`** : Le format `[Question N]` adopté sur 17/18 exercices est parfaitement adapté à des études de cas DevOps/SRE de niveau B3.
- **Incohérences résiduelles dans `accueil.js` / `atelier.html`** :
  - Dans `server/content/b3-devops/pages/accueil.js:160-161` (et `b3-devops/atelier.html:68-69`), le bac à sable libre conserve un attribut `data-stdin="METRIQUES_DORA\ndeploiements_an=520..."` inopérant en mode `analyse` et un starter utilisant `[Cas 1 — Cas d'application principal]` au lieu du format `[Question N]` utilisé dans 17/18 exercices du cours.
  - Double échappement HTML `&amp;amp;` présent dans `b3-devops/index.html`, `b3-devops/chapitres/formules.html` et `b3-devops/chapitres/examens.html` (2 occurrences chacun).

---
