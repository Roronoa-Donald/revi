# Audit du cours : probabilites — Probabilités B2 (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `probabilites`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Fondements du calcul des probabilités (`server/content/probabilites/chapitre1.js:1-146`)
- **A. Intro (`situation`, `objectives`)** : `L16-26`. Claire et adaptée.
- **B. Explication** : `L30-84`. Axiomes de Kolmogorov, équiprobabilité, complément, réunion, conditionnelle et indépendance vs incompatibilité. Manque crucial : la **partition d’un univers**, la **formule des probabilités totales** et le **théorème de Bayes** (pourtant essentiels dans `Prépa_Cours_Probabilites.pdf` et `Recueil_Epreuves_2024_2025.pdf`), alors même que `L70` les annonce (« base des arbres de probabilité et de la formule des probabilités totales ») et que `L130` cite `'probabilités totales'` dans `notions` !
- **C. Exemples** : `L44`, `L54`, `L68`. Numériquement exacts et rendus proprement en KaTeX. Aucun exemple d’arbre conditionnel ni de tableau de contingence.
- **D. Mémorisation** : `L98-145`. Complète (pièges, méthode, synthèse, 6 cartes).
- **E. Vérification / QCM** : `L87-96` (8 QCM). Justes mais basiques (aucune question sur les probabilités totales ni Bayes).
- **Verdict chapitre** : **Clair mais gravement amputé (Bayes et probabilités totales promis en `L70`/`L130` mais jamais formulés).**

### Chapitre 2 — Dénombrement et recomptage (`server/content/probabilites/chapitre2.js:1-144`)
- **A. Intro** : `L16-26`. Bonne accroche sur le rôle de l’ordre et des répétitions.
- **B. Explication** : `L30-82`. Couvre principe multiplicatif, arbre, arrangements $A_n^k$, combinaisons $\binom{n}{k}$, permutations avec répétition $\frac{n!}{n_1!\dots n_k!}$, binôme de Newton et triangle de Pascal. Omet toutefois les **tirages avec répétition** ($n^k$, ou combinaisons avec répétition), pourtant testés implicitement dans `pb2-c2-e1` question 2 (« code avec répétition autorisée : $5^3 = 125$ », seulement déductible via le principe multiplicatif).
- **C. Exemples** : `L40`, `L50`, `L64`, `L76`. Clairs (`A_5^3=60`, `C(5,2)=10`, `AABB=6`, ligne `n=4` de Pascal).
- **D. Mémorisation** : `L96-143`. **Tutoiement dans `mastery` (`L130` : `Revois`)**.
- **E. Vérification / QCM** : `L85-94` (8 QCM). Exactes et bien expliquées.
- **Verdict chapitre** : **Bon chapitre, le plus complet par rapport aux exercices associés.**

### Chapitre 3 — Variables aléatoires discrètes (`server/content/probabilites/chapitre3.js:1-155`)
- **A. Intro** : `L16-26`. Claire.
- **B. Explication** : `L30-83`. Loi discrète ($\sum p_i = 1$), espérance $E(X) = \sum x_i p_i$ et linéarité $E(aX+b)$, Kœnig-Huygens $V(X)=E(X^2)-E(X)^2$, écart-type, fonction de répartition $F(x)$.
  - **Rupture majeure — Section 5 « Labo Python appliqué » (`L85-93`)** : explique et montre un script Python utilisant `from math import comb` pour la **loi binomiale** (qui n’est pourtant introduite qu’au chapitre 4 !) avec `Sortie attendue (CPython 3)`, sans qu’aucun exercice Python n’existe dans tout le cours !
  - **Omission majeure** : aucune mention des **couples de variables aléatoires $(X, Y)$**, lois conjointes, lois marginales, covariance ni indépendance de deux variables aléatoires (pourtant partie II entière du cours source `Prépa_Cours_VADiscretes-1.pdf` pp. 420–815 et TD `Exercice 18`!).
  - **Non enseigné explicitement dans le cours mais requis dans `pb2-c3-e2`** : $V(aX + b) = a^2 V(X)$ (dans le cours `L50-51`, seule $E(aX+b)$ est énoncée ! La formule de variance d’une transformation affine n’apparaît nulle part en Ch3 ni dans `formules.html` ? Vérifié : `cartes-formules.js` doit être vérifié, en tout cas Ch3 `chapitre3.js` ne l’énonce pas !).
- **C. Exemples** : `L40`, `L49`, `L62`, `L77`, `L88-90`. Exemples propres (hors décalage Python/binomiale).
- **D. Mémorisation** : `L107-154`. **Tutoiement `mastery` (`L141` : `Revois`)**.
- **E. Vérification / QCM** : `L96-105` (8 QCM). Exactes sur $E(X), V(X), F(x)$, 0 question sur Python ni sur les couples $(X, Y)$.
- **Verdict chapitre** : **Hors-sujet Python (`L85-93`) anticipant la binomiale de Ch4, oubli complet de $V(aX+b)$ et des couples $(X, Y)$.**

### Chapitre 4 — Lois discrètes usuelles (`server/content/probabilites/chapitre4.js:1-146`)
- **A. Intro** : `L16-26`. Très claire.
- **B. Explication** : `L30-84`. Bernoulli $B(p)$, Binomiale $B(n,p)$, Poisson $\mathcal{P}(\lambda)$ et choix selon contexte + adaptation de $\lambda$ à l’intervalle de temps (`L75-77`). Pas de mention de l’approximation binomiale → Poisson (ou normale).
- **C. Exemples** : `L40`, `L50`, `L64`, `L78`. Propres et exacts ($P(X=1)=0,2707$ pour $\lambda=2$).
- **D. Mémorisation** : `L98-145`. **Tutoiement `mastery` (`L132` : `Revois`)**.
- **E. Vérification / QCM** : `L87-96` (8 QCM). **`C4Q1` (`L88`) comporte un distracteur trivial** (`aucune issue` pour une épreuve de Bernoulli).
- **Verdict chapitre** : **Très bien structuré dans l’ensemble.**

### Chapitre 5 — Variables aléatoires continues (`server/content/probabilites/chapitre5.js:1-158`)
- **A. Intro** : `L16-26`. Bonne transition discret → continu.
- **B. Explication** : `L30-96`.
  - Densité $f$, $F(x) = \int_{-\infty}^x f(t)\,dt$, $P(X=x)=0$, loi uniforme $[a,b]$, loi exponentielle $\mathcal{E}(\lambda)$, loi normale $N(\mu,\sigma)$, standardisation $Z=(X-\mu)/\sigma$, symétrie $\Phi(-z)=1-\Phi(z)$ et lecture de table.
  - **Insertion utile mais isolée (`L84-86`)** : encart `'Pour aller plus loin : Comprendre et calculer une intégrale de densité'` — explique les primitives de $c$, $x$, $x^2$, $\lambda e^{-\lambda x}$, mais **aucun exercice du chapitre 5 ni aucun QCM ne fait calculer d’intégrale de densité ni de $E(X) = \int x f(x)\,dx$ / $V(X)$** (alors que c’est au cœur de `Prépa_Cours_VAContinues.pdf` pp. 3–4 et `TD_1-6.pdf` Ex 24!).
  - **Rupture « Labo Python appliqué » (`L88-96`)** : encore un bloc Python (`from math import erf, sqrt`) non pratiqué et non évalué.
  - **Omission de la table normale** : `L73-81` apprend à lire la table $\Phi(z)$, mais **aucune table (même abrégée) n’est fournie** dans le chapitre ni dans `formules.html` !
- **C. Exemples** : `L50`, `L65`, `L79`, `L91-93`. Billets propres et exacts (`\Phi(1,96)=0,9750`, `P(-1 \le Z \le 2) = 0,8185`).
- **D. Mémorisation** : `L110-157`. **Tutoiement `mastery` (`L144` : `Revois`)**.
- **E. Vérification / QCM** : `L99-108` (8 QCM). Bonnes questions.
- **Verdict chapitre** : **Bon contenu de synthèse, mais section Python orpheline (`L88-96`), pas de table normale embarquée, et aucun exercice d’intégration.**

### Chapitre 6 — Convergence et théorèmes limites (`server/content/probabilites/chapitre6.js:1-156`)
- **A. Intro** : `L16-26`. Excellente motivation (pourquoi les statistiques fonctionnent).
- **B. Explication** : `L30-94`.
  - Markov $P(X \ge a) \le E(X)/a$, Bienaymé-Tchebychev $P(|X - E(X)| \ge \varepsilon) \le V(X)/\varepsilon^2$, LGN ($E(\overline{X}_n)=\mu, V(\overline{X}_n)=\sigma^2/n$), TCL ($Z_n = \frac{S_n - n\mu}{\sigma\sqrt{n}} \to \mathcal{N}(0,1)$).
  - **Manque explicite pour `pb2-c6-e2` Q4** : le passage au complément pour minorer $\mathbb{P}(|X - E(X)| < \varepsilon) \ge 1 - V(X)/\varepsilon^2$ n’est pas formulé dans la leçon.
  - **Manque pour `pb2-c6-e3` Q4** : le cours formule $\mathbb{V}(\overline{X}_n) = \sigma^2/n$ mais ne présente pas explicitement son écriture en **écart-type d’une fréquence d’échantillon** $\sigma(F) = \sigma/\sqrt{n}$ (pourtant rappelée dans l’énoncé de `pb2-c6-e3`).
  - **Rupture « Labo Python appliqué » (`L86-94`)** : simulation Monte-Carlo de $\pi$ et de dés avec `import random` non pratiquée et non exécutable dans ce cours.
- **C. Exemples** : `L36`, `L50`, `L65`, `L78`, `L89-91`. Exactes (noter l’exemple pédagogique à `L50` où la borne Tchebychev vaut `1,0000` pour illustrer le piège de la borne triviale).
- **D. Mémorisation** : `L108-155`. **Coquille `vous approximes` à `L144`** (`vous standardisez puis approximes`) et **tutoiement `L142` (`Revois`)**.
- **E. Vérification / QCM** : `L97-106` (8 QCM). Exactes.
- **Verdict chapitre** : **Conceptuellement bon, mais section Python orpheline (`L86-94`) et coquille `approximes` (`L144`).**

---
