# Audit du cours : `b3-etude-quantitative` — Étude Quantitative & Qualitative B3 (B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-etude-quantitative`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Fondements Épistémologiques & Cadrage Méthodologique de Recherche (`server/content/b3-etude-quantitative/chapitre1.js`, 280 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Exposé très clair illustré par des cas IT concrets (adoption DevOps, migration infonuagique, absentéisme en ESN). Distinction rigoureuse entre population cible, base de sondage et unité d'échantillonnage.
- **Audit QCM Ch.1** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)** strict et ex-aequo.
- **Audit KaTeX / Mastery** : 9 expressions `$ ... $` valides (`$H_1, H_0$`, `$\rightarrow$`) ; 0 corruption regex `mastery`.

### Chapitre 2 — Théorie de l’Échantillonnage, Méthodes Aléatoires & Quotas (`server/content/b3-etude-quantitative/chapitre2.js`, 284 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 6 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Démonstration pas à pas de la formule de Cochran ($n_0 = 384,16 \approx 385$ pour $z=1,96, p=0,5, e=5\%$) et de la correction pour population finie (FPC) lorsque $n_0/N > 5\%$.
- **Audit QCM Ch.2** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.
- **Audit KaTeX / Mastery** : 35 formules mathématiques LaTeX propres ; 0 corruption regex `mastery`.

### Chapitre 3 — Collecte Quantitative : Conception de Questionnaires & Échelles de Mesure (`server/content/b3-etude-quantitative/chapitre3.js`, 301 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Excellente mise en situation des biais cognitifs et de formulation (effet de halo, acquiescement, double détente) avec exemples avant/après correction et formules de moyenne pondérée sur échelle de Likert.
- **Audit QCM Ch.3** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

### Chapitre 4 — Collecte Qualitative : Entretiens, Focus Groups & Observation (`server/content/b3-etude-quantitative/chapitre4.js`, 283 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 5 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Formalise très bien le guide d'entretien semi-directif, le principe de saturation théorique de Glaser & Strauss, la régulation du temps de parole en Focus Group (seuil de dominance à 35 %) et le calcul du coefficient $\kappa$ de Cohen.
- **Audit QCM Ch.4** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

### Chapitre 5 — Analyse Statistique Descriptive & Inférentielle (Tests d’Hypothèses) (`server/content/b3-etude-quantitative/chapitre5.js`, 296 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Exemples numériques complets et vérifiables à la main pour le test d'indépendance du $\chi^2$ sur tableau de contingence $2 \times 2$ (seuil critique $3,84$ à $1\text{ ddl}$, condition de Cochran $E_{ij} \ge 5$) et le coefficient $r$ de Pearson.
- **Audit QCM Ch.5** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

### Chapitre 6 — Analyse Qualitative de Contenu, Synthèse & Rédaction du Mémoire Professionnel (`server/content/b3-etude-quantitative/chapitre6.js`, 280 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Relie la méthode d'analyse thématique de Laurence Bardin et l'indice de Jaccard $J(A,B) = \frac{N_{AB}}{N_A + N_B - N_{AB}}$ aux exigences de rédaction du mémoire professionnel de fin d'études (CDP Sup).
- **Audit QCM Ch.6** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

---
