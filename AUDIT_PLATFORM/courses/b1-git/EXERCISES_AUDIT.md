# Audit du cours : b1-git — Git B1 — versionner, brancher, collaborer (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-git`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/b1-git.js`)

| ID | Ch. | Niv. | Lang. | Titre | Type réel (Simulé vs Vrai Git) | Ex. / Tests | Solution passe | Anomalies majeures (12 critères) |
|---|---:|:---:|:---:|---|---|---:|:---:|---|
| `gt-c1-e1` | 1 | `n1` | `shell` | Journal du dépôt | **Simulé en Bash** | 1 / 5 | Oui | Ne lance jamais `git`; évalue du parsing Bash (`read -r op reste`) dès le 1er exercice |
| `gt-c1-e2` | 1 | `n1` | `shell` | Identité git config et refus de commit | Vrai Git temporaire | 1 / 5 | Oui | Vocabulaire trompeur (`SHA` = rang `0001`), prérequis `user.useConfigOnly` et `${reste%% *}` non enseignés |
| `gt-c1-e3` | 1 | `n2` | `shell` | git status classé | **Simulé en Bash** | 1 / 7 | Oui | Starter impose `declare -A` (associatif non enseigné) ; libellés sans accents (`modifies`/`indexes`) ; pas de vrai Git |
| `gt-c2-e1` | 2 | `n1` | `shell` | Cycle réel git add / git commit | Vrai Git temporaire | 1 / 4 | Oui | Indice 3 contient `$` non protégé → corrompu par KaTeX en HTML (`chapitre2.html`) ; `git diff --cached --quiet` non enseigné |
| `gt-c2-e2` | 2 | `n2` | `shell` | Retirer de l’index avec git reset HEAD | Vrai Git temporaire | 1 / 4 | Oui | Prérequis `git diff --cached --quiet` et `git status --porcelain` non enseignés ; libellés `indexé`/`non indexé` |
| `gt-c2-e3` | 2 | `n3` | `shell` | Messages de commit disciplinés et commit réel | Vrai Git temporaire | 1 / 4 | Oui | Starter force `LC_ALL=C` (`[[:upper:]]` rejette `É`, `À`) ; indices `hints[0]` corrompus par KaTeX `$ ... $` |
| `gt-c3-e1` | 3 | `n1` | `shell` | git log --format=%s réel | Vrai Git temporaire | 1 / 4 | Oui | Indice mentionne `--format=%s` non détaillé dans le cours Ch. 3 |
| `gt-c3-e2` | 3 | `n2` | `shell` | git reset --soft / --mixed / --hard réel | Vrai Git temporaire | 1 / 6 | Oui | `hints[2]` avec `$a HEAD~$option` et `$(($...$))` cassés par KaTeX (`chapitre3.html`) |
| `gt-c3-e3` | 3 | `n3` | `shell` | git revert --no-edit : annuler avec trace | Vrai Git temporaire | 1 / 3 | Oui | Exige `git revert --no-edit` et `HEAD~$k`, options Bash/Git peu préparées en Ch. 3 |
| `gt-c4-e1` | 4 | `n1` | `shell` | git branch et git checkout réels | Vrai Git temporaire | 1 / 4 | Oui | Requiert parsing `git branch` (`grep '*'`, suppression astérisque) non trivial en B1 |
| `gt-c4-e2` | 4 | `n2` | `shell` | Commits par branche avec git rev-list | Vrai Git temporaire | 1 / 5 | Oui | **Piège caché `bilan` implicite** : `tests[4]` omet `bilan`, solution ignore `bilan` dans la boucle |
| `gt-c4-e3` | 4 | `n3` | `shell` | git merge réel et détection de conflit | Vrai Git temporaire | 1 / 4 | Oui | `hints[0..2]` contiennent des paires `$` cassées par KaTeX (`chapitre4.html`) |
| `gt-c5-e1` | 5 | `n2` | `shell` | git push refusé puis git pull sur un vrai distant | Vrai Git temporaire | 1 / 4 | Oui | **6 paires `$...$` hors `<code>` dans `chapitre5.html`**, indices corrompus par KaTeX ; `git --bare` / `git -C` non enseignés |
| `gt-c5-e2` | 5 | `n2` | `shell` | git clone d’un vrai dépôt distant | Vrai Git temporaire | 1 / 4 | Oui | Git émet `warning: You appear to have cloned an empty repository.` sur stderr lors du test ; indices `$` cassés par KaTeX |
| `gt-c5-e3` | 5 | `n3` | `shell` | git fetch origin vs origin/main vs main | Vrai Git temporaire | 1 / 4 | Oui | Dépend de `git rev-list --count` et de 2 dépôts locaux + 1 nu créés en Bash ; indices `$` cassés par KaTeX |
| `gt-c6-e1` | 6 | `n1` | `shell` | git stash push et git stash pop réels | Vrai Git temporaire | 1 / 4 | Oui | Nécessite `git stash pop -q` / suppression stderr pour éviter fuite de trace git |
| `gt-c6-e2` | 6 | `n2` | `shell` | .gitignore réel et filtrage de git add | Vrai Git temporaire | 1 / 4 | Oui | Indices `$` cassés par KaTeX (`chapitre6.html`) ; `tests[3]` mélange `bin/` et `binard` (bon piège mais parsing `mkdir -p "$(dirname)"` non trivial) |
| `gt-c6-e3` | 6 | `n3` | `shell` | git archive : exporter une livraison propre | Vrai Git temporaire | 1 / 3 | Oui | Starter crée `.gitignore` sans le commiter ; contradiction `brief` (`dd`/`truncate`) vs `hints` (`printf`/`head -c`) ; solution utilise `< <(tar -tf ...)` + KaTeX `$` |

*(Vérification exécutée en session : les 18 solutions `b1-git` passent 100 % de leurs exemples et tests cachés sous `/bin/bash`, avec `warning: You appear to have cloned an empty repository.` sur `stderr` pour `gt-c5-e2`.)*

### Analyse détaillée des exercices problématiques (12 critères)

1. **`gt-c1-e1` — Journal du dépôt (`server/exercises/b1-git.js:17-80`)**
   - **Brief** : `Le script lit n opérations : init nom ... config cle valeur ... status.`
   - **Starter** : `read -r n\nfor ((i=0; i<n; i++)); do\n  read -r op reste\n  # À compléter...`
   - **Problèmes (Préparation, Format, Pertinence)** : Bien que titré comme exercice Git d’introduction (`n1`), **aucune commande Git n’est exécutée**. L’apprenant écrit un simulateur d’automate à états en Bash (`case "$op"`, booléens `has_name`, `has_email`, `${reste%% *}`), compétence non enseignée en Ch. 1.

2. **`gt-c1-e2` — Identité git config et refus de commit (`server/exercises/b1-git.js:81-151`)**
   - **Brief** : `Si git commit réussit, affichez [main SHA] msg avec le rang du commit réel sur 4 chiffres (0001, 0002…) ; sinon affichez erreur : identité manquante.`
   - **Starter** : `git init -q -b main\ngit config user.useConfigOnly true\n...`
   - **Problèmes (Consigne/Terminologie, Préparation)** : Appeler `SHA` un simple compteur `0001` crée une confusion conceptuelle grave juste après avoir défini le hash SHA-1 dans la leçon (`chapitres-1-3.js`). De plus, `user.useConfigOnly` et `git rev-list --count HEAD` (indice 3) ne sont pas enseignés dans le chapitre 1.

3. **`gt-c1-e3` — git status classé (`server/exercises/b1-git.js:152-235`)**
   - **Brief** : `Le status affiche trois lignes : non suivis : K, modifies : K, indexes : K... Ce modèle ne représente ni les commits ni les suppressions.`
   - **Starter** : `read -r nombre\ndeclare -A etat modification\n...`
   - **Problèmes (Préparation, Orthographe/Incohérence, Pertinence)** : Exige dès le chapitre 1 (`n2`) des **tableaux associatifs Bash (`declare -A`)** jamais introduits dans le cours ni même dans `b1-linux`. Supprime les accents dans les sorties exigées (`modifies`, `indexes`), en contradiction avec `gt-c2-e2` (`indexé` / `non indexé`) et `gt-c3-e2` (`copie : modifiée`). Ne lance aucune commande `git`.

4. **`gt-c2-e3` — Messages de commit disciplinés (`server/exercises/b1-git.js:376-445`)**
   - **Starter** : `export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null LC_ALL=C`
   - **Hints** : `"Premier caractère : ${ligne:0:1} testé contre [[:upper:]] ; longueur : ${#ligne} ; dernier caractère : ${ligne: -1}."`
   - **Problèmes (Rendu KaTeX, Contraintes i18n)** :
     - Dans `b1-git/chapitres/chapitre2.html`, la paire `$ ... $` présente dans `hints[0]` (`${ligne:0:1} ... ${#ligne}` hors `<code>`) déclenche le moteur auto-render KaTeX (`ignoredTags` n’inclut pas `<li>` ni `<p>`), transformant l’indice Bash en équation mathématique illisible.
     - `LC_ALL=C` dans le starter fait échouer `[[:upper:]]` sur toute majuscule accentuée française (`Écrire`, `À propos`), même si les 4 tests actuels utilisent uniquement de l’ASCII (`Byyyyy...`, `Ecrit`).

5. **`gt-c4-e2` — Commits par branche avec git rev-list (`server/exercises/b1-git.js:738-810`)**
   - **Brief** : `...le script lit n opérations : branch nom ..., checkout nom ..., commit ..., ou bilan. À la fin des opérations, affichez pour chaque branche (dans l’ordre de création, en commençant par main) nom : K...`
   - **Tests** : `tests[4]` (`label: "Bilan final implicite"`, `stdin: "3\ncommit\nbranch autre\ncommit\n"`, `expected: "main : 2\nautre : 1"`).
   - **Problèmes (Consigne vs Tests, Correction)** : L’énoncé présente `bilan` comme une opération explicite au même titre que `branch`, `checkout`, `commit` (et tous les autres cas incluent `bilan` en dernière instruction). Un apprenant qui affiche le bilan uniquement sur `case "$op" in bilan)` échoue au 5e test caché qui omet `bilan` ! La solution contourne le problème en ignorant complètement `bilan` dans la boucle et en affichant systématiquement après `done`.

6. **`gt-c6-e3` — git archive : exporter une livraison propre (`server/exercises/b1-git.js:1327-1411`)**
   - **Brief** : `...créez chaque fichier avec la taille exacte demandée (dd ou truncate), tentez git add "$nom"...`
   - **Starter** : `printf '*.o\nbuild/\n' > .gitignore` (fichier `.gitignore` créé mais **non commité** avant la boucle).
   - **Hints** : `printf '%*s' "$taille" '' > "$nom"` ou `head -c "$taille" /dev/zero > "$nom"` (contredit `dd`/`truncate` du `brief`), puis `parcourez tar -tf "$WORK/release.tar" | sort (en ignorant les répertoires terminant par /) et additionnez wc -c < "$f"`.
   - **Problèmes (Consigne/Indices, Fragilité starter, Complexité)** :
     - Un étudiant qui exécute `git add .` au lieu de `git add "$nom"` inclut `.gitignore` dans le commit et échoue aux tests (`fichiers : 4` au lieu de `3`).
     - Contradiction entre l’énoncé (`dd` ou `truncate`) et l’indice 1 (`printf` / `head -c`), l’indice soulignant lui-même que `dd`/`/dev/zero` peut gêner Git si mal employé.
     - La solution recourt à `< <(tar -tf ...)` (substitution de processus Bash avancée) et calcule `wc -c` sur le disque et non dans l’archive.
     - Les `hints` contiennent 4 collisions KaTeX `$ ... $` hors `<code>` dans `b1-git/chapitres/chapitre6.html`.

7. **Collisions KaTeX `$ ... $` transversales (`chapitre2.html` à `chapitre6.html`)** :
   - Vérification HTML sur `b1-git/` : **14 paires `$ ... $` hors `<code>/<pre>`** dans les `<details class="lab__hints">` des chapitres 2 (`2`), 3 (`1`), 4 (`1`), 5 (`6`) et 6 (`4`), notamment sur `gt-c2-e1`, `gt-c2-e3`, `gt-c3-e2`, `gt-c4-e3`, `gt-c5-e1`, `gt-c5-e2`, `gt-c6-e2`, `gt-c6-e3`.

---
