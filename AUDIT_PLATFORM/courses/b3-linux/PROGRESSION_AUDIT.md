# Audit du cours : `b3-linux` — Linux Avancé B3 (B3) — Audit de la Progression Pédagogique
> **Navigation Cours `b3-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT
- **Continuité B1 (`b1-linux`) → B2 (`linux`) → B3 (`b3-linux`, `b3-devops`, `b3-supervision`)** :
  - En B1 (`b1-linux`), l'étudiant découvre l'arborescence FHS, les commandes shell de base, la redirection/pipes et les permissions `rwx`.
  - En B2 (`linux`), il aborde l'administration système intermédiaire (gestion des utilisateurs/groupes, services de base, scripts shell d'automatisation, cron, réseau standard).
  - En B3 (`b3-linux`), la progression théorique s'élève vers l'ingénierie bas niveau du noyau et des infrastructures de production :
    - Ch.1 : Anneaux de privilèges CPU (Ring 0 / Ring 3), VFS, inspection de la `task_struct` via `/proc/[pid]/stat` (états `R`, `S`, `D`, `Z`, `T`, `utime`/`stime`, `rss`), cartographie mémoire `/proc/[pid]/maps` et protection $W \oplus X$ (*Write XOR Execute*), profilage d'appels système avec `strace` (`ptrace(2)`, constantes POSIX `ENOENT`, `EACCES`, `EAGAIN`).
    - Ch.2 : Séquence de boot UEFI $\to$ GRUB2 $\to$ initramfs $\to$ `systemd` (PID 1), anatomie des unités `.service` (`[Unit]`, `[Service]`, `[Install]`, `Type=simple|forking|oneshot|notify`), graphe DAG de dépendances (`Requires=`, `Wants=`, `After=`, `Before=`), *Socket Activation* et requêtes binaires `journalctl` selon les 8 niveaux Syslog RFC 5424 (`0` Emergency à `7` Debug).
    - Ch.3 : Stockage LVM (PV, VG, Physical Extents PE, LV, redimensionnement à chaud `lvextend -r`, snapshots Copy-on-Write COW), grappes RAID logiciel `mdadm` (RAID 1, RAID 5, RAID 6, gestion des *hot spares*), et diagnostic d'épuisement de la table d'inodes (`df -i`) vs saturation des blocs (`df -h`).
    - Ch.4 : Isolation conteneurisée par les 8 Namespaces du noyau (`mnt`, `pid`, `net`, `ipc`, `uts`, `user`, `cgroup`, `time`), commandes `lsns`, `unshare` et `nsenter`, hiérarchie unifiée *Cgroups v2* (`cpu.max`, `memory.max`, `memory.high`, `pids.max`), et calcul du score de sacrifice de l'*OOM Killer* (`/proc/[pid]/oom_score_adj`, immunité à `-1000`).
    - Ch.5 : Réseau virtuel inter-namespaces par paires `veth` et commutateur logiciel *Linux Bridge*, outillage `iproute2` (`ip link`, `ip addr`, `ip route`, `ss`), routage par politiques (*Policy-Based Routing* PBR avec `ip rule` et tables multiples `/etc/iproute2/rt_tables`), et séquence de résolution NSSwitch (`/etc/nsswitch.conf`).
    - Ch.6 : Durcissement du noyau via `/etc/sysctl.d/` (ASLR `kernel.randomize_va_space=2`, `kptr_restrict=2`, `dmesg_restrict=1`, `tcp_syncookies=1`, protection des liens `fs.protected_hardlinks=1`), pile modulaire d'authentification PAM (`required`, `requisite`, `sufficient`, `optional`), et traçabilité d'élévation de privilèges (`uid != 0` $\to$ `euid == 0`) avec `auditd` (`auditctl`, `ausearch`, `aureport`).
- **Contrôle d'accès (`free`)** : `free: true` sur Ch.1 (`chapitre1.js:14`), `free: false` explicite sur Ch.2 à Ch.6.

---
