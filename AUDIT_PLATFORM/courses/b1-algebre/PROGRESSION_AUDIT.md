# Audit du cours : b1-algebre — Algèbre linéaire (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-algebre`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

### Chaîne pédagogique chapitre par chapitre
1. **Ch. 1 — Vecteurs, matrices et premières opérations** *(Accès libre)* : Vecteurs dans $\mathbb{R}^n$, somme, produit par un scalaire, matrice $m\times n$, coefficients $a_{ij}$, matrices particulières (carrée, diagonale, identité, triangulaire, nulle), trace.
2. **Ch. 2 — Produit matriciel, transposée et propriétés** : Compatibilité $(m\times p)\cdot(p\times n)$, règle ligne × colonne, non-commutativité ($AB \neq BA$), associativité, distributivité, transposée ${}^t(AB) = {}^tB \cdot {}^tA$, symétrie.
3. **Ch. 3 — Inverse d’une matrice et méthode de Gauss** : Définition $A A^{-1} = I$, formule $2\times 2$ via $ad-bc$, opérations élémentaires sur les lignes, pivot de Gauss sur systèmes, Gauss-Jordan $[A\mid I] \to [I\mid A^{-1}]$.
4. **Ch. 4 — Espaces vectoriels et sous-espaces** : Axiomes de $(\mathbb{R}^n, +, \cdot)$, combinaison linéaire, $\operatorname{Vect}(v_1,\dots,v_p)$, sous-espace vectoriel (3 critères), code Python `det3` pour tester l’appartenance à un plan de $\mathbb{R}^3$.
5. **Ch. 5 — Familles libres, bases, rang et applications linéaires** : Liberté / dépendance, famille génératrice, base et dimension, base canonique, rang d’une matrice par échelonnement, noyau $\ker f$ et image $\operatorname{Im} f$, théorème du rang.
6. **Ch. 6 — Déterminant, valeurs propres et réduction** : Déterminant $2\times 2$ et $3\times 3$ (développement 1re ligne), propriétés ($\det(AB)$, $\det(kA)=k^n\det(A)$), matrices singulières, $AX = \lambda X$, polynôme caractéristique $\det(A-\lambda I)=0$, cas $2\times 2$ via trace/déterminant, pivot de Gauss pour $\det$.

### Ruptures de progression interne
- **Ordre inversé et sauts prérequis** :
  - **Ch. 1 §4** (`chapitres-1-3.js:127`) introduit un conseil de compatibilité de **multiplication matricielle** (*« le nombre de colonnes de A doit égaler le nombre de lignes de B »*) avant même d’avoir défini la multiplication (qui est l’objet du Ch. 2).
  - **Ch. 3** manipule `det = ad - bc` et `det ≠ 0` pour l’inversibilité **trois chapitres avant** le chapitre 6 qui définit le déterminant !
  - **Ch. 4 §5** (`chapitres-4-6.js:138-142` → `chapitre4.html:173-181`) utilise une fonction Python **`det3`** (déterminant $3\times 3$!) pour tester la colinéarité/coplanarité **deux chapitres avant** que le déterminant $3\times 3$ ne soit introduit au Ch. 6 !
  - **Labos Python absents en Ch. 1–3, présents en Ch. 4–6** : Les chapitres 4, 5 et 6 intègrent des sections d’implémentation Python alors que les chapitres 1, 2 et 3 n’en comportent aucun (pourtant des résidus Python traînent dans Ch. 1 `A[1][1]` et `atelier.html`).
  - **Trous vs objectifs & pages transverses** : Règle de Cramer (Ch. 3/Ch. 6), comatrice (absente), changement de base (absent), produit scalaire / norme (évalués dans `exercices/exercices.html` mais absents des 6 chapitres), vecteurs propres effectifs & diagonalisation (Ch. 6 s’arrête à la recherche des valeurs propres $\lambda$ et ne calcule ni les sous-espaces propres $E_\lambda$ ni $P^{-1}AP$, pourtant exigés dans le projet intégrateur de `exercices.html:112-121` !).

---
