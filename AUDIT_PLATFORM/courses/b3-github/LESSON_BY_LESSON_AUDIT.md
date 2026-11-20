# Audit du cours : `b3-github` — Git & GitHub B3 (B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-github`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Modèle Objet Git & Arborescence Interne (`server/content/b3-github/chapitre1.js`, 312 lignes)
- **Structure** : 6 objectifs, 4 sections, 5 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Explication limpide de la différence entre un VCS delta par fichier (SVN) et le DAG d'instantanés de Git. Démonstration exacte de la formule de hachage `blob 11\0hello world` et des modes POSIX restreints de Git (`100644`, `100755`, `120000`, `040000`, `160000`).
- **Audit QCM Ch.1** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)** strict et ex-aequo.
- **Audit KaTeX / Mastery** : 0 collision `$ ... $` ; 0 corruption regex `mastery`.

### Chapitre 2 — Stratégies de Fusion Avancées & Rebase Interactif (`server/content/b3-github/chapitre2.js`, 270 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Formalise l'algorithme de fusion tridirectionnelle (*Base*, *Ours*, *Theirs*) qui explique pourquoi une modification unilatérale se résout automatiquement sans conflit tandis qu'une divergence bilatérale génère les marqueurs `<<<<<<<` / `=======` / `>>>>>>>`.
- **Audit QCM Ch.2** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

### Chapitre 3 — Diagnostic, Reflog & Sauvetage de Données (`server/content/b3-github/chapitre3.js`, 278 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Démonstration concrète du sauvetage d'une branche supprimée ou écrasée par `reset --hard` grâce à `HEAD@{n}`, distinction des codes de sortie de `git bisect run` (`0` = good, `1..127` hors `125` = bad, `125` = skip).
- **Audit QCM Ch.3** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.
- **Audit KaTeX / Mastery** : 2 formules LaTeX valides (`$N$`, `$\lceil \log_2(N) \rceil$`) ; 0 corruption regex `mastery`.

### Chapitre 4 — Workflows d’Équipe, Gouvernance & Protection de Branches (`server/content/b3-github/chapitre4.js`, 298 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Analyse comparative nuancée des workflows de branches, explication de l'alerte *Vigilant Mode* (`Verified` vs `Unverified`) et lien direct entre `fix:`/`feat:`/`BREAKING CHANGE:` (`!`) et les incréments `PATCH`/`MINOR`/`MAJOR` de SemVer.
- **Audit QCM Ch.4** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

### Chapitre 5 — Automatisation & CI/CD avec GitHub Actions (`server/content/b3-github/chapitre5.js`, 274 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Section 5.3 exemplaire sur la vulnérabilité d'injection de commande shell dans les blocs `run:` lorsqu'un workflow interpole directement `${{ github.event.issue.title }}` ou `${{ github.head_ref }}`, et sa remédiation par variable d'environnement intermédiaire `env:`. Aucune collision KaTeX avec les expressions `${{ ... }}` ni `$PR_TITLE`.
- **Audit QCM Ch.5** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

### Chapitre 6 — Administration Avancée, LFS, Hooks & Purge d’Historique (`server/content/b3-github/chapitre6.js`, 294 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Explique parfaitement l'effet domino de la réécriture de SHA-1 avec `git-filter-repo` sur tout le sous-graphe descendant et insiste sur le fait que la purge Git ne dispense jamais de révoquer immédiatement le secret exposé dans AWS/GitHub.
- **Audit QCM Ch.6** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

---
