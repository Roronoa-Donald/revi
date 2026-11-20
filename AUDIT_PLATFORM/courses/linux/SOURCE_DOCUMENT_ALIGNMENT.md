# Audit du cours : linux — Administration Linux B2 (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

- **Recherche effectuée** :
  - Inspection de `/home/rd/Desktop/proba/linux/` : uniquement les 13 HTML générés + `assets/`. Aucun PDF/DOCX/PPTX présent.
  - Inspection de `/home/rd/Desktop/proba_archives_raw/` :
    - `cours B1 IT/LINUX/` contient 6 PDF B1 (`Chap.1_Systeme_Linux.pdf` à `Chap.5_Gestion_des_Utilisateurs_et_Groupe.pdf` + `TP2_Droit_Acces_Fichier_Unix.pdf`), utilisés comme source pour `b1-linux/` (`server/content/b1-linux/`).
    - `COURS_B3/SEMESTRE I/Linux/` contient `Gestion des utilisateurs - L3.pptx` et `Support_Elaboration Document Technique.pdf` (B3).
    - `revi-mu-plateforme/revi-cours/linux/` ne contient qu’une copie antérieure du site HTML généré.
- **Constat d’alignement** :
  - `server/content/linux.js:48` cite `sources: 'le cours historique d’administration Linux (Debian) : terminal, fichiers, droits, réseau, scripts et services'`, mais **aucun support brut de cours Linux B2 n’existe dans le dépôt ni dans `/home/rd/Desktop/proba_archives_raw/`**.
  - De facto, la matière des chapitres 1 à 3 du cours B2 `linux/` recouvre largement le même périmètre que les supports B1 de `cours B1 IT/LINUX/` (`Chap.2_Systeme_Fichier.pdf`, `Chap.4_Commandes_de_Base_Unix.pdf`, `Chap.5_Gestion_des_Utilisateurs_et_Groupe.pdf`, `TP2_Droit_Acces_Fichier_Unix.pdf`), augmenté de notions élémentaires de réseau, Bash et `systemctl`/`cron` et d’encarts B2 non sourcés (LVM, `nmcli`, `fail2ban`).

---
