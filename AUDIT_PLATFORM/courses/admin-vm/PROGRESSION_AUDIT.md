# Audit du cours : admin-vm — Administration des Machines Virtuelles (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `admin-vm`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Cohérence B1 → B2 et avec le syllabus** :
  - `COURSE_PREREQS` pointe légitimement vers `b1-virtualisation` et `b1-linux`. Pourtant, le chapitre 1 réenseigne intégralement l’introduction à la virtualisation (« Qu’est-ce que la virtualisation », analogie de l’immeuble, Type 1 vs Type 2), doublonnant les bases B1.
  - Le syllabus officiel (`Syllabus_B2_IT_Administration-des-Machines-Virtuelles.pdf`, 24 h) prévoit **8 modules dont 14 h de TP pratiques** sur Proxmox VE, KVM, LVM/NFS/iSCSI, VLAN/pfSense, Corosync et Proxmox Backup Server (PBS), plus un **Module 0 Prérequis** sur la virtualisation imbriquée (VBS Windows 11, VMware Fusion/UTM macOS).
  - La version plateforme condense arbitrairement les 7–8 modules en 6 chapitres purement descriptifs **en supprimant la quasi-totalité des commandes CLI et procédures de TP** (`qm`, `pct`, `pvesm`, `pvcreate`, `lvcreate`, `pvecm`, `proxmox-backup-manager`), puis greffe en aval 18 exercices d’arithmétique et de `switch` en **PowerShell**.
- **Rupture leçon → exercices** :
  - `admin-vm` **n’enseigne pas un seul mot de PowerShell** dans ses 6 chapitres ni dans `chapitres/formules.html`.
  - L’élève qui lit le Ch1 lit littéralement : *« L’évaluation de ce module est 100 % théorique… pas de manipulation d’outil »* (`chapitre1.js:38-40`), puis découvre immédiatement en fin de chapitre trois exercices de programmation PowerShell (`vm2-c1-e1..e3`) avec `[int][Console]::In.ReadLine()`, `if/else` et `switch` !

---
