# Journal de relecture — `b3-windows-server` Chapitre 1 (Vague 2)

- **Date** : 2026-11-25
- **Support unique** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Windows_server/Support de cours Module 1 .pdf` (16 pages — AGOUTOCO-POKO Caleb Benaja, L3-IT, 2025/2026).
- **Relecteur indépendant** : subagent `code-reviewer` (`9fba5a8f-dcc1-4cc2-b1c3-69093318343b`, auteur ≠ relecteur).
- **Verdict initial** : `À CORRIGER` (5 bloquants + mineurs).

## Bloquants détectés et corrigés (cycle unique)

1. **Fuite directe d’ordre dans `ws3-c1-e9` (`hints[2]` et orientation `hints[0]`)** (`chapitre1-exercices.js:396,398`) : `hints[2]` donnait la séquence exacte `4 2 3 1` (ISO → mode/partition → Server Manager → IPv4) ; reformulé sans séquence interne ni indice sur l’option 1 de l’UAC (`hints[0]`).
2. **Fuite d’item évalué dans `ws3-c1-e8` (`contract.example`)** (`chapitre1-exercices.js:318`) : `DHCP Server` (évalué au Cas 1) remplacé par `DNS Server` (non évalué dans `e8`, p. 11) + mention `NON VÉRIFIÉ`.
3. **Balises HTML double-échappées dans `worked.steps`** (`chapitre1.js:96-97, 131-133, 193`) : balises `<code>`/`<em>` retirées des champs texte brut `before`/`after` (Blocs 2, 3 et 5) ; libellé « ports et connexions ouverts » aligné sur « Voir les connexions réseau actives » (p. 8).
4. **Termes absents du support (`FQDN`, `S2D`)** (`chapitre1.js:212, 315`) : `nom FQDN` remplacé par `nom` dans `q6` ; `S2D` remplacé par `Storage Spaces Direct` dans `memo.items[4]`.
5. **Étapes TP1/TP2 manquantes dans la leçon et rattachement `notions` de `ws3-c1-e9`** (`chapitre1.js:34, 155-157`, `chapitre1-exercices.js:388`) : déroulé TP1 (ISO, Desktop Experience, partition 60 Go, validation Server Manager) et TP2 (`Server Manager > Local Server > Ethernet > Propriétés IPv4`) explicité au Bloc 4 ; `concept.editions-licences-install` et `concept.commandes-admin` ajoutés aux `notions` de `ws3-c1-e9` (et `ws3-c1-e9` rattaché à l’objectif 4).

## Mineurs traités

- Backticks bruts dans `q6.exp`, `q7.exp` et `q12.exp` convertis en `<code>...</code>` ; `Windows 10 Pro` remplacé par `Windows 10` dans les distracteurs (`q2`, `ws3-c1-e4` Cas 2) ; coquille `licencing` corrigée en `licences` (`q12`) ; `(fin étendue : 2023)` complété en `(fin de support étendu : 2023)` (`q3`) ; objectif 5 aligné sur ce qui est effectivement évalué au Ch. 1 (`UAC` et journaux `eventvwr.msc`) ; mentions `NON VÉRIFIÉE` complétées (`q4`, `q7`, `q12`, `memo`, `e8`, `e9`) ; mention `symptôme : hypothèse pédagogique` ajoutée aux `source` des 5 pièges.

## Vérification post-corrections

- `npm run courses -- b3-windows-server` : `chapitre1.html` généré sans erreur (0 `<li></li>` vide, 0 balise échappée, 0 `undefined`, 0 backtick dans `q__exp`).
- `node scripts/check-v2-chapter.js b3-windows-server 1 --all-errors` : `[OK] b3-windows-server Ch.1 : 5 blocs, 12 QCM (G8+amorces), 6 exercices (exemple distinct, 0 fuite HIGH, analyse conforme, 0 émoji)`.
- `node scripts/check-test-leaks.js --course b3-windows-server` : `0 HIGH`, `0 WARN`.
- `node scripts/lint-course-dictates-exercise.js --course b3-windows-server --strict --v2-checks` : `0 constat`, `0 écart`.
- Commandes/configurations Windows/PowerShell (`ipconfig`, `nslookup`, `sfc /scannow`, `services.msc`, `eventvwr.msc`, `Install-WindowsFeature`, `Get-ADUser`, `Add-ADGroupMember`, TP1–TP2) explicitement marquées `NON VÉRIFIÉES` sans serveur Windows réel.
