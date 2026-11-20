# Audit du cours : b1-algebre — Algèbre linéaire (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-algebre`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Vecteurs, matrices et premières opérations ([chapitres-1-3.js:19-192](file:///home/rd/Desktop/proba/server/content/b1-algebre/chapitres-1-3.js#L19-L192), [chapitre1.html](file:///home/rd/Desktop/proba/b1-algebre/chapitres/chapitre1.html))
- **A. Intro** : Motivation solide (résultats semestriels d’étudiants et tableaux de données).
- **B. Explication** : Claire sur $m\times n$, notation $a_{ij}$, opérations élémentaires, types particuliers (identite, diagonale, symétrique, trace). *Défauts* : tip prématuré sur le produit matriciel (`chapitres-1-3.js:127`) et piège résiduel `« Indice 1 de manière méthodique : écrire A[1][1] en croyant lire a₁₁ »` (`chapitres-1-3.js:146`, `chapitre1.html:431`) issu d’un remplacer-tout automatique de `"en Python"` vers `"de manière méthodique"`.
- **C. Exemples** : Bon exemple numérique $2\times 3$ et trace.
- **D. Mémorisation** : Mnémotechnique Li-Co (Lignes × Colonnes), résumé, checklist, 4 flashcards.
- **E. Vérification / QCM** : 6 QCM pertinents et fidèles.

### Chapitre 2 — Produit matriciel, transposée et propriétés ([chapitres-1-3.js:195-373](file:///home/rd/Desktop/proba/server/content/b1-algebre/chapitres-1-3.js#L195-L373), [chapitre2.html](file:///home/rd/Desktop/proba/b1-algebre/chapitres/chapitre2.html))
- **A. Intro** : Transformation en deux étapes (chaînes de transformations).
- **B. Explication** : Très claire sur l’alignement $(m\times p)\cdot(p\times n)$, non-commutativité, associativité, distributivité, règle ${}^t(AB)={}^tB\cdot {}^tA$.
- **C. Exemples** : Calcul détaillé terme à terme de $A\cdot B$ ($2\times 3$ par $3\times 2$) et contre-exemple de commutativité.
- **D. Mémorisation** : Mnémotechnique « Domino » $(m\times p)(p\times n)$ efficace.
- **E. Vérification / QCM** : 6 QCM corrects.

### Chapitre 3 — Inverse d’une matrice et méthode de Gauss ([chapitres-1-3.js:375-558](file:///home/rd/Desktop/proba/server/content/b1-algebre/chapitres-1-3.js#L375-L558), [chapitre3.html](file:///home/rd/Desktop/proba/b1-algebre/chapitres/chapitre3.html))
- **A. Intro** : Résolution matricielle $AX=B \implies X=A^{-1}B$.
- **B. Explication** : Formule $2\times 2$ explicite, 3 opérations élémentaires, pivot de Gauss et Gauss-Jordan $[A\mid I] \to [I\mid A^{-1}]$. *Omission majeure* : la **règle de Cramer** (pourtant promise sur `index.html:77` et évoquée dans `al-c3-e3:390`) et le vocabulaire **`adjugate`** (utilisé dans `al-c3-e2:344` sans explication) sont absents.
- **C. Exemples** : Résolution détaillée d’un système $3\times 3$ et inversion par Gauss-Jordan bien posées.
- **D. Mémorisation** : Mnémotechnique $[A\mid I] \to [I\mid A^{-1}]$ claire.
- **E. Vérification / QCM** : 6 QCM bien ciblés.

### Chapitre 4 — Espaces vectoriels et sous-espaces ([chapitres-4-6.js:18-193](file:///home/rd/Desktop/proba/server/content/b1-algebre/chapitres-4-6.js#L18-L193), [chapitre4.html](file:///home/rd/Desktop/proba/b1-algebre/chapitres/chapitre4.html))
- **A. Intro** : Passage de l’outil de calcul aux structures vectorielles.
- **B. Explication** : $\mathbb{R}^n$, combinaison linéaire, $\operatorname{Vect}$, les 3 axiomes d’un SEV (non vide via $0 \in F$, stabilité par $+$ et $\cdot$). *Défaut de progression* : la section Python (`chapitres-4-6.js:138`, `chapitre4.html:173-181`) introduit **`det3`** (déterminant $3\times 3$) sans avoir défini les déterminants avant le Ch. 6.
- **C. Exemples** : Tests explicites de SEV (droite passant par l’origine vs affine) avec contre-exemples limpides.
- **D. Mémorisation** : Critère rapide en 3 vérifications bien résumé.
- **E. Vérification / QCM** : 6 QCM pertinents.

### Chapitre 5 — Familles libres, bases, rang et applications linéaires ([chapitres-4-6.js:196-391](file:///home/rd/Desktop/proba/server/content/b1-algebre/chapitres-4-6.js#L196-L391), [chapitre5.html](file:///home/rd/Desktop/proba/b1-algebre/chapitres/chapitre5.html))
- **A. Intro** : Éliminer les redondances dans une famille de vecteurs/capteurs.
- **B. Explication** : Liberté, famille génératrice, base/dimension, rang par échelonnement, applications linéaires $f(u+v)=f(u)+f(v)$, matrice dans la base canonique, $\ker f$, $\operatorname{Im} f$, théorème du rang. *Défaut KaTeX* : `chapitres-4-6.js:249` → `chapitre5.html:100` place des `$` simples dans `<div class="math-block">$\sum_{k=1}^p ...$</div>` (rendu inline centré au lieu de display `$$`).
- **C. Exemples** : Exemple complet d’application linéaire $\mathbb{R}^3 \to \mathbb{R}^2$, noyau, image et rang.
- **D. Mémorisation** : Équivalence fondamentale $A \text{ inversible} \iff \operatorname{rang}(A)=n \iff \det(A)\neq 0$ claire.
- **E. Vérification / QCM** : 6 QCM exacts.

### Chapitre 6 — Déterminant, valeurs propres et réduction ([chapitres-4-6.js:394-575](file:///home/rd/Desktop/proba/server/content/b1-algebre/chapitres-4-6.js#L394-L575), [chapitre6.html](file:///home/rd/Desktop/proba/b1-algebre/chapitres/chapitre6.html))
- **A. Intro** : Détecter la singularité en un seul scalaire et trouver les directions invariantes.
- **B. Explication** :
  - Déterminants $2\times 2$ et $3\times 3$, propriétés multiplicatives, $\det(kA)=k^n\det(A)$, lien avec le pivot de Gauss.
  - Valeurs propres $AX = \lambda X$ et polynôme caractéristique $\det(A-\lambda I)=0$. *Limitation critique* : contrairement au titre (*« et réduction »*) et au projet intégrateur (`exercices.html:112-121`), la **recherche des vecteurs propres** (résolution de $(A-\lambda I)X=0$) et la **diagonalisation** $A = P D P^{-1}$ ne sont **jamais expliquées** (un seul exemple en donne les valeurs propres $\lambda_1=5,\lambda_2=2$ sans calculer les vecteurs propres !).
  - *Bugs KaTeX graves* : `chapitres-4-6.js:480` → `chapitre6.html:140` (`<div class="math-block">$A X = λ X (X ≠ 0)$</div>` avec Unicode dans du LaTeX) et `chapitres-4-6.js:487` → `chapitre6.html:143` (`<div class="math-block">$det(A - \lambda I) = 0 ...$</div>` où `\det` non échappé en JS est devenu `det` en italique mathématique !).
- **C. Exemples** : Exemples concrets de calcul $3\times 3$ et $2\times 2$ ($\lambda^2 - 7\lambda + 10 = 0$) + script Python `det(matrice)` et `valeurs_propres_2x2`.
- **D. Mémorisation** : Mnémotechnique sur $\det(kA)=k^n\det(A)$, 4 flashcards.
- **E. Vérification / QCM** : 6 QCM de chapitre corrects, **mais QCM n° 8 du simulateur d’examen** ([pages.js:462](file:///home/rd/Desktop/proba/server/content/b1-algebre/pages.js#L462), `simulateur-examen.html:204`) contient une **fausse affirmation mathématique** (*« Combien de valeurs propres possède une matrice 2 × 2 sur ℝ ? » → « 2 »*, oubliant le cas $\Delta < 0$ à **0** valeur propre réelle).

---
