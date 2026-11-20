# Audit du cours : linux — Administration Linux B2 (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Commandes de base et arborescence (`server/content/linux/chapitres-1-3.js:17-194`)
- **A. Intro (`situation`, `objectives`)** : `L24-35`. Accroche claire (« Un serveur n’a ni souris ni fenêtres ») et 4 objectifs clairs. Toutefois, le lien entre l’introduction B1→B2 (`L38-47`) et les objectifs réels (`pwd`, `ls`, `cd`, FHS, `mkdir -p`, `touch`, `cp`, `mv`, `rm`) est incohérent : on prétend supposer ce socle acquis puis on le réenseigne au niveau débutant.
- **B. Explication** : `L49-131`. Pédagogiquement claire pour un B1, insuffisante pour un B2. L’encart « Convention de tous les exercices » (`L56-68`) parachutant `read -r`, `for ((i=0; i<n; i++))` et `echo` avant même d’avoir expliqué ce qu’est une variable ou une boucle est un raccourci d’ingénierie (adapté au juge `stdin`/`stdout`) qui brouille la séparation entre commande interactive et script Bash.
- **C. Exemples** : `L54`, `L74-86`, `L100-108`, `L118-124`. Exemples concrets et exacts (notamment distinction `/etc`, `/var`, `/usr`, `/tmp`, différence `/` vs `/root`). Aucun exemple d’administration B2 (ex. montage, volumes, arborescence `/run` ou `/sys` exploitée).
- **D. Mémorisation** : `L144-194` (`pitfalls`, `method`, `summary`, `checklist`, `notions`, `flashcards`). Présents et bien structurés, 6 flashcards claires (`L185-192`).
- **E. Vérification / QCM** : `L133-142` (8 QCM). Problème technique/pédagogique mineur sur `C1Q5` (`L137`) où l’option correcte inclut `/ / est la racine…` (redondance du slash dans le rendu). Plus grave : 0 question de niveau B2 ; même QCM qu’en début de B1.
- **Verdict chapitre** : **À revoir pour B2 (redondant avec `b1-linux`, mauvais séquençage des boucles Bash pour les exercices).**

### Chapitre 2 — Manipulation de fichiers et recherche (`server/content/linux/chapitres-1-3.js:197-345`)
- **A. Intro** : `L204-214`. **Coquille grammaticale** à `L213` : `'filtres un journal avec grep pour y compter les erreurs.'` (« filtres » au lieu de « filtrer »).
- **B. Explication** : `L218-282`. Bonne distinction lien dur vs lien symbolique (`inode`, comportement à la suppression de la cible, `ln -s`). Bonne mise en garde contre les guillemets manquants sur `find -name "*.log"`. Mais toujours aucune notion B2 (`rsync`, `tar`/compression, `journalctl`, expressions régulières étendues `grep -E`, `xargs`, redirections `2>&1`).
- **C. Exemples** : `L222`, `L239`, `L255`, `L271`. Exemples propres mais courts.
- **D. Mémorisation** : `L295-345`. Complet (pièges, méthode, synthèse, 6 cartes).
- **E. Vérification / QCM** : `L284-293` (8 QCM). Questions exactes, `C2Q8` (guillemets autour du motif `find`) très pertinente. Aucun QCM sur la redirection d’erreurs ou `tar`/`rsync`.
- **Verdict chapitre** : **Propre techniquement mais niveau B1 ; coquille `L213` (« filtres »).**

### Chapitre 3 — Droits, permissions, utilisateurs et groupes (`server/content/linux/chapitres-1-3.js:348-505`)
- **A. Intro** : `L355-366`. Situation pertinente (droits ouverts = faille de sécurité) et objectifs nets.
- **B. Explication** : `L370-444`.
  - Explication des trios `u/g/o`, `chmod` symbolique/octal, `chown`/`chgrp`, `/etc/passwd`, `/etc/shadow`, `/etc/group`, `UID_MIN`, `useradd -m`, `usermod -aG`, `userdel -r`, `groupdel`.
  - **Défaut critique de sécurité/coquille à `L470`** (section `method`) : `'<strong>Appliquer</strong> avec la notation la plus lisible (773 ou ug=rx).'` — **773 donne `rwxrwx-wx` (droit d’écriture et d’exécution à *tout le monde* / *others* !)** juste après avoir répété que « 777 n’est jamais une solution ». C’est clairement une coquille pour `750` ou `755`, extrêmement dangereuse dans un cours d’administration système et de sécurité !
  - Absence complète des permissions avancées B2 (`umask`, `setuid`, `setgid`, `sticky bit`, `sudo`/`visudo`, ACL `setfacl`/`getfacl`).
- **C. Exemples** : `L377-382`, `L393-398`, `L409-413`, `L429-440`. Bonne explication de `ug=rwx` et du risque sans `-a` dans `usermod -aG`.
- **D. Mémorisation** : `L457-505`. **Coquille dangereuse `773` dans `method` (`L470`).**
- **E. Vérification / QCM** : `L446-455` (8 QCM). Bien conçues (`C3Q3` sur `ug=rwx` qui laisse `o` inchangé, `C3Q5` nuancé sur `UID_MIN`, `C3Q8` sur `groupdel`).
- **Verdict chapitre** : **Bon contenu de base B1, mais bloquant par l’erreur critique `773` (`L470`) et l’absence totale de `sudo`, `umask`, droits spéciaux.**

### Chapitre 4 — Réseau statique et SSH (`server/content/linux/chapitres-4-6.js:15-164`)
- **A. Intro** : `L22-32`. Objectifs axés IPv4, IP privée/publique, passerelle/DNS et SSH (`ssh-copy-id`).
- **B. Explication** : `L36-101`.
  - Sections 1 à 3 : IPv4, masque `/24`, passerelle, `/etc/resolv.conf`, plages privées RFC 1918, `ssh -p`, `ssh-keygen`, `ssh-copy-id`. Très basique (niveau B1 réseau / découverte SSH).
  - **Rupture pédagogique à la section 4 (`L87-100`)** : intitulée `'Volumes logiques LVM (pvcreate, vgcreate, lvextend) et réseau avancé (nmcli, ip route)'`. **Sans aucun lien thématique avec le titre du chapitre (« Réseau statique et SSH »)**, on y colle 4 commandes LVM (`pvcreate`, `vgcreate`, `lvcreate`, `lvextend -L +10G -r`) suivies de 4 lignes `nmcli` / `ip route`. Aucune explication conceptuelle des PV/VG/LV, aucune précaution sur le démontage/type de système de fichiers, aucune explication des états `nmcli con` ou du routage persistant. C’est un ajout artificiel pour « faire B2 ».
- **C. Exemples** : `L41`, `L60`, `L76`, `L90-98`. Corrects en syntaxe mais la section LVM/`nmcli` reste un simple aide-mémoire non expliqué.
- **D. Mémorisation** : `L114-164`. **Aucune mention de LVM ni de `nmcli`** dans `pitfalls`, `method`, `summary`, `checklist`, `notions` ou `flashcards` ! Preuve directe du plaquage artificiel de la section 4.
- **E. Vérification / QCM** : `L103-112` (8 QCM). **0 question sur LVM, `nmcli` ou `ip route`.** Toutes les questions portent sur IPv4, plages privées, port 22 et `ssh-copy-id`.
- **Verdict chapitre** : **Chapitre hétéroclite : 3 sections introductives + 1 bloc LVM/`nmcli` parachuté sans pédagogie ni évaluation.**

### Chapitre 5 — Scripts Bash : lire, décider, rapporter (`server/content/linux/chapitres-4-6.js:167-319`)
- **A. Intro** : `L174-184`. Situation et objectifs clairs sur l’automatisation par scripts Bash.
- **B. Explication** : `L188-255`.
  - Explique shebang `#!/bin/bash`, `$0`, `$1`, `$#`, `$@`, `read -r`, `if`/`[ ]`, `-eq`/`-lt`/`-ge`, `case ... in ... ;; esac`, `for`, `while`, fonctions et `$?`.
  - **Problème majeur de séquençage** : ce chapitre arrive **après** que l’étudiant a déjà dû utiliser `read -r`, `for ((i=0; i<n; i++))` et `case` dans les 12 exercices des chapitres 1 à 4 !
  - **Manque dans la leçon** : n’enseigne ni `cut`, ni `awk`, ni `printf`, ni `elif`, ni les tableaux (`()`, `declare -A`), ni le slicing `${var:0:1}`, ni les classes de caractères glob dans `case` (`172.1[6-9].*`) alors que tout cela est utilisé dans les exercices `lx2-c3`, `lx2-c4` et dans `exercices.html`.
- **C. Exemples** : `L192`, `L210`, `L226`, `L243`. Clairs et fidèles au format « lire, décider, rapporter ».
- **D. Mémorisation** : `L268-319`. Cohérente avec le contenu du chapitre (piège `if [ $x = 0 ]` sans guillemets bien souligné).
- **E. Vérification / QCM** : `L257-266` (8 QCM). Exactes et bien ciblées (`$#`, `$@`, `$?`, guillemets).
- **Verdict chapitre** : **Pédagogiquement le meilleur chapitre du cours, mais positionné trop tard (chapitre 5) et incomplet vis-à-vis des outils attendus dès les chapitres 3–4.**

### Chapitre 6 — Services, processus et planification (`server/content/linux/chapitres-4-6.js:322-486`)
- **A. Intro** : `L329-339`. Bonne mise en situation d’administration réactive (panne nocturne).
- **B. Explication** : `L343-423`.
  - Sections 1–4 : `systemctl status/start/stop/restart/enable`, états `active/inactive/failed`, `ps aux`, `top`, processus zombie, `kill -15`/`kill -9`, `crontab` 5 champs (`m h dom mon dow`), `journalctl -u nginx -n 50 --since today`.
  - **Coquille grammaticale à `L382`** : `'On distinguez les tâches du <strong>matin</strong>'` (« distinguez » au lieu de « distingue »).
  - **Section 5 plaquée à la fin (`L402-422`)** : `'Unités et timers systemd, filtrage journalctl, durcissement SSH et fail2ban'`. Compacte en 20 lignes trois sujets majeurs B2/B3 : fichier `.service`, `journalctl -p err -S`, `/etc/ssh/sshd_config` (`PermitRootLogin no`, `PasswordAuthentication no`, `sshd -t`) et `/etc/fail2ban/jail.local` (`maxretry`, `bantime`, `fail2ban-client`). Comme LVM au chapitre 4, ces éléments ne sont repris ni dans `summary`, ni dans `checklist`, ni dans `notions`, ni dans `flashcards`, ni dans les QCM, ni dans les exercices !
- **C. Exemples** : `L347`, `L362`, `L377`, `L392`, `L405-420`. Exemples propres.
- **D. Mémorisation** : `L436-486`. Ne couvre que les sections 1–4 (pas `.service`, pas `sshd -t`, pas `fail2ban`).
- **E. Vérification / QCM** : `L425-434` (8 QCM). Pertinentes sur les sections 1–4, 0 QCM sur la section 5.
- **Verdict chapitre** : **Bon socle `systemd`/`ps`/`cron`, mais section 5 B2 plaquée sans assimilation ni évaluation et coquille `L382`.**

---
