# Audit du cours : b1-virtualisation — Virtualisation des serveurs : le serveur fainéant et les machines ambitieuses (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-virtualisation`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Architecture générale** : Sur le papier, la trame déroule les temps de la fable (*Constat → Partage → Services → Consolidation → Surcharge → Argumentaire*), auxquels `enrichissements.js` greffe des notions systèmes réelles de virtualisation B1 (hyperviseurs & VT-x en Ch.2, anatomie/overcommit/disques en Ch.3, réseaux virtuels en Ch.4, snapshots/clones/OVA en Ch.5, atelier pratique `VBoxManage`/Debian en Ch.6).
- **Ruptures et sauts dans la progression** :
  - **Rupture langage Bash vs `analyse` (systémique)** : `server/content/b1-virtualisation.js:11-16, 50-51, 57`, `chapitres-1-3.js:101, 258`, `chapitres-4-6.js:111, 410` et `atelier.html` (`pages.js:148, 171-216`) annoncent un entraînement en **scripts Bash exécutés** (avec algorithmes, boucles, `Case incomplet`, `Entrée du programme`, service d'exécution distant), alors que `pages.js:56-61` et les 18 fiches (`server/exercises/b1-virtualisation.js`) basculent en mode `analyse` sans code Bash ni exécution.
  - **Déconnexion entre la fable/exercices et les apports techniques réels (`enrichissements.js`)** : alors que `enrichissements.js` enseigne enfin la virtualisation concrète (Type 1/2, VT-x/AMD-V, vCPU, VDI/VMDK/VHDX/QCOW2, NAT/pont/interne/host-only, snapshots/clones/OVA, `VBoxManage`), la quasi-totalité des 18 exercices (`vt-c1-e1..vt-c6-e3`), tout le `Mémo` (`pages.js:270-366`), les 2 examens blancs et les 10 questions du QCM final (`383-456`) restent enfermés dans des calculs arithmétiques fictifs issus de la fable (`48 min`, `ceil(cout/vm)`, `90/90/500`, `v/e/s`, capacité `200`).
  - **Saut brutal B1 → B2/B3 sur `exercices/exercices.html` (`pages.js:526-579`)** : sans aucune transition ni chapitre préparatoire, la page d'exercices supplémentaires demande de dimensionner un stockage partagé `SAN iSCSI / NFS`, un cluster `HA N+1` avec `heartbeat`, le `vMotion`, les `VLANs`, de comparer VM et conteneurs `Docker / LXC`, et d'établir un `PRA` (`RPO`/`RTO`) avec sauvegardes dédupliquées.

---
