# Audit du cours : b1-linux — Linux B1 — arborescence, droits, comptes et scripts (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

| Ch. | Titre | Notions clés | Exercices rattachés | Cohérence |
|---:|---|---|---|---|
| 1 | Le système GNU/Linux : histoire, licence, architecture | OS, UNIX/Linux, GNU/GPL vs BSD, shell, distributions, chemins | `lx-c1-e1..e3` (chemins, FHS, `mkdir`/`touch`/`ls` simulés) | **Rupture** : exige déjà tableaux Bash (`lx-c1-e3`) et concaténation `//bin` non expliquée dans `brief` (`lx-c1-e1`). |
| 2 | Arborescence et système de fichiers | Racine `/`, FHS (`/etc`, `/var`, `/tmp`), tout est fichier, inode, ext2/3/4, MBR/GPT, `mount`, `du -ks` | `lx-c2-e1..e3` (`ls -l` droits, compter permissions, liens symboliques `declare -A`) | **Double rupture** : `lx-c2-e1` et `lx-c2-e2` évaluent les droits `rwx` / octal avant leur enseignement (Ch. 6) ; `lx-c2-e3` exige `declare -A` jamais enseigné. |
| 3 | Commandes de base : trouver, manipuler, chercher | `COMMANDE OPTIONS ARGUMENTS`, `pwd`, `touch`, `>`, `>>`, `mv`, `rm -rf`, `ln -s`, `find` | `lx-c3-e1..e3` (`find -name`, `find` par taille, squelette `/etc/passwd`) | **Anticipation** : `lx-c3-e3` parse `/etc/passwd` (enseigné au **Ch. 5** !) ; `lx-c3-e2` demande un algorithme de tri + 64-bit + `10#`. |
| 4 | Installer Debian 12 | `netinst`, installateur, partitionnement `/home`/`swap`, `/etc/apt/sources.list`, `apt update`, Bookworm | `lx-c4-e1..e3` (`chmod` octal → symbolique, `chmod` symbolique, droits `u/g/o`) | **RUPTURE CRITIQUE** : Ch. 4 enseigne l’installation Debian/APT, mais **100 % des exercices du Ch. 4 portent sur `chmod`**, qui n’est enseigné qu’au **Chapitre 6** ! Zéro exercice sur `apt`/`sources.list`/partitions. |
| 5 | Utilisateurs, groupes et fichiers de comptes | `/etc/passwd`, `/etc/shadow`, `/etc/group`, `useradd`/`usermod`/`userdel`, `groupadd`/`groupdel` | `lx-c5-e1..e3` (`useradd` simulé, `groupadd` simulé, audit `/etc/shadow`) | Cohérent thématiquement, **mais** le parsing avancé (`${ligne%%:*}`, tableaux, `10#$n`) précède encore l’apprentissage formel de Bash (Ch. 6). |
| 6 | Droits d’accès et scripts shell (TP) | Triplets `rwx`, `chmod` (octal & symbolique), `chown`, `chgrp`, premiers scripts Bash (`#!/bin/bash`, `read`, compteurs) | `lx-c6-e1..e3` (shebang `$0`, compteurs alertes, **Rapport de parc voitures**) | **Désalignement majeur** : `chmod`/`chown`/`chgrp` déjà consommés au Ch. 4 → remplacés au Ch. 6 par un script générique et un inventaire automobile (`TOYOTA HYBRIDE`, `MB DIESEL`) hors-sujet. |

---
