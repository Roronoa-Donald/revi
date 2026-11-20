# 00 — Données assainies (Phase 2.0)

> Lecture seule. Aucun fichier du produit ni de `AUDIT_PLATFORM/` modifié. Ce document **remplace** les chiffres de l'étape 1 là où il les contredit.
> Preuves brutes des revérifications : `STEP2_PLAN/_verif/V1a.md`, `V1b.md`, `V2.md`, `V3.md`, `V4.md` (une ligne par constat, avec `fichier:ligne` et commande).
> Méthode : chaque constat a été relu dans le dépôt par un agent **différent** de celui qui l'avait écrit (5 vérificateurs indépendants), sceptique, avec ordre de déclarer FAUX plutôt que de nuancer. Statuts : CONFIRMÉ, PARTIEL (énoncé ou chiffre corrigé), FAUX, OBSOLÈTE, NON VÉRIFIÉ.

## 1. Résultat de la revérification (28 CRITIQUE + 94 ÉLEVÉE = 122 constats)

| Lot | Constats | CONFIRMÉ | PARTIEL | FAUX | OBSOLÈTE | NON VÉRIFIÉ | Fichier |
|---|---:|---:|---:|---:|---:|---:|---|
| CRITIQUE techniques | 14 | 7 | 7 | 0 | 0 | 0 | `_verif/V1a.md` |
| CRITIQUE contenu/sources | 14 | 13 | 1 | 0 | 0 | 0 | `_verif/V1b.md` |
| **Sous-total CRITIQUE** | **28** | **20** | **8** | **0** | **0** | **0** | |
| ÉLEVÉE techniques | 36 | 26 | 10 | 0 | 0 | 0 | `_verif/V2.md` |
| ÉLEVÉE UX / PED / LANG / EXO | 37 | 20 | 17 | 0 | 0 | 0 | `_verif/V3.md` |
| ÉLEVÉE sources (SRC) | 21 | 10 | 10 | 0 | 0 | 1 | `_verif/V4.md` |
| **Sous-total ÉLEVÉE** | **94** | **56** | **37** | **0** | **0** | **1** | |

**Lecture honnête.** Aucun des 122 constats n'est faux **en bloc** ; 45 contiennent en revanche au moins un chiffre ou un sous-point faux, corrigé au §4. Le fond de l'audit tient ; ses chiffres de détail doivent être pris dans ce document, pas dans la matrice. (Les comptes des rapports de fin d'agent différaient légèrement des fichiers ; **les comptes ci-dessus sont ceux des tableaux, recomptés par script**.) Je n'ai **pas** revérifié les 46 constats MOYENNE et 12 FAIBLE (hors périmètre demandé) : ils restent **NON REVÉRIFIÉS**.

## 2. Éléments retirés de la feuille de route d'origine (et remplacés par la réalité vérifiée)

Ces allégations viennent de `AUDIT_PLATFORM/quality_assurance/{TEST_EXECUTION_REPORT,FUNCTIONAL_ISSUES,REPRODUCIBILITY}.md` et de `recommendations/PRIORITIZED_REMEDIATION_ROADMAP.md:13-14,49-50`. Elles réutilisaient des **identifiants canoniques** de la matrice pour d'autres allégations (collision d'ID, `A_RECONCILIATION_INCOHERENCES.md:107-137`). **Les constats canoniques portant ces ID restent actifs** (revérifiés au §3) ; seules les allégations ci-dessous sont **retirées**.

| Allégation retirée | Pourquoi (preuve) | Réalité vérifiée |
|---|---|---|
| « `SEC-001` : contournement `%20` sur `Cyber securite B2` (`checkProtectedContent` avant `decodeURIComponent`) » | `checkProtectedContent` n'existe pas dans `server/middleware/access-control.js` ; `server.js:168` décode **avant** `isProtected` (`server.js:270`) ; `access-control.js:28-48` et `middleware.js:162-192` décodent aussi | pas de bypass `%20` (addendum A:114). **Mais** le `SEC-001` canonique (`/api/progress*` par JWT seul, `box`/`score`/`passed` falsifiables via `/sync`) est **CONFIRMÉ** (V1a : `progress.js:13-94`, `auth.js:156-163`, `db.js:1520-1522`). |
| « `ARCH-003` : `middleware.js:231` oublie `b3: 3` et bloque tous les B3 » | `middleware.js:154` = `LEVEL_RANK = { b1: 1, b2: 2, b3: 3 }` ; la ligne 231 est un commentaire JSDoc | faux, déjà correct. Le `ARCH-003` canonique (chaîne de progression rompue) est **CONFIRMÉ** (V1a ; voir `01_SOCLE_TECHNIQUE.md` §8). |
| « `ARCH-002` : `scripts/build.js` omet 35 cours et `assets/js/` ; `dist/` incomplet » | `scripts/build.js:22` importe `COURSE_DIRS` de `server/courses.js` (71/71) ; `:28` copie `assets/` ; `dist/assets/js`, `dist/b3-algo`, `dist/Cyber securite B2` existent | faux. L'`ARCH-002` canonique (dérive d'accès `server.js`/`middleware.js`/`public/js/auth-check.js`) est **CONFIRMÉ** (V2 : `auth-check.js:37-67`, `server.js:182` `queryString` inutilisé). |
| « `lx-c6-e3` échoue aux tests » | `node --test tests/exercise-solutions.test.js` = **9 301 / 9 301 sous-tests réussis, 0 échec** ; les 18 solutions `lx-c1-e1..lx-c6-e3` passent | `lx-c6-e3` passe ; son vrai défaut est d'être **hors sujet** (parc automobile, `server/exercises/b1-linux.js:1088-1150`) avec un `takeaway` faux |
| « 12 fichiers de test, 603 assertions » | `ls tests/*.test.js` = **174** fichiers ; 9 des 12 cités n'existent pas | 174 fichiers ; 9 301 sous-tests dans `exercise-solutions` seul ; **36 exercices PowerShell ignorés** silencieusement par `continue` (`exercise-solutions.test.js:67-79`) — confirmé par V2 (QA-006) |
| Autres chiffres de l'étape 1 | agents `40` | **37** agents réellement décomptés ; V1 = 99 IDs (non 105) ; V2 = 89 (non 78) ; 13 « captures » fictives citées 30 fois (`A:248`) |

## 3. Chiffres définitifs

### 3.1 Plateforme (vérifiés)

| Indicateur | Valeur | Preuve |
|---|---|---|
| Cours | **71** = 24 B1 + 24 B2 + 23 B3 | `server/courses.js` (V2, `02` §5) |
| Exercices au catalogue actif | **1 268** = 456 B1 + 398 B2 + 414 B3 | `server/exercises/index.js` (V3 LANG-007) |
| Par moteur | **848 `analyse`** + 420 de code (algo 30, sql 54, python 54, javascript 36, shell 108, powershell 36, php 42, c 21, cpp 3, java 18, csharp 18) | `_work/leak_check.js` (T2 §4) |
| Dépendance à un fournisseur distant pour la correction | **336 / 420 (80 %)** | T2 §4, confirmé |
| Exécution locale (sans fournisseur) | analyse 848 + algo 30 + sql 54 | T2 §4 |
| Fichiers de test | **174** ; 9 301 sous-tests (`exercise-solutions`), 0 échec ; 36 PowerShell ignorés | addendum A, V2 QA-006 |
| `toClient()` : fuite de `tests`/`solution`/`hidden` | **aucune** ; 71 exercices avec exemple visible = test « caché » | `_work/leak_check.js` |
| Starters qui valident déjà ≥ 1 test | **15** (analyse 2, algo 6, sql 7 ; autres langages NON VÉRIFIÉ) ; 5 au Test 1 | V1b EXO-006, T2 §3e |
| Starters shell piégés `input_data="$(cat)"` | **54 / 108** (docker 18, b3-github 18, b3-linux 18) | V1b EXO-006 |
| Progression | backend **existant** (tables, `server/routes/progress.js`) ; chaîne cassée à 3 endroits | `01` §8 |
| Terminal simulé | **inexistant** (commentaire `server/content/b1-linux.js:11` seulement) | T2 §1 |

### 3.2 Profondeur pédagogique (section C, 6 cours, 40 chapitres)

| Indicateur | Ancien | **Définitif** | Réf. E |
|---|---|---|---|
| Lignes de matrice Notion | 321 | **302** (299 notions + 3 transversales) | DISC-C01 |
| Verdicts des 40 chapitres | 10 / 4 hybrides / 16 fragiles / 10 insuffisants | **10 ACCEPTABLE · 4 hybrides · 17 FRAGILE · 9 INSUFFISANT** (= 40) | DISC-C02 |
| QCM réfutant complètement leurs distracteurs | 23 / 322 | **22 / 322 (6,8 %)** | DISC-C03 |
| QCM `b1-algo` pollués Pascal/Python | 11 / 61 | **12 à 15 / 61** | DISC-C06 |
| Critère 3 (exemple résolu dans le corps de leçon), barème homogène | 4 O / 25 P / 11 N | **4 O / 20 P / 16 N** ; `b1-droit` = 0 O / 1 P / 5 N | DISC-C08 |
| Annonce « 5/10 » du Ch.6 `b1-linux` | 5/10 | **6/10** (Q1-Q5, Q10) | DISC-C04 |

### 3.3 Violations de la Décision 1 : **une seule définition** (DISC-D01, D02-D07)

**Deux chiffres séparés, jamais additionnés.**

* **Violation directe (Décision 1/2)** = un exercice est compté si au moins l'un de ces cas est prouvé : (a) langage ou moteur étranger au cours ; (b) syntaxe/commande/notion utilisée **avant** son chapitre d'enseignement ou **jamais** enseignée ; (c) **résidu de code ou de STDIN** dans une consigne `analyse`, ou calcul impossible à la main. **Règle identique pour B1, B2 et B3.**
* **Dette de formatage `[Cas N]`** = grille à protocole machine (`KEY=VAL`, `[Cas N]`) **sans** résidu de code : à migrer (critère 10 du gabarit, `03` A.2), **non comptée** en violation. **251 grilles** (166 B1/B2 + 85 B3 ; E:120). Cette dette est **explicitement** distincte.

| Chiffre | Valeur | Méthode |
|---|---|---|
| **Violations directes** | **≈ 444 / 1 268 (≈ 35 %)**, *plancher* (RD-RO, `b1-ccna1`, `probabilites` sont des « ≥ ») | somme des « Déc.1 n/18 » du tableau de `02_FORMATS_71_COURS.md` §2 (53 cours du catalogue) ; **hors** `epreuves` (5/8 labs, hors catalogue) |
| Cours touchés | **53 du catalogue** + `epreuves` | recomptage de `02` ; E annonçait 55-56 (écart de 2-3 cours **non réconcilié** : E comptait `b3-cloud-aws` selon une variante) |
| Dette `[Cas N]` | **251 grilles** | E:120 ; reprise dans `04` Vague 4 |

Corrections de classement appliquées (E §3.2 / §4.2), intégrées à `02` : **retirés** les faux positifs `php2-c5-e1` (`intdiv` enseigné à `server/content/php/chapitre5.js:50`) → `php` B2 = **2/18** ; `pr-c4-e1` (`int()` légitime dans un cours Python, `b1-projet.js:524`) → `b1-projet` **conforme** ; **reclassés** `probabilites` (≥ 2/18, `pb2-c1-e2`, `pb2-c3-e2`), `b1-ccna1` (≥ 1/18, `cc-c1-e2`), `RD-RO` (≥ 9/20), `b1-algebre` (3/18) ; `b3-algo` : bug moteur MON-001 **séparé** de la violation Décision 1. Contradictions de la Table D §0.2 (`b3-pfsense`, `b3-voip`, `epreuves`) corrigées ; formats cibles harmonisés (DISC-D11/D12/D13) : voir `02` §1 règles 7-9 et §4.

### 3.4 `data-stdin` pollué

| Source | B1 | B2 | B3 | Autres |
|---|---:|---:|---:|---|
| T2 (définition stricte : valeur ≠ vide ≠ sélecteur `cas:N`) | 0 | **7** | **18** | `b1-algo` 0 ; `epreuves` 0 |
| E (définition large) | — | 10 | 20 | `b1-algo`, `b1-droit`, 5/8 labs `epreuves` |

**NON TRANCHÉ** : la définition de « pollué » est à valider par le propriétaire (`05`). Les 848 labs de chapitre `analyse` reçoivent tous un `data-stdin` (cause : `scripts/generate-code-labs.js:157`, `01` §7).

### 3.5 Correction de l'énoncé de l'étape 2

| Énoncé du propriétaire | État réel |
|---|---|
| « Progression stockée uniquement en localStorage » | **inexact** : backend complet existant (`server/migrations/006_*`, `007_*`, `server/routes/progress.js`) ; seule la chaîne client est cassée (`01` §8) |
| « 30 exercices `b1-algo` en Python/Pascal » (D.3) | **inexact** : 30/30 sont en pseudo-code, dans le **dialecte du moteur** (`<-`, `Afficher`, base 0), pas dans la notation du cours ; ce sont le texte du cours et `atelier.html` qui parlent de Python (`01` §1) |
| « EXO-006 : pipes non échappés » | **hypothèse non retenue** (`01` §7) : le vrai défaut est les 15 starters qui valident à vide |

## 4. Constats CRITIQUE/ÉLEVÉE **corrigés** (PARTIEL) — énoncé retenu

Seuls les constats dont l'énoncé change sont listés ; les 76 autres sont **CONFIRMÉS tels quels** (`_verif/*.md`).

### 4.1 CRITIQUE (8)

| ID | Énoncé retenu (corrigé) |
|---|---|
| EVAL-002 | `.` final rejeté : 4 065/4 074 ✓ ; `’` : 182 ✓ ; `−` U+2212 : **128/135** (non 44) ; `/` sans espace : **6** (non 8) ; milliers : 156/296 testés. |
| EVAL-003 | unités 94/94 ✓ ; date lue comme fraction ✓ ; IPv4 `.0` : **9/15** (non 13-23) ; crochets : **2 tests** seulement. |
| MON-010 | moteur incompatible avec le **texte** du cours (confirmé, 0/17 fixtures) ; mais les 30 exercices sont en dialecte moteur et **fonctionnent** ; l'impact est la divergence cours/moteur, pas des labs cassés ; 11 notations (non 9). |
| PED-019 | `Cyber securite B2` : 61 lignes sur 699 de `cours.css` sont mortes (nav, conteneur, accent) ; la feuille n'est **pas** invalidée en entier : dégradation sévère, pas rupture totale. |
| LANG-001 | confirmés : `csharp` 16/18 sans POO, `react` 18/18 sans JSX, `api-rest-flask` 18/18 sans Flask ; `rd_winserver` = incohérence cosmétique ; `admin-vm` partiel ; `b1-sql` NON VÉRIFIÉ. |
| EXO-004 | noyau confirmé (hash 64-hex, RSA, log, puissance) ; `vrt3-c6-e3` n'a plus `1914.3GB` ; `cr3-c6-e2` ne contient ni `NONE:NONE:none` ni SHA-256 ; seuls 2 exercices ont un attendu 64-hex (`cs2-c2-e2`, `cs2-c5-e1`). |
| EXO-005 | 310 exercices `[Cas N]` ✓ ; masquage **≈ 309/310** (99,7 %) (non 307) ; les « exceptions » citées (`al-c4-e3`, `al-c5-e1`…) sont fausses : seul `ro2-c4-e3` expose l'attendu. |
| SRC-003 | `admin-vm` : 16 PDF ✓, 18/18 PowerShell ✓ ; **faux** : « 100 % Proxmox/KVM/PBS » — les sources contiennent aussi VMware (124 lignes) et Hyper-V (29). |

### 4.2 ÉLEVÉE (37) — corrections

| ID | Énoncé retenu |
|---|---|
| DATA-002 | « 36/69 » non reproductible : **47/69** cours ont des exercices `analyse` ; 4 erreurs de `AGENTS.md` confirmées (réf. réelles `:34,100,103`). |
| DATA-007 | **310/310** `cas:` avec exemple masqué côté client (non 307) ; 2 tests passant à vide ✓ ; 28 cours mixtes ✓. |
| EVAL-004 | effacement des réponses `Question N :` confirmé côté serveur et en mode texte ; en **mode formulaire** le client échappe les en-têtes (`code-lab.js:1345`) : « formulaire » surévalué. |
| EVAL-007 | 203/420 (48,3 %) ✓ ; « 14 exercices à contrainte » **NON VÉRIFIÉ**. |
| EVAL-008 | seule l'hydratation `failuresCount = attempts_count` confirmée (`exercises.js:54`). |
| MON-003 | faits statiques confirmés (`vercel.json:6-9`) ; effet réel sur le bundle Vercel **NON VÉRIFIÉ** (pas de build). |
| SEC-003 | 3/4 éléments confirmés ; bypass via `preparation_token` **non démontré** (`verifyUser` exige session DB). |
| SEC-005 | seul `Host` est lu (`auth.js:412`) ; `X-Forwarded-Host` **non lu**. |
| QA-001 | régression (pas d'appel `exam/review`) ✓ ; « sessions uniquement en RAM » **faux** si PostgreSQL connecté (`db.js:1326`). |
| QA-006 | 36 PowerShell ✓ ; « 7 sous-skips » **NON VÉRIFIÉ**. |
| MON-009 | chemin réel : `assets/js/engines/asm-simulator.js` (742 l.). |
| UX-001 | divergence `DESIGN.md`/`tokens.css` réelle ; `DESIGN.md` n'est **pas** « brutaliste ». |
| UX-003 | faits de code exacts ; mais `server.js:270-277` redirige les non-authentifiés : overlay atteignable seulement hors middleware (`dist` statique). |
| UX-005 | « grille écrasée mobile » **faux** (`style.css:1190-1208` à 1180 px) ; double topbar et toasts sans accents confirmés. |
| UX-015 | 65 cartes ✓ ; « sans indicateur de carte active » **faux** (bordure d'accent, `cours.css:418`). |
| UX-016 | 71 = 69 + `preparation-web` + `epreuves` (incohérence d'affichage) ; **11** cartes « scriptées en Bash » sur fiches `analyse` (non 12). |
| LANG-003 | regex stricte : **24** exercices (32 avec brief) ; seuil « >43 » non reproduit. |
| LANG-008 | 4/6 confirmés par motif ; `pr-c6-e2`, `cs2-c2-e1` sans motif STDIN ; 4 autres positifs (`rb-c1-e1`, `rb-c1-e3`, `rb-c2-e2`, `rb-c2-e3`). |
| EXO-001 | 417/1 268 et 203/420 ✓ ; IDs à 2 tests **faux** : réels = `vm2-c2-e3`, `vm2-c4-e1`, `vm2-c4-e3`, `vo3-c1-e1`, `vo3-c5-e3`. |
| EXO-011 | **14** exercices à balises déséquilibrées (RD-RO 9, cloud-computing 2, pfsense 2, flask 1) + ~8 phrases tronquées ; « 67 » non reproduit. |
| PED-001 | direction ✓ ; `tkinter` **27** et `psycopg2` **56** (non 48/43). |
| PED-002 | absence XML/AJAX de `b1-php` ✓ ; syllabus B1COM0306 **hors dépôt, NON VÉRIFIABLE**. |
| PED-005 | visuels et tableaux ✓ ; « 1 843 car./chapitre » non reproduit (≈ 8 500 hors lab, métrique différente). |
| PED-008 | `arrrete` ✓ (`b1-droit.js:42`, non :39) ; marqueurs Togo dans **3** chapitres (4-6). |
| PED-010 | amputation des cartes PHP ✓ ; **2 610** `.fc` (non 2 597) ; `execute([$val])` absent. |
| PED-013 | mécanisme ✓ ; **33/272** questions corrompues (11 cours B1) quand on ne compte que énoncé/options/bonne réponse ; **48/272** (12 cours) si l'on compte aussi `exp` (cf. DATA-001, V1a). |
| PED-015 | 14 pages ✓ ; éléments 33 (non 31). |
| PED-016 | `&amp;amp;` 58 cours ✓ ; `<ol>` en dur **27** cours (6 B2 + 21 B3, non 30). |
| SRC-005 | hors-sujet B1 ✓ ; « listes » faux (tableaux, fonctions, tableaux 2D) ; « contradiction 1..n/0..n-1 » = note pédagogique explicite (`chapitre6.html:85-88`). |
| SRC-010 | `new` = 11 occurrences (non 3) ; la leçon Ch.7 enseigne `FILE*` ; seuls les exercices l'omettent. |
| SRC-013 | PDF Arduino : 391/472 caractères (non 233), non extractible ✓ ; `print("Autotest termine")` = code légitime de l'énoncé. |
| SRC-016 | « 5/8 exos = couples (X,Y) » **faux** ; « probabilités totales omises » inexact (2 mentions). |
| SRC-017 | `Transport` existe en source ; seuls MODI/Hongrois/Ford-Fulkerson (RO) et `cdecl` (assembleur) sont des ajouts ; `PSR-4` absent. |
| SRC-018 | 17 photos `uiux/*.jpeg` ; présence des 4 outils dans les notes **NON VÉRIFIÉE**. |
| SRC-023 | 7 dossiers B2 concernés ; chemin de `joyeux_noel.py` : `cours B1 IT/Algorithmique/pratique de pascal/noel.py/` ; exposition « en production » non testée. |
| SRC-031 | 1 seul PDF M1 Tiaret (non 2) ; « marqué CCNA1 » faiblement établi. |
| SRC-032 | pas de `TD1..8.pdf` : 8 PDF d'exercices nommés ; Heapsort et arbres **conservés**. |
| SRC-035 | `supervision` = 49 QCM : **pas un déficit** ; 7 cartes mal annoncées (non 8). |
| SRC-034 | **NON VÉRIFIÉ** (scans illisibles, comparaison impossible). |

### 4.3 Corrections de renvoi / de ligne

`SRC-021` renvoie à tort vers `SRC-031` (le bon renvoi est `EXO-010`) ; `SRC-006` : WannaCry à `examens-exercices.js:60` (non :97) ; `EXO-010` : la variable `total20` n'existe pas (formule inline `epreuves/index.html:1799`, effet identique ; CDN CodeMirror bien réfuté) ; `EXO-006` : `runner.js:131` = `freeFormAnalyse` ; `EXO-007` : seul un échantillon de 6 exercices sur ~17 a été reverifié ; `PED-004` : 11/11 confirmées, le point RFC 9846 **NON VÉRIFIÉ** ; `PED-007` : `probabilites`, `RD-RO`, `cy-c3-e1` **NON VÉRIFIÉS** ; `SRC-001` : « 3ᵉ sujet de stages dans `exercices.html` » NON VÉRIFIÉ ; `SRC-007` : le PDF B2 contient « consentement » 3 fois.

## 5. Ce qui reste NON VÉRIFIÉ après cette phase

1. Les 46 MOYENNE et 12 FAIBLE (hors périmètre).
2. Le comportement **dans un navigateur** de tout constat UX/Monaco (analyse statique seulement, sauf mention).
3. L'effet réel de `vercel.json:includeFiles` sur le bundle serverless (MON-003).
4. Les exercices de code non locaux (`python`, `shell`, `c`, `php`, `java`, `csharp`, `powershell`) : **aucune solution exécutée par moi** ici ; seule l'exécution de `tests/exercise-solutions.test.js` rapportée par l'addendum A (9 301/9 301) est une preuve, non rejouée dans cette étape.
5. Le syllabus `B1COM0306` et les scans `old_exam/`.
6. La configuration de production des fournisseurs d'exécution (`PISTON_URL`, `OANOR_API_KEY`).
