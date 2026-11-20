# Audit du cours : probabilites — Probabilités B2 (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `probabilites`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Équiprobabilité, réunion, conditionnelle, indépendance | Oui (Ch1, `chapitre1.js:30-84`) | Oui | Oui (KaTeX) | Oui (`pb2-c1-e1..e3`, mais `e1`/`e2` mal formatés) | Oui (Ch1 QCM, Exam Q1/2) | `analyse` (grille maths) / QCM |
| **Probabilités totales & Formule de Bayes** | **Mention seule** (`chapitre1.js:70, 130`) | **NON** | **NON** | **NON** | **NON (0 QCM)** | **Manquant (crucial B2/exam)** |
| Dénombrement (`A(n,k)`, `C(n,k)`, anagrammes, binôme) | Oui (Ch2, `chapitre2.js:30-82`) | Oui | Oui (KaTeX) | Oui (`pb2-c2-e1..e3`) | Oui (Ch2 QCM, Exam Q3) | `analyse` / QCM |
| VA discrètes ($E, V, \sigma, F$) | Oui (Ch3, `chapitre3.js:30-83`) | Oui (**manque $V(aX+b)$**) | Oui (KaTeX) | Oui (`pb2-c3-e1..e3`) | Oui (Ch3 QCM, Exam Q4) | `analyse` / QCM |
| **Couples $(X, Y)$, lois marginales, indépendance VA** | **NON** (présent dans PDF source) | **NON** | **NON** | **NON** | **NON** | **Manquant** |
| **Programmation Python (`math.comb`, `erf`, `random`)** | **Oui (Ch3 `L85`, Ch5 `L88`, Ch6 `L86`) & `probabilites.js:43`** | **Partielle** (snippets CPython 3) | **Oui (3 scripts)** | **NON (0/18 exercices, atelier `analyse`)** | **NON (0 QCM)** | **Rupture totale Python vs `analyse`** |
| Lois usuelles discrètes (Bernoulli, Binomiale, Poisson) | Oui (Ch4, `chapitre4.js:30-84`) | Oui | Oui (KaTeX) | Oui (`pb2-c4-e1..e3`) | Oui (Ch4 QCM, Exam Q5) | `analyse` / QCM |
| Lois continues (densité, uniforme, exponentielle, normale) | Oui (Ch5, `chapitre5.js:30-86`) | Oui (table normale sans table!) | Oui (KaTeX) | Oui (`pb2-c5-e1..e3`, 0 intégrale) | Oui (Ch5 QCM, Exam Q6/7) | `analyse` / QCM |
| Inégalités (Markov, Tchebychev), LGN, TCL | Oui (Ch6, `chapitre6.js:30-84`) | Oui (**manque minorant $1-V/\varepsilon^2$ et $\sigma/\sqrt{n}$**) | Oui (KaTeX) | Oui (`pb2-c6-e1..e3`) | Oui (Ch6 QCM, Exam Q8/9/10) | `analyse` / QCM |

**Explication des ruptures** :
1. **Rupture langage Python ↔ `analyse`** : lors de la conversion des exercices de Python vers le moteur local `analyse`, `server/content/probabilites.js:43` (`« programme Python exécuté réellement dans la page »`) et les trois sections **« Labo Python appliqué »** (`chapitre3.js:85-93`, `chapitre5.js:88-96`, `chapitre6.js:86-94`) n’ont pas été retirés ou adaptés. Le cours annonce et enseigne du Python qui n’est jamais pratiqué ni évalué, tandis que `pb2-c1-e1` et `pb2-c1-e2` ont gardé les entrées brutes `# Données :` des anciens tests Python.
2. **Rupture KaTeX / HTML** : sur le plan technique, les formules `$...$` et `$$...$$` de `probabilites/` ont toutes été vérifiées appariées dans les 13 HTML générés (0 dollar orphelin).

---
