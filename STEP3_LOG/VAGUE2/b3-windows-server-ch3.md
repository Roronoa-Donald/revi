# Journal de relecture — `b3-windows-server` Chapitre 3 (Vague 2)

- **Date** : 2026-11-25
- **Support unique** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Windows_server/Support de cours Module 3.pdf` (15 pages — AGOUTOCO-POKO Caleb Benaja, L3-IT, 2025/2026).
- **Relecteur indépendant** : subagent `code-reviewer` (`7b4c5a24-2baa-42b2-bd0b-3a3761492e7f`, auteur ≠ relecteur).
- **Verdict initial** : `À CORRIGER` (3 bloquants + mineurs).

## Bloquants détectés et corrigés (cycle unique)

1. **Prérequis rendus vides dans `chapitre3.html`** (`chapitre3.js:28-32`) : `{ label, href, notion }` remplacé par `{ ref, notion, text }` conforme à `chapter-template.js:417` (`Ch.1 §6–7`, `Ch.1 §8`, `Ch.2 §1, §3`, tous vérifiés dans `notions.json`).
2. **Balises HTML double-échappées dans tous les `worked.steps` et `ws3-c3-e7` `hints[1]`** (`chapitre3.js:60-62, 89-91, 121-122, 149-151`, `chapitre3-exercices.js:262`) : toutes les balises `<code>` et `<em>` retirées des champs texte brut `before`, `after` et `hints`.
3. **Divulgations dans les indices (`hints`) et `examples` de `ws3-c3-e4`, `ws3-c3-e5`, `ws3-c3-e7`, `ws3-c3-e8` et `ws3-c3-e9`** (`chapitre3-exercices.js:28, 31, 33, 108-109, 261-263, 305, 328, 332, 409-410`) :
   - `e4` : `comme Hyper-V` retiré de `example` ; `hints[0]` et `hints[2]` réécrits sans énumérer les couples évalués ni `VT-x/SLAT/DEP/4 Go`.
   - `e5` : `hints[0]` et `hints[1]` réécrits sans révéler les correspondances des switchs ni `ProgramData` / `Users\Public\Documents`.
   - `e7` : `hints[0]`, `hints[1]` et `hints[2]` reformulés sans donner l’ordre exact ni les trois drapeaux PowerShell littéraux ; `examples[0]` remplacé par la vérification des prérequis avant création (sans fuite du redémarrage final).
   - `e8` : `example` et `hints[1]` reformulés sans reprendre `SAN/iSCSI/SMB` ni les trois mots-clés exacts du Cas 2.
   - `e9` : `hints[1]` et `hints[2]` reformulés sans donner la séquence `2 3 1`.

## Mineurs traités

- `worked` du Bloc 1 enrichi d’une 1re étape dédiée à `concept.virtualisation-types` et séparation claire entre support CPU (`SLAT`) et options BIOS/UEFI (`VT-x/AMD-V`, `Virtualization`, `Hardware-assisted virtualization`, `DEP`) ; backticks bruts convertis en `<code>` dans `q3.exp`, `q7.exp`, `q10.exp`, `q11.refutations['3']` et `q11.exp` ; `q4` opt 3 remplacé par `connecté au réseau physique` (fidèle p. 6) ; mentions `NON VÉRIFIÉE` ajoutées dans `before.why` (`Server Manager`, `Import Virtual Machine → Register`), mémo Bloc 1 et `q5` (`Hyper-V Manager`) ; distracteurs anticipés retirés de `ws3-c3-e4` Cas 2 ; mention `symptôme : hypothèse pédagogique` ajoutée aux `source` des 4 pièges.

## Vérification post-corrections

- `npm run courses -- b3-windows-server` : `chapitre3.html` généré sans erreur (0 `<li></li>` vide, 0 balise échappée, 0 `undefined`, 0 backtick dans `q__exp`).
- `node scripts/check-v2-chapter.js b3-windows-server 3 --all-errors` : `[OK] b3-windows-server Ch.3 : 4 blocs, 12 QCM (G8+amorces), 6 exercices (exemple distinct, 0 fuite HIGH, analyse conforme, 0 émoji)`.
- `node scripts/check-test-leaks.js --course b3-windows-server` : `0 HIGH`, `0 WARN`.
- `node scripts/lint-course-dictates-exercise.js --course b3-windows-server --strict --v2-checks` : `0 constat`, `0 écart`.
- Commandes et procédures Hyper-V (`Systeminfo`, `Install-WindowsFeature`, `Server Manager`, `Hyper-V Manager`, `Import Virtual Machine → Register`, `Windows Server Backup`) explicitement marquées `NON VÉRIFIÉES` sans hôte Windows Server réel.
