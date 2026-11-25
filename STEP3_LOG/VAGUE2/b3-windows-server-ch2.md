# Journal de relecture — `b3-windows-server` Chapitre 2 (Vague 2)

- **Date** : 2026-11-25
- **Support unique** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Windows_server/Support de cours Module 2.pdf` (20 pages + schéma arborescence OU page 6 — AGOUTOCO-POKO Caleb Benaja, L3-IT, 2025/2026).
- **Relecteur indépendant** : subagent `code-reviewer` (`610481de-3175-4961-aeeb-99725c977aa0`, auteur ≠ relecteur).
- **Verdict initial** : `À CORRIGER` (4 bloquants + mineurs).

## Bloquants détectés et corrigés (cycle unique)

1. **Prérequis rendus vides dans `chapitre2.html`** (`chapitre2.js:27-30`) : `{ label, href, notion }` remplacé par `{ ref, notion, text }` conforme à `chapter-template.js:417` et complété avec les notions Ch. 1 mobilisées (`concept.client-vs-server`, `concept.couches-client-serveur`, `concept.editions-licences-install`, `concept.roles-fonctionnalites-securite`).
2. **Balises HTML double-échappées dans `worked.steps`** (`chapitre2.js:61-63, 94, 96`) : toutes les balises `<code>` et `<em>` retirées des champs `before`/`after` (Blocs 1 et 2).
3. **Fuites de réponses dans `ws3-c2-e8` (`hints[1]`) et `ws3-c2-e9` (`example`, `examples[0]`)** (`chapitre2-exercices.js:353, 437, 491`) : suppression de `USB`, `MSI`, `panneau de configuration` dans `ws3-c2-e8` `hints[1]` ; remplacement des exemples `ws3-c2-e9` par des exemples voisins hors Cas 1 (nettoyage `temp`/lecteur réseau sans nommer `.ps1`/`.bat` ; trace connexion échouée/fichiers sensibles → `audit AD`, `NON VÉRIFIÉ`).
4. **Analogie manquante pour `concept.environnements-audit-ad` et analogie `Local` inversée sur `L-S-D-O`** (`chapitre2.js:168-195`) : Bloc 5 scindé en Bloc 5 (`concept.gpo-lsdou`, analogie rectifiée du poste isolé `Local` → `Site` → `Domaine` → `OU`) et Bloc 6 (`concept.environnements-audit-ad`, analogie du salarié nomade + `worked` en 3 étapes sur Logon Scripts, Folder Redirection et audit `Security Log`).

## Mineurs traités

- Distracteur `L-S-D-O` retiré de `ws3-c2-e5` Cas 3 (anticipait Bloc 5) ; longueurs des options `select` équilibrées dans `ws3-c2-e5` Cas 3, `ws3-c2-e8` Cas 3/4 et `ws3-c2-e9` Cas 3 ; backticks bruts convertis en `<code>` dans `q2.exp` et `q12.exp` ; mentions `NON VÉRIFIÉE` complétées (`before.why`, `memo`, `q11`, `ws3-c2-e9.takeaway`) ; mention `symptôme : hypothèse pédagogique` ajoutée aux `source` des 6 pièges.

## Vérification post-corrections

- `npm run courses -- b3-windows-server` : `chapitre2.html` généré sans erreur (0 `<li></li>` vide, 0 balise échappée, 0 `undefined`, 0 backtick dans `q__exp`).
- `node scripts/check-v2-chapter.js b3-windows-server 2 --all-errors` : `[OK] b3-windows-server Ch.2 : 6 blocs, 12 QCM (G8+amorces), 6 exercices (exemple distinct, 0 fuite HIGH, analyse conforme, 0 émoji)`.
- `node scripts/check-test-leaks.js --course b3-windows-server` : `0 HIGH`, `0 WARN`.
- `node scripts/lint-course-dictates-exercise.js --course b3-windows-server --strict --v2-checks` : `0 constat`, `0 écart`.
- Manipulations et outils Windows (`ADUC`, `Attribute Editor`, `GPMC`, `Delegate Control Wizard`, `Event Viewer → Security Log`, Logon Scripts `.BAT/.CMD/.VBS/.ps1`) explicitement marqués `NON VÉRIFIÉS` sans serveur Windows réel.
