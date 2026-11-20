# Audit du cours : b1-virtualisation — Virtualisation des serveurs : le serveur fainéant et les machines ambitieuses (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-virtualisation`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Scripts **Bash** sur les règles du parc | **Oui** (`b1-virtualisation.js:11-57`, Ch.1/2/4/6, `atelier.html:171-206`) | Partiel (pièges STDIN/Case) | Exemple STDIN/STDOUT en `atelier.html` (`178-185`) | **Non (0 exo Bash)** | **Non** | **Rupture totale** : promis en Bash, exécuté/évalué en `analyse` texte |
| Constat 80 % / `48 min` / facture kWh | Ch.1 (`chapitres-1-3.js:57-92`) | Oui | Oui | `vt-c1-e1..e3` | QCM Ch.1, Examen 1 Ex.1 | `analyse` (`kWh` rejeté en `vt-c1-e3`) |
| Hyperviseur Type 1 vs Type 2 | Ch.2 (`enrichissements.js:37-53`) | Oui | Oui (tableau ESXi/VirtualBox) | Partiel (`vt-c2-e1`) | QCM Ch.2 Q9 | `analyse` (absent de `formules.html` et Examens) |
| **VT-x / AMD-V** (BIOS, `vmx`/`svm`) | Ch.2 (`enrichissements.js:55-70`) | Oui | Oui (`lscpu`, `systeminfo`) | **Non (0 exo)** | QCM Ch.2 Q10 seulement | Absent des 18 exos, du mémo et des examens |
| Anatomie VM (`vCPU`), **overcommit** (`2:1`), **disques** (`VDI`/`VMDK`/`VHDX`/`QCOW2`, `thin`/`thick`, `qemu-img`) | Ch.3 (`enrichissements.js:94-148`) | Oui | Oui | Partiel (`vt-c5-e3` sur vCPU, notation `1.5:1` rejetée !) | QCM Ch.3 Q9–Q10 seulement | **Rupture** : exos Ch.3 restent bloqués sur l'inventaire fictif et le seuil `70 %` |
| **Modes réseau** (NAT, Pont, Interne, Host-Only, `--natpf1`) | Ch.4 (`enrichissements.js:169-188`) | Oui | Oui (tableau + IPs) | **Non (0 exo)** | QCM Ch.4 Q9–Q10 seulement | Absent des 18 exos, du mémo et des examens |
| **Snapshots, Clones (complet/lié), Export OVA** | Ch.5 (`enrichissements.js:211-231`) | Oui | Oui (`VBoxManage`) | Snapshot en `vt-c3-e2` seul (`0` sur clone/OVA) | QCM Ch.5 Q9–Q10 | Absent du mémo et des examens |
| **Atelier `VBoxManage` Debian** (`createvm`, `createmedium`, `startvm`) | Ch.6 (`enrichissements.js:252-286`) | Oui | Oui (5 étapes) | **Non (0 exo)** | QCM Ch.6 Q9–Q10 seulement | Absent des 18 exos, du mémo et des examens |
| Grille `90/90/500`, `v/e/s`, plafond `ceil`, placement *first-fit* | Ch.3–6 (récit ludique) | Oui | Oui | `vt-c3-e3` à `vt-c6-e3` | 100 % des Examens & Mémo | `analyse` (règles inventées de l'ancien jeu Bash) |
| **Proxmox VE, SAN iSCSI/NFS, HA N+1, vMotion, VLANs, Docker/LXC, PRA (RPO/RTO)** | **Non (`0` dans Ch.1–6)** | **Non** | **Non** | `exercices.html` (`pages.js:526-576`) | Cahier des charges Dossier vide | **Hors-programme B2/B3** |

---
