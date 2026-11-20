# Audit Psychométrique et Technique des QCM, Quiz et Flashcards (`evaluation/QCM_AND_QUIZ_AUDIT.md`)

> [!IMPORTANT]
> **Périmètre audité** : L'intégralité des **3 199 QCM de chapitres en JS** (**3 209 QCM servis dans le DOM HTML** avec les 10 QCM injectés par `b1-virtualisation/assets/js/enrichissements.js`), les **23 QCM d'`epreuves/index.html`** (total **3 222 JS / 3 232 HTML**), les **28 banques d'examen serveur** servies par [server/routes/qcm.js](file:///home/rd/Desktop/proba/server/routes/qcm.js) (**272 questions**), les **2 banques `qcm-100.html`** (`admin-vm` et `rd_winserver`, **200 questions**), et les **2 597 flashcards** des 69 cours.
> **Constats consolidés de Niveau 3** : `EVAL-013`, `EVAL-014`, `DATA-001`, `PED-010`, `PED-012`, `PED-013`, `PED-014`, `PED-024` (réfuté), `PED-025` (réfuté).

---

## 1. Biais Psychométrique Massif de Longueur de la Bonne Réponse (`PED-012` / `EVAL-014` — CRITIQUE, CONFIRMÉ)

Un QCM à 4 choix bien construit doit présenter une probabilité a priori de **25,0 %** que l'option la plus longue (en nombre de caractères) soit la bonne réponse. L'analyse exhaustive des **3 199 QCM de chapitres en JS** et des **3 209 QCM dans le DOM HTML servi** démontre un biais systémique majeur :

| Métrique psychométrique | Corpus JS (`server/content/`) | Corpus HTML servi (après retrait des balises) | Valeur attendue (hasard à 4 choix) | Écart |
|---|---:|---:|---:|---:|
| **Nombre total de QCM de chapitres** | **3 199** | **3 209** *(+10 `b1-virtualisation`)* | — | — |
| **Bonne réponse = strictement la plus longue** | **1 823 / 3 199 (`57,0 %`)** | **1 831 / 3 209 (`57,1 %`)** | 25,0 % | **+32,1 pts ($\times 2,28$)** |
| **Bonne réponse = la plus longue (strict ou ex-aequo)** | **2 197 / 3 199 (`68,7 %`)** | **2 206 / 3 209 (`68,7 %`)** | ~28,0 % | **+40,7 pts** |
| **Distribution des indices de bonne réponse `[A, B, C, D]`** | **`[944, 939, 933, 383]`** | **`[947, 943, 935, 384]`** | `[800, 800, 800, 800]` | **Option D sous-représentée à `12,0 %`** |

### 1.1 Cours présentant les biais de longueur les plus extrêmes ($\ge 70\text{ \%}$ strict)

| Rang | Cours (`slug`) | Niveau | Nb QCM | Bonne réponse strictement la plus longue | % Strict | % Strict ou Ex-aequo |
|---|---|---|---:|---:|---:|---:|
| 1 | `b3-etude-quantitative` | B3 | 48 | **42 / 48** | **87,5 %** | 89,6 % |
| 2 | `csharp` | B2 | 24 | **21 / 24** | **87,5 %** | 91,7 % |
| 3 | `b3-cloud-computing` | B3 | 48 | **41 / 48** | **85,4 %** | 89,6 % |
| 4 | `b3-document-technique` | B3 | 48 | **41 / 48** | **85,4 %** | 91,7 % |
| 5 | `ingenierie-besoin` | B2 | 48 | **38 / 48** | **79,2 %** | 85,4 % |
| 6 | `docker` | B2 | 48 | **37 / 48** | **77,1 %** | 83,3 % |
| 7 | `b1-admin-windows` | B1 | 48 | **36 / 48** | **75,0 %** | 83,3 % |
| 8 | `uiux` | B2 | 48 | **35 / 48** | **72,9 %** | 79,2 % |
| 9 | `b3-firewall` | B3 | 48 | **34 / 48** | **70,8 %** | 77,1 % |
| 10 | `b3-devops` | B3 | 48 | **34 / 48** | **70,8 %** | 79,2 % |

> [!NOTE]
> **Rectification méthodologique de Niveau 2 / Niveau 3 (Clusters 12 & 14)** : Les fiches initiales de Niveau 1 pour `ccna`, `uml`, `uiux`, `b3-etude-quantitative`, `b3-firewall`, `b3-github` et `b3-linux` affichaient un biais apparent de `0/48 (0,0 %)` parce que le script préparatoire `scratch/build_briefings.js:89` ne lisait que `c.qcm` (alors que ces 7 cours stockent leurs QCM sous `c.quiz` avec la clé `answer` au lieu de `correct`). Le recalcul direct sur `c.quiz` confirme qu'ils souffrent du même biais massif (**45,8 % à 87,5 %**).

---

## 2. Corruption Serveur de `48 / 272` QCM d'Examen B1 par [server/routes/qcm.js:120-136](file:///home/rd/Desktop/proba/server/routes/qcm.js#L120-L136) (`DATA-001` / `EVAL-013` / `PED-013` — CRITIQUE, CONFIRMÉ)

Pour protéger les QCM d'examen final, [server/routes/qcm.js](file:///home/rd/Desktop/proba/server/routes/qcm.js) n'utilise pas `require()` sur les modules JS de contenu mais tente d'extraire le tableau `examQuiz` par **expressions régulières** sur le code source brut :

```javascript
// server/routes/qcm.js:122, 134
const qMatch = obj.match(/q\s*:\s*(['"`])([\s\S]*?)\1/);
// ...
const optMatches = [...optsBlock[1].matchAll(/(['"`])((?:\\.|(?!\1)[\s\S])*?)\1/g)];
```

Dans `extractExamQuiz` ([server/routes/qcm.js:120-136](file:///home/rd/Desktop/proba/server/routes/qcm.js#L120-L136)), la regex qui extrait la question `q` (`L122`: `/q\s*:\s*(['"`])([\s\S]*?)\1/`) **ne gère pas les apostrophes échappées `\'`** (`(?!\1)` avec `\\.` n'est utilisé qu'à la ligne 134 ou échoue dès que `q` ou `exp` utilise `'...'` contenant `\'`) !
- **Impact mesuré sur les 28 banques d'examen serveur (`272 questions`)** :
  - **Exactement `48 / 272` questions (`17,6 %`) réparties sur `12` cours B1** sont tronquées au milieu d'un mot dès la première apostrophe échappée (`l\'`, `d\'`, `qu\'`, `n\'`, `s\'`, `c\'`) :
    - `b1-cyber` (**6/10**), `b1-fr-pro` (**6/10**), `b1-anglais` (**5/10**), `b1-git` (**5/10**), `b1-merise` (**5/10**), `b1-projet` (**5/10**), `b1-bureautique` (**4/10**), `b1-reseaux` (**3/10**), `b1-droit` (**3/10**), `b1-ccna1` (**2/10**), `b1-sql` (**2/10**), `b1-vb-excel` (**2/10**).
  - **0 troncature en B2** : Les 8 banques B2 utilisent l'apostrophe typographique `’` ($\text{U+2019}$). *(Arbitrage Niveau 3 : la question Q7 de `droit` B2 `opts: ['55', '66', '72', '99']` signalée par `exec_B` n'est pas tronquée, `'55'` étant le nombre exact d'articles de la loi togolaise 2019-014).*
- De plus, sur ces 272 questions d'examen, la distribution des bonnes réponses `[A, B, C, D]` est **`[105, 148, 16, 3]`** : **93,0 % des bonnes réponses sont A ou B** (et seulement 1,1 % sont D).

---

## 3. Anomalies des Banques `qcm-100.html`, Déficits Volumétriques et Doublons (`PED-013`, `PED-014` — CRITIQUE / ÉLEVÉE, CONFIRMÉ)

1. **Banques `qcm-100.html` biaisées (`PED-013` — CRITIQUE, CONFIRMÉ)** :
   - Dans [admin-vm/qcm-100.html](file:///home/rd/Desktop/proba/admin-vm/qcm-100.html) (100 questions), la distribution des bonnes réponses `[A, B, C, D]` est **`[99, 1, 0, 0]`** : **99 % des bonnes réponses sont l'option A**, et dans **90 %** des cas l'option A est aussi la plus longue !
   - Dans [rd_winserver/chapitres/qcm-100.html](file:///home/rd/Desktop/proba/rd_winserver/chapitres/qcm-100.html) (100 questions), la distribution est **`[6, 72, 17, 5]`** (**72 % d'option B**).
2. **Doublons d'options et questions malformées (`PED-013`, `PED-014` — ÉLEVÉE, CONFIRMÉ)** :
   - [server/content/erp-si/chapitre4.js:110](file:///home/rd/Desktop/proba/server/content/erp-si/chapitre4.js#L110) (QCM n° 7 sur le besoin net MRP) : deux options sont algébriquement identiques (`"Besoin Brut - Stock Disponible - Réceptions Programmées + Stock de Sécurité"` et `"Besoin Brut + Stock de Sécurité - Stock Disponible - Réceptions Programmées"`).
   - [server/content/droit/chapitre5.js](file:///home/rd/Desktop/proba/server/content/droit/chapitre5.js) (QCM n° 8) : ne propose que **2 options** au lieu de 4.
   - [b1-php/chapitres/chapitre4.html:349](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre4.html#L349) (QCM n° 2) : la bonne réponse `for ($i = n; $i >= 1; $i--)` omet le sigle `$` devant `n` (`Use of undefined constant n`).
   - [b1-php/chapitres/chapitre7.html](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre7.html) Q6 et `chapitre8.html` Q6 : la même question et les mêmes options sont dupliquées à l'identique dans deux chapitres différents.
   - [server/content/b1-virtualisation/chapitres-4-6.js:418](file:///home/rd/Desktop/proba/server/content/b1-virtualisation/chapitres-4-6.js#L418) : un objet QCM utilise la clé `a:` au lieu de `ans:` / `correct:`.
3. **Déficits volumétriques par rapport aux 48 QCM annoncés (`PED-014` — ÉLEVÉE, CONFIRMÉ)** :
   - 5 cours générés livrent nettement moins que les 48 QCM (8 par chapitre) promis sur leur page d'accueil : `csharp` (**24** QCM), `Cyber securite B2` (**27** QCM), `sql` (**30** QCM), `b3-google-cloud` (**30** QCM), `b3-cryptographie` (**32** QCM).

---

## 4. Audit des `2 597` Flashcards (`PED-010` — ÉLEVÉE, CONFIRMÉ)

1. **`12` flashcards PHP amputées de leurs variables `$var` dans [b1-php/chapitres/cartes.html:54-109](file:///home/rd/Desktop/proba/b1-php/chapitres/cartes.html#L54-L109)** :
   - Lors de la génération initiale de `b1-php/chapitres/cartes.html`, une interpolation de chaîne template JS non échappée a effacé les variables `$var` sur **12 cartes** (lignes `54` [recto ` === "42"` et verso], `60`, `62`, `69`, `86`, `89`, `91`, `102`, `103`, `106` et `109` où `$stmt->execute([$val])` est devenu `->execute([$val])`), rendant ces fiches de révision syntaxiquement invalides.
2. **Contamination inter-chapitres dans les flashcards du Chapitre 1 (gratuit)** :
   - Dans `b1-cyber`, `b3-voip` (8 cartes), `b3-supervision` (7 cartes) et `b3-cryptographie` (2 cartes), les flashcards rattachées au Chapitre 1 interrogent sur des notions des Chapitres 4 à 6 (verrouillés).
3. **`10` pages `chapitres/cartes.html` annonçant un nombre mensonger de `36` flashcards (`REV-P2-05` / `PED-010`)** :
   - Le paragraphe `<p class="lead">` annonce `36` fiches en dur dans **10 cours** dont le nombre réel de cartes DOM est différent : `b3-algo` (**74**), `b3-hacking` (**69**), `b3-cryptographie` (**48**), `b3-google-cloud` (**47**), `b3-cloud-azure` (**44**), `b3-voip` (**44**), `b3-supervision` (**43**), `b3-pfsense` (**38**), `Cyber securite B2` (**78**) et `csharp` (**24**).
4. **Contradiction interne sur la loi de Miller / Sweller dans `masterclass-apprendre`** :
   - [server/content/masterclass-apprendre/chapitre1.js:55,147](file:///home/rd/Desktop/proba/server/content/masterclass-apprendre/chapitre1.js#L55-L147) oppose deux nombres d'items contradictoires (`4 ± 1` dans le cours vs `7 ± 2` dans la flashcard sans nuancer la révision de Cowan).

---

## 5. Fausses Alertes de Niveau 2 Réfutées par le Niveau 3 (`PED-024`, `PED-025` — CONTESTÉS)

Conformément au principe de traçabilité sans consensus forcé :
- **`PED-024` (`REV-P1-06`) — `CONTESTÉ (Réfuté)`** : Reviewer P1 affirmait que [b1-python/chapitres/chapitre1.html:327-335](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre1.html#L327-L335) contenait un QCM opposant `"les lectures input()"` à `"Les lectures input()"`. La vérification directe sur pièces montre que `L327-335` est le starter de `py-c1-e1`, et que le QCM n° 4 (`L466-472`) oppose `<code>ok = false</code>` à `<code>ok = False</code>` (test légitime de la casse du booléen Python `False`).
- **`PED-025` (`REV-P2-04`) — `CONTESTÉ (Réfuté)`** : Reviewer P2 affirmait que `scripts/course-kit.js` supprimait les jetons `<PID>`, `<commande>`, `<vlan_id>` dans les options QCM. L'inspection du HTML servi ([b3-linux/chapitres/chapitre4.html:334](file:///home/rd/Desktop/proba/b3-linux/chapitres/chapitre4.html#L334), [ccna/chapitres/chapitre6.html:415](file:///home/rd/Desktop/proba/ccna/chapitres/chapitre6.html#L415)) et de [scripts/course-kit.js:741,939-947](file:///home/rd/Desktop/proba/scripts/course-kit.js#L741-L947) (`escapeUnknownTags`) prouve qu'ils sont correctement échappés en `&lt;PID&gt;` et `&lt;vlan_id&gt;`.

---

## 6. Synthèse des Constats Validés (`QCM_AND_QUIZ_AUDIT`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`PED-012`** | `PED-E13` / `EVAL-014` | Biais de longueur massif sur les 3 199 QCM JS / 3 209 HTML (**57,0 %** strict / **68,7 %** ex-aequo) et sous-représentation de l'option D (**12,0 %**) | **CRITIQUE** | **CONFIRMÉ** | `server/content/*` (69 cours) |
| **`PED-013`** | `PED-E14` / `DATA-001` / `EVAL-013` | Troncature de **48 / 272 QCM d'examen B1** par la regex de `server/routes/qcm.js:122-136`, biais `99/100 A` sur `admin-vm/qcm-100.html` et doublon `erp-si` | **CRITIQUE** | **CONFIRMÉ** | [server/routes/qcm.js:120-136](file:///home/rd/Desktop/proba/server/routes/qcm.js#L120-L136), [admin-vm/qcm-100.html](file:///home/rd/Desktop/proba/admin-vm/qcm-100.html) |
| **`PED-014`** | `PED-E15` | Déficits volumétriques QCM (`csharp` 24, `Cyber securite B2` 27, `sql` 30, `b3-google-cloud` 30, `b3-cryptographie` 32) et QCM dupliqués/malformés | **ÉLEVÉE** | **CONFIRMÉ** | `server/content/{csharp,sql,b3-google-cloud,b3-cryptographie,droit,b1-virtualisation}` |
| **`PED-010`** | `PED-E11` / `REV-P2-05` | **12 flashcards PHP amputées** de `$var` (`b1-php/chapitres/cartes.html:54-109`), contaminations Ch.1 et **10 `cartes.html`** affichant `36` à tort | **ÉLEVÉE** | **CONFIRMÉ** | [b1-php/chapitres/cartes.html:54-109](file:///home/rd/Desktop/proba/b1-php/chapitres/cartes.html#L54-L109) |
| **`PED-024`** | `REV-P1-06` | Prétendu doublon de casse `"les lectures input()"` dans `b1-python` Ch.1 (en réalité `ok = false` vs `ok = False`) | **FAIBLE** *(Réfuté)* | **CONTESTÉ** | [b1-python/chapitres/chapitre1.html:466-472](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre1.html#L466-L472) |
| **`PED-025`** | `REV-P2-04` | Prétendue suppression des chevrons `<PID>` dans les QCM par `course-kit.js` (en réalité échappés par `escapeUnknownTags`) | **FAIBLE** *(Réfuté)* | **CONTESTÉ** | [scripts/course-kit.js:741,939-947](file:///home/rd/Desktop/proba/scripts/course-kit.js#L741-L947) |
