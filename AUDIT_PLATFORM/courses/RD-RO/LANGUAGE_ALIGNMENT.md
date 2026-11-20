# Audit du cours : RD-RO — Recherche Opérationnelle B2 (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `RD-RO`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT
Dans `AGENTS.md`, `RD-RO` est décrit à tort comme utilisant **18 exercices Python**. Dans le dépôt réel, tous les 20 exercices utilisent `language: "analyse"` (aucune exécution Python/Skulpt ou serveur). Mais la migration Python → `analyse` a été laissée inachevée :

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Modélisation PL (`MAX/MIN`, $\le, \ge, =$, $x_j \ge 0$) | Ch.1 (`L59-79`) | Oui | Partiellement (1 cas `MAX` seul) | `ro2-c1-e1`..`e4` | QCM Ch.1 (Q2,Q4,Q5,Q7,Q9) + Exam 1 Ex.1 | `analyse` (sans `expected` visible) |
| 4 Hypothèses & PLNE $\{0,1\}$ | Ch.1 (`L81-100`) | Oui | Tableau synthétique | `ro2-c1-e5` | QCM Ch.1 (Q3,Q8,Q10) | `analyse` |
| Forme standard (`s_i`, `e_i`) | Ch.2 (`L39-60`) | Oui | Non (aucun ex. chiffré) | `ro2-c2-e1` | QCM Ch.2 (Q1,Q2) + Exam 1 Ex.3 | `analyse` (**brief mutilé + indices Python**) |
| Cramer & Sommets graphiques | Ch.2 (`L64-114`) | Oui (formules) | Non (aucun ex. chiffré) | `ro2-c2-e2`, `e3` | QCM Ch.2 (Q3-Q8) + Exam 1 Ex.2 | `analyse` (**brief mutilé + indices Python**) |
| Simplexe (Dantzig, ratio min, Gauss-Jordan) | Ch.3 (`L40-126`) | Partiellement (signe $\Delta$ flou, Bland absent) | Non (tableau symbolique) | `ro2-c3-e1`..`e3` | QCM Ch.3 (Q1-Q8) + Exam 1 Ex.3-4 | `analyse` (**brief mutilé + indices Python**) |
| Deux Phases & Dualité / KKT | Ch.4 (`L37-124`) | Partiellement (notation $a_1$ ambiguë) | Non (aucun ex. chiffré) | `ro2-c4-e1`..`e3` | QCM Ch.4 (Q1-Q8) + Exam 2 Ex.1-2 | `analyse` (**brief mutilé + indices Python**) |
| Transport (NWC, Moindre Coût, MODI, Hongrois) | Ch.5 (`L37-128`) | Partiellement (stepping-stone non expliqué) | Non (aucun ex. chiffré) | `ro2-c5-e1`..`e3` | QCM Ch.5 (Q1-Q8) + Exam 2 Ex.3 | `analyse` (**brief mutilé + indices Python**) |
| PERT/CPM & Ford-Fulkerson / Edmonds-Karp | Ch.6 (`L39-132`) | Partiellement (arcs retour & BFS absents) | Non (aucun ex. chiffré) | `ro2-c6-e1`..`e3` | QCM Ch.6 (Q1-Q8) + Exam 2 Ex.4 | `analyse` (**brief mutilé + indices Python**) |
| Vogel (VAM) & Intervalles de stabilité | **Non** | **Non** | **Non** | Projet MODI (`exercices.html:248,253`) | **Hors cours** | Projet écrit non noté auto |
