# Audit du cours : b1-linux — Linux B1 — arborescence, droits, comptes et scripts (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Le système GNU/Linux : histoire, licence, architecture (`server/content/b1-linux/chapitres-1-3.js:16-211`)
- **A. Intro & objectifs** : Propres (histoire, GPL vs BSD, architecture noyau/shell, premiers chemins).
- **B. Explication** : Claire et pédagogique. Ajoute une section *Convention simplifiée de la première activité* (`L135`) et un bloc dépliable *Premier script : pas à pas* (`L145`) donnant un condensé des 8 constructions Bash — insuffisant pour les exercices du Ch. 1–5 (`declare -A`, `${var##*/}`, `10#`, tri).
- **C. Exemples** : Clairs sur `/` et chemins relatifs/absolus.
- **D. Mémorisation** : Utile.
- **E. Vérification / QCM** : 8 QCM exacts (`L156...`).

### Chapitre 2 — Arborescence et système de fichiers (`chapitres-1-3.js:213-392`)
- **A–E** : Explication très claire du FHS (`/usr/local`, `L249`), notion d’inode, ext2→ext3 (journalisation), MBR (4 partitions primaires) et montage (`mount /dev/sda1 /mnt/flashdisk`). **Amélioration vs PDF source** : nuance bien le nettoyage de `/tmp` (pas uniquement au reboot strict mais selon politique systemd/boot). 10 QCM exacts. **Défaut** : `bandrow--top` (`L380`) tutoie (`passe au chapitre 3`).

### Chapitre 3 — Commandes de base : trouver, manipuler, chercher (`chapitres-1-3.js:394-598`)
- **A–C** : Bonnes fiches commandes (`pwd`, `touch`, `mv`, `rm -rf`, `ln -s`, `find`). **Amélioration technique notable vs PDF source** : `L497-502` et `L595` corrigent explicitement l’erreur classique du PDF (`-ctime` = dernier changement d’état de l’inode, **pas** date de création du fichier). **Ajout artificiel** : §6 (`L511`, `Motifs Bash, unités binaires et /etc/passwd pour l'atelier`) greffé pour tenter de préparer `lx-c3-e1..e3` et expliquant des notions de Ch. 5/Ch. 6 en fin de Ch. 3.
- **D–E** : **Coquilles** : `chapitres-1-3.js:540` dans l’explication de Q4 (`echo "x" > f` vs `>>`) écrit `"deux chevrons suffisent au fichier"` (probablement « s’ajoutent au fichier » / coquille de frappe « suffisent ») et `L587` écrit `"la installation de Debian 12"` (`bandrow--top`, avec tutoiement). 10 QCM exacts.

### Chapitre 4 — Installer Debian 12 (`server/content/b1-linux/chapitres-4-6.js:19-180`)
- **A–C** : Guide d’installation Debian 12 clair (`netinst`, `/home` séparée, `swap`, `/etc/apt/sources.list`, `apt update`, `Bookworm`).
- **D–E** : **Faute de français + mélange pronominal** (`chapitres-4-6.js:159`) : `"Je distinguez les comptes root et utilisateur ordinaire"` ! 8 QCM exacts (tous sur Debian/APT/comptes — aucun sur `chmod`, contrairement aux 3 exercices du chapitre !).

### Chapitre 5 — Utilisateurs, groupes et fichiers de comptes (`chapitres-4-6.js:182-366`)
- **A–C** : Excellent contenu technique. **Améliorations majeures vs PDF source** :
  - Explique que `/etc/passwd` contient `x` et que `/etc/shadow` stocke un hash salé moderne (`$6$` SHA-512 crypt, etc.) et non du MD5 simple comme l’affirmait le PDF brut.
  - Corrige (`L229, L336`) l’affirmation datée du PDF (« UID < 100 réservés au système ») en précisant que `UID_MIN` (souvent `1000` sur Debian) et les plages système sont configurables via `/etc/login.defs`.
- **D–E** : 10 QCM exacts. **Collision KaTeX en HTML** : dans `b1-linux/chapitres/chapitre5.html`, le préfixe shadow `$6$` présent hors `<code>` crée des paires `$6$...$` détectées par l’inspecteur HTML (`3 dollar_pairs` dont `$6$` hors `<code>`) — risque de rendu LaTeX parasite sur `$6$sel$hash`.

### Chapitre 6 — Droits d’accès et scripts shell (TP) (`chapitres-4-6.js:368-545`)
- **A–C** : Explication très claire des triplets `rwx`, notation octale (`750`), `chmod` symbolique (`o-r`, `ug=rwx`), `chown`, `chgrp`, puis introduction tardive à Bash (`#!/bin/bash`, `read`). **Coquille grammaticale** : `"indique quel interpréteur exécuter"` (`L457` — lire « avec quel interpréteur exécuter » ou « quel interpréteur doit exécuter »).
- **D–E** : 10 QCM exacts (`L484-485`, etc.).

### Pages transversales (`pages.js`) — Bugs critiques dans `exercices/exercices.html`
1. **Bug off-by-one CRITIQUE dans le Projet intégrateur (`server/content/b1-linux/pages.js:714, 723, 765`)** :
   - L’énoncé précise (`L714`) : `droits sont neuf caractères type rwxr-x---` (chaîne de 9 caractères, indices `0` à `8` : `0..2` = `u`, `3..5` = `g`, `6..8` = `o` avec `6=r`, `7=w`, `8=x`).
   - Or la consigne (`L723`) ET le corrigé officiel (`L765`) écrivent : `if [ "${droits:8:1}" = "w" ]; then` !
   - En indexation 0-based Bash, `${droits:8:1}` teste le bit **`x` (exécution) des autres** (`o`), et **non le bit `w` (écriture)** qui se trouve à l’indice **`7`** (`${droits:7:1}`) ! Pour `rwxr-x-w-` (dangereux), le script ne détecte rien ; pour `rwxr-xr-x` (normal sur un dossier/binaire), le script ne trouve pas `w` à l’indice 8 mais le chercherait si `x` valait `w` (impossible) — le contrôle de sécurité échoue silencieusement sur **100 % des cas** !
2. **Bug d’ordre non déterministe & divergence énoncé/corrigé (`pages.js:690-707`)** :
   - Le corrigé de Raisonnement (`L690-697`) utilise `declare -A effectifs` et parcourt `${!effectifs[@]}` (ordre de hachage arbitraire), alors que la page elle-même précise ensuite (`L727`) `Contraintes : pas de tableaux associatifs`.
   - Raisonnement #4 demande d’afficher `nom : -drwxr-x---` mais `L701-707` ne montre pas de solution complète cohérente, et `pages.js:528` (Échauffement) imprime un préfixe `"Salut, "` non spécifié.

---
