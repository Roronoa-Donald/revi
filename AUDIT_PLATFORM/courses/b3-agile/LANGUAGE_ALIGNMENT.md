# Audit Pédagogique, Exercices et Alignement : `b3-agile` (Méthodes Agiles B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-agile`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 5. LANGUAGE_ALIGNMENT
- **Pertinence du moteur d'exécution** :
  - Le cours porte sur la méthodologie de gestion de projet agile (Scrum, Kanban, INVEST, vélocité, SAFe). Le choix du moteur déclaratif `language: 'analyse'` par blocs `[Question N]` est pertinent et évite de détourner l'évaluation vers de la syntaxe Python artificielle.
- **Absence de fuites Python dans les exercices** :
  - Aucun des 18 exercices ni de leurs indices (`hints`) ne contient de reliquat algorithmique Python (`dict`, `set()`, `split()`, etc.).
- **Incohérence de promesse sur la page d'accueil (`accueil.js`)** :
  - Dans `server/content/b3-agile/pages/accueil.js:41` (et rendu dans `b3-agile/index.html`), le bandeau statistique affiche : `<span class="stat__val">18</span><span class="stat__lbl">Exercices de code exécutables</span>`, alors qu'il s'agit de 18 études de cas textuelles en mode `analyse` (`[Question N]`) et non de code exécutable.

---
