# Audit du cours : admin-vm — Administration des Machines Virtuelles (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `admin-vm`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

- **Sources brutes trouvées dans `/home/rd/Desktop/proba_archives_raw/administration machine virtuel/administration machine virtuel/`** (16 fichiers) :
  - `Syllabus_B2_IT_Administration-des-Machines-Virtuelles.pdf` (18 p., B2COM0208, 24 h = CM 8 h + TP 14 h + TD 2 h, 8 modules, *Elom MENSAH*).
  - `MODULE_PREREQUIS_VIRTUALISATION_DETAILLE.pdf` (14 p.) et `_SLIDES.pdf` (18 p.) : Module 0 (VBS, Hyper-V, Windows 11 24H2, macOS VMware Fusion / Parallels / UTM).
  - `Introduction-a-la-Virtualisation.pdf` (22 p.) et `_Détaillé.pdf` (6 p.) : Module 1 → Ch1.
  - `Module2_Installation-et-Configuration-des-Hyperviseurs.pdf` (22 p.) et `_Détaille.pdf` (19 p.) : TP Proxmox VE, CLI `pveproxy`/`pvesm`/`pveum`/`pvesh`/`iptables` → **TP entièrement absent de Ch2**.
  - `Module-3-Creation-et-Gestion-des-Machines-Virtuelles_Cours_Détaillé_V2FFF.pdf` (20 p.) et `_Cours_Magistral_VF.pdf` (20 p.) : TP1 Ubuntu/Debian, hotplug → Ch3 simplifié.
  - `Module4_Stockage-et-Gestion-des-Volumes.pdf` (22 p.) et `_Détaillé.pdf` (18 p.) : CLI `pvcreate`/`vgcreate`/`lvcreate`/`lvextend`/`mkfs.ext4`/`pvesm`/`qm`, cas *LomeTech Datacenter* → **CLI et cas d’étude absents de Ch4**, remplacés en tête par un encart `(Épreuve Officielle B2)` VMware Broadcom.
  - `Module5_Reseau-Virtualise-et-Segmentation_VFF1.pdf` (20 p.) et `Module5_Détaillé.pdf` (13 p.) : TP1–TP4 Bridges/VLANs/DMZ/pfSense + étude de cas *NetConnect Lomé* → **TP absents de Ch5**.
  - `Module-6_Administration-des-Machines-Virtuelles_Détaillé.pdf` (24 p.) et `TP_PBS_ENRICHI_COMPLET_FINAL.pdf` (26 p.) : HA Manager, Corosync, `pvecm`, `proxmox-backup-manager`, `proxmox-backup-client`, déduplication/AES-256 → **CLI et PBS absents de Ch6**.
  - **`TP_Module6.pdf` (4,66 Mo)** : **corrompu / non inspectable** (`Invalid XRef entry 0 / Missing 'endstream'`).
- **Verdict d’alignement** : Le cours publié reprend le squelette notionnel des Modules 1–6 d’Elom MENSAH, mais **a vidé les 14 heures de travaux pratiques Proxmox/LVM/pfSense/PBS**, ignoré le Module 0 prérequis, injecté deux références Broadcom VMware externes, et substitué aux TP Linux/Proxmox des scripts arithmétiques PowerShell sans aucun lien avec les documents originaux.

---
