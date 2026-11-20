# Audit de la Clarté des Consignes et de la Spécification des Attendus (`exercises/INSTRUCTION_CLARITY.md`)

> [!IMPORTANT]
> **Périmètre audité** : Lisibilité, intégrité grammaticale et complétude des consignes (`brief`), des données d'entrée (`starter` / `examples`) et des indices (`hints`) sur les **1 268 exercices** de la plateforme.
> **Constats consolidés de Niveau 3** : `EXO-005`, `EXO-011` (`REV-P2-02`), `EXO-014`, `EXO-018` (`REV-P1-05`), `PED-006`, `LANG-002`, `LANG-003`, `LANG-008`.

---

## 1. L'Opacité Systémique des `310` Exercices `[Cas N]` : `307 / 310` (`99,0 %`) Masquent le Format de Sortie Attendu (`EXO-005` — CRITIQUE, CONFIRMÉ)

La mission d'audit pointait spécifiquement le symptôme : *« Voici une liste de nombres. Donnez les réponses suivant les cas. Cas 1, cas 2, cas 3... L'apprenant ne sait pas ce qu'il doit réellement fournir ni comment sa réponse sera évaluée. »*

L'inspection du code du générateur et des 69 catalogues explique mathématiquement pourquoi ce problème affecte la quasi-totalité des **310 exercices au format `[Cas N]`** :
1. Dans les fichiers catalogues `server/exercises/<cours>.js`, chaque exercice possède un champ `examples: [{ input: "...", expected: "..." }]` conçu à l'origine pour montrer à l'étudiant un exemple d'entrée et la sortie exacte correspondante.
2. Or, lors de la projection vers le client dans [server/exercises/index.js:117-119](file:///home/rd/Desktop/proba/server/exercises/index.js#L117-L119) (`toClient()`) et lors de la génération statique du HTML dans [scripts/generate-code-labs.js:125](file:///home/rd/Desktop/proba/scripts/generate-code-labs.js#L125), **le champ `examples[0].expected` est délibérément supprimé** :
   ```javascript
   // server/exercises/index.js:117-119
   examples: (ex.examples || []).map((e) => ({
       label: e.label || '',
       stdin: e.stdin || e.input || '',
       // e.expected n'est JAMAIS transmis ni affiché !
   })),
   ```
3. **Résultat vérifié sur les `310` exercices `[Cas N]` (Niveau 2 & Niveau 3)** :
   - Sur **`307 / 310` exercices (`99,0 %`)**, l'énoncé (`brief`) n'expose pas la sortie complète de l'exemple visible (seuls `al-c4-e3`, `al-c5-e1` en `b1-algebre` et `ro2-c4-e3` en `RD-RO` la mentionnent dans le texte de `brief`).
   - Sur **`305 / 310` exercices (`98,4 %`)**, l'énoncé n'en expose même pas la première ligne (`al-c4-e1` et `al-c4-e2` citant partiellement la 1re ligne).
   - L'apprenant ignore s'il doit écrire `"OUI"` ou `"VALIDE"`, `"14.5"` ou `"14.50%"`, `"6800"` ou `"6800 Hz"`, `"A -> B -> C"` ou `"A,B,C"`. Il est contraint d'envoyer une première soumission vouée à l'échec pour lire `Attendu` sur le Cas 1 — et reste aveugle sur les Cas 2, 3 et 4 marqués `hidden: true` (`EVAL-009`).

---

## 2. Les `67` Énoncés (`brief`) Grammaticalement Mutilés ou à Balises `</code>` Orphelines sur `18` Cours (`EXO-011` / `REV-P2-02` — ÉLEVÉE, CONFIRMÉ)

Lors de la conversion d'anciens exercices de programmation vers le mode `analyse` (ou lors du nettoyage automatisé des mentions `STDIN` / `Python`), un script de remplacement regex a coupé le début ou le milieu des phrases contenant le mot `Entrée` ou `Format`, laissant **67 énoncés (`brief`) grammaticalement mutilés ou contenant des balises fermantes `</code>` sans balise ouvrante `<code>`** à travers **18 cours** :

| Cours (`slug`) | Niveau | Nb de `brief` mutilés | Exemples exacts extraits des catalogues (`server/exercises/`) |
|---|---|---:|---|
| **`RD-RO`** | B2 | **16 / 20** | • `ro2-c1-e1` ([server/exercises/RD-RO/chapitre1.js:9](file:///home/rd/Desktop/proba/server/exercises/RD-RO/chapitre1.js#L9)) : `"... Pour chaque cas ci-dessous : lignes <code>nom cout valeur</code>.</strong> Affichez..."` (mot supprimé avant `lignes` + `</strong>` orphelin).<br/>• 10 exercices contiennent une balise `</code>` ou `</strong>` fermante orpheline après coupure du préfixe `"Entrée : <code>N</code> "`. |
| **`uiux`** | B2 | **15 / 18** | • `ux2-c1-e1` ([server/exercises/uiux/chapitre1.js:9](file:///home/rd/Desktop/proba/server/exercises/uiux/chapitre1.js#L9)) : `"Pour chaque cas ci-dessous : d'actions séparées par des virgules..."` (le substantif `"une liste"` a été effacé avant `"d'actions"`). |
| **`b3-anglais`** | B3 | **14 / 18** | • `an3-c1-e1` ([server/exercises/b3-anglais/chapitre1.js:9](file:///home/rd/Desktop/proba/server/exercises/b3-anglais/chapitre1.js#L9)) : `"Pour chaque cas ci-dessous : au format <code>sujet|style</code>..."` (groupe nominal sujet supprimé). |
| **`assembleur`** | B2 | **4 / 18** | `asm2-c1-e1`, `asm2-c2-e3`, `asm2-c4-e1`, `asm2-c6-e2` (phrases tronquées après `:` ou `</code>` orphelin). |
| **`Cyber securite B2`** | B2 | **3 / 18** | `cs2-c1-e2`, `cs2-c3-e1`, `cs2-c5-e1`. |
| **`csharp`** | B2 | **3 / 18** | `csb2-c2-e1`, `csb2-c4-e2`, `csb2-c6-e1`. |
| **`docker`** | B2 | **3 / 18** | `dk2-c1-e1`, `dk2-c3-e2`, `dk2-c5-e1`. |
| **`b3-github`** | B3 | **3 / 18** | `gh3-c1-e1`, `gh3-c2-e2`, `gh3-c4-e1`. |
| **`b3-algo`** & **`b3-document-technique`** | B3 | **2 + 2** | `al3-c2-e1`, `al3-c5-e1`, `dt3-c1-e3`, `dt3-c6-e1`. |
| **8 autres cours (`1` exo chacun)** | B1/B2/B3 | **8** | • **`b1-projet` (`pr-c2-e3`)** ([server/exercises/b1-projet.js:230](file:///home/rd/Desktop/proba/server/exercises/b1-projet.js#L230)) : commence littéralement par le mot coupé **`"ltrer), <code>INSERT INTO...</code>"`** (vestige de `"(à filtrer)"`).<br/>• `b1-git`, `b1-vb-excel`, `rd_java`, `masterclass-apprendre`, `b3-etude-quantitative`, `b3-firewall`, `b3-virtualisation`. |

---

## 3. Fuites d'Instructions de Programmation Python dans les Exercices `analyse` et `shell` (`LANG-003`, `LANG-008` — ÉLEVÉE, CONFIRMÉ / PARTIELLEMENT CONFIRMÉ)

### 3.1 Plus de `43` exercices dont les indices (`hints`) donnent des instructions de code Python alors que l'exercice n'est pas en Python (`LANG-003` — ÉLEVÉE, CONFIRMÉ)

Lorsqu'un apprenant bloqué sur un exercice en mode `analyse` (ou `shell` en `b3-linux`) clique sur **« Afficher un indice »**, il reçoit dans **plus de 43 exercices** des directives de programmation Python inapplicables :
- **`b3-anglais` (`analyse`)** : `an3-c1-e1`, `an3-c2-e1`, `an3-c3-e1`, `an3-c4-e1`, `an3-c5-e1`, `an3-c6-e2` conseillent d'utiliser `.split('|')`, `.strip()`, `.lower()` ou un dictionnaire Python.
- **`b3-pfsense` (`analyse`)** : `pf3-c1-e2`, `pf3-c3-e2`, `pf3-c5-e2` expliquent comment parser les lignes en Python.
- **`b3-linux` (`shell` Bash !)** : dans [server/exercises/b3-linux/chapitre3.js:11-15](file:///home/rd/Desktop/proba/server/exercises/b3-linux/chapitre3.js#L11-L15) (`lx3-c3-e1`), alors que l'exercice s'exécute en **Bash (`shell`)**, l'indice ordonne d'utiliser l'opérateur de division entière Python **`//`** et la fonction Python **`int(val, 16)`** (qui provoquent une erreur de syntaxe immédiate en Bash) !
- **`RD-RO` (`analyse`)**, **`b3-virtualisation` (`analyse`)**, **`b3-document-technique` (`analyse`)** : plus de 15 exercices supplémentaires (`ro2-c2-e1`, `vrt3-c1-e1`, `dt3-c4-e3`, etc.) conservent des indices de parsing algorithmique Python.

### 3.2 Résidus de consignes `STDIN` / `print()` dans `6` exercices `analyse` (`LANG-008` — ÉLEVÉE, PARTIELLEMENT CONFIRMÉ)

Sur les 8 exercices signalés par l'Executor G1 (`SRC-E20`), la contre-expertise de Niveau 2 et Niveau 3 confirme **6 exercices `analyse`** (plus 2 en-têtes de fichiers `probabilites.js` et `droit.js`) qui demandent encore d'écrire `print(...)` ou de lire l'entrée standard ligne par ligne :
- Confirmés (6/8) : `rb-c2-e1` (`b1-robotique`, contient `print("Autotest termine")`), `pr-c6-e2` (`b1-projet`), `pb2-c1-e2` (`probabilites`), `cs2-c2-e1` (`Cyber securite B2`), `ux2-c1-e1` et `ux2-c4-e2` (`uiux`).
- *(Contestés/Réfutés (2/8) : `al-c5-e3` en `b1-algebre` et `mr-c6-e1` en `b1-merise` sont des études de cas `[Question 1..6]` propres sans résidu STDIN).*

### 3.3 Note de brouillon d'auteur oubliée dans `web-c3-e1` (`EXO-018` / `REV-P1-05` — MOYENNE, CONFIRMÉ)

Dans [server/exercises/b1-prog-web.js](file:///home/rd/Desktop/proba/server/exercises/b1-prog-web.js) (`web-c3-e1`), l'énoncé public affiché à l'apprenant contient une réflexion interne d'auteur non tranchée :
> `"(échappez \", <, > dans value si besoin? Ici entrées simples alphanumériques)"`

---

## 4. Synthèse des Constats Validés (`INSTRUCTION_CLARITY`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`EXO-005`** | `EXO-E05` | **`307 / 310` exercices `[Cas N]` (`99,0 %`)** masquent l'attendu complet de l'exemple visible (`toClient()` omet `examples[0].expected`) | **CRITIQUE** | **CONFIRMÉ** | [server/exercises/index.js:117-119](file:///home/rd/Desktop/proba/server/exercises/index.js#L117-L119), [scripts/generate-code-labs.js:125](file:///home/rd/Desktop/proba/scripts/generate-code-labs.js#L125) |
| **`PED-006`** | `PED-E06` / `EXO-E12` | Corruptions lexicales (`de manière méthodique`, `l’extraction des champs`, `donnees_capteur`) dans les énoncés et leçons | **CRITIQUE** | **CONFIRMÉ** | `server/exercises/probabilites.js:11`, `server/content/b1-robotique/*` |
| **`EXO-011`** | `EXO-E14` / `REV-P2-02` | **`67` énoncés (`brief`) grammaticalement mutilés** ou avec balises `</code>` / `</strong>` orphelines sur **18 cours** | **ÉLEVÉE** | **CONFIRMÉ** | `server/exercises/{RD-RO,uiux,b3-anglais,assembleur,b1-projet}/*` |
| **`LANG-003`** | `EXO-E13` | **`> 43` exercices** en mode `analyse` (et `b3-linux` en `shell`) dont les `hints` donnent des instructions Python (`split()`, `//`, `int(val, 16)`) | **ÉLEVÉE** | **CONFIRMÉ** | `server/exercises/{b3-anglais,b3-pfsense,b3-linux,RD-RO}/*` |
| **`LANG-008`** | `SRC-E20` | Résidus d'instructions STDIN / `print()` dans **6 exercices `analyse`** (`rb-c2-e1`, `pr-c6-e2`, `pb2-c1-e2`, `cs2-c2-e1`, `ux2-c1-e1`, `ux2-c4-e2`) (*`al-c5-e3` & `mr-c6-e1` réfutés*) | **ÉLEVÉE** | **PARTIELLEMENT CONFIRMÉ** | `server/exercises/{b1-robotique,b1-projet,probabilites,uiux}/*` |
| **`EXO-018`** | `REV-P1-05` | Note de brouillon d'auteur dans `web-c3-e1` et ligne surnuméraire STDIN dans le Test 3 de `web-c6-e3` | **MOYENNE** | **CONFIRMÉ** | [server/exercises/b1-prog-web.js](file:///home/rd/Desktop/proba/server/exercises/b1-prog-web.js) |
