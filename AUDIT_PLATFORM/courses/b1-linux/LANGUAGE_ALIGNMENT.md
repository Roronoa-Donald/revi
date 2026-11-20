# Audit du cours : b1-linux — Linux B1 — arborescence, droits, comptes et scripts (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Histoire GNU/Linux, licences GPL/BSD, architecture | Oui (Ch. 1) | Oui | Oui | Indirect (`lx-c1-e2`) | Oui (QCM Ch. 1) | `shell` + QCM |
| Chemins absolus/relatifs, FHS | Oui (Ch. 1–2) | Oui | Oui | Oui (`lx-c1-e1..e3`) | Oui (QCM Ch. 1–2) | `shell` |
| Inodes, ext2/3/4, MBR, `mount`, `du` | Oui (Ch. 2) | Oui | Oui | **Non** | Oui (QCM Ch. 2, Examen) | — |
| Commandes `pwd`/`touch`/`mv`/`rm`/`ln`/`find` | Oui (Ch. 3) | Oui | Oui | Simulé (`lx-c2-e3`, `lx-c3-e1..e2`) | Oui (QCM Ch. 3, Examen) | `shell` (simulation texte sans appel à `find` ni `ln`) |
| Installation Debian 12, `/home`, `swap`, `apt`, `sources.list` | Oui (Ch. 4) | Oui | Oui | **Non (0 exo Ch. 4 !)** | Oui (QCM Ch. 4) | — |
| `/etc/passwd`, `/etc/shadow`, `/etc/group`, `useradd`/`groupadd` | Partiel en Ch. 3 §6, complet en Ch. 5 | Oui | Oui | Simulé (`lx-c3-e3`, `lx-c5-e1..e3`) | Oui (QCM Ch. 5, Examen) | `shell` |
| Permissions `rwx`, `chmod`, `chown`, `chgrp` | **Ch. 6** | **Ch. 6** | **Ch. 6** | **Ch. 2 (`lx-c2-e1..e2`) & Ch. 4 (`lx-c4-e1..e3`)** | Oui (QCM Ch. 6, Examen) | `shell` (inversion chronologique majeure) |
| Scripts Bash (`#!/bin/bash`, `read`, `if`, `case`, `for`, compteurs) | Encadré Ch. 1 + **Ch. 6 §4** | **Ch. 6 §4** | Ch. 6 | **Obligatoire Ch. 1 à Ch. 6** (`declare -A`, `10#`, tri) | Bloquant partout | `shell` |

---
