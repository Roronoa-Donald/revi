# Audit de l'Ancrage Mémoriel, de la Révision Active et du Suivi d'Apprentissage (`pedagogy/LEARNING_AND_MEMORY.md`)

> [!IMPORTANT]
> **Périmètre audité** : Pertinence et fonctionnement réel des dispositifs de mémorisation et de récupération active (Active Recall / Spaced Repetition) présents sur la plateforme : les **2 597 flashcards** (`chapitres/cartes.html`), les **69 fiches de synthèse et formules** (`chapitres/formules.html`), les **3 199 QCM de chapitres**, les **69 pages d'examen chronométré** (`chapitres/examens.html`), la prise de notes locale et le suivi de progression.
> **Constats consolidés de Niveau 3** : `PED-010` à `PED-014`, `PED-017`, `PED-022`, `DATA-006`, `EVAL-001`.

---

## 1. Évaluation des Dispositifs d'Ancrage Mémoriel

La plateforme met en place quatre outils de consolidation des connaissances dans chaque cours généré :
1. **Des cartes mémoire interactives (`chapitres/cartes.html`)** : 2 597 cartes recto/verso filtrables par chapitre et marquables comme « Connue » ou « À revoir ».
2. **Des aide-mémoire synthétiques (`chapitres/formules.html`)** : récapitulatifs des commandes, formules ou articles de loi clés par chapitre.
3. **Des QCM de vérification immédiate en fin de chapitre** : 8 QCM par chapitre dans le standard `course-kit.js`.
4. **Un mode Examen final chronométré (`chapitres/examens.html`)** : tirage de questions QCM + sujets d'annales ou études de cas.

Toutefois, six défauts techniques et psychométriques compromettent l'efficacité réelle de ces dispositifs.

---

## 2. Défaillances des Dispositifs de Mémorisation et d'Auto-Évaluation

### 2.1 Biais de longueur des QCM court-circuitant l'effort de récupération en mémoire (`PED-012` — CRITIQUE, CONFIRMÉ)

Pour qu'un QCM produise un effet d'apprentissage (*Testing Effect*), l'apprenant doit analyser sémantiquement chaque option. Or, sur **57,0 % des 3 199 QCM JS (57,1 % des 3 209 QCM HTML)** — et **68,7 %** ex-aequo compris —, la bonne réponse est immédiatement identifiable sans lire la question, simplement parce qu'elle est **la plus longue** (souvent deux fois plus détaillée que les trois distracteurs télégraphiques).
- Dans **10 cours** (`b3-etude-quantitative` 87,5 %, `csharp` 87,5 %, `b3-cloud-computing` 85,4 %, `b3-document-technique` 85,4 %, `ingenierie-besoin` 79,2 %, `docker` 77,1 %, `b1-admin-windows` 75,0 %, `uiux` 72,9 %, `b3-firewall` 70,8 %, `b3-devops` 70,8 %), un étudiant qui choisit mécaniquement l'option la plus longue obtient entre **14,2/20 et 17,5/20** sans aucune connaissance du cours.

### 2.2 Corruption des QCM d'examen final B1 (`48 / 272` tronqués) et banques `qcm-100.html` mono-réponse (`PED-013` — CRITIQUE, CONFIRMÉ)

1. Sur les **28 cours dotés d'un examen QCM serveur**, [server/routes/qcm.js:122-136](file:///home/rd/Desktop/proba/server/routes/qcm.js#L122-L136) tronque **48 questions sur 272 (17,6 %) à travers 12 cours B1** dès la première apostrophe droite échappée `\'`, rendant les questions ou leurs options incomplètes au moment de l'évaluation sommative.
2. Sur les banques d'entraînement intensif de 100 questions :
   - [admin-vm/qcm-100.html](file:///home/rd/Desktop/proba/admin-vm/qcm-100.html) place la bonne réponse sur l'**option A dans 99 questions sur 100** (`[99, 1, 0, 0]`) ;
   - [rd_winserver/chapitres/qcm-100.html](file:///home/rd/Desktop/proba/rd_winserver/chapitres/qcm-100.html) place la bonne réponse sur l'**option B dans 72 questions sur 100** (`[6, 72, 17, 5]`).

### 2.3 Dégradation des Flashcards : `12` cartes PHP amputées, contaminations de chapitres et compteurs erronés (`PED-010` — ÉLEVÉE, CONFIRMÉ)

1. **Mémorisation d'une syntaxe PHP fausse dans [b1-php/chapitres/cartes.html:54-109](file:///home/rd/Desktop/proba/b1-php/chapitres/cartes.html#L54-L109)** : **12 flashcards** ont perdu leurs noms de variables `$var` lors de la génération (ex. `=== "42"` au lieu de `$a === "42"`, `->execute([$val])` au lieu de `$stmt->execute([$val])`). Un débutant qui révise avec ces cartes mémorise du code PHP syntaxiquement invalide.
2. **Rupture du filtrage par chapitre sur le Chapitre 1** : Dans `b1-cyber`, `b3-voip` (8 cartes), `b3-supervision` (7 cartes) et `b3-cryptographie` (2 cartes), un étudiant qui filtre les flashcards sur le **Chapitre 1** se voit interroger sur des concepts des Chapitres 4 à 6 qu'il n'a pas encore étudiés.
3. **Absence d'algorithme de répétition espacée (SRS)** : Le marquage « Connue / À revoir » dans [scripts/templates/cours.js:65-114](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L65-L114) est un simple filtre binaire stocké en `localStorage` sans planification temporelle (type SM-2 / Leitner : $J+1, J+3, J+7$).

### 2.4 Volatilité totale des traces d'apprentissage (`DATA-006`, `EVAL-001` — CRITIQUE / ÉLEVÉE, CONFIRMÉ)

Aucune donnée pédagogique de l'apprenant n'est sauvegardée dans la base PostgreSQL ([server/db.js](file:///home/rd/Desktop/proba/server/db.js) ne contient que 3 tables d'authentification : `activation_keys`, `user_sessions`, `access_logs`) :
- **Chapitres terminés** (`<slug>-done-chapters`),
- **Flashcards maîtrisées** (`<slug>-known-cards`),
- **Notes personnelles de cours** (`<slug>-notes`),
- **Brouillons de code et exercices résolus** (`rd_lab_code_*`, `rd_lab_solved_*`),
- **Scores de QCM et d'examens** :
Tout réside exclusivement dans le `localStorage` du navigateur courant. Dès qu'un étudiant passe de son ordinateur de salle de TP à son ordinateur personnel ou à son téléphone, il retrouve une plateforme vierge à 0 % de progression.

---

## 3. Synthèse des Constats Validés (`LEARNING_AND_MEMORY`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`PED-012`** | `PED-E13` | Biais de longueur sur **57,0 %** des 3 199 QCM JS (**68,7 %** ex-aequo), ruinant l'effort de récupération active | **CRITIQUE** | **CONFIRMÉ** | `server/content/*` (69 cours) |
| **`PED-013`** | `PED-E14` / `DATA-001` | **48 / 272 QCM d'examen B1** tronqués par `server/routes/qcm.js:122-136` et banques `qcm-100.html` biaisées (`99/100 A`) | **CRITIQUE** | **CONFIRMÉ** | [server/routes/qcm.js:120-136](file:///home/rd/Desktop/proba/server/routes/qcm.js#L120-L136), [admin-vm/qcm-100.html](file:///home/rd/Desktop/proba/admin-vm/qcm-100.html) |
| **`EVAL-001`** | `EVAL-001` / `DATA-006` | Absence totale de sauvegarde en base de données de la progression, des notes, des flashcards et des scores | **CRITIQUE** | **CONFIRMÉ** | [server/db.js](file:///home/rd/Desktop/proba/server/db.js), [scripts/templates/cours.js:20-64](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L20-L64) |
| **`PED-010`** | `PED-E11` / `REV-P2-05` | **12 flashcards PHP amputées** de `$var`, contaminations du Ch.1 et **10 `cartes.html`** annonçant `36` cartes à tort | **ÉLEVÉE** | **CONFIRMÉ** | [b1-php/chapitres/cartes.html:54-109](file:///home/rd/Desktop/proba/b1-php/chapitres/cartes.html#L54-L109) |
| **`PED-014`** | `PED-E15` | Déficits volumétriques de QCM sur 5 cours (`csharp` 24, `Cyber securite B2` 27, `sql` 30, `b3-google-cloud` 30, `b3-cryptographie` 32) | **ÉLEVÉE** | **CONFIRMÉ** | `server/content/{csharp,Cyber securite B2,sql,b3-google-cloud,b3-cryptographie}` |
| **`PED-017`** | `PED-E19` | Balises HTML `<code>` affichées en texte brut dans les explications du mode Examen (`exp.textContent`) | **MOYENNE** | **CONFIRMÉ** | [scripts/templates/cours.js:172](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L172) |
