# Audit du cours : b1-algo — Algorithmique (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

### Chaîne pédagogique chapitre par chapitre (10 chapitres)
1. **Ch. 1 — Introduction & Structure d’un algorithme** *(Accès libre)* : Notion d’algorithme, structure Entête / Déclarations / Corps (`Début..Fin`), entrées/traitements/sorties, traduction Pascal + Python, table de trace, `//` et `%`.
2. **Ch. 2 — Variables, types & affectation** : 5 types primitifs (`Entier`, `Réel`, `Chaîne`, `Caractère`, `Booléen`), affectation `←` vs `:=` vs `=`, permutation avec `tmp`, priorité des opérateurs, `DIV`/`MOD` vs `//`/`%`.
3. **Ch. 3 — Conditions : Si / Sinon / Selon** : Test simple, alternatif double, cascades `Sinon Si`, `Selon ... Faire` (absente de `pseudo-code-engine.js`!), opérateurs logiques `ET`/`OU`/`NON`.
4. **Ch. 4 — Boucles : Pour (For)** : Boucle bornée `Pour i de 1 à n Faire`, `downto`, accumulateurs additifs (`0`) et multiplicatifs (`1`), boucles imbriquées.
5. **Ch. 5 — Boucles : TantQue et Répéter** : Boucle pré-testée `TantQue` vs post-testée `Répéter ... Jusqu'à` (inversion logique de la condition !), validation de saisie, boucle infinie, algorithme d’Euclide / Syracuse.
6. **Ch. 6 — Tableaux à une dimension (1D)** *(au-delà des supports PDF bruts)* : Déclaration taille fixe, convention 1-based Pascal vs 0-based Python, somme/max initialisé à `t[0]`, recherche séquentielle, tri par sélection.
7. **Ch. 7 — Fonctions et procédures** *(au-delà des supports PDF bruts)* : Procédure vs fonction, paramètres formels/effectifs, `Retourner`, portée locale vs **variable globale (explicitement déconseillée §2 !)**.
8. **Ch. 8 — Tableaux 2D (Matrices) et chaînes de caractères** *(au-delà des supports PDF bruts)* : Matrices, doubles boucles, diagonale/antidiagonale, manipulation des chaînes caractère par caractère (`len()`, `ord()`/`chr()`, concaténation).
9. **Ch. 9 — Algorithmes classiques (Tris, Dichotomie, Récursivité)** *(au-delà des supports PDF bruts)* : Tri par insertion, tri à bulles optimisé, recherche dichotomique sur tableau trié, récursivité (cas de base + appel récursif : factorielle, puissance, PGCD, Fibonacci).
10. **Ch. 10 — Du pseudo-code au programme et complexité** *(au-delà des supports PDF bruts)* : Grille de traduction Pseudo-code ↔ Pascal ↔ Python, trace sur papier, ordre de grandeur de complexité ($O(1)$, $O(\log n)$, $O(n)$, $O(n^2)$).

### Ruptures de progression relevées
- **Rupture Ch. 1 → Labs Ch. 1–10** : La progression promet d’exécuter du Python dès Ch. 1 §3 (`chapitre1.html:124`) puis bascule silencieusement vers le pseudo-code `algo` avec une syntaxe ASCII non expliquée (`<-`, `Afficher(...)`, `Longueur`, `Formater`, `&`).
- **Rupture Ch. 7 leçon vs `algo-c7-e2`** : Le Ch. 7 §2 (`chapitre7.html:105,127`) et même un QCM (`chapitre7.html:350-366`) enseignent qu’il **faut éviter les variables globales** et renvoyer des résultats via `return` (couple de valeurs). Pourtant l’exercice `algo-c7-e2` **oblige explicitement l’apprenant à utiliser une variable globale** `maximum` parce que `pseudo-code-engine.js` ne supporte pas le retour de couple/tableau (`server/exercises/b1-algo.js:918-942`), tandis que son `takeaway` (`:978`) vante le retour en « structure de retour » !
- **Rupture Ch. 6/8/9 leçon vs moteur** : Ch. 8 enseigne le pseudo-code avec `Tableau T[1..L, 1..C]` et `Pour i de 1 à L` (`chapitre8.html:70`), et Ch. 9 enseigne la dichotomie avec `début ← 1 ; fin ← n` (`chapitre9.html:103`), alors que dans `algo-c8-e1`, `c8-e2` et `c9-e2`, l’interpréteur impose des indices à partir de `0` (`0` à `l-1`, `0` à `c-1`, `gauche = 0`, `droite = n - 1`).
- **Rupture Ch. 10 `algo-c10-e3` (« file FIFO » non enseignée)** : Ni le Ch. 10 ni aucun chapitre ne définit les files FIFO (`queue`), alors que l’exercice `algo-c10-e3` est intitulé « gestion d’une file d’attente » et son `takeaway` (`:1592`) parle d’une file FIFO qui défile l’élément de tête et gère taille courante/capacité — notions inexistantes dans le cours et dans l’exercice lui-même (qui ne calcule qu’une attente cumulée de durées dans un tableau).

---
