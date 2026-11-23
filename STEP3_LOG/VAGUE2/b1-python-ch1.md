# Compte rendu — `b1-python` Ch.1 (Environnement, variables, types et opérateurs)
- **Auteur** : session principale | **Relecteur indépendant** : `code-reviewer` (`10983023`)
- **Livré** : `chapitre1.js` (V2, 4 blocs, 10 QCM réfutés compatibles `python-qcm-chapitre1-lot3`, F88/F89, mémo, flashcards), `chapitre1-exercices.js` (8 exercices : `py-c1-e1..e3` conservés — `e1` sans `def` — + `py-c1-e4..e8`).
- **Checklist A.6** : 1..10 vérifiés ; 4 P1 (fuite `32.0` dans `e1.success`, alignement `blocks[].practice` sans f-string avant Bloc 4, apostrophe ASCII dans `e6`, exemple Bloc 4 distinct de `e2.tests[2]`) + 4 P2 (glose `tuple`, opérandes `e5`, `#` et retrait `;`, nuances Q7/analogie) corrigés en **1 cycle**.
- **Contrôles mécaniques** :
  - `check-python-chapter.js 1` : OK (4 blocs, 10 QCM G8, 8 exercices CPython + Skulpt, starters rejetés, 0 émoji).
  - `check-test-leaks.js --course b1-python` : 0 HIGH.
  - `lint-course-dictates-exercise.js --course b1-python` : 0 bloquant, 0 erreur.
- **Non vérifié** : captures visuelles humaines.
- **Coût** : 1 relecteur indépendant (`10983023`), 1 cycle ; jetons détaillés dans `RAPPORT_b1-python.md`.
