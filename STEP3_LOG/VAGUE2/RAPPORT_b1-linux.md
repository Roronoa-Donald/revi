# Vague 2 — rapport de fin de cours : `b1-linux` (Ch.2 à 6)

Branche `vague-0`. Tout est NON COMMITÉ (161 entrées `git status`, 84 fichiers suivis modifiés : +11 124 / −2 909). Aucun push, aucune fusion.

## Livré
- Ch.2 à 6 reconstruits au gabarit V2 (leçon, QCM réfutés, mémo, flashcards, mastery) avec leurs exercices nouveaux (lx-c2-e4.. à lx-c6-e4..e13).
- Terminal simulé étendu : `cd`, `mkdir/touch/cp/mv/rm/cat/ln -s/find/ls -a`, redirections, `sudo/useradd/usermod/userdel/groupadd/groupdel/id/groups`, `ls -l/-ld`, `chmod`, `chown`, `chgrp`, `./script`, `bash fichier`. Aucun repli serveur pour `shell-sim`. Aucune E/S réelle ; `machine`, `sudoers`, `permissions` ne viennent que du catalogue.
- Registre de notions migré (1 à 6), linter « le cours dicte l'exercice » bloquant pour les chapitres migrés.
- Identifiants d'exercices : aucun changé. Ateliers historiques conservés (chapter 6 + `idChapter`). Aucune migration de base.

## Vérifié (code de sortie vu, dernière passe)
| Contrôle | Résultat |
|---|---|
| `npm test` | 11 099 tests, 11 096 réussis, 0 échec, 3 ignorés (exit 0) |
| Preuves de notation `--verify` | 0 suspendu / 1 336 actifs, 443/443 (exit 0) |
| Linter b1-linux | 0 bloquant, 0 erreur |
| `courses:check`, `labs:check`, `sync-courses --check` | OK |
| Banc navigateur `smoke-code-lab.js b1-linux` | exit 0, 8 pages, deux fois |
| Captures automatiques | 68/68 sans anomalie |
| Solutions exécutées (exercise-solutions) | passent (incluses dans `npm test`) |

## Non vérifié / limites de la preuve
- Revue visuelle humaine : à faire par le propriétaire sur `STEP3_LOG/PILOTE/captures/` (b1-linux-ch2 à ch6, clair/sombre, 390 et 1100 px).
- Aucune VM Debian réelle : les faits shadow-utils/coreutils (messages, GID attribués, `ls -l`) reposent sur la connaissance des relecteurs et des auteurs, pas sur une exécution.
- Banc navigateur : faux négatif connu « 0 éditeur(s) » sur une page tirée au hasard à froid ; relancé, il passe (constaté Ch.4, Ch.5 et Ch.6).
- Revues : une revue indépendante par chapitre ; le moteur du Ch.6 n'a pas été relu en entier (cp/mv/rm avec droits, redirections avec droits).

## Coût mesuré (transcriptions de la session, `hybrid-usage.py`, différence entre le début de la Vague 2 et la fin de b1-linux)
| Poste | Appels | Jetons de sortie (dont réflexion) |
|---|---|---|
| Agents auteurs Ch.2 à 6 (Sonnet, effort medium) | 471 | 814 166 (383 824) |
| Relecteurs indépendants (Sonnet, effort high) | 155 | 234 276 |
| Session principale (orchestration, vérifications, corrections) | 233 | 210 852 |
| **Total** | **862** | **1 259 294** |

Le détail par chapitre n'a pas été mesuré (pas de relevé intermédiaire par chapitre) : seul le total est une mesure. Haiku n'a pas été utilisé (0 appel) : travaux de contenu et de moteur, hors périmètre mécanique.

Cycles : 1 cycle de correction par chapitre, comme imposé. Retouches hors cycle (dont des erreurs de ma part) : Ch.4 trois relances de chaîne (`cmd.vim` mal reclassé, exemple e5 citant un nom de la machine évaluée, test de registre) ; Ch.5 une relance (exemple e8 corrigé à moitié) ; Ch.6 une relance (reformulation d'une mastery sur la foi d'un constat de revue qui était un faux positif : formulation d'origine rétablie).

## Constats de revue corrigés (aperçu)
- Ch.2 : mauvais renvoi de chapitre, réponses chemins acceptées sans « / », cas évalués identiques à la leçon, `sdb1`/`xfs`, sources non honnêtes.
- Ch.3 : compteurs de tests faux, test attribué au mauvais exercice. Ch.4 : 1 P1 (énoncé e7 incompréhensible seul), 5 P2 (e5 trop strict, termes non enseignés dans des options, schéma désaligné).
- Ch.5 : 0 P1, 4 P2 (trou du linter derrière les options de `sudo`, shell contenant « : », e12 refusait `-s`, leçons transférées erronées).
- Ch.6 : 1 P1 (réfutation de QCM fausse), P2 (exemption `legacy` non bornée, introduction de page inexacte, e12 trop strict, énoncé e11).

## Décisions à prendre par le propriétaire
1. **Scripts Bash non enseignés (la plus importante).** Le plan (`04_PLAN_PAR_VAGUES.md`, ligne 107) plaçait `read/if/case/for` au Ch.6 ; le Ch.6 livré enseigne droits et script exécutable seulement (ma consigne disait « si enseignés » : c'est mon défaut de cadrage, pas seulement celui de l'auteur). Les 18 ateliers historiques (lx-c1..c6-e1..e3) emploient des constructions qu'aucun chapitre n'enseigne (`for ((..))`, `case`, `declare -A`, `printf`, `IFS`, `read`). Ils sont exemptés par le registre `legacy` (liste explicite, motivée, bornée aux exercices Bash sans contrat ni `position`, constats toujours rapportés), et la page du Ch.6 l'annonce. Estimation du relecteur (non mesurée) : environ 2 chapitres de plus (≈ 10 blocs, 26 QCM, 20 exercices) avec alias d'identifiants pour la progression. Options : (a) créer ces chapitres, (b) accepter la dette, (c) retirer les ateliers.
2. **Notation du terminal** : la console est comparée en entier (une commande d'affichage en trop fait échouer). Un mode « état seul » du runner est une décision de conception à valider.
3. **Ch.3** : `rm` et `find` ne sont tapés qu'en e14 (guidés en grille avant). **Ch.4** : 2 terminaux seulement (l'installation Debian ne se pratique pas dans un terminal). `lx-c2-e3` pourrait passer au Ch.3.
4. **Ateliers historiques modifiés** (même sortie attendue) : `lx-c5-e3` test « Aucun champ » `0` → `00` ; `lx-c6-e1` test « Mot technique » `if` → `sudo` (contrôle de fuite des tests cachés ; `sudo` n'est pas un mot réservé, le cas change un peu d'intention).
5. **Moteur** : `normalizeCmd` ignore la barre finale pour tous les cours (effet sur `expectCmds`) ; limites du simulateur annoncées dans les leçons (pas de lien physique, `find` alphabétique, `sudo` sans mot de passe, `passwd` refusé, date de `ls -l` fixe) ; `chown` refusé à un propriétaire hors du groupe, alors que la vraie commande l'accepte (hors exercices).
6. **Tests existants modifiés, raison écrite en commentaire** : compteurs (`grading-prelot3`, `code-lab-formative-lot1-partie3`, `grilles-confidentialite-lot1-partie3`, `indices-code-lot1` 20 → 19) ; `pratiques-lot2` (F34), `chapitres1-lot3d`, `linux-lot2` (F96, F98, F99, F100, F106, `section()`) car le contenu a changé de chapitre ; `course-dictates-exercise`, `course-rendering-lot1`, `suspension-visibilite-lot3`, `code-lab-formative`. Aucune exigence relâchée (vérifié par relecteur pour F96, F99, F100, F106).

## Suite
Arrêt ici, comme demandé. Prochain : `b1-algo` Ch.2-10 (migration vers le générateur d'abord), après ta validation et ta décision sur le point 1.

---

## Clôture post-validation du propriétaire (2026-11-22 / 2026-11-23)

### Appliqué
1. **Sauvegarde** : commit `c491073c` sur `vague-0` (sans push ; archives `.zip` locales conservées non suivies).
2. **Scripts Bash non enseignés** : report des ~2 chapitres Bash en fin de Vague 2 inscrit dans `STEP2_PLAN/04_PLAN_PAR_VAGUES.md` (étiquette visible maintenue sur les 18 ateliers historiques ; alias prévus dans `server/exercises/aliases.js`).
3. **Terminal simulé — mode « état seul » (`stateOnly: true`)** : paramètre par exercice implémenté dans `server/exercises/runner.js`, validé dans `server/exercises/index.js` (`validateCatalogue` : réservé à `shell-sim`, exige `test.state` sur chaque test) et `tests/exercise-solutions.test.js`. La console complète reste par défaut pour les exercices d'affichage.
4. **`lx-c2-e3`** : déplacé au Ch.3 (`chapter: 3`, `idChapter: 2`, identifiant inchangé donc progression intacte) ; exercices V2 du Ch.3 positionnés `1..12` pour que `lx-c2-e3` apparaisse en fin de chapitre avec l'étiquette d'atelier historique.
5. **`lx-c5-e3`, `lx-c6-e1`, `normalizeCmd`** : validés ; cohérence vérifiée sur `lx-c6-e1` (énoncé « un mot », solution `printf '%s\n' "$mot"`, test `sudo`).
6. **Relecture indépendante du moteur Ch.6** (`code-reviewer`, 0b34a6e0) : 7 P0, 14 P1, 6 P2 identifiés ; tous les P0 et P1 critiques + P2 ciblés corrigés en 1 cycle dans `assets/js/engines/shell-sim-engine.js`, `server/exercises/state-check.js` et verrouillés dans `tests/shell-sim-ch6.test.js` (`blockedBy` inactif sans `permissions`, traversée `x` sur `..` et liens symboliques via `pathBlocked`, `cp -r` respectant les droits des dossiers cibles existants, `cp` écrasant un fichier dans un dossier `555`, `writeRedirect` protégé contre `rm f > f` et `redirectPath` restauré en `finally`, descente récursive contrôlée pour `chmod/chown/chgrp -R`, `state-check.js` normalisant `owner`/`group` implicites `'root'` + `mode` 4 chiffres + rejet de clés inconnues dans `expectFs`, `ls -l` sur lien symbolique valide/cassé, `mv` remplaçant un lien sans déréférencer, `chmod` sans classe respectant umask `022` sur `-` et `=`, `chown` no-op, `touch` propriétaire sur fichier `444`, `rm -r` sur dossier vide `555`, `rm -f` refusant `EACCES`, code de retour d'un script finissant par commentaire/ligne vide).
7. **Conformité au vrai shell GNU/Linux (`LANG=C`)** : exécutée dans un dossier temporaire (`/bin/bash` 5.3.20, GNU coreutils 9.12, findutils 4.11.0) via `tests/shell-sim-real-conformance.test.js` sur les commandes non-root enseignées Ch.1-6. Les 2 écarts comportementaux détectés (`ls -l <lien>` et `touch` propriétaire sur `444`) ont été corrigés et vérifiés verts. Écarts documentés/attendus : taille dossiers ext4 (4096) vs tmpfs, date fixe `ls -l`, ordre alphabétique de `find`, `cd` sur lien symbolique (`pwd -P` vs `pwd -L`), `id` en français (`groupes=`).

### Non vérifié (clôture)
- **Commandes root (`useradd`, `usermod`, `userdel`, `groupadd`, `groupdel`, `chown`, `chgrp`, `sudo`)** : **NON VÉRIFIÉ** contre une vraie Debian (aucune image Docker Debian `linux/amd64` disponible localement — seule `python:3.12-slim` `arm64` existe — et aucun accès réseau pour `docker pull` hors-ligne).
- Revue visuelle humaine des captures dans `STEP3_LOG/PILOTE/captures/`.

### Vérifié (clôture)
- `tests/shell-sim-real-conformance.test.js` : 1/1 (exit 0)
- `courses:check` : 845 pages, 65 cours OK (exit 0)
- `labs:check` : 1 336 exercices, 69 cours OK (exit 0)
- `generate-grading-evidence.js --verify` : 0 suspendu / 1 336 actifs, 443/443 OK (exit 0)
- `lint-course-dictates-exercise.js --course b1-linux` : 40 exercices, 0 bloquant, 0 erreur (exit 0)
- `smoke-code-lab.js b1-linux` : 7/7 pages OK (`ch3`: 13 éditeurs, `ch6`: 27 éditeurs, exit 0)
- `npm test` : 11 102 tests, 11 099 réussis, 0 échec, 3 ignorés (exit 0)

### Coût (clôture b1-linux)
- Appels subagents : 1 relecteur indépendant (`code-reviewer`, moteur Ch.6) ; 1 cycle de correction.
- Jetons de sortie : non mesuré (pas d'accès direct aux compteurs de jetons depuis la session courante).
