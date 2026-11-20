# Audit du cours : linux — Administration Linux B2 (B2)
> **Navigation Cours `linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `linux` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **20/48 (41.7 % strict)**, **32/48 (66.7 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (shell: 18) totalisant **58** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `shell` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / dossier** : `linux` (`server/content/linux.js:23`, `linux/`)
- **Nom affiché** : `Administration Linux B2 — fichiers, droits, réseau et services` (`server/content/linux.js:37`)
- **Niveau annoncé** : `B2` (Bachelor 2)
- **Structure générée (`scripts/generate-courses.js`)** : 13 pages HTML (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`).
- **Volumétrie pédagogique** :
  - 6 chapitres (`server/content/linux/chapitres-1-3.js`, `server/content/linux/chapitres-4-6.js`).
  - 48 QCM formatifs de chapitre (8 par chapitre, 3 options chacun, distribution des bonnes réponses `[16, 16, 16]`) + 10 QCM finaux dans `mastery` (`server/content/linux/pages.js:463-474`, distribution `[2, 8, 0]`) = **58 QCM**.
  - 36 flashcards dans `chapitres/cartes.html` (6 par chapitre, `cards` vérifié dans `linux/chapitres/cartes.html`).
  - **18 exercices interactifs** (`lx2-c1-e1` à `lx2-c6-e3` dans `server/exercises/linux.js`), soit 3 par chapitre, tous en langage `shell` (Bash).
- **Dépendances d’exécution / moteur utilisé** :
  - `server/services/execution/local-runner.js:22-25` ne gère localement que `analyse`, `algo` et `sql`.
  - `assets/js/execution-router.js:45-83` ne gère côté navigateur que `python` (Skulpt), `javascript`, `algo`, `sql`.
  - Le langage `shell` est routé exclusivement vers `/api/execute` et `/api/exercise/submit` (`server/services/execution/index.js:399-412`, `server/routes/exercises.js:380-391`), qui exigent `PISTON_URL` ou `OANOR_API_KEY`. Sans fournisseur distant configuré, **l’exécution et la validation des 18 exercices ainsi que de `atelier.html` retournent HTTP 503 (`not_configured`)**.
  - En vérification locale hors plateforme via `/bin/bash`, **18/18 solutions passent 100 % des tests cachés** (`grading-policy` non suspendu).
- **Supports originaux** : **Aucun support B2 d’administration Linux trouvé** ni dans `/home/rd/Desktop/proba/linux/`, ni dans `/home/rd/Desktop/proba_archives_raw/` (seuls existent des supports B1 dans `proba_archives_raw/cours B1 IT/LINUX/` et B3 dans `proba_archives_raw/COURS_B3/SEMESTRE I/Linux/`).
- **Synthèse du verdict** : Cours très bien mis en forme sur la forme générale, mais **en grave décalage de niveau et de compétences** : plus de 70 % du cours réenseigne les bases B1 (`b1-linux`), les vraies notions B2 promises dès le chapitre 1 (LVM, `nmcli`, unités/timers `systemd`, `journalctl`, durcissement OpenSSH, `fail2ban`) sont **recalées en deux mini-encarts décoratifs** en fin de chapitres 4 et 6 sans aucun QCM, aucune flashcard et aucun exercice, et **les 18 exercices sont des exercices d’algorithmique de chaînes/compteurs en Bash sur `stdin`** utilisant des commandes (`cut`, `awk`, `printf`, `${droits:...}`) jamais enseignées dans les leçons.

---


---

## CONSTATS_PROVISOIRES

### 1. `[PED-C07-01]` — Faux niveau B2 : 70 % du cours répète `b1-linux` et les thèmes B2 annoncés ne sont ni enseignés ni évalués
- **Gravité** : **CRITIQUE**
- **Preuves exactes** :
  - `server/content/linux/chapitres-1-3.js:38-46` présente FHS, `ls`/`cp`/`mv`/`rm`, `chmod`/`chown`, `/etc/passwd` comme un « Socle supposé maîtrisé » issu de `/b1-linux/`, puis `L49-504` consacre l’intégralité des chapitres 1, 2 et 3 à réenseigner ces mêmes notions.
  - Les approfondissements B2 promis (`L44`) sont confinés à `chapitres-4-6.js:87-100` (LVM + `nmcli`, 14 lignes) et `chapitres-4-6.js:402-422` (`.service`/`.timer` + `sshd_config` + `fail2ban`, 21 lignes).
  - `0/58` QCM, `0/36` flashcards et `0/18` exercices évaluent LVM, `nmcli`, la configuration d’unités `systemd`, OpenSSH avancé ou `fail2ban`.
- **Impact apprenant** : Un étudiant de Bachelor 2 ayant déjà suivi `b1-linux` perd son temps sur trois chapitres redondants et sort du module B2 sans aucune maîtrise évaluée du stockage LVM, de NetworkManager, du durcissement serveur ou des unités `systemd`.
- **Remédiation** : Réduire les rappels B1 à un vrai module de remise à niveau court (ou les supprimer) ; déployer des chapitres complets et des QCM/exercices authentiquement B2 sur LVM, `nmcli`/`ip route`, `systemd` (`.service`/`.timer`), `journalctl`, pare-feu/SSH/`fail2ban`, `rsync`/`tar` et redirections avancées.

### 2. `[PED-C07-02]` — Recommandation de sécurité dangereuse `chmod 773` dans la méthode du chapitre 3
- **Gravité** : **CRITIQUE**
- **Preuves exactes** :
  - `server/content/linux/chapitres-1-3.js:470` : `'<strong>Appliquer</strong> avec la notation la plus lisible (773 ou ug=rx).'`
  - Le mode octal `773` correspond à `rwxrwx-wx` (écriture + exécution accordées à *others* / tous les utilisateurs locaux).
- **Impact apprenant** : L’étudiant applique et mémorise un mode octal ouvrant le fichier en écriture à tout le système, en contradiction directe avec le principe du moindre privilège enseigné deux paragraphes plus haut (`L399`).
- **Remédiation** : Remplacer immédiatement `773` par `750` ou `755` (ou `550` pour correspondre à `ug=rx` — noter au passage que `ug=rx` donne `550`, pas `773`).

### 3. `[EXO-C07-01]` — Rupture outil/leçon et caractère artificiel des 18 exercices (`cut`, `awk`, `printf`, annuaire codé en dur, 503 sans moteur distant)
- **Gravité** : **ÉLEVÉE**
- **Preuves exactes** :
  - `server/services/execution/local-runner.js:22-25` & `assets/js/execution-router.js:45-83` : `shell` dépend uniquement d’un moteur distant (`PISTON_URL`/`OANOR_API_KEY`), sinon HTTP 503.
  - `server/exercises/linux.js:338, 383, 479, 560` utilisent `cut -c`, `cut -d`, `printf '%s'` et `awk -F'.'` absents des chapitres 1–6 et de `formules.html`.
  - `lx2-c1-e1..lx2-c4-e3` exigent `read -r`, `for (( ))` et `case` alors que ces notions ne sont enseignées qu’au chapitre 5 (`chapitres-4-6.js:188-238`).
  - `lx2-c3-e3` (`L396-447`) code en dur un annuaire `rd:it|sam:dev|ada:admin` dans le `case` ; `lx2-c5-e1..e3` (`L577-711`) sont des exercices de sommes/maximums sans rapport avec Linux.
- **Impact apprenant** : L’étudiant bloqué devant `lx2-c3-e1` ou `lx2-c4-e1` doit deviner des commandes (`cut`, `awk`, `printf`) jamais vues dans le cours, tout en pratiquant du traitement de chaînes abstrait plutôt que des tâches d’administration Linux B2.
- **Remédiation** : Introduire explicitement `cut`, `awk`, `printf` (ou réécrire les exercices en Bash pur avec les constructions enseignées) ; avancer l’initiation Bash avant son usage ; remplacer les exercices purement arithmétiques par des audits de sorties système réalistes (parsing `/etc/passwd`, analyse `ip route` / `lsblk` / `journalctl` / unités `systemd`).

### 4. `[PED-C07-03]` — Contradictions factuelles et coquilles dans `atelier.html`, `exercices/exercices.html` et les chapitres
- **Gravité** : **MOYENNE**
- **Preuves exactes** :
  - `server/content/linux/pages.js:205` (`atelier.html`) : `'Sept lignes attendues'` alors que l’entrée d’exemple (`L196-199`) comporte **4 lignes** ; tutoiement (`déplie`, `saisis-les`, `ajoute` `L190`).
  - `server/content/linux/pages.js:539` vs `546` : demande d’afficher `« Administration Linux »` puis la valeur lue, le corrigé affiche `echo "Salut, $nom"`.
  - `server/content/linux/pages.js:614` vs `664-670` : annonce une chaîne de `dix caractères` avec exemple à 11 caractères (`-drwxr-x---`) et un corrigé qui ne fait aucune conversion.
  - `server/content/linux/pages.js:686` vs `728` : confusion indice 0-based (`${droits:8:1}`) / « caractère 8 » d’une chaîne de 9 caractères.
  - `server/content/linux/pages.js:604, 617-660` : `exercices.html` utilise `awk`, `declare -A`, `elif`, tableaux indexés jamais enseignés dans le cours.
  - Coquilles de français : `'filtres un journal'` (`chapitres-1-3.js:213`), `'On distinguez'` (`chapitres-4-6.js:382`), tutoiement dans les indices de `lx2-c3-e1` (`ajoute`).
- **Impact apprenant** : Perte de confiance et confusion quand l’apprenant vérifie son résultat dans l’atelier (compte de lignes faux) ou compare sa solution avec `exercices.html`.
- **Remédiation** : Corriger « Quatre lignes attendues », aligner les énoncés et corrigés de `exercices.html`, homogénéiser le vouvoiement et corriger les coquilles `L213`, `L382`, `L470`.

### 5. `[SRC-C07-01]` — Absence de support source B2 traçable
- **Gravité** : **MOYENNE**
- **Preuves exactes** :
  - `server/content/linux.js:48` mentionne un « cours historique d’administration Linux (Debian) », absent de `/home/rd/Desktop/proba/linux/` et de `/home/rd/Desktop/proba_archives_raw/` (seuls existent des PDF B1 et B3).
- **Impact apprenant** : Impossibilité de vérifier la conformité du périmètre enseigné avec un syllabus officiel B2 de l’établissement.
- **Remédiation** : Rattacher un syllabus B2 explicite ou documenter l’articulation exacte entre `b1-linux`, `linux` (B2) et `b3-linux`.
