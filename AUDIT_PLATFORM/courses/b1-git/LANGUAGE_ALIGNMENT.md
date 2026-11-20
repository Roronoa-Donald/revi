# Audit du cours : b1-git — Git B1 — versionner, brancher, collaborer (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-git`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| `git init`, `git config`, `git status` | Oui (Ch. 1) | Oui | Oui (`gestion_taches`) | Oui (`gt-c1-e1..e2`) | Oui (QCM Ch. 1, Examen) | `shell` (Bash simulé en `e1`, vrai Git en `e2`) |
| `git add` (`.`, `-A`, `-u`), `reset HEAD`, `rm --cached` | Oui (Ch. 2) | Oui | Oui | Oui (`gt-c2-e1..e2`) | Oui (QCM Ch. 2, Examen) | `shell` (vrai Git) |
| Convention commit ≤ 50 car. | Oui (Ch. 2) | Oui | Oui | Oui (`gt-c2-e3`) | Non en QCM | `shell` + `LC_ALL=C` |
| `git log --oneline` / `--format=%s`, `diff --cached`, `reset`, `revert` | Oui (Ch. 3) | Partiel (`%s`, `--no-edit` absents) | Oui | Oui (`gt-c3-e1..e3`) | Oui (QCM Ch. 3, Examen) | `shell` (vrai Git) |
| Branches, `checkout -b`, `merge` (FF, `--no-ff`), conflits | Oui (Ch. 4) | Oui (`--ours`/`--theirs` simplifié) | Oui | Oui (`gt-c4-e1..e3`) | Oui (QCM Ch. 4, Examen) | `shell` (vrai Git) |
| `clone`, `remote`, `push`, `pull`, `fetch` | Oui (Ch. 5) | Oui (`--rebase=preserve` obsolète) | Oui | Oui (`gt-c5-e1..e3`) | Oui (QCM Ch. 5, Examen) | `shell` (vrai Git + `--bare`) |
| `git stash`, `.gitignore`, `git archive`, GitHub Pages | Oui (Ch. 6) | Oui | Oui | Oui (`gt-c6-e1..e3`) | Oui (QCM Ch. 6, Examen) | `shell` (`tar`, `wc -c`, `dd`/`printf`) |
| **Bash avancé** (`read -r op reste`, `${var%% *}`, `declare -A`, `< <(...)`, `mktemp`) | **Non** (1 encadré L117-119 renvoyant à `/b1-linux/`) | **Non** | Minimale | **Obligatoire partout (18/18)** | **Bloquant sur 100 % des exercices** | `shell` (Bash) |
| **Commandes Git internes** (`rev-list --count`, `status --porcelain`, `diff --cached --quiet`, `user.useConfigOnly`) | **Non** | **Non** | Uniquement dans `hints`/`starter` | Oui | Indirectement requises pour réussir | `shell` (Git CLI) |

**Explication des ruptures** : le cours veut enseigner Git à des débutants B1 mais utilise exclusivement un banc de test Bash par redirection d’entrée standard (`read -r n` + boucle d’opérations). Dès qu’un étudiant veut valider une compétence Git simple (`status`, `branch`, `commit`), il échoue s’il ne maîtrise pas la manipulation de chaînes Bash, les codes de retour silencieux (`>/dev/null 2>&1`) et les tableaux associatifs (`declare -A`). À l’inverse, `gt-c1-e1` et `gt-c1-e3` simulent Git en pur Bash sans jamais appeler `git`.

---
