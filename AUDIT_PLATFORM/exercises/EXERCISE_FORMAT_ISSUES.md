# Audit du Formatage, de la Structure et de la Couverture de Tests des Exercices (`exercises/EXERCISE_FORMAT_ISSUES.md`)

> [!IMPORTANT]
> **Périmètre audité** : Homogénéité structurelle des catalogues d'exercices (`server/exercises/`), distribution du nombre de tests par exercice (`5 755` tests sur `1 268` exercices), structure des `starter` (`[Cas N]` vs `[Question N]`), et qualité des bilans `takeaway` et fichiers parasites.
> **Constats consolidés de Niveau 3** : `EXO-001`, `EXO-002`, `EXO-003`, `EXO-007`, `EXO-015`, `SRC-038`.

---

## 1. Couverture de Tests Squelettique : `417 / 1 268` Exercices (`32,9 %`) Ont $\le 3$ Tests (`EXO-001` — ÉLEVÉE, CONFIRMÉ)

L'analyse statistique des **5 755 tests** répartis sur les **1 268 exercices** montre qu'un tiers du corpus (et près de la moitié des exercices de programmation exécutables) ne dispose que de 2 ou 3 cas de test, ce qui est insuffisant pour prévenir le codage en dur (*hardcoding*) ou tester les cas limites :

| Nombre de tests par exercice | Nombre d'exercices (`1 268` total) | % du corpus global | Dont exercices de code exécutables (`420` total) | Cours principalement concernés |
|---:|---:|---:|---:|---|
| **2 tests** | **5** | **0,4 %** | **5** (1,2 %) | `b1-c-cpp` (`c-c2-e3`, `c-c4-e3`), `admin-vm` (`vm2-c2-e1`, `vm2-c2-e2`, `vm2-c2-e3`) |
| **3 tests** | **412** | **32,5 %** | **198** (47,1 %) | `b1-prog-web` (**18/18**), `b1-ccna1` (**18/18**), `b3-algo` (**18/18**), `b1-python` (**17/18**), `rd_winserver` (**17/18**), `react` (**17/18**), `csharp` (**17/18**) |
| **Sous-total $\le 3$ tests** | **417** | **32,9 %** | **203 / 420 (`48,3 %`)** | — |
| **4 tests** | **167** | 13,2 % | 124 (29,5 %) | `b1-linux`, `linux`, `api-rest-flask`, `docker` |
| **5 tests** | **292** | 23,0 % | 61 (14,5 %) | `b1-algo`, `b1-sql`, `sql`, `b3-sql`, `rd_java` |
| **6 tests** | **363** | 28,6 % | 32 (7,6 %) | Cours `analyse` au format `[Question 1..6]` |
| **7 tests** | **29** | 2,3 % | 0 (0,0 %) | Cours `analyse` |
| **Total** | **1 268** | **100,0 %** | **420 (100,0 %)** | **5 755 tests au total (moyenne : 4,54 tests/exo)** |

> [!WARNING]
> Dans un exercice à 2 ou 3 tests où le Test 1 est l'exemple public fourni dans l'énoncé, il ne reste que **1 ou 2 tests cachés**. Un simple `if/else` sur l'entrée standard permet de contourner l'évaluationalgorithmique.

---

## 2. Schizophrénie Structurelle du Mode `analyse` : `28 / 47` Cours Mélangent `[Cas N]` et `[Question N]` (`EXO-003` — MOYENNE, CONFIRMÉ)

Les **848 exercices `analyse`** (répartis sur **47 cours**) suivent deux schémas de données et d'interaction incompatibles :
1. **Le schéma `[Question N]` (`538` exercices, `63,4 %`)** :
   - Le `starter` affiche 4 à 6 questions explicites (`# [Question 1] Quel est le masque...\nRéponse : `).
   - Le tableau `tests` contient 4 à 6 objets où chaque test $k$ vérifie la réponse à la `[Question k]`.
2. **Le schéma `[Cas N]` (`310` exercices, `36,6 %`)** :
   - Le `starter` affiche 3 à 4 blocs de paramètres bruts (`[Cas 1]\n10.0.0.1/24\n\n[Cas 2]\n192.168.1.1/28...`) hérités des anciens `stdin` de tests Python.
   - Chaque test $k$ attend que l'étudiant ait remplacé ou complété le bloc `[Cas k]` par la sortie multi-lignes qu'aurait produite l'ancien script Python.

Or, l'audit des 47 catalogues `analyse` prouve que **`28` cours sur `47` (`59,6 %`) sont hybrides** et mélangent les deux formats au sein du même parcours — et parfois **au sein du même chapitre** :
- Exemples en Bachelor 2 : `Cyber securite B2` (`11 [Cas N]` + `7 [Question N]`), `uiux` (`15 [Cas N]` + `3 [Question N]`), `assembleur` (`4 [Cas N]` + `14 [Question N]`), `erp-si` (`2 [Cas N]` + `16 [Question N]`), `ingenierie-besoin` (`2 [Cas N]` + `16 [Question N]`), `masterclass-apprendre` (`1 [Cas N]` + `17 [Question N]`).
- Exemples en Bachelor 3 (`19` cours `analyse` sur `23`) : `b3-anglais` (`15 [Cas N]` + `3 [Question N]`), `b3-cryptographie` (`6 [Cas N]` + `12 [Question N]`), `b3-virtualisation` (`4 [Cas N]` + `14 [Question N]`), `b3-voip` (mélange dès le Chapitre 1 : `vo3-c1-e1` en `[Question N]`, `vo3-c1-e3` en `[Cas N]`), `b3-devops` (mélange dès le Chapitre 1).

Cette instabilité oblige l'apprenant à changer constamment de convention de saisie d'un exercice au suivant sur la même page HTML.

---

## 3. Bilans `takeaway` Mécaniques (`130` exercices) et Code Mort dans `server/exercises/` et `server/content/` (`EXO-002`, `EXO-007`, `SRC-038`)

### 3.1 Les `130` bilans `takeaway` générés par concaténation mécanique (`EXO-002` — MOYENNE, CONFIRMÉ)

Sur **130 exercices répartis dans 29 cours** (les **20 exercices de `RD-RO`** et les **110 exercices `[Cas N]` des 28 cours hybrides**), le champ `takeaway` suit exactement le patron automatique :
```text
À retenir : <Titre ou 1re phrase du brief>.
Repère : <1re ligne brute de tests[0].expected>.
```
Exemple dans `RD-RO` ou `b3-cryptographie` : `Repère : 882e45d0b744de68`. L'encadré final débloqué en récompense de la réussite n'apporte aucune synthèse conceptuelle.

### 3.2 Fichiers d'exercices morts dans `server/exercises/csharp/chapitre1..6.js` (`EXO-007` — MOYENNE, CONFIRMÉ)

Dans `server/exercises/`, le cours `csharp` possède **deux jeux de fichiers contradictoires** :
1. [server/exercises/csharp.js](file:///home/rd/Desktop/proba/server/exercises/csharp.js) (fichier monolithique effectivement chargé par `require('./csharp')` dans Node.js), qui contient les solutions C# procédurales (dont `csb2-c1-e2` de 144 lignes) ;
2. Le sous-dossier `server/exercises/csharp/chapitre1.js` à `chapitre6.js` (**6 fichiers morts jamais importés**), dont les `solution` ne sont que des tables de correspondance (`switch/if` codant en dur les sorties des tests) !

### 3.3 Duplication structurelle dans `41` répertoires `server/content/` (`SRC-038` / `REV-P1-08` — FAIBLE, CONFIRMÉ)

Dans **41 répertoires de `server/content/`** (21 cours B2 + 20 cours B3), coexistent à la fois les fichiers individuels `chapitre1.js` .. `chapitre6.js` et les fichiers groupés `chapitres-1-3.js` / `chapitres-4-6.js`. Si 37 d'entre eux utilisent un wrapper de ré-export, **4 cours B2 (`php`, `rd_java`, `admin-vm`, `droit`) dupliquent physiquement l'intégralité du texte des chapitres en deux exemplaires**, créant un risque élevé de modification du mauvais fichier lors de la maintenance.

---

## 4. Synthèse des Constats Validés (`EXERCISE_FORMAT_ISSUES`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`EXO-001`** | `EXO-E01` | **`417 / 1 268` exercices (`32,9 %`)** ont $\le 3$ tests (**`203 / 420 = 48,3 %`** des exercices exécutables), dont 5 exercices à seulement 2 tests | **ÉLEVÉE** | **CONFIRMÉ** | `server/exercises/{b1-c-cpp,admin-vm,b1-prog-web,b1-python,react,csharp}` |
| **`EXO-003`** | `EXO-E03` | **`28 / 47` cours `analyse`** mélangent les formats `[Cas N]` (`110` exos) et `[Question N]` (`394` exos) au sein du même cours | **MOYENNE** | **CONFIRMÉ** | `server/exercises/*` (28 catalogues hybrides) |
| **`EXO-002`** | `EXO-E02` | **`130` exercices (`29` cours)** ont un bilan `takeaway` généré par gabarit mécanique (`"À retenir : ... Repère : ..."`) | **MOYENNE** | **CONFIRMÉ** | `server/exercises/{RD-RO,uiux,b3-*}` |
| **`SRC-038`** | `REV-P1-08` | Coexistence de `chapitre1..6.js` et `chapitres-1-3.js`/`4-6.js` dans **41 dossiers `server/content/`** (duplication complète dans `php`, `rd_java`, `admin-vm`, `droit`) | **FAIBLE** | **CONFIRMÉ** | `server/content/{php,rd_java,admin-vm,droit}` |
