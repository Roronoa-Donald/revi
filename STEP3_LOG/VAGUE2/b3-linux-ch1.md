# Journal de relecture — `b3-linux` Chapitre 1 (Vague 2, option b)

- **Date** : 2026-11-23
- **Support unique** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx` (Diapos 1 à 10 et 14).
- **Relecteur indépendant** : subagent `code-reviewer` (`61ccf7f9-7512-4908-b3d0-7cc0dc5892eb`, auteur ≠ relecteur).
- **Verdict initial** : `À CORRIGER` (4 bloquants + 7 mineurs).

## Bloquants détectés et corrigés (cycle unique)

1. **Sigles mnémotechniques inventés (`I-T-S`, `M-S-C`, `L-X-U-G-C-H-S`)** (`chapitre1.js:66, 104, 169`) : remplacés par des repères logiques sans sigle artificiel (3 verbes d'action, initiales d'options sans sigle, regroupement en 3 blocs de champs `/etc/passwd`).
2. **Fuites de réponses dans `lx3-c1-e4`, `lx3-c1-e5` et `lx3-c1-e9`** (`chapitre1-exercices.js:129, 193, 196, 451`) : indices et ligne `Réussite` reformulés sans révéler `-aG`, « verrouillage », la règle `groupdel` ni les 3 paires du Cas 1.
3. **Notions Ch. 2 / Ch. 3 présentes au Ch. 1 (`cmd.passwd`, `/etc/sudoers`)** (`notions.json:47`, `chapitre1.js:174, 277, 295, 303, 409`) : `cmd.passwd` replacé au Ch. 2 ; `/etc/sudoers`, `userdel`, `/etc/hostname`, `/etc/hosts` et `/srv` retirés des options/réfutations du Ch. 1.
4. **Décalage d'affectation dans `objectives[].covers`** (`chapitre1.js:34-36`) : `q7` déplacé vers Obj. 2, `q9` déplacé vers Obj. 3, `lx3-c1-e9` rattaché aux Obj. 2 et 3.
5. **Schéma V2 complet (`chapter-template.js`)** : passage à `memo`, `mastery`, `stem`/`opts`/`exp`/`refutations` objet + `notions`, `exercises.map(e => e.contract)`, `block.practice` ordonné après chaque notion enseignée, et suppression du motif cyclique `0,1,2,3` des réponses QCM.

## Mineurs traités

- Précision « dans cet ordre » ajoutée sur `lx3-c1-e10` ; `concept.group-fichier` ajouté à `lx3-c1-e8` ; `opt.usermod-G` ajouté à `lx3-c1-e9` ; Cas 1 de `lx3-c1-e9` reformulé autour du symptôme (`/etc/group` sans membre secondaire + 4e champ de `/etc/passwd`).

## Vérification post-corrections

- `node scripts/check-v2-chapter.js b3-linux 1 --all-errors` : `[OK] b3-linux Ch.1 : 5 blocs, 12 QCM (G8+amorces), 7 exercices (exemple distinct, 0 fuite HIGH, 0 émoji)`.
- `npm run courses -- b3-linux` (`validateChapterContract` + `renderChapterV2`) : `b3-linux/chapitres/chapitre1.html` généré sans erreur.
- `node scripts/check-test-leaks.js --course b3-linux` : `0 HIGH`, `0 WARN`.
- `node scripts/lint-course-dictates-exercise.js --course b3-linux --v2-checks --strict` : `0 constat`, `0 écart`.
