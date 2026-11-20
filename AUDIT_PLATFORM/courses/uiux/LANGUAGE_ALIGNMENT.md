# Audit du cours : `uiux` — UI/UX Design B2 — Conception Centrée Utilisateur, Ergonomie Cognitive & Accessibilité Universelle (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `uiux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT
| Élément | Langage configuré | Réalité dans le produit | Statut |
|---|---|---|---|
| Pages `accueil.js`, `examens-exercices.js`, `atelier.html` | `analyse` (Grilles d'analyse et études de cas) | Annonce honnêtement des *« grilles d’analyse »* et un *« brouillon libre ni exécuté ni corrigé »* | Aligné |
| Catalogue `server/exercises/uiux/chapitre1..6.js` | `language: "analyse"` (format `[Cas N]`) | 18 anciens exercices Python convertis mécaniquement en texte statique, avec fuites de syntaxe Python (`math.log2`, `int(h[1:3], 16)`) et calculs exponentiels/logarithmiques impossibles à la main | **Rupture pédagogique majeure** |
| Documentation interne (`AGENTS.md`) | `uiux/` (UI/UX Design B2) | Décrit à tort dans `AGENTS.md` comme *« `uiux/` (UI/UX Design B2, idPrefix `ux2`, 18 Python exercises) »* | **Désaligné** |
