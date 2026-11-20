# Audit Pédagogique, Exercices, Langage & Sources — `b3-virtualisation` (Virtualisation Avancée B3)
> **Navigation Cours `b3-virtualisation`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-virtualisation` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **31/48 (64.6 % strict)**, **34/48 (70.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `36`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **54** tests (`[Cas N]` : 18, `[Question N]` : 0, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **4** |

---

## SECTION 1: OVERVIEW

- **Identifiant canonique / Dossier** : `b3-virtualisation` (`server/courses.js`, `server/content/b3-virtualisation.js`, `server/content/b3-virtualisation/`, `server/exercises/b3-virtualisation/b3-virtualisation.js`)
- **Domaine** : Ingénierie de la virtualisation et infrastructures Datacenter privé (Hyperviseurs Type-1 ESXi/Xen/KVM, dimensionnement CPU/RAM/NUMA, vCenter VCSA, stockage VMFS-6 & vSAN, réseaux vSwitch/VDS, haute disponibilité HA/DRS/vMotion, sauvegarde CBT/VADP, durcissement ESXi et VDI)
- **Niveau visé** : **B3** (Bachelor 3 / L3 ASI)
- **Prérequis déclarés (`scripts/course-kit.js`)** :
  - `admin-vm` (*Administration des Machines Virtuelles B2*)
  - `b1-virtualisation` (*Introduction à la Virtualisation B1*)
- **Objectifs pédagogiques globaux (`server/content/b3-virtualisation.js:31-42`)** : Concevoir et dimensionner des socles de virtualisation d'entreprise : architectures bare-metal Type-1 (VMkernel, Xen Dom0, KVM) et extensions matérielles (VT-x/EPT, AMD-V/RVI), ratios de surallocation vCPU/RAM et topologies NUMA/vNUMA, vCenter VCSA et cycle de vie des VM (`.vmx`, `.vmdk`, snapshots deltas, Resource Pools), stockage SAN/NAS, VMFS-6/VAAI, multipathing NMP et vSAN SPBM (Slack Space 20 %), commutation virtuelle VSS/VDS, VLAN 802.1Q (VST/EST/VGT), durcissement L2 et Traffic Shaping, clustering vSphere HA/DRS/vMotion, sauvegarde CBT/VADP et architectures VDI (Boot Storm).
- **Architecture générée** :
  - **13 fichiers HTML générés** dans `b3-virtualisation/` (+ 2 assets `cours.css`, `cours.js`, soit 15 fichiers) : `index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examen-blanc.html` (`pages/examens-exercices.js`), `chapitres/exercices.html` (`pages/examens-exercices.js`).
  - **6 chapitres** : Module 1 (`free: true`, accès libre) ; Modules 2 à 6 (`free: false`, badge `Réservé B3 et plus` via `lockLabel: 'Réservé B3 et plus'` dans `server/content/b3-virtualisation/pages.js:16`, protégés par `server/middleware/access-control.js:91-104` et `middleware.js`).
  - **48 QCM formatifs** (`8 × 6`, 4 options par question, distribution `[12, 12, 12, 12]` parfaite).
  - **36 flashcards** (`6 × 6`), exactement conformes aux 36 annoncées sur `index.html`, `sommaire.html` et `cartes.html`.
  - **18 exercices** (`vrt3-c1-e1` à `vrt3-c6-e3`, `3` par chapitre), tous au format `[Cas N]` en `language: "analyse"`.
  - **2 examens blancs corrigés** (CC 1 h 30 + EF 2 h 00) sur `chapitres/examen-blanc.html`.
- **Verdict global** : **`NON CONFORME`**
  - Bien que la rédaction technique vSphere 7/8 des 6 chapitres soit dense, structurée et dépourvue de tutoiement, le cours accumule des défauts structurels majeurs : **(1) biais psychométrique massif des QCM** (`70,8 %` ex-aequo et `64,6 %` strict pour l'option la plus longue, atteignant **`100 % (8/8)` au Chapitre 5**) ; **(2) catalogue `chapitres/exercices.html` désynchronisé à 33 %** (6 exercices sur 18 y portent des titres/sujets différents des vrais exercices du chapitre) ; **(3) rupture pédagogique en `vrt3-c6-e1`** qui évalue XenServer `Dom0`/`DomU`/`PV`/`HVM` en Chapitre 6 sans que `PV`/`HVM` aient été enseignés dans le cours ; **(4) promesses mensongères de « Python 3 » et d'« exercices de code exécutables »** sur des grilles textuelles `analyse` rigides ; et **(5) omission intégrale du Module 4 officiel (PowerCLI, Ansible, vRA, vROps, SRM)** et quasi-complète du Module 3 (Citrix).

### Synthèse des constats prioritaires

| ID | Gravité | Catégorie | Constat synthétique & preuve |
|---|---|---|---|
| **PED-C18-05** | **CRITIQUE** | Psychométrie QCM | **Biais de longueur extrême dans les QCM : 31/48 (64,6 %) strict et 34/48 (70,8 %) ex-aequo**, culminant à **8/8 (100,0 %) au Chapitre 5** et **75,0 % en Ch.1, Ch.4 et Ch.6** — l'examen formatif est validable visuellement sans connaissances. |
| **EX-C18-03** | **CRITIQUE** | Cohérence catalogue | **6 exercices sur 18 désynchronisés dans `chapitres/exercices.html`** (`pages/examens-exercices.js:1309-1326`) : les intitulés et objectifs affichés pour `vrt3-c1-e2`, `c1-e3`, `c3-e1`, `c3-e3`, `c6-e1` et `c6-e3` décrivent de tout autres sujets que les exercices réels. |
| **PED-C18-06** | **CRITIQUE** | Rupture leçon→exercice | **Compétence non enseignée évaluée en `vrt3-c6-e1`** : demande d'analyser des rôles XenServer `DOM0`/`DOMU` et modes `PV`/`HVM` en Chapitre 6 (CBT/ESXi/VDI), alors que `PV` et `HVM` n'apparaissent dans **aucun des 6 chapitres** et que `Dom0/DomU` ne sont que cités en Ch.1. |
| **LANG-C18-02** | **CRITIQUE** | Alignement langage | **Fausses promesses « Python 3 » / « code exécutable »** sur `index.html:792,816-817`, `sommaire.html:874`, `atelier.html:925,958`, `exercices.html:1279,1299,1338`, alors que les 18 exercices et l'atelier sont des grilles `analyse` non exécutables. |
| **SRC-C18-02** | **CRITIQUE** | Couverture sources | **Disparition complète de tout le Module 4 source** (`Support de cours Module 4.pdf` : PowerCLI, Ansible `vmware_guest`, vRA, vROps, SRM) et quasi-disparition du Module 3 (Citrix XenCenter/CVAD/PVS) ; **0 épreuve B3** dans `/epreuves/` (`SRC-E55`). |
| **EX-C18-04** | **MAJEUR** | Notation & Calculs | **Formatage ultra-rigide Python `.1f`/`.2f`/`+` sur des grilles `analyse`** (`4:1`, `0GB`, `20.0%` sans `+`, `160%` rejetés à `0/3 FAIL`) + **piège d'arrondi en `vrt3-c6-e3`** (`INC:30.7GB` vs calcul sur `30.72` = `1914.9GB` contre `1914.3GB` à la main). |
| **PED-C18-07** | **MAJEUR** | Cohérence formules/unités | **Incohérence d'unités `1000` vs `1024`** entre `vrt3-c5-e1` (`1 Go = 1000 Mo`, `100 Mo/s`) et `examen-blanc.html` (`64 Go = 65 536 Mo`, `102.4 Mo/s`), et **formules incomplètes dans `formules.html`** (`Delta_Go` sans `DEDUP_RATIO`, `IOPS_Total` sans `CONCURRENT_PCT`). |
| **PED-C18-08** | **MINEUR** | Qualité HTML & Doublons | **Doublons introductifs B1/B2→B3** en Ch.1 (`Type-1 vs Type-2`, `Thin vs Thick`) ; **double préfixe de titre et `&amp;amp;`** dans `index.html:6,9`, `formules.html` (2) et `examen-blanc.html` (2). |

---
