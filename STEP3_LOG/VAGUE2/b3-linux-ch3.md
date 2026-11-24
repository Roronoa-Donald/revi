# Journal de relecture — `b3-linux` Chapitre 3 (Vague 2, option b)

- **Date** : 2026-11-23
- **Support unique** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx` (Diapos 2, 13 et 14).
- **Relecteur indépendant** : subagent `code-reviewer` (`afa64102-3a76-41a4-aada-836f140c9e84`, auteur ≠ relecteur).
- **Verdict initial** : `À CORRIGER` (5 bloquants + 8 mineurs).

## Bloquants détectés et corrigés (cycle unique)

1. **Schéma QCM V2 (`chapter-template.js`)** (`chapitre3.js:182-399`) : passage à `stem`/`opts`/`exp`/`refutations` objet sans clé `answer` + `notions` sur `q1..q12` ; motif cyclique des `answer` cassé.
2. **Carte mémo (`memo`) absente** (`chapitre3.js:174-180`) : `recap` remplacé par `memo: { items, pitfalls }` + ajout de `mastery`.
3. **Format `ch.exercises` et page `exercices.html`** (`chapitre3.js:410`, `pages/examens-exercices.js:127-149`) : `chapitre3.js` exporte `exercises.map(e => e.contract)` et `examens-exercices.js` lit directement le catalogue complet `server/exercises/b3-linux.js`.
4. **Ordre `block.practice`** (`chapitre3.js:71, 103, 137`) : réorganisé en `Bloc 1 → [e4]`, `Bloc 2 → [e5]`, `Bloc 3 → [e6]`, `Bloc 4 → [e7, e8, e9]`.
5. **Fuites directes dans `lx3-c3-e4` et `lx3-c3-e6`** (`chapitre3-exercices.js:91, 107, 226, 228`) : `visudo` retiré du titre et du starter de `lx3-c3-e4` ; `Defaults` / `Defaults logfile` retirés de `success` et `hints[0]` de `lx3-c3-e6`.

## Mineurs traités

- `pages.js` nettoyé (« Linux B3 — Utilisateurs & Groupes », « Atelier d’audit », « exercices pratiques »).
- Prérequis `opt.usermod-aG` (`Ch.1 §2`) et `cmd.id` (`Ch.1 §3`) ajoutés à `before.prereqs`.
- `lx3-c3-e4` `hints[0]` allégé ; `lx3-c3-e5` Cas 1 reformulé sans exposer `%` et Cas 3 option 1 remplacé par `/var/log/auth.log` ; `q11` corrigé en « fonctionnement de `journalctl` ».

## Vérification post-corrections

- `node scripts/check-v2-chapter.js b3-linux 3 --all-errors` : `[OK] b3-linux Ch.3 : 4 blocs, 12 QCM (G8+amorces), 6 exercices (exemple distinct, 0 fuite HIGH, 0 émoji)`.
- `npm run courses -- b3-linux` (`validateChapterContract` + `renderChapterV2`) : `b3-linux/chapitres/chapitre3.html` et les 7 pages transverses générés sans erreur.
- `visudo`, `/etc/sudoers`, `Defaults logfile` et `awk` restent exclusivement en `analyse`.
