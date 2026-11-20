# Audit du cours : `csharp` — C# B2 — POO Moderne, LINQ & Programmation Asynchrone .NET (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `csharp`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT
| Élément | Langage déclaré / attendu | Réalité technique dans le produit | Statut |
|---|---|---|---|
| Cours & Exemples (Ch. 1 à 6) | C# (.NET 8 / C# 12) | Exemples de code en C# moderne | Aligné |
| Catalogue `server/exercises/csharp.js` | `language: "csharp"` (18 exercices) | Solutions écrites en C#, mais simulant des traces par parsing STDIN au lieu de coder les structures C# | **Dévoiement pédagogique** |
| Exécution locale & Tests (`npm test`) | Compilation/exécution C# | Aucun compilateur `.NET`/`mono` local ; `tests/exercise-solutions.test.js` ignore `csharp` (0/18 vérifiés localement) | **Non testé en local** |
| Exécution navigateur (`csharp/atelier.html` & chapitres) | C# via `/api/execute` et `/api/exercise/submit` | Annonce un *« interpréteur embarqué »* ([accueil.js](file:///home/rd/Desktop/proba/server/content/csharp/pages/accueil.js#L116)), mais dépend à 100 % de `PISTON_URL` / `OANOR_API_KEY` (renvoie **HTTP 503** sinon) | **Fragile / Promesse trompeuse** |
| Documentation interne (`AGENTS.md`) | `csharp/` (C# B2) | Décrit à tort dans `AGENTS.md` comme *« `csharp/` (C# B2, idPrefix `csb2`, 18 Python exercises) »* | **Désaligné** |
