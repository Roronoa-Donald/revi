# Catalogue des Dysfonctionnements Fonctionnels Reproduits (`quality_assurance/FUNCTIONAL_ISSUES.md`)

> [!IMPORTANT]
> **Périmètre audité** : Dysfonctionnements applicatifs de bout en bout reproduits par requêtes HTTP directes (`Fastify inject` / `fetch`), exécution de scripts Node.js sur les moteurs du dépôt et navigation automatisée sous **Chromium Headless**.
> **Constats consolidés de Niveau 3** : `ARCH-002`, `ARCH-003`, `SEC-001`, `SEC-002`, `DATA-001`, `MON-004`, `EVAL-010`, `PED-019`, `PED-021`, `EXO-006`, `QA-001`, `QA-008` à `QA-011`.

---

## 1. Dysfonctionnements Bloquants Reproduits en Conditions Réelles (P0)

### 1.1 Contournement d'authentification des chapitres payants de `Cyber securite B2` par encodage URL `%20` (`SEC-001` — CRITIQUE, CONFIRMÉ)

- **Scénario reproduit** : Un visiteur non authentifié (sans cookie `auth_token`) demande `GET /Cyber%20securite%20B2/chapitres/chapitre2.html` (c'est-à-dire l'URL exacte que tous les navigateurs envoient lorsqu'on clique sur un lien dans `/Cyber securite B2/`).
- **Comportement attendu** : Redirection `302` vers `/_auth/activate.html` (chapitres 2 à 6 protégés).
- **Comportement observé** : Le serveur retourne **`HTTP 200 OK`** avec le contenu complet du chapitre payant !
- **Cause racine** : Dans [server.js:158](file:///home/rd/Desktop/proba/server.js#L158) (et [middleware.js:116](file:///home/rd/Desktop/proba/middleware.js#L116)), `checkProtectedContent(pathname)` est appelé **avant** `decodeURIComponent(pathname)` (`server.js:196`). `getCourseFromPath('/Cyber%20securite%20B2/chapitres/chapitre2.html')` extrait `'Cyber%20securite%20B2'`, qui ne correspond pas à la clé `'Cyber securite B2'` de `COURSES` ([server/middleware/access-control.js:28](file:///home/rd/Desktop/proba/server/middleware/access-control.js#L28)), puis `server.js:196` décode `%20` en espace et sert le fichier depuis le disque.

### 1.2 Inaccessibilité de 100 % des cours B3 (`23` cours) pour les détenteurs d'une clé B3 sur Vercel Edge (`ARCH-003` — CRITIQUE, CONFIRMÉ)

- **Scénario reproduit** : Un étudiant authentifié avec une clé de niveau `b3` (`payload.class = 'b3'`) accède à `/b3-algo/chapitres/chapitre2.html` via le middleware Edge Vercel ([middleware.js:230-241](file:///home/rd/Desktop/proba/middleware.js#L230-L241)).
- **Comportement observé** : L'étudiant B3 est **bloqué et redirigé vers `/_auth/activate.html`** !
- **Cause racine** : La table de hiérarchie des niveaux dans [middleware.js:231](file:///home/rd/Desktop/proba/middleware.js#L231) (`const rank = { b1: 1, b2: 2, both: 3 };`) a oublié la clé **`b3: 3`** (présente dans [server/middleware/access-control.js:115](file:///home/rd/Desktop/proba/server/middleware/access-control.js#L115)). Pour un utilisateur `b3`, `rank['b3']` vaut `undefined` (`0`), qui est strictement inférieur à `requiredRank` (`3`).

### 1.3 Absence de `35` cours sur `71` (`49,3 %`) et de `local-runner.js` dans le build `dist/` (`ARCH-002` — CRITIQUE, CONFIRMÉ)

- **Scénario reproduit** : Inspection du répertoire `/home/rd/Desktop/proba/dist/` généré par [scripts/build.js](file:///home/rd/Desktop/proba/scripts/build.js).
- **Comportement observé** :
  1. **12 cours B2** (`api-rest-flask`, `erp-si`, `ingenierie-besoin`, `masterclass-apprendre`, `Cyber securite B2`, `sql`, `csharp`, `ccna`, `uml`, `uiux`, `docker`, `infographie`) et **les 23 cours B3 (`b3-*`)** sont absents de `COURSE_DIRS` dans [scripts/build.js:17-60](file:///home/rd/Desktop/proba/scripts/build.js#L17-L60) $\to$ **404 Not Found** en déploiement statique.
  2. Le sous-dossier `assets/js/` (contenant `code-lab.js`, `local-runner.js`, `pseudo-code-engine.js`) n'est **pas copié** dans `dist/assets/` ([scripts/build.js:109-125](file:///home/rd/Desktop/proba/scripts/build.js#L109-L125) ne copie que `css`, `img`, `vendor`), cassant 100 % des labs de code dans `dist/`.

### 1.4 Erreurs JavaScript `SyntaxError` au chargement de 4 pages de `b1-prog-web` et `react` (`PED-021` / `REV-P1-03` — ÉLEVÉE, PARTIELLEMENT CONFIRMÉ)

- **Scénario reproduit** : Chargement sous Chromium Headless de :
  1. [b1-prog-web/atelier.html:85-86](file:///home/rd/Desktop/proba/b1-prog-web/atelier.html#L85-L86)
  2. [b1-prog-web/chapitres/formules.html:216-217](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/formules.html#L216-L217)
  3. [b1-prog-web/exercices/exercices.html:143-144](file:///home/rd/Desktop/proba/b1-prog-web/exercices/exercices.html#L143-L144)
  4. [react/atelier.html:79-80](file:///home/rd/Desktop/proba/react/atelier.html#L79-L80)
- **Comportement observé** : Un saut de ligne physique non échappé à l'intérieur du littéral de chaîne `.split("\n")` (ou `.split('\n')`) coupe l'instruction JS sur deux lignes, déclenchant `SyntaxError: Invalid or unexpected token`.

### 1.5 Troncature de `48 / 272` questions d'examen B1 servies par `/api/qcm/:course` (`DATA-001` / `PED-013` — CRITIQUE, CONFIRMÉ)

- **Scénario reproduit** : Appel à `extractExamQuiz` ([server/routes/qcm.js:120-136](file:///home/rd/Desktop/proba/server/routes/qcm.js#L120-L136)) sur les 28 cours dotés d'une banque d'examen serveur.
- **Comportement observé** : Sur **12 cours B1**, **48 questions sur 272 (17,6 %)** voient leur énoncé, leurs options ou leur explication coupés net au premier `\'` (ex. `"Qu'est-ce qu'un..."` devient `"Qu"`).

### 1.6 Blocage de `stdin` par `input_data="$(cat)"` dans `54 / 108` exercices `shell` (`EXO-006` / `REV-P2-01` — CRITIQUE, CONFIRMÉ)

- **Scénario reproduit** : Dans les 54 exercices `shell` de `docker` (18), `b3-github` (18) et `b3-linux` (18), le `starter` fourni commence par :
  ```bash
  #!/usr/bin/env bash
  input_data="$(cat)"
  # Écrivez votre traitement Bash ci-dessous
  ```
- **Comportement observé** : La commande `$(cat)` consomme et vide intégralement le flux standard `stdin` dès la ligne 2. Lorsque l'étudiant écrit ensuite un pipeline Bash standard (`while read ...`, `awk '...'`, `grep ...`, `cut ...`) comme enseigné dans le cours sans passer par `echo "$input_data" | ...`, son script lit un `stdin` vide et échoue sur 100 % des tests.

---

## 2. Autres Dysfonctionnements Fonctionnels Confirmés (`QA-008` à `QA-011`)

| ID Canonique | Ancien ID | Dysfonctionnement fonctionnel | Gravité | Statut Niveau 3 | Localisation |
|---|---|---|---|---|---|
| **`QA-008`** | `QA-008` | **Message trompeur de `scripts/generate-code-labs.js --check`** : affiche `All 34 course code labs are in sync` alors qu'il vérifie **69** cours. | **FAIBLE** | **CONFIRMÉ** | [scripts/generate-code-labs.js:244](file:///home/rd/Desktop/proba/scripts/generate-code-labs.js#L244) |
| **`QA-009`** | `QA-009` | **Smoke test `scripts/smoke-code-lab.js` partiel** : ne teste qu'un sous-ensemble historique de cours et n'inspecte ni `Cyber securite B2`, ni les erreurs console sur `atelier.html` de `b1-prog-web` / `react`. | **MOYENNE** | **CONFIRMÉ** | [scripts/smoke-code-lab.js](file:///home/rd/Desktop/proba/scripts/smoke-code-lab.js) |
| **`QA-010`** | `QA-010` | ** Fuite de fichiers sources bruts et d'archives en production HTTP** : tout visiteur peut télécharger les `.pdf`, `.pptx`, `.docx`, `.py` et photos WhatsApp présents dans les dossiers B2 (`rd_winserver`, `uiux`, `sql/modules/`, etc.) car `server.js` sert tous les fichiers non-HTML du dossier de cours sans filtre d'extension. | **ÉLEVÉE** | **CONFIRMÉ** | [server.js:195-245](file:///home/rd/Desktop/proba/server.js#L195-L245), `SRC-023` |
| **`QA-011`** | `QA-011` | **Discordance entre `AGENTS.md` et `scripts/build.js` sur `epreuves/`** : `AGENTS.md` indique qu'`epreuves/` est absent de `COURSE_DIRS`, alors que `'epreuves'` figure à la ligne 48 de `scripts/build.js` (tandis que 35 autres cours B2/B3 y manquent réellement). | **FAIBLE** | **CONFIRMÉ** | [scripts/build.js:48](file:///home/rd/Desktop/proba/scripts/build.js#L48), `SRC-036` |
