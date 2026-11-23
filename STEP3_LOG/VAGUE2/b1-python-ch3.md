# Compte rendu — `b1-python` Ch.3 (Fonctions : modularité, portée et modules standard)
- **Auteur** : session principale | **Relecteur indépendant** : `code-reviewer` (`6ec62452`)
- **Livré** : `chapitre3.js` (V2, 4 blocs dont `UnboundLocalError` et F90 « Valeur par défaut mutable » avec `is None`, 10 QCM réfutés, mémo, flashcards), `chapitre3-exercices.js` (8 exercices : `py-c3-e2..e3` conservés sans `try`/ternaire + `py-c3-e4..e9` ; `py-c3-e1` déplacé au Ch.4 avec `idChapter: 3`).
- **Checklist A.6** : 1..10 vérifiés ; 2 P1 (doublon cours→`e5` corrigé, fuites `e8.expected`/`e2.hints` supprimées) + 5 P2 (rattachement `e9` au Bloc 1, retrait `global`, variation `e7.tests[0]`, autonomie `q3`, prérequis `py.for` séparé) corrigés en **1 cycle**.
- **Contrôles mécaniques** :
  - `check-python-chapter.js 3` : OK (4 blocs, 10 QCM G8, 8 exercices CPython + Skulpt, starters rejetés, 0 émoji).
  - `check-test-leaks.js --course b1-python` : 0 HIGH.
  - `lint-course-dictates-exercise.js --course b1-python` : 0 bloquant, 0 erreur.
- **Non vérifié** : captures visuelles humaines.
- **Coût** : 1 relecteur indépendant (`6ec62452`), 1 cycle ; jetons détaillés dans `RAPPORT_b1-python.md`.
