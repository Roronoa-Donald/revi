# Méthodologie Multi-Agents à 3 Niveaux et Périmètre de Couverture (`01_METHODOLOGY_AND_SCOPE.md`)

> [!IMPORTANT]
> **Conformité aux Sections 2, 3, 4, 11, 12 et 15 du Cahier des Charges** : Ce document décrit le protocole d'audit multi-agents à 3 niveaux hiérarchiques indépendants (**Niveau 1 : `Executors` $\to$ Niveau 2 : `Reviewers` & `Second Reviewers` $\to$ Niveau 3 : `Validators`**), les garanties d'intégrité en lecture seule et la matrice de couverture à 100 % du dépôt `/home/rd/Desktop/proba` et de ses archives `/home/rd/Desktop/proba_archives_raw/`.

---

## 1. Architecture Multi-Agents Réelle à 3 Niveaux Hiérarchiques (`40` Sous-Agents Mobilisés)

Conformément à la Section 3 (*« Tu dois utiliser les capacités réelles de création de sous-agents disponibles dans ton environnement. Ne simule pas une équipe en rédigeant plusieurs points de vue dans une seule réponse »*), l'audit a été exécuté par **40 instances de sous-agents spécialisés** réparties en trois niveaux indépendants :

```mermaid
flowchart TD
    subgraph T1["NIVEAU 1 — EXECUTORS (28 Sous-Agents : Exploration & Constats Initiaux)"]
        E_Clusters["18 Sous-Agents 'executor_pedagogy' (Clusters 1 à 18b)<br/>Audit individuel des 71 cours (24 B1, 24 B2, 23 B3)<br/>→ 426 rapports granulaires courses/<slug>/*.md"]
        E_Tech["6 Sous-Agents 'executor_tech' (Pôles Techniques)<br/>• Executor A : Architecture, Backend, Frontend & Sécurité (17 constats)<br/>• Executor D : Monaco Editor, Langages & Exécuteurs (15 constats)<br/>• Executor E : Moteur d'Évaluation, Correction & QCM (20 constats)<br/>• Executor F : Expérience Utilisateur, UI, Mobile & A11y (20 constats)<br/>• Executor H : Assurance Qualité & Exécution des Tests (11 constats)<br/>• Executor I : Modèle de Données & Pipeline de Contenu (12 constats)"]
        E_Ped["4 Sous-Agents 'executor_pedagogy' (Synthèses Transverses)<br/>• Executor B : Pédagogie Globale B1/B2/B3, QCM & Flashcards (21 constats)<br/>• Executor C : Corpus des 1 268 Exercices & Alignement Langage (25 constats)<br/>• Executor G1 : Supports Sources Officiels B1 & B2 (24 constats)<br/>• Executor G2 : Supports Sources Officiels B3 & Épreuves (14 constats)"]
    end

    subgraph T2["NIVEAU 2 — REVIEWERS & SECOND REVIEWERS (7 Sous-Agents : Contre-Expertise & Arbitrage)"]
        R_Tech["3 Reviewers Techniques Indépendants ('reviewer')<br/>• Reviewer T1 (Arch, Sécurité, Pipeline) : 29 constats audités + 6 REV-T1-*<br/>• Reviewer T2 (Monaco & Évaluation) : 35 constats audités + 7 REV-T2-*<br/>• Reviewer T3 (UX/UI & QA) : 31 constats audités + 6 REV-T3-*"]
        R_Ped["2 Reviewers Pédagogiques Indépendants ('reviewer')<br/>• Reviewer P1 (B1/B2, QCM/Flashcards, Sources B1/B2) : 48 cours + 8 REV-P1-*<br/>• Reviewer P2 (B3, 1 268 Exercices, Sources B3) : 23 cours + 6 REV-P2-*"]
        R_Sec["2 Second Reviewers Contradictoires ('reviewer' — Niveau 2-bis)<br/>• Second Reviewer S1-Tech : Contre-vérification sur pièces des divergences techniques<br/>• Second Reviewer S2-Pédagogie : Arbitrage des 17 litiges pédagogiques & réfutation des faux positifs"]
        R_Tech --> R_Sec
        R_Ped --> R_Sec
    end

    subgraph T3["NIVEAU 3 — VALIDATORS (2 Sous-Agents : Confirmation Définitive & Grand Livre)"]
        V1["Validator V1-Tech ('validator')<br/>10 sondes directes V1-01..10 sur le dépôt<br/>114 constats bruts → 99 IDs canoniques (ARCH, SEC, DATA, MON, EVAL, UX, QA)"]
        V2["Validator V2-Pédagogie ('validator')<br/>6 sondes directes V2-01..06 sur le dépôt<br/>98 constats bruts → 89 IDs canoniques (PED, EXO, LANG, SRC)"]
    end

    E_Clusters --> R_Ped
    E_Ped --> R_Ped
    E_Tech --> R_Tech
    R_Sec --> V1
    R_Sec --> V2
```

### 1.1 Valeur ajoutée démontrée de la contre-expertise à 3 niveaux
L'indépendance entre les trois niveaux n'a pas été une simple formalité :
1. **Découverte de `33` constats majeurs au Niveau 2 (`REV-T1/T2/T3/P1/P2-*`)** qui avaient échappé au Niveau 1, dont :
   - Le bypass critique du quota IP anonyme sur `/api/execute` et l'usage du cookie `preparation_token` (365 jours sans `jti`) pour contourner la révocation en base (`SEC-010`, `SEC-003`) ;
   - L'exposition du code source `GET /api/index.js` en HTTP 200 sous `server.js` (`SEC-011`) et la XSS stockée dans le dashboard administrateur (`SEC-012`) ;
   - Le crash **HTTP 500** de `/api/qcm/verify` et `/api/qcm/submit` sur `questionIndex` flottant ou `answers: [null]` (`EVAL-017`) ;
   - La rupture totale du CSS de `Cyber securite B2` due aux espaces non échappés dans `--Cyber securite B2` (`PED-019` / `REV-P1-01`) ;
   - L'extension du piège `input_data="$(cat)"` de 18 à **54 / 108 exercices `shell`** (`EXO-006` / `REV-P2-01`) et des énoncés mutilés de 42 à **67 exercices sur 18 cours** (`EXO-011` / `REV-P2-02`).
2. **Interception et réfutation des faux positifs (Zéro complaisance, zéro fausse alerte)** :
   - Le Niveau 2 (`Reviewer P1`, `Reviewer P2`) et le Niveau 2-bis (`Second Reviewer S2`) ont détecté et corrigé deux artefacts d'un script préparatoire de Niveau 1 (`build_briefings.js` qui ignorait `c.quiz`/`answer` sur 7 cours des Clusters 12 & 14 et tronquait l'aperçu `lead` à 120 caractères), ont réfuté la fausse accusation d'« hallucination » contre la **RFC 9846** (juillet 2026, IETF TLS 1.3) dans `b3-cryptographie` (`PED-004`), et ont prouvé pages à l'appui (**pp. 1, 3, 4, 9, 24–25**) que Prometheus, Grafana et ELK figuraient bien dans le PDF officiel de `b3-supervision` (`SRC-033`).
   - Inversement, le Niveau 2-bis (`Second Reviewer S2`) et le Niveau 3 (`Validator V2`) ont réfuté deux faux positifs émis par les Reviewers P1 et P2 eux-mêmes : `REV-P1-06` (`PED-024`, qui confondait le test de casse Python `ok = false` vs `ok = False` avec un doublon typographique) et `REV-P2-04` (`PED-025`, où `escapeUnknownTags` dans `course-kit.js:939-947` échappait parfaitement `<PID>` en `&lt;PID&gt;`).

---

## 2. Respect Strict de la Règle d'Intégrité (Lecture Seule — Section 2)

Pendant toute la durée de l'audit :
- **Aucune modification** n'a été apportée aux fichiers de cours, aux catalogues d'exercices, aux feuilles CSS, aux scripts client/serveur, aux configurations, au dossier `dist/` ni à la base de données.
- `git status --short` sur `/home/rd/Desktop/proba` a été vérifié avant, pendant et après chaque vague : les seuls ajouts dans `/home/rd/Desktop/proba` sont le dossier d'audit `/home/rd/Desktop/proba/AUDIT_PLATFORM/` et son archive finale `/home/rd/Desktop/proba/AUDIT_COMPLET_PLATEFORME_PEDAGOGIQUE.zip`.
- Aucun secret, mot de passe, clé JWT ou jeton API issu de `.env` n'est reproduit dans les rapports.

---

## 3. Matrice de Couverture de l'Audit (Section 15)

| Périmètre du Dépôt & des Archives | Volume Total Existant | Volume Audité & Vérifié | Taux de Couverture | Preuve & Livrable de Référence |
|---|---:|---:|---:|---|
| **Cours inscrits au registre (`server/courses.js`)** | **71 cours** (`24 B1 + 24 B2 + 23 B3`) | **71 cours** (`426` rapports individuels `6 × 71`) | **100,0 %** | [courses/COURSES_INVENTORY.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/courses/COURSES_INVENTORY.md), [courses/COURSE_STATUS_MATRIX.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/courses/COURSE_STATUS_MATRIX.md) |
| **Chapitres et pages pédagogiques HTML** | **524 chapitres** (**900+ pages HTML** actives) | **524 chapitres** (**900+ pages HTML**) | **100,0 %** | `courses/<slug>/LESSON_BY_LESSON_AUDIT.md` (71 fichiers) |
| **Exercices des catalogues (`server/exercises/`)** | **1 268 exercices** (**5 755 tests** sur 69 catalogues) | **1 268 exercices** (**5 755 tests** inspectés, **4 074 tests `analyse`** passés au banc d'essai) | **100,0 %** | [exercises/EXERCISE_BY_EXERCISE_INDEX.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/exercises/EXERCISE_BY_EXERCISE_INDEX.md) (1 288 lignes) |
| **Activités des modules spéciaux (`preparation-web` + `epreuves`)** | **20 activités** (`12` projets Web + `8` épreuves B2) | **20 activités** | **100,0 %** | `courses/preparation-web/*.md`, `courses/epreuves/*.md`, `EXO-010` |
| **QCM de chapitres (JS & DOM HTML) + Examens serveur** | **3 199 QCM JS / 3 209 HTML** + **23 `epreuves`** + **272 QCM examen serveur** + **200 `qcm-100.html`** | **100 % des 3 704 items QCM** (calcul du biais de longueur, distribution `[A,B,C,D]` et AST vs regex `qcm.js`) | **100,0 %** | [evaluation/QCM_AND_QUIZ_AUDIT.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evaluation/QCM_AND_QUIZ_AUDIT.md) |
| **Flashcards interactives (`cartes.html`)** | **2 597 flashcards** (69 cours) | **2 597 flashcards** | **100,0 %** | [pedagogy/LEARNING_AND_MEMORY.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/pedagogy/LEARNING_AND_MEMORY.md), `PED-010` |
| **Fichiers du dépôt actif (hors `dist/node_modules/.git`)** | **6 190 fichiers** (**315,73 Mo**) + `dist/` (**1 472 fichiers**, 48,76 Mo) | **6 190 fichiers** + **1 472 fichiers `dist/`** cartographiés | **100,0 %** | [02_REPOSITORY_MAP.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/02_REPOSITORY_MAP.md) |
| **Archives de supports sources (`/home/rd/Desktop/proba_archives_raw/`)** | **10 487 fichiers** (`cours B1 IT/`, `COURS_B3/`, `old_exam/`, `droitb2/`, `cours windows/`, `administration machine virtuel/`) | **100 % des supports de cours indexés et confrontés** aux 71 cours (15 cours sans archive documentés dans `UNVERIFIED_AREAS.md`) | **100,0 %** *(des archives disponibles)* | [courses/SOURCE_DOCUMENTS_INVENTORY.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/courses/SOURCE_DOCUMENTS_INVENTORY.md), `courses/<slug>/SOURCE_DOCUMENT_ALIGNMENT.md` |
| **Routes API Fastify, Middleware Edge & Moteurs JS/WASM** | **100 % des routes `server/routes/*.js`**, `server.js`, `middleware.js`, `code-lab.js`, `engines/*` | **100 % audités** par lecture de code + tests `fastify.inject` + Chromium Headless | **100,0 %** | [03_FUNCTIONAL_ARCHITECTURE.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/03_FUNCTIONAL_ARCHITECTURE.md), `architecture/*.md`, `monaco/*.md` |
