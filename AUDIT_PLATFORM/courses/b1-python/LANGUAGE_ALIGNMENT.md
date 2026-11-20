# Audit du cours : b1-python — Python (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-python`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Variables, types, `//`, `%`, `f-strings`, `input()` | Ch. 1 | Oui | Oui | `py-c1-e1..e3` | QCM Ch. 1 + Exam 1 Ex. 5 | Python 3 CLI |
| Conditions, `for`/`while`, `range`, accumulateurs | Ch. 2 | Oui | Oui | `py-c2-e1..e3` | QCM Ch. 2 + Exam 2 Ex. 1, 4 | Python 3 CLI |
| Fonctions `def`, `return` multiple, `try/except` | Ch. 3 (**rustine en Ch. 1 `:285-297`**) | Oui | Oui | **`py-c1-e1`** (prématuré) + `py-c3-e1..e3` | QCM Ch. 3 + Exam 1 Ex. 1, 4, 5 | Python 3 CLI |
| Listes, tuples, sets, dictionnaires `.get()` | Ch. 4 | Oui | Oui | `py-c4-e1..e3` | QCM Ch. 4 + Exam 1 Ex. 2, Exam 2 Ex. 2 | Python 3 CLI |
| **Compréhensions (list/set/dict) & générateurs** | **Jamais formellement** | **Non** | Utilisées en Ch. 3 `:203`, Ch. 4 `:129`, Ch. 5 `:188` | Corrigés `exercices.html:84,87` | Corrigés `simulateur-examen.html:95,162,179,213` | Python 3 |
| Fichiers `with open`, modes `"r"/"w"/"a"`, CSV manuel | Ch. 5 | Oui | Oui (sans module `csv`) | `py-c5-e1..e2` | QCM Ch. 5 + Exam 1 Ex. 3, Exam 2 Ex. 3, 5 | Python 3 CLI |
| **Sérialisation JSON (`import json`, `dump`/`load`)** | **Cité seul mot en Ch. 3 `:157` & Ch. 5 `:148`** | **Non** | **Non** | **`py-c5-e3` (obligatoire)** | Non en QCM/Exam | **Rupture** (présent dans source `Fondamentaux_Python.pdf` §5.7) |
| Exceptions (`IndexError`, `ValueError`, `raise`) & PEP 8 | Ch. 6 | Oui | Oui (`carre = lambda` en Ch. 3 `:162` contredit PEP 8) | `py-c6-e1..e3` | QCM Ch. 6 + Exam 1 Ex. 4 | Python 3 CLI |
| `if __name__ == "__main__":` | **Jamais** | **Non** | **Non** | `exercices.html:198` | Non | Python 3 |

---
