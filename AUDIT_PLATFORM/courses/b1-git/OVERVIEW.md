# Audit du cours : b1-git — Git B1 — versionner, brancher, collaborer (B1)
> **Navigation Cours `b1-git`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-git` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **30/48 (62.5 % strict)**, **35/48 (72.9 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **25** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (shell: 18) totalisant **78** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `shell` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant & titre** : `b1-git` — « Git B1 — versionner, brancher, collaborer » (`server/content/b1-git.js:37`).
- **Niveau & mode** : `B1`, mode **généré** (`server/content/*.js` → `scripts/generate-courses.js` → `b1-git/**/*.html`).
- **Domaine & langage d’exercice** : Gestion de versions distribuée (**Git**) pratiquée via **Bash (`shell`)** dans Monaco Editor + exécuteur serveur (`server/exercises/b1-git.js`).
- **Volumétrie vérifiée** :
  - 6 chapitres (`chapitre1.html` à `chapitre6.html`), 13 pages HTML générées (`index.html`, `sommaire.html`, `chapitre1..6.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`, `atelier.html`).
  - **48 QCM de chapitres** (8 QCM × 6 chapitres, 3 options chacun) + **10 QCM d’examen sécurisés** (`data-mastery="1" data-secure="1"`, corrigés côté serveur via `/api/qcm` à partir de `server/content/b1-git/pages.js:464-473`).
  - **25 cartes de révision** (`cartes.html`).
  - **18 exercices codés** (`gt-c1-e1` à `gt-c6-e3`, 3 par chapitre, niveaux `n1` à `n3`, tous en langage `shell`) + 2 examens blancs (8 exercices) + 3 blocs d’exercices supplémentaires et 1 projet intégrateur (« Simulation de dépôt de binôme ») dans `exercices/exercices.html`.
- **Prérequis déclarés vs réels** :
  - *Déclarés* : débutant B1 IT (un encadré de Ch. 1 renvoyant brièvement vers `/b1-linux/` pour la syntaxe Bash).
  - *Réels* : maîtrise opérationnelle de **Bash** dès l’exercice 1 (`read -r n`, boucles `for ((i=0; i<n; i++))`, découpage de chaînes `${reste%% *}` / `${reste#* }` / `${ligne:0:1}`, tableaux indexés et associatifs `declare -A`, substitutions de processus `< <(...)`, `mktemp -d`, `trap`, dépôts nus `git init --bare`, sous-commandes Git avancées non enseignées dans le cours comme `git rev-list --count`, `git diff --cached --quiet`, `git status --porcelain`, `user.useConfigOnly`, `--no-edit`, `git -C`, `git --git-dir`).
- **Appréciation globale** : **Contenu théorique Git clair, structuré et fidèle aux TP B1 (TP1–TP5), mais gravement pénalisé par une rupture langage/compétence généralisée (Git évalué en scripts Bash complexes dès le Ch. 1), une corruption KaTeX `$ ... $` dans les indices HTML, des bugs dans le projet intégrateur et des incohérences d’énoncés/contraintes dans plusieurs exercices (`gt-c1-e1`, `gt-c1-e2`, `gt-c1-e3`, `gt-c2-e3`, `gt-c4-e2`, `gt-c6-e3`).**

---


---

## CONSTATS_PROVISOIRES

| ID | Gravité | Catégorie | Preuves exactes | Impact | Remédiation |
|---|---|---|---|---|---|
| `LANG-C04-01` | **CRITIQUE** | Rupture langage / prérequis | `server/exercises/b1-git.js:17-1411` (`18/18` exos en `shell` : `declare -A` en `gt-c1-e3`, `${reste%% *}`, `< <(...)` en `gt-c6-e3`) vs `server/content/b1-git/chapitres-1-3.js:117-119` (renvoie à `/b1-linux/`). | Un étudiant B1 débutant voulant apprendre Git est bloqué par la syntaxe Bash dès le chapitre 1 ; l’atelier évalue du scripting shell plutôt que des réflexes Git. | Fournir des squelettes où toute la boucle `read`/parsing Bash est déjà écrite (seules les commandes `git ...` restent à compléter) ou consacrer un vrai module d’introduction Bash ciblé. |
| `EXO-C04-01` | **ÉLEVÉE** | Rendu KaTeX corrompu dans les indices | `b1-git/chapitres/chapitre2.html` (`2` collisions), `chapitre3.html` (`1`), `chapitre4.html` (`1`), `chapitre5.html` (`6`), `chapitre6.html` (`4`) : ex. `hints[0]` de `gt-c2-e3` `${ligne:0:1} ... ${#ligne}`, `gt-c3-e2` `$a HEAD~$option`, `gt-c6-e3` `$taille ... $nom`. `<li>` hors `ignoredTags`. | Les indices affichés dans le navigateur sur les pages générées transforment le code Bash entre deux `$` en formules LaTeX cassées/illisibles. | Envelopper toutes les expressions `$var` des `hints` dans des balises `<code>...</code>` (ignorées par KaTeX) ou désactiver `$ ... $` dans `b1-git`. |
| `EXO-C04-02` | **ÉLEVÉE** | Projet intégrateur cassé & incomplet | `server/content/b1-git/pages.js:699-700, 726-758` : la spécification exige le comptage des `conflits détectés` (push refusé suivi direct d’un push sans pull) ; la solution l’omet et échoue si `commits_b == distant` après `pull` (`L743` `[ "$locaux" -gt "$distant" ]`). | Un élève qui suit le corrigé produit un rapport incomplet et un automate faux pour le binôme B. | Ajouter les variables d’état `refus_consecutif_a/b`, compter les conflits, et mettre à jour l’état local lors du `pull` ou suivre une table de commits propres (`avance_a/b`). |
| `EXO-C04-03` | **ÉLEVÉE** | Trap caché vs énoncé (`gt-c4-e2`) & `.gitignore` non commité (`gt-c6-e3`) | `server/exercises/b1-git.js:747-809` (`gt-c4-e2`: `brief` cite `bilan`, `tests[4]` l’omet) ; `server/exercises/b1-git.js:1327-1411` (`gt-c6-e3`: `.gitignore` non commité, `dd`/`truncate` vs `printf`/`head -c`). | Des solutions pourtant fidèles à la consigne échouent au dernier test caché (`Bilan final implicite`) ou si l’élève utilise `git add .` dans `gt-c6-e3`. | Ajouter `bilan` dans `gt-c4-e2` `tests[4]` (ou préciser explicitement « à la fin du flux » sans commande `bilan`) ; commiter `.gitignore` dans le starter de `gt-c6-e3` ou aligner `brief` et `hints`. |
| `EXO-C04-04` | **MOYENNE** | Exercices simulés sans Git + terminologie trompeuse | `gt-c1-e1` (`L17`), `gt-c1-e3` (`L152`, `modifies`/`indexes` sans accents vs `gt-c2-e2` `indexé`), `gt-c1-e2` (`L81`: `[main SHA]` = compteur `0001`), `gt-c2-e3` (`LC_ALL=C` rejette `É`, `À`). | Apprend de fausses représentations (« SHA » = numéro séquentiel) et fait travailler de la logique d’automate Bash au lieu du vrai CLI Git dès Ch. 1. | Exécuter de vrais `git init`/`git status` dans `gt-c1-e1` et `gt-c1-e3` ; remplacer `SHA` par `RANG` dans `gt-c1-e2` ; utiliser une locale UTF-8 dans `gt-c2-e3` si des libellés français sont testés. |
| `EXO-C04-05` | **MOYENNE** | Bug sous-chaîne & exercice hors-sujet dans `exercices.html` | `server/content/b1-git/pages.js:542-547` (`case "$connues" in *"$commande"*)`), `L577, 604-621` (tri des 3 plus gros fichiers sans lien avec Git), `gt-c5-e2` warning stderr dépôt vide. | Accepte des saisies invalides (`ad`, `pu`) dans Échauffement #1 et dévie de Git vers du tri de tableau Bash. | Remplacer le `case` par une correspondance par mot exact (`for cmd in $connues`) et remplacer l’exercice de tri de tailles par un exercice Git (ex. `git ls-files` / taille de blobs). |
| `PED-C04-01` | **MOYENNE** | Commande obsolète et imprécisions conceptuelles | `chapitres-4-6.js:257` (`git pull --rebase=preserve`, supprimé en Git 2.34+) ; `chapitres-1-3.js:291, 339` (« après un commit, l’index se vide ») ; `chapitres-4-6.js:114` (`--ours` = ancienne, `--theirs` = nouvelle). | `git pull --rebase=preserve` échoue sur tout poste moderne ; la définition d’index « vide » fausse la compréhension de `git diff --cached`. | Remplacer `--rebase=preserve` par `--rebase=merges` ; préciser « l’index rejoint l’état de `HEAD` (aucune modification en attente) » et clarifier `--ours` (branche courante) vs `--theirs` (branche entrante). |
| `PED-C04-02` | **FAIBLE** | Coquilles rédactionnelles & mélange tu/vous | `chapitres-1-3.js:69` (`Cloneer`), `L455` (`n génération`), `chapitres-4-6.js:387` (`du artisan`), tutoiement dans les grilles de maîtrise (`chapitres-1-3.js:170-173`, `chapitres-4-6.js:503`) vs vouvoiement du cours. | Dégrade la finition éditoriale sur un cours par ailleurs bien rédigé. | Corriger les 3 fautes d’orthographe/grammaire et uniformiser le vouvoiement dans les `bandrow`. |
| `SRC-C04-01` | **ÉLEVÉE** | Omission complète du projet `BiblioCampus` / VSCode / PR | `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Git/Projet Git-Github-vscode.docx` (410 §) vs `server/content/b1-git/`. | Toute la composante collaborative graphique (VSCode Git, Pull Requests, revues, workflow à 3 contributeurs) du syllabus B1 est absente du cours publié. | Ajouter un chapitre ou atelier dédié au workflow Pull Request / code review et aux manipulations Git courantes sous VSCode (ou documenter explicitement la réduction de périmètre). |
| `SRC-C04-02` | **FAIBLE** | Omissions secondaires de `git_quotidien.pdf` | `git_quotidien.pdf` : `cherry-pick`, `rebase -i`, `git clean`, `detached HEAD`. | Acceptables pour un B1 si assumées, mais `detached HEAD` survient fréquemment quand un étudiant fait `git checkout <SHA>`. | Ajouter un court encadré piège en Ch. 3 ou Ch. 4 sur le statut `HEAD detached` lors d’un `checkout` sur un hash. |
