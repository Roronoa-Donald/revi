# 03 — Architecture Fonctionnelle et Flux de Bout en Bout (`03_FUNCTIONAL_ARCHITECTURE`)

> **Navigation** : [← README Principal](README.md) · [00 — Synthèse Exécutive](00_EXECUTIVE_SUMMARY.md) · [01 — Méthodologie & Périmètre](01_METHODOLOGY_AND_SCOPE.md) · [02 — Cartographie du Dépôt](02_REPOSITORY_MAP.md) · [04 — Matrice Générale des Constats](04_FINDINGS_MATRIX.md)

---

## 1. Vue d’Ensemble de l’Architecture Applicative

La plateforme repose sur une architecture **hybride statique / API Fastify** déployable selon deux topologies qui présentent d’importantes divergences de comportement :

```mermaid
flowchart TD
    subgraph Client["Navigateur Client (HTML statique + Widgets JS)"]
        Portal["Portail index.html\n(progress.js + localStorage['rd-progress'])"]
        CoursePage["Pages de Cours (975 HTML)\n(cours.js + progress-sync.js + KaTeX)"]
        CodeLab["Widget Code Lab (code-lab.js)\n(Monaco 0.52.2 / Grille Analyse / Tuteur IA)"]
        AuthCheck["Garde Client (/_auth/js/auth-check.js)\n(Overlay Paywall + /api/verify)"]
        BrowserWorkers["Workers Navigateur\n(Skulpt Python / PseudoCodeEngine / sql-worker WASM / JS Worker)"]
    end

    subgraph EdgeOrNode["Couche de Service & Contrôle d'Accès"]
        NodeServer["Mode Local / Render : server.js\n(Serveur HTTP statique + access-control.js)"]
        VercelEdge["Mode Vercel : middleware.js (Edge)\n+ Fichiers statiques dist/ + Rewrites /api/*"]
    end

    subgraph Backend["API Fastify (server/app.js & api/index.js)"]
        AuthRoutes["/api/auth, /api/verify, /api/admin\n(JWT HS256 + Cookies HttpOnly)"]
        QcmRoutes["/api/qcm/*\n(Parseur regex / AST + Sessions examen)"]
        ExecRoutes["/api/execute & /api/exercise/*\n(runner.js + method-check.js + budget.js)"]
        ProgressRoutes["/api/progress*\n(requireUser JWT seul -> SEC-001)"]
        AiRoutes["/api/ai-chat & /api/code-help\n(aiPool + OpenRouter/DeepSeek)"]
        PrepFeda["/api/preparation/* & /api/fedapay/*"]
    end

    subgraph StorageAndProviders["Stockage & Exécuteurs Externes"]
        PG[("PostgreSQL (server/db.js)\n+ Fallback RAM Processus")]
        LocalWorker["Worker Thread Node (local-worker.js)\n(runAnalyse / PseudoCodeEngine / SqlWasmEngine)"]
        RemoteExec["Exécuteurs Distants\n(Piston API -> Oanor API Fallback)"]
    end

    Portal --> EdgeOrNode
    CoursePage --> AuthCheck
    CoursePage --> CodeLab
    CodeLab --> BrowserWorkers
    CodeLab --> ExecRoutes
    AuthCheck --> AuthRoutes
    CoursePage --> QcmRoutes
    CoursePage --> ProgressRoutes
    EdgeOrNode --> Backend
    Backend --> PG
    ExecRoutes --> LocalWorker
    ExecRoutes --> RemoteExec
```

---

## 2. Les 10 Flux Fonctionnels de Bout en Bout (Section 4 — Phase 1)

Conformément à la Section 4 du cahier des charges, chaque flux fonctionnel a été tracé depuis l’action utilisateur jusqu’à la persistance en base de données, en identifiant ses points de rupture exacts :

### Flux 1 — Démarrage de l’application (`server.js` vs `api/index.js` + `scripts/build.js`)
1. **En mode Node / Render ([`server.js:1-315`](file:///home/rd/Desktop/proba/server.js#L1-L315))** :
   - Le script vérifie la présence obligatoire de `DATABASE_URL`, `JWT_SECRET`, `ADMIN_USERNAME` et `ADMIN_PASSWORD` (`:16-25`), instancie l’application Fastify partagée [`createApp()`](file:///home/rd/Desktop/proba/server/app.js#L12) (`:74`), exécute `await db.initDatabase()` (`:287`, création et migrations des tables PostgreSQL sans `pg_advisory_lock` — **`ARCH-007`**), puis démarre un serveur `http.createServer` qui délègue toute requête `/api/*` ou route FedaPay à `fastify.routing(req, res)` (`:101-118`) et sert directement les fichiers statiques du dépôt pour les autres chemins.
   - **Défauts constatés** : `isRootPathAllowed()` (`:234`) s’exécute avant `stat.isDirectory()` (`:254`), renvoyant **HTTP 404** sur toute URL de cours sans slash final (`/b1-python`, **`QA-007`**) ; `api/` n’est pas dans `BLOCKED_PATHS`, ce qui expose le code source de `GET /api/index.js` en **200 OK** (**`SEC-011`**).
2. **En mode Vercel Serverless ([`api/index.js`](file:///home/rd/Desktop/proba/api/index.js) + [`middleware.js`](file:///home/rd/Desktop/proba/middleware.js) + [`scripts/build.js`](file:///home/rd/Desktop/proba/scripts/build.js))** :
   - Lors du build (`npm run vercel-build`), [`scripts/build.js`](file:///home/rd/Desktop/proba/scripts/build.js) recrée `dist/`, injecte `/_auth/js/auth-check.js` et `/rd-ai-chat.js` dans les fichiers HTML, et copie les ressources statiques.
   - À l’exécution, Vercel sert `dist/` derrière le middleware Edge [`middleware.js`](file:///home/rd/Desktop/proba/middleware.js) et route `/api/*` vers la fonction serverless [`api/index.js`](file:///home/rd/Desktop/proba/api/index.js).
   - **Défauts constatés** : Sur serverless, chaque instance recycle sa mémoire vive, ce qui casse tous les états gardés en RAM (`budget.js`, `attemptStore`, `anonIpState`, `aiPool.memoryState`, `memActiveExamByUserCourse` — **`ARCH-001`**) ; `vercel.json` omet `Content-Security-Policy` et `Strict-Transport-Security` (**`SEC-011`**) et n’inclut que `"server/**"` dans `includeFiles`, menaçant le chargement dynamique de `assets/js/engines/*` et `sql-wasm.wasm` par `local-worker.js` (**`MON-003`**).

### Flux 2 — Accès d’un utilisateur à un cours (Contrôle d’accès à 3 couches)
Le contrôle d’accès est dupliqué dans **trois fichiers** dont la logique a divergé (**`ARCH-002`**) :
1. **Couche serveur Node ([`server/middleware/access-control.js:65-115`](file:///home/rd/Desktop/proba/server/middleware/access-control.js#L65-L115))** :
   - Appelle `decodeURIComponent`, laisse publics la racine, `<course>/index.html`, `<course>/sommaire.html`, `<course>/chapitres/chapitre1.html`, ainsi que `<course>/assets/*` (sauf `/qcm/i`), et protège les chapitres $\ge 2$, `atelier.html`, `cartes.html`, `formules.html`, `examens.html`, `exercices.html`, tous les `.pdf`, tout `epreuves/` (niveau B2 + abonnement) et tout `preparation-web/` hors `assets/` (niveau B2 + abonnement + cookie `preparation_token`).
2. **Couche Edge Vercel ([`middleware.js:202-330`](file:///home/rd/Desktop/proba/middleware.js#L202-L330))** :
   - Vérifie la signature HMAC-SHA256 du cookie `auth_token` via Web Crypto API, mais **ne peut pas interroger PostgreSQL** (une session révoquée ou un compte désactivé reste autorisé sur les pages statiques jusqu’à expiration du JWT de 30 jours), et ne bloque dans les dossiers de cours que les extensions `.html` et `.pdf` (`:219`), laissant **9 fichiers `.pptx` et 1 `.md`** en accès libre dans `dist/` (**`SEC-004`**).
3. **Couche Client ([`public/js/auth-check.js:15-245`](file:///home/rd/Desktop/proba/public/js/auth-check.js#L15-L245))** :
   - N’appelle pas `decodeURIComponent(window.location.pathname)` (`:22`), ce qui empêche la détection de `Cyber%20securite%20B2` ; court-circuite dès `parts.length < 2` (`:24`), désactivant l’overlay client sur `/epreuves/` ; ignore `preparation-web` ; et génère sur `epreuves/index.html` un bouton « Retour au sommaire » qui boucle sur `/epreuves/index.html` (**`UX-023`**).

### Flux 3 — Récupération et génération d’un cours (`server/content/` → `scripts/generate-courses.js` → HTML)
1. **Sources de contenu** :
   - Les **65 cours générés** sont définis dans `server/content/<slug>.js` (métadonnées, prérequis, chapitres, QCM, flashcards, pages transversales).
   - Les **4 cours B1 manuscrits** (`b1-python`, `b1-c-cpp`, `b1-algo`, `b1-php`) existent uniquement en HTML sous `<slug>/chapitres/*.html`.
2. **Pipeline de génération ([`scripts/generate-courses.js`](file:///home/rd/Desktop/proba/scripts/generate-courses.js) + [`scripts/course-kit.js`](file:///home/rd/Desktop/proba/scripts/course-kit.js))** :
   - `course-kit.js` assemble pour chaque cours 13 pages HTML (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1..6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html` ou `exercices/exercices.html`), injecte les widgets d’exercices via [`scripts/generate-code-labs.js`](file:///home/rd/Desktop/proba/scripts/generate-code-labs.js), et écrit `assets/css/cours.css` + `assets/js/cours.js` à partir de `scripts/templates/`.
   - **Défauts de génération constatés** : double échappement `&amp;amp;` sur 21 `index.html` et 58 cours (`PED-E18`), injection de `course.slug` avec espaces dans le CSS de `Cyber securite B2` (**`REV-P1-01`**), cadenas affiché sur le Chapitre 1 gratuit sur 34 pages `index.html` (**`REV-P1-02`**), suppression des jetons `<PID>`, `<commande>`, `<ip>`, `<Child />` dans les options QCM avant `esc()` (**`REV-P2-04`**), et fallback `'Réservé B1 et plus'` sur les chapitres 2–6 de 3 cours B3 (`b3-sql`, `b3-veille`, `b3-windows-server`).

### Flux 4 & 5 — Organisation des chapitres et construction d’une leçon
1. Chaque chapitre généré suit un gabarit fixe dans `course-kit.js:1050-1120` : fil d’Ariane (`crumb`), badge de niveau/verrouillage, boîte de mise en situation (`.box--situation`, étranglée à `68ch` par `.lead` — **`UX-007`**), objectifs (`.box--objectifs <ol>` à double puce — **`UX-007`**), 3 à 4 sections de cours (`sections[]`), encadré méthode (`method`, avec double numérotation `1. 1.` sur 30 cours — **`DATA-010`** / **`PED-E18`**), bandeaux de synthèse (`notions`, `pitfalls`, `mastery`, tronqués ou complétés silencieusement par `bands()` — **`DATA-010`**), section QCM interactive (`<section id="qcm">`), section Flashcards (`<section id="cartes">`), et section Exercices pratiques (`<div id="exercices">`).
2. Au chargement dans le navigateur, `auto-render.min.js` exécute KaTeX avec le délimiteur `$...$` sur tout `document.body`, corrompant **14 pages de cours non mathématiques** contenant des variables PHP/Bash/Asterisk/Windows (`$total = $prix`, `$arg1`, `${VAR}`, `${EXTEN}`, `IPC$ et C$` — **`UX-010`**).

### Flux 6 — Affichage d’un exercice (`scripts/generate-code-labs.js` + `assets/js/code-lab.js`)
1. Lors de la génération statique, `renderLab()` ([`scripts/generate-code-labs.js:84-215`](file:///home/rd/Desktop/proba/scripts/generate-code-labs.js#L84-L215)) sérialise l’exercice dans le HTML (énoncé `brief`, exemple `examples[0]`, indices `hints` repliés, et `<script type="text/plain" data-lab-starter>`).
   - **Opacité structurelle (`DATA-007` / `EXO-E05`)** : Pour la totalité des **848 exercices `analyse`**, `renderLab()` (`:125`) et `toClient()` ([`server/exercises/index.js:117-119`](file:///home/rd/Desktop/proba/server/exercises/index.js#L117-L119)) suppriment `examples[0].expected` et `examples[0].note`. Sur **307 des 310 exercices `[Cas N]`**, l’apprenant ne dispose d’aucun exemple de sortie résolue.
2. Côté client, [`assets/js/code-lab.js`](file:///home/rd/Desktop/proba/assets/js/code-lab.js) initialise chaque `<div class="lab" data-lab>` :
   - Si `data-language="analyse"` : au lieu de monter Monaco, `code-lab.js` construit une grille de champs `<textarea>` par cas/question (`.lab__analyse-grid`), où `<label class="sr-only">` s’affiche en clair faute de règle CSS `.sr-only` (**`UX-004`**), où le bouton « Pré-remplir la trame [Question N] » corrompt la réponse en mode formulaire (**`MON-007`**), et où la présence de `data-languages="1"` sur **20 `atelier.html`** casse totalement le changement de langage (**`MON-002`**).
   - Si `data-language` est un langage de programmation (`python`, `sql`, `algo`, `shell`, `c`, `cpp`, `php`, `javascript`, `java`, `csharp`, `powershell`) : `code-lab.js` charge Monaco 0.52.2 en AMD depuis `/assets/vendor/monaco/vs` (avec `ariaLabel: 'Éditeur de code Python'` figé pour tous les langages — **`UX-017`**, et thème sombre non synchronisé — **`MON-005`**).

### Flux 7 & 8 — Envoi et évaluation d’une réponse (Exécution libre vs Soumission notée)
Deux chemins distincts coexistent lors de l’interaction avec un exercice :

1. **Bouton « Exécuter » (Test libre sur `stdin`, absent en mode `analyse`)** :
   - [`assets/js/execution-router.js`](file:///home/rd/Desktop/proba/assets/js/execution-router.js) route selon le langage :
     - `python` $\to$ Worker navigateur Skulpt ([`skulpt-worker.js`](file:///home/rd/Desktop/proba/assets/js/engines/skulpt-worker.js)), où **31 / 54 exercices échouent** (`sys.stdin` absent, `json`/`urllib`/`heapq` manquants) sans repli serveur (**`MON-001`**, d’autant que `WorkerRunner.run()` ne rejette jamais sa Promise — **`MON-016`**).
     - `javascript` $\to$ Worker navigateur `javascript-worker.js` (sans DOM ni React JSX, starter cassé par `\n` dans `react/atelier.html` et `b1-prog-web/atelier.html` — **`MON-004`**).
     - `algo` $\to$ `PseudoCodeEngine` dans le navigateur (qui lexifie `←`, `×`, `≤`, `≥`, `≠`, `−` comme `IDENTIFIER` — **`MON-010`**).
     - `sql` $\to$ Worker navigateur `sql-worker.js` (`sql.js` WASM, exposant `-- VERIFY:` dans `data-stdin` sur 15 exercices — **`MON-014`**).
     - `c`, `cpp`, `php`, `java`, `csharp`, `shell`, `powershell` $\to$ `ServerEngine` (`POST /api/execute`), qui n’envoie ni `exerciseId`, ni `courseId`, ni `chapter`, déclenchant **HTTP 401** pour tout visiteur anonyme sur le Chapitre 1 gratuit (**`MON-006`**), et **HTTP 503** sur les **336 exercices distants** dès que `PISTON_URL` / `OANOR_API_KEY` ne sont pas configurés (**`EXO-E16`**). En inverse, un appel direct à `POST /api/execute` avec `{ courseId, chapter: 1 }` sans `exerciseId` contourne 100 % du quota IP anonyme (**`SEC-010`**).
2. **Bouton « Valider » (`POST /api/exercise/submit` → [`server/routes/exercises.js:322-470`](file:///home/rd/Desktop/proba/server/routes/exercises.js#L322-L470) → [`server/exercises/runner.js`](file:///home/rd/Desktop/proba/server/exercises/runner.js))** :
   - Le serveur vérifie l’accès au cours, appelle [`runner.runTests(exercise, code, { execute })`](file:///home/rd/Desktop/proba/server/exercises/runner.js#L276-L390) qui exécute les tests cachés séquentiellement avec arrêt au premier échec (`stop`).
   - Avant ou pendant l’exécution, [`method-check.js`](file:///home/rd/Desktop/proba/server/exercises/method-check.js) inspecte le code sur un sous-ensemble d’exercices (rejetant en 422 des solutions valides à variables intermédiaires sur `algo-c9-e1`/`algo-c6-e3` et se laissant contourner sur `algo-c9-e3`/`algo-c10-e3` — **`EVAL-006`**), tandis que [`command-validator.js`](file:///home/rd/Desktop/proba/server/exercises/command-validator.js) n’est branché nulle part (**`EVAL-005`**).
   - Pour les **848 exercices `analyse`**, `localRunner.runAnalyse` découpe la réponse par sections `[Cas N]` / `[Question N]` (effaçant toute ligne commençant par `Question N :` sans crochets — **`EVAL-004`**), puis `runner.matchOutputs` compare chaque section via `matchAnalyseVariant` / `freeFormAnalyse`, générant à la fois des **faux négatifs massifs** (`.` final rejeté sur **4 065 / 4 074** tests, `’` sur **182**, `−` sur **44**, espaces de milliers, unités `Hz`/`kWh`/`Go` manquantes — **`EVAL-002`**, **`EXO-E08`**) et des **faux positifs critiques** (`pr-c6-e2#0` et `vba-c4-e3#4` validés à vide via `;`, dates évaluées comme fractions `"1" == "03/03"`, IPv4 `.0` tronqué sur **13 à 23** tests, **94** unités strippées interchangeables `"8 km" == "8 ms"` — **`DATA-007`**, **`EVAL-003`**).

### Flux 9 — Présentation du résultat et du feedback à l’apprenant
1. **Dans le Code Lab (`code-lab.js:1761-1999`)** :
   - En cas d’échec, `publicFeedback()` ([`server/routes/exercises.js:212-270`](file:///home/rd/Desktop/proba/server/routes/exercises.js#L212-L270)) renvoie le numéro du premier test échoué (toujours préfixé `Cas N` même pour un exercice `[Question N]`), un diagnostic heuristique `diagnoseMismatch` biaisé dès que `stdin` contient `0` (**`EVAL-015`**), et débloque la révélation du corrigé après 3 échecs (compteur `attemptStore` désynchronisé de PostgreSQL — **`EVAL-008`**).
   - En cas de succès (`passed === total`), le widget affiche `exercise.takeaway` (qui, sur **130 exercices**, n’est qu’une phrase mécanique générée au gabarit `À retenir : ... Repère : ...` — **`EXO-E02`**).
2. **Dans les QCM de chapitres et d’examens (`cours.js:141-285` + `server/routes/qcm.js`)** :
   - Sur les **12 cours B1** dont la banque `EXAMEN_QCM` contient des apostrophes échappées `\'`, le parseur regex de `server/routes/qcm.js:120-136` tronque **48 / 272 questions (17,6 %)** et décale l’indice de la bonne réponse (**`DATA-001`**).
   - Sur `POST /api/qcm/submit`, l’absence de déduplication de `questionIndex` permet d’obtenir `score: 12/6 (200 %)` en répétant une seule réponse (**`EVAL-001`**), tandis qu’un `questionIndex: 0.5` ou `answers: [null]` provoque un crash **HTTP 500** (**`EVAL-017`**).
   - Sur les **32 cours** à examen sécurisé (`data-secure="1"`, **33 pages HTML**), `/api/qcm/submit` renvoie `explanation: null` sans `correctChoice` et `cours.js` n’appelle jamais `GET /api/qcm/exam/review/:sessionId` : **l’apprenant ne voit jamais la correction ni les explications de son examen** (**`QA-001`**).

### Flux 10 — Enregistrement et synchronisation de la progression
La chaîne de progression est **intégralement rompue de bout en bout** entre les 4 composants qui la manipulent (**`ARCH-003`** et **`SEC-001`**) :
1. **Lecture/Écriture `localStorage` et événements DOM incompatibles** :
   - [`assets/js/progress-sync.js:17,210`](file:///home/rd/Desktop/proba/assets/js/progress-sync.js#L17-L210) stocke la progression sous la clé `localStorage['rd:progress:v1']` (objet `{ chapters, exercises, flashcards, exams, stats }`) et émet `document.dispatchEvent(new CustomEvent('rd:progress-loaded'))` sans `bubbles: true`.
   - Le portail [`index.html:2107-2153`](file:///home/rd/Desktop/proba/index.html#L2107-L2153) lit une tout autre clé `localStorage['rd-progress']` (attendant un schéma `.courses[id].overall` et `.completedChapters[]`) et écoute `window.addEventListener('rd:progress-loaded')` : **les cartes de cours du portail restent donc bloquées à 0 %**.
2. **Silence de `code-lab.js` et double envoi de `cours.js`** :
   - `assets/js/code-lab.js` n’émet jamais l’événement `rd:exercise-attempt` écouté par `progress-sync.js:370` (ni `bf:exercise-passed` écouté par `delight.js:130`).
   - En revanche, le clic sur le bouton « Marquer ce chapitre comme terminé » (`[data-mark-done]`) est écouté simultanément par `cours.js:453` et par `progress-sync.js:368`, déclenchant **deux requêtes concurrentes `POST /api/progress/chapter`** (**`ARCH-004`**).
3. **Vulnérabilité critique de l’API `/api/progress*` (`SEC-001`)** :
   - Toutes les routes de [`server/routes/progress.js`](file:///home/rd/Desktop/proba/server/routes/progress.js) utilisent `requireUser` (simple vérification cryptographique du JWT sans requête DB, acceptant même le `preparation_token` sans `jti` valide 365 jours), n’appliquent aucun contrôle de niveau ni d’abonnement, et `POST /api/progress/sync` (`:180-233`) insère directement en base les scores d’examens (`score`, `total`, `passed`) et boîtes Leitner (`box`) fournis par le client.
