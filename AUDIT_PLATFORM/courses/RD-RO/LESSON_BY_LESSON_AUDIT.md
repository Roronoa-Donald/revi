# Audit du cours : RD-RO — Recherche Opérationnelle B2 (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `RD-RO`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Fondements, Variables & Modélisation Linéaire (`server/content/RD-RO/chapitre1.js`)
- **A. Intro (`L18-32`)** : Mise en situation concrète (menuiserie tables/chaises, bois et heures) motivant bien le besoin de modélisation face aux limites de l'intuition. Les 5 objectifs sont précis et mesurables (incluant les 4 hypothèses de Dantzig et la frontière PL/PLNE).
- **B. Explication (`L35-156`)** : Définitions claires (RO, repères 1913/1940-45/1947, 4 piliers canoniques, tableau des 4 hypothèses de Dantzig, distinction PL continue vs PLNE). L'introduction d'emblée de la notation indicée $\sum_{j=1}^n a_{ij}x_j$ avec ensembles d'indices $I_\le, I_\ge, I_=$ (`L63-65`) est dense mais conforme au niveau B2.
- **C. Exemples (`L119-130`)** : Un seul exemple numérique complet (« atelier du menuisier », `MAX Z = 50x1 + 30x2`), illustrant également le calcul de marge/slack $s_i$. Manque un exemple numérique concret de problème de mélange (`MIN`) et de contrainte d'égalité (`=`).
- **D. Mémorisation (`L271-335`)** : 6 pièges pertinents, méthode en 4 étapes, résumé (5 points), checklist (6 items), **12 notions** (normalisées sans troncature mais dépassent le standard habituel de 8 ; `course-kit.js:1029` les conserve toutes), 7 flashcards. *Défaut de registre* : `mastery` (`L321,324`) tutoie (« Revois », « passe aux ») au lieu du vouvoiement du reste de la page (`Entraînez-vous`, `vous maîtrisez`), non corrigé par `course-kit.js` (`RD-RO/chapitres/chapitre1.html`).
- **E. Vérification / QCM (`L158-269`)** : 10 questions couvrant l'ensemble des sections, explications riches justifiant pourquoi chaque distracteur est faux. Biais de longueur : 5/10 strict, 7/10 ex-æquo (ex. Q9 `L253` : bonne réponse de 91 car. contre ~58-68 car.).

### Chapitre 2 — Formes Mathématiques & Résolution Graphique (`server/content/RD-RO/chapitre2.js`)
- **A. Intro (`L17-31`)** : Bonne accroche géométrique sur le polyèdre convexe et la règle de Cramer, 6 objectifs cohérents.
- **B. Explication (`L34-116`)** : Formes canonique vs standard, variables d'écart (`+s_i`) et d'excès (`-e_k`), propriétés du polyèdre convexe, formules de Cramer 2×2, tableau des 4 issues d'un PL. Correct sur le plan mathématique, mais le cours n'explique pas comment traiter une contrainte $\ge$ ou $=$ ni un second membre $b_i < 0$ lors du passage en forme canonique/standard (alors que `method` Ch.4 l'évoque brièvement).
- **C. Exemples (`L34-116`)** : **ZERO exemple numérique travaillé** dans tout le chapitre ! Aucune transformation d'inéquation chiffrée, aucun calcul de déterminant de Cramer chiffré, aucun tracé de demi-plans (ni SVG ni coordonnées de sommets évalués).
- **D. Mémorisation (`L209-269`)** : 5 pièges, méthode graphique en 5 étapes, résumé, checklist, 10 notions, 6 flashcards. Tutoiement résiduel dans `mastery` (`L256,259` : « Révise », « passe à »).
- **E. Vérification / QCM (`L118-207`)** : 8 questions conceptuellement justes, mais **biais de longueur sévère : 7/8 (87,5 %) ont la bonne réponse strictement la plus longue** (Q1, Q2, Q3, Q4, Q5, Q6, Q7).

### Chapitre 3 — Algorithme du Simplexe & Tableaux (`server/content/RD-RO/chapitre3.js`)
- **A. Intro (`L17-32`)** : Explication convaincante de l'impossibilité graphique en dimension $n > 2$ et de la marche de sommet en sommet.
- **B. Explication (`L35-128`)** : Sections 1–4. *Ambiguïté mathématique critique (`L91`)* : le tableau générique note la ligne objectif `Δ (Coûts réduits)` avec coefficients `c1, c2, 0, 0` et second membre `-Z (ou Z courant)`, sans jamais donner la définition formelle $\bar{c}_j = c_j - z_j$ ni trancher entre la convention `Z - c_j` (valeur `-Z` en coin bas-droit) et `c_j - z_j` (`+Z` ou `-Z`), laissant une ambiguïté sur la mise à jour de la dernière ligne lors du pivot.
- **C. Exemples (`L40-53, 86-93`)** : **ZERO exemple numérique complet d'un simplexe résolu**. L'encadré `L40-53` cite des nombres fictifs (`Z = 120`, `Z* = 160`) sans problème sous-jacent, et le tableau `L86-93` est purement symbolique (`a11, a12, b1`). Un apprenant B2 ne voit jamais comment on calcule un pivot concret dans ce chapitre.
- **D. Mémorisation (`L222-282`)** : 5 pièges, protocole en 5 étapes, résumé, checklist, 10 notions, 6 flashcards. Tutoiement dans `mastery` (`L269,272` : « Revois », « passe à »). Note : la règle de Bland est dans le QCM (`L177-185`) et dans les notions (`L263`), mais elle n'est **pas expliquée dans les sections 1–4 du cours** !
- **E. Vérification / QCM (`L131-220`)** : 8 questions pertinentes. Biais de longueur : 5/8 (62,5 %) strictement les plus longues. **Hors-section** : Q5 (`L177-185`) teste la règle de Bland (1977) qui n'apparaît nulle part dans le corps de la leçon (uniquement en QCM et notions).

### Chapitre 4 — Méthode des Deux Phases & Dualité Linéaire (`server/content/RD-RO/chapitre4.js`)
- **A. Intro (`L17-33`)** : Pose clairement le problème de l'origine $(0,0)$ irréalisable pour $\ge / =$ et introduit le jumeau économique (prix d'ombre).
- **B. Explication (`L36-125`)** : *Collision de notation grave (`L48`)* : `$a_1 x_1 + a_2 x_2 - e_1 + a_1 = b_1$` utilise le même symbole $a_1$ pour le coefficient technique de $x_1$ ET pour la variable artificielle $a_1$ dans la même équation ! C'est mathématiquement confus pour l'étudiant. De plus, l'algorithme des Deux Phases (`L59-73`) n'explique pas comment on exprime $\text{MIN } W = \sum a_i$ en fonction des variables hors-base (élimination des $a_i$ de la ligne de coût de Phase 1 avant de démarrer le simplexe). Dualité et théorèmes bien structurés (`L82-123`).
- **C. Exemples (`L36-125`)** : **ZERO exemple numérique** dans tout le chapitre (ni Phase 1/2 chiffrée, ni exemple de transposition Primal → Dual chiffrée, ni exemple numérique de prix d'ombre ou KKT).
- **D. Mémorisation (`L219-279`)** : Bon protocole de construction du Dual (`L227-234`), mais tutoiement dans `mastery` (`L266,269`).
- **E. Vérification / QCM (`L128-217`)** : 8 questions solides. Biais de longueur : 5/8 strict, 6/8 ex-æquo (ex. Q7 `L200`, Q8 `L212`).

### Chapitre 5 — Problèmes de Transport & Affectation (`server/content/RD-RO/chapitre5.js`)
- **A. Intro (`L17-33`)** : Situation industrielle claire (constructeur auto, 3 usines, 4 concessions + affectation).
- **B. Explication (`L36-128`)** : Formalisation équilibrée, Coin Nord-Ouest, Moindre Coût, MODI ($u_i + v_j = c_{ij}$), Algorithme Hongrois. *Défauts formels* : (1) le cycle de marchepied (*stepping-stone*) est cité (`L107`) et repris dans la méthode (`L236`) et les pièges (`L224`) mais **jamais expliqué** (ni alternance `+θ / -θ`, ni sélection de $\theta = \min$ des cases `-`) ; (2) dans l'algorithme Hongrois (`L124`), « trouver le plus petit élément non couvert $m$ » réutilise la lettre $m$ qui désigne le nombre d'origines dans les 3 sections précédentes (`L40`, `L92`) !
- **C. Exemples (`L36-128`)** : **ZERO exemple numérique** de matrice de transport ou d'affectation dans le chapitre.
- **D. Mémorisation (`L222-282`)** : Tutoiement dans `mastery` (`L269,272`).
- **E. Vérification / QCM (`L131-220`)** : 8 questions. Biais de longueur : 5/8 strict, **7/8 (87,5 %)** ex-æquo les plus longues (seule Q8 `O(n³)` n'est pas plus longue).

### Chapitre 6 — Ordonnancement PERT / CPM & Flots de Réseaux (`server/content/RD-RO/chapitre6.js`)
- **A. Intro (`L17-35`)** : Contexte data center très parlant pour des étudiants B2 IT.
- **B. Explication (`L38-133`)** : MPM vs PERT, DAG, Forward/Backward pass, MT/ML, Chemin critique, Ford-Fulkerson et Max-Flow Min-Cut. *Omission technique importante (`L119`)* : l'algorithme de Ford-Fulkerson écrit uniquement `f(u, v) <- f(u, v) + δ le long des arcs directs de P` et omet la mise à jour des arcs inverses (retour de flot $f(v,u) \leftarrow f(v,u) - \delta$ ou capacité résiduelle arrière), ce qui rend l'algorithme faux sur un réseau où un mauvais premier chemin augmentant nécessite un réacheminement (pourtant cité dans `pitfalls` `L231`). De plus, **Edmonds-Karp** (BFS) n'est pas enseigné dans les sections 1–4.
- **C. Exemples (`L38-133`)** : **ZERO exemple numérique** de tableau PERT ou de réseau de flots dans le chapitre.
- **D. Mémorisation (`L227-287`)** : Tutoiement dans `mastery` (`L274`).
- **E. Vérification / QCM (`L136-225`)** : 8 questions. **Biais de longueur critique : 7/8 strictement les plus longues et 8/8 (100 %) ex-æquo les plus longues** (même Q3 `3 jours` est égal en longueur à `8 jours`, `0 jour`, `1 jour`). De plus, **Q8 (`L215-223`) porte sur Edmonds-Karp**, non enseigné dans le chapitre.

### Pages transversales (`index.html`, `sommaire.html`, `cartes.html`, `formules.html`, `exercices.html`, `examens.html`, `atelier.html`)
- `index.html:80,82` (`accueil.js:41-42`) : statistiques fausses (`18` études de cas au lieu de `20`, `48` questions QCM au lieu de `50`).
- `atelier.html:168,192` (`accueil.js:152,160`) : porte `data-languages="1"` sur une grille `analyse` (affiche un sélecteur de langage de programmation inutile) et invite à « Cliquer sur Valider » alors qu'il n'y a ni `data-exercise` ni bouton `Valider`.
- `examens.html` (`examens-exercices.js:11-198`) : 2 sujets écrits de 4 exercices avec corrigés `<details>` (sans QCM interactif). Quelques calculs utiles (chocolaterie, 1 pivot simplexe, dualité, MODI $2\times 2$, PERT 4 tâches), mais non intégrés aux chapitres. Note : dans Ex 3 (`examens-exercices.js:61`), écriture `Coûts réduits Δ = [3, 2, 0, 0]` et `L1 : x1 + 0,5 x2 + 0,5 s1 = 5` avec bonne arithmétique.
- `exercices.html` (`examens-exercices.js:233-275`) : le Projet MODI évalue des compétences non enseignées (Vogel VAM, intervalles de stabilité $c_j, b_i$).
