# Audit Global du Système d'Exercices (`exercises/GLOBAL_EXERCISE_AUDIT.md`)

> [!IMPORTANT]
> **Périmètre audité** : L'intégralité des **1 268 exercices** répartis dans les **69 catalogues** ([server/exercises/](file:///home/rd/Desktop/proba/server/exercises/), totalisant **5 755 tests**), complétés par les **12 projets pratiques** de `preparation-web` et les **8 épreuves pratiques** d'`epreuves/index.html` (**1 288 activités pratiques au total**).
> **Constats consolidés de Niveau 3** : `EXO-001` à `EXO-018`, `LANG-001` à `LANG-008`, `PED-006`, `PED-007`, `EVAL-005` à `EVAL-011`.

---

## 1. Cartographie Quantitative Exhaustive du Corpus des `1 268` Exercices

| Dimension | Sous-catégorie | Nombre de cours | Nombre d'exercices | % des `1 268` exercices | Nombre de tests | Moyenne tests / exo |
|---|---|---:|---:|---:|---:|---:|
| **Par Mode d'Évaluation** | **Mode Textuel `analyse` (`[Question N]` : 538 + `[Cas N]` : 310)** | **47** *(dont 28 hybrides)* | **848** | **66,9 %** | 4 126 | 4,87 |
| | **Mode Code Exécutable Local (`algo` : 30 + `sql` : 54)** | **4** (`b1-algo`, `b1-sql`, `sql`, `b3-sql`) | **84** | **6,6 %** | 384 | 4,57 |
| | **Mode Code Exécutable Serveur (`python`, `shell`, `js`, `php`, `c`, `cpp`, `java`, `ps1`, `cs`)** | **19** *(en panne HTTP 503 sans Piston/Oanor)* | **336** | **26,5 %** | 1 245 | 3,71 |
| **Par Niveau Académique** | **Bachelor 1 (`24` cours)** | 24 | **456** | 36,0 % | 2 074 | 4,55 |
| | **Bachelor 2 (`22` catalogues + 2 modules spéciaux)** | 22 *(+2)* | **398** *(+20)* | 31,4 % | 1 785 | 4,48 |
| | **Bachelor 3 (`23` cours — dont 19/23 en `analyse`)** | 23 | **414** | 32,6 % | 1 896 | 4,58 |
| **Par Langage (`course-config.js`)** | `analyse` | 47 | **848** | 66,9 % | 4 126 | 4,87 |
| | `shell` (Bash) | 6 (`b1-linux`, `b1-git`, `linux`, `droit`, `docker`, `b3-github`, `b3-linux` — *note : `droit` est passé en `analyse`*) | **108** | 8,5 % | 414 | 3,83 |
| | `python` | 3 (`b1-python`, `api-rest-flask`, `b3-algo`) | **54** | 4,3 % | 181 | 3,35 |
| | `sql` (SQLite `sql.js`) | 3 (`b1-sql`, `sql`, `b3-sql`) | **54** | 4,3 % | 240 | 4,44 |
| | `php` | 2 (`b1-php`, `php`) | **42** | 3,3 % | 162 | 3,86 |
| | `javascript` (Node.js CLI) | 2 (`b1-prog-web`, `react`) | **36** | 2,8 % | 109 | 3,03 |
| | `powershell` | 2 (`rd_winserver`, `admin-vm`) | **36** | 2,8 % | 123 | 3,42 |
| | `algo` (Pseudo-code FR) | 1 (`b1-algo`) | **30** | 2,4 % | 144 | 4,80 |
| | `c` / `cpp` | 1 (`b1-c-cpp` : 21 C + 3 C++) | **24** | 1,9 % | 94 | 3,92 |
| | `java` | 1 (`rd_java`) | **18** | 1,4 % | 82 | 4,56 |
| | `csharp` | 1 (`csharp`) | **18** | 1,4 % | 80 | 4,44 |
| **Total Général** | **12 identifiants de langage** | **69 catalogues** *(+2 spéciaux)* | **1 268** *(+20)* | **100,0 %** | **5 755** | **4,54** |

---

## 2. Grille d'Évaluation Multi-Critères (`C1` à `C12`) par Famille d'Exercices (`EXO-012` — ÉLEVÉE, CONFIRMÉ)

Chaque exercice a été évalué selon les **12 critères d'audit obligatoires** (`C1` Clarté de l'objectif, `C2` Complétude des données d'entrée, `C3` Explicitation du format de sortie, `C4` Pertinence du type d'activité, `C5` Adéquation de l'outil Monaco, `C6` Alignement avec la leçon, `C7` Faisabilité humaine/technique, `C8` Validité du `starter`, `C9` Exactitude des `tests` et de la `solution`, `C10` Équité du comparateur, `C11` Qualité des indices `hints`, `C12` Valeur pédagogique du `takeaway`) :

| Famille d'exercices | Exos | `C1–C3` Consigne & Format | `C4–C5` Type & Monaco | `C6` Alignement Cours | `C7` Faisabilité | `C8` Starter | `C9–C10` Tests & Runner | `C11–C12` Hints & Takeaway | Verdict Famille |
|---|---:|---|---|---|---|---|---|---|---|
| **1. `analyse` format `[Cas N]`** | **310** | **CRITIQUE** : **307/310 (99 %)** masquent l'attendu complet (`EXO-005`) ; 67 `brief` mutilés (`EXO-011`). | **CRITIQUE** : Monaco `plaintext` inadapté (`MON-001`). | **ÉLEVÉE** : Fuites Python et promesses de code (`LANG-002`). | **CRITIQUE** : SHA-256, RSA $2745^{17}\bmod 3233$, $\log_2$, gamma $2{,}4$ à la main (`EXO-004`). | **MOYENNE** : Variables omises (`en-c6-e3`, `ux2-c5-e1`). | **CRITIQUE** : Cas 2–4 masqués comme « tests cachés » (`EVAL-009`). | **ÉLEVÉE** : `> 43` hints Python (`LANG-003`) ; `130` takeaways mécaniques (`EXO-002`). | **Défaillant (Refonte P0 requise)** |
| **2. `analyse` format `[Question N]`** | **538** | **MOYENNE** : Questions lisibles dans le starter, mais mélange avec `[Cas N]` sur 28 cours (`EXO-003`). | **CRITIQUE** : Monaco impose de ne pas toucher aux `# [Question N]` (`UX-003`). | **ÉLEVÉE** : Inversions de chapitres (`PED-007`) et exos `droit` Ch.1 hors sujet (`PED-008`). | **BONNE** : Études de cas faisables à la main (hors exceptions). | **CRITIQUE** : **7 starters** valident $\ge 1$ test sans code (`EXO-006`). | **CRITIQUE** : `freeFormAnalyse` ignore l'ordre/négation (`EVAL-005`) et rejette les unités/virgules (`EXO-008`). | **MOYENNE** : Pas de feedback par question (`EVAL-009`). | **Fragile (Remplacer Monaco par un formulaire par question)** |
| **3. `sql` (`sql.js` WebAssembly)** | **54** | **BONNE** : Schéma relationnel et colonnes attendues explicites. | **EXCELLENTE** : Monaco SQL + exécution locale SQLite instantanée. | **ÉLEVÉE** : `b1-sql` Ch.6 enseigne MySQL (`GRANT`) et `b3-sql` PostgreSQL 16 (`PED-003`). | **BONNE** : Requêtes faisables en SQLite. | **ÉLEVÉE** : **6 starters** valident 1 test partiel sans modification (`EXO-006`). | **BONNE** : Comparaison déterministe des lignes `join('|')`. | **BONNE** : Indices gradués et bilans pertinents. | **Meilleure famille de la plateforme (corriger les 6 starters et le dialecte Ch.6)** |
| **4. `algo` (`pseudo-code-engine.js`)** | **30** | **BONNE** : Énoncés clairs, mais `b1-algo/index.html` promet du Python (`LANG-002`). | **MOYENNE** : Pas de coloration syntaxique (`plaintext` — `MON-002`). | **CRITIQUE** : Ch.6–10 greffés de B3 (`SRC-005`) et conflit d'indiçage `1..n` vs `0..n-1` (`PED-001`). | **BONNE** : Exécution locale instantanée. | **CRITIQUE** : **5 starters** valident $\ge 1$ test à vide (`algo-c3-e1`, `c7-e3`, `c10-e3` dès Test 1). | **MOYENNE** : Boucle synchrone sur le thread UI (`EVAL-015`). | **BONNE** : Indices pertinents. | **Fonctionnel en local mais conflit `1..n` vs `0..n-1` à corriger** |
| **5. `shell` (Bash : `b1-linux`, `b1-git`, `linux`, `docker`, `b3-github`, `b3-linux`)** | **108** | **ÉLEVÉE** : `b3-linux`, `b3-github` et `docker` promettent Python (`LANG-002`). | **BONNE** : Coloration Shell Monaco, mais **panne HTTP 503** sans Piston (`LANG-005`). | **CRITIQUE** : `chmod` évalué au Ch.4 avant Ch.6 en `b1-linux` (`PED-007`) ; `declare -A` non enseigné. | **ÉLEVÉE** : Tri topologique de Kahn en AWK (`dk2-c5-e2`) et overflow 64 bits (`dk2-c1-e2`). | **CRITIQUE** : **`54 / 108` starters (`50 %`)** vident `stdin` via `input_data="$(cat)"` (`REV-P2-01` / `EXO-006`). | **CRITIQUE** : Solution officielle de **`lx-c6-e3` en échec** (`${droits:8:1}` — `QA-001`). | **ÉLEVÉE** : Hints Python (`//`, `int(val, 16)`) dans `b3-linux` (`LANG-003`). | **Critique (`54` starters `$(cat)` + `lx-c6-e3` en échec + 503 hors-ligne)** |
| **6. `python`, `c`, `cpp`, `php`, `java`, `powershell`, `javascript`, `csharp`** | **228** | **ÉLEVÉE** : `web-c3-e1` note brouillon ; 3 `brief` mutilés en `csharp`. | **CRITIQUE** : Simulacres STDIN en `react` (Node CLI sans JSX, `class=`), `api-rest-flask` (sans Flask), `csharp` (sans POO), `admin-vm` (PowerShell vs Proxmox) (`LANG-001`). | **CRITIQUE** : `b1-prog-web` évalue JS Node dès Ch.1 (HTML) (`PED-007`). | **CRITIQUE** : **100 % en échec HTTP 503** sans Piston/Oanor (`LANG-005`) ; `csb2-c1-e2` = 144 lignes (`EXO-007`). | **MOYENNE** : `[Console]::In.ReadLine()` vs cours en `rd_winserver`. | **CRITIQUE** : **`203 / 420` exos exécutables (`48,3 %`)** ont $\le 3$ tests (`EXO-001`) ; `fl2-c5-e2` Test 4 bogué (`EXO-007`). | **MOYENNE** : 18 solutions C# mortes dans `csharp/chapitre1..6.js` (`EXO-007`). | **Critique (Simulacres STDIN + dépendance Piston 503 + tests bogués)** |
| **7. Modules spéciaux (`epreuves` & `preparation-web`)** | **20** | **BONNE** : Sujets lisibles (malgré 6 corruptions OCR dans le PDF `epreuves` — `SRC-034`). | **BONNE** : Monaco (`epreuves`) / CodeMirror 5 (`preparation-web`). | **CRITIQUE** : `0` sujet B1/B3 dans `epreuves/` (`SRC-029`). | **BONNE** | **CRITIQUE** : **8/8 starters `epreuves` contiennent déjà le corrigé complet** (`EXO-010`). | **CRITIQUE** : **`+ 10/20` attribué d'office** dans `epreuves` ; regex statiques et `qcmScore` client dans `preparation-web` (`EXO-010`). | **FAIBLE** | **Vicié (Validité certificative nulle en l'état)** |

---

## 3. Navigation vers les Sous-Rapports du Pôle Exercices

- [INSTRUCTION_CLARITY.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/exercises/INSTRUCTION_CLARITY.md) : Analyse des 67 énoncés mutilés (`EXO-011`), des 307/310 exemples attendus masqués (`EXO-005`), des corruptions lexicales (`PED-006`) et des fuites Python (`LANG-003`).
- [EXERCISE_TYPE_SUITABILITY.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/exercises/EXERCISE_TYPE_SUITABILITY.md) : Adéquation du format d'exercice à la compétence visée, simulacres STDIN (`LANG-001`), double rupture `admin-vm`/`b3-linux` (`LANG-006`) et déséquilibre B3 à 82,6 % en `analyse` (`LANG-007`).
- [ASSESSMENT_FAIRNESS.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/exercises/ASSESSMENT_FAIRNESS.md) : Équité de l'évaluation, calculs humainement impossibles (`EXO-004`), starters piégés `input_data="$(cat)"` (`EXO-006`), tests bogués (`EXO-007`) et faux négatifs (`EXO-008`).
- [EXERCISE_FORMAT_ISSUES.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/exercises/EXERCISE_FORMAT_ISSUES.md) : Hétérogénéité `[Cas N]` vs `[Question N]` sur 28 cours (`EXO-003`), couverture à $\le 3$ tests sur 417 exercices (`EXO-001`) et takeaways mécaniques (`EXO-002`).
- [EXERCISE_BY_EXERCISE_INDEX.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/exercises/EXERCISE_BY_EXERCISE_INDEX.md) : Index granulaire exhaustif des **1 268 exercices** et des **20 activités spéciales** (`preparation-web` et `epreuves`).
