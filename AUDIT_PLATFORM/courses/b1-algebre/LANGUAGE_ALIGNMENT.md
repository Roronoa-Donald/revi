# Audit du cours : b1-algebre — Algèbre linéaire (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-algebre`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Vecteurs, matrices $m\times n$, trace | Ch. 1 (`chapitres-1-3.js:43-128`) | Oui | Oui | `al-c1-e1..e3` | QCM Ch. 1 | Maths + `analyse` (stdin nu sur `e1`) |
| Produit $A\cdot B$, transposée | Ch. 2 (`chapitres-1-3.js:215-315`) | Oui | Oui | `al-c2-e1..e3` | QCM Ch. 2 + Exam 1 | Maths + `analyse` (`k=0` Python dans indice `e1`) |
| Inverse $2\times 2$ (`adjugate` absent), Gauss, Gauss-Jordan | Ch. 3 (`chapitres-1-3.js:400-495`) | Oui (sauf `adjugate`) | Oui | `al-c3-e1, e2, e3` | QCM Ch. 3 + Exam 1 | Maths + `analyse` |
| **Méthode de Cramer** | **Promis sur `index.html:77`, jamais introduit** | **Non** | **Non** | Cité dans indice `al-c3-e3` | **Non** | **Rupture programme** |
| Espace vectoriel, $\operatorname{Vect}$, SEV | Ch. 4 (`chapitres-4-6.js:43-135`) | Oui | Oui + Python `det3` | `al-c4-e1..e3` | QCM Ch. 4 + Exam 2 | Maths + Python 3 (lecture seule) + `analyse` |
| Base, dimension, rang, $\ker f$, $\operatorname{Im} f$ | Ch. 5 (`chapitres-4-6.js:220-335`) | Oui | Oui + Python | `al-c5-e1..e3` | QCM Ch. 5 + Exam 2 | Maths + Python 3 + `analyse` |
| Déterminant $3\times 3$, valeurs propres $\lambda$ | Ch. 6 (`chapitres-4-6.js:417-515`) | Oui | Oui + Python | `al-c6-e1..e3` | QCM Ch. 6 + Exam 1/2 | Maths + Python 3 + `analyse` |
| **Produit scalaire, norme, vecteurs propres, diagonalisation** | **Absents de Ch. 1–6** | **Non** | **Non** | **`exercices.html` uniquement** | Projet intégrateur (`exercices.html`) | **Hors cours publié** |
| **Programmation Python 3** | **Absente Ch. 1–3, non enseignée** | **Non** | Ch. 4–6 (snippets) | **Promis dans `index.html` / `atelier.html` mais désactivé** | Non évalué en lab | **Rupture Python vs `analyse`** |

---
