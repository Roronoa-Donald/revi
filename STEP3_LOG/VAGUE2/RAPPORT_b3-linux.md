# Vague 2 — rapport de fin de cours : travaux préalables + `b3-linux` (Ch. 1 à 3, option b)

Branche locale `vague-0` (aucun push, aucune fusion dans `main`).

## 1. Travaux préalables committés sur `vague-0`
- **`c81f801e` — `A_FAIRE.md`** : neutralisation juridique `b1-droit` (`dr-c3-e2` civil, `dr-c6-e3` hors CIMA, retrait « 5 ans » et citation Carbonnier, ordre public immédiat au Ch. 5) ; `cours.js` chronomètre sur `endAt - Date.now()`, suppression de la création tardive de session d'examen, plafond serveur `durationMinutes` dans `server/routes/qcm.js` ; `A_FAIRE.md` vidé.
- **`a33c066d` — Automatisation Section 4** : `scripts/lib/v2-quality-checks.js` (exemple résolu distinct des exercices, amorces QCM distinctes, 0 fuite HIGH), `scripts/check-v2-chapter.js`, `--check-openings` (`check-qcm-quality.js`), `--v2-checks` (`lint-course-dictates-exercise.js`) et `tests/v2-quality-checks.test.js`.
- **`184e1693` — Audit des cours livrés + alignement PDF `b1-droit`** : passage de `check-v2-chapter.js --all-errors` sur les 28 chapitres livrés (`b1-linux`, `b1-algo`, `b1-python`, `b1-droit`), correction des 4 bloquants G8 (`b1-linux` Ch. 4–5, `b1-algo` Ch. 7 & 10) ; alignement strict de `b1-droit` Ch. 1–5 sur le PDF source (`Introduction au Droit_B1 IT_cdp_MILILA_2026_VF.pdf`, 53 p.), création de `server/content/b1-droit/SOURCES.md` et étiquetage du Ch. 6 en *Complément hors programme* (retiré du simulateur d'examen).

## 2. Livré (`b3-linux` — Gestion des utilisateurs et des groupes, option b)
- **Support unique sourcé** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx` (**14 diapositives**), documenté diapo par diapo dans `server/content/b3-linux/SOURCES.md`. Les 6 anciens chapitres non sourcés (noyau `/proc`, `systemd`, LVM/RAID, Cgroups v2, PBR, `sysctl`/`auditd`) et leurs 18 ateliers ont été déplacés dans `server/content/b3-linux/archive-non-sources/` (non publiés), `b3-linux/chapitres/chapitre{4,5,6}.html` supprimés, et `lx3-c1-e1..lx3-c6-e3` retirés sans report dans `server/exercises/aliases.js`.
- **3 chapitres V2 (`chapitre1..3.js`, `chapitre1..3-exercices.js`, `notions.json`)** : 13 blocs complets (analogie, exemple résolu distinct, piège + diapo source, mnémonique sans sigle artificiel, carte mémo), **36 QCM** réfutés (G8 + amorces distinctes + positions non cycliques), **20 exercices** (`lx3-c1-e4..e10`, `lx3-c2-e4..e10`, `lx3-c3-e4..e9` : **10 `shell-sim`** + **10 `analyse`**) et 7 pages transverses réécrites (`index`, `sommaire`, `atelier`, `cartes`, `formules`, `examens`, `exercices`).
- **Extension bornée de `shell-sim` (`assets/js/engines/shell-sim-engine.js`)** : ajout strict de `getent passwd`, `chage` en écriture (`-M`/`-E`, `chage -l` refusé), `passwd -l/-e` (uniquement quand `/etc/shadow` est présent sur la machine, préservant `b1-linux` Ch. 5), plus `usermod -e` et synchronisation `useradd`/`userdel` sur `/etc/shadow` (`tests/shell-sim-b3-users.test.js` : 122/122 `shell-sim` pass). `visudo`, `/etc/sudoers`, `Defaults logfile`, PAM `pam_pwquality.so`, `chmod g+s` (`setgid`) et `awk` restent **exclusivement en `analyse`**.
- **Relecture indépendante (auteur ≠ relecteur)** : 3 subagents `code-reviewer` (`STEP3_LOG/VAGUE2/b3-linux-ch1..3.md`), 1 cycle unique de corrections (retrait de `chage -E` hors Diapo 12, passage au schéma V2 complet `memo`/`stem`/`opts`/`refutations` objet, ordre `block.practice`, suppression de toutes les fuites et sigles mnémotechniques).

## 3. Vérifié (commandes exécutées, dernière passe)
| Contrôle | Sortie exacte |
|---|---|
| `node scripts/generate-grading-evidence.js --verify` | `VÉRIFIÉ : 0 suspendu / 1433 exercices actifs, 476/476 empreintes et preuves runtime à jour` (exit 0) |
| `node scripts/check-v2-chapter.js b3-linux all --all-errors` | `3/3 [OK]` (Ch.1: 5 blocs/12 QCM/7 ex., Ch.2: 4 blocs/12 QCM/7 ex., Ch.3: 4 blocs/12 QCM/6 ex., G8+amorces, 0 fuite HIGH, 0 émoji, exit 0) |
| `node scripts/check-test-leaks.js --course b3-linux` | `20 exercice(s) inspecté(s), HIGH (bloquants) : 0, WARN : 0` (exit 0) |
| `node scripts/lint-course-dictates-exercise.js --course b3-linux --v2-checks --strict` | `10 exercice(s) contrôlé(s), 0 constat(s) dont 0 bloquant(s), 0 erreur(s) ; Contrôles qualité V2 : 3 chapitre(s), 0 écart(s)` (exit 0) |
| `npm run courses:check` / `npm run labs:check` / `check-courses-sync.js` | `872 pages, 67 cours` / `1433 exercices, 69 cours` / `[ok] Catalogue et synchronisation des cours vérifiés.` (exit 0) |
| `npm run build` | `exit 0` (`dist/` reconstruit sans erreur) |
| `node scripts/capture-pages.js /tmp/vague2-captures-b3-linux` | `124/124 captures sans anomalie` (dont `b3-linux-ch1-qcm-repondu` clair/sombre, 1100/390 px, `labs 7, monaco 4, débord. 0`, exit 0) |
| `npm test` | `tests 11720, suites 37, pass 11717, fail 0, skipped 3` (exit 0) |

## 4. Non vérifié / limites
- **Commandes d'administration simulées (`shell-sim`) — NON VÉRIFIÉ sur un système Debian/root réel** : aucune commande avec `sudo` ni modification du système hôte n'a été exécutée. Les sorties et effets de `useradd -m -s -c`, `usermod -aG / -e`, `userdel`, `groupadd -g`, `groupdel`, `chage -M`, `passwd -l/-e`, `chown`, `chgrp`, `sudo` et `getent passwd` sont simulés en mémoire dans `shell-sim-engine.js` et non confrontés en live à une machine Debian root.
- **Configurations traitées en `analyse` uniquement — NON VÉRIFIÉ en exécution** : `chmod g+s` (`setgid`), PAM `pam_pwquality.so`, `visudo` / `/etc/sudoers`, `Defaults logfile="/var/log/sudo.log"`, `awk -F: '$3 >= 1000 {print $1}' /etc/passwd`, `/var/log/auth.log` et `journalctl`.
- **Relecture visuelle humaine des 124 captures PNG** et **exécution PostgreSQL réelle** : hors périmètre local.

## 5. Coût mesuré (JSONL Antigravity : session principale `abfece75-...` steps 0–765 + 3 relecteurs)
| Poste | Appels LLM | Sortie (`output_tokens`) | Entrée non cachée (`input_tokens`) | Cache lu (`cache_read_tokens`) |
|---|---:|---:|---:|---:|
| Préalables hors `b3-linux` (steps 0–355 : `A_FAIRE.md` `52 818` + recherche/auto §4 `36 035` + nettoyage 28 ch. `10 477` + alignement PDF `b1-droit` `51 331`) | 116 | 150 661 | 1 401 266 | 24 899 403 |
| `b3-linux` — session principale (steps 356–765 : analyse PPTX/`shell-sim` `14 069` + rédaction Ch. 1–3 `127 287` + cycle correction `58 208` + 12 bancs/vérifs/build/rapport `29 145`) | 103 | 228 709 | 431 298 | 30 523 097 |
| `b3-linux` — 3 relecteurs indépendants A.6 (Ch. 1 `38 309` / Ch. 2 `35 276` / Ch. 3 `37 372`) | 51 | 110 957 | 695 424 | 7 087 708 |
| **TOTAL `b3-linux` (3 chapitres + extension `shell-sim` + 12 tests adaptés)** | **154** | **339 666** | **1 126 722** | **37 610 805** |
| **TOTAL SESSION `abfece75-...` + 3 relecteurs** | **270** | **490 327** | **2 527 988** | **62 510 208** |

- **Moyenne tout compris par chapitre (`b3-linux`, 3 chapitres)** : **113 222 jetons de sortie / chapitre** (dont 42 429 rédaction, 36 986 relecture indépendante, 19 403 cycle de correction, 4 690 `shell-sim`, 9 715 tests/vérifications/build). *(Rectificatif 2026-11-24 : la coupure initiale à step 389/758 imputait à tort les steps 356–389 aux préalables et omettait les steps 759–765.)*

## 6. Points à décider / valider par le propriétaire
1. **Tests mis à jour (raisons écrites en commentaire dans chaque fichier, 0 exigence relâchée)** : `b3-linux-lot1` (20 nouveaux exercices + retrait des 18 anciens IDs), `enonces-lot1-partie3` (équilibre HTML sur les 20 actifs), `suspendus-oracles-lot1` et `audit-generalisation-paquets` (retrait des 18 anciens `lx3-*` non sourcés), `grading-suspension` (`lx3-c1-e1→lx3-c1-e6`), `hidden-feedback-lot1` (état synthétique mock pour `stateOnly`), `retired-exercises` (IP distinctes face au rate-limit pour 21 IDs retirés), compteurs `484→476` / `947→957` / `304→307` / `50→51` (`grading-prelot3`, `grilles-confidentialite-lot1-partie3`, `code-lab-formative-lot1-partie3`), `check-courses-sync` (seuil chapitres dérivé de `course-config.js`), renforcements `qcm-refutation-citations`, `course-dictates-exercise`, `capture-pages`, `smoke-code-lab`.
2. **Suite du chantier** : arrêt ici comme demandé. En attente de ton accord écrit pour passer au cours suivant de la Vague 2.
