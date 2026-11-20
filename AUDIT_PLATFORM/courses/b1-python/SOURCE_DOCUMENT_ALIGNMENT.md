# Audit du cours : b1-python — Python (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-python`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

### Inventaire complet des supports bruts (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/PYTHON/` + `/home/rd/Desktop/proba_archives_raw/b1/python/`)
1. `Fondamentaux_Python.pdf` (224 pages) : Support complet structuré en modules (bases, structures de contrôle, fonctions, structures de données, **fichiers texte, module `csv` et module `json` §5.6–5.7 p. 151–165**, exceptions, bonnes pratiques).
2. `INITIATION-PYTHON.pdf` : Polycopié complémentaire d’initiation (types, variables, contrôle, boucles, fonctions).
3. `DST_2024_2025_CdP_B1A_.pdf`, `EF_2024_2025_CdP_B1A_B_.pdf`, `EF_2024_2025_CdP_B1A_B_C_.pdf` : Devoirs sur table et examens finaux réels B1 2024–2025 (`INF-1001`) contenant notamment `calcul_statistiques` et `est_premier`.
4. `TP-PYTHON-B1 A IT-AGBENOWOSSI Kofi parfait/` (`QUIZ-AGBENOWOSSI parfait.pdf`, `TP 1 partieA-AGBENOWOSSI parfait.pdf`, `TP 1 partie B-AGBENOWOSSI parfait.pdf`, `infossysteme.py`, `tempCodeRunnerFile.python`) : Rendus et TP d’étudiant autour de scripts système / quiz.
5. `EXO PYTHON/EXO.py` : Fichier vide (`0 octet`).
6. `/home/rd/Desktop/proba_archives_raw/b1/python/` : Dossier d’archive antérieur du site statique Python B1.

### Comparaison Sources brutes vs Cours publié
- **Très bonne adéquation aux évaluations réelles `DST` / `EF 2024-2025`** : Les épreuves finales réelles ont directement inspiré `py-c3-e1` (`calcul_statistiques`), `py-c3-e3` (`est_premier`) et l’Examen blanc n° 1 du simulateur, garantissant une excellente préparation aux épreuves sur table.
- **Omission critique de la section JSON/CSV de `Fondamentaux_Python.pdf` (§5.7)** : Alors que `py-c5-e3` a bien été conçu d’après cette section de `Fondamentaux_Python.pdf`, le rédacteur du Ch. 5 HTML (`chapitre5.html`) a tronqué le chapitre à l’exemple CSV `split(",")` sans rédiger la sous-section `import json` (`json.dump` / `json.load`) ni `import csv`.

---
