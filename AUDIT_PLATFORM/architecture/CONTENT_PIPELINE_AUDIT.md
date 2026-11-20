# Audit d’Architecture — Pipeline de Contenu, Générateurs et Intégrité du Build (`CONTENT_PIPELINE_AUDIT`)

> **Navigation** : [← README Principal](../README.md) · [Vue d’ensemble Architecture](ARCHITECTURE_OVERVIEW.md) · [Audit Frontend](FRONTEND_AUDIT.md) · [Audit Backend & API](BACKEND_AUDIT.md) · [Modèle de Données & Stockage](DATA_MODEL_AUDIT.md) · **Pipeline de Contenu** · [Authentification & Sécurité](AUTH_AND_SECURITY_AUDIT.md)

---

## 1. Architecture du Pipeline de Génération et de Build (`scripts/*`)

Le pipeline de production des contenus pédagogiques s’articule autour de cinq scripts principaux :

```mermaid
flowchart LR
    Reg["server/courses.js\n(71 cours canoniques)"] --> Sync["scripts/sync-courses.js\n(Synchronise access-control, middleware, build, auth-check)"]
    Content["server/content/<id>.js\n(65 cours générés)"] --> GenCourses["scripts/generate-courses.js\n+ scripts/course-kit.js\n(Génère 845 pages HTML + cours.css/js)"]
    Catalogue["server/exercises/<id>.js\n(69 catalogues, 1 268 exos)"] --> GenLabs["scripts/generate-code-labs.js\n(Injecte <div class='lab'> dans les chapitres)"]
    GenCourses --> GenLabs
    Manual["4 cours B1 manuels\n(b1-python, c-cpp, algo, php)"] --> GenLabs
    GenLabs --> Build["scripts/build.js\n(Construit dist/ : 1 472 fichiers)"]
```

Lors des vérifications techniques de Niveau 3 (`V1-01` dans `val_tech.md`), les quatre commandes de contrôle de synchronisation passent avec un code de sortie `0` :
- `node scripts/sync-courses.js --check` $\to$ `exit 0`
- `node scripts/generate-code-labs.js --check` $\to$ `exit 0` (`1 268` exercices synchronisés sur `69` cours)
- `node scripts/generate-courses.js --check` $\to$ `exit 0` (`845` pages synchronisées sur `65` cours)
- `node scripts/check-courses-sync.js` $\to$ `exit 0`

Cependant, **le fait que les fichiers générés soient synchronisés avec le générateur ne signifie pas qu’ils sont corrects** : l’audit du pipeline (`exec_I_pipeline.md`, `rev_arch_pipeline.md`, `val_tech.md`) démontre que **le générateur `course-kit.js` et le script `build.js` propagent industriellement des défauts systémiques** sur des centaines de pages HTML.

---

## 2. Table des Constats Validés sur le Pipeline et les Données (`DATA-001` à `DATA-012`)

| ID Canonique | Anciens IDs | Titre du constat | Gravité | Statut Niveau 3 | Emplacement principal (`fichier:ligne`) |
|---|---|---|---|---|---|
| **`DATA-001`** | `DATA-E01`, `EVAL-E04` | Le parseur regex de `server/routes/qcm.js` corrompt **48 / 272** questions d’examen (**17,6 %**) dans **12 cours B1** contenant des apostrophes échappées `\'` | **CRITIQUE** | **CONFIRMÉ** | [`server/routes/qcm.js:120-136`](file:///home/rd/Desktop/proba/server/routes/qcm.js#L120-L136), `server/content/b1-*/pages.js` |
| **`DATA-002`** | `DATA-E02` | Contradictions entre langage annoncé (Bash, Python, code exécutable) et exercices `analyse`/`algo` sur **36 à 45 cours** + 4 erreurs factuelles dans `AGENTS.md` | **ÉLEVÉE** | **CONFIRMÉ** | [`server/content/b1-admin-windows.js:50`](file:///home/rd/Desktop/proba/server/content/b1-admin-windows.js#L50), [`server/content/b3-veille.js:42`](file:///home/rd/Desktop/proba/server/content/b3-veille.js#L42), [`AGENTS.md:100,112`](file:///home/rd/Desktop/proba/AGENTS.md#L100-L112) |
| **`DATA-003`** | `DATA-E03` | Absence de schéma typé des cours/QCM/exercices et angles morts de `validateCatalogue()` / `LANGUAGE_PITFALLS` (`'bash'` au lieu de `'shell'`, `'sql'` omis) | **ÉLEVÉE** | **CONFIRMÉ** | [`scripts/generate-courses.js:67-73`](file:///home/rd/Desktop/proba/scripts/generate-courses.js#L67-L73), [`server/exercises/index.js:127-204`](file:///home/rd/Desktop/proba/server/exercises/index.js#L127-L204), [`scripts/build.js:121-129`](file:///home/rd/Desktop/proba/scripts/build.js#L121-L129) |
| **`DATA-004`** | `DATA-E04` | Garantie partielle de `grading-evidence.json` / `grading-policy.js` (**848** `analyse` exemptés, **36** PowerShell validés par `evalPowerShellSubset` sans `pwsh`, hash runtime limité à 6 fichiers) | **ÉLEVÉE** | **CONFIRMÉ** | [`server/exercises/grading-policy.js:33-41`](file:///home/rd/Desktop/proba/server/exercises/grading-policy.js#L33-L41), [`scripts/generate-grading-evidence.js:29-40,437-452`](file:///home/rd/Desktop/proba/scripts/generate-grading-evidence.js#L29-L452) |
| **`DATA-005`** | `DATA-E05` | Collision `COURSE_PREREQS['sql']` (`b1-sql` avec `slug: 'sql'` se recommande lui-même en prérequis) et injection de `.course-prereqs` après `.disclaimer` sur **32** cours | **ÉLEVÉE** | **CONFIRMÉ** | [`scripts/course-kit.js:83-86,111-118,451-456,525-528`](file:///home/rd/Desktop/proba/scripts/course-kit.js#L83-L528), [`server/content/b1-sql.js:22-23`](file:///home/rd/Desktop/proba/server/content/b1-sql.js#L22-L23) |
| **`DATA-006`** | `DATA-E06` | Divergence structurelle des 4 cours B1 manuscrits (`404` sur `/api/qcm/*` chapitre, absence de `skip-nav`/`cfoot`, CSS figé) et des modules `epreuves` / `preparation-web` | **ÉLEVÉE** | **CONFIRMÉ** | [`server/routes/qcm.js:50-92`](file:///home/rd/Desktop/proba/server/routes/qcm.js#L50-L92), `b1-{python,c-cpp,algo,php}/`, `epreuves/index.html`, `preparation-web/` |
| **`DATA-007`** | `DATA-E07`, `EVAL-E03` | Défauts structurels du modèle `analyse` : **2** tests passant sur starter vierge (`pr-c6-e2#0`, `vba-c4-e3#4`), **307 / 310** exercices `cas:` privés de résultat d’exemple (**848/848** masqués par `toClient()`/`renderLab()`), et mélange `[Cas N]` / `[Question N]` sur **28** cours | **CRITIQUE** | **PARTIELLEMENT CONFIRMÉ** | [`server/exercises/runner.js:131`](file:///home/rd/Desktop/proba/server/exercises/runner.js#L131), [`server/exercises/index.js:117-119`](file:///home/rd/Desktop/proba/server/exercises/index.js#L117-L119), [`scripts/generate-code-labs.js:125`](file:///home/rd/Desktop/proba/scripts/generate-code-labs.js#L125) |
| **`DATA-008`** | `DATA-E08` | **15** sous-répertoires morts (**90** fichiers `chapitre1..6.js`) et **2** doublons imbriqués dans `server/exercises/`, dont **4** ont divergé du catalogue actif (`csharp`, `sql`, `b3-sql`, `b3-firewall`) | **MOYENNE** | **CONFIRMÉ** | `server/exercises/{csharp,sql,b3-sql,b3-firewall}/chapitre1..6.js`, `server/exercises/b3-virtualisation/b3-virtualisation.js` |
| **`DATA-009`** | `DATA-E09` | **25** pages HTML orphelines et **42** fichiers bruts/legacy (`9 .pptx`, `23 .jpeg`, `1 .md`, `7 qcm-100.js`, `1 qcm-ro.js`, `1 sitemap.xml` + `robots.txt` = 43) copiés dans `dist/` par `scripts/build.js` | **MOYENNE** | **PARTIELLEMENT CONFIRMÉ** | [`scripts/build.js:31,65-77`](file:///home/rd/Desktop/proba/scripts/build.js#L31-L77), [`middleware.js:210`](file:///home/rd/Desktop/proba/middleware.js#L210) |
| **`DATA-010`** | `DATA-E10` | Fragilités de `scripts/course-kit.js` : double numérotation `1. 1.` (**22** à **30** cours), padding/troncature silencieuse `bands()` (**132** ch.) et `notions` (**153** ch.), `detectChapterUsesVous()` mort, dépendance à `fs.existsSync` | **MOYENNE** | **CONFIRMÉ** | [`scripts/course-kit.js:318-324,972-1047,1095`](file:///home/rd/Desktop/proba/scripts/course-kit.js#L318-L1095) |
| **`DATA-011`** | `DATA-E11` | Générateurs obsolètes destructifs (`generate-b2-sem2-courses.js`, `generate-level-courses.js`), `build-index-html.js` sans `--check`, badge `Ch. 1 gratuit` sur `epreuves`/`preparation-web`, `EXTRA_PAGES` incomplet | **MOYENNE** | **CONFIRMÉ** | [`scripts/generate-b2-sem2-courses.js:1954-1969`](file:///home/rd/Desktop/proba/scripts/generate-b2-sem2-courses.js#L1954-L1969), [`scripts/generate-portal-cards.js:116`](file:///home/rd/Desktop/proba/scripts/generate-portal-cards.js#L116) |
| **`DATA-012`** | `DATA-E12` | `node scripts/vendor-monaco.js --check` échoue hors-ligne (`exit 1`), domaine canonique `revi-mu.vercel.app` codé en dur, et patch externe `notions-cards-extra.json` | **FAIBLE** | **CONFIRMÉ** | [`scripts/vendor-monaco.js:18`](file:///home/rd/Desktop/proba/scripts/vendor-monaco.js#L18), [`scripts/course-kit.js:595`](file:///home/rd/Desktop/proba/scripts/course-kit.js#L595), [`scripts/notions-cards-extra.json`](file:///home/rd/Desktop/proba/scripts/notions-cards-extra.json) |

---

## 3. Analyse des Causes Racines dans `scripts/course-kit.js` et `scripts/generate-code-labs.js`

1. **Injection non assainie de `course.slug` dans les identifiants CSS (`REV-P1-01` — CRITIQUE)** :
   - `course-kit.js` construit les classes de structure (`.${slug}nav`, `.${slug}wrap`) et les variables CSS (`--${slug}`, `--${slug}-deep`) sans slugifier les espaces ni les caractères spéciaux. Pour `Cyber securite B2`, le fichier généré [`Cyber securite B2/assets/css/cours.css:15-96`](file:///home/rd/Desktop/proba/Cyber%20securite%20B2/assets/css/cours.css#L15-L96) est syntaxiquement invalide, cassant toute la mise en page du cours.
2. **Double échappement HTML `&amp;amp;` sur 58 cours et 21 pages `index.html` (`PED-E18` — ÉLEVÉE)** :
   - La fonction `esc()` de `course-kit.js` remplace systématiquement `&` par `&amp;` sur des chaînes de `server/content/*` qui contenaient déjà `&amp;` (ex. `Architecture &amp; Programmation en Assembleur`, `ERP &amp; SI`), produisant `&amp;amp;` dans les balises `<title>`, `<h1>` et cartes de navigation.
3. **Auto-référence du prérequis `b1-sql` et mauvais placement DOM de `.course-prereqs` (`DATA-005` — ÉLEVÉE)** :
   - [`server/content/b1-sql.js:22-23`](file:///home/rd/Desktop/proba/server/content/b1-sql.js#L22-L23) déclare `id: 'b1-sql', slug: 'sql'`. Or [`scripts/course-kit.js:525-528`](file:///home/rd/Desktop/proba/scripts/course-kit.js#L525-L528) résout `COURSE_PREREQS[course.slug || course.id]`. Comme `COURSE_PREREQS['sql']` (destiné au cours B2 `sql`) pointe vers `/b1-sql/index.html`, la page d’accueil de `b1-sql` recommande `b1-sql` comme prérequis à lui-même !
4. **Suppression systématique de `examples[0].expected` sur les 848 exercices `analyse` (`DATA-007` / `EXO-E05` — CRITIQUE)** :
   - Afin d’éviter qu’un étudiant ne copie la réponse d’un test, [`server/exercises/index.js:117-119`](file:///home/rd/Desktop/proba/server/exercises/index.js#L117-L119) (`toClient()`) et [`scripts/generate-code-labs.js:125`](file:///home/rd/Desktop/proba/scripts/generate-code-labs.js#L125) (`renderLab()`) suppriment `examples[0].expected` et `examples[0].note` dès que `ex.language === 'analyse'`. Pour les **307 exercices `[Cas N]`** dont l’exemple 0 n’est pas résolu dans `stdin` ou `brief`, l’apprenant est privé de toute spécification du format de sortie attendu.
5. **Troncature, padding silencieux et double numérotation dans `course-kit.js` (`DATA-010`, `REV-P2-06`)** :
   - `course-kit.js:1095` enveloppe chaque élément de `ch.method` dans `<li>` à l’intérieur d’un `<ol>`, alors que **30 cours** (9 B2 + 21 B3) préfixent déjà leurs chaînes `method` par `"1. "`, `"2. "`, produisant `1. 1. ...` à l’écran.
   - `course-kit.js:972-1047` (`bands()`) tronque silencieusement ou complète artificiellement les listes `notions` (sur **153 chapitres**) et `mastery`/`pitfalls` (sur **132 chapitres**), et n’interprète pas les backticks Markdown `` `...` `` dans `method`/`pitfalls` (`b3-document-technique/chapitres/chapitre5.html:503`, **`REV-P2-06`**).
   - `course-kit.js:1060` utilise `ch.lockLabel || 'Réservé B1 et plus'` au lieu de dériver le niveau depuis `course.level`, affichant `Réservé B1 et plus` sur les chapitres 2 à 6 de **3 cours Bachelor 3** (`b3-sql`, `b3-veille`, `b3-windows-server`).
