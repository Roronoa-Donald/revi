# Audit Pédagogique, Exercices, Langage & Sources — `b3-virtualisation` (Virtualisation Avancée B3) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-virtualisation`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SECTION 6: SOURCE_DOCUMENT_ALIGNMENT

### Inventaire brut `/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/virtulisation/`
Le dossier source brut (orthographié `virtulisation/` dans l'archive) contient **4 PDF** rédigés par **M. Caleb Benaja AGOUTOCO-POKO** (*Virtualisation (VMWare, Citrix et vSphere)*, Classes : L3-ASI, 2025/2026) :
1. **`Support de cours Module 1 .pdf`** (295 417 octets, 10 pages) — *Introduction à la Virtualisation* : physique vs virtuel, 5 types de virtualisation (serveurs, stockage, réseau, applications, VDI), VMware/Citrix/Hyper-V/KVM, Type 1 vs Type 2, **3 TPs** (Hyperviseur Type 2 VirtualBox/Workstation, Benchmarking physique vs VM, Réseau virtuel Host-Only/Bridge).
2. **`Support de cours Module 2 .pdf`** (229 055 octets, 9 pages) — *Technologies et solutions du marché* : vSphere (ESXi, vCenter, vMotion, vSAN, NSX), Citrix Hypervisor (XenServer, XenCenter), Proxmox VE, choix par taille d'entreprise, **3 TPs** (ESXi & vSphere Client, Déploiement Citrix Hypervisor + XenCenter + CVAD, Benchmarking comparatif ESXi/Citrix/Hyper-V).
3. **`Support de cours Module 3 .doc.pdf`** (308 478 octets, 8 pages) — *Virtualisation avec Citrix* : Citrix Hypervisor, installation et prérequis, XenCenter, **Citrix Virtual Apps et Virtual Desktops** (Delivery Controller, ferme, Citrix Director, MFA, Citrix Provisioning Services, vGPU), **4 TPs** (Citrix Hypervisor, VM XenCenter, Publication Notepad/Word sur Citrix Workspace, HA Citrix sur stockage partagé).
4. **`Support de cours Module 4.pdf`** (623 421 octets, 14 pages) — *Gestion avancée des infrastructures virtualisées* :
   - 4.1 **Automatisation et Orchestration** : **VMware vRealize Automation (vRA)**, **Scripts PowerCLI** (`Connect-VIServer`, `New-VM`, `Stop-VM`), **Ansible YAML** (`vmware_guest`).
   - 4.2 **Haute disponibilité et reprise après sinistre** : Clusters, HA, **Fault Tolerance (FT)** (tableau HA vs FT), **Site Recovery Manager (SRM)**.
   - 4.3 **Supervision et optimisation** : **VMware vRealize Operations Manager (vROps)**, détection et résolution de goulots.
   - **2 TPs** : **TP 1 PowerCLI** (`Install-Module VMware.PowerCLI`, `Get-Module`, `Connect-VIServer`, `New-VM`, `Start-VM`, `Stop-VM`, `Get-VM`) et **TP 2 VMware High Availability (HA)** dans vSphere Client.

### Comparaison Sources → Plateforme (`SRC-E54`, `SRC-E60`)
- **Enrichissement technique considérable côté VMware vSphere 7/8** : La plateforme comble largement la brièveté des Modules 1–2 du PDF brut (très conceptuels) en apportant une véritable profondeur d'architecture VCP/Datacenter (`VT-x/EPT`, `NUMA`, `VCSA`, `.vmx/.vmdk/-delta/-vswp`, `VMFS-6/VAAI ATS`, `NMP`, `vSAN SPBM`, `VDS/VST/EST/VGT`, `Port Group Security`, `FDM/Heartbeat`, `vMotion pre-copy/SDPS`, `CBT/VADP/VSS`, `Lockdown/TPM 2.0`, `Boot Storm`).
- **Omissions majeures par rapport aux supports officiels L3-ASI de M. AGOUTOCO-POKO** :
  - **Module 4 (14 p.) évacué sur ses piliers d'automatisation, de supervision et de PRA** : **0 mention** de `PowerCLI`, **0 mention** d'`Ansible` (`vmware_guest`), **0 mention** de `vRealize Automation (vRA)`, **0 mention** de `vRealize Operations (vROps)` et **0 mention** de `Site Recovery Manager (SRM)` dans l'ensemble des 6 chapitres (`chapitre1.js`..`chapitre6.js`). Le TP1 PowerCLI officiel est totalement absent, alors même que la plateforme dispose d'exercices PowerShell dans d'autres cours (`rd_winserver`, `admin-vm`) !
  - **Module 3 (Citrix, 8 p.) réduit à la portion congrue et incohérent avec `vrt3-c6-e1`** : `XenCenter`, `Delivery Controller`, `Citrix Director` et `Citrix Provisioning Services (PVS)` disparaissent des leçons ; seul `Citrix HDX/ICA` survit en Ch.6, tandis que `vrt3-c6-e1` interroge sur `XenServer` `DOM0`/`DOMU`/`PV`/`HVM` sans que `PV`/`HVM` ne figurent ni dans le cours en ligne ni même dans le Module 3 PDF !
  - **Zéro TP pratique** : Les 12 TP guidés des 4 modules PDF (ESXi, XenCenter, PowerCLI, HA) sont entièrement remplacés par des grilles textuelles `analyse`.
  - **Absence d'annales B3 dans `/epreuves/` (`SRC-E55`)** : Le lien `/epreuves/index.html` du menu conduit uniquement à des sujets B2 (aucune épreuve B3 Virtualisation).
