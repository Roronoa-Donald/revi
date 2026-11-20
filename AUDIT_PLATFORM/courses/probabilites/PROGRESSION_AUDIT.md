# Audit du cours : probabilites — Probabilités B2 (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `probabilites`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Progression globale et niveau B2** :
  - L’architecture en 6 chapitres (Fondements → Dénombrement → VA discrètes → Lois usuelles discrètes → VA continues → Convergence & TCL) suit un plan logique de probabilités L2/B2.
  - **Toutefois, le niveau de profondeur reste très élémentaire (fin Terminale / B1+)** sur les chapitres 1 à 4 : aucune démonstration, aucun arbre conditionnel pondéré calculé, aucune formule de Bayes, aucun couple $(X, Y)$, aucune table normale ni loi géométrique/hypergéométrique.
  - En sens inverse, le chapitre 5 introduit la **loi uniforme** et la **loi exponentielle** (absentes des 3 PDF sources du Dr Agbokou !) et un encart d’analyse élémentaire sur l’intégrale (`chapitre5.js:84-86`), tandis que le chapitre 6 traite Markov, Bienaymé-Tchebychev, LGN et TCL sans source identifiée dans `probabilites/cours/`.
- **Sauts et prérequis manquants** :
  - `chapitre1.js:70` évoque en passant « base des arbres de probabilité et de la formule des probabilités totales », mais **ni les arbres pondérés conditionnels, ni la formule des probabilités totales, ni la formule de Bayes ne sont ensuite formulés ou illustrés dans les chapitres 1 ou 2**.
  - Dans `pb2-c6-e2` (`question 4`), l’étudiant doit déduire un **minorant** de $\mathbb{P}(|X - 10| < 4)$ via l’événement contraire $1 - V(X)/\varepsilon^2$, alors que la leçon Ch6 (`chapitre6.js:44-56`) ne montre explicitement que le **majorant** $\mathbb{P}(|X - E(X)| \ge \varepsilon) \le V(X)/\varepsilon^2$.
  - Dans `chapitre3.js`, `chapitre5.js` et `chapitre6.js`, l’apprenant rencontre des programmes Python (`from math import comb`, `from math import erf, sqrt`, `import random` avec compréhension de liste et générateur) sans qu’aucune explication Python ou outil d’exécution Python ne soit proposé dans ce cours.

---
