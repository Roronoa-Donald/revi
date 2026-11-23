# Vague 2 — rapport de fin de cours : mini-clôture + `b1-droit` (Ch. 1 à 6)

Branche locale `vague-0` (aucun push, aucune fusion dans `main`).

## 1. Mini-clôture préalable (commit `29e3afdb`)
- **`py-c6-e3` (`b1-python`)** : exige désormais le message personnalisé `ValueError("nombre négatif")` ; un mutant sans `raise` (`math.sqrt(-4)`) produit `"expected a nonnegative input, got -4.0"` et échoue. Preuves et page `b1-python/chapitres/chapitre6.html` régénérées.
- **Limites Skulpt (`b1-python` Ch. 5)** : documentées en deux lignes dans `chapitre5.js` (`open()` en mémoire virtuelle, sous-ensemble `json` B1 distinct de CPython 3 complet).
- **Relecture indépendante du diff tests `0d70915d..HEAD`** (`code-reviewer` `76339ee5`) : 2 P1 détectés et corrigés immédiatement (`corrections/outils/test-lot2-algo.js` F116 rétabli sur les 625 couples `[-12..12]²` ; `tests/exercise-solutions.test.js` L419–424 aligné sur `stateOnly`/`checkState` pour le rejet des starters) + raisons écrites ajoutées sur `algo-f116-f118`, `method-check-prelot3`, `chapitres1-lot3d`, `python-lot2` (`\breturn\b`). Aucun contournement de sécurité/pédagogie.
- **Effets de bord (`0d70915d..HEAD`)** : `scripts/course-kit.js` (+8/-1), `server/exercises/method-check.js` (+16), `assets/js/engines/skulpt-worker.js` (+5/-1) ; **zéro page générée modifiée** hors `b1-linux`, `b1-algo`, `b1-python`.
- **Captures automatiques** (`scripts/capture-pages.js`, clair/sombre, 1100 & 390 px, compteurs `b1-linux` Ch.3 = 13 et Ch.6 = 27 alignés sur `d9fd727e`) : `108/108 captures sans anomalie` (exit 0) ; suite ciblée `10 232 pass, 0 fail` (exit 0).

## 2. Livré (`b1-droit` — Droit togolais)
- **Juridiction identifiée et respectée sans invention** : **Droit togolais**, fondé exclusivement sur le support « Introduction au Droit » (B1 IT, cdp MILILA 2026) — loi N° 2019-015 du 30 octobre 2019 (Code de l’organisation judiciaire), Constitution togolaise de la Ve République promulguée en 2024 (art. 2), TPI / Cour d’Appel / Cour Suprême, CSM, HAAC, JORT, article 2 du Code civil, et droit civil classique des contrats (4 conditions C-C-O-C : capacité, consentement, objet, cause).
- **Décontamination & format** : suppression de toutes les fausses mentions « Bash » / `read` / éditeur de code (`b1-droit.js`, `pages.js`, `atelier.html`) et suppression de la contamination droit français post-2016 / RGPD dans `pages.js` (Cour de cassation, art. 1217, art. L. 113-9 CPI, RGPD/CNIL, Chronopost/Faurecia). Retrait d’`abrogation` du Ch. 2 (enseignée au Ch. 5). Correction de la typo `arrrete` et des notions Ch. 2 dans `dr-c1-e1`.
- **6 chapitres V2 (`chapitre1..6.js`, `chapitre1..6-exercices.js`, `notions.json`)** : 24 blocs (analogie, exemple résolu distinct des cas évalués, piège + correction, mnémonique réel), 60 QCM réfutés (4 options à amorces distinctes, biais de longueur/position ≤ 40 %), **36 exercices 100 % `language: 'analyse'`** (0 éditeur de code, 0 Monaco) conservant les **18 identifiants historiques** (`dr-c1-e1..e3` à `dr-c6-e1..e3`) + 18 grilles progressives guidées/semi-guidées (`dr-cN-e4..e6`).
- **Outillage & relecture** : extension `analyse` de `scripts/lint-course-dictates-exercise.js`, contrôleur `scripts/check-droit-chapter.js`, avis formatif `allAnalyse` préservé dans `scripts/generate-code-labs.js` (0 impact hors `b1-droit`), 6 relecteurs indépendants A.6 (`b1-droit-ch1..6.md`) avec 1 cycle unique de corrections et recensement des affirmations juridiques à faire valider.

## 3. Vérifié (commandes exécutées, dernière passe)
| Contrôle | Sortie exacte |
|---|---|
| `node scripts/generate-grading-evidence.js --verify` | `VÉRIFIÉ : 0 suspendu / 1431 exercices actifs, 484/484 empreintes et preuves runtime à jour` (exit 0) |
| `node scripts/check-droit-chapter.js all` | 6/6 chapitres `[OK]` (4 blocs, 10 QCM G8, 6 exercices 100 % analyse, starters rejetés, 0 émoji, 0 contamination, exit 0) |
| `node scripts/check-test-leaks.js --course b1-droit` | `36 exercice(s) inspecté(s), HIGH (bloquants) : 0, WARN : 0` (exit 0) |
| `node scripts/lint-course-dictates-exercise.js --course b1-droit --strict` | `36 exercice(s) contrôlé(s), 0 constat(s) dont 0 bloquant(s), 0 erreur(s)` (exit 0) |
| `npm run courses:check` / `npm run labs:check` | `875 pages, 67 cours` / `1431 exercices, 69 cours` (exit 0) |
| Scan d’émojis (`b1-droit/` + `server/content/b1-droit/`) | `EMOJI SCAN b1-droit: 0` (exit 0) |
| `npm run build` | `1478 fichiers copiés, 937 HTML avec auth injectée` (exit 0) |
| `node scripts/capture-pages.js /tmp/vague2-captures-b1-droit` | `120/120 captures sans anomalie` (dont 12 `b1-droit` : `labs 6, monaco 0, débord. 0`, contraste WCAG AA OK, exit 0) |
| `npm test` | `tests 11729, suites 37, pass 11726, fail 0, skipped 3` (exit 0) |

## 4. Non vérifié / limites
- **Validation juridique par un enseignant ou juriste togolais** : NON VÉRIFIÉ par un humain. Les affirmations substantielles à faire valider sont listées chapitre par chapitre dans `STEP3_LOG/VAGUE2/b1-droit-ch1.md` à `ch6.md` (synthèse ci-dessous).
- **Relecture visuelle humaine des captures PNG** : les 120 captures sont validées automatiquement (contraste ≥ 4,5:1, 0 débordement à 390 px, 0 Monaco sur `b1-droit`), non inspectées à l’œil nu.
- **Exécution PostgreSQL réelle / production** : hors périmètre local.

## 5. Coût mesuré (JSONL Antigravity : session principale `47805ead-...` + relecteurs)
| Poste | Appels LLM | Sortie (`output_tokens`) | Entrée non cachée (`input_tokens`) | Cache lu (`cache_read_tokens`) |
|---|---:|---:|---:|---:|
| Mini-clôture (session principale steps 397–508 + relecteur `76339ee5`) | 44 | 49 423 | 446 345 | 7 514 707 |
| `b1-droit` — session principale (steps 509–681, rédaction + 1 cycle + outils/checks) | 46 | 238 311 | 780 142 | 15 904 676 |
| `b1-droit` — 6 relecteurs indépendants A.6 (Ch. 1–6 : `15 592` / `21 024` / `19 979` / `15 449` / `20 192` / `21 871`) | 18 | 114 107 | 355 973 | 350 071 |
| **TOTAL `b1-droit` (6 chapitres)** | **64** | **352 418** | **1 136 115** | **16 254 747** |

- **Moyenne tout compris par chapitre (`b1-droit`, 6 chapitres)** : **58 736 jetons de sortie / chapitre** (cible propriétaire ≤ 100 000 / chapitre).

## 6. Décisions et validations qui reviennent au propriétaire (et à un juriste)
1. **Validation juridique (droit togolais, voir détail dans `b1-droit-ch1..6.md`)** : classement du droit pénal en droit public (Ch. 1) ; raccourci « Assemblée nationale / Président » face à la Ve République 2024 et jour franc uniforme 24 h (Ch. 2) ; référence art. 2 Constitution (1992 vs 2024) et simplification TPI/Cour Suprême pour `Woyo Transport` vs Tribunal de commerce / OHADA (Ch. 3) ; renvoi « code civil » vs Code des personnes et de la famille togolais, condition « vivant et viable » et délai d’absence de 5 ans (Ch. 4) ; cas historique `dr-c5-e2` (bail d’entrepôt présenté comme loi d’ordre public immédiatement applicable) (Ch. 5) ; simplification des recours contractuels et de l’accident de la circulation sans Code CIMA (Ch. 6).
2. **Tests modifiés (raisons écrites en commentaire, 0 exigence relâchée)** : compteurs de grilles `929→947` (`grading-prelot3`, `grilles-confidentialite-lot1-partie3`, `code-lab-formative-lot1-partie3`), `b1-droit` `18→36` dans `pedagogical-alignment` (invariant `language === 'analyse'` conservé), soumission `dr-c1-e1` alignée sur les notions Ch. 1 dans `native-exercise-component`, renforcements `qcm-refutation-citations` (+6 pages `b1-droit`) et `course-dictates-exercise` (+`b1-droit`).
3. **Suite du chantier** : arrêt ici comme demandé. En attente de ton accord écrit pour passer au cours suivant de la Vague 2 (`docker` ou `b3-linux`).
