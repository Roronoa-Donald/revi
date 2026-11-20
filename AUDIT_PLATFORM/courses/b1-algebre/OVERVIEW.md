# Audit du cours : b1-algebre — Algèbre linéaire (B1)
> **Navigation Cours `b1-algebre`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-algebre` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **36** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **12/36 (33.3 % strict)**, **22/36 (61.1 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 0]` |
| **Flashcards** | **24** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **71** tests (`[Cas N]` : 11, `[Question N]` : 7, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant du cours** : `b1-algebre` ([server/courses.js](file:///home/rd/Desktop/proba/server/courses.js), [server/content/b1-algebre.js](file:///home/rd/Desktop/proba/server/content/b1-algebre.js))
- **Domaine & Niveau** : Algèbre linéaire appliquée à l’informatique (matrices, systèmes, espaces vectoriels, rang, déterminants, valeurs propres), **Bachelor 1 (B1)**.
- **Architecture éditoriale** : Cours **généré** par `scripts/generate-courses.js` depuis `server/content/b1-algebre.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, et `server/exercises/b1-algebre.js`.
- **Statistiques exactes observées** :
  - **6 chapitres** (`chapitre1.html` à `chapitre6.html`), Ch. 1 en accès libre et Ch. 2–6 protégés.
  - **36 QCM de chapitre** (6 questions par chapitre × 6) + **10 QCM dans le simulateur d’examen** ([simulateur-examen.html](file:///home/rd/Desktop/proba/b1-algebre/chapitres/simulateur-examen.html)), soit **46 QCM**, plus **8 exercices écrits** en 2 examens blancs (4 par sujet).
  - **24 flashcards** (4 cartes par chapitre × 6) sur [cartes.html](file:///home/rd/Desktop/proba/b1-algebre/chapitres/cartes.html).
  - **18 exercices interactifs de chapitre** (`al-c1-e1` à `al-c6-e3`, 3 par chapitre), tous en mode `language: "analyse"`, dont **11** au format hérité `[Cas 1..3]` avec `# Données :` et **7** réécrits au format `[Question N]`. Techniquement, les **18 corrigés de référence passent à 18/18** via `runTests`.
  - **1 atelier** ([atelier.html](file:///home/rd/Desktop/proba/b1-algebre/atelier.html)) et **1 page d’exercices supplémentaires + projet intégrateur** ([exercices/exercices.html](file:///home/rd/Desktop/proba/b1-algebre/exercices/exercices.html)).
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Aucun prérequis sur `index.html`, si ce n’est une promesse *« sans prérequis caché »* implicite. (Le syllabus original de `cours_AL_IT_OK.pdf` p. 4 déclare quant à lui : géométrie analytique du lycée et systèmes linéaires Gauss/Cramer).
  - *Réels* : Aisance sur les équations à 2–3 inconnues, manipulation de polynômes du 2nd degré ($\Delta$, racines réelles, Ch. 6), lecture basique de scripts Python 3 (`for`, `list` de `list`, `det3`, pivot de Gauss en Ch. 4–6) non enseignée dans ce cours.
- **Objectifs annoncés** (`server/content/b1-algebre/pages.js:45-51` / `b1-algebre/index.html`) :
  - Vecteurs/matrices, produit/transposée, inverse/Gauss-Jordan, espaces vectoriels/familles/bases, applications linéaires/rang, **calculer un déterminant et résoudre un système par Cramer**, valeurs propres $2\times 2$.
- **Verdict critique global** : **NON CONFORME / À REMANIER FORTEMENT (ruptures syllabus, 11/18 exercices avec attendus cachés ou format stdin opaque, résidus Python mal nettoyés et erreur mathématique en QCM)**.
  - **Points solides** : Les explications de cours (Ch. 1–6) sont denses, claires, appuyées sur de vrais exemples numériques et des applications CS (réseau, retouche photo, Hill cipher, drone, moteur 3D), et 7 exercices (`al-c1-e2`, `c1-e3`, `c2-e3`, `c3-e1`, `c4-e2`, `c5-e2`, `c5-e3`) ont été très bien contextualisés au format `[Question N]`.
  - **Défaillances rédhibitoires** :
    1. **11 exercices sur 18 cassés pédagogiquement par la combinaison `[Cas N]` + `# Données :` + masquage `toClient()`** : `server/exercises/index.js:117-118` supprime `examples[0].expected` et `note` pour tout exercice `analyse`. Or ces 11 exercices laissent dans `examples[0].stdin` uniquement une suite brute d’entiers non étiquetés (ex. `3\n1\n2\n3\n4\n5\n6`), privant l’apprenant du format de sortie exigé par les tests cachés (`1.00\n2.00` vs `1 2` vs `x=1, y=2`, ou ordre croissant vs décroissant).
    2. **Promesses non tenues et hors-programme évalué** : `index.html:77` promet la **méthode de Cramer** (et `al-c3-e3` la cite en indice, comme le support PDF §4.2.3), mais Cramer n’est **jamais enseigné** dans aucun chapitre ni sur `formules.html`. Plus grave, `exercices/exercices.html:66,112-121` évalue le **produit scalaire**, la **norme euclidienne**, le **calcul complet de vecteurs propres / diagonalisation $P^{-1}AP$** et les **bases de $\ker(f)/\operatorname{Im}(f)$** — autant de notions **non enseignées** dans les 6 chapitres !
    3. **Erreur mathématique dans le simulateur d’examen** (`pages.js:462`, `simulateur-examen.html:204`) : le QCM affirme qu’une matrice $2\times 2$ possède *« 2 »* valeurs propres sur $\mathbb{R}$ (comptées avec multiplicité), alors que $A = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$ n’en a **aucune** sur $\mathbb{R}$ (et que `al-c6-e2` Cas 3 teste justement `"pas de valeur propre reelle"` !).
    4. **Résidus d’une migration Python → `analyse` inachevée** : `index.html:7`, `atelier.html` (`1 / 1 / 1` → `3 / 4 / 5` sans matrice !, `7 / 2 vaut 3.5 de manière méthodique`), `chapitres-1-3.js:146` (`Indice 1 de manière méthodique : écrire A[1][1]`), `al-c2-e1` (`A[i][k] · B[k][j] pour k = 0`), `al-c3-e2` (`adjugate` non défini dans le cours).
    5. **Défauts de rendu KaTeX** en Ch. 5 (`<div class="math-block">$...$</div>` à simples `$`) et Ch. 6 (`$\det(...)` transformé en `$det(...)` à cause de `\d` non échappé en JS, et Unicode `λ ≠` dans le bloc mathématique `$A X = λ X (X ≠ 0)$`).

---


---

## CONSTATS_PROVISOIRES

- **`EXO-C01-02` — Gravité : `CRITIQUE` — 11 exercices sur 18 au format stdin brut avec exemple attendu censuré par `toClient()`**
  - **Preuves** : [server/exercises/b1-algebre.js](file:///home/rd/Desktop/proba/server/exercises/b1-algebre.js) (`al-c1-e1`, `c2-e1`, `c2-e2`, `c3-e2`, `c3-e3`, `c4-e1`, `c4-e3`, `c5-e1`, `c6-e1`, `c6-e2`, `c6-e3`) + [server/exercises/index.js:117-118](file:///home/rd/Desktop/proba/server/exercises/index.js#L117-L118). Les tests réels prouvent que sur `al-c3-e3` (`x = 1.00, y = 2.00` → `0/3`, `(1, 2)` → `0/3`) et `al-c6-e2` (`3\n1` → `0/3`), l’apprenant échoue faute de voir l’attendu d’exemple et d’avoir des questions explicites.
  - **Impact** : L’étudiant voit des `# Données :` énigmatiques (ex. 8 chiffres sans nom de variable dans `al-c4-e1`) et ne connaît pas le format exact attendu par la correction automatique.
  - **Remédiation** : Réécrire ces 11 exercices sur le modèle exact des 7 exercices réussis du même cours (`[Question N]` contextualisés, explication rédigée dans `examples[0].stdin`, `takeaway` détaillé question par question).

- **`LANG-C01-03` — Gravité : `CRITIQUE` — Page `atelier.html` cassée (exemple absurde, texte Python corrompu, promesse d’exécution mensongère)**
  - **Preuves** : [b1-algebre/atelier.html](file:///home/rd/Desktop/proba/b1-algebre/atelier.html), [server/content/b1-algebre/pages.js:167-210](file:///home/rd/Desktop/proba/server/content/b1-algebre/pages.js#L167-L210), [server/content/b1-algebre.js:39](file:///home/rd/Desktop/proba/server/content/b1-algebre.js#L39). Exemple `1 / 1 / 1` → `3 / 4 / 5` sans matrice ; texte `« 7 / 2 vaut 3.5 de manière méthodique, mais écrire 7 // 2 donne 3 »` (`pages.js:187`) ; `description` promet *« exercices Python exécutés dans la page »* sur un widget `analyse` sans exécution. Idem en `chapitres-1-3.js:146` (`« Indice 1 de manière méthodique : écrire A[1][1] »`).
  - **Impact** : Perte totale de compréhension et de confiance dès l’ouverture de l’atelier ou du Ch. 1.
  - **Remédiation** : Nettoyer toutes les occurrences résiduelles de « de manière méthodique » / Python fantôme dans `b1-algebre.js`, `chapitres-1-3.js` et `pages.js` ; doter `atelier.html` d’un vrai cas matriciel complet cohérent avec le mode `analyse`.

- **`PED-C01-03` — Gravité : `CRITIQUE` — Rupture syllabus : Cramer promis, produit scalaire et diagonalisation évalués sans être enseignés**
  - **Preuves** : `index.html:77` (`pages.js:49`) promet *« résoudre un système par Cramer »* et `al-c3-e3:390` la cite, sans aucune trace de Cramer dans Ch. 1–6 ou `formules.html`. `exercices/exercices.html:66,112-121` (`pages.js:529-574`) évalue produit scalaire, norme euclidienne, vecteurs propres et diagonalisation, tous absents des leçons Ch. 1–6.
  - **Impact** : L’étudiant est mis en échec sur le projet intégrateur et trompé par le sommaire d’objectifs vis-à-vis du cours officiel `cours_AL_IT_OK.pdf`.
  - **Remédiation** : Soit intégrer de vraies sections pédagogiques sur Cramer (Ch. 3 ou Ch. 6), le produit scalaire (Ch. 4) et les vecteurs propres / diagonalisation (Ch. 6) conformément à `cours_AL_IT_OK.pdf`, soit retirer les promesses et items hors-programme de `index.html`, `al-c3-e3` et `exercices.html`.

- **`PED-C01-04` — Gravité : `ÉLEVÉE` — Erreur mathématique dans le QCM n° 8 du simulateur d’examen + ordre `det3` prématuré**
  - **Preuves** : [server/content/b1-algebre/pages.js:462](file:///home/rd/Desktop/proba/server/content/b1-algebre/pages.js#L462) (`simulateur-examen.html:204`) affirme qu’une matrice $2\times 2$ a toujours *« 2 »* valeurs propres sur $\mathbb{R}$ ; [chapitres-4-6.js:138-142](file:///home/rd/Desktop/proba/server/content/b1-algebre/chapitres-4-6.js#L138-L142) utilise `det3` en Ch. 4 et `al-c5-e3` en Ch. 5 avant que $\det 3\times 3$ soit enseigné au Ch. 6 ; [chapitres-1-3.js:127](file:///home/rd/Desktop/proba/server/content/b1-algebre/chapitres-1-3.js#L127) cite la compatibilité du produit matriciel au Ch. 1.
  - **Impact** : Enseigne une fausseté mathématique sur $\mathbb{R}$ (contredite par `al-c6-e2` Cas 3!) et désoriente sur l’ordre des prérequis.
  - **Remédiation** : Reformuler la question en *« Au plus combien de valeurs propres réelles possède… »* ou préciser *« sur $\mathbb{C}$ »*, et déplacer/réexpliquer `det3` et la remarque de produit.

- **`PED-C01-05` — Gravité : `ÉLEVÉE` — Syntaxe KaTeX cassée en Chapitres 5 et 6**
  - **Preuves** : [chapitres-4-6.js:249](file:///home/rd/Desktop/proba/server/content/b1-algebre/chapitres-4-6.js#L249) (`chapitre5.html:100` : `<div class="math-block">$...$</div>`), [chapitres-4-6.js:480](file:///home/rd/Desktop/proba/server/content/b1-algebre/chapitres-4-6.js#L480) (`chapitre6.html:140` : `$A X = λ X (X ≠ 0)$` avec caractères Unicode dans le délimiteur KaTeX), [chapitres-4-6.js:487](file:///home/rd/Desktop/proba/server/content/b1-algebre/chapitres-4-6.js#L487) (`chapitre6.html:143` : `$det(A - \lambda I) = 0...$` avec `\d` non échappé).
  - **Impact** : Formules principales des valeurs propres et de l’indépendance linéaire rendues de manière dégradée.
  - **Remédiation** : Utiliser `$$...$$` dans tous les `math-block`, `\\det`, `\\lambda` et `\\neq`.

- **`EXO-C01-03` — Gravité : `MOYENNE` — Terminologie non définie (`adjugate`), tutoiement/vouvoiement mixte et double échappement `<title>`**
  - **Preuves** : `al-c3-e2` (`:344-356,377`) emploie `adjugate` (absent du cours) et teste `singuliere` dans la consigne sans aucun cas singulier ; tutoiement/vouvoiement mélangé dans `al-c3-e2:345`, `al-c4-e3:529`, `al-c6-e1:724` ; faute `"Indiquez"` (`al-c6-e2:762`) ; double échappement `&amp;amp;` dans `exercices.html:6,9` (`pages.js:583`).
  - **Impact** : Incohérences rédactionnelles et blocage sur terme anglais inconnu.
  - **Remédiation** : Remplacer `adjugate` par « matrice adjointe (ou transposée de la comatrice) » expliquée en Ch. 3, ajouter un cas singulier dans `al-c3-e2`, unifier au vouvoiement et corriger `&amp;`.
