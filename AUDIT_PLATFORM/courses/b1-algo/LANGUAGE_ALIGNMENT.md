# Audit du cours : b1-algo — Algorithmique (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Affectation & E/S (`←`, `Lire`, `Écrire`) | Ch. 1–2 | Oui (`←`, `:=`, `=`) | Pseudo + Pascal + Python | `algo-c1/c2` (`<-`, `Afficher`) | QCM + Exam | **Rupture** : `←` crashe `pseudo-code-engine.js` (`Variable non initialisée`) |
| Division entière (`div` / `//`) & `mod` | Ch. 1–2 | Oui (`//`, `div`) | Pseudo + Pascal + Python | `algo-c1-e3`, `c2-e3` (`DIV`, `MOD`) | QCM | **Rupture** : `//` du Ch. 1 crashe comme commentaire en `algo` |
| Formatage décimal `Formater(x, d)` | **Non enseignée** | **Non** | **Non** | `algo-c2-e2`, `c7-e2`, `c10-e3` | Non | `algo` seul (`pseudo-code-engine.js:1222`) |
| Concaténation `&` & `Longueur()` | **Non enseignées en `algo`** (`len()` Python seul) | **Non** | **Non** | `algo-c3-e2`, `c7-e2`, `c8-e3`, `c10-e3` | Non | `algo` seul |
| Branchement multiple `Selon` | Ch. 3 (`chapitre3.html:114`) | Oui | Pseudo + Pascal | Non pratiqué (**absent du moteur**) | Non | Pseudo-code cours ≠ `algo` |
| Boucle `Pour` croissante / décroissante | Ch. 4 (`de 1 à n` / `downto`) | Oui | Pseudo + Pascal + Python | `algo-c4` (`Pour i De ... A ... Pas -1`) | QCM + Exam | `Pas -1` absent du cours Ch. 4 |
| Tableaux 1D & 2D | Ch. 6 & Ch. 8 | Oui (**1-based** en pseudo/Pascal) | Pseudo `T[1..L, 1..C]` + Python | `algo-c6`, `algo-c8` (**0-based obligatoire**) | QCM + Exam | **Rupture** : `1-based` crashe `Indice hors des limites` en `algo` ; `Échanger` crashe |
| Fonctions & Portée (globales interdites) | Ch. 7 | Oui | Pseudo + Python | `algo-c7-e2` (**globale obligatoire**) | QCM Ch. 7 | **Contradiction directe** Ch. 7 vs `algo-c7-e2` |
| Tri, dichotomie, récursivité | Ch. 9 | Oui (`←`, `1..n`) | Pseudo + Pascal + Python | `algo-c9` (`<-`, `0..n-1`, `SortirDeBoucle`) | QCM + Exam | Pseudo-code cours ≠ dialecte `algo` |
| **Python 3** | Ch. 1 §3 (**promis pour les ateliers**) | Snippets partiels | Oui (Ch. 1–10) | **`atelier.html` + `exercices.html`** | `simulateur-examen.html` Ex 2 | **Absent de tous les 30 exercices de chapitre** |

---
