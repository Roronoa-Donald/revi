# Journal de relecture — `b3-linux` Chapitre 2 (Vague 2, option b)

- **Date** : 2026-11-23
- **Support unique** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx` (Diapos 11, 12 et 14).
- **Relecteur indépendant** : subagent `code-reviewer` (`42a20df1-d27a-4e10-8594-0437df0b35c6`, auteur ≠ relecteur).
- **Verdict initial** : `À CORRIGER` (4 bloquants + 6 mineurs).

## Bloquants détectés et corrigés (cycle unique)

1. **Ajout hors support `chage -E` attribué à la Diapo 12** (`chapitre2.js`, `chapitre2-exercices.js`, `notions.json`, `SOURCES.md`) : retiré intégralement du cours, du registre et de l'évaluation (`lx3-c2-e8` combine `sudo passwd -l` de la Diapo 12 et un rappel explicite `sudo usermod -e` de la Diapo 5 / Ch. 1).
2. **Double fuite dans `lx3-c2-e6`** (`chapitre2-exercices.js:269, 281`) : `(chmod g+s)` retiré du titre ; `hints[0]` reformulé sans exposer `g+s` ni la réponse du Cas 1.
3. **Schéma V2 (`chapter-template.js`)** : passage à `memo`, `mastery`, `stem`/`opts`/`exp`/`refutations` objet + `notions`, `exercises.map(e => e.contract)`.
4. **Ordre `block.practice`** (`chapitre2.js:68, 98`) : réorganisé en `Bloc 1 → [e4]`, `Bloc 2 → [e5, e6]`, `Bloc 3 → [e7, e8, e10]`, `Bloc 4 → [e9]` afin qu'aucun exercice ne soit appelé avant l'explication de ses notions.

## Mineurs traités

- `lx3-c2-e4` Cas 2 changé vers `rw-r--r--` (`644`) pour éviter la redondance avec `750` du Cas 1 ; `hints[1]` allégé.
- `lx3-c2-e6` : `format` corrigé (« un menu fermé et deux saisies courtes ») ; exemple `o-w` hors programme remplacé par un exemple d'héritage de groupe.
- `lx3-c2-e9` `hints[0]` et `lx3-c2-e10` `hints[1]` allégés ; « les cinq opérations » sur `lx3-c2-e10`.
- Q8 distracteur B corrigé (`sudo chage -M 90 utilisateur` sans ambiguïté) ; mnémonique Bloc 4 sans sigle `D-U-L` ; `opt.ls-l`/`opt.ls-d` retirés de `notions.json` ; référence anticipée « moindre privilège » retirée de Q3 ; motif cyclique des `answer` cassé.

## Vérification post-corrections

- `node scripts/check-v2-chapter.js b3-linux 2 --all-errors` : `[OK] b3-linux Ch.2 : 4 blocs, 12 QCM (G8+amorces), 7 exercices (exemple distinct, 0 fuite HIGH, 0 émoji)`.
- `npm run courses -- b3-linux` (`validateChapterContract` + `renderChapterV2`) : `b3-linux/chapitres/chapitre2.html` généré sans erreur.
- `chmod g+s` et PAM `pam_pwquality.so` restent exclusivement en `analyse` ; `shell-sim` exécuté en mémoire (**NON VÉRIFIÉ** sur machine root réelle).
