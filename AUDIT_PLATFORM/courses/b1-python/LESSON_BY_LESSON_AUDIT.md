# Audit du cours : b1-python — Python (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-python`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Environnement, variables et types ([chapitre1.html](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre1.html))
- **A. Intro & B. Explication** : Très claires sur l’installation, les 4 types, `/` vs `//` vs `%` et les `f-strings`. *Rupture* (`:285-297`) : insertion en urgence de l’encadré *« Avant les exercices suivants : une fonction qui renvoie une valeur »* pour compenser l’écart de `py-c1-e1`, mais sans explication de portée ou de paramètre pour un pur débutant.
- **C. Exemples** : Pertinents (dont conversion °C → °F et découpage de secondes préparant `py-c1-e1` et `py-c1-e3`).
- **D. Mémorisation** : Solide ; tutoiement résiduel à `:108-110, 234` (ex. `réinstalle`, etc.).
- **E. Vérification / QCM** : 10 QCM justes et clairs.

### Chapitre 2 — Structures de contrôle ([chapitre2.html](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre2.html))
- **A–E** : Leçon très réussie sur l’ordre des conditions `if/elif/else`, l’exclusion de la borne finale dans `range()`, la distinction `for` vs `while`, `break/continue` et les accumulateurs. Fautes de registre tu/vous à `:132, 257`. 10 QCM pertinents et sans erreur.

### Chapitre 3 — Fonctions ([chapitre3.html](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre3.html))
- **A–B** : Bonne présentation de `def`, `return` vs `print`, tuples de retour, portée, `try/except`, modules standards (`statistics.mean`, `math`, `random`, `json` juste cité `:157` sans explication !). *Défauts* :
  - `:162` : `carre = lambda x: x * x` (mauvaise pratique PEP 8 d’affecter une `lambda`).
  - `:203` : compréhension de liste `[x for x in range(2, 20) if est_premier(x)]` avant le Ch. 4 et jamais expliquée.
  - Tutoiement/vouvoiement mêlés (`:51, 91, 157, 214, 237, 522-523`, ex. `Ne réinvente pas`, `Corrige`, `Complète`, `Donne`).
- **C–E** : Exemples `stats()` et `est_premier()` bien alignés avec les sujets `DST`/`EF 2024-2025` ; 11 QCM corrects.

### Chapitre 4 — Structures de données ([chapitre4.html](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre4.html))
- **A–E** : Bonne comparaison des 4 conteneurs (`list`, `tuple`, `set`, `dict`), slicing, `sorted` vs `.sort`, `.get(mot, 0)`. *Défauts* : emploi d’une compréhension de liste en `:129` jamais expliquée formellement ; tutoiement/vouvoiement mêlés (`:98, 119, 233, 472`). 10 QCM solides.

### Chapitre 5 — Fichiers ([chapitre5.html](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre5.html))
- **A. Intro & B. Explication** : Bonne distinction volatile/persistant (`:68-74`), `with open(..., encoding="utf-8")` (`:76-89`), modes `"r"/"w"/"a"/"r+"` (`:91-103`), `strip()` vs `rstrip("\n")` (`:118-124`), `FileNotFoundError`/`PermissionError` (`:126-135`), lecture CSV manuelle (`:137-149`).
  - **Lacune critique** : Aucune explication de `import json`, `json.dump()` ou `json.load()` (pourtant au cœur de `py-c5-e3` en bas de page et présents dans `Fondamentaux_Python.pdf` §5.7) ni du module standard `csv`.
  - **Coquille visible (`:195`)** : *« Il ignore les lignes vides (le **rythme** final) »* au lieu de *retour à la ligne final* (dérive d’un raccourci `\n` ou faute de frappe).
  - *Mélange tu/vous* : `:96` (*« Ajoutez à la fin »*), `:121` (*« utilisez-le »*), `:251`.
- **C–E** : Exemples A/B/C clairs (Exemple C utilise à nouveau `[int(...) for l in f if l.strip()]` sans cours sur les compréhensions) ; 10 QCM corrects.

### Chapitre 6 — Débogage et bonnes pratiques ([chapitre6.html](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre6.html))
- **A–E** : Excellente table de lecture d’erreurs (`IndexError`, `ValueError`, etc.), introduction claire de `raise ValueError`, et règles PEP 8 (sauf qu’aucun lien n’est fait avec `carre = lambda` du Ch. 3). Mélange tu/vous (`:124, 176, 195, 231-233`). 10 QCM justes.

---
