# Compte rendu — `b1-python` Ch.6 (Erreurs, exceptions et débogage)
- **Auteur** : session principale | **Relecteur indépendant** : `code-reviewer` (`39dca329`)
- **Livré** : `chapitre6.js` (V2, 4 blocs, 10 QCM réfutés, mémo, flashcards), `chapitre6-exercices.js` (8 exercices : `py-c6-e1..e3` conservés + `py-c6-e4..e8`, dont `e6` `FileNotFoundError` exécutable dans Skulpt VFS + CPython).
- **Checklist A.6** : 1..10 vérifiés ; 3 P1 (fuites `e4`/`e5`/`e6`/`e2`/`e3`, `e3` starter `pass`, différenciation des 4 exemples du cours vs `e1`/`e7`/`e3`/`e8`) + 3 P2 (matrice `e5`/`e1`/`e2` + `"finally"` dans `notions.json`, retrait `pass` + exemple docstring, `e8` `total = 0` avant boucle + `n >= 2`) corrigés en **1 cycle**.
- **Contrôles mécaniques** :
  - `check-python-chapter.js 6` : OK (4 blocs, 10 QCM G8, 8 exercices CPython + Skulpt, starters rejetés, 0 émoji).
  - `check-test-leaks.js --course b1-python` : 0 HIGH.
  - `lint-course-dictates-exercise.js --course b1-python` : 0 bloquant, 0 erreur.
- **Non vérifié** : captures visuelles humaines.
- **Coût** : 1 relecteur indépendant (`39dca329`), 1 cycle ; jetons détaillés dans `RAPPORT_b1-python.md`.
