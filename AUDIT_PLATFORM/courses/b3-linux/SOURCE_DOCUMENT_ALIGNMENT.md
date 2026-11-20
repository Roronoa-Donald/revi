# Audit du cours : `b3-linux` — Linux Avancé B3 (B3) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
Le dossier d'archive `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Linux/` contient 2 fichiers :
1. **`Gestion des utilisateurs - L3.pptx` (644 251 octets, 14 diapositives)** :
   - Ce support présentiel de L3 couvre : l'isolation des tâches et des utilisateurs de service (`www-data`), la création et modification de comptes (`useradd -m -s /bin/bash alice`, `usermod -aG dev alice`), les fichiers `/etc/passwd`, `/etc/shadow` et `/etc/group`, la distinction groupe primaire / groupes secondaires (`groupadd -g 1500 webdev`, `groupdel`), les droits classiques `chmod 750`, la politique d'expiration de mots de passe (`chage -M 90 alice`, `passwd -l`, `passwd -e`), la délégation fine via `sudo` / `visudo`, et l'audit des comptes humains (`getent passwd`, `awk -F: '$3 >= 1000 {print $1}' /etc/passwd`).
   - **Écart avec le cours en ligne `b3-linux`** : Considérant que la gestion des utilisateurs/groupes (`useradd`, `/etc/passwd`, `chmod`, `sudo`) est déjà enseignée en B1 (`b1-linux`) et B2 (`linux`), le cours `b3-linux` s'est positionné sur l'ingénierie noyau/systemd/LVM/cgroups/réseau/PAM-auditd et **n'inclut pas de chapitre reprenant directement les commandes de `Gestion des utilisateurs - L3.pptx`** (telles que `chage -M 90`, `usermod -aG` ou `visudo`), bien que le Ch.5 traite `getent` via `/etc/nsswitch.conf` et le Ch.6 traite PAM et les élévations `sudo`/`su` via `auditd`.
2. **`Support_Elaboration Document Technique.pdf` (552 911 octets, 24 pages, par Yan NYAKU, Novembre 2025)** :
   - **ERREUR DE CLASSEMENT DANS L'ARCHIVE BRUTE** : Ce PDF est le support officiel du cours **`b3-document-technique`** (*Élaboration de document technique*), rangé par erreur dans le sous-dossier `COURS_B3/SEMESTRE I/Linux/` de l'archive brute. Il n'a aucun rapport avec l'administration Linux.

---
