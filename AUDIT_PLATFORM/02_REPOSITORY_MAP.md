# 02 — Cartographie Complète du Dépôt et des Archives (`02_REPOSITORY_MAP`)

> **Navigation** : [← README Principal](README.md) · [00 — Synthèse Exécutive](00_EXECUTIVE_SUMMARY.md) · [01 — Méthodologie & Périmètre](01_METHODOLOGY_AND_SCOPE.md) · [03 — Architecture Fonctionnelle](03_FUNCTIONAL_ARCHITECTURE.md) · [04 — Matrice Générale des Constats](04_FINDINGS_MATRIX.md)

---

## 1. Métriques Globales Certifiées du Dépôt (Phase 1 & Niveau 3 Validator)

Les mesures ci-dessous ont été calculées directement sur le système de fichiers de `/home/rd/Desktop/proba` et de l’archive externe `/home/rd/Desktop/proba_archives_raw/` en lecture seule stricte :

| Ensemble inspecté | Fichiers | Volume disque | Rôle et statut dans l’architecture |
|---|---:|---:|---|
| **Dépôt actif `/home/rd/Desktop/proba/`** *(hors `dist/`, `node_modules/`, `.git/`, `AUDIT_PLATFORM/`)* | **6 190** | **315,73 Mo** | Code serveur Fastify (`server/`), générateurs (`scripts/`), assets partagés (`assets/`, `public/`), tests (`tests/`), binaires portables (`tools/php-cli/`) et **71 répertoires de cours/modules** servis à la racine. |
| **Sortie statique générée `/home/rd/Desktop/proba/dist/`** | **1 472** | **48,76 Mo** | Build statique produit par [`scripts/build.js`](file:///home/rd/Desktop/proba/scripts/build.js) pour Vercel (incluant à tort **25 pages HTML orphelines** et **42 fichiers bruts/legacy** — voir `DATA-009` et `SEC-004`). |
| **Archives sources brutes `/home/rd/Desktop/proba_archives_raw/`** | **10 487** | **~1,8 Go** | Supports pédagogiques originaux (`cours B1 IT/`, `COURS_B3/`, `b1/`, `administration machine virtuel/`, `cours windows/`, `droitb2/`, `old_exam/`, `roadmap/`, `root_clutter/`) et anciens rapports d’audit archivés. |

### 1.1 Répartition par extension dans le dépôt actif (hors `dist/` et `node_modules/`)

| Extension | Nombre de fichiers | Principaux emplacements et usage |
|---|---:|---|
| `.js` | **4 585** | `assets/vendor/monaco/` (build AMD Monaco 0.52.2), `server/` (routes, contenus, exercices, services), `scripts/`, `tests/` (`110+` fichiers de tests), `assets/js/` |
| `.html` | **975** | Pages de cours générées (`845` pages sur `65` cours), `4` cours B1 manuscrits (`60` pages), pages portail/auth (`public/`, `_auth/`, `index.html`, `404.html`, `preparation-*.html`), et `25` pages HTML legacy orphelines |
| `.css` | **242** | `assets/css/` (`tokens.css`, `components.css`, `portal.css`, `code-lab.css`), `public/css/`, `scripts/templates/cours.css`, et copies par cours `*/assets/css/cours.css` |
| `.pdf` | **113** | Supports PDF encore présents dans les dossiers de cours actifs (`epreuves/Recueil_Epreuves_2024_2025.pdf`, `probabilites/cours/`, `RD-RO/`, `Cyber securite B2/`, `droit/`, `uml/`, `php/`) |
| `.json` | **91** | `package.json`, `vercel.json`, preuves de notation `server/exercises/grading-*.json`, `scripts/notions-cards-extra.json`, `preparation-web/assets/data/preparation-quiz.json` |
| `.jpeg` / `.jpg` / `.png` / `.svg` | **84** | `/assets/img/ui-icons.svg`, captures d’épreuves WhatsApp intruses dans `rd_winserver/` (**4**), photos de cahier dans `uiux/` (**17**), `RD-RO/ref/` (**19**), `Cyber securite B2/` (**1**), `assembleur/` (**1**) |
| `.pptx` / `.docx` / `.txt` / `.md` | **48** | Présentations PowerPoint brutes laissées dans `rd_winserver/` (**8** `.pptx`) et `Cyber securite B2/` (**1** `.pptx`), `RD-RO/RO-QCM-100-questions.txt`, `php/prompt_creation_cours_interactif.md`, documentation racine |
| `.wasm` | **1** | [`b1-sql/assets/vendor/sqljs/sql-wasm.wasm`](file:///home/rd/Desktop/proba/b1-sql/assets/vendor/sqljs/sql-wasm.wasm) (moteur SQLite compilé en WebAssembly utilisé côté navigateur et côté worker Node) |

---

## 2. Arborescence Technique Détaillée de `/home/rd/Desktop/proba`

```text
/home/rd/Desktop/proba/
├── server.js                          # Point d'entrée Node/Render : serveur HTTP statique + délégation /api/* à Fastify + injection auth/chat
├── middleware.js                      # Middleware Edge Vercel : contrôle d'accès JWT Web Crypto (HS256) sur les routes statiques protégées
├── api/
│   └── index.js                       # Entrée Serverless Vercel pour Fastify (exposée en 200 OK par server.js -> SEC-011)
├── vercel.json                        # Configuration Vercel : rewrites /api/*, includeFiles: "server/**" (-> MON-003), en-têtes HTTP (-> SEC-011)
├── render.yaml                        # Configuration Render (PISTON_URL divergent sur emkc.org -> ARCH-006)
├── package.json                       # Dépendances (Fastify 5, pg 8, jsonwebtoken 9, @fastify/helmet, @fastify/rate-limit) & scripts npm
├── rd-ai-chat.js                      # Widget flottant client RD-AI Chat (injecté dynamiquement ; compteur figé "23 B1" -> QA-010)
├── index.html                         # Portail principal (catalogue des cours, recherche, suivi localStorage['rd-progress'] cassé -> ARCH-003)
├── 404.html                           # Page 404 globale (tutoiement résiduel -> UX-022)
├── preparation-classement.html        # Classement Preparation Web (échappements Unicode d'emojis \u{1F511}, sans mode sombre -> UX-021)
├── preparation-progression.html       # Progression Preparation Web (échappements Unicode d'emojis, tutoiement -> UX-021)
├── preparation-cheatsheet.html        # Mémo HTML/CSS/JS Preparation Web (lien retour erroné vers index.html -> UX-021)
│
├── server/                            # Cœur Backend Fastify, Contenus, Catalogue d'Exercices & Services
│   ├── app.js                         # Instance Fastify partagée : CORS, Cookie, Helmet CSP ('unsafe-inline'), Rate-Limit, routes /api/*
│   ├── courses.js                     # Registre canonique unique des 71 cours (24 B1, 24 B2, 23 B3 : level, name, icon, theme)
│   ├── db.js                          # Pool PostgreSQL (rejectUnauthorized: false), migrations auto au boot, 60+ helpers + fallback RAM (-> ARCH-005/007)
│   ├── mailer.js                      # Envoi d'e-mails SMTP/console (resetUrl non échappé en HTML -> SEC-005)
│   ├── preparation-content.js         # Règles de validation regex statiques (VALIDATION_RULES, BEHAVIOR_RULES) et SOLUTIONS de preparation-web
│   ├── middleware/
│   │   └── access-control.js          # Logique Node de protection des cours, PDF, QCM, epreuves et preparation-web (dérive -> ARCH-002)
│   ├── utils/
│   │   ├── auth.js                    # Vérification JWT/DB (requireUser sans DB -> SEC-001 ; requireCourseAccess requiresSub=false -> SEC-010)
│   │   └── keygen.js                  # Générateur de clés d'activation (B1/B2/B3)
│   ├── routes/
│   │   ├── auth.js                    # Inscription, connexion, activation clé, /api/verify (UPDATE non throttlé -> ARCH-006), forgot/reset-password
│   │   ├── admin.js                   # Console admin, clés, utilisateurs, pool IA (SSRF baseUrl & /courses public -> SEC-009)
│   │   ├── ai-chat.js                 # Proxy SSE OpenRouter/DeepSeek (bypass chapter:'1' & preparation_token sans jti -> SEC-003)
│   │   ├── execute.js                 # POST /api/execute & GET /api/execute/languages (bypass quota IP anonyme & mauvais langage -> SEC-006/010)
│   │   ├── exercises.js               # POST /api/exercise/submit, /attempt, /reveal, /api/code-help (attemptStore RAM -> EVAL-008)
│   │   ├── qcm.js                     # API QCM chapitres & examens (regex corrompant 48 QCM B1 -> DATA-001 ; doublons score >100% -> EVAL-001 ; 500 -> EVAL-017)
│   │   ├── progress.js                # Synchronisation progression, Leitner, examens (requireUser sans DB + falsification sync -> SEC-001)
│   │   ├── preparation.js             # API Preparation Web (preparation_token 365j sans jti -> SEC-003 ; XP/solution/quiz falsifiables -> SEC-008)
│   │   └── fedapay.js                 # Paiements Mobile Money FedaPay (check-status sans claimTxAtomic, recover sans check montant -> SEC-002)
│   ├── services/
│   │   ├── fedapay.js                 # Client API FedaPay & validateApprovedTransaction (txCurrency/txRef optionnels -> SEC-002)
│   │   ├── ai-help.js                 # Prompt tuteur socratique & filtre sanitizeExplanation (contournable par bloc non fermé -> EVAL-016)
│   │   ├── ai-pool/index.js           # Pool multi-clés IA avec rotation & chiffrement AES-256-GCM (état RAM & nextId++ -> ARCH-001)
│   │   └── execution/
│   │       ├── index.js               # Orchestrateur d'exécution : localRunner -> Piston -> Oanor (bug PISTON_URL="" -> QA-008 ; TO -> MON-012)
│   │       ├── local-runner.js        # Exécution locale Node (runAnalyse en processus, algo/sql via Worker local-worker.js -> EVAL-004)
│   │       ├── local-worker.js        # Worker Thread Node chargeant../../../assets/js/engines/* (sans PRAGMA hard_heap_limit -> MON-003/018)
│   │       ├── piston.js              # Adaptateur HTTP Piston (timeout, retry, headers API key)
│   │       ├── oanor.js               # Adaptateur HTTP Oanor fallback (requête GET incompatible avec grands codes -> MON-012)
│   │       ├── languages.js           # Allowlist des 12 langages (extractAnnounced aliases mort -> MON-017 ; matchDeclared masque algo -> MON-013)
│   │       └── budget.js              # Quotas journaliers 40/user et 900/global (syncFromDb() jamais appelé -> ARCH-001)
│   ├── content/                       # Modules sources des 65 cours générés (<course>.js + sous-dossiers <course>/)
│   └── exercises/                     # Catalogue des 1 268 exercices (69 cours), runner.js, method-check.js, command-validator.js (mort -> EVAL-005)
│
├── assets/                            # Ressources Front-End Partagées
│   ├── css/                           # tokens.css (v4), components.css, portal.css, code-lab.css (.sr-only absent -> UX-004), course.css/sommaire.css (morts)
│   ├── img/ui-icons.svg               # Sprite SVG d'icônes du produit
│   ├── js/
│   │   ├── code-lab.js                # Widget Monaco / Grille d'analyse / Console / Tuteur IA (2 040 lignes)
│   │   ├── execution-router.js        # Routeur d'exécution client (Browser Worker vs ServerEngine)
│   │   ├── progress-sync.js           # Synchronisation client rd:progress:v1 (désynchronisé de index.html rd-progress -> ARCH-003)
│   │   ├── progress.js                # Ancien traqueur chargé uniquement sur index.html
│   │   ├── theme.js                   # Bascule thème clair/sombre (ne notifie pas Monaco -> MON-005)
│   │   ├── delight.js                 # Effets/toasts XP (inerte sur les cours -> ARCH-003)
│   │   ├── asm-simulator.js           # Simulateur assembleur 8 bits (sans CSS .asm-sim* ni SAR/MUL/DIV/CALL -> MON-009)
│   │   └── engines/                   # Moteurs client/partagés : pseudo-code-engine.js, sql-wasm-engine.js, skulpt-worker.js, javascript-worker.js, worker-runner.js
│   └── vendor/                        # Librairies vendored : monaco/ (0.52.2, 13 Mo), katex/, skulpt/, codemirror/
│
├── public/ (et copie obsolète _auth/) # Pages d'authentification (login, register, account, activate) & console admin (XSS dashboard.html -> SEC-012)
├── scripts/                           # Outillage de génération et build : course-kit.js, generate-courses.js, generate-code-labs.js, build.js, sync-courses.js
├── tools/php-cli/                     # Binaire PHP CLI portable utilisé par les tests locaux
├── tests/                             # Suite node --test (145 fichiers, 10 376 assertions ; course dist/ -> QA-005 ; skips PowerShell -> QA-006)
└── [71 répertoires de cours/modules]  # 24 dossiers B1 (b1-*), 24 dossiers B2 (linux, php, ..., Cyber securite B2, preparation-web, epreuves), 23 dossiers B3 (b3-*)
```

---

## 3. Classification Technique des 71 Répertoires de Cours et Modules

L’inspection exhaustive des 71 entrées de [`server/courses.js`](file:///home/rd/Desktop/proba/server/courses.js) distingue **quatre familles techniques** ayant des comportements d’exécution, de génération et de sécurité très différents :

| Famille technique | Nb | Cours / Dossiers concernés | Mécanisme de génération HTML | Système de QCM | Système d’Exercices Pratiques |
|---|---:|---|---|---|---|
| **1. Cours générés par `course-kit.js` avec Code Labs** | **64** | **19 B1** (`b1-admin-windows` à `b1-virtualisation`, hors `b1-sql` et les 4 manuels), **22 B2** (`linux` à `infographie`), **23 B3** (`b3-algo` à `b3-virtualisation`) | Générés depuis `server/content/<id>.js` par `npm run courses` (13 pages HTML standard + `cours.css` + `cours.js`). | QCM de chapitres (6 à 9 questions/ch.) + page `chapitres/examens.html` (`data-secure="1"` sur 28 cours, locale sur 36 cours). | 18 exercices par cours (20 pour `RD-RO`) injectés depuis `server/exercises/<id>.js` dans les 6 chapitres (`<div class="lab" data-lab>`). |
| **2. Cours généré avec Simulateur SQL dédié (et Code Labs SQL)** | **1** | `b1-sql` (B1) | Généré depuis `server/content/b1-sql.js` (13 pages), avec un `b1-sql/atelier.html` personnalisé embarquant `sql.js` WebAssembly (`b1-sql/assets/vendor/sqljs/`) et `sql-simulator.js`. *(Note : contrairement à `AGENTS.md:112`, `b1-sql` possède bien 18 exercices dans `server/exercises/b1-sql.js` !)* | 36 QCM de chapitres (6×6) + 10 QCM d’examen final (`2/10` corrompus par `qcm.js` -> `DATA-001`). | 18 exercices `sql` (exécutés localement via `sql-worker.js` / `local-worker.js`) + simulateur libre `sql-simulator.js` dans `atelier.html`. |
| **3. Cours B1 manuscrits (« Hand-written »)** | **4** | `b1-python` (6 ch.), `b1-c-cpp` (8 ch.), `b1-algo` (10 ch.), `b1-php` (8 ch.) | Édités directement en HTML dans `<cours>/chapitres/*.html` ; les widgets `<div class="lab">` sont mis à jour entre marqueurs par `node scripts/generate-code-labs.js`. Absents de `server/content/` (`DATA-006`). | QCM statiques dans les chapitres (`404` sur `/api/qcm/*` chapitre) ; examen final branché sur `server/exercises/handwritten-exam-qcm.js` (`data-secure="1"`). | `b1-python` (18 exos Python), `b1-c-cpp` (21 C + 3 C++), `b1-algo` (30 exos `algo`), `b1-php` (24 exos PHP). |
| **4. Modules spéciaux B2 hors catalogue `server/exercises/`** | **2** | `preparation-web` (atelier web full-stack en 12 projets) et `epreuves` (annales et simulateur d’épreuves B2) | HTML/JS autonomes écrits à la main (`preparation-web/index.html` + `assets/js/app.js` + `projects.js` ; `epreuves/index.html` de 1 871 lignes). | `preparation-web` : `preparation-quiz.json` (évalué côté client -> `SEC-008`) ; `epreuves` : 23 questions QCM codées en dur dans le JS inline de `epreuves/index.html`. | `preparation-web` : 3 éditeurs CodeMirror 5 validés par regex statiques (`server/routes/preparation.js`) ; `epreuves` : 8 éditeurs Monaco sans `data-exercise`, pré-remplis avec les solutions et notés `+10/20` d’office (`EXO-E10`). |

---

## 4. Anomalies Structurelles d’Hygiène du Dépôt et du Build

1. **Duplication et dérive entre `public/` et `_auth/` (`ARCH-008` / `REV-T3-01`)** :
   - Le dépôt maintient deux dossiers d’authentification : `/home/rd/Desktop/proba/public/` (servi sous `/_auth/` par `server.js` et copié vers `dist/_auth/` par `scripts/build.js`) et `/home/rd/Desktop/proba/_auth/` (copie obsolète à la racine). `diff -rq public _auth` révèle **7 fichiers divergents**, dont `_auth/js/auth-check.js:126,130` qui affiche encore un tarif d’abonnement de `1 000 F / mois` au lieu de `5 000 FCFA / mois`.
2. **Sous-répertoires d’exercices morts et divergents (`DATA-008`)** :
   - Dans `server/exercises/`, **15 cours** possèdent à la fois un fichier monolithique `<course>.js` et un sous-dossier `<course>/chapitre1..6.js` (**90 fichiers**). Pour **11** de ces cours (`Cyber securite B2`, `RD-RO`, `assembleur`, `b1-Admin-Windows`, `b1-Virtualisation`, `b3-algo`, `b3-cloud-computing`, `b3-document-technique`, `b3-etude-quantitative`, `b3-github`, `b3-linux`) ainsi que les 4 cours à fichiers dupliqués divergents (**`csharp`**, **`sql`**, **`b3-sql`**, **`b3-firewall`**), l’un des deux jeux est du code mort ou est écrasé à l’import (dans `csharp/chapitre1..6.js`, les 18 fichiers contiennent des tables de correspondance mortes `if (input == ...)` écrasées au chargement par `CS2_SOLUTIONS` dans `server/exercises/csharp.js`).
3. **Redondance de fichiers de chapitres dans `server/content/` (`REV-P1-08`)** :
   - **41 répertoires** de `server/content/` (21 B2 + 20 B3) contiennent simultanément `chapitre1..6.js` et `chapitres-1-3.js` / `chapitres-4-6.js` (ainsi que `pages.js` et `pages/`), avec duplication physique complète du texte des chapitres dans `php`, `rd_java`, `admin-vm` et `droit`.
4. **Fuite de 25 pages HTML legacy et de 42 fichiers bruts dans `dist/` (`DATA-009`, `SEC-004`, `QA-011`)** :
   - [`scripts/build.js`](file:///home/rd/Desktop/proba/scripts/build.js#L65-L77) copie récursivement tout le contenu des dossiers de cours vers `dist/`, embarquant **25 pages HTML orphelines** (`sql/modules/*.html` ×16 avec liens cassés `REV-P1-04` et classes FontAwesome sans CSS `QA-011`, `admin-vm/qcm-100.html` à 99 % A, `rd_winserver/chapitres/qcm-100.html` à 72 % B, `droit/qcm-autonome.html`, `droit/tp-exposes.html`, `droit/annexes/rgpd-{togo,ue}.html`, `sql/cours_ecommerce_sql.html`, `sql/simulateur-examen.html`, `probabilites/404.html`) et **42 fichiers bruts** (`9 .pptx`, `23 .jpeg`, `1 .md`, `7 qcm-100.js`, `1 qcm-ro.js`, `1 sitemap.xml`, plus `probabilites/robots.txt`).
