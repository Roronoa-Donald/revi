# Audit du cours : b1-algo — Algorithmique (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Introduction & Structure d’un algorithme ([chapitre1.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre1.html))
- **A. Intro** : Claire sur le passage problème → algorithme → programme.
- **B. Explication** : Très lisible (tableau 3 colonnes Pseudo-code / Pascal / Python, table de trace pas à pas). *Défaut majeur* (`chapitre1.html:124,169-175`) : affirme que les ateliers ci-dessous exécutent du **Python 3** (`int(input())`, `print()`, `//`, `%`), juste avant `algo-c1-e1..e3` qui attendent `Lire`/`Afficher`/`DIV`/`MOD` en `algo` !
- **C. Exemples** : Aire du rectangle + table de trace `somme`, `doubleSomme`.
- **D. Mémorisation** : Résumé + notions + flashcards cohérentes.
- **E. Vérification / QCM** : 6 QCM pertinents.

### Chapitre 2 — Variables, types & affectation ([chapitre2.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre2.html))
- **A. Intro & B. Explication** : Bonne explication des types, de la trace d’affectation et de la permutation avec `tmp`. *Omission* : `Formater(x, d)` (utilisé dans l’exercice `algo-c2-e2` juste en dessous) n’est **jamais présenté ni dans Ch. 1 ni dans Ch. 2** (seul un commentaire dans le code starter de `algo-c2-e2` le mentionne à la volée !).
- **C. Exemples, D. Mémorisation, E. Vérification / QCM** : 6 QCM solides (permutation, `div`/`mod`, priorités).

### Chapitre 3 — Conditions : Si / Sinon / Selon ([chapitre3.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre3.html))
- **A. Intro & B. Explication** : Distinction claire TAS / TAD / cascades / `Selon` / booléens `ET, OU, NON`. *Lacune critique* : `Selon` (`case ... of`) enseigné à la ligne 114 n’existe **pas** dans `pseudo-code-engine.js`, et la concaténation de chaînes avec `&` (requise par `algo-c3-e2` pour construire `"Max : 9 (position 2)"` ou par `Afficher("Max :", m)`) n’est pas expliquée formellement en pseudo-code.
- **C–E** : Exemples clairs ; 6 QCM pertinents (`(5 > 3) and (2 > 7)`).

### Chapitre 4 — Boucles : Pour (For) ([chapitre4.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre4.html))
- **A–E** : Excellente leçon sur compteur, bornes incluses Pascal vs `range` Python (borne exclue), `downto`, accumulateur initialisé à `0` vs `1`, boucles imbriquées. *Rupture syntaxique* : `chapitre4.html` écrit `Pour i de 1 à n Faire` (correct pour les indices mathématiques) et `downto` en Pascal, sans dire que l’interpréteur `algo` exige `Pas -1` pour décroître (`Pas` n’est mentionné qu’en note de commentaire). 6 QCM bien ciblés.

### Chapitre 5 — Boucles : TantQue et Répéter ([chapitre5.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre5.html))
- **A–E** : Comparaison très réussie `Pour` / `TantQue` / `Répéter...Jusqu'à` (notamment l’inversion de condition `Jusqu'à note >= 0 ET note <= 20` vs `while`). Traitement pertinent des boucles infinies et du cas `n = 0` pour le comptage de chiffres (`algo-c5-e2`). 6 QCM justes.

### Chapitre 6 — Tableaux à une dimension ([chapitre6.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre6.html))
- **A–B** : Bonne mise en garde sur le maximum initialisé à `t[0]` plutôt qu’à `0` (`chapitre6.html:102-105`), recherche séquentielle, tri par sélection.
- *Ruptures internes* : `chapitre6.html:124` utilise **`Échanger t[debut] et t[imin]`** (inexistant en `algo`), `chapitre6.html:109` utilise **`←`** (inexistant en `algo`), et la syntaxe `Tableau t[n] : Entiers` après `Lire n` (nécessaire dans `algo-c6-e1..e3`) n’est pas expliquée dans la section 1. 6 QCM corrects.

### Chapitre 7 — Fonctions et procédures ([chapitre7.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre7.html))
- **A–E** : Bonne distinction fonction vs procédure et portée locale vs globale (`chapitre7.html:105,127` déconseille fortement les globales). **Contradiction directe** avec `algo-c7-e2` qui impose une globale et avec `pseudo-code-engine.js` qui ne connaît pas le mot-clé `Procédure` (`KEYWORDS` ligne 75 ne contient que `FONCTION`/`FINFONCTION`). 7 QCM corrects (dont un QCM à la ligne 350 qui *pénalise* justement le stockage dans une globale comme mauvaise réponse !).

### Chapitre 8 — Tableaux 2D (Matrices) et chaînes ([chapitre8.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre8.html))
- **A–E** : Doubles boucles bien illustrées (`chapitre8.html:66-120`). *Ruptures* : le pseudo-code du cours (`:70`) déclare `Tableau T[1..L, 1..C]` en **1-based**, tandis que l’interpréteur `algo` exige `Tableau T[l][c]` en **0-based** (`algo-c8-e1`, `c8-e2`). Par ailleurs, Ch. 8 présente `len()` en Python mais jamais `Longueur()` ni `&` utilisés en `algo-c8-e3` (inversion de chaîne). 6 QCM solides.

### Chapitre 9 — Algorithmes classiques (Tris, Dichotomie, Récursivité) ([chapitre9.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre9.html))
- **A–E** : Tri à bulles optimisé avec drapeau, dichotomie, récursivité (puissance, PGCD d’Euclide) clairement expliqués avec traces. *Rupture* : le pseudo-code de dichotomie du cours (`chapitre9.html:103`) démarre à `début ← 1 ; fin ← n` avec `←`, alors que l’exercice `algo-c9-e2` demande `gauche = 0, droite = n - 1` et `<-` + `SortirDeBoucle`. 6 QCM solides.

### Chapitre 10 — Du pseudo-code au programme et complexité ([chapitre10.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre10.html))
- **A–E** : Grille de traduction claire (sur le papier) et bonne initiation intuitive aux ordres $O(1)$, $O(\log n)$, $O(n)$, $O(n^2)$. *Défauts* : le chapitre n’aborde ni les files FIFO (évoquées dans le `takeaway` d’`algo-c10-e3`), ni la syntaxe réelle de l’interpréteur `algo`. 6 QCM pertinents.

---
