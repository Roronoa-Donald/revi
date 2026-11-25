# Vague 2 — rapport de fin de cours : `A_FAIRE` + `b3-windows-server` (Ch. 1 à 3)

Branche locale `vague-0` (aucun push, aucune fusion dans `main`).

## 1. Corrections `A_FAIRE.md` traitées et committées avant le cours (`ac1730ef`, `120b25c6`)
1. **`b3-linux` exemple-distinct et alignement des contrôleurs** : divergence identifiée (`scripts/check-v2-chapter.js` ignorait `c.example`/`c.success` et `--v2-checks`), contrôles alignés sur `scripts/lib/v2-quality-checks.js` et chevauchements d'exemples résolus corrigés dans `b3-linux`. `STEP3_LOG/VAGUE2/A_FAIRE.md` vidé.
2. **Relecture du commit `3cf52336` (`2efe4e8b-...`)** : 4 bloquants corrigés sur les widgets fermés/numériques `analyse` (`assets/js/code-lab.js`, `scripts/lib/v2-quality-checks.js`, `scripts/capture-pages.js` et 3 exercices), puis résidus d'exécution et archives `.zip` dé-suivis (`120b25c6`).

## 2. Livré (`b3-windows-server` — Windows Server B3, format `analyse`)
- **Supports uniques sourcés (51 pages PDF)** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Windows_server/` — `Support de cours Module 1 .pdf` (16 p.), `Module 2.pdf` (20 p., schéma OU p. 6 inspecté sur image) et `Module 3.pdf` (15 p.), enseignant **AGOUTOCO-POKO Caleb Benaja** (L3-IT, 2025/2026), tracés page par page dans `server/content/b3-windows-server/SOURCES.md`.
- **Archivage de l'ancien cours non sourcé** : les 6 anciens chapitres et 18 exercices (`ws3-c1-e1..ws3-c6-e3`) sont déplacés dans `server/content/b3-windows-server/archive-non-sources/`, `b3-windows-server/chapitres/chapitre{4,5,6}.html` supprimés et les 18 anciens identifiants retirés sans report dans `server/exercises/aliases.js` (`replacedBy: null, carriesProgress: false`).
- **3 chapitres V2 (`chapitre1..3.js`, `chapitre1..3-exercices.js`, `notions.json`)** : 15 blocs complets (Ch. 1 : 5 blocs, Ch. 2 : 6 blocs, Ch. 3 : 4 blocs ; 17 notions : 6 + 6 + 5), **36 QCM** réfutés (G8 + amorces distinctes), **18 grilles d'analyse progressives** (`ws3-c1-e4..ws3-c3-e9`, format `analyse` uniquement, widgets fermés par défaut + 2 saisies numériques au Ch. 1, 56 cas cachés) et 7 pages transverses (`index`, `sommaire`, `atelier`, `cartes`, `formules`, `examens`, `exercices` — 10 pages HTML sans notion hors support).
- **Relecture indépendante A.6 (auteur ≠ relecteur)** : 3 subagents `code-reviewer` distincts (`9fba5a8f`, `610481de`, `7b4c5a24`, journaux `b3-windows-server-ch{1,2,3}.md`), 1 cycle unique de corrections par chapitre (fuites d'indices, champs `before`/`after` et `worked.steps`, prérequis `{ ref, notion, text }`, mentions `NON VÉRIFIÉE`, amorces/longueurs QCM) + correctif CSS mobile 390 px dans `assets/css/chapter-template.css` (`.tpl-qcm .q, .q__stem, .opt, .q__exp { min-width: 0; overflow-wrap: anywhere; }`).

## 3. Notation `analyse` et preuve anti-empilement de mots-clés
Un exercice `analyse` extrait chaque `[Cas k]` via `server/services/execution/local-runner.js` puis compare la chaîne entière normalisée contre une attente ou liste de variantes dans `matchAnalyseVariant()` (`server/exercises/runner.js`), sans jamais noter par inclusion de sous-chaîne.
- **Exemple réel (`ws3-c1-e8`, `tests[0]`)** : `{"label":"Rôles vs fonctionnalités","stdin":"cas:1","expected":"1=1 2=2 3=1 4=2"}` — `solution` officielle → `{"passed":3,"total":3,"stop":null}` ; empilement de mots-clés → `{"passed":0,"total":3,"stopReason":"wrong_output"}`.
- **Preuve automatisée (`tests/b3-windows-server-v2.test.js`)** sur `ws3-c1-e4`, `ws3-c2-e6`, `ws3-c2-e8`, `ws3-c3-e8` : 18/18 solutions PASS, empilement de mots-clés et empilement de tous les choix refusés (`0/N`, `wrong_output`).

## 4. Vérifié (commandes exécutées, dernière passe)
| Contrôle | Sortie exacte |
|---|---|
| `node scripts/generate-grading-evidence.js --verify` | `VÉRIFIÉ : 0 suspendu / 1415 exercices actifs, 458/458 empreintes et preuves runtime à jour.` (exit 0) |
| `node scripts/check-v2-chapter.js b3-windows-server all --all-errors` | `3/3 [OK]` (Ch. 1 : 5 blocs, Ch. 2 : 6 blocs, Ch. 3 : 4 blocs ; 12 QCM G8+amorces, 6 exercices/ch., 0 fuite HIGH, 0 émoji, exit 0) |
| `node scripts/check-test-leaks.js --course b3-windows-server` | `18 exercice(s) inspecté(s), HIGH (bloquants) : 0, WARN : 0` (exit 0) |
| `node scripts/lint-course-dictates-exercise.js --strict` | `Constats : 0 ; exercices contrôlés : 285` sur 7 cours (exit 0) |
| `lint-course-dictates-exercise.js --course b3-windows-server --strict --v2-checks` | `b3-windows-server : 3 chapitre(s), 0 écart(s) ; exercices contrôlés : 18` (exit 0) |
| `courses:check` / `labs:check` / `check-courses-sync.js` | `866 pages, 67 cours` / `1415 exercices, 69 cours` / `[ok] Catalogue et synchronisation des cours vérifiés.` (exit 0) |
| `node --test tests/b3-windows-server-v2.test.js` | `tests 4, pass 4, fail 0` (exit 0) |
| `node scripts/smoke-code-lab.js b3-windows-server` | `[ok] /atelier.html` + `[ok] /chapitres/chapitre1.html` (exit 0) |
| `node scripts/capture-pages.js` | `164/164` captures sans anomalie (16 captures `b3-windows-server`, `overflow=0`, `problems=[]`, exit 0) |
| `npm run build` | `1469 fichiers copiés, 928 HTML avec auth injectée` (exit 0) |
| `npm test` (avant : `11 561` — `11 558 pass, 0 fail, 3 skipped`) | **`tests 11513, suites 37, pass 11510, fail 0, skipped 3`** (exit 0 ; `-52` sous-tests `exercise-solutions.test.js` dus à `108 → 56` `tests[]` sur `ws3` + `+4` `b3-windows-server-v2.test.js` = `-48`, 0 exigence relâchée) |

## 5. Non vérifié / limites
- **Toute commande/cmdlet Windows ou PowerShell et toute manipulation GUI Windows Server / AD / Hyper-V** (`Get-ADUser`, `New-ADUser`, `Get-ADGroup`, `Add-ADGroupMember`, `Install-WindowsFeature`, `ipconfig`, `nslookup`, `sfc /scannow`, `chkdsk`, `tasklist`, `shutdown /r`, `services.msc`, `eventvwr.msc`, `Systeminfo`, `Server Manager`, `ADUC`, `Attribute Editor`, `GPMC`, `Delegate Control Wizard`, `Event Viewer → Security Log`, `Hyper-V Manager`, `Import Virtual Machine → Register`, `Windows Server Backup`) : **NON VÉRIFIÉE** (aucun hôte Windows Server réel disponible ; `pwsh` absent, PowerShell évalué par sous-ensemble Node dans `generate-grading-evidence.js`).
- **`npm run test:browser` complet (tous cours)** : en échec (`exit 1`) sur des cours antérieurs hors périmètre (`b1-linux` Ch. 3/6 après archivage des ateliers Bash historiques, et marqueurs d'anciens exercices de `b1-droit`, `b3-linux`, `b3-veille`) ; la portée `b3-windows-server` est vérifiée `2/2 [ok]`.
- **Base PostgreSQL réelle** : NON VÉRIFIÉE (stores mémoire).
- **Contrôle visuel humain complet des 16 PNG `b3-windows-server`** : 3 captures inspectées (`ch1-light-1100`, `ch1-dark-390`, `ch3-light-390`), 13 restantes NON VÉRIFIÉES visuellement.

## 6. Coût mesuré (JSONL Antigravity — session `a5056e02-...` jusqu'au step 631 + 4 relecteurs)
| Poste | Sortie (`output_tokens`) | Entrée non cachée (`input_tokens`) | Cache lu (`cache_read_tokens`) |
|---|---:|---:|---:|
| `A_FAIRE` — session principale (steps 1–178) | 64 373 | 792 354 | 9 668 387 |
| `A_FAIRE` — relecteur `3cf52336` (`2efe4e8b`, steps 1–132) | 41 577 | 666 456 | 2 891 078 |
| **SOUS-TOTAL `A_FAIRE`** | **105 950** | **1 458 810** | **12 559 465** |
| `b3-windows-server` — session principale (steps 180–631) | 341 756 | 4 354 148 | 32 838 756 |
| `b3-windows-server` — 3 relecteurs A.6 (Ch. 1 `55 059` / Ch. 2 `49 724` / Ch. 3 `61 594`) | 166 377 | 908 916 | 5 429 879 |
| **SOUS-TOTAL `b3-windows-server` (3 ch. = 169 378 sortie / ch., > cible 100 000)** | **508 133** | **5 263 064** | **38 268 635** |
| **TOTAL (`A_FAIRE` + `b3-windows-server`)** | **614 083** | **6 721 874** | **50 828 100** |

## 7. Points à décider / valider par le propriétaire
1. **Ajustements de tests/scripts avec motif écrit (0 exigence relâchée)** : `tests/code-lab-formative-lot1-partie3.test.js` (`304 → 301` chapitres `analyse`, 957 grilles conservées), `tests/v2-quality-checks.test.js` (`6 → 7` cours livrés), `scripts/smoke-code-lab.js` (`b3-windows-server` Ch. 1 : `labs: 3 → 6` et 2 marqueurs mis à jour), `scripts/capture-pages.js` (+16 captures `b3-windows-server`).
2. **Modifications partagées hors `b3-windows-server/`** : règle CSS `.tpl-qcm` anti-débordement 390 px dans `assets/css/chapter-template.css` (164 captures régénérées sans anomalie) et liste `DEFAULT_IGNORE_PROPER` enrichie de termes techniques Windows Server / AD / Hyper-V dans `scripts/lib/v2-quality-checks.js`.
3. **Anomalies détectées hors périmètre (proposées pour `A_FAIRE.md`)** : (a) `undefined` constaté sur les titres d'exercices dans `b3-veille/chapitres/exercices.html` (même correction appliquée dans `b3-windows-server/pages/examens-exercices.js`) ; (b) entrées `b1-linux` Ch. 3/6, `b1-droit`, `b3-linux` et `b3-veille` à actualiser dans `scripts/smoke-code-lab.js` pour repasser `npm run test:browser` complet à `exit 0`.
4. **Suite du chantier** : arrêt ici en attente de ton accord écrit pour le cours suivant.
