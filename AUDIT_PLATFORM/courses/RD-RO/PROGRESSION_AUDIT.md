# Audit du cours : RD-RO — Recherche Opérationnelle B2 (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `RD-RO`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT
- **Ordre des chapitres** :
  1. Ch.1 : Fondements, Variables & Modélisation Linéaire (`free: true`)
  2. Ch.2 : Formes Mathématiques & Résolution Graphique
  3. Ch.3 : Algorithme du Simplexe & Tableaux
  4. Ch.4 : Méthode des Deux Phases & Dualité Linéaire
  5. Ch.5 : Problèmes de Transport & Affectation
  6. Ch.6 : Ordonnancement PERT / CPM & Flots de Réseaux
- **Cohérence globale** : La progression macroscopique est logique (modélisation → géométrie 2D & forme standard → simplexe général → cas d'initialisation $\ge / =$ & dualité → réseaux spécialisés transport/affectation → graphes temporels & flots).
- **Ruptures de progression constatées** :
  - **Rupture Ch.1 → exercices `ro2-c1-e3` et `ro2-c1-e4`** : Ch.1 présente brièvement les 3 familles (Mix, Blending, Équilibre) sous forme de formules symboliques sans exemple numérique de problème de mélange (`MIN`) ni d'exemple chiffré de contrainte d'égalité (`=`), mais les exercices 3 et 4 évaluent immédiatement ces compétences.
  - **Rupture Ch.2..6 → exercices** : Dans les chapitres 2, 3, 4, 5 et 6, aucune démonstration numérique complète (tableau du simplexe itéré jusqu'à l'optimum, tableau de Phase 1/2, matrice MODI avec calcul de $u_i, v_j$ et $\Delta_{ij}$, réduction de matrice Hongroise, calcul complet ES/EF/LS/LF/MT sur un DAG, graphe résiduel de Ford-Fulkerson) n'est illustrée dans les chapitres eux-mêmes (seuls des bribes apparaissent sur la page séparée `examens.html`). L'étudiant passe directement d'énoncés de formules abstraites à des exercices calculatoires chiffrés.
  - **Rupture Cours → Projet intégrateur (`chapitres/exercices.html`)** : Le « Projet MODI » (`server/content/RD-RO/pages/examens-exercices.js:248,253`) exige : « Détermination des intervalles de stabilité des coefficients économiques $c_j$ et des disponibilités $b_i$ » et « Initialisation par la méthode de Vogel (VAM) ». Ces deux notions (analyse de sensibilité / intervalles de stabilité et approximation de Vogel) ne sont **enseignées dans aucun des 6 chapitres**.
  - **Rupture Ch.6 Q8 (`chapitre6.js:215-223`)** : Le QCM interroge sur l'algorithme d’**Edmonds-Karp** (parcours BFS et complexité $O(V \cdot E^2)$), alors que la section 4 de `chapitre6.js` n'enseigne que Ford-Fulkerson générique sans jamais mentionner Edmonds-Karp ni BFS !
