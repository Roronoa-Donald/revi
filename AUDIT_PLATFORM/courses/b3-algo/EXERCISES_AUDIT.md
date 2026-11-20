# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-algo` (Algorithmique B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT

- **Grille des 18 exercices (`server/exercises/b3-algo/chapitre1.js` à `chapitre6.js`)** :
  - Ch. 1 : `al3-c1-e1` (Grand O, `n1`), `al3-c1-e2` (Théorème Maître, `n2`), `al3-c1-e3` (Traceur de pile récursive, `n3`).
  - Ch. 2 : `al3-c2-e1` (Validateur ABR, `n1`), `al3-c2-e2` (Insertion/recherche ABR, `n2`), `al3-c2-e3` (Suppression ABR 3 cas, `n3`).
  - Ch. 3 : `al3-c3-e1` (Validateur Tas-Max, `n1`), `al3-c3-e2` (Sift-Up / Sift-Down, `n2`), `al3-c3-e3` (Heapsort in-place, `n3`).
  - Ch. 4 : `al3-c4-e1` (Degrés et liste d'adjacence, `n1`), `al3-c4-e2` (Parcours BFS, `n2`), `al3-c4-e3` (MST Kruskal + Union-Find, `n3`).
  - Ch. 5 : `al3-c5-e1` (Relâchement d'arc, `n1`), `al3-c5-e2` (Dijkstra complet, `n2`), `al3-c5-e3` (Poids négatifs & Bellman-Ford, `n3`).
  - Ch. 6 : `al3-c6-e1` (Escalier DP, `n1`), `al3-c6-e2` (Sac à dos 0/1, `n2`), `al3-c6-e3` (LCS, `n3`).
- **Défaut majeur n°1 — Incompatibilité totale avec l'exécution Python locale navigateur (18/18)** :
  - Tous les starters fournissent `import sys` et `lignes = [l.strip() for l in sys.stdin.read().splitlines() if l.strip()]`.
  - Toutes les solutions utilisent `import re`, `al3-c4-e2` utilise `from collections import deque`, et `al3-c5-e2` utilise `import heapq`.
  - Lorsque l'exécution passe par le moteur Python client (Skulpt) ou lorsque Piston/Oanor n'est pas configuré (503), **18/18 exercices échouent**.
- **Défaut majeur n°2 — Surcharge de parsing textuel et formatage rigide au détriment de l'algorithmique** :
  - Au lieu de fournir une fonction à compléter (`def dijkstra(n, edges, src, dst):`), chaque exercice oblige l'étudiant à parser des chaînes complexes (`DIJKSTRA nom=reseau_optique SOURCE=A SOMMETS=A,B,C,D,E ARCS=A->B:4,A->C:2...`) et à produire un formatage ASCII ultra-rigide (`MASTER: tri_fusion | a=2 b=2 d=1 (c=1.00) -> CAS 2 : COMPLEXITE = Theta(n^1 log n)`). La moindre différence d'espace ou de parenthèse fait échouer le test.
- **Défaut n°3 — Indices génériques automatisés** :
  - Dans les 18 exercices, le 3e indice (`hints[2]`) est une phrase générique préfabriquée identique au mot près dans sa structure : *"Étapes : lire l'entrée au format décrit dans l'énoncé, décomposer le traitement (<copie verbatim du champ goal>), puis formater exactement la sortie attendue."* (ex. `server/exercises/b3-algo/chapitre1.js:76`).

---
