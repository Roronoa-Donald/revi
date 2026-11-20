# Audit du cours : b1-stats — Statistique descriptive — décrire une population (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-stats`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Vocabulaire et séries statistiques (`server/content/b1-stats/chapitres-1-3.js:12-198`)
- **Contenu** : Population/individu/caractère, 3 types de caractères (qualitatif, quantitatif discret, quantitatif continu), série brute/ordonnée/valeurs distinctes, regroupement en classes `[a ; b[`, amplitude, centre.
- **Points positifs** : Très pédagogique ; bon choix du piège classique « numéro de téléphone = caractère qualitatif » (`chapitres-1-3.js:68, 142`).
- **Lacunes / défauts** : Rassemble les 3 premiers exercices les plus réussis (`st-c1-e1..e3`), bien reliés au chapitre, mais le barème final (`184`) renvoie faussement vers l'`atelier`.

### Chapitre 2 — Effectifs, fréquences et cumuls (`server/content/b1-stats/chapitres-1-3.js:199-357`)
- **Contenu** : Tableau statistique, fréquences relatives et pourcentages, ECC, ECD.
- **Défaut critique (erreur mathématique dans la leçon)** :
  - Dans la section 1 (`chapitres-1-3.js:225-232`), le tableau d'exemple affiché aux étudiants est faux :
    `8 -> n_i = 2, f_i = 0,10, ECC = 2`
    `9 -> n_i = 1, f_i = 0,05, ECC = 3`
    `12 -> n_i = 3, f_i = 0,15, ECC = 6`
    `15 -> n_i = 4, f_i = 0,20, ECC = 10`
    `Total -> N = 10, f = 1,00`
  - **Deux erreurs mathématiques élémentaires** : pour $N = 10$, $2/10 = 0{,}20$ (pas $0{,}10$), $1/10 = 0{,}10$ (pas $0{,}05$), $3/10 = 0{,}30$ (pas $0{,}15$), $4/10 = 0{,}40$ (pas $0{,}20$), probablement restées d'un tableau initial à $N = 20$ mal redimensionné ; pire, la ligne Total affiche `1,00` alors que $0{,}10 + 0{,}05 + 0{,}15 + 0{,}20 = 0{,}50$, juste au-dessus du paragraphe qui affirme *« la somme de la colonne des fréquences doit valoir 1 »* (`233-235`) !
- **Rupture interne aux exercices du chapitre** : `st-c2-e1` et `st-c2-e3` suivent le format contextualisé `[Question N]`, tandis que `st-c2-e2` reste coincé dans l'ancien format STDIN Python (`Cas 1..3`) avec l'indice Python `f"{valeur:.2f}"`.

### Chapitre 3 — Tendance centrale : moyenne, médiane, mode (`server/content/b1-stats/chapitres-1-3.js:358-532`)
- **Contenu** : Moyenne arithmétique, moyenne pondérée et par centres de classes, médiane et quartiles via $r = (n+1)p$ et interpolation linéaire, mode (y compris bimodal/sans mode).
- **Points positifs** : Convention de quantile $r = (n+1)p$ très clairement posée et illustrée sur la série de référence `2, 4, 4, 5, 7, 8, 9, 11, 12, 15` (`428-436`) ; contre-exemple utile sur symétrie vs égalité moyenne=médiane (`439-441`).
- **Lacunes / défauts** : Tous les exercices (`st-c3-e1..e3`) ont basculé en format STDIN/STDOUT hérité de Python ; les consignes n'indiquent ni comment lire le bloc `# Données :` (première ligne = `n` ou `k` ?), ni l'absence attendue de texte ou d'unités.

### Chapitre 4 — Mesures de dispersion (`server/content/b1-stats/chapitres-4-6.js:10-196`)
- **Contenu** : Étendue, $EI = Q_3 - Q_1$, variance ($/N$ vs $/(N-1)$), formule de König, écart-type, coefficient de variation $CV$, et *Labo Python appliqué* (`127-135`).
- **Points positifs** : Bonne prudence épistémologique sur le CV (`chapitres-4-6.js:95-124`) et explication honnête de `quantiles(..., method="inclusive")` vs convention $r = (n+1)p$ dans le *Labo Python appliqué* (`133`).
- **Lacunes / défauts** :
  - *Labo Python appliqué* (`127-135`) suppose que l'élève maîtrise Python (`from statistics import ...`, `round(...)`), sans aucun lien avec les 3 exercices du chapitre qui ne s'exécutent pas en Python.
  - Les exercices (`st-c4-e1..e3`) souffrent d'un indice hors sujet (`st-c4-e2` : *"pense à importer math"*) et d'un formatage strict à 2 décimales sans tolérance numérique.

### Chapitre 5 — Représentations graphiques (`server/content/b1-stats/chapitres-4-6.js:197-372`)
- **Contenu** : Diagrammes en bâtons/barres (règle du zéro sur l'axe), diagramme circulaire (`angle = f × 360`), histogramme (densité $n_i / a_i$ si amplitudes inégales), boîte à moustaches + barrières de Tukey $[Q_1 - 1{,}5 \cdot EI ; Q_3 + 1{,}5 \cdot EI]$, *Labo Python appliqué* (`303-311`).
- **Lacunes / défauts** :
  - **Décalage leçon / exercices** : Ch.5 porte sur les **représentations graphiques** (bâtons, circulaire, histogramme, boîte à moustaches), mais `st-c5-e1` (*Classes de même amplitude*) et `st-c5-e2` (*Effectifs par classe*) re-testent exactement le découpage en classes du **Chapitre 1** (sans densités ni amplitudes inégales !), et `st-c5-e3` n'évalue ni l'interprétation d'une boîte à moustaches ni les barrières de Tukey enseignées dans la leçon (`289-297`), seulement le calcul numérique des 5 nombres déjà vu en Ch.3, avec en prime un indice faux sur la convention de $Q_1$ (`0.25*(n-1)`, `b1-stats.js:648`).
  - L'histogramme à amplitudes inégales (pourtant évalué en QCM Ch.5 Q4) n'est jamais pratiqué dans les 3 exercices du chapitre.

### Chapitre 6 — Corrélation et régression (`server/content/b1-stats/chapitres-4-6.js:373-557`)
- **Contenu** : Série double, point moyen $(\bar{x}, \bar{y})$, covariance (définition + formule rapide), corrélation de Pearson $r$, droite des moindres carrés ($a = \operatorname{cov}(X,Y)/V(X)$, $b = \bar{y} - a\bar{x}$), *Labo Python appliqué* (`489-497`).
- **Lacunes / défauts** :
  - Aucun des 3 exercices (`st-c6-e1..e3`) ne vérifie la **capacité d'interprétation** d'un $r$ (causalité vs corrélation, liaison non linéaire comme $y = x^2$ en Q4) ni la prédiction à partir de la droite : ils demandent uniquement des valeurs brutes à **4 décimales exactes** (`2.5000`, `-0.4000`, `1.9000\n1.0000`) sur des jeux `n` / `x` / `y` non libellés.

### Pages transversales (`server/content/b1-stats/pages.js`)
- **`atelier.html` (`135-184`)** : ne contient qu'une `Zone libre` en mode `analyse` (*« ce brouillon n'est ni exécuté ni corrigé »*), en contradiction avec les appels de fin des 6 chapitres qui renvoient vers des exercices gradués de l'atelier.
- **`cartes.html`** : 26 flashcards, claires et sans erreur relevée.
- **`formules.html` (`251-345`)** : dans la section *Série à deux caractères* (`320`), le mémo écrit `cov(x, y) = (1/N) · Σ n_{ij} (x_i − x̄)(y_j − ȳ)` — notation à **tableau de contingence $n_{ij}$** jamais introduite ni illustrée dans le Chapitre 6 (`chapitres-4-6.js:412-434` utilise uniquement $(1/n)\sum (x_i-\bar{x})(y_i-\bar{y})$). Par ailleurs, `EI` (Ch.3/4/5) est absent de la section *Dispersion* du mémo (`293-304`).
- **`simulateur-examen.html` (`385-505`)** : 2 examens blancs cohérents + QCM final de 10 questions (`data-secure="1"`), mais l'Exercice 2 de l'Examen 2 (`pages.js:417-420`) réutilise exactement la série `(2, 4, 4, 5, 7, 8, 9, 11, 12, 15)` déjà traitée en Ch.3, au Labo Ch.4 et dans l'exemple de `st-c5-e3`.
- **`exercices/exercices.html` (`509-580`)** :
  - Section *Application* (`541`) introduit le sigle anglais **`IQR`** (`IQR = Q3 − Q1`) alors que tout le cours et le QCM Ch.4 utilisent **`EI`**.
  - **Projet intégrateur vide (`557-568`)** : 4 lignes de cahier des charges + 4 objectifs généraux (incluant le coefficient de détermination $R^2 = r^2$ jamais enseigné dans le cours), **aucun jeu de données, aucune question, aucun corrigé**.

---
