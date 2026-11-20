# Audit du cours : admin-vm — Administration des Machines Virtuelles (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `admin-vm`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Virtualisation, Type 1/2, host/guest | Oui (Ch1, `chapitre1.js:30-93`) | Oui (**mais dit « 100 % théorique »**) | Oui (tableaux) | **Contradiction** (`vm2-c1-e1..e3` PowerShell) | Oui (Ch1 QCM, Exam Q1) | PowerShell STDIN / QCM |
| Prérequis VT-x/AMD-V, Nested, KVM/QEMU/libvirt | Oui (Ch2, `chapitre2.js:30-98`) | Partiellement (sans commandes Linux/VBS) | Oui (sans CLI) | Via `switch`/division (`vm2-c2-e1..e3`) | Oui (Ch2 QCM, Exam Q2-3) | PowerShell STDIN / QCM |
| Cycle de vie, vCPU/RAM, thin/thick, clones/templates | Oui (Ch3, `chapitre3.js:30-93`) | Oui | Oui | Partiellement (`vm2-c3-e1..e3`) | Oui (Ch3 QCM) | PowerShell STDIN / QCM |
| LVM (PV/VG/LV), Directory/ZFS/Ceph, NFS/iSCSI, GFS | Oui (Ch4, `chapitre4.js:30-92`) | Conceptuelle (zéro CLI `pvcreate`/`lvcreate`/`pvesm`) | Partiellement | Trivial (`switch` 3 mots `vm2-c4-e1/e3`) | Oui (Ch4 QCM, Exam Q4, Q9) | PowerShell STDIN / QCM |
| Bridge (`vmbr`), NAT, VLAN 10/20/30, DMZ, pfSense | Oui (Ch5, `chapitre5.js:30-95`) | Oui (sans TP pfSense/VLAN) | Oui | Partiellement (`vm2-c5-e1..e3` bogue texte) | Oui (Ch5 QCM, Exam Q5-6) | PowerShell STDIN / QCM |
| Réservations/limites/shares, cluster, fencing, PBS/migration | Oui (Ch6, `chapitre6.js:30-93`) | Superficielle (PBS/Corosync absents en nom) | Minimale | Arithmétique (`vm2-c6-e1..e3` quorum/%) | Oui (Ch6 QCM, Exam Q7-8, Q10) | PowerShell STDIN / QCM |
| **Syntaxe PowerShell (`[Console]::In.ReadLine`, `switch`, `if/elseif`, `[math]::Floor`, `-gt/-and/-or`)** | **NON** (0 ligne dans Ch1–6 et `formules.html`) | **NON** | **NON** | **Oui sur 18/18 exercices et `exercices.html`** | Non évaluée directement | PowerShell (rupture) |

**Explication des ruptures** :
1. **Rupture totale langage/domaine** : `admin-vm` exige `b1-linux` en prérequis, enseigne des outils Linux/Proxmox (`KVM`, `LVM`, `vmbr`, `pfSense`), affirme au Ch1 (`L38`) que l’évaluation est « 100 % théorique — pas de manipulation d’outil », puis impose **18 exercices en PowerShell** sans jamais avoir présenté PowerShell une seule fois dans le cours.
2. **Rupture d’exécution** : sans `pwsh` local ni Piston/Oanor distant, les 18 exercices et l’atelier renvoient HTTP 503.
3. **Surface KaTeX (`course-kit.js:655-659`)** : aucune collision active détectée hors `<code>`/`<pre>` dans les HTML générés.

---
