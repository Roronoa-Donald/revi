# Audit Pédagogique, Exercices, Langage & Sources — `b3-virtualisation` (Virtualisation Avancée B3) — Audit de la Progression Pédagogique
> **Navigation Cours `b3-virtualisation`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 2: PROGRESSION_AUDIT

### Continuité B1 (`b1-virtualisation`) → B2 (`admin-vm`) → B3 (`b3-virtualisation`)
La comparaison directe des trois niveaux révèle à la fois une **vraie montée en complexité technique** sur VMware vSphere 7/8 et **d'importantes incohérences transversales** :
- **B1 (`b1-virtualisation`)** : Repose sur une fable (*« Le serveur fainéant et les machines ambitieuses »*) complétée par `enrichissements.js` (Type 1 vs Type 2, `VT-x`/`AMD-V`, formats `VDI/VMDK/VHDX/QCOW2`, modes réseau VirtualBox, snapshots/OVA, TP `VBoxManage`), mais avec 18 exercices `analyse` bloqués sur les calculs fictifs de la fable (`48 min`, `70 %`) et des promesses Bash mensongères.
- **B2 (`admin-vm`)** : Enseigne théoriquement Proxmox VE / KVM / LVM / `vmbr` / VLAN / Corosync / PBS (en omettant les commandes CLI des PDF d'Elom Mensah), introduit les notions de templates, clones, `thin`/`thick`, HA et migration, mais souffre d'une contradiction frontale (*« 100 % théorique »* vs 18 exercices **PowerShell** jamais enseigné).
- **B3 (`b3-virtualisation`)** :
  - **Doublons B1/B2 → B3** : Le Module 1 de B3 ré-enseigne les bases `Hyperviseur Type-1 vs Type-2` (avec `VirtualBox` et `Workstation` comme en B1 Ch.2 et B2 Ch.1) et `Thin vs Thick` (`B1 Ch.3`, `B2 Ch.4`). Le Module 2 reprend `Snapshots` (`B1 Ch.5`, `B2 Ch.3`), et le Module 5 reprend `HA` et `vMotion` (`B2 Ch.6`).
  - **Apports spécifiques légitimes de B3** : B3 élève nettement le niveau vers l'ingénierie Datacenter chiffrée : `Intel EPT / AMD RVI / VT-d`, ratios `vCPU:pCPU` et `%RDY`, cascade mémoire `TPS → Ballooning → Compression → .vswp`, topologie `NUMA/vNUMA`, architecture `VCSA Photon OS`, fichiers VM (`.vmx`, `-flat.vmdk`, `-delta.vmdk`, `.vswp`), `Resource Pools` (`Shares/Reservations/Limits`), `VMFS-6 / VAAI ATS`, `NMP Round Robin`, `vSAN SPBM & Slack Space 20%`, `VDS`, `VST/EST/VGT (4095)`, `Token Bucket`, `FDM Master/Slave` (`UDP 8182`), modèle de pré-copie `vMotion` / `SDPS`, `CBT (-ctk.vmdk)` / `VADP` / `VSS`, `Lockdown / TPM 2.0`, et `VDI / Boot Storm`.
  - **Rupture de pile & d'outillage B2 → B3** : B2 est orienté **Linux/Proxmox/KVM/LVM/PBS** (évalué à tort en PowerShell), puis B3 bascule à 95 % sur **VMware vSphere 7/8** (plus un exercice isolé `XenServer Dom0/DomU`), sans jamais pratiquer ni `PowerCLI` (pourtant présent dans le Module 4 PDF de B3 !), ni `Proxmox`, ni `vSphere`.

### Cohérence interne de la progression (Modules 1 → 6)
- **Absence de prérequis internes pour `vrt3-c6-e1` (`XenServer Dom0/DomU/PV/HVM`)** : Le chapitre 6 traite exclusivement de `CBT/VADP`, `Sécurité ESXi (Lockdown/TPM)` et `VDI (Horizon/Citrix HDX/Boot Storm)`. Y insérer l'exercice `vrt3-c6-e1` sur l'architecture interne `XenServer Dom0/DomU` et les modes `PV`/`HVM` constitue une rupture thématique nette — d'autant que **`PV` et `HVM` ne sont définis dans aucun chapitre** du cours.
- **Déséquilibre théorie vs exercice en Ch.1 & Ch.3** : Le Chapitre 1 consacre deux sections entières aux **topologies NUMA/vNUMA** et aux **formats VMDK (Thin/Lazy/Eager)**, mais aucun exercice du Ch.1 ne les évalue (`vrt3-c1-e2` porte sur TPS/Ballooning/Swap et `vrt3-c1-e3` sur Type 1/Type 2/Conteneur) ; inversement, le `Thin vs Thick` est déplacé en Ch.3 (`vrt3-c3-e1`) et l'I/O Type 2/Conteneur en Ch.1 (`vrt3-c1-e3`).

---
