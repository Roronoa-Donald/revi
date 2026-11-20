# Addendum B — Reclassement Strict des Gravités et Assainissement de la Matrice (`AUDIT_PLATFORM/addendum/B_RECLASSEMENT_GRAVITES.md`)

> [!IMPORTANT]
> **Statut du document** : Addendum normatif et rectificatif officiel à [04_FINDINGS_MATRIX.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/04_FINDINGS_MATRIX.md), établi en **lecture seule stricte** sur le produit et vérifié par inspection directe du code source, des archives et par recomptage programmatique intégral des **188 IDs canoniques**.
>
> **Décisions non négociables du propriétaire appliquées sans exception** :
> 1. **Décision 1** : *Le cours dicte l'exercice, jamais l'inverse* — un exercice ne peut utiliser qu'un langage, une syntaxe ou une commande déjà enseignés par son cours.
> 2. **Décision 2** : *`b1-algo` = pseudo-code UNIQUEMENT (ni Pascal, ni Python).* La notation du cours (`←`, tableaux indexés à partir de `1`, `Échanger`) fait foi : c'est `assets/js/engines/pseudo-code-engine.js` et la coloration Monaco (`assets/js/code-lab.js`) qui doivent s'adapter au cours, pas l'inverse.

---

## 1. Grille Stricte des 4 Niveaux de Gravité et Statut `HORS CONSTAT`

La version initiale de [04_FINDINGS_MATRIX.md:23-36](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/04_FINDINGS_MATRIX.md#L23-L36) classait **51 constats en `CRITIQUE` (27,1 % du total)** en mêlant pannes bloquantes de production, plans de remédiation, catalogues redondants, défauts d'archives hors-production, constats `NON VÉRIFIABLE` et problèmes UX/psychométriques non bloquants. Le présent addendum rétablit la définition stricte de la mission initiale :

| Niveau / Statut | Définition stricte retenue | Exemples types |
|---|---|---|
| **`CRITIQUE`** | Réservé **exclusivement** aux défauts **bloquants en production** qui :<br>**(a)** compromettent la sécurité, le contrôle d'accès, le paiement ou l'intégrité des scores/données ;<br>**(b)** empêchent concrètement l'apprenant de suivre le cours ou de réaliser/valider les exercices ou examens (panne fonctionnelle bloquante, CSS/rendu totalement cassé, exercices insolubles ou faux négatifs/positifs massifs invalidant la notation) ; ou<br>**(c)** enseignent une erreur scientifique/disciplinaire fausse comme règle officielle ou substituent intégralement le programme officiel au point d'invalider la formation. | Bypass `/api/progress*` (`SEC-001`), FedaPay non atomique (`SEC-002`), falsification QCM > 100 % (`EVAL-001`), `48/272` examens B1 tronqués (`DATA-001`), `pseudo-code-engine.js` cassant 9/9 notations du cours `b1-algo` (`MON-010`), CSS cassé `Cyber securite B2` (`PED-019`), 11 erreurs scientifiques (`PED-004`), substitution complète de programme (`SRC-001..003, 006, 007, 025..027`). |
| **`ÉLEVÉE`** | Défaut **sérieux** qui dégrade fortement la qualité pédagogique, l'équité, l'UX/accessibilité ou la fidélité au programme, **sans** bloquer l'accès ni corrompre la sécurité ou l'intégrité centrale. | Contraste mode sombre sur 4 cours (`UX-002`), `.sr-only` manquant (`UX-004`), `preparation-web` mobile (`UX-005`), revue post-examen QCM absente (`QA-001`), biais de longueur QCM (`PED-012`), promesses textuelles erronées (`LANG-002`), contamination partielle 2/6 ch. (`SRC-004`), pollution de fichiers bruts B2 (`SRC-023`). |
| **`MOYENNE`** | Défaut **gênant mais contournable**, incohérence éditoriale/UX imparfaite, dette technique, dépendance opérationnelle documentée, défaut d'archive source hors-production ou risque documentaire **`NON VÉRIFIABLE`**. | HTTP 503 sans `PISTON_URL`/`OANOR_API_KEY` (`LANG-005`), archives sources vides/corrompues hors-prod (`SRC-022`, `SRC-024`), cours sans archive source non vérifiables (`SRC-008`, `SRC-030`). |
| **`FAIBLE`** | Détail cosmétique, coquille mineure, redondance interne du dépôt sans impact utilisateur. | `methodTitle` générique (`PED-018`), doubles `\n\n` (`PED-022`), backticks bruts (`PED-023`), doublons `.zip` archives (`SRC-036`). |
| **`CONTESTÉ` *(Réfuté)*** | Faux positif réfuté par le niveau 3. Conservé dans la matrice pour traçabilité mais **exclu du décompte des constats actifs**. | `PED-024`, `PED-025` (**2 entrées**). |
| **`HORS CONSTAT` *(`RETIRÉ`)*** | Entrée qui **n'est pas un constat factuel unitaire**, mais un **plan de remédiation**, un **catalogue synthétique agrégeant d'autres constats déjà comptés** (double comptage artificiel), ou une **grille descriptive récapitulative**. | `EXO-012`, `EXO-013`, `EXO-014`, `EXO-015`, `EXO-016`, `EXO-017` (**6 entrées**). |

---

## 2. Audit Exhaustif des 188 Lignes : Retraits `HORS CONSTAT` et Arbitrage des Cas Limites

### 2.1 Les 6 entrées retirées du statut « constat » (`HORS CONSTAT [RETIRÉ]`)

Le balayage systématique des **188 lignes** de [04_FINDINGS_MATRIX.md:44-231](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/04_FINDINGS_MATRIX.md#L44-L231) isole exactement **6 entrées** (toutes issues du lot `EXO-E19..E25` dans le domaine `EXO`) qui ne sont pas des constats factuels unitaires et qui gonflaient artificiellement les totaux de `+2 CRITIQUE` et `+4 ÉLEVÉE` :

| ID | Ligne matrice | Gravité initiale | Nature réelle vérifiée | Nouveau statut | Justification exacte |
|---|---:|---|---|---|---|
| **`EXO-012`** | `L178` | `ÉLEVÉE` | **Grille descriptive synthétique** | **`HORS CONSTAT` (`RETIRÉ`)** | Intitulé verbatim : *« Grille d'évaluation agrégée à 12 critères (`C1`–`C12`) par famille d'exercices »*. Synthèse descriptive des 69 catalogues déjà couverts par `EXO-001..011`, `LANG-001..008`, `EVAL-002..008`. |
| **`EXO-013`** | `L180` | `CRITIQUE` | **Catalogue synthétique redondant** | **`HORS CONSTAT` (`RETIRÉ`)** | Intitulé verbatim : *« Catalogue consolidé des exercices infaisables à la main, à starters piégés (`54` `$(cat)`) ou à tests bogués (synthèse de `EXO-004`, `EXO-006`, `EXO-007`) »*. Double-comptage intégral de 3 constats déjà `CRITIQUE`. |
| **`EXO-014`** | `L181` | `ÉLEVÉE` | **Catalogue synthétique redondant** | **`HORS CONSTAT` (`RETIRÉ`)** | Intitulé verbatim : *« Catalogue consolidé des consignes mutilées (`67` sur `18` cours), fuites Python (`> 43`) et contradictions (synthèse de `EXO-011`, `LANG-003`, `PED-006`) »*. Double-comptage intégral. |
| **`EXO-015`** | `L182` | `ÉLEVÉE` | **Catalogue synthétique redondant** | **`HORS CONSTAT` (`RETIRÉ`)** | Intitulé verbatim : *« Catalogue consolidé d'organisation, opacité `[Cas N]` (`307/310` strict / `305/310` total) et désalignement (`28` cours hybrides) (synthèse de `EXO-001..003`, `EXO-005`) »*. Double-comptage intégral. |
| **`EXO-016`** | `L183` | `CRITIQUE` | **Plan de remédiation P0** | **`HORS CONSTAT` (`RETIRÉ`)** | Intitulé verbatim : *« Plan de remédiation P0 du corpus d'exercices (Bloquants & Sécurité pédagogique) »*. Une feuille de route d'actions n'est pas un défaut de la plateforme. |
| **`EXO-017`** | `L184` | `ÉLEVÉE` | **Plan de remédiation P1** | **`HORS CONSTAT` (`RETIRÉ`)** | Intitulé verbatim : *« Plan de remédiation P1 du corpus d'exercices (Homogénéisation & Alignement langage...) »*. Même motif : feuille de route, pas un constat. |

### 2.2 Arbitrage des 5 cas limites examinés (conservés comme constats autonomes)

Cinq autres entrées susceptibles d'être confondues avec des synthèses ou doublons ont été inspectées directement sur les fichiers source ; toutes portent un **fait propre distinct** et sont donc **conservées** comme constats actifs (avec ajustement de gravité pour éviter tout double-comptage en `CRITIQUE`) :

| ID | Ligne matrice | Décision | Fait propre prouvé justifiant le maintien comme constat autonome |
|---|---:|---|---|
| **`DATA-007`** | `L70` | **Conservé — déclassé `CRITIQUE` → `ÉLEVÉE`** | Constat d'architecture de données portant sur la cause racine technique dans [server/exercises/index.js:117-119](file:///home/rd/Desktop/proba/server/exercises/index.js#L117-L119) (`toClient()` supprimant `expected` pour `analyse`), [scripts/generate-code-labs.js:125](file:///home/rd/Desktop/proba/scripts/generate-code-labs.js#L125) et [server/services/execution/local-runner.js:196](file:///home/rd/Desktop/proba/server/services/execution/local-runner.js#L196). Déclassé `ÉLEVÉE` pour éviter le double-comptage `CRITIQUE` avec les symptômes étudiants `EXO-005`/`EXO-006`. |
| **`LANG-005`** | `L176` | **Conservé — déclassé `CRITIQUE` → `MOYENNE`** | Constat autonome de dépendance opérationnelle : `336 / 420` (`80,0 %`) exercices de code exécutables reposent exclusivement sur un fournisseur serveur distant (`PISTON_URL`/`OANOR_API_KEY`) sans exécuteur navigateur. Déclassé `MOYENNE` car le renvoi HTTP 503 sans configuration env est documenté ([AGENTS.md:75,77](file:///home/rd/Desktop/proba/AGENTS.md#L75-L77)) et `PISTON_URL` est configuré en prod ([vercel.json:13](file:///home/rd/Desktop/proba/vercel.json#L13), [render.yaml:23](file:///home/rd/Desktop/proba/render.yaml#L23)). |
| **`LANG-007`** | `L179` | **Conservé — maintenu `ÉLEVÉE`** | Constat macro-curriculaire autonome mesurant l'inversion de pratique en Bachelor 3 (`82,6 %` d'exercices `analyse`, seulement `4 / 23` cours exécutables contre `45,2 %` en B2). |
| **`SRC-028`** | `L213` | **Conservé — déclassé `CRITIQUE` → `ÉLEVÉE`** | Apporte un fait concret distinct de `LANG-007`/`MON-008`, vérifié sur disque : les `atelier.html` B3 pré-remplissent `data-stdin` avec de fausses commandes CLI dans un éditeur `data-language="analyse"` inerte (`b3-cryptographie/atelier.html` : `openssl dgst -sha256...` ; `b3-windows-server/atelier.html` : `CMD New-ADUser...` ; `b3-cloud-azure/atelier.html` : `az group create...` ; `b3-google-cloud/atelier.html` : `gcloud compute instances list`). |
| **`SRC-035`** | `L220` | **Conservé — maintenu `ÉLEVÉE`** | Bien que croisé avec `PED-010`, `PED-014` et `LANG-002`, documente le périmètre éditorial spécifique des sources B3 (`server/content/b3-github.js:42` promettant « 18 ateliers de programmation interactive en Python 3 » pour des exercices Bash, `b3-linux.js:42`, et `9` `lead` B3 corrompus par `de manière méthodique`). |

### 2.3 Isolement des 2 faux positifs réfutés (`CONTESTÉ`)

Les entrées **`PED-024`** (`L227`, faux QCM `"lectures input"` inexistant) et **`PED-025`** (`L230`, fausse suppression de `<PID>` déjà échappé par `escapeUnknownTags`) étaient comptées dans la colonne `FAIBLE` (`14`) de [04_FINDINGS_MATRIX.md:32,36](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/04_FINDINGS_MATRIX.md#L32-L36). Elles restent tracées dans la matrice mais sont désormais **isolées hors des constats actifs** dans la catégorie dédiée **`CONTESTÉ [Réfuté]` (`2`)**, ramenant les constats actifs `FAIBLE` de `14` à **`12`**.

---

## 3. Revue Systématique des 51 `CRITIQUE` Initiaux et Impact des Décisions 1 & 2

### 3.1 Tableau exhaustif de revue des 51 constats initialement classés `CRITIQUE`

| # | ID | Domaine | Ligne | Statut conf. | Gravité initiale | Nouvelle gravité / Statut | Critère / Justification synthétique |
|---:|---|---|---:|---|---|---|---|
| 1 | **`ARCH-003`** | `ARCH` | `L46` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (a)** : rupture complète de la persistance et de l'affichage de progression (`rd-progress` vs `rd:progress:v1`, `code-lab.js` muet). |
| 2 | **`SEC-001`** | `SEC` | `L52` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (a)** : bypass de révocation/niveau/abonnement sur `/api/progress*` + falsification `box`/`score`/`passed`. |
| 3 | **`SEC-002`** | `SEC` | `L53` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (a)** : validation non atomique et incomplète des paiements FedaPay (montant/devise/réf). |
| 4 | **`SEC-010`** | `SEC` | `L61` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (a)** : bypass total des quotas IP et accès gratuit illimité à `/api/execute` et `/api/code-help`. |
| 5 | **`DATA-001`** | `DATA` | `L64` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b)** : `48 / 272` (`17,6 %`) questions d'examen serveur tronquées/illisibles sur 12 cours B1 (`qcm.js:120-136`). |
| 6 | **`DATA-007`** | `DATA` | `L70` | `PARTIELLEMENT CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Cause racine dans `toClient()`/`renderLab()` dont les effets bloquants sont déjà comptés en `CRITIQUE` sous `EXO-005` et `EXO-006` (évite double-comptage `CRITIQUE`). |
| 7 | **`MON-001`** | `MON` | `L76` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b)** : `31 / 54` (`57,4 %`) exercices Python échouent dans Skulpt sans bouton ni repli serveur fonctionnel (`MON-016`). |
| 8 | **`MON-002`** | `MON` | `L77` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Panne de `setEditorLanguage()` limitée aux `20` pages `atelier.html` bac-à-sable lors d'une bascule du sélecteur résiduel ; exercices notés des chapitres intacts. |
| 9 | **`MON-003`** | `MON` | `L78` | `PARTIELLEMENT CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Risque réel sur bundle serverless Vercel (`includeFiles: "server/**"`, `path.resolve` + `.wasm`), mais **non reproduit en live** (`PARTIELLEMENT CONFIRMÉ`), fonctionnel en local/Render. |
| 10 | **`EVAL-001`** | `EVAL` | `L94` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (a)** : falsification triviale du score QCM (`percentage > 100 %`, `passed: true`) par duplication `questionIndex`. |
| 11 | **`EVAL-002`** | `EVAL` | `L95` | `PARTIELLEMENT CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b)** : faux négatifs massifs du comparateur `analyse` (point final `4 065/4 074`, `’`, `−`, espaces milliers, `arrrete`). |
| 12 | **`EVAL-003`** | `EVAL` | `L96` | `PARTIELLEMENT CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b)** : faux positifs critiques du comparateur `analyse` (`"1"` = `"03/03"`, IPv4 `.0` tronqué, `94` unités interchangeables, `"25"` = `"25%"`). |
| 13 | **`UX-002`** | `UX` | `L113` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Contrastes WCAG AA cassés en **mode sombre secondaire** sur 4 cours B1 manuels (+ 2 boutons/badges) ; mode clair par défaut parfaitement lisible. |
| 14 | **`UX-004`** | `UX` | `L115` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | `.sr-only` manquant dans le CSS : affiche des labels lecteurs d'écran en clair à côté des champs `analyse`, gênant mais n'empêche ni saisie ni validation. |
| 15 | **`UX-005`** | `UX` | `L116` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Défauts sérieux responsive/header sur le module annexe `preparation-web/index.html` (`> 1236 px`, double `<header>`, double FAB) ; utilisable sur desktop. |
| 16 | **`UX-010`** | `UX` | `L121` | `PARTIELLEMENT CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Collisions KaTeX `$...$` sur `14` pages non-math (`31` éléments DOM) : corruption visuelle ponctuelle non bloquante, alignée sur `PED-015` déjà `ÉLEVÉE`. |
| 17 | **`QA-001`** | `QA` | `L134` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Régression QCM examen `data-secure="1"` (`32` cours / `33` pages) : le passage et la notation fonctionnent, mais les explications post-soumission ne s'affichent jamais (`/exam/review` non appelé). |
| 18 | **`PED-001`** | `PED` | `L143` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Ruptures de progression B1→B2→B3 : les deux causes bloquantes (`b1-projet` substitué, moteur `b1-algo` `1..n`) sont déjà en `CRITIQUE` sous `SRC-001` et `MON-010` ; les sauts `csharp`/`b1-c-cpp` relèvent de `ÉLEVÉE`. |
| 19 | **`PED-004`** | `PED` | `L146` | `PARTIELLEMENT CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (c)** : `11` erreurs factuelles/scientifiques graves enseignées comme règles ou corrigés officiels *(rectifié Addendum A : `b1-linux/pages.js:765` `${droits:8:1}` → `${droits:7:1}`)*. |
| 20 | **`PED-006`** | `PED` | `L148` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b)+(c)** : remplacements automatiques destructeurs corrompant directement la syntaxe du code enseigné (`for x in l’extraction des champs`). |
| 21 | **`PED-007`** | `PED` | `L149` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b) + Décision 1** : notions évaluées avant enseignement dans le cours (`b1-linux`, `b1-algo` `TantQue` au Ch.2, `b1-algebre`, `b3-cryptographie`, `b3-supervision`, etc.). |
| 22 | **`LANG-001`** | `LANG` | `L150` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b)+(c) + Décision 1** : simulacres STDIN dénaturant la compétence (`react` `class=` au lieu de `className=`, `api-rest-flask` sans Flask, `csharp` sans POO, `admin-vm` PowerShell sur Proxmox). |
| 23 | **`PED-012`** | `PED` | `L155` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Biais psychométrique de longueur massif (`57,0 %` strict / `68,7 %` ex-aequo) : dégrade fortement la validité de l'évaluation sans blocage technique ni erreur scientifique fausse. |
| 24 | **`PED-013`** | `PED` | `L156` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Le seul volet bloquant (`48/272` examens B1) est déjà `CRITIQUE` sous `DATA-001` ; les volets propres restants (`qcm-100.html` legacy `99/100 A` + Q7 `erp-si`) relèvent de `ÉLEVÉE`. |
| 25 | **`LANG-002`** | `LANG` | `L158` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Promesses éditoriales erronées de code exécutable/Python sur `24` `index.html` et `18` `atelier.html` : trompeur mais non bloquant. |
| 26 | **`EXO-010`** | `EXO` | `L163` | `PARTIELLEMENT CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (a)+(b)** : `epreuves/index.html:1799,1805` attribue `10/20` « Admis » à 0 bonne réponse + `8/8` corrigés dans le starter ; `preparation-web` validation contournable. |
| 27 | **`EXO-004`** | `EXO` | `L167` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b)** : calculs SHA-256, RSA $2745^{17}\bmod 3233$, $\log_2$, gamma $2{,}4$ humainement insolubles en mode `analyse`. |
| 28 | **`EXO-005`** | `EXO` | `L168` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b)** : opacité systémique de `307 / 310` (`99,0 %`) exercices `[Cas N]` masquant l'attendu complet de l'exemple visible face à un comparateur strict. |
| 29 | **`EXO-006`** | `EXO` | `L169` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b)** : `15` starters validant à vide + `54 / 108` starters `shell` piégés par `input_data="$(cat)"` vidant `stdin`. |
| 30 | **`EXO-007`** | `EXO` | `L170` | `PARTIELLEMENT CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b)** : tests cachés bogués et contradictions énoncé ↔ tests rendant `14+` exercices insolubles *(avec retrait de `lx-c6-e3` per Addendum A)*. |
| 31 | **`LANG-005`** | `LANG` | `L176` | `CONFIRMÉ` | `CRITIQUE` | **`MOYENNE`** *(Déclassé)* | HTTP 503 sans `PISTON_URL`/`OANOR_API_KEY` est le comportement documenté (`AGENTS.md:77`), `PISTON_URL` est défini en prod (`vercel.json:13`, `render.yaml:23`) ; dette de résilience externe. |
| 32 | **`LANG-006`** | `LANG` | `L177` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Double rupture `admin-vm` (déjà `CRITIQUE` sous `SRC-003` et `LANG-001`) et `b3-linux` (recoupant `LANG-002`/`LANG-003`) : évite un triple-comptage `CRITIQUE`. |
| 33 | **`EXO-013`** | `EXO` | `L180` | `CONFIRMÉ` | `CRITIQUE` | **`HORS CONSTAT` (`RETIRÉ`)** | Catalogue consolidé redondant (`EXO-004`, `EXO-006`, `EXO-007`). |
| 34 | **`EXO-016`** | `EXO` | `L183` | `CONFIRMÉ` | `CRITIQUE` | **`HORS CONSTAT` (`RETIRÉ`)** | Plan de remédiation P0 (feuille de route, pas un constat). |
| 35 | **`SRC-001`** | `SRC` | `L185` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (c)** : substitution intégrale du programme officiel `b1-projet` (Monitoring Réseaux → Gestion de Stock Python/Tkinter/PostgreSQL). |
| 36 | **`SRC-002`** | `SRC` | `L186` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (c)** : amputation de 2/3 du syllabus officiel `b1-php` `B1COM0306` (`0` XML, `0` AJAX, `0` MySQLi). |
| 37 | **`SRC-003`** | `SRC` | `L187` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (c) + Décision 1** : trahison des 16 PDFs officiels `admin-vm` Proxmox VE/KVM/PBS remplacés par 18 exercices PowerShell et un cours hybride VMware. |
| 38 | **`SRC-004`** | `SRC` | `L188` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Contamination partielle de `2 / 6` chapitres (`chapitre5.js` et `chapitre6.js`) de `rd_winserver` par 4 photos WhatsApp Admin VM ; Ch.1–4 et cœur Windows Server présents. |
| 39 | **`SRC-005`** | `SRC` | `L189` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | **Sous Décision 2** : abandon du Pascal acté ; l'incompatibilité bloquante moteur `1..n`/`←`/`Échanger` est portée en `CRITIQUE` par `MON-010` ; `SRC-005` ne conserve que la greffe Ch.6–10 B3. |
| 40 | **`SRC-006`** | `SRC` | `L190` | `PARTIELLEMENT CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (c)** : abandon quasi intégral des supports locaux officiels de `Cyber securite B2` (Loi `2018-026`, ANCy, CRC, AmaZEN, Port-Security = `0`). |
| 41 | **`SRC-007`** | `SRC` | `L191` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (c) + Décision 1** : `droit` B2 évalue le droit français en euros (`85` occ. Ch.1, `77` occ. Ch.5) contre un cours et un PDF officiels en droit togolais (`Loi 2019-014`). |
| 42 | **`SRC-008`** | `SRC` | `L192` | `NON VÉRIFIABLE...` | `CRITIQUE` | **`MOYENNE`** *(Déclassé — Non vérifiable)* | Un constat **`NON VÉRIFIABLE`** (13 cours B2 + `preparation-web` sans archive source) ne peut être `CRITIQUE` faute de preuve d'erreur en prod ; risque documentaire. |
| 43 | **`SRC-022`** | `SRC` | `L207` | `CONFIRMÉ` | `CRITIQUE` | **`MOYENNE`** *(Déclassé)* | Défaut d'archives sources hors-production (fichiers `0` octet, XRef cassée, scan non OCRisé) : empêche la vérification, zéro panne étudiant (`uiux/` déjà en `SRC-018` `ÉLEVÉE`). |
| 44 | **`SRC-023`** | `SRC` | `L208` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | `joyeux_noel.py` est hors dépôt (`proba_archives_raw/`), jamais en prod ; la pollution des dossiers B2 en prod relève de `ÉLEVÉE` (aligné sur `SEC-004`). |
| 45 | **`SRC-024`** | `SRC` | `L209` | `CONFIRMÉ` | `CRITIQUE` | **`MOYENNE`** *(Déclassé)* | Défaut d'archive source hors-production (`Support de cours Module 2 .pdf` = `4 065 380` octets à `0x00` dans `COURS_B3/`) : empêche la vérification, zéro panne étudiant. |
| 46 | **`SRC-025`** | `SRC` | `L210` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (c)** : copies individuelles d'étudiants (`CC_Devops.docx`, `document_technique.docx`) érigées en supports académiques officiels de 2 cours B3 complets. |
| 47 | **`SRC-026`** | `SRC` | `L211` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (c) + Décision 1** : support `b3-sql` tronqué `65/102` (Ch.5 SDD en C et Ch.6 JPA/PDO/MVC absents) + substitution par cours PostgreSQL 16 testé sous SQLite. |
| 48 | **`SRC-027`** | `SRC` | `L212` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (c)** : omission intégrale des deux seuls outils pratiques du programme officiel `b3-etude-quantitative` (`SPSS 29` = `0`, `Excel` = `0`). |
| 49 | **`SRC-028`** | `SRC` | `L213` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Volet `82,6 % analyse` B3 déjà en `LANG-007` (`ÉLEVÉE`) ; volet propre (fausses commandes CLI dans `data-stdin` de `atelier.html` B3) trompeur mais non bloquant. |
| 50 | **`SRC-029`** | `SRC` | `L214` | `CONFIRMÉ` | `CRITIQUE` | **`ÉLEVÉE`** *(Déclassé)* | Zéro sujet B3/B1 dans `epreuves/index.html` (recueil titré `Bachelor 2`, L6) : omission éditoriale sérieuse mais aucun blocage des cours, QCM ou exercices. |
| 51 | **`PED-019`** | `PED` | `L222` | `CONFIRMÉ` | `CRITIQUE` | **`CRITIQUE`** *(Maintenu)* | **Critère (b)** : rupture totale du CSS et de la mise en page de `Cyber securite B2` (`--Cyber securite B2`, `Cyber securite B2/assets/css/cours.css:15-18`). |

> **Bilan sur les 51 `CRITIQUE` initiaux** : **27 maintenus `CRITIQUE`** + **18 déclassés `ÉLEVÉE`** + **4 déclassés `MOYENNE`** + **2 retirés `HORS CONSTAT`** (`EXO-013`, `EXO-016`) = **51**. Avec le relèvement de **`MON-010`** (`ÉLEVÉE` → `CRITIQUE` en application de la Décision 2), le total définitif est exactement de **`28 CRITIQUE`**.

---

### 3.2 Justifications détaillées et preuves vérifiées sur disque

#### A. Examen approfondi des 16 `SRC` initialement `CRITIQUE` (+ `SRC-030`)

1. **Défauts d'archives sources hors-production (`SRC-022`, `SRC-024`) → `MOYENNE`** :
   - **`SRC-024`** : vérifié directement sur `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/firwall/Support de cours Module 2 .pdf` — exactement **`4 065 380` octets tous égaux à `0x00`**. Ce fichier réside dans l'archive hors-dépôt et n'est ni compilé ni servi aux étudiants. Il empêche l'auditeur de vérifier la conformité du Module 2 original mais ne cause aucune panne en production → **`MOYENNE`**.
   - **`SRC-022`** : même constat pour les fichiers à `0` octet (`sujet cybersecurite principale (2).pdf`, `nombre_premier.pas`, `EXO.py`), la XRef cassée (`TP_Module6.pdf`) et le scan non OCRisé (`ARDUINO`). L'impact éditorial des 7 photos manquantes de `uiux/` (`1 (2).jpeg` à `1 (8).jpeg`) est déjà compté en `ÉLEVÉE` sous `SRC-018` (`04_FINDINGS_MATRIX.md:202`) → **`MOYENNE`**.
2. **Constats `NON VÉRIFIABLE AVEC LES MOYENS DISPONIBLES` (`SRC-008`, `SRC-030`) → `MOYENNE`** :
   - **`SRC-008`** (`13` cours B2 + `preparation-web` sans archive source) portait `CRITIQUE` avec le statut `NON VÉRIFIABLE AVEC LES MOYENS DISPONIBLES` (`04_FINDINGS_MATRIX.md:192`). Par définition méthodologique, un élément non vérifiable ne peut prouver un blocage de production ni une falsification de programme ; il matérialise un **risque documentaire / d'auditabilité** → **`MOYENNE` *(Non vérifiable)***.
   - **`SRC-030`** (`2` cours B3 sans archive dédiée : `b3-github`, `b3-pfsense`, `04_FINDINGS_MATRIX.md:215`), unique autre constat `NON VÉRIFIABLE` de la matrice, est harmonisé de **`ÉLEVÉE` → `MOYENNE` *(Non vérifiable)*** pour garantir la stricte cohérence de la grille.
3. **Pollution des dossiers B2 et `joyeux_noel.py` (`SRC-023`) → `ÉLEVÉE`** :
   - Vérification disque directe : `find . -maxdepth 4 -name "*joyeux*"` dans `/home/rd/Desktop/proba` renvoie **aucun fichier** (`NONE`). Le fichier `joyeux_noel.py` réside exclusivement dans l'archive externe hors-dépôt à `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Algorithmique/pratique de pascal/noel.py/joyeux_noel.py` *(nb : même le sous-chemin `EXO ALGORITHMIQUE/` cité dans `04_FINDINGS_MATRIX.md:208` était inexact)*. Il n'est **jamais** déployé ni accessible aux étudiants.
   - En production (`dist/`), la pollution constatée porte sur `9` `.pptx` (`8` dans `dist/rd_winserver/`, `1` dans `dist/Cyber securite B2/`), `23` `.jpeg` (`4` WhatsApp `rd_winserver/`, `1` `assembleur/`, `1` `Cyber securite B2/`, `17` `uiux/`) et `16` fichiers `dist/sql/modules/`. L'exposition HTTP publique de ces fichiers est déjà qualifiée **`ÉLEVÉE`** par `SEC-004` (`04_FINDINGS_MATRIX.md:54`) et **`MOYENNE`** par `DATA-009` (`L72`). `SRC-023` est donc aligné sur **`ÉLEVÉE`**.
4. **Contamination partielle `rd_winserver` (`SRC-004`) → `ÉLEVÉE`** :
   - Inspection directe des 6 chapitres dans `server/content/rd_winserver/chapitre1..6.js` :
     - Ch. 1 (`Sauvegarde des données`), Ch. 2 (`Haute disponibilité`), Ch. 3 (`Clustering`), Ch. 4 (`Maintenance de Windows Server`) : **`0` occurrence** de `esxi`/`vmotion`/`veeam`/`cpu ready`.
     - Ch. 5 (`GPO avancées, Réplication AD, Rôles FSMO & Virtualisation Hyper-V / VMware`) : `24` mentions VMware/Veeam contre `54` mentions Windows Server.
     - Ch. 6 (`Windows Server Backup (wbadmin, VSS), FSRM, WSUS, Surveillance & Snapshots VM`) : `22` mentions VMware/Veeam contre `50` mentions Windows Server.
   - Il ne s'agit pas d'une substitution intégrale du cours (contrairement à `SRC-001` ou `SRC-003`), mais d'une **contamination partielle de 2 chapitres sur 6** par 4 photos WhatsApp d'examen Admin VM déposées par erreur → **`ÉLEVÉE`**.
5. **Différence prouvée avec `SRC-007` (`droit` B2), maintenu `CRITIQUE`** :
   - Inspection directe de `server/exercises/droit/chapitre1..6.js` : `chapitre1.js` contient **85 mentions** de droit français (`SARL`/`SAS`/`dol`/`clause pénale`/`€`) contre **`0` Togo**, `chapitre3.js` (`9` vs `0`), `chapitre4.js` (`25` vs `12`), `chapitre5.js` (**77 mentions** droit français vs **`0` Togo**). Évaluer des étudiants sur une juridiction étrangère absente du cours et du PDF officiel togolais (`Loi 2019-014`) viole à la fois le **critère (c)** et la **Décision 1** → **maintenu `CRITIQUE`**.
6. **Substitution `analyse` / fausses commandes CLI B3 (`SRC-028`) et absence d'annales B3 (`SRC-029`) → `ÉLEVÉE`** :
   - **`SRC-028`** : vérifié sur disque, `b3-cryptographie/atelier.html`, `b3-windows-server/atelier.html`, `b3-cloud-azure/atelier.html` et `b3-google-cloud/atelier.html` ont `data-language="analyse"` avec `data-stdin` contenant `openssl dgst...`, `CMD New-ADUser...`, `az group create...`, `gcloud compute instances list`. C'est un défaut trompeur sur les pages bac-à-sable (le volet `82,6 % analyse` étant déjà couvert par `LANG-007` `ÉLEVÉE`), non bloquant pour le suivi des cours et chapitres → **`ÉLEVÉE`**.
   - **`SRC-029`** : [epreuves/index.html:6](file:///home/rd/Desktop/proba/epreuves/index.html#L6) porte le titre explicite `<title>Examens &amp; Épreuves — Session 2024/2025 (Bachelor 2)</title>`, mais est lié depuis les pieds de page B3 (ex. `b3-algo/index.html:202`). C'est un manque éditorial/fonctionnel réel (0 sujet B1/B3), mais aucun apprenant n'est bloqué dans ses cours, QCM ou exercices → **`ÉLEVÉE`**.
7. **Les 8 `SRC` maintenus `CRITIQUE` au titre du critère (c)** : `SRC-001` (substitution totale `b1-projet`), `SRC-002` (amputation 2/3 syllabus `b1-php` sans XML/AJAX/MySQLi), `SRC-003` (trahison 16 PDFs Proxmox → PowerShell/VMware), `SRC-006` (abandon quasi total des supports locaux `Cyber securite B2`), `SRC-007` (droit français évalué contre cours togolais), `SRC-025` (copies d'étudiants érigées en cours officiels B3), `SRC-026` (support `b3-sql` tronqué 65/102 + PostgreSQL 16 testé sous SQLite), `SRC-027` (omission intégrale de SPSS 29 et Excel dans `b3-etude-quantitative`).

---

#### B. Examen approfondi des constats techniques, UX et QA initialement `CRITIQUE`

- **`MON-002` (`CRITIQUE` → `ÉLEVÉE`)** : dans [assets/js/code-lab.js:685-690,1491-1500,1552-1578](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L1552-L1578), `initEditor()` retourne tôt quand `this.isAnalyse === true` (`this.editor = null`, `this.controls.run = null`), si bien que basculer le sélecteur `<select data-lab-picker>` sur les `20` pages `atelier.html` ayant à la fois `data-language="analyse"` et `data-languages="1"` laisse l'éditeur sans Monaco ni bouton Exécuter. Toutefois, ce bug est **strictement cantonné à l'interaction avec un sélecteur résiduel sur des pages bac-à-sable** (`atelier.html`), et n'affecte aucun des 848 exercices notés des chapitres → **`ÉLEVÉE`**.
- **`MON-003` (`CRITIQUE` → `ÉLEVÉE`)** : [vercel.json:6-9](file:///home/rd/Desktop/proba/vercel.json#L6-L9) ne spécifie que `"includeFiles": "server/**"`, alors que [server/services/execution/local-worker.js:9-10](file:///home/rd/Desktop/proba/server/services/execution/local-worker.js#L9-L10) requiert `../../../assets/js/engines/{sql-wasm,pseudo-code}-engine` et [assets/js/engines/sql-wasm-engine.js:29](file:///home/rd/Desktop/proba/assets/js/engines/sql-wasm-engine.js#L29) résout dynamiquement `pathMod.resolve(__dirname, '../../../b1-sql/assets/vendor/sqljs/sql-wasm.js')`. Le risque d'absence du `.wasm` sur Vercel Serverless est sérieux et prioritaire en P1, mais il reste **`PARTIELLEMENT CONFIRMÉ`** car non testé sur déploiement Vercel live (et tout fonctionne en mode local/Render) → **`ÉLEVÉE`**.
- **`UX-002` (`CRITIQUE` → `ÉLEVÉE`)** : dans [b1-python/assets/css/cours.css:203-217,572-650](file:///home/rd/Desktop/proba/b1-python/assets/css/cours.css#L203-L217), les variables `--accent` sombres de `.box__title` ne sont pas redéfinies sous `[data-theme="dark"]` (`public/css/auth-global.css:210-213` et `assets/css/components.css:373-376` échouent aussi WCAG AA). Le mode clair par défaut demeurant parfaitement lisible, l'impact ne bloque pas le suivi du cours → **`ÉLEVÉE`**.
- **`UX-004` (`CRITIQUE` → `ÉLEVÉE`)** : vérifié par `grep -rn "sr-only" assets/css/ public/css/ scripts/templates/` → **`NONE`**. Les `<label class="sr-only">` générés par [assets/js/code-lab.js:1242,1300](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L1242) s'affichent donc en clair à côté des champs `analyse`. C'est un défaut visuel/accessibilité manifeste mais non bloquant → **`ÉLEVÉE`**.
- **`UX-005` (`CRITIQUE` → `ÉLEVÉE`)** : vérifié sur [preparation-web/index.html:18-19,24](file:///home/rd/Desktop/proba/preparation-web/index.html#L18-L24) (double `<header class="topbar">`) et [preparation-web/assets/css/style.css:369-374](file:///home/rd/Desktop/proba/preparation-web/assets/css/style.css#L369-L374) (grille `.workbench` à `minmax(320px,...) + minmax(600px,...) + minmax(300px,...) > 1236 px`). Dégrade sévèrement l'usage mobile d'un module annexe, mais le module demeure utilisable sur écran desktop → **`ÉLEVÉE`**.
- **`UX-010` (`CRITIQUE` → `ÉLEVÉE`)** : collisions KaTeX `$...$` sur `14` pages non-math (`31` éléments DOM), déjà classées **`ÉLEVÉE`** dans le domaine `PED` sous `PED-015` (`04_FINDINGS_MATRIX.md:159`). Reclassement cohérent en **`ÉLEVÉE`**.
- **`QA-001` (`CRITIQUE` → `ÉLEVÉE`)** : vérifié dans [server/routes/qcm.js:368,458](file:///home/rd/Desktop/proba/server/routes/qcm.js#L368) (`explanation: null` sur erreur en mode examen) et [scripts/templates/cours.js:249,486](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L249) (zéro appel à `/exam/review/:sessionId` ou `/session/:sessionId`). L'apprenant peut néanmoins lancer l'examen, répondre et obtenir sa note ; seule la revue formative des erreurs et la résilience au rechargement sont cassées → **`ÉLEVÉE`**.

---

#### C. Examen approfondi des constats pédagogiques et langage déclassés

- **`PED-012` (`CRITIQUE` → `ÉLEVÉE`)** : le biais psychométrique de longueur (`1 823 / 3 199 = 57,0 %` strict, `68,7 %` ex-aequo) est un défaut d'ingénierie d'évaluation majeur qu'il faudra corriger par rééquilibrage des distracteurs, mais il ne bloque aucun parcours, n'enseigne pas de règle scientifiquement fausse et ne constitue pas une faille de sécurité serveur → **`ÉLEVÉE`**.
- **`PED-013` (`CRITIQUE` → `ÉLEVÉE`)** : la corruption de `48 / 272` examens B1 par la regex de `server/routes/qcm.js:122-136` est **déjà classée `CRITIQUE` sous `DATA-001`** (`04_FINDINGS_MATRIX.md:64`). Les faits propres restants de `PED-013` (`admin-vm/qcm-100.html` legacy `99/100 A`, `rd_winserver/chapitres/qcm-100.html` `72/100 B` et `erp-si/chapitre4.js:110` Q7) relèvent de **`ÉLEVÉE`**.
- **`LANG-002` (`CRITIQUE` → `ÉLEVÉE`)** : promesses textuelles inexactes de code exécutable/Python sur `24` `index.html` et `18` `atelier.html` — trompeur pour l'utilisateur, mais sans panne fonctionnelle ni erreur scientifique → **`ÉLEVÉE`**.
- **`LANG-005` (`CRITIQUE` → `MOYENNE`)** : [AGENTS.md:77](file:///home/rd/Desktop/proba/AGENTS.md#L77) précise explicitement : *« Without either PISTON_URL or OANOR_API_KEY, server execution returns 503. »* En production, [vercel.json:13](file:///home/rd/Desktop/proba/vercel.json#L13) définit `"PISTON_URL": "https://code-executor.rdcorp.app"` et [render.yaml:23](file:///home/rd/Desktop/proba/render.yaml#L23) déclare `PISTON_URL`. Le HTTP 503 observé sans `.env` local n'est donc pas une panne logicielle mais le comportement nominal documenté ; le constat reste pertinent comme dette de résilience/dépendance externe (`80 %` des labs de code sans moteur navigateur) → **`MOYENNE`**.
- **`LANG-006` (`CRITIQUE` → `ÉLEVÉE`)** : la rupture `admin-vm` (Proxmox → PowerShell) est déjà comptée en **`CRITIQUE` dans `SRC-003` et `LANG-001`**, et `b3-linux` (promesse Python / hints Python `//`, `int(val, 16)`) recoupe `LANG-002` et `LANG-003`. Reclasser `LANG-006` à **`ÉLEVÉE`** supprime le triple-comptage `CRITIQUE` sur `admin-vm` tout en conservant la traçabilité de cette double rupture.

---

#### D. Impact explicite de la Décision 2 (`b1-algo` = pseudo-code uniquement, notation du cours souveraine)

La **Décision 2** inverse l'angle d'analyse initial sur `b1-algo` et impose **quatre ajustements précis** (preuves vérifiées sur disque et dans [addendum/C2_b1-algo.md:19-56](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C2_b1-algo.md#L19-L56)) :

1. **`MON-010` — RELEVÉ `ÉLEVÉE` → `CRITIQUE`** *(seul relèvement de l'addendum)* :
   - **Preuves vérifiées sur disque** : dans [assets/js/engines/pseudo-code-engine.js:75-98](file:///home/rd/Desktop/proba/assets/js/engines/pseudo-code-engine.js#L75-L98), `isLetterChar` (`L97`) classe tout caractère `ch >= '\u00C0'` comme `IDENTIFIER`, ce qui fait planter le lexer/interpréteur sur **`←`** ([b1-algo/chapitres/chapitre1.html:119](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre1.html#L119) → `runtime_error | Variable non initialisée : "←"`), sur **`×`, `≤`, `≥`, `≠`, `−`**, sur **`Échanger`** ([b1-algo/chapitres/chapitre6.html:124](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre6.html#L124) — absent de `KEYWORDS`), sur les tableaux **`1..n` / `T[1..L, 1..C]` / `T[i, j]`** ([b1-algo/chapitres/chapitre8.html:70,90](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre8.html#L70) — moteur strictement 0-based `L31`), ainsi que sur `Sinon Si`, `Selon` et `Procédure`. En outre, [b1-algo/atelier.html:58](file:///home/rd/Desktop/proba/b1-algo/atelier.html#L58) reste configuré en `data-language="python"` et [b1-algo/chapitres/chapitre1.html:124](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre1.html#L124) enseigne encore Pascal/Python.
   - **Conséquence sous Décision 2** : puisque la notation du cours (`←`, `1..n`, `Échanger`) fait foi, **9 constructions sur 9 du cours font planter l'exécuteur**. Un étudiant appliquant strictement le cours ne peut pas valider ses exercices → **critère (b) bloquant en production** ⇒ **`MON-010` passe à `CRITIQUE`**.
2. **`MON-011` — MAINTENU `ÉLEVÉE` (périmètre étendu à la Décision 2)** :
   - Dans [assets/js/code-lab.js:315-316](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L315-L316), la grammaire Monarch `pseudocode` omet `début`, `échanger`, `selon`, `finselon`, `procédure`, `finprocédure`, `←`, `×`, `≤`, `≥`, `≠`, `−`, et utilise `\b` (ASCII-only en JS), ce qui empêche la coloration de `Écrire` et `à` pourtant listés. Défaut ergonomique sérieux non bloquant → **`ÉLEVÉE`**.
3. **`SRC-005` — DÉCLASSÉ `CRITIQUE` → `ÉLEVÉE`** :
   - Sous Décision 2, le non-recours au Pascal des 11 PDFs B1 est **voulu**, et le blocage d'exécution `1..n` vs `0..n-1` est désormais porté en **`CRITIQUE` par `MON-010`**. `SRC-005` ne couvre plus que le périmètre thématique des Ch. 6–10 greffés depuis `ALGO_B3.pdf` → **`ÉLEVÉE`**.
4. **`PED-001` — DÉCLASSÉ `CRITIQUE` → `ÉLEVÉE`** :
   - Les deux volets véritablement bloquants de `PED-001` sont déjà portés en **`CRITIQUE`** par `SRC-001` (substitution de `b1-projet` vers Tkinter/psycopg2) et `MON-010` (moteur `b1-algo` `1..n`). Les autres ruptures de progression (`b1-c-cpp` Ch.6 sans `malloc`/`free`, `csharp` Ch.1 CLR/JIT) dégradent la progressivité sans bloquer l'accès ni corrompre la véracité scientifique → **`ÉLEVÉE`**.

---

## 4. Table Récapitulative Exhaustive des Changements et Nouveaux Totaux Exacts

### 4.1 Table exhaustive des 30 changements de gravité/statut (+ 2 `CONTESTÉ` isolés)

| # | ID | Domaine | Ligne | Avant (`04_FINDINGS_MATRIX.md`) | Après (Addendum B) | Type de transition |
|---:|---|---|---:|---|---|---|
| 1 | **`EXO-012`** | `EXO` | `L178` | `ÉLEVÉE` (`CONFIRMÉ`) | **`RETIRÉ`** (`HORS CONSTAT`) | Retrait — Grille synthétique |
| 2 | **`EXO-013`** | `EXO` | `L180` | `CRITIQUE` (`CONFIRMÉ`) | **`RETIRÉ`** (`HORS CONSTAT`) | Retrait — Catalogue redondant |
| 3 | **`EXO-014`** | `EXO` | `L181` | `ÉLEVÉE` (`CONFIRMÉ`) | **`RETIRÉ`** (`HORS CONSTAT`) | Retrait — Catalogue redondant |
| 4 | **`EXO-015`** | `EXO` | `L182` | `ÉLEVÉE` (`CONFIRMÉ`) | **`RETIRÉ`** (`HORS CONSTAT`) | Retrait — Catalogue redondant |
| 5 | **`EXO-016`** | `EXO` | `L183` | `CRITIQUE` (`CONFIRMÉ`) | **`RETIRÉ`** (`HORS CONSTAT`) | Retrait — Plan P0 |
| 6 | **`EXO-017`** | `EXO` | `L184` | `ÉLEVÉE` (`CONFIRMÉ`) | **`RETIRÉ`** (`HORS CONSTAT`) | Retrait — Plan P1 |
| 7 | **`DATA-007`** | `DATA` | `L70` | `CRITIQUE` (`PARTIELLEMENT CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 8 | **`MON-002`** | `MON` | `L77` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 9 | **`MON-003`** | `MON` | `L78` | `CRITIQUE` (`PARTIELLEMENT CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 10 | **`UX-002`** | `UX` | `L113` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 11 | **`UX-004`** | `UX` | `L115` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 12 | **`UX-005`** | `UX` | `L116` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 13 | **`UX-010`** | `UX` | `L121` | `CRITIQUE` (`PARTIELLEMENT CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 14 | **`QA-001`** | `QA` | `L134` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 15 | **`PED-001`** | `PED` | `L143` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 16 | **`PED-012`** | `PED` | `L155` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 17 | **`PED-013`** | `PED` | `L156` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 18 | **`LANG-002`** | `LANG` | `L158` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 19 | **`LANG-006`** | `LANG` | `L177` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 20 | **`SRC-004`** | `SRC` | `L188` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 21 | **`SRC-005`** | `SRC` | `L189` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` (Décision 2) |
| 22 | **`SRC-023`** | `SRC` | `L208` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 23 | **`SRC-028`** | `SRC` | `L213` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 24 | **`SRC-029`** | `SRC` | `L214` | `CRITIQUE` (`CONFIRMÉ`) | **`ÉLEVÉE`** | Déclassement `CRIT` → `ÉLEV` |
| 25 | **`LANG-005`** | `LANG` | `L176` | `CRITIQUE` (`CONFIRMÉ`) | **`MOYENNE`** | Déclassement `CRIT` → `MOY` |
| 26 | **`SRC-008`** | `SRC` | `L192` | `CRITIQUE` (`NON VÉRIFIABLE...`) | **`MOYENNE` *(Non vérifiable)*** | Déclassement `CRIT` → `MOY` (NV) |
| 27 | **`SRC-022`** | `SRC` | `L207` | `CRITIQUE` (`CONFIRMÉ`) | **`MOYENNE`** | Déclassement `CRIT` → `MOY` |
| 28 | **`SRC-024`** | `SRC` | `L209` | `CRITIQUE` (`CONFIRMÉ`) | **`MOYENNE`** | Déclassement `CRIT` → `MOY` |
| 29 | **`MON-010`** | `MON` | `L85` | `ÉLEVÉE` (`PARTIELLEMENT CONFIRMÉ`) | **`CRITIQUE`** | **Relèvement `ÉLEV` → `CRIT` (Décision 2)** |
| 30 | **`SRC-030`** | `SRC` | `L215` | `ÉLEVÉE` (`NON VÉRIFIABLE...`) | **`MOYENNE` *(Non vérifiable)*** | Harmonisation `ÉLEV` → `MOY` (NV) |
| *(iso. 1)* | **`PED-024`** | `PED` | `L227` | `FAIBLE *(Réfuté)*` (`CONTESTÉ`) | **`CONTESTÉ [Réfuté]`** | Isolé hors constats actifs |
| *(iso. 2)* | **`PED-025`** | `PED` | `L230` | `FAIBLE *(Réfuté)*` (`CONTESTÉ`) | **`CONTESTÉ [Réfuté]`** | Isolé hors constats actifs |

---

### 4.2 Nouveaux totaux exacts vérifiés par script Node (11 domaines = 188 / 188)

| Domaine | Avant (`C / E / M / F = Tot`) | `CRITIQUE` | `ÉLEVÉE` | `MOYENNE` | `FAIBLE` | **Constats actifs** | `CONTESTÉ [Réfuté]` | `HORS CONSTAT [Retiré]` | **Total IDs tracés** |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **`ARCH`** | `1 / 2 / 5 / 0 = 8` | **1** | 2 | 5 | 0 | **8** | 0 | 0 | **8** |
| **`SEC`** | `3 / 8 / 1 / 0 = 12` | **3** | 8 | 1 | 0 | **12** | 0 | 0 | **12** |
| **`DATA`** | `2 / 5 / 4 / 1 = 12` | **1** | 6 | 4 | 1 | **12** | 0 | 0 | **12** |
| **`MON`** | `3 / 9 / 5 / 1 = 18` | **2** | 10 | 5 | 1 | **18** | 0 | 0 | **18** |
| **`EVAL`** | `3 / 6 / 7 / 2 = 18` | **3** | 6 | 7 | 2 | **18** | 0 | 0 | **18** |
| **`UX`** | `4 / 11 / 7 / 0 = 22` | **0** | 15 | 7 | 0 | **22** | 0 | 0 | **22** |
| **`QA`** | `1 / 3 / 5 / 0 = 9` | **0** | 4 | 5 | 0 | **9** | 0 | 0 | **9** |
| **`PED`** | `7 / 10 / 3 / 5 = 25` | **4** | 13 | 3 | 3 | **23** | 2 | 0 | **25** |
| **`EXO`** | `7 / 8 / 3 / 0 = 18` | **5** | 4 | 3 | 0 | **12** | 0 | 6 | **18** |
| **`LANG`** | `4 / 3 / 1 / 0 = 8` | **1** | 5 | 2 | 0 | **8** | 0 | 0 | **8** |
| **`SRC`** | `16 / 17 / 0 / 5 = 38` | **8** | 21 | 4 *(dont 2 NV)* | 5 | **38** | 0 | 0 | **38** |
| **TOTAL** | **`51 / 82 / 41 / 14 = 188`** | **28** | **94** | **46** | **12** | **180** | **2** | **6** | **188** |

**Contrôle de cohérence arithmétique (100 % exact)** :
- `CRITIQUE` : `51 - 2 (retirés) - 18 (→ ÉLEV) - 4 (→ MOY) + 1 (MON-010) = 28` (**-45,1 %**).
- `ÉLEVÉE` : `82 - 4 (retirés) + 18 (← CRIT) - 1 (MON-010) - 1 (SRC-030) = 94`.
- `MOYENNE` : `41 + 4 (← CRIT) + 1 (SRC-030) = 46` *(dont `2` `NON VÉRIFIABLE` : `SRC-008`, `SRC-030`)*.
- `FAIBLE` : `14 - 2 (PED-024/025 isolés en CONTESTÉ) = 12`.
- **Somme totale** : `28 + 94 + 46 + 12 = 180` constats actifs (`151 CONFIRMÉ` + `27 PARTIELLEMENT CONFIRMÉ` + `2 NON VÉRIFIABLE`) `+ 2 CONTESTÉ [Réfuté] + 6 HORS CONSTAT [Retiré] = 188` IDs historiques tracés.

---

### 4.3 Liste exhaustive des 28 constats `CRITIQUE` définitifs

1. **Sécurité, paiement, progression & intégrité des scores (`6`)** : `ARCH-003`, `SEC-001`, `SEC-002`, `SEC-010`, `EVAL-001`, `EXO-010`.
2. **Pannes bloquantes d'exécution, de rendu et de notation (`10`)** : `DATA-001`, `MON-001`, `MON-010` *(relevé par Décision 2)*, `EVAL-002`, `EVAL-003`, `PED-019`, `EXO-004`, `EXO-005`, `EXO-006`, `EXO-007`.
3. **Erreurs scientifiques, code enseigné cassé et violations frontales de la Décision 1 (`4`)** : `PED-004`, `PED-006`, `PED-007`, `LANG-001`.
4. **Substitutions complètes de programme, amputations majeures et copies d'étudiants (`8`)** : `SRC-001`, `SRC-002`, `SRC-003`, `SRC-006`, `SRC-007`, `SRC-025`, `SRC-026`, `SRC-027`.

---

### 4.4 Référentiel machine-lisible (JSON) pour mise à jour de `04_FINDINGS_MATRIX.md`

```json
{
  "audit_addendum": "B_RECLASSEMENT_GRAVITES",
  "totals": {
    "initial": { "CRITIQUE": 51, "ELEVEE": 82, "MOYENNE": 41, "FAIBLE": 14, "TOTAL": 188 },
    "final": {
      "CRITIQUE": 28,
      "ELEVEE": 94,
      "MOYENNE": 46,
      "FAIBLE": 12,
      "ACTIFS": 180,
      "CONTESTE_REFUTE": 2,
      "HORS_CONSTAT_RETIRE": 6,
      "TOTAL_HISTORIQUE": 188
    },
    "active_by_confirmation": {
      "CONFIRME": 151,
      "PARTIELLEMENT_CONFIRME": 27,
      "NON_VERIFIABLE": 2
    }
  },
  "changes": [
    { "id": "EXO-012",  "oldSeverity": "ÉLEVÉE",   "newSeverity": "RETIRÉ",   "newConfirmation": "HORS CONSTAT", "reason": "Grille descriptive synthétique à 12 critères" },
    { "id": "EXO-013",  "oldSeverity": "CRITIQUE", "newSeverity": "RETIRÉ",   "newConfirmation": "HORS CONSTAT", "reason": "Catalogue redondant (EXO-004, EXO-006, EXO-007)" },
    { "id": "EXO-014",  "oldSeverity": "ÉLEVÉE",   "newSeverity": "RETIRÉ",   "newConfirmation": "HORS CONSTAT", "reason": "Catalogue redondant (EXO-011, LANG-003, PED-006)" },
    { "id": "EXO-015",  "oldSeverity": "ÉLEVÉE",   "newSeverity": "RETIRÉ",   "newConfirmation": "HORS CONSTAT", "reason": "Catalogue redondant (EXO-001..003, EXO-005)" },
    { "id": "EXO-016",  "oldSeverity": "CRITIQUE", "newSeverity": "RETIRÉ",   "newConfirmation": "HORS CONSTAT", "reason": "Plan de remédiation P0 (feuille de route)" },
    { "id": "EXO-017",  "oldSeverity": "ÉLEVÉE",   "newSeverity": "RETIRÉ",   "newConfirmation": "HORS CONSTAT", "reason": "Plan de remédiation P1 (feuille de route)" },
    { "id": "DATA-007", "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "PARTIELLEMENT CONFIRMÉ", "reason": "Cause racine data dont les blocages sont déjà CRITIQUE en EXO-005/EXO-006" },
    { "id": "MON-002",  "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Panne limitée aux 20 atelier.html bac-à-sable sur bascule du sélecteur" },
    { "id": "MON-003",  "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "PARTIELLEMENT CONFIRMÉ", "reason": "Risque Vercel serverless non reproduit en live (OK local/Render)" },
    { "id": "MON-010",  "oldSeverity": "ÉLEVÉE",   "newSeverity": "CRITIQUE", "newConfirmation": "PARTIELLEMENT CONFIRMÉ", "reason": "Décision 2 : pseudo-code-engine.js casse 9/9 notations du cours b1-algo (←, 1..n, Échanger)" },
    { "id": "UX-002",   "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Contraste dégradé en mode sombre secondaire ; mode clair lisible" },
    { "id": "UX-004",   "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": ".sr-only absent : gêne visuelle/a11y mais non bloquant" },
    { "id": "UX-005",   "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Défauts responsive/header sur module annexe preparation-web (utilisable desktop)" },
    { "id": "UX-010",   "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "PARTIELLEMENT CONFIRMÉ", "reason": "Collisions KaTeX ponctuelles (14 pages), aligné sur PED-015 ÉLEVÉE" },
    { "id": "QA-001",   "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Passage/notation QCM examen OK ; revue post-examen et résilience session cassées" },
    { "id": "PED-001",  "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Volets bloquants déjà CRITIQUE sous SRC-001 et MON-010 (Décision 2)" },
    { "id": "PED-012",  "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Biais psychométrique de longueur QCM : sérieux mais non bloquant" },
    { "id": "PED-013",  "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Volet 48/272 examens B1 déjà CRITIQUE en DATA-001 ; reste qcm-100 legacy + Q7 erp-si" },
    { "id": "LANG-002", "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Promesses éditoriales erronées sans blocage technique ni erreur scientifique" },
    { "id": "LANG-005", "oldSeverity": "CRITIQUE", "newSeverity": "MOYENNE",  "newConfirmation": "CONFIRMÉ", "reason": "503 sans PISTON_URL/OANOR_API_KEY documenté (AGENTS.md:77), PISTON_URL défini en prod" },
    { "id": "LANG-006", "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Évite triple-comptage CRITIQUE d'admin-vm (SRC-003, LANG-001)" },
    { "id": "SRC-004",  "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Contamination partielle 2/6 chapitres rd_winserver (Ch.1-4 et cœur Windows Server présents)" },
    { "id": "SRC-005",  "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Décision 2 : Pascal écarté, blocage moteur en MON-010 ; reste greffe Ch.6-10 B3" },
    { "id": "SRC-008",  "oldSeverity": "CRITIQUE", "newSeverity": "MOYENNE",  "newConfirmation": "NON VÉRIFIABLE AVEC LES MOYENS DISPONIBLES", "reason": "Non vérifiable : risque documentaire, ne peut être CRITIQUE" },
    { "id": "SRC-022",  "oldSeverity": "CRITIQUE", "newSeverity": "MOYENNE",  "newConfirmation": "CONFIRMÉ", "reason": "Défaut d'archives sources hors-prod (zéro panne étudiant ; uiux déjà en SRC-018)" },
    { "id": "SRC-023",  "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "joyeux_noel.py hors dépôt/prod ; pollution B2 en prod alignée sur SEC-004 ÉLEVÉE" },
    { "id": "SRC-024",  "oldSeverity": "CRITIQUE", "newSeverity": "MOYENNE",  "newConfirmation": "CONFIRMÉ", "reason": "PDF Firewall Module 2 à 0x00 dans l'archive hors-prod (zéro panne étudiant)" },
    { "id": "SRC-028",  "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Recoupe LANG-007 (ÉLEVÉE) ; fausses commandes data-stdin B3 trompeuses mais non bloquantes" },
    { "id": "SRC-029",  "oldSeverity": "CRITIQUE", "newSeverity": "ÉLEVÉE",   "newConfirmation": "CONFIRMÉ", "reason": "Absence de sujets B1/B3 dans epreuves/index.html (recueil B2) : non bloquant" },
    { "id": "SRC-030",  "oldSeverity": "ÉLEVÉE",   "newSeverity": "MOYENNE",  "newConfirmation": "NON VÉRIFIABLE AVEC LES MOYENS DISPONIBLES", "reason": "Harmonisation des 2 constats NON VÉRIFIABLE (avec SRC-008)" }
  ],
  "isolated_contested": ["PED-024", "PED-025"]
}
```
