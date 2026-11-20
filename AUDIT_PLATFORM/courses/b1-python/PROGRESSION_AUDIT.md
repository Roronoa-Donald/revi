# Audit du cours : b1-python — Python (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-python`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

### Chaîne pédagogique chapitre par chapitre (6 chapitres)
1. **Ch. 1 — Environnement, variables et types** *(Accès libre)* : Python 3, `input()`/`print()`, types (`int`, `float`, `str`, `bool`), casts, opérateurs (`/` vs `//` vs `%`, `**`), `f-strings`, **+ encadré rustine `def ... return` avant le Niveau 5**.
2. **Ch. 2 — Structures de contrôle** : `if / elif / else`, cascade décroissante, opérateurs logiques (`and/or/not`) et comparaisons chaînées, boucles `for` + `range(debut, fin, pas)`, `while`, `break`/`continue`/`pass`, accumulateurs, boucles imbriquées.
3. **Ch. 3 — Fonctions** : `def`, paramètres positionnels/par défaut/`*args`, `return` vs `print`, retour multiple de tuple (`return a, b`), portée locale vs `global` (déconseillée), `try / except` (`ZeroDivisionError`), modules (`math`, `random`, `statistics`, `json` seulement nommé dans un encadré !), `lambda`, docstrings.
4. **Ch. 4 — Structures de données** : Listes (`append`, slicing, `sorted` vs `.sort`), tuples immuables, ensembles `set` (unicité, opérations ensemblistes), dictionnaires (`.get(k, 0)`, `.items()`, comptage d’occurrences), choix de structure.
5. **Ch. 5 — Fichiers** : RAM vs disque, `open` + `with`, modes `"r"`, `"w"` (danger d’écrasement), `"a"`, `"r+"`, nettoyage `strip()`/`rstrip("\n")`, `try / except FileNotFoundError`, lecture manuelle d’un CSV par `split(",")` — **sans module `csv` ni `json`** !
6. **Ch. 6 — Débogage et bonnes pratiques** : Lecture de traceback (`SyntaxError`, `NameError`, `TypeError`, `ValueError`, `IndexError`, `KeyError`, `ZeroDivisionError`), `ValueError` sur conversion, `raise ValueError(...)`, conventions PEP 8 (`snake_case`, espaces, docstrings), tests aux bornes.

### Ruptures de progression relevées
- **Rupture Ch. 1 ↔ `py-c1-e1`** : Le Chapitre 1 porte sur variables/types/opérateurs (`py-c1-e1` pourrait être résolu en 3 lignes séquentielles), mais son Exercice 1 impose `def convertir_temperature(celsius):` avec `return`, obligeant à insérer un encadré de secours à la fin du Ch. 1 (`chapitre1.html:285-297`) avant que les fonctions ne soient enseignées au Ch. 3.
- **Rupture Ch. 3 → Ch. 4** : Dès `chapitre3.html:203`, l’Exemple C imprime `[x for x in range(2, 20) if est_premier(x)]` alors que ni les **listes** ni la syntaxe de **compréhension de liste** n’ont encore été présentées !
- **Rupture Ch. 5 ↔ `py-c5-e3`** : Le Chapitre 5 s’arrête au CSV artisanal via `split(",")` (`chapitre5.html:137-196`) et n’enseigne jamais `import json`, `json.dump()` ni `json.load()` (pourtant présents dans `Fondamentaux_Python.pdf` p. 154–156), alors que `py-c5-e3` porte intégralement sur la sérialisation/désérialisation JSON (`chapitre5.html:356-394`).
- **Rupture transversalité du style de code** : `chapitre3.html:162` affecte une `lambda` à une variable (`carre = lambda x: x * x`), mauvaise pratique explicitement découragée par PEP 8 enseigné au Ch. 6.

---
