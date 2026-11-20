# Audit du cours : b1-algebre — Algèbre linéaire (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-algebre`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Évaluation transversale des 18 exercices sur les 12 critères
1. **Objectif** : Présent et pertinent dans tous les exercices.
2. **Préparation** : 4 exercices requièrent des notions/termes non préparés : `al-c3-e2` (`adjugate` non enseigné), `al-c3-e3` (Cramer cité sans être enseigné), `al-c2-e1` (indices Python `k=0`), `exercices.html` (produit scalaire, diagonalisation).
3. **Consigne** :
   - Les **7 exercices `[Question N]`** (`c1-e2`, `c1-e3`, `c2-e3`, `c3-e1`, `c4-e2`, `c5-e2`, `c5-e3`) ont d’excellentes consignes en français avec questions numérotées et format attendu précisé.
   - Les **11 exercices `[Cas N]`** (`c1-e1`, `c2-e1`, `c2-e2`, `c3-e2`, `c3-e3`, `c4-e1`, `c4-e3`, `c5-e1`, `c6-e1`, `c6-e2`, `c6-e3`) ont des consignes écrites pour un programme stdin (`« on considère un entier n, puis les n composantes... »`), absurdes pour une rédaction humaine !
4. **Contexte** : Riche dans les 7 `[Question N]` (boulangerie, réseau local, retouche image, chiffre de Hill, drone, flux serveurs, moteur 3D) ; inexistant (exercice scolaire nu) dans les 11 `[Cas N]`.
5. **Entrées (`starter`)** : Dans les 11 `[Cas N]`, les données sont des suites de nombres bruts non étiquetés sous forme `# Données : 3` / `# Données : 2` (`al-c4-e1` enchaîne 8 lignes brutes sans préciser visuellement où finissent $\alpha, \beta$ et où commencent $u$ et $v$).
6. **Sortie attendue & Format** : **Défaillance critique sur les 11 `[Cas N]`**. À cause de `toClient()` (`server/exercises/index.js:117-118`) qui supprime `examples[0].expected`, l’étudiant ne voit QUE `stdin` (des entiers bruts!) sans jamais savoir s’il faut répondre `"1.00\n2.00"` ou `"x = 1.00, y = 2.00"` ou `"(1, 2)"`. Vérifié par test réel :
   - Sur `al-c3-e3`, répondre `"x = 1.00, y = 2.00"` ou `"(1, 2)"` **échoue (`0/3`)** ; il fallait deviner `"1.00\n2.00"` ou `"1 2"`.
   - Sur `al-c6-e2`, répondre les valeurs propres dans l’ordre décroissant (`"3\n1"`) **échoue (`0/3`)** alors que l’énoncé précise la plus petite puis la plus grande mais sans montrer d’exemple attendu visible.
   - À noter que pour les matrices (`al-c2-e1`, `al-c3-e2`), `freeFormAnalyse` tolère les sauts de ligne comme les espaces (`"2 2 2 2"` passe `al-c2-e1`), ce qui évite au moins ce piège-là.
7. **Contraintes** : Cas singulier annoncé dans `al-c3-e2` (*« Si le déterminant est nul, indiquez singuliere »*) mais aucun des 3 cas n’est singulier ; arrondi à 2 décimales demandé dans `al-c3-e3` et `al-c6-e2` sans exemple visible de formatage `.00`.
8. **Exemple (`examples[0]`)** : Utile dans les 7 `[Question N]` (la solution d’exemple est rédigée dans `stdin`), **totalement inutile dans les 11 `[Cas N]`** car `stdin` ne contient que des chiffres nus et `expected` est censuré côté serveur !
9. **Format (`analyse`)** : Mode `analyse` uniquement — cohérent pour les 7 `[Question N]`, incohérent pour les 11 `[Cas N]` qui datent d’une version Python.
10. **Correction (`tests` & `solution`)** : 18/18 solutions passent `runTests`. Mais `al-c3-e3` ne teste jamais `det = 0`, `al-c3-e2` ne teste jamais `singuliere` bien que demandé, `al-c6-e2` exige exactement `"pas de valeur propre reelle"` (toute autre formulation comme `"aucune"` ou `"impossible dans R"` échoue).
11. **Feedback** : Les 7 `[Question N]` ont des `takeaway` détaillés question par question ; les 11 `[Cas N]` n’ont qu’une ligne générique `À retenir : ...` sans explication de calcul.
12. **Difficulté** : Bien répartie sur les 7 `[Question N]` (`n1` à `n3`), erratique sur les `[Cas N]` (ex. `al-c6-e1` classé `n2` demande un déterminant $3\times 3$ complet quand `al-c3-e1` Chiffre de Hill $2\times 2$ est `n1`).

### Tableau exhaustif des 18 exercices ([server/exercises/b1-algebre.js](file:///home/rd/Desktop/proba/server/exercises/b1-algebre.js))

| ID | Ch | Niv | Titre | Format | Évaluation 12 critères & défauts précis |
| :--- | :-: | :-: | :--- | :---: | :--- |
| `al-c1-e1` | 1 | n1 | Somme de deux vecteurs | `[Cas 1..3]` + `# Données` | **Critique** : format stdin nu (`2 / 10 / -5 / 3 / 7`), `examples[0]` muet côté client, `takeaway` squelettique. |
| `al-c1-e2` | 1 | n2 | Les prévisions de la boulangerie | `[Question 1..5]` | **Bon** : contexte concret, exemple complet dans `stdin`, Q1–Q5 graduées. |
| `al-c1-e3` | 1 | n2 | La matrice de supervision du réseau local | `[Question 1..5]` | **Bon** : matrice d’adjacence réseau, indices $m_{32}$, trace, symétrie. |
| `al-c2-e1` | 2 | n2 | Produit de deux matrices $2\times 2$ | `[Cas 1..3]` + `# Données` | **Critique** : 8 lignes de chiffres bruts sans étiquettes ; indice 2 (`:162`) cite la notation Python 0-based `A[i][k] · B[k][j] pour k = 0 et k = 1` contraire au cours. |
| `al-c2-e2` | 2 | n2 | Transposée d’une matrice | `[Cas 1..3]` + `# Données` | **Critique** : format stdin nu (`m n` puis coefficients), exemple caché. |
| `al-c2-e3` | 2 | n3 | Les deux filtres du logiciel de retouche | `[Question 1..5]` | **Bon** : $AB \neq BA$, trace invariante $\operatorname{tr}(AB)=\operatorname{tr}(BA)$. |
| `al-c3-e1` | 3 | n1 | La clé de chiffrement du club de cryptographie | `[Question 1..5]` | **Bon** : application directe du chiffre de Hill (source TP1), très bien guidée. |
| `al-c3-e2` | 3 | n3 | Inverse d’une matrice $2\times 2$ | `[Cas 1..3]` + `# Données` | **Critique** : format stdin nu ; emploie l’anglicisme non défini **`adjugate`** (`:344,356,377`) ; mélange tu/vous (`teste`/`Calculez`) ; faute `"Indiquez singuliere"` ; aucun des 3 cas n’est singulier malgré la consigne ! |
| `al-c3-e3` | 3 | n3 | Résoudre un système $2\times 2$ | `[Cas 1..3]` + `# Données` | **Critique** : format stdin nu ; exemple attendu caché (`"2.00\n1.00"`) si bien que `"x = 1.00, y = 2.00"` et `"(1, 2)"` échouent ; indice 1 (`:390`) renvoie aux **formules de Cramer non enseignées dans le cours** ! |
| `al-c4-e1` | 4 | n2 | Combinaison linéaire | `[Cas 1..3]` + `# Données` | **Critique** : 8 lignes `# Données :` non étiquetées (ex. `2 / 0 0 / 1 / 2 / 3 / 4` difficile à décoder visuellement), exemple caché. |
| `al-c4-e2` | 4 | n3 | Le plan de vol du drone de livraison | `[Question 1..6]` | **Bon** : modélisation 3D réaliste d’appartenance à $\operatorname{Vect}(r_1, r_2)$. |
| `al-c4-e3` | 4 | n4 | Coordonnées dans une famille | `[Cas 1..3]` + `# Données` | **Critique** : mélange tu/vous (`"Choisissez ... puis résous"` `:529`), format stdin nu, exemple caché. |
| `al-c5-e1` | 5 | n3 | Rang d’une matrice | `[Cas 1..3]` + `# Données` | **Critique** : format stdin nu (`m n` puis lignes), exemple caché. |
| `al-c5-e2` | 5 | n3 | Le rang des flux de données du réseau | `[Question 1..6]` | **Bon** : échelonnement pas à pas, pivots, rang, $\det$, dimension de l’image. |
| `al-c5-e3` | 5 | n3 | Le repère du moteur 3D du jeu vidéo | `[Question 1..6]` | **Attention prérequis** : la Q3 demande $\det$ d’une matrice $3\times 3$ (enseigné seulement au Ch. 6) ; cependant l’énoncé fournit une remarque pratique. |
| `al-c6-e1` | 6 | n2 | Déterminant d’une matrice $3\times 3$ | `[Cas 1..3]` + `# Données` | **Critique** : mélange tu/vous (`"Développe"` / `"Alternez"` `:724`), format stdin nu, exemple caché. |
| `al-c6-e2` | 6 | n4 | Valeurs propres d’une matrice $2\times 2$ | `[Cas 1..3]` + `# Données` | **Critique** : typo `"Indiquez"` (`:762`), format stdin nu, exemple caché ; Cas 3 exige littéralement `"pas de valeur propre reelle"` sans synonyme ni rappel dans l’exemple visible ; ordre inverse rejeté. |
| `al-c6-e3` | 6 | n3 | Image d’un vecteur par une application linéaire | `[Cas 1..3]` + `# Données` | **Critique** : format stdin nu (5 lignes non étiquetées), exemple caché. |

### Audit des pages transverses (`atelier.html`, `exercices.html`, `simulateur-examen.html`)
- **[atelier.html](file:///home/rd/Desktop/proba/b1-algebre/atelier.html) ([pages.js:136-215](file:///home/rd/Desktop/proba/server/content/b1-algebre/pages.js#L136-L215))** : **CASSÉE PÉDAGOGIQUEMENT**.
  - Affiche `Cas d'exemple : 1 / 1 / 1` et `Résolution attendue : 3 / 4 / 5` **sans aucune matrice définie**, rendant l’exemple absurde (`atelier.html:92-98`).
  - Contient du texte charabia issu d’un remplacer-tout raté (`pages.js:187`, `atelier.html:112` : *« `7 / 2` vaut 3.5 de manière méthodique, mais écrire `7 // 2` donne 3 »*) et enseigne des indices Python 0-based (`pages.js:186`) contredisant les matrices mathématiques 1-based du cours.
  - Promet dans ses métadonnées (`pages.js:209-210`) l’*« exécution réelle du programme Python, entrée standard, console de sortie »* tout en utilisant `data-language="analyse"`.
- **[exercices/exercices.html](file:///home/rd/Desktop/proba/b1-algebre/exercices/exercices.html) ([pages.js:510-589](file:///home/rd/Desktop/proba/server/content/b1-algebre/pages.js#L510-L589))** :
  - **Hors programme évalué** : Ex. Acquisition demande `u · v` (produit scalaire) et `||u||` (norme euclidienne, `pages.js:529-535`, `exercices.html:66-71`) ; le **Projet intégrateur** (`pages.js:567-574`, `exercices.html:112-121`) demande une étude complète d’endomorphisme, bases de $\ker f / \operatorname{Im} f$, polynôme caractéristique et **diagonalisation** $P^{-1}AP$ — notions non enseignées dans les 6 chapitres !
  - Double échappement `<title>Exercices &amp;amp; dossier intégrateur — Algèbre B1</title>` (`exercices.html:6,9`).
- **[chapitres/simulateur-examen.html](file:///home/rd/Desktop/proba/b1-algebre/chapitres/simulateur-examen.html) ([pages.js:405-506](file:///home/rd/Desktop/proba/server/content/b1-algebre/pages.js#L405-L506))** :
  - Examens blancs bien calibrés (4+5+6+5 = 20 et 5+5+5+5 = 20), conformes au niveau CC1/CC2.
  - **Erreur mathématique dans le QCM n° 8** (`pages.js:462`, `simulateur-examen.html:204`) : *« Combien de valeurs propres possède une matrice 2 × 2 sur ℝ (comptées avec multiplicité) ? »* marque `2` comme bonne réponse, ignorant les matrices de discriminant négatif qui ont **0** valeur propre sur $\mathbb{R}$.

---
