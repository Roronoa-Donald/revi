# Audit du cours : b1-prog-web — Programmation Web (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-prog-web`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| HTTP, URL, méthodes, statuts | Ch. 1 (`chapitre1.html:83-165`) | Oui | Oui (texte + ASCII) | `web-c1-e1..e3` (**Node.js JS !**) | QCM Ch. 1 + Exam 1 Ex. 1 | **Rupture** : exige Node.js `fs` dès Ch. 1 |
| HTML5 sémantique, tableaux, hiérarchie titres | Ch. 2 (`chapitre2.html:83-223`) | Oui | Oui | `web-c2-e1..e3` (**Node.js JS !**) | QCM Ch. 2 + Exam 1 Ex. 2 | **Rupture** : génération via `console.log` Node.js |
| Formulaires, validation client/serveur, XSS | Ch. 3 (`chapitre3.html:83-216`) | Oui (**code XSS cassé `:180-184`**) | Cassée pour `echapper()` | `web-c3-e1..e3` (Node.js + RegExp) | QCM Ch. 3 + Exam 2 Ex. 1–2 | Node.js JS (`preview: 'html'`) + résidu brief |
| CSS sélecteurs, spécificité, box model, unités | Ch. 4 (`chapitre4.html:83-215`) | Oui (sauf variables & BEM) | Oui (sauf `--accent`/BEM) | `web-c4-e1..e3` (Node.js + CSS minifié) | QCM Ch. 4 + Exam 1 Ex. 3–4 | **Rupture** : `--accent` & BEM non enseignés |
| CSS Flexbox, Grid, `@media`, `clamp()` | Ch. 5 (`chapitre5.html:83-200`) | Oui (sauf `grid-row` numérique) | Oui | `web-c5-e1..e3` (Node.js + CSS minifié) | QCM Ch. 5 + Exam 2 Ex. 3 | Node.js JS (`Array.from`, `Math.ceil`) |
| JavaScript DOM, `const/let`, `map/filter/sort`, événements | Ch. 6 (`chapitre6.html:83-244`) | Oui (bannit `var`) | Oui (sans `fs` ni `getElementById`) | `web-c6-e1..e3` + `atelier.html` (`SyntaxError`) | QCM Ch. 6 + Exam 2 Ex. 4 | **Contradiction** : `c6-e3` impose ES5 `var` |
| **JS asynchrone (`Promises`, `async/await`, `fetch`, JSON, `localStorage`, ES6 modules)** | **Absent (0 section)** | **Non** | **Non** | **Non** | **Non** | Présent dans `Module 04 - Javascript.pdf` §§14–19 |

---
