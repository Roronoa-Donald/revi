# Audit du cours : b1-stats — Statistique descriptive — décrire une population (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-stats`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

| ID | Ch. | Niveau | Langage | Tests | Résumé du brief | Verdict | Problèmes identifiés |
|---|---|---|---|---|---|---|---|
| `st-c1-e1` | 1 | `n1` | `analyse` | 5 | Enquête magasin de sport (25 clients, tableau de 5 sports) : N, caractère, type, modalités, effectif football | **Bon** | Format `[Question N]` clair, exemple résolu, variantes acceptées (`5/5` avec `4 modalités`). |
| `st-c1-e2` | 1 | `n1` | `analyse` | 5 | Temps de trajet sur 8 jours : effectif, série ordonnée, minimum, valeurs distinctes, effectif de 42 | **Bon** | Format `[Question N]` clair, bonne vérification du tri. |
| `st-c1-e3` | 1 | `n2` | `analyse` | 5 | Tailles de 20 candidats en 5 classes `[165 ; 170[` à `[185 ; 190]` : amplitude, bornes, appartenance | **Bon** | Format `[Question N]` clair, travaille bien l'appartenance aux bornes `[a ; b[`. |
| `st-c2-e1` | 2 | `n1` | `analyse` | 5 | Location de vélos sur 10 jours : `N`, effectif de 12, fréquences en `%`, nombre de modalités | **Bon** | Format `[Question N]` clair, exemple complet. |
| `st-c2-e2` | 2 | `n2` | `analyse` | 3 | Lire un entier `n` puis `n` valeurs et afficher `valeur pourcentage` à 2 décimales par modalité croissante | **Critique** | Ancien exercice Python STDIN/STDOUT en `analyse` ; `example.expected` masqué par l'UI ; `# Données : 5 / 1 / ...` sans explication ; indice Python `f"{valeur:.2f}"` ; `1 20,00%` échoue (`0/3`) ; brief ambigu sur l'absence du signe `%`. |
| `st-c2-e3` | 2 | `n2` | `analyse` | 5 | Standard téléphonique sur 10 jours : `N`, ECC(25), ECD(30), fréquence, pourcentage de jours saturés | **Bon** | Format `[Question N]` bien contextualisé et fidèle à Ch.2. |
| `st-c3-e1` | 3 | `n1` | `analyse` | 3 | Lire `n` puis `n` valeurs, afficher la moyenne arrondie à 2 décimales | **Critique** | Ancien Python STDIN ; `example.expected` masqué ; `11.5` au lieu de `11.50` échoue (`2/3` : `wrong_output` sur `cas:3` alors que `3` passe `cas:1` via regex `.0+`) ; aucune explication de `# Données : n`. |
| `st-c3-e2` | 3 | `n2` | `analyse` | 3 | Lire `k` puis `k` paires `valeur effectif`, afficher la moyenne pondérée à 2 décimales | **Critique** | Ancien Python STDIN ; `example.expected` masqué ; indice Python (`int()`, `float()`) ; `17.5` échoue contre `17.50` (`0/3`) ; couples `valeur effectif` opaques pour un apprenant sans notice. |
| `st-c3-e3` | 3 | `n3` | `analyse` | 3 | Lire `n` puis `n` valeurs, afficher la médiane à 2 décimales (convention `(n+1)/2`) | **Critique** | Ancien Python STDIN ; `example.expected` masqué ; sens d'arrêt/zéro final strict (`6` passe mais `3.5` échoue contre `3.50`) ; aucune tolérance numérique. |
| `st-c4-e1` | 4 | `n2` | `analyse` | 3 | Lire `n` puis `n` valeurs, afficher la variance de population (`/ N`) à 2 décimales | **Critique** | Ancien Python STDIN ; `example.expected` masqué ; `# Données : n` non expliqué ; zéro final exigé sur les décimaux non entiers. |
| `st-c4-e2` | 4 | `n3` | `analyse` | 3 | Lire `n` puis `n` valeurs, afficher écart-type puis `CV` (%) sur deux lignes à 2 décimales | **Critique** | Ancien Python STDIN ; `example.expected` masqué ; indice absurde en mode analyse (*« pense à importer math »*) ; 2 nombres sans unité sur 2 lignes non illustrés côté étudiant. |
| `st-c4-e3` | 4 | `n3` | `analyse` | 3 | Lire `k` puis `k` paires `valeur effectif`, variance pondérée par König à 2 décimales | **Critique** | Ancien Python STDIN ; `example.expected` masqué ; format `valeur effectif` sans libellé ; impossible pour l'élève de vérifier qu'il doit bien calculer $E[X^2]-\bar{x}^2$ sur ce format exact. |
| `st-c5-e1` | 5 | `n2` | `analyse` | 3 | Lire `min max k` puis afficher `k` classes au format `borne_inf borne_sup` (2 décimales) | **Critique** | Ancien Python STDIN ; `example.expected` masqué ; écrire `[0 ; 2[` (la notation du cours Ch.1 !) échoue à `0/3` ; le cours Ch.5 ne porte même pas là-dessus. |
| `st-c5-e2` | 5 | `n3` | `analyse` | 3 | Lire `min max k`, `n`, puis `n` valeurs et afficher les effectifs sur une ligne | **Critique** | Ancien Python STDIN ; `example.expected` masqué ; `# Données : 0\n10\n4\n4\n1\n4\n6\n9` mélange bornes, `k`, `n` et série brute sur 8 lignes sans aucun libellé ; hors thème principal du Ch.5 (graphiques). |
| `st-c5-e3` | 5 | `n4` | `analyse` | 3 | Lire `n` puis `n` valeurs, afficher `min Q1 médiane Q3 max` sur une ligne à 2 décimales | **Critique** | **Triple défaut** : (1) ancien Python STDIN (`example.expected` masqué) ; (2) indice `hints[0]` en Python (`quantile(valeurs, p)`) ; (3) **`hints[2]` donne la mauvaise formule `(n-1)*0.25`** alors que le cours et les tests utilisent `(n+1)*p` ; `1 1.5 3 4.5 5` échoue à `0/3` contre `1.00 1.50 3.00 4.50 5.00`. |
| `st-c6-e1` | 6 | `n3` | `analyse` | 3 | Lire `n`, `n` valeurs de `x`, `n` valeurs de `y` et afficher `cov(X,Y)` à 4 décimales | **Critique** | Ancien Python STDIN ; `example.expected` masqué ; `2n+1` nombres empilés sans étiquette `x`/`y` ; `2.50` échoue contre `2.5000` (`0/3`). |
| `st-c6-e2` | 6 | `n4` | `analyse` | 3 | Lire `n`, `n` valeurs de `x`, `n` valeurs de `y` et afficher `r` à 4 décimales | **Critique** | Ancien Python STDIN ; `example.expected` masqué ; `-0.4` échoue contre `-0.4000` (`2/3`). |
| `st-c6-e3` | 6 | `n4` | `analyse` | 3 | Lire `n`, `x`, `y` et afficher `a` puis `b` sur 2 lignes à 4 décimales | **Critique** | Ancien Python STDIN ; `example.expected` masqué ; un élève écrivant `y = 1.90x + 1.00` échoue à `0/3` ; `expected` sur 2 lignes invisible dans l'exemple. |

### Analyse détaillée des 13 exercices critiques (`st-c2-e2` et `st-c3-e1` à `st-c6-e3`)

- **Défaut structurel commun aux 13 exercices (`server/exercises/b1-stats.js:216-800`, `server/exercises/index.js:117-119`, `scripts/generate-code-labs.js:125`)** :
  1. En `language: "analyse"`, `generate-code-labs.js:125` et `server/exercises/index.js:117-119` **suppriment `Sortie attendue` (`example.expected`)** de la page HTML et de l'API client ! Or pour ces 13 exercices, `example.stdin` n'est qu'une suite de nombres bruts sans solution commentée (`"3\n1\n2\n3\n2\n4\n6"` en `st-c6-e1:688`), à l'opposé des 5 exercices `[Question N]` où `example.stdin` intègre le corrigé détaillé. L'étudiant ne voit donc **ni le format de sortie exact** (ex. `1.9000\n1.0000` vs `y = 1.9x + 1`), ni le résultat de l'exemple résolu.
  2. Le `starter` génère des blocs `[Cas 1..3]` contenant des lignes brutes `# Données : 5`, `# Données : 1`, etc. Dans `st-c5-e2:607`, le starter affiche `# Données : 0`, `# Données : 10`, `# Données : 4`, `# Données : 4`, `# Données : 1`, `# Données : 4`, `# Données : 6`, `# Données : 9` sans préciser que `0` est `min`, `10` est `max`, le premier `4` est `k` et le second `4` est `n`. Dans `st-c6-e1:685`, `n`, `x_1..x_n` et `y_1..y_n` sont empilés en une colonne indistincte.
  3. **Absence totale de tolérance numérique** et bug d'arrondi de `runner.js:147` (`cleanAnalyse` ne retire `.0+` que sur les entiers `3.00 -> 3`, jamais sur `11.50` ou `2.5000`). Vérifié via `node -e` :
     - `st-c2-e2` : `1 20,00%` -> **`0/3 FAIL`** (attend `"1 20.00\n..."`) ; `1 20,00` (sans `%`) -> `3/3 PASS`.
     - `st-c3-e1` : `11.5` -> **`2/3 FAIL`** sur `cas:3` (attend `"11.50"`).
     - `st-c3-e2` : `17.5` -> **`0/3 FAIL`** sur `cas:1` (attend `"17.50"`).
     - `st-c5-e1` : `[0 ; 2[\n...` -> **`0/3 FAIL`** (attend `"0.00 2.00\n..."`).
     - `st-c5-e3` : `1 1.5 3 4.5 5` -> **`0/3 FAIL`** (attend `"1.00 1.50 3.00 4.50 5.00"`).
     - `st-c6-e1` : `2.50` -> **`0/3 FAIL`** (attend `"2.5000"`).
     - `st-c6-e2` : `-0.4` -> **`2/3 FAIL`** sur `cas:3` (attend `"-0.4000"`).
  4. **Contradictions et résidus Python dans les indices (`hints`)** :
     - `st-c2-e2:226` : `Pour formater deux décimales : f"{valeur:.2f}".`
     - `st-c3-e2:360` : `Les valeurs lues sont des chaînes : convertis-les avec int() ou float() avant de calculer.`
     - `st-c4-e2:482` : `L’écart-type est la racine carrée de la variance : pense à importer math.`
     - `st-c5-e3:646-648` : `Écrivez une seule fonction quantile(valeurs, p) et appelle-la trois fois` + `Ordonnez la série puis extrayez min, Q1 (rang 0.25*(n-1) ou quart inférieur selon la méthode du cours), médiane, Q3 et max.` — alors que le Ch.3 (`chapitres-1-3.js:428`), l'exemple (`649`) et les 3 tests cachés (`cas:1` `[1,2,3,4,5]` -> `Q1 = 1.50`) appliquent tous $r = (n+1) \cdot p$ et **non** $0{,}25(n-1)$ (qui donnerait $Q_1 = 2$) !

---
