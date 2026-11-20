# Audit d’Architecture — Authentification, Contrôle d’Accès, Quotas et Sécurité (`AUTH_AND_SECURITY_AUDIT`)

> **Navigation** : [← README Principal](../README.md) · [Vue d’ensemble Architecture](ARCHITECTURE_OVERVIEW.md) · [Audit Frontend](FRONTEND_AUDIT.md) · [Audit Backend & API](BACKEND_AUDIT.md) · [Modèle de Données & Stockage](DATA_MODEL_AUDIT.md) · [Pipeline de Contenu](CONTENT_PIPELINE_AUDIT.md) · **Authentification & Sécurité**

---

## 1. Synthèse de la Posture de Sécurité (Validée Niveau 3 — `V1-Tech`)

L’audit de sécurité et de contrôle d’accès a identifié et confirmé **12 constats canoniques de sécurité (`SEC-001` à `SEC-012`)**, dont **3 de gravité CRITIQUE**, **8 de gravité ÉLEVÉE** et **1 de gravité MOYENNE**, tous vérifiés sur le code source et reproduits par sondes `fastify.inject` ou requêtes HTTP locales (`V1-07`, `V1-09` dans `val_tech.md`) sans exposer aucun secret.

> [!CAUTION]
> **Trois vulnérabilités critiques (P0) compromettent directement le modèle économique et l’intégrité des évaluations :**
> 1. **`SEC-010` (`REV-T1-01` / `EVAL-E11`)** : Exécution de code multi-langages et consommation IA OpenRouter/DeepSeek **100 % gratuites et illimitées** (bypass total du quota IP anonyme sur `/api/execute` et `/api/code-help` via `chapter: 1` sans `exerciseId`, et bypass total de l’abonnement pour tout compte gratuit en omettant `courseId` et `chapter`).
> 2. **`SEC-002` (`SEC-E02`)** : Activation d’abonnement FedaPay sur `/api/fedapay/check-status` **sans verrou atomique `claimTxAtomic()` ni vérification du montant, de la devise ou de la référence marchand**, et sur `/api/fedapay/recover` (branche `!payment`) sans contrôle du montant.
> 3. **`SEC-001` (`SEC-E01`)** : Absence totale de vérification de session en base (`jti`), de statut de compte (`is_active`), de niveau (`B1/B2/B3`) et d’abonnement sur `/api/progress*`, doublée d’une **injection directe de scores d’examens (`passed: true`) et de boîtes Leitner** via `POST /api/progress/sync`, et d’un contournement de 365 jours via le cookie `preparation_token` signé avec le même `JWT_SECRET` sans `jti`.

---

## 2. Table Récapitulative des 12 Constats de Sécurité Validés (`SEC-001` à `SEC-012`)

| ID Canonique | Anciens IDs | Titre du constat | Gravité | Statut Niveau 3 | Preuve & Reproduction V1-Tech (`fichier:ligne`) |
|---|---|---|---|---|---|
| **`SEC-001`** | `SEC-E01` | Bypass de révocation, désactivation, niveau et abonnement sur `/api/progress*` (`requireUser` JWT seul + `preparation_token` 365j) et falsification de `box`/`score`/`passed` via `/progress/sync` | **CRITIQUE** | **CONFIRMÉ** | [`server/routes/progress.js:13,27,43,67,94,180-233`](file:///home/rd/Desktop/proba/server/routes/progress.js#L13-L233), [`server/utils/auth.js:156-163`](file:///home/rd/Desktop/proba/server/utils/auth.js#L156-L163), [`server/routes/preparation.js:64`](file:///home/rd/Desktop/proba/server/routes/preparation.js#L64) |
| **`SEC-002`** | `SEC-E02` | Validation incomplète et non atomique des transactions FedaPay (`handleCheckStatus` sans `claimTxAtomic`/`validateApprovedTransaction`, `handleRecover` `!payment`, `txCurrency`/`txRef` optionnels) | **CRITIQUE** | **CONFIRMÉ** | [`server/routes/fedapay.js:623-631,721-740`](file:///home/rd/Desktop/proba/server/routes/fedapay.js#L623-L740), [`server/services/fedapay.js:196,205-215`](file:///home/rd/Desktop/proba/server/services/fedapay.js#L196-L215) |
| **`SEC-003`** | `SEC-E03` | Contournement abonnement/niveau sur `/api/ai-chat` via `context.chapter = '1'`, bypass DB via `preparation_token` sans `jti`, `db.isConfigured` mort dans `catch`, et SSE sans `reply.hijack()` | **ÉLEVÉE** | **PARTIELLEMENT CONFIRMÉ** | [`server/routes/ai-chat.js:128-164,190-207,237-257`](file:///home/rd/Desktop/proba/server/routes/ai-chat.js#L128-L257), [`server/routes/preparation.js:64`](file:///home/rd/Desktop/proba/server/routes/preparation.js#L64) |
| **`SEC-004`** | `SEC-E04` | Fuite publique de `9` `.pptx` et `1` `.md` dans `dist/` Vercel, exposition des banques `quiz-chapitre*.js` et `preparation-quiz.json` sous `assets/`, et denylist `server.js` incomplète | **ÉLEVÉE** | **CONFIRMÉ** | [`scripts/build.js:72-74`](file:///home/rd/Desktop/proba/scripts/build.js#L72-L74), [`middleware.js:206,210,219`](file:///home/rd/Desktop/proba/middleware.js#L206-L219), [`server.js:28-42`](file:///home/rd/Desktop/proba/server.js#L28-L42) |
| **`SEC-005`** | `SEC-E05` | Injection d’en-tête `Host` / `X-Forwarded-Host` dans le lien e-mail `forgot-password` (`trustProxy: true`, `BASE_URL` absent) et `${resetUrl}` non échappé | **ÉLEVÉE** | **CONFIRMÉ** | [`server/app.js:13`](file:///home/rd/Desktop/proba/server/app.js#L13), [`server/routes/auth.js:413`](file:///home/rd/Desktop/proba/server/routes/auth.js#L413), [`server/mailer.js:83`](file:///home/rd/Desktop/proba/server/mailer.js#L83) |
| **`SEC-006`** | `SEC-E06` | Exécution anonyme arbitraire dans n’importe quel langage Piston sur `POST /api/execute` avec un `exerciseId` de chapitre 1 (`body.language !== exercise.language`) | **ÉLEVÉE** | **CONFIRMÉ** | [`server/routes/execute.js:77-93`](file:///home/rd/Desktop/proba/server/routes/execute.js#L77-L93) |
| **`SEC-007`** | `SEC-E07`, `EVAL-E10` | Fuite complète des corrigés d’examen QCM par sessions parallèles/successives (`S1`/`S2`), purge prématurée de `memActiveExamByUserCourse` et repli RAM silencieux | **ÉLEVÉE** | **CONFIRMÉ** | [`server/routes/qcm.js:165-221,519-564`](file:///home/rd/Desktop/proba/server/routes/qcm.js#L165-L564), [`server/db.js:1355-1476`](file:///home/rd/Desktop/proba/server/db.js#L1355-L1476) |
| **`SEC-008`** | `SEC-E08`, `REV-T1-03` | Absence de contrôle du niveau B2 sur `preparation-web` API et falsification client des scores quiz (`/quiz`), du déblocage solution (`attempts: 2` sur `/solution`) et des XP projet (`/validate`) | **ÉLEVÉE** | **CONFIRMÉ** | [`server/routes/preparation.js:30-61,473-477,513-516,545-562`](file:///home/rd/Desktop/proba/server/routes/preparation.js#L30-L562) |
| **`SEC-009`** | `SEC-E09` | SSRF administrateur via `baseUrl` libre (`aiPool`), routes `GET /api/admin/courses*` publiques sans session admin, et `COOKIE_DOMAIN` brut | **MOYENNE** | **PARTIELLEMENT CONFIRMÉ** | [`server/routes/admin.js:43,100,120,128,481-497,541-563`](file:///home/rd/Desktop/proba/server/routes/admin.js#L43-L563), [`server/services/ai-pool/index.js:321-348,506-529`](file:///home/rd/Desktop/proba/server/services/ai-pool/index.js#L321-L529) |
| **`SEC-010`** | `REV-T1-01`, `EVAL-E11` | Bypass total du quota IP anonyme sur `/api/execute` (`courseId` + `chapter: 1` sans `exerciseId`), IA anonyme illimitée sur `/api/code-help` ch.1, et exécution/IA gratuites tous cours via omission de `courseId`/`chapter` (`requiresSub === false`) | **CRITIQUE** | **CONFIRMÉ** | Reproduit par `fastify.inject` (`17/17` HTTP 200 anonymes ; `200 OK` sans abonnement) — [`server/routes/execute.js:77-106,120-124`](file:///home/rd/Desktop/proba/server/routes/execute.js#L77-L124), [`server/utils/auth.js:122-151`](file:///home/rd/Desktop/proba/server/utils/auth.js#L122-L151), [`server/routes/exercises.js:518-529`](file:///home/rd/Desktop/proba/server/routes/exercises.js#L518-L529) |
| **`SEC-011`** | `REV-T1-02` | Absence de `Content-Security-Policy` et `Strict-Transport-Security` dans `vercel.json`, cache `public, immutable` sur quiz exposés, et code source `GET /api/index.js` servi en 200 OK par `server.js` | **ÉLEVÉE** | **CONFIRMÉ** | Reproduit sur `server.js` (`GET /api/index.js` $\to$ `200 application/javascript`) — [`vercel.json:21-56`](file:///home/rd/Desktop/proba/vercel.json#L21-L56), [`server.js:28-56`](file:///home/rd/Desktop/proba/server.js#L28-L56) |
| **`SEC-012`** | `REV-T1-04` | XSS stockée dans l’interface administrateur (`public/admin/dashboard.html`) par injection de `esc(u.email)` / `esc(k.label)` (`&#039;`) dans des attributs JS inline `onclick="..."` avec CSP `'unsafe-inline'` | **ÉLEVÉE** | **CONFIRMÉ** | [`public/admin/dashboard.html:442-446,520-527,922`](file:///home/rd/Desktop/proba/public/admin/dashboard.html#L442-L527), [`server/routes/auth.js:31-33`](file:///home/rd/Desktop/proba/server/routes/auth.js#L31-L33), [`server/app.js:44-70`](file:///home/rd/Desktop/proba/server/app.js#L44-L70) |

---

## 3. Mécanisme Détaillé des 3 Failles d’Authentification et de Quota les Plus Graves

### 3.1 Comment `preparation_token` (365 jours, sans `jti`) contourne la révocation sur `/api/ai-chat` et `/api/progress*` (`SEC-001`, `SEC-003`)
1. Dans [`server/routes/preparation.js:64`](file:///home/rd/Desktop/proba/server/routes/preparation.js#L64), lors du déverrouillage de la section Preparation Web, le serveur signe un JWT avec le **même secret `process.env.JWT_SECRET`** que les jetons d’authentification principaux :
   ```javascript
   const prepToken = jwt.sign(
     { prepWeb: true, userId: user.id, passwordVersion: getPreparationPasswordVersion() },
     process.env.JWT_SECRET,
     { expiresIn: '365d' }
   );
   ```
2. Ce jeton possède un `userId` valide, une durée de vie de **365 jours**, mais **aucun champ `jti`**.
3. Lorsqu’il est envoyé comme cookie `auth_token` ou en-tête `Authorization: Bearer` :
   - Sur [`server/routes/ai-chat.js:121-164`](file:///home/rd/Desktop/proba/server/routes/ai-chat.js#L121-L164), `jwt.verify(token, process.env.JWT_SECRET)` réussit, puis `if (decoded && decoded.jti)` (`:128`) vaut `false` : **toute la vérification PostgreSQL (`getSessionByJti`, `getUserById`, `is_active`, `subscribed_until`, `level`) est sautée** même lorsque `DATABASE_URL` est configuré ! En combinant cela avec `context: { chapter: '1' }` (`:193`), l’utilisateur consomme l’IA pendant 1 an après l’expiration de son abonnement ou la révocation de sa session.
   - Sur [`server/routes/progress.js`](file:///home/rd/Desktop/proba/server/routes/progress.js), [`requireUser`](file:///home/rd/Desktop/proba/server/utils/auth.js#L156-L163) vérifie uniquement `jwt.verify()` et la présence de `decoded.userId` : le `preparation_token` donne accès en lecture/écriture à toute l’API `/api/progress*` pendant 365 jours.

### 3.2 Comment le quota d’exécution anonyme et l’abonnement payant sont contournés sur `/api/execute` et `/api/code-help` (`SEC-010` / `REV-T1-01`)
1. **Bypass du quota IP anonyme (`15/heure`) sur `POST /api/execute` ([`server/routes/execute.js:77-124`](file:///home/rd/Desktop/proba/server/routes/execute.js#L77-L124))** :
   - Le contrôle `checkAnonIpQuota(anonIp)` n’est exécuté que dans la branche `if (exerciseId)` (`:86`).
   - Si un visiteur anonyme envoie `{ courseId: 'b1-python', chapter: 1, language: 'python', code: '...' }` **sans `exerciseId`**, le code entre dans la branche `else` (`:100-106`) et exécute :
     ```javascript
     user = await requireCourseAccess(request, reply, courseId, { chapter });
     if (!user) return;
     ```
   - Or, pour le Chapitre 1 gratuit en anonyme, [`requireCourseAccess`](file:///home/rd/Desktop/proba/server/utils/auth.js#L135-L139) retourne l’objet **`{ free: true, user: null }`**.
   - Comme cet objet est **truthy** (`Boolean({ free: true, user: null }) === true`), la ligne `121` (`if (!user) { consumeAnonIpQuota(anonIp); }`) n’est **jamais exécutée**, et la ligne `108` (`quotaKey(user, request)`) lit `user.userId` qui vaut `undefined`, retombant sur un quota IP journalier non persisté !
2. **Bypass de l’abonnement pour tout compte gratuit connecté (`server/utils/auth.js:141`)** :
   - Dans `requireCourseAccess`, la condition exigeant un abonnement s’écrit :
     ```javascript
     const requiresSub = !isFreeChapter && (chapter != null || courseId === 'epreuves' || courseId === 'preparation-web');
     ```
   - Si un utilisateur connecté avec un compte gratuit (`subscribed: false`) appelle `POST /api/execute` ou `POST /api/code-help` **en omettant `courseId` et `chapter`** (ou en passant un `courseId` avec `chapter: null`), `requiresSub` vaut **`false`** ! L’utilisateur obtient un accès illimité au serveur d’exécution Piston et au tuteur IA sans abonnement.
