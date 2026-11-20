# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-algo` (Algorithmique B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT

### Chapitre 1 — *Analyse de Complexité, Notations Asymptotiques & Récursivité* (`server/content/b3-algo/chapitre1.js`)
- **Structure** : 3 sections (`1 649`, `2 087` et `1 212` car.), 6 objectifs, 4 pièges, 6 étapes méthodologiques, 6 items checklist, 14 flashcards, 8 QCM.
- **Qualité pédagogique** : Les définitions de $O(g(n))$, $\Omega(g(n))$ et $\Theta(g(n))$ ainsi que les 3 cas du Théorème Maître ($T(n) = aT(n/b) + \Theta(n^d)$ comparant $d$ et $\log_b a$) sont clairs et illustrés par un tableau comparatif.
- **Anomalie de rendu (`leadParts`)** : Dans `pitfalls[0]` (`server/content/b3-algo/chapitre1.js`), la phrase `"Supposer qu’un algorithme O(n log n) est toujours plus rapide qu’un O(n^2) pour de très petites valeurs de n (ex. : n < 10)."` contient ` : ` dans `(ex. : n < 10)`, ce qui déclenche la regex `leadParts` de `scripts/course-kit.js` et coupe la mise en gras au milieu de la parenthèse.
- **QCM Ch. 1** : 8 questions, distribution `[2,2,2,2]`, biais de longueur `3/8` (37,5 %) strict et ex-aequo.

### Chapitre 2 — *Structures Arborescentes & Arbres Binaires de Recherche (ABR)* (`server/content/b3-algo/chapitre2.js`)
- **Structure** : 3 sections (`1 294`, `1 150` et `945` car.), 6 objectifs, 4 pièges, 5 étapes méthode, 10 flashcards, 8 QCM.
- **Qualité pédagogique** : Bonne distinction entre validation locale erronée (`noeud.gauche.val < noeud.val`) et validation globale par intervalle $]\min, \max[$. En revanche, la section 3 sur la suppression (945 car.) et l'évocation des arbres AVL (mentionnés dans la description globale `server/content/b3-algo.js:32` mais absents des sections détaillées de rotations LL/RR/LR/RL) restent très succinctes.
- **QCM Ch. 2** : 8 questions, distribution `[2,2,2,2]`, biais de longueur `2/8` (25 %) strict, `3/8` (37,5 %) ex-aequo.

### Chapitre 3 — *Files de Priorité, Tas Binaires & Tri par Tas (Heapsort)* (`server/content/b3-algo/chapitre3.js`)
- **Structure** : 3 sections (`1 181`, `1 670` et `836` car.), 6 objectifs, 4 pièges, 5 étapes méthode, 13 flashcards, 8 QCM.
- **Qualité pédagogique** : Les formules d'indiçage à base 0 ($\text{parent} = \lfloor(i-1)/2\rfloor$, $\text{gauche} = 2i+1$, $\text{droite} = 2i+2$) et la différence entre construction naïve en $O(n \log n)$ et `Heapify` de Floyd en $O(n)$ sont bien expliquées. La section 3 (`Tri par Tas in-place`, 836 car.) manque d'une trace pas-à-pas complète sur un tableau concret.
- **QCM Ch. 3** : 8 questions, distribution `[2,2,2,2]`, biais de longueur `1/8` (12,5 %) strict, `2/8` (25 %) ex-aequo.

### Chapitre 4 — *Algorithmes Gloutons & Théorie des Graphes* (`server/content/b3-algo/chapitre4.js`)
- **Structure** : 3 sections (`1 259`, `937` et `1 431` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 13 flashcards, 8 QCM.
- **Qualité pédagogique** : Compare matrice d'adjacence ($\Theta(|V|^2)$) et liste d'adjacence ($\Theta(|V|+|E|)$), puis BFS/DFS et Kruskal avec Union-Find (compression de chemin + union par rang). La section 2 (BFS vs DFS, 937 car.) est très condensée.
- **QCM Ch. 4** : 8 questions, distribution `[2,2,2,2]`, biais de longueur `4/8` (50 %) strict, `5/8` (62,5 %) ex-aequo.

### Chapitre 5 — *Plus Courts Chemins & Algorithme de Dijkstra* (`server/content/b3-algo/chapitre5.js`)
- **Structure** : 3 sections (`1 275`, `1 120` et `1 055` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 12 flashcards, 8 QCM.
- **Qualité pédagogique** : Explique bien l'opération de relâchement (`relax`), l'invariant glouton de Dijkstra (poids $\ge 0$) et la détection de cycles absorbants à la $|V|$-ième passe de Bellman-Ford.
- **Anomalie de rendu (`leadParts`)** : Dans `checklist` (`chapitre5.js`), `"Je comprends pourquoi Bellman-Ford exécute |V| - 1 passes de relaxation."` est tronqué sur le signe moins entouré d'espaces (` - `), affichant en gras `"Je comprends pourquoi Bellman-Ford exécute |V|"` suivi de `: 1 passes de relaxation.`.
- **QCM Ch. 5** : **Biais de longueur de 100 % (`8/8` strict, `8/8` ex-aequo)** ! Dans les 8 questions du chapitre 5, la bonne réponse est systématiquement l'option la plus longue.

### Chapitre 6 — *Programmation Dynamique & Optimisation Sous-Structurelle* (`server/content/b3-algo/chapitre6.js`)
- **Structure** : 3 sections (`913`, `1 141` et `1 573` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 12 flashcards, 8 QCM.
- **Qualité pédagogique** : Expose la sous-structure optimale, le chevauchement des sous-problèmes, Top-Down vs Bottom-Up et l'équation de récurrence du Sac à Dos 0/1. Cependant, **l'exercice `al3-c6-e3` porte sur la Plus Longue Sous-Séquence Commune (LCS)** et sa reconstruction matricielle alors qu'aucune section dédiée du Chapitre 6 ne détaille l'équation de récurrence de LCS ni la règle de bris d'égalité lors de la remontée !
- **QCM Ch. 6** : 8 questions, distribution `[2,2,2,2]`, biais de longueur `5/8` (62,5 %) strict, `7/8` (87,5 %) ex-aequo.

### Pages transversales (`pages/accueil.js`, `cartes-formules.js`, `examens-exercices.js`)
- `formules.html` contient 2 occurrences de double échappement `&amp;amp;` dans les titres injectés.
- `examens.html` propose 4 sujets d'examen pertinents mais alignés sur le programme CLRS et non sur les listes chaînées de M. Ajavon.

---
