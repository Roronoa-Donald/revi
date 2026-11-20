# Audit du cours : `b3-github` — Git & GitHub B3 (B3) — Audit de la Progression Pédagogique
> **Navigation Cours `b3-github`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT
- **Continuité B1 (`b1-git`) → B2 (pratique transversale projets) → B3 (`b3-github` & `b3-devops`)** :
  - En B1 (`b1-git`), l'étudiant apprend les commandes de porcelaine courantes (`git init`, `add`, `commit`, `status`, `log`, `branch`, `merge`, `clone`, `push`, `pull`).
  - En B3 (`b3-github`), le saut conceptuel et technique est parfaitement calibré pour de futurs ingénieurs logiciels et DevOps :
    - Ch.1 : Système de fichiers adressable par contenu (CAS), structure binaire des objets `<type> <taille>\0<contenu>` compressés par zlib dans `.git/objects/`, arbres de Merkle, plomberie (`git hash-object`, `git cat-file -p/-t/-s`, `git ls-tree`, `git rev-parse`), pointeur symbolique `HEAD` et état *Detached HEAD*.
    - Ch.2 : Topologie du graphe orienté acyclique (DAG), calcul du *Lowest Common Ancestor* (LCA), fusion *Fast-Forward* vs *3-Way Merge* (moteur ORT), réécriture d'historique par `git rebase -i` (`pick`, `reword`, `edit`, `squash`, `fixup`, `drop`), règle d'or du rebase et danger de `git push --force` vs `--force-with-lease`.
    - Ch.3 : Journal local de références `git reflog` (expiration à 90 jours / 30 jours pour les inaccessibles), sauvetage de *dangling commits* après `git reset --hard`, audit d'intégrité `git fsck`, recherche dichotomique en $\mathcal{O}(\log_2 N)$ avec `git bisect run`, et gestion de la pile LIFO `git stash`.
    - Ch.4 : Comparaison architecturale *Git Flow* vs *GitHub Flow* vs *Trunk-Based Development* (avec *Feature Flags*), gouvernance par *Branch Protection Rules* / *Rulesets* et `CODEOWNERS`, signature cryptographique GPG/SSH des commits, et norme *Conventional Commits 1.0.0* couplée à *SemVer 2.0.0*.
    - Ch.5 : Architecture des pipelines `.github/workflows/*.yml`, déclencheurs, jobs et runners, parallélisation par produit cartésien `strategy.matrix` (`include`/`exclude`, `fail-fast`), prévention des injections de commandes shell CWE-78 lors de l'interpolation `${{ github.event.pull_request.title }}` (passage obligatoire par `env:`), et durcissement des permissions du `GITHUB_TOKEN`.
    - Ch.6 : Déport des binaires volumineux via pointeurs textuels *Git LFS v1* (`oid sha256`, filtres `clean`/`smudge`), hooks clients (`pre-commit`, `commit-msg`) et serveurs (`pre-receive`), et purge médico-légale de secrets dans tout le DAG avec `git-filter-repo` suivie de la révocation immédiate des clés compromises.
- **Contrôle d'accès (`free`)** : `free: true` sur Ch.1 (`chapitre1.js:14`), `free: false` explicite sur Ch.2 à Ch.6.

---
