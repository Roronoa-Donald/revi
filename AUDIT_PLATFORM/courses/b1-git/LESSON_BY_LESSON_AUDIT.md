# Audit du cours : b1-git — Git B1 — versionner, brancher, collaborer (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-git`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Créer un dépôt : init, config, status (`server/content/b1-git/chapitres-1-3.js:16-184`)
- **A. Intro & objectifs** : Mise en situation concrète (`gestion_taches`), objectifs clairs (init vs clone, identité, 3 espaces).
- **B. Explication** : Claire et accessible. **Défauts** : coquille typographique `« Cloneer, c'est hériter »` (`chapitres-1-3.js:69`) ; l’encadré technique `L117-119` tente de résumer en 4 lignes toute l’algorithmique Bash nécessaire aux exercices.
- **C. Exemples** : Pertinents (`git init`, `git config --global`, `git status` sur `gestion_taches`).
- **D. Mémorisation** : Encadrés pièges/mémo utiles ; toutefois la bande de maîtrise finale tutoie (`« passe au chapitre 2 »`) alors que le cours vouvoie.
- **E. Vérification / QCM** : 8 QCM exacts (`L125-132`), sans erreur factuelle ni doublon.

### Chapitre 2 — Index et commits : add, reset, commit (`chapitres-1-3.js:186-342`)
- **A. Intro & objectifs** : Bien posés autour de la zone d’index (staging).
- **B. Explication** : Tableaux `git add .` / `-A` / `-u` exacts (corrigent le support ENSICAEN ancien). **Imprécision technique** : le QCM q8 (`L291`) et son explication affirment `"Après un commit, l'index est… vide"` (`L339`), alors qu’en réalité l’index contient l’instantané du `HEAD` nouvellement commité (il n’y a plus de *différence* index↔HEAD, d’où `nothing to commit`, mais l’index n’est pas vide — confusion fréquente chez les débutants).
- **C. Exemples** : Brefs mais exacts sur `git reset HEAD` et `git rm --cached`.
- **D. Mémorisation** : Bon récapitulatif ; tutoiement résiduel dans la grille de maîtrise.
- **E. Vérification / QCM** : 8 QCM (`L284-291`) cohérents avec la leçon ; q8 véhicule l’approximation « index vide ».

### Chapitre 3 — Historique et annulations : log, reset, revert (`chapitres-1-3.js:344-499`)
- **A. Intro & objectifs** : Clairs (observer l’historique, choisir entre `reset` et `revert`).
- **B. Explication** : Distinction `--soft` / `--mixed` / `--hard` bien structurée. **Coquille grammaticale** : `"HEAD~n compte n génération"` sans `-s` (`chapitres-1-3.js:455`). **Omission** : `git log --format=%s` et `git revert --no-edit` (exigés en `gt-c3-e1` et `gt-c3-e3`) ne sont pas explicités dans le corps du chapitre.
- **C. Exemples** : Bons schémas d’impact sur les 3 espaces.
- **D. Mémorisation** : Solide ; tutoiement résiduel dans la grille de maîtrise.
- **E. Vérification / QCM** : 8 QCM exacts (`L441-448`).

### Chapitre 4 — Branches : isoler, fusionner, supprimer (`server/content/b1-git/chapitres-4-6.js:16-175`)
- **A. Intro & objectifs** : Bien formulés autour du workflow TP3.
- **B. Explication** : Bonne explication du fast-forward (`L84` : il n’y a plus trace de la branche) vs `--no-ff`. **Imprécision** : `L114` associe `--ours` à « l’ancienne » version et `--theirs` à « la nouvelle » : c’est trompeur lors d’un `rebase` (où ours/theirs s’inversent) et même en `merge` où ours = branche courante (`HEAD`), qui peut contenir du code plus récent que la branche fusionnée.
- **C. Exemples** : Clairs sur les marqueurs `<<<<<<< HEAD` / `=======` / `>>>>>>>`.
- **D. Mémorisation** : Cohérente ; tutoiement résiduel dans la grille de maîtrise.
- **E. Vérification / QCM** : 8 QCM exacts (`L125-132`).

### Chapitre 5 — Dépôt distant : clone, push, pull, fetch (`chapitres-4-6.js:177-344`)
- **A. Intro & objectifs** : Bien calés sur TP2 et TP4.
- **B. Explication** : Bonne distinction `fetch` vs `pull`. **Obsolescence technique** : `chapitres-4-6.js:257` recommande `git pull --rebase=preserve origin main`, option dépréciée puis **supprimée** dans Git 2.34+ (`--rebase=merges` l’a remplacée). Recopie directe d’un PDF de 2013 sans mise à jour.
- **C. Exemples** : Workflow complet à 2 développeurs bien illustré.
- **D. Mémorisation** : Pertinente ; tutoiement résiduel dans la grille de maîtrise.
- **E. Vérification / QCM** : 8 QCM exacts (`L294-301`).

### Chapitre 6 — Stash, gitignore et publication (`chapitres-4-6.js:346-505`)
- **A. Intro & objectifs** : Complets (`stash`, `.gitignore`, `archive`, GitHub Pages).
- **B. Explication** : **Faute de français** dans le titre d’encadré : `Mnémotechnique — « la panière du artisan »` au lieu de « de l’artisan » (`chapitres-4-6.js:387`). `L445` mentionne bien que les exercices sont « en Bash exécutés dans la page ».
- **C. Exemples** : `.gitignore` Python fidèle à TP1.
- **D. Mémorisation** : Utile ; tutoiement dans `bandrow--top` (`L503`).
- **E. Vérification / QCM** : 8 QCM exacts (`L455-462`).

### Pages transversales (`pages.js`) — Défauts critiques dans `exercices/exercices.html` & `cours.js`
1. **Projet intégrateur cassé (`server/content/b1-git/pages.js:698-759`)** :
   - Le cahier des charges (`L699-700`) exige d’afficher `les conflits détectés (push refusé suivi direct d'un push sans pull entre les deux)`. La solution fournie (`L726-758`) ne crée même pas de compteur de conflits et n’en affiche aucun !
   - Bug logique sur `L743` (`if [ "$locaux" -gt "$distant" ] && [ "$frais" = "1" ]; then`) : après un `pull` de B, si A a poussé 1 commit et B en avait déjà 1 localement (`commits_b = 1`, `distant = 1`), `commits_b` n’est pas incrémenté par le `pull` et `"$locaux" -gt "$distant"` vaut `1 > 1` (faux), rejetant le push légitime de B après pull !
2. **Bug de sous-chaîne dans Échauffement #1 (`pages.js:542-547`)** : `connues="init add commit push pull"` suivi de `case "$connues" in *"$commande"*)` accepte à tort des sous-chaînes comme `ad`, `com`, `ini`, `pu`.
3. **Exercice supplémentaire hors-sujet (`pages.js:577, 604-621`)** : trier les 3 plus gros fichiers par taille (`tailles=()`) relève du shell pur et n’a aucun rapport avec Git.
4. **Rendu des explications d’examen (`b1-git/assets/js/cours.js`)** : `exp.textContent = det.explanation;` (sans balises HTML dans `b1-git/pages.js:464-473`, donc sans impact visuel ici, contrairement à `b1-c-cpp`, mais mécanisme fragile en cas d’ajout de `<code>`).

---
