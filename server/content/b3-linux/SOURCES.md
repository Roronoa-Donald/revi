# Sources du cours `b3-linux` — Gestion des utilisateurs et des groupes (Linux B3)

## Support d'origine unique

- **Fichier** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx`
- **Volume** : 14 diapositives.
- **Portée** : Gestion des utilisateurs, des groupes, des fichiers système (`/etc/passwd`, `/etc/shadow`, `/etc/group`), des permissions (`rwx`, `chmod`, `chown`, `chgrp`, `chmod g+s`), des politiques de mots de passe (`chage`, `passwd -l/-e`, PAM `pam_pwquality.so`), de la délégation fine avec `sudo` / `visudo` et des bonnes pratiques d'audit (`getent passwd`, `awk`, `Defaults logfile`).

Les six anciens chapitres du dépôt (noyau `/proc`, `systemd`, LVM/RAID, Cgroups v2, PBR, `sysctl`/`auditd`) ne reposaient sur aucun support présent dans `proba_archives_raw/COURS_B3/`. Ils ont été rangés dans `server/content/b3-linux/archive-non-sources/` comme **non sourcés** et retirés du parcours publié.

## Correspondance diapositive par diapositive

| Diapositive | Sujet dans le support | Chapitre reconstruit |
| --- | --- | --- |
| Diapo 1 | Titre : « Gestion des utilisateurs et des groupes » | Ch. 1 |
| Diapo 2 | Pourquoi gérer les utilisateurs ? Isolation des tâches ; traçabilité (UID, `/var/log/auth.log`, `journalctl`) | Ch. 1 (intro) & Ch. 3 (traçabilité / audit) |
| Diapo 3 | Sécurité par défaut (service web Apache sous `www-data`, pas d'accès `root`) | Ch. 1 |
| Diapo 4 | `useradd -m -s /bin/bash -c "Alice Dubois" alice` | Ch. 1 |
| Diapo 5 | `usermod -aG dev alice` ; `usermod -e 2025-12-31 alice` | Ch. 1 |
| Diapo 6 | En coulisses : édition automatique de `/etc/passwd`, `/etc/shadow`, `/etc/group` ; UID à partir de `1000` ; GID primaire = UID sauf `-g` | Ch. 1 |
| Diapo 7 | Deux types de groupes : primaire (`/etc/passwd`) et secondaires (partage de ressources) | Ch. 1 |
| Diapo 8 | `groupadd -g 1500 webdev`, `groupdel webdev`, `id alice`, `groups alice` | Ch. 1 |
| Diapo 9 | Format de `/etc/passwd` (7 champs séparés par `:`) | Ch. 1 |
| Diapo 10 | Format de `/etc/shadow` (9 champs séparés par `:`, empreinte, verrou `!`, expiration) | Ch. 1 & Ch. 2 |
| Diapo 11 | Permissions `rwx` (`u`, `g`, `o`), `chmod 750`, `chown alice:webdev`, `chgrp dev`, `chmod g+s` (`setgid`) | Ch. 2 |
| Diapo 12 | `chage -M 90`, `passwd -l`, `passwd -e`, PAM `password requisite pam_pwquality.so minlen=12 dcredit=-1 ucredit=-1 lcredit=-1` | Ch. 2 |
| Diapo 13 | `visudo`, règles `sudoers` (`ALL=(root)`, `%admin ALL=(ALL:ALL) ALL`, `NOPASSWD:`) | Ch. 3 |
| Diapo 14 | Bonnes pratiques & erreurs à éviter (`getent passwd`, `awk -F: '$3 >= 1000 {print $1}' /etc/passwd`, groupes, `Defaults logfile="/var/log/sudo.log"`, éviter `chmod 777`, édition manuelle de `/etc/passwd`, comptes de test `test`/`admin123`) | Ch. 1, Ch. 2 & Ch. 3 |

## Statut de vérification des commandes (simulateur vs analyse)

- **Terminal simulé (`shell-sim`)** : les commandes qui modifient l'état d'administration (`useradd`, `usermod`, `userdel`, `groupadd`, `groupdel`, `chage -M`, `passwd -l/-e`, `chown`, `chgrp`, `sudo`) ainsi que `getent passwd` sur des fichiers fictifs sont exécutées en mémoire dans `assets/js/engines/shell-sim-engine.js` et testées unitairement (`tests/shell-sim-b3-users.test.js`). Aucune commande n'a été exécutée avec `sudo` sur la machine hôte : leurs sorties et effets réels sur un serveur Debian/root de production restent marqués **NON VÉRIFIÉ**.
- **Exercices `analyse` uniquement (sans simulation)** : `chmod g+s` (`setgid`), configuration PAM (`pam_pwquality.so`), édition `visudo` / `/etc/sudoers`, `Defaults logfile`, `awk -F: '$3 >= 1000 {print $1}' /etc/passwd`, lecture de `/var/log/auth.log` et `journalctl`.
