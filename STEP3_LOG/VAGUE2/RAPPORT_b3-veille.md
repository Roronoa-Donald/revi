# Vague 2 — rapport de fin de cours : `A_FAIRE` + `b3-veille` (Ch. 1 à 3)

Branche locale `vague-0` (aucun push, aucune fusion dans `main`).

## 1. Corrections `A_FAIRE.md` traitées et committées avant le cours (`6bedb4cb`)
1. **`b1-algo` Ch. 1 à 5 (relecture indépendante A.6)** : relecture du diff par un relecteur indépendant (`ca7ffa85-...`), suivie d’un cycle unique de corrections : 14 amorces QCM dédoublonnées, 20 chevauchements d’exemples résolus supprimés (`G8 + --check-openings` OK sur Ch. 1–5), concaténation `+` expliquée au Ch. 4 §3, sigle `E-T-S` retiré, tous les `starter`/`solution` exécutables des Ch. 1–5 harmonisés sur la syntaxe du support (`Fin-Si`, `Fin-Pour`, `Tant-que`, `Lire(x)`, `Écrire(...)` ; 127/127 tests PASS), `algo-c1-e12` déplacé en pratique du bloc 5.
2. **`b1-linux` — 18 ateliers Bash historiques archivés (`lx-c1-e1..lx-c6-e3`)** : déplacés dans `server/content/b1-linux/archive-non-sources/ateliers-bash-historiques.js` (+ `README.md`), retirés de `server/exercises/b1-linux.js` et inscrits sans report dans `server/exercises/aliases.js` (`replacedBy: null, carriesProgress: false`), pages régénérées. **Exercices restants par chapitre dans `b1-linux` : Ch. 1 : 9, Ch. 2 : 11, Ch. 3 : 12, Ch. 4 : 10, Ch. 5 : 10, Ch. 6 : 10 (total : 62 ; aucun chapitre sous 4 exercices).**
3. **Linter (`scripts/lint-course-dictates-exercise.js`)** : exemption `legacy` retirée de `server/content/b1-linux/notions.json` et interdite explicitement dans le linter ; `--strict` passe à **0 constat** sur les 5 cours à registre (249 exercices avant `b3-veille`, puis 267 exercices sur 6 cours après `b3-veille`). `STEP3_LOG/VAGUE2/A_FAIRE.md` vidé.

## 2. Livré (`b3-veille` — Veille Technologique B3, format `analyse`)
- **Support unique sourcé** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/veille technologique/VEILLE TECHNOLOGIQUE.pdf` (**27 pages PDF**, Yan NYAKU, Décembre 2025 ; diapos visuelles p. 11, 22 et 25 inspectées sur image), tracé page par page dans `server/content/b3-veille/SOURCES.md`.
- **Archivage de l’ancien cours non sourcé** : les 6 anciens chapitres et 18 exercices (`vt3-c1-e1..vt3-c6-e3` : AFNOR XP X50-053, OSINT/dorking, TF-IDF, Jaccard, TRL, Gartner Hype Cycle, Tech Radar ThoughtWorks, Kanban) sont déplacés dans `server/content/b3-veille/archive-non-sources/` (non publiés), `b3-veille/chapitres/chapitre{4,5,6}.html` supprimés et les 18 anciens identifiants retirés sans report dans `server/exercises/aliases.js`.
- **3 chapitres V2 (`chapitre1..3.js`, `chapitre1..3-exercices.js`, `notions.json`)** : 12 blocs complets (p. 1–13, p. 14–19 & 26, p. 20–25 & 27), **36 QCM** réfutés (G8 + amorces distinctes + positions équilibrées non cycliques), **18 grilles d’analyse progressives** (`vt3-c1-e4..e9`, `vt3-c2-e4..e9`, `vt3-c3-e4..e9`, format `analyse` uniquement) et 7 pages transverses réécrites (`index`, `sommaire`, `atelier`, `cartes`, `formules`, `examens`, `exercices` — zéro notion hors support).
- **Relecture indépendante A.6 (auteur ≠ relecteur)** : 3 subagents `code-reviewer` distincts (`31b3f60d`, `f9764f55`, `e011d84f`), 1 cycle unique de corrections (suppression de toutes les fuites d’indices sur Ch. 1–3, cohérence `contract`/`starter`, rééquilibrage des longueurs d’options, brassage des positions QCM, pratique `semi-guidé` de `concept.dispositif-projet` dans `vt3-c3-e8` avant `vt3-c3-e9`).

## 3. Notation d’un exercice `analyse` et preuve anti-empilement de mots-clés
Un exercice `analyse` **ne note jamais par recherche de sous-chaîne ni présence de mots-clés** (`includes()`). Pour chaque test caché (`stdin: "cas:k"`), le moteur extrait la section `[Cas k]` de la soumission (`server/services/execution/local-runner.js`), puis `matchAnalyseVariant()` (`server/exercises/runner.js:214-310`) compare la **chaîne entière normalisée** (casse, accents, typographie, ponctuation mineure) contre `test.expected` (ou une liste fermée de variantes équivalentes séparées par `||`, ou `mode: "exact"`).

- **Exemple réel de test caché (`vt3-c1-e8`, `tests[0]`)** :
  ```json
  {
    "label": "Besoin A (FrigoRoute)",
    "stdin": "cas:1",
    "expected": "technologique | permanente | proactive||veille technologique | veille permanente | proactive"
  }
  ```
- **Exécution réelle (`runTests` via `server/exercises/runner.js`)** :
  - Solution officielle (`vt3-c1-e8.solution`) → `{"passed":3,"total":3,"stop":null}`.
  - Réponse empilant tous les mots-clés du cours dans `[Cas 1]` (`"veille technologique concurrentielle juridique commerciale sociétale passive active ponctuelle périodique permanente proactive réactive"`) → **`{"passed":0,"total":3,"stopReason":"wrong_output"}`**.
  - Preuve automatisée dans `tests/b3-veille-v2.test.js` sur `vt3-c1-e5`, `vt3-c1-e8`, `vt3-c2-e4`, `vt3-c3-e9` (empilement de mots-clés et empilement de tous les choix/indices) : **`4/4 PASS`, `0/3` et `wrong_output` systématiques**.

## 4. Vérifié (commandes exécutées, dernière passe)
| Contrôle | Sortie exacte |
|---|---|
| `node scripts/generate-grading-evidence.js --verify` | `VÉRIFIÉ : 0 suspendu / 1415 exercices actifs, 458/458 empreintes et preuves runtime à jour.` (exit 0) |
| `node scripts/check-v2-chapter.js b3-veille all --all-errors` | `3/3 [OK]` (Ch. 1–3 : 4 blocs, 12 QCM G8+amorces, 6 exercices, exemple distinct, 0 fuite HIGH, 0 émoji, exit 0) |
| `node scripts/check-test-leaks.js --course b3-veille` | `18 exercice(s) inspecté(s), HIGH (bloquants) : 0, WARN : 0` (exit 0) |
| `node scripts/lint-course-dictates-exercise.js --strict` | `Constats : 0 ; exercices contrôlés : 267` sur les 6 cours à registre (`b1-algo` 83, `b1-droit` 36, `b1-linux` 62, `b1-python` 48, `b3-linux` 20, `b3-veille` 18) (exit 0) |
| `npm run courses:check` / `npm run labs:check` / `check-courses-sync.js` | `869 pages, 67 cours` / `1415 exercices, 69 cours` / `[ok] Catalogue et synchronisation des cours vérifiés.` (exit 0) |
| `node --test tests/b3-veille-v2.test.js` | `tests 4, pass 4, fail 0` (18/18 solutions PASS, 0 terme hors support sur les 10 pages HTML, rejet prouvé de l’empilement de mots-clés, exit 0) |
| `npm run build` | `1472 fichiers copiés, 931 HTML avec auth injectée` (exit 0) |
| `npm test` | `tests 11551, suites 37, pass 11548, fail 0, skipped 3` (exit 0) |

## 5. Non vérifié / limites
- **Test navigateur complet (`npm run test:browser`) et captures visuelles PNG (`capture-pages.js`)** : NON VÉRIFIÉ dans cette session (seuls les tests Playwright intégrés à `npm test`, dont `code-lab-formative-lot1-partie3.test.js`, ont tourné).
- **Exécution avec base PostgreSQL réelle** : NON VÉRIFIÉ (tests exécutés sur stores mémoire).
- **Contrôle de la mise en page visuelle humaine** des 10 pages HTML de `b3-veille` : NON VÉRIFIÉ.

## 6. Coût mesuré (JSONL Antigravity — session `80d4dff5-...` steps 576–988 + 4 relecteurs)
| Poste | Sortie (`output_tokens`) | Entrée non cachée (`input_tokens`) | Cache lu (`cache_read_tokens`) |
|---|---:|---:|---:|
| `A_FAIRE` — session principale (steps 576–765) | 60 738 | 857 885 | 18 073 202 |
| `A_FAIRE #1` — relecteur indépendant `b1-algo` Ch. 1–5 (`ca7ffa85`) | 44 356 | 179 404 | 608 454 |
| **SOUS-TOTAL `A_FAIRE`** | **105 094** | **1 037 289** | **18 681 656** |
| `b3-veille` — session principale (steps 766–988) | 176 780 | 1 262 311 | 15 150 183 |
| `b3-veille` — 3 relecteurs indépendants A.6 (Ch. 1 `18 104` / Ch. 2 `19 645` / Ch. 3 `20 103`) | 57 852 | 288 760 | 275 213 |
| **SOUS-TOTAL `b3-veille` (3 chapitres = 78 211 sortie / chapitre)** | **234 632** | **1 551 071** | **15 425 396** |
| **TOTAL (`A_FAIRE` + `b3-veille`)** | **339 726** | **2 588 360** | **34 107 052** |

## 7. Points à décider / valider par le propriétaire
1. **Tests mis à jour avec motif écrit (0 exigence relâchée)** : `tests/audit-generalisation-paquets.test.js` (retrait de `cas_b1_linux.json` portant sur les 18 ateliers Bash archivés), `tests/code-lab-formative-lot1-partie3.test.js` (`lx-c1-e2` archivé → `lx2-c1-e1`, et `307 → 304` chapitres `analyse` suite à `b3-veille` 6 → 3 chapitres, 957 grilles conservées), `tests/grading-prelot3.test.js` (`476 → 458` exécutables après retrait des 18 ateliers Bash `b1-linux`, 0 suspendu), `scripts/smoke-code-lab.js` (`b3-veille` Ch. 1 : `labs: 3 → 6`).
2. **Suite du chantier** : arrêt ici en attente de ton accord écrit pour le cours suivant.
