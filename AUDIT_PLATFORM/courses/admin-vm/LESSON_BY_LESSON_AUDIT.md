# Audit du cours : admin-vm — Administration des Machines Virtuelles (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `admin-vm`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Introduction à la virtualisation (`server/content/admin-vm/chapitre1.js:1-155`)
- **A. Intro (`situation`, `objectives`)** : `L16-26`. Analogie de l’immeuble fidèle au PDF Module 1 (`Introduction-a-la-Virtualisation_Détaillé.pdf:102`).
- **B. Explication** : `L28-94`.
  - **Contradiction bloquante (`L37-40`)** : `box('tech', 'Une évaluation théorique')` écrit : `'L’évaluation de ce module est 100 % théorique : on attend des définitions claires, des comparaisons justes et la capacité à relier les notions — pas de manipulation d’outil.'` — en contradiction frontale avec `atelier.html` et les 18 exercices PowerShell notés de ce même cours.
  - Explication très claire de consolidation, économies, types de virtualisation (`serveur`, `poste VDI`, `stockage`, `réseau`), type 1 vs type 2, vocabulaire (`host`, `guest`, `vCPU`, `snapshot`, `template`, `cluster`). **Aucune mention de PowerShell.**
- **C. Exemples** : `L53-55` (PME 4 serveurs → 1 serveur + NAS). Correct mais uniquement conceptuel.
- **D. Mémorisation** : `L107-155`. **Tutoiement à `L144`** (`'passe aux prérequis'`).
- **E. Vérification / QCM** : `L96-105` (8 QCM à 3 options). Distribution `[3, 3, 2]`, **`6/8` (`75 %`) biais d’option la plus longue** (`5/7` sur strictement longues).
- **Verdict chapitre** : **Contradiction frontale (« 100 % théorique ») avec les exercices, doublon d’introduction B1, et biais QCM à 75 %.**

### Chapitre 2 — Prérequis et architecture des hyperviseurs (`server/content/admin-vm/chapitre2.js:1-159`)
- **A. Intro** : `L16-26`. Claire.
- **B. Explication** : `L28-98`.
  - Couvre prérequis matériels (VT-x/AMD-V, RAM, I/O, VT-d/IOMMU, Secure Boot), virtualisation imbriquée (`nested`), pile KVM (noyau, QEMU, libvirt), plan de données vs plan de gestion.
  - **Perte massive par rapport aux sources brutes** : Le `MODULE_PREREQUIS_VIRTUALISATION_DETAILLE.pdf` (14 pages : désactivation VBS / Memory Integrity / Hyper-V sous Windows 11, configuration VMware Fusion / Parallels / UTM sous macOS) est résumé en 12 lignes superficielles ; et **le Module 2 source (`Module2_Installation-et-Configuration-des-Hyperviseurs.pdf` : 5 h dont 3 h de TP sur installation Proxmox VE, `pveproxy`, `pvesm`, `pveum`, `pvesh`, `iptables`) est totalement absent** — Proxmox n’est même pas installé ni manipulé ici !
- **C. Exemples** : `L48-63, L79-95`. Uniquement descriptifs, zéro commande `virsh`, `pvesh`, `lsmod | grep kvm` ou `lscpu`.
- **D. Mémorisation** : `L111-159`. **Tutoiement à `L148`** (`'passe au cycle de vie'`).
- **E. Vérification / QCM** : `L100-109` (8 QCM à 3 options). Distribution `[3, 2, 3]`, `4/8` (`50 %`) biais option longue.
- **Verdict chapitre** : **Bon résumé théorique KVM/nested, mais perte complète des TP d’installation Proxmox VE du Module 2 et du guide pratique VBS/macOS.**

### Chapitre 3 — Cycle de vie et ressources des VM (`server/content/admin-vm/chapitre3.js:1-154`)
- **A. Intro** : `L16-26`. Bonne mise en situation sur la multiplication anarchique des VM.
- **B. Explication** : `L28-93`.
  - Couvre concepts (VM, template, clone, snapshot), cycle de vie en 4 phases (`conception`, `provisioning`, `exploitation`, `retrait`), allocation vCPU/RAM/thin-thick, identité réseau (IP/MAC/hostname) et clones complets/liés.
  - **Perte par rapport au Module 3 source** (`Module-3-..._Cours_Détaillé_V2FFF.pdf`, 20 p.) : disparaissent l’upload ISO, le TP1 de création de VM Ubuntu Server / Debian sous Proxmox, les réglages VirtIO/hotplug, `qm create/clone/template/snapshot`.
- **C. Exemples** : `L30-92`. Propres mais sans aucune commande `qm` ni capture d’écran ou paramètre Proxmox concret.
- **D. Mémorisation** : `L106-154`. **Tutoiement à `L143`** (`'passe au stockage'`).
- **E. Vérification / QCM** : `L95-104` (8 QCM à 3 options). Distribution `[2, 3, 3]`, `4/8` (`50 %`) biais option longue.
- **Verdict chapitre** : **Synthèse claire du cycle de vie, mais appauvrie par la suppression de toute pratique Proxmox/KVM.**

### Chapitre 4 — Stockage et gestion des volumes (`server/content/admin-vm/chapitre4.js:1-154`)
- **A. Intro** : `L16-26`. Claire et justifiée (le stockage comme SPOF de la plateforme).
- **B. Explication** : `L28-93`.
  - **Encart greffé (`L30-32`)** : intitulé `"Allocation des Disques Virtuels : Thin Provisioning vs Thick Provisioning (Épreuve Officielle B2)"` citant deux articles **Broadcom VMware** (`consultés le 30 octobre 2026`). Le libellé `(Épreuve Officielle B2)` dans un titre de section trahit une insertion orientée examen/audit au milieu d’un chapitre centré sur Proxmox/LVM.
  - Couvre LVM (PV, VG, LV, LVM-thin), Directory/ZFS/Ceph, NFS vs iSCSI, snapshots vs backup, stratégie GFS (7 j / 4 sem. / 6–12 mois) et règle 3-2-1.
  - **Perte des commandes CLI** : `pvcreate`, `vgcreate`, `lvcreate`, `lvextend`, `mkfs.ext4`, `pvesm`, `vzdump` et l’étude de cas *LomeTech Datacenter* présents dans `Module4_Stockage-et-Gestion-des-Volumes.pdf` sont complètement absents.
- **C. Exemples** : `L49-90`. Concepts bien posés, mais aucune syntaxe LVM réelle.
- **D. Mémorisation** : `L106-154`. **Tutoiement à `L143`** (`'passe au réseau virtualisé'`).
- **E. Vérification / QCM** : `L95-104` (8 QCM à 3 options). Distribution `[3, 2, 3]`. **Biais sévère d’option longue : `7/8` (`87,5 %`)** (`6/7` parmi strictement longues).
- **Verdict chapitre** : **Clair conceptuellement, mais vidé de ses commandes LVM/Proxmox et fortement biaisé au QCM (`87,5 %` option longue).**

### Chapitre 5 — Réseau virtualisé et segmentation (`server/content/admin-vm/chapitre5.js:1-156`)
- **A. Intro** : `L16-26`. Bonne mise en situation (VM web accessible mais base isolée).
- **B. Explication** : `L28-95`.
  - Couvre bridge (`vmbr`), NAT, VLAN 802.1Q (tagging, 10 utilisateurs / 20 serveurs / 30 DMZ), DMZ et pare-feu (pfSense/OPNsense), diagnostic en 4 étapes (`connectivité`, `chemin`, `filtrage`, `segmentation`).
  - **Suppression totale des 4 TP du Module 5 source** (`Module5_Reseau-Virtualise-et-Segmentation_VFF1.pdf` slide 3 : `TP1 à TP4 — Bridges, VLANs, DMZ, pfSense` et étude de cas *NetConnect Lomé*).
- **C. Exemples** : `L54-60` (VLAN 10/20/30), `L82-89` (scénario DMZ + pare-feu). Clairs, pertinents.
- **D. Mémorisation** : `L108-156`. **Tutoiement à `L145`** (`'passe à l’administration avancée'`).
- **E. Vérification / QCM** : `L97-106` (8 QCM à 3 options). Distribution `[2, 3, 3]`, `5/8` (`62,5 %`) biais option longue.
- **Verdict chapitre** : **Bon modèle mental réseau (bridge vs firewall, DMZ sans BDD), mais dépourvu des TP `vmbr`/VLAN/pfSense attendus en B2.**

### Chapitre 6 — Administration avancée (`server/content/admin-vm/chapitre6.js:1-154`)
- **A. Intro** : `L16-26`. Bonne problématique de contention et panne de nœud.
- **B. Explication** : `L28-93`.
  - Couvre réservations, limites, shares ; cluster, quorum, fencing, failover ; migration (lien Broadcom vMotion `L91`) ; sauvegarde avancée (déduplication, chiffrement, restauration granulaire), monitoring, sécurité hôte.
  - **Perte complète de la substance technique Module 6 + TP PBS** : les sources (`Module-6_..._Détaillé.pdf` et `TP_PBS_ENRICHI_COMPLET_FINAL.pdf`, 26 p.) détaillaient `Corosync`, `pvecm`, `Proxmox HA Manager`, `proxmox-backup-manager`, `proxmox-backup-client`, déduplication Zstandard/AES-256. Ici, **pas une seule commande ni le nom même de PBS (`Proxmox Backup Server`) ou `Corosync` n’apparaît** dans les sections !
- **C. Exemples** : `L36, L53, L61-68`. Exemples verbaux uniquement.
- **D. Mémorisation** : `L106-154`. Aucun tutoiement dans `bands` ici (`'le cours est bouclé'`).
- **E. Vérification / QCM** : `L95-104` (8 QCM à 3 options). Distribution `[3, 3, 2]`. **Biais critique d’option longue : `7/8` (`87,5 %`)**.
- **Verdict chapitre** : **Trop superficiel pour un module B2 de fin de parcours (ni `Corosync`, ni `pvecm`, ni `PBS`), avec biais QCM de `87,5 %`.**

### Page héritée `admin-vm/qcm-100.html` (358 lignes)
- Non liée depuis la navigation actuelle, mais servie directement. Repose sur une **ancienne structure à 7 chapitres** (`span class="qcm-badge ch7"`, avec un lien `chapitres/chapitre6.html` dupliqué pour le Chapitre 7).
- Défauts psychométriques massifs vérifiés : sur 100 questions, **`99/100` ont la bonne réponse en position `0` (A)** (`1/100` en B), et **`92/100` ont la bonne réponse comme option la plus longue** (`90/97` sur les longueurs strictement maximales) !

---
