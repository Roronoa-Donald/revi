# Audit du cours : `b3-github` — Git & GitHub B3 (B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-github`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/b3-github/chapitre1.js` à `chapitre6.js`)

| ID | Ch. | Niv. | Langage | Titre | Tests | Exécution `/bin/bash` local | Exécution API sans Piston | Starter vide | Anomalies détectées |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| `gh3-c1-e1` | 1 | `n1` | `shell` | Calculateur de hachage SHA-1 d’objet Git (Plomberie git hash-object) | 6 | PASS (6/6) | **FAIL (503)** | Rejeté (0/6) | Piège UTF-8 en Bash : `${#content}` compte les caractères sauf si `export LC_ALL=C` est forcé ! |
| `gh3-c1-e2` | 1 | `n2` | `shell` | Parseur d’arbre Git et inspection de hiérarchie (git ls-tree) | 6 | PASS (6/6) | **FAIL (503)** | Rejeté (0/6) | Parseur de lignes `ENTRY mode=...` sans exécuter `git ls-tree` |
| `gh3-c1-e3` | 1 | `n3` | `shell` | Résolveur de références symboliques & pointeur HEAD (git rev-parse) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | Détection de graphe cyclique sur `REF name=...` en Bash associatif |
| `gh3-c2-e1` | 2 | `n1` | `shell` | Détecteur de stratégie de fusion : Fast-Forward vs 3-Way Merge | 6 | PASS (6/6) | **FAIL (503)** | Rejeté (0/6) | **Complexité Bash disproportionnée (`n1` !)** : calcul complet du LCA d'un DAG avec BFS et `local -n` en Bash ! |
| `gh3-c2-e2` | 2 | `n2` | `shell` | Simulateur de Rebase Interactif (git rebase -i) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | Simule `TODO action=pick\|squash...` en tableaux Bash |
| `gh3-c2-e3` | 2 | `n3` | `shell` | Moteur de résolution de conflits à 3 voies (Base, Ours, Theirs) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | Parseur regex `LINE idx=... base=... ours=... theirs=...` |
| `gh3-c3-e1` | 3 | `n1` | `shell` | Explorateur de Reflog et récupération de commits orphelins (Dangling Commits) | 6 | PASS (6/6) | **FAIL (503)** | Rejeté (0/6) | Parseur `ACTIVE_BRANCH` / `REFLOG_ENTRY` en Bash |
| `gh3-c3-e2` | 3 | `n2` | `shell` | Détecteur de régression dichotomique automatique (git bisect) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | Implémentation manuelle d'une recherche dichotomique en Bash |
| `gh3-c3-e3` | 3 | `n3` | `shell` | Gestionnaire de pile de remisage (git stash LIFO stack) | 6 | PASS (6/6) | **FAIL (503)** | Rejeté (0/6) | Manipulation de tableaux Bash indexés avec renumérotation après `drop` |
| `gh3-c4-e1` | 4 | `n1` | `shell` | Validateur de conformité de workflow de branches (Git Flow vs GitHub Flow) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | RAS sur la logique (règles de branches claires) |
| `gh3-c4-e2` | 4 | `n2` | `shell` | Contrôleur de règles de protection de branches (Branch Protection Rules) | 6 | PASS (6/6) | **FAIL (503)** | Rejeté (0/6) | RAS sur la logique |
| `gh3-c4-e3` | 4 | `n3` | `shell` | Analyseur sémantique de commits selon Conventional Commits | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | Validation regex Bash de Conventional Commits |
| `gh3-c5-e1` | 5 | `n1` | `shell` | Validateur de structure de workflow GitHub Actions | 6 | PASS (6/6) | **FAIL (503)** | Rejeté (0/6) | Parseur d'un format ad hoc `NAME=` / `TRIGGERS=` / `JOB id=...` |
| `gh3-c5-e2` | 5 | `n2` | `shell` | Générateur et évaluateur de matrice de build (strategy: matrix) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | Produit cartésien double boucle en Bash |
| `gh3-c5-e3` | 5 | `n3` | `shell` | Détecteur d’injections de commandes et fuites de secrets dans les Actions | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | Regex Bash complexe pour détecter `${{ github.event... }}` |
| `gh3-c6-e1` | 6 | `n1` | `shell` | Simulateur de Git LFS (Large File Storage) et génération de pointeurs | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | Génération de pointeur LFS v1 en Bash |
| `gh3-c6-e2` | 6 | `n2` | `shell` | Validateur de Hook Git pre-commit (Détection de secrets & conflits) | 7 | PASS (7/7) | **FAIL (503)** | Rejeté (0/7) | Détection regex `AKIA[0-9A-Z]{16,}` et `ghp_[0-9A-Za-z]{20,}` |
| `gh3-c6-e3` | 6 | `n3` | `shell` | Purge médico-légale de secrets dans l’historique (git-filter-repo) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | Propagation de réécriture sur un DAG de commits en Bash |

### Zoom sur l'inadéquation du Bash pur pour simuler des algorithmes de graphes Git (`gh3-c2-e1`, `gh3-c6-e3`, `gh3-c1-e1`)
1. **`gh3-c2-e1` (classé niveau `n1` !)** : Pour déterminer si une fusion est `FAST_FORWARD`, `THREE_WAY_MERGE`, `ALREADY_UP_TO_DATE` ou `NO_COMMON_ANCESTOR` et afficher toutes les meilleures bases communes (`lca=A,B`), la solution (`server/exercises/b3-github/chapitre2.js:35-56`) fait75 lignes de Bash avancé utilisant des références nommées (`local -n result=$2`), un parcours en largeur (BFS) sur tableaux associatifs et un filtrage quadratique des ancêtres communs dominés ! Demander d'écrire un algorithme de *Lowest Common Ancestor* sur un DAG en Bash pur au niveau `n1` (au lieu d'utiliser de vraies commandes `git merge-base --all` ou Python) évalue la virtuosité en scripting Bash et non la maîtrise de Git.
2. **`gh3-c1-e1`** : Le test 1 envoie `OBJECT type=blob content=é` et attend `size=2` (taille en octets UTF-8). En Bash, dans une locale UTF-8 standard, `${#content}` renvoie `1` (nombre de caractères) et non `2` ! La solution officielle ne passe que parce qu'elle force `export LC_ALL=C` en tête de script (`chapitre1.js:48`), astuce non mentionnée dans l'énoncé ni dans les indices (`wc -c` ou `printf %s "$content" | wc -c` étant la méthode standard).

---
