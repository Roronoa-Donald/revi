# Audit du cours : `b3-linux` — Linux Avancé B3 (B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Noyau Linux, Pseudo-FS (/proc, /sys) & Appels Système (`server/content/b3-linux/chapitre1.js`, 279 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Explique avec une grande précision pourquoi un processus en sommeil ininterruptible `D` (*TASK_UNINTERRUPTIBLE*, attente d'I/O disque ou NFS mort) ne peut pas être tué immédiatement par `SIGKILL (kill -9)` tant que l'appel système noyau n'a pas rendu la main.
- **Audit QCM Ch.1** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)** strict et ex-aequo.
- **Audit KaTeX / Mastery** : 0 collision `$ ... $` ; 0 corruption regex `mastery`.

### Chapitre 2 — Initialisation & Gestionnaire de Services Systemd Avancé (`server/content/b3-linux/chapitre2.js`, 269 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Distingue parfaitement l'orthogonalité entre les directives de couplage (`Requires=`, `Wants=`) et les directives d'ordonnancement temporel (`After=`, `Before=`), ainsi que les directives de sandboxing systemd (`ProtectSystem=strict`, `PrivateTmp=yes`, `NoNewPrivileges=yes`).
- **Audit QCM Ch.2** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.
- **Anomalie de rendu (`mastery`)** : Dans `server/content/b3-linux/chapitre2.js:264`, le texte du palier *« En cours d'acquisition »* (`"Difficultés à distinguer Requires= et After= ou écriture de chemins relatifs dans les unités de service."`) contient le signe `=` et déclenche la regex de `scripts/templates/qcm.js:124-135`, qui isole à tort `<span class="mastery-card__formula">Requires= et After= ou écriture de chemins relatifs dans les unités de service</span>`.

### Chapitre 3 — Gestion Avancée du Stockage : LVM, RAID Logiciel & Inodes (`server/content/b3-linux/chapitre3.js`, 297 lignes)
- **Structure** : 6 objectifs, 4 sections, 7 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Très bonne explication du mécanisme Copy-on-Write (COW) des snapshots LVM, des formules de capacité utile RAID 1/5/6 et du piège classique de `No space left on device` causé par une saturation à 100 % des inodes (`df -i`) alors que `df -h` affiche encore 50 % d'espace bloc libre.
- **Audit QCM Ch.3** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.
- **Audit KaTeX / Mastery** : 5 formules LaTeX valides (`$T_0$`, `$(N - 1) \times C$`, `$(N - 2) \times C$`) ; 0 corruption regex `mastery`.

### Chapitre 4 — Isolation & Conteneurisation Noyau : Namespaces & Cgroups v2 (`server/content/b3-linux/chapitre4.js`, 270 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Fait le pont avec le cours `docker` (B2) en démontrant comment un conteneur est construit sous le capot par le noyau Linux via `clone()`/`unshare()` (8 namespaces) et `/sys/fs/cgroup/` (`cpu.max`, `memory.max`, protection des fourches bombes avec `pids.max`).
- **Audit QCM Ch.4** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

### Chapitre 5 — Réseau Avancé Linux : Namespaces, Bridges & Policy Routing (`server/content/b3-linux/chapitre5.js`, 268 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Séquencement complet de la création d'un bridge virtuel et d'une paire `veth` reliant un namespace réseau, explication des priorités de la RPDB (`ip rule`, tables `local` 0, `main` 32766, `default` 32767) et du piège de `ping` vs `dig`/`host` (qui contournent `/etc/nsswitch.conf` et `/etc/hosts`).
- **Audit QCM Ch.5** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

### Chapitre 6 — Sécurité Avancée, Durcissement du Noyau, PAM & Auditing (auditd) (`server/content/b3-linux/chapitre6.js`, 282 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Explique avec finesse pourquoi PAM utilise `required` (qui continue d'évaluer la pile après échec pour masquer à l'attaquant quel module a refusé l'accès) plutôt que `requisite` (arrêt immédiat), et comment `auditd` trace l'AUID (*Audit UID* originel immuable même après `sudo su -`).
- **Audit QCM Ch.6** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

---
