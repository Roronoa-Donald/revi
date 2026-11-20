# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `infographie` (Infographie B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `infographie`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT
- **Exécution technique des 18 solutions** :
  - Les 18 exercices (`ig2-c1-e1` à `ig2-c6-e3`) sont en mode `analyse`. **18/18 solutions officielles passent** tous les tests (94 assertions au total), et **0/18 starter vide ne passe**.
- **Qualité des 17 exercices refondus au format `[Question N]`** :
  - Les exercices `ig2-c1-e1` à `ig2-c3-e3`, `ig2-c4-e2`, `ig2-c4-e3`, et `ig2-c5-e1` à `ig2-c6-e3` (17 exercices sur 18) sont d'excellente facture pédagogique : énoncé contextualisé en français (*La charte graphique de la Brasserie du Vieux Port*, *L'affiche A4 du Festival des Lumières*, *L'arche du logo de La Rotonde*, *L'atlas de sprites du jeu Escalade*, *Le budget VRAM du jeu Ruines*), 5 à 6 questions graduées, tolérance d'unités et de séparateurs décimaux (virgule française `24,89` et point `24.89` acceptés via `||`), indices progressifs et corrigé détaillé dans `takeaway`.
- **Anomalie majeure sur l'exercice `ig2-c4-e1` (`server/exercises/infographie/chapitre4.js:5-44`) — Vestige brut `[Cas N]` et syntaxe f-string Python** :
  - Contrairement aux 17 autres exercices du cours, `ig2-c4-e1` (*« Calculateur de normale d’un triangle 3D (Produit vectoriel) »*) n'a pas été refondu au format `[Question N]` et conserve le gabarit mécanique `[Cas N]` issu de la conversion automatique Python $\to$ Analyse :
    1. **Syntaxe de formatage Python dans l'énoncé** (`server/exercises/infographie/chapitre4.js:23`) : l'énoncé demande textuellement à l'étudiant :
       `Afficher : TRIANGLE: -> NORMALE: (<Nx:.3f>, <Ny:.3f>, <Nz:.3f>)` (vestige direct d'une f-string Python `f"({Nx:.3f}, {Ny:.3f}, {Nz:.3f})"` !).
    2. **Libellé tronqué `TRIANGLE: ->`** : lors de la suppression du nom du triangle de l'ancien script Python, un espace et deux-points orphelins sont restés dans le format exigé : `TRIANGLE: -> NORMALE: (0.000, -0.707, 0.707)`. Si l'étudiant écrit simplement `(0, -0.707, 0.707)` ou utilise une virgule française `-0,707` (comme dans les 17 autres exercices du cours !), sa réponse est rejetée !
    3. **Calcul de racine carrée $\sqrt{19} \approx 4{,}3589$ exigé à 3 décimales au Cas 3** (`L26,38`) : le Cas 3 (`A=(0,0,0) B=(2,0,1) C=(1,2,0)`) donne $\vec{u}\times\vec{v} = (-2, 1, 4)$ de norme $\sqrt{21} \approx 4{,}582575$, exigeant la chaîne exacte `TRIANGLE: -> NORMALE: (-0.436, 0.218, 0.873)` sans aucune tolérance de format.
    4. **Takeaway robotique** (`L43`) : `"À retenir : Calculer le vecteur normal unitaire perpendiculaire à une face polygonale 3D pour le calcul d’ombrage. Repère : Le triangle dans le plan XY pointe selon l’axe Z positif."` (simple concaténation automatique de `goal` + `examples[0].note`).

---
