# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-algo` (Algorithmique B3) — Audit de la Progression Pédagogique
> **Navigation Cours `b3-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 2. PROGRESSION_AUDIT

- **Architecture des 6 chapitres** :
  - **Ch. 1** (`free: true`) : *Analyse de Complexité, Notations Asymptotiques & Récursivité* ($O, \Omega, \Theta$, Théorème Maître, pile d'appels et Stack Overflow).
  - **Ch. 2** (`free: false`, `lockLabel: "Réservé B3 et plus"`) : *Structures Arborescentes & Arbres Binaires de Recherche (ABR)* (parcours préfixe/infixe/postfixe, recherche, insertion, suppression 3 cas).
  - **Ch. 3** (`free: false`, `lockLabel: "Réservé B3 et plus"`) : *Files de Priorité, Tas Binaires & Tri par Tas (Heapsort)* (indiçage 1D, `sift-up`/`sift-down`, `heapify` en $O(n)$, `heapsort`).
  - **Ch. 4** (`free: false`, `lockLabel: "Réservé B3 et plus"`) : *Algorithmes Gloutons & Théorie des Graphes* (matrices vs listes d'adjacence, BFS/DFS, MST de Kruskal et Union-Find).
  - **Ch. 5** (`free: false`, `lockLabel: "Réservé B3 et plus"`) : *Plus Courts Chemins & Algorithme de Dijkstra* (relâchement d'arc, Dijkstra avec tas min, Bellman-Ford et cycles absorbants).
  - **Ch. 6** (`free: false`, `lockLabel: "Réservé B3 et plus"`) : *Programmation Dynamique & Optimisation Sous-Structurelle* (sous-structure optimale de Bellman, mémoïsation vs tabulation, Sac à dos 0/1, LCS).
- **Cohérence de la progression interne** :
  - La progression interne entre les 6 chapitres choisis est logiquement articulée (la complexité et la récursivité du Ch. 1 servent aux arbres du Ch. 2 ; le tas binaire du Ch. 3 prépare la file de priorité de Dijkstra au Ch. 5 ; les graphes du Ch. 4 préparent les plus courts chemins du Ch. 5).
  - **Rupture pédagogique avec le cursus B1/B3 local** : le cours saute directement aux ABR, aux tas binaires et à Kruskal sans jamais traiter les **listes chaînées** (pourtant au cœur du Chapitre 06 de `ALGO_B3.pdf`) ni les tris fondamentaux ($O(n^2)$ vs Tri Fusion / Quicksort du Chapitre 04 de `ALGO_B3.pdf`). Un étudiant B3 à qui l'on applique le Théorème Maître sur le Tri Fusion au Ch. 1 (`RECURRENCE nom=tri_fusion a=2 b=2 d=1`) n'a jamais vu l'algorithme du Tri Fusion dans le cours !

---
