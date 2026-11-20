# Audit du cours : b1-linux — Linux B1 — arborescence, droits, comptes et scripts (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

Dossier brut inspecté : `/home/rd/Desktop/proba_archives_raw/cours B1 IT/LINUX/` (7 fichiers : 6 PDF + 1 TXT).

| Support brut | Contenu réel | Reprise dans `b1-linux` | Écarts / Manquants / Améliorations |
|---|---|---|---|
| `Chap.1_Systeme_Linux.pdf` (227 l.) | Objectifs généraux (« administrer, **gérer les processus**, gérer utilisateurs/droits »), historique UNIX/Linux, GNU/GPL, architecture, distributions | **Bonne** (Ch. 1 & Ch. 2 partiel) | **Omission majeure** : « Gérer les processus » (`ps`, `top`, `kill`) figure dans les objectifs du support brut mais est absent de tout le cours publié. |
| `New Text Document.txt` | Note résumant pourquoi le micro-noyau GNU (Hurd) n’a pas abouti face au noyau Linux | Intégré à l’esprit du Ch. 1 | Aligné. |
| `Chap.2_Systeme_Fichier.pdf` (194 l.) | Arborescence, `/tmp`, `/etc`, inodes, ext2/3/4, `mount`, `du` | **Bonne** (Ch. 2) | **Amélioration** : corrige l’approximation du `/tmp` effacé systématiquement au reboot. |
| `Chap.3_Installation_Debian_12.pdf` (171 l.) | Debian `stable`/`testing`/`unstable` (`Bookworm`/`Trixie`/`Sid`), installation complète, partitionnement, `apt update` / `full-upgrade`, environnements de bureau | **Bonne** (Ch. 4) | **Omissions mineures** : distinction `testing`/`unstable` (`Trixie`/`Sid`), `apt full-upgrade`, choix d’environnement de bureau. Réordonné en Ch. 4. |
| `Chap.4_Commandes_de_Base_Unix.pdf` (137 l.) | Syntaxe, redirections, manipulation, `ln -s`, `which` (orthographié `witch` dans le PDF), `find` (`-ctime` présenté à tort comme « date de création ») | **Bonne** (Ch. 3) | **Amélioration** : corrige `-ctime` (inode ≠ création). **Omission** : commande `which` non reprise. |
| `Chap.5_Gestion_des_Utilisateurs_et_Groupe.pdf` (104 l.) | `/etc/passwd`, `/etc/shadow` (présenté à tort en `md5` dans le PDF), `UID < 100` système, `useradd`/`usermod`/`userdel`, `groupadd` | **Forte** (Ch. 5) | **Améliorations** : corrige MD5 → hachage salé moderne et `UID < 100` → `UID_MIN` configurable (`/etc/login.defs`). |
| `TP2_Droit_Acces_Fichier_Unix.pdf` (54 l.) | `ls -l`, `chmod o-r toto`, `chmod 770`, `chmod -R ug=rwx`, `chown`, `chgrp` | **Forte** (Ch. 6 + QCM Ch. 6) | Fidèle dans le cours Ch. 6, mais les exercices codés ont été placés par erreur au Ch. 4 (et en partie au Ch. 2). |

---
