# Addendum à l'Audit de la Plateforme (`AUDIT_PLATFORM/addendum/00_ADDENDUM_INDEX.md`)

> [!IMPORTANT]
> **Complément ciblé en lecture seule** : Ce dossier complète `AUDIT_PLATFORM/` sans refaire l'audit initial et **sans aucune modification du produit ni aucun commit Git**. Chaque constat repose sur des preuves directes `fichier:ligne` et des exécutions en lecture seule sur `/home/rd/Desktop/proba`.
>
> **Décisions non négociables du propriétaire (référentiel de cet addendum)** :
> 1. **Décision 1** — *Le cours dicte l'exercice, jamais l'inverse* : un exercice ne peut utiliser qu'un langage, une syntaxe ou une commande déjà enseignés par son cours.
> 2. **Décision 2 (`b1-algo`)** — *Pseudo-code UNIQUEMENT (ni Pascal, ni Python)* : la notation du cours (`←`, tableaux indexés à partir de `1`, `Échanger`) fait foi ; c'est le moteur `assets/js/engines/pseudo-code-engine.js` et la coloration Monaco (`assets/js/code-lab.js`) qui doivent s'adapter au cours, pas l'inverse.

---

## 1. Architecture des livrables de l'Addendum

| Section | Fichier livré | Périmètre & contenu prouvé |
|---|---|---|
| **Index** | [00_ADDENDUM_INDEX.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/00_ADDENDUM_INDEX.md) | Synthèse exécutive, arbitrages finaux post-Section E et carte des livrables |
| **A** | [A_RECONCILIATION_INCOHERENCES.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/A_RECONCILIATION_INCOHERENCES.md) | Réconciliation `lx-c6-e3` / `tests/exercise-solutions.test.js` / `b1-linux/pages.js:714,723,765` ; alignement `QA-001` & `QA-004..011` sur la matrice ; correction des décomptes (`37` agents vs `40`, V1 `99` vs `105`, V2 `89` vs `78`, feuille de route `50/73/42/14` vs `51/82/41/14`, `13` captures fictives absentes) |
| **B** | [B_RECLASSEMENT_GRAVITES.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/B_RECLASSEMENT_GRAVITES.md) | Définition stricte `CRITIQUE`, retrait de 6 plans/catalogues (`EXO-012..017`), réévaluation des 51 `CRITIQUE` initiaux (dont 16 `SRC`), relèvement `MON-010` (Décision 2), JSON machine-lisible |
| **Matrice** | [04_FINDINGS_MATRIX.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/04_FINDINGS_MATRIX.md) | Matrice maîtresse mise à jour : **180 constats actifs** (`28 CRITIQUE / 94 ÉLEVÉE / 46 MOYENNE / 12 FAIBLE`) + `2 CONTESTÉ` + `6 HORS CONSTAT [Retiré]` = `188` IDs historiques |
| **C (Synthèse)** | [C_PROFONDEUR_PEDAGOGIQUE.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C_PROFONDEUR_PEDAGOGIQUE.md) | Synthèse transversale des **6 cours échantillons** (**40 chapitres**, **322 QCM**, **120 exercices**) sur les 8 critères pédagogiques |
| **C1–C6** | [C1_b1-linux.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C1_b1-linux.md), [C2_b1-algo.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C2_b1-algo.md), [C3_b1-python.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C3_b1-python.md), [C4_b1-droit.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C4_b1-droit.md), [C5_docker.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C5_docker.md), [C6_b3-linux.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C6_b3-linux.md) | Audits réels chapitre par chapitre (8 critères + extraits verbatim `fichier:ligne` + verdict motivé + matrice exhaustive `Notion → Introduite / Expliquée / Illustrée / Pratiquée / Évaluée`) |
| **D** | [D_FORMAT_CIBLE_71_COURS.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/D_FORMAT_CIBLE_71_COURS.md) | Format actuel vs format cible adapté pour les **71 cours** (`24 B1 + 24 B2 + 23 B3`, `1 268` exercices actifs + `20` activités spéciales), inventaire prouvé des violations Décision 1 et adaptations techniques Décision 2 (`b1-algo`) |
| **E** | [E_VERIFICATION_INDEPENDANTE.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/E_VERIFICATION_INDEPENDANTE.md) | Contre-vérification indépendante et adversariale de C et D par un agent distinct : **23 désaccords, réfutations, faux positifs et omissions** documentés (`DISC-C01..C10`, `DISC-D01..D13`) |
| **Archive** | [AUDIT_PLATFORM_ADDENDUM.zip](file:///home/rd/Desktop/proba/AUDIT_PLATFORM_ADDENDUM.zip) | Archive ZIP de l'addendum complet (`AUDIT_PLATFORM/addendum/*.md` + `AUDIT_PLATFORM/04_FINDINGS_MATRIX.md` mis à jour) |

---

## 2. Résumé exécutif des résultats prouvés (Sections A à E)

### Section A — Réconciliation des incohérences de l'audit initial
1. **`lx-c6-e3` et `tests/exercise-solutions.test.js`** :
   - L'exécution réelle de `node --test tests/exercise-solutions.test.js` donne **9 301 / 9 301 sous-tests passés, 0 échec (`fail 0`), 0 `skipped` déclaré** (seuls les **36 exercices PowerShell** de `rd_winserver` et `admin-vm` sont ignorés silencieusement par `continue` dans `tests/exercise-solutions.test.js:67-80` ; Java et C# s'exécutent et passent).
   - **Aucun exercice n'est en échec dans `b1-linux`** : les 18 solutions `lx-c1-e1..lx-c6-e3` passent à 100 %. `lx-c6-e3` (`server/exercises/b1-linux.js:1088-1150`) est bien *Rapport de parc* automobile (hors-sujet et `takeaway` faux, mais tests verts) ; `server/exercises/b1-linux.js:702` est `resultat=""` dans `lx-c4-e2`. L'allégation d'échec `lx-c6-e3` de `TEST_EXECUTION_REPORT.md` était fabriquée.
   - Le vrai bug `${droits:8:1}` se trouve dans **`server/content/b1-linux/pages.js:714,723,765`** (*Projet intégrateur*), où la chaîne `droits` fait **9 caractères** (`rwxr-x---`, indices `0..8`, et non 10 caractères `-rwxr-xr-x`). L'indice `8` lit le bit `x` des autres ; le **bon indice Bash 0-based pour le bit `w` des autres est `7` (`${droits:7:1}`)** — et non `9` (hors-borne sur 9 caractères).
2. **Alignement des IDs QA sur `04_FINDINGS_MATRIX.md`** : les trois rapports de `AUDIT_PLATFORM/quality_assurance/` utilisaient une numérotation divergente (et parfois fabriquée) sur `QA-001`, `QA-004..011`, `SEC-001`, `ARCH-002` et `ARCH-003`. Tous les IDs sont réalignés sur la matrice canonique dans `A_RECONCILIATION_INCOHERENCES.md`.
3. **Corrections numériques et captures** :
   - **Agents** : **`37` sous-agents réellement décomptés** (`28` N1 + `7` N2 + `2` N3), et non `40`.
   - **Totaux V1/V2** : **V1 = `99` IDs canoniques uniques** (et non `105`), **V2 = `89` IDs canoniques uniques** (et non `78` ; `SRC` compte `38` IDs et non `27`).
   - **Feuille de route** : l'en-tête `50/73/42/14` (= `179`) provenait de l'addition boguée de V1 Table 5.1 (`17/43/35/4`) et V2 Table 5.1 B (`33/30/7/8` + 2). Avant reclassement, le vrai total de la matrice était `51/82/41/14 = 188` (`50/81/41/12 = 184` confirmés/partiels).
   - **Captures** : **13 fichiers PNG** existent réellement dans `evidence/captures/`, mais **13 noms fictifs (`01_...` à `13_...`, dont 12 `.png` + 1 `.html` cassé)** sont cités 30 fois dans 5 rapports, tandis que **12 des 13 PNG réels** ne sont jamais liés par chemin `evidence/captures/...`.

### Section B — Reclassement des gravités et mise à jour de `04_FINDINGS_MATRIX.md`
- **6 entrées retirées en `HORS CONSTAT [Retiré]`** : `EXO-012` (grille synthétique), `EXO-013`, `EXO-014`, `EXO-015` (catalogues redondants), `EXO-016` et `EXO-017` (plans de remédiation P0/P1).
- **2 faux positifs réfutés isolés hors actifs** : `PED-024`, `PED-025`.
- **Réévaluation stricte des 51 `CRITIQUE` initiaux** : **18 déclassés en `ÉLEVÉE`** (dont `SRC-004`, `SRC-005`, `SRC-023`, `SRC-028`, `SRC-029`, `UX-002/004/005/010`, `QA-001`, `MON-002/003`, `DATA-007`, `PED-001/012/013`, `LANG-002/006`), **4 déclassés en `MOYENNE`** (`SRC-022`, `SRC-024`, `SRC-008` non vérifiable, `LANG-005`), **1 harmonisé `ÉLEVÉE → MOYENNE`** (`SRC-030` non vérifiable), et **1 relevé `ÉLEVÉE → CRITIQUE` au titre de la Décision 2** (`MON-010` : `pseudo-code-engine.js` rejette 9/9 notations du cours `b1-algo`).
- **Nouveau bilan exact de `04_FINDINGS_MATRIX.md`** : **180 constats actifs** (**28 `CRITIQUE`**, **94 `ÉLEVÉE`**, **46 `MOYENNE`** dont 2 `NON VÉRIFIABLE`, **12 `FAIBLE`**) + **2 `CONTESTÉ`** + **6 `HORS CONSTAT`** = **188 IDs historiques tracés**.

### Sections C & D — Profondeur pédagogique (6 cours / 40 chapitres) & Format cible (71 cours) — avec arbitrages post-Section E

Les fichiers `C*.md` et `D_FORMAT_CIBLE_71_COURS.md` sont conservés en l'état pour garantir la traçabilité exacte de chaque citation `fichier:ligne` de la contre-vérification indépendante (`E_VERIFICATION_INDEPENDANTE.md`). Le tableau ci-dessous présente les **chiffres définitifs arbitrés après prise en compte des 23 points de Section E** :

| Indicateur | Valeur annoncée en C / D | Arbitrage vérifié post-Section E | Réf. Section E |
|---|---|---|---|
| **Lignes de matrice Notion dans `C1..C6`** | `321` lignes | **`302` lignes réelles** (`49+67+56+45+46+39`, soit `299` notions + `3` lignes transversales) | `DISC-C01` |
| **Verdicts des 40 chapitres (Section C)** | `10 Acc., 4 hyb., 16 Frag., 10 Ins.` | **`10 Acceptable, 4 hybrides (Acc./Frag.), 17 Fragile purs, 9 Insuffisant`** (`= 40`) | `DISC-C02` |
| **QCM réfutant tous les distracteurs (322 QCM)** | `23 / 322` (`7,1 %`) | **`22 / 322` (`6,8 %`)** (`docker` Ch.4 Q5 ne réfute qu'1/3 distracteurs) | `DISC-C03` |
| **Critère 3 (Exemples pas à pas) sous barème homogène** | `4O / 25P / 11N` | **`4O / 20P / 16N`** (les `examples` d'exercices de `b1-droit` ne remplacent pas des exemples dans le corps de leçon) | `DISC-C08` |
| **QCM Pascal/Python dans `b1-algo` (61 QCM)** | `11 / 61` | **`12` à `15 / 61`** (ajout Ch.3 Q4/Q5, Ch.8 Q6, Ch.10 Q1) | `DISC-C06` |
| **Violations Décision 1 sur les 71 cours (Section D)** | `514 / 1 268` (`54 / 71` cours) — *double standard `[Cas N]` B1/B2 vs B3* | **Règle homogène stricte** *(résidus code/notion non enseignée prouvés)* : **`~434–445 / 1 268` (`34–35 %`)** sur **`56 / 71` cours** *(ajout prouvé de `probabilites` et `b1-ccna1` ; retrait du faux positif `php2-c5-e1`)* ; **Règle homogène large** *(incluant toutes les grilles machine `[Cas N]`)* : **`~640 / 1 268` (`~50,5 %`)** | `DISC-D01..D07` |
| **Ateliers `atelier.html` à `data-stdin` pollué** | `20` en B3 + `b1-algo` + `epreuves` | **+ `10 / 24` ateliers B2** également pollués (`probabilites`, `RD-RO`, `ccna`, `docker`, `droit`, `erp-si`, `ingenierie-besoin`, `masterclass-apprendre`, `assembleur`, `Cyber securite B2`) | `DISC-D08` |
| **Cohérence Table 0.2 de D (formats cibles)** | 3 contradictions d'exemples (`b3-pfsense`, `b3-voip`, `epreuves`) + hétérogénéité B1/B2 vs B3 sur `QCM` et filières système/cloud | Voir arbitrages et harmonisations de filière recommandés dans `E_VERIFICATION_INDEPENDANTE.md` §3 (`DISC-D11..D13`) | `DISC-D11..D13` |

---

## 3. Garanties d'intégrité et de reproductibilité
- **Aucune modification du produit** : vérifié via `git status --short` (zéro fichier suivi modifié ; seuls `AUDIT_PLATFORM/04_FINDINGS_MATRIX.md`, `AUDIT_PLATFORM/addendum/*.md` et `AUDIT_PLATFORM_ADDENDUM.zip` ont été créés/mis à jour).
- **Aucun secret exposé** : aucun mot de passe, clé API, `DATABASE_URL` ni `JWT_SECRET` dans aucun rapport.
- **Vraie sous-agentisation avec relecture indépendante** : 7 sous-agents spécialisés distincts sur les Sections A/B, C1–C6, D (B1/B2 + B3) et E (agent vérificateur adversarial indépendant).
