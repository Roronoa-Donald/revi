# Audit du cours : b1-git — Git B1 — versionner, brancher, collaborer (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-git`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

| Ch. | Titre | Notions clés | Cohérence |
|---:|---|---|---|
| 1 | Créer un dépôt : init, config, status | Pourquoi versionner, `git init` vs `clone`, `user.name`/`user.email` (`--global`/local), 3 espaces, `git status` | Bonne introduction Git, mais rupture immédiate côté exercices (`gt-c1-e1`..`e3` exigent Bash + `declare -A`). |
| 2 | Index et commits : add, reset, commit | `git add` (`.` / `-A` / `-u`), `git reset HEAD`, `git rm --cached`, `git commit`, `--amend`, message ≤ 50 car. | Logique ; toutefois la leçon simplifie à tort « après un commit, l’index se vide » (`chapitres-1-3.js:291`). |
| 3 | Historique et annulations : log, reset, revert | `git log --oneline`, `diff` / `--cached`, `reset --soft/--mixed/--hard`, `HEAD~n`, `git revert` | Pertinent ; `gt-c3-e3` introduit `--no-edit` sans l’avoir enseigné dans la leçon. |
| 4 | Branches : isoler, fusionner, supprimer | `branch`, `checkout -b`, `merge` (fast-forward vs `--no-ff`), conflits, `--abort`, `--ours`/`--theirs` | Bon enchaînement ; interprétation approximative de `--ours`/`--theirs` comme « ancienne » / « nouvelle » (`chapitres-4-6.js:114`). |
| 5 | Dépôt distant : clone, push, pull, fetch | `remote add`, `origin`, `push -u`, rejet non-FF, `fetch` vs `pull`, `--rebase=preserve`, résolution conflit distant | Bon alignement avec TP2/TP4, mais `git pull --rebase=preserve` est obsolète (retiré de Git moderne). |
| 6 | Stash, gitignore et publication | `git stash` / `pop`, `.gitignore`, `ls-files --ignored`, `git archive`, GitHub Pages | Bonne clôture pratique ; l’exercice `gt-c6-e3` dérive vers `dd`/`truncate`/`tar`/`wc -c` et présente une incohérence de `.gitignore`. |

**Ruptures majeures de progression** :
1. **Rupture transversale Bash vs Git (Ch. 1 → Ch. 6)** : la progression Git est logique pour un B1, mais **aucun chapitre** n’enseigne la programmation Bash nécessaire pour réussir les 18 exercices obligatoires (le seul encadré d’aide en Ch. 1, `chapitres-1-3.js:119`, redirige l’élève vers `/b1-linux/`, où Bash n’est formellement enseigné qu’au chapitre 6 !).
2. **Saut de complexité Ch. 1** : dès `gt-c1-e3`, le starter impose `declare -A etat modification` (tableaux associatifs Bash), une construction avancée jamais montrée en `b1-git` (et même jamais enseignée dans `b1-linux`).

---
