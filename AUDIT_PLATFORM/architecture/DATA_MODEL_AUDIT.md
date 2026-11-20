# Audit d’Architecture — Modèle de Données, Stockage PostgreSQL et Persistance (`DATA_MODEL_AUDIT`)

> **Navigation** : [← README Principal](../README.md) · [Vue d’ensemble Architecture](ARCHITECTURE_OVERVIEW.md) · [Audit Frontend](FRONTEND_AUDIT.md) · [Audit Backend & API](BACKEND_AUDIT.md) · **Modèle de Données & Stockage** · [Pipeline de Contenu](CONTENT_PIPELINE_AUDIT.md) · [Authentification & Sécurité](AUTH_AND_SECURITY_AUDIT.md)

---

## 1. Architecture de Stockage PostgreSQL et Repli Mémoire (`server/db.js`)

Le module [`server/db.js`](file:///home/rd/Desktop/proba/server/db.js) (1 829 lignes) concentre la connexion PostgreSQL (`pg.Pool`), la création et la migration automatique du schéma SQL au démarrage (`initDatabase()`), plus de 60 fonctions d’accès aux données, ainsi qu’un **système complet de tables simulées en mémoire vive (`mem*`)** destiné aux tests locaux et au fonctionnement dégradé sans base de données.

### 1.1 Schéma des Tables PostgreSQL (`server/db.js:65-430`)

| Table PostgreSQL | Clé primaire / Contraintes | Rôle fonctionnel | Anomalies de modèle ou d’usage validées (Niveau 3) |
|---|---|---|---|
| `users` | `id SERIAL PRIMARY KEY`, `email UNIQUE` | Comptes apprenants (`level` B1/B2/B3, `subscribed_until`, `is_active`, `password_hash`) | Création d’utilisateur via l’admin sans champ `level` explicite (`ARCH-008`) ; validation d’email autorisant `'` (`SEC-012`). |
| `activation_keys` | `id SERIAL PRIMARY KEY`, `key_value UNIQUE` | Clés d’activation par promotion (`class_name`, `duration_days`, `is_used`, `label`) | Champ `label` injecté dans `onclick="..."` sans échappement JS dans `dashboard.html` (`SEC-012`). |
| `sessions` | `id SERIAL PRIMARY KEY`, `jti UNIQUE` | Sessions JWT actives (`user_id`, `is_valid`, `last_verified`, `expires_at`) | `UPDATE sessions SET last_verified = CURRENT_TIMESTAMP` exécuté sans throttling à chaque `/api/verify` (×2–3/page) et sur `preparation.js:50` (`ARCH-006`) ; ignorée par `requireUser` sur `/api/progress*` (`SEC-001`) et par `preparation_token` sans `jti` sur `/api/ai-chat` (`SEC-003`). |
| `access_logs` | `id SERIAL PRIMARY KEY` | Journal d’audit des connexions et activations | Repli silencieux en RAM si la requête échoue. |
| `password_resets` | `id SERIAL PRIMARY KEY`, `token_hash UNIQUE` | Jetons de réinitialisation de mot de passe | Lien généré avec `request.headers.host` non validé si `BASE_URL` est absent (`SEC-005`). |
| `payments` | `id SERIAL PRIMARY KEY`, `transaction_id UNIQUE` | Transactions FedaPay (`user_id`, `amount`, `currency`, `status`, `merchant_reference`) | `handleCheckStatus` et `handleRecover` (`!payment`) créditent `users.subscribed_until` sans verrou atomique `claimTxAtomic` sur `payments` (`SEC-002`). |
| `user_chapter_progress` | `UNIQUE(user_id, course_id, chapter_slug)` | Chapitres marqués comme terminés | Écrit deux fois par clic à cause du double écouteur `[data-mark-done]` (`ARCH-004`) ; aucune vérification de niveau/abonnement sur `/api/progress/chapter` (`SEC-001`). |
| `user_exercise_attempts` | `UNIQUE(user_id, course_id, exercise_id)` | Tentatives d’exercices (`attempts_count`, `passed`, `last_code`) | **Absence de colonne `failures_count` distincte de `attempts_count`** : à l’hydratation dans `exercises.js:54`, `failuresCount` reçoit `attempts_count` (confondant succès et échecs, `EVAL-008`). |
| `user_flashcard_reviews` | `UNIQUE(user_id, course_id, card_id)` | Boîtes de répétition espacée Leitner (`box` 1..5, `next_review_at`) | Falsifiable directement via `POST /api/progress/sync` qui accepte `box` et `nextReviewAt` du client (`SEC-001`). |
| `user_practice_exams` | `id SERIAL PRIMARY KEY` | Historique des résultats d’examens blancs (`score`, `total`, `passed`) | **`SEC-001` (CRITIQUE)** : `POST /api/progress/sync` (`progress.js:211-225`) permet au client d’insérer directement des lignes `passed: true, score: 20, total: 20` dans `user_practice_exams` sans passer par `/api/qcm/submit` ! |
| `qcm_exam_sessions` | `session_id TEXT PRIMARY KEY` | Sessions d’examens QCM chronométrées (`questions_json`, `submitted_at`, `answers_json`) | **`SEC-007` (ÉLEVÉE)** : Aucune contrainte empêchant un utilisateur d’ouvrir deux sessions `S1` et `S2` en parallèle sur le même cours pour lire le corrigé de `S1` et valider `S2` à 100 %. |
| `execution_quota_daily` | `PRIMARY KEY (quota_key, day_utc)` | Compteurs journaliers d’exécutions Piston/Oanor | **`ARCH-001` / `REV-T2-01` (ÉLEVÉE)** : `budget.syncFromDb()` (`budget.js:70`) qui lit cette table **n’est appelé nulle part dans le code**, et `persistQuotaIncrement()` (`:106`) est lancé en fire-and-forget sans `await`. |
| `preparation_progress` & `preparation_profiles` | `UNIQUE(user_id, project_id)` / `user_id PRIMARY KEY` | Avancement, XP, indices et quiz de `preparation-web` | **`SEC-008` (ÉLEVÉE)** : XP, `attempts` et scores de quiz alimentés par les valeurs déclarées dans le body client (`preparation.js:473-562`). |
| `ai_api_keys` & `ai_config` | `id SERIAL PRIMARY KEY` | Clés API OpenRouter/DeepSeek chiffrées (AES-256-GCM) et modèle actif | État de rotation et cooldowns conservés uniquement en RAM (`ARCH-001`) ; `baseUrl` non validé contre les adresses IP privées/locales (`SEC-009`). |

---

## 2. Défaillances Architecturales de la Couche Base de Données

### 2.1 Confusion entre « 0 ligne trouvée en PostgreSQL » et « Base de données indisponible » (`ARCH-005` — MOYENNE)
Dans plus de **12 fonctions de lecture** de [`server/db.js`](file:///home/rd/Desktop/proba/server/db.js#L1009-L1740) (notamment `getPaymentByTxId` `:1009`, `getUserProgress` `:1119-1141`, `getChapterProgress` `:1153`, `getFlashcardReviews` `:1265`, `getExamSession` `:1364-1421`, `getPreparationBootstrap` `:1494`, `getAiKeys` `:1720-1740`), le code exécute :
```javascript
const result = await pool.query('SELECT ... WHERE ...', [...]);
if (result.rows.length > 0) {
  return result.rows;
}
// Fallback silencieux vers les Maps en mémoire vive mem* !
```
- **Problème** : Lorsqu’une requête SQL légitime sur PostgreSQL réussit mais retourne **0 ligne** (par exemple un nouvel utilisateur qui n’a encore aucune progression en base, ou un `transaction_id` inexistant), `result.rows.length > 0` vaut `false` et la fonction **bascule à tort sur les structures `mem*` en mémoire vive du processus Node** !
- **Impact** : Sur un serveur mutualisé ou après des tests en mémoire dans le même processus, un utilisateur réel connecté à PostgreSQL peut recevoir des données fantômes résiduelles issues des `Map` en mémoire vive, et chaque lecture vide exécute inutilement le chemin de fallback.
- **Remédiation** : Dès que `pool` est connecté et que `pool.query(...)` ne lève pas d’exception, retourner immédiatement `result.rows` (ou `result.rows[0] || null`) sans jamais consulter `mem*`. Le repli `mem*` ne doit exister que lorsque `!pool`.

### 2.2 Migrations au démarrage sans verrou distribué, `MIGRATE_FAIL_OPEN=1` et TLS laxiste (`ARCH-007` — MOYENNE)
1. **Absence de `pg_advisory_lock` au démarrage (`server/db.js:27-65`)** :
   - Alors que le script CLI [`scripts/migrate.js:28`](file:///home/rd/Desktop/proba/scripts/migrate.js#L28) acquiert proprement `SELECT pg_advisory_lock(72819401)` avant d’exécuter les migrations DDL, la fonction `initDatabase()` appelée automatiquement au boot de chaque instance Fastify (`server.js:287` et `api/index.js`) exécute des dizaines de `CREATE TABLE IF NOT EXISTS` et `ALTER TABLE` concurrents **sans verrou consultatif**, créant des contentions de catalogue lors des cold starts parallèles sur Vercel.
2. **`MIGRATE_FAIL_OPEN: "1"` activé dans `vercel.json:12`** :
   - Sur les déploiements Preview Vercel, un échec de migration SQL est ignoré silencieusement, laissant tourner l’application contre un schéma incomplet.
3. **Désactivation de la vérification du certificat TLS PostgreSQL (`server/db.js:18`)** :
   - En production, le pool PostgreSQL est configuré avec `ssl: { rejectUnauthorized: false }`, ce qui désactive la validation de la chaîne de certification CA et expose la connexion base de données aux attaques Man-in-the-Middle si le réseau entre le runtime et PostgreSQL n’est pas strictement privé.

### 2.3 États volatils en RAM incompatibles avec Vercel Serverless (`ARCH-001` — ÉLEVÉE)
Six mécanismes métier reposent sur des variables globales en mémoire vive de processus Node :
1. **`budget.js:17-122` (`state.perUser`, `state.globalCount`)** : Les quotas journaliers d’exécution (`40/jour/utilisateur`, `900/jour/global`) sont vérifiés uniquement contre la RAM locale de l’instance lambda ; la fonction `syncFromDb()` (`:70`) qui devait recharger les compteurs depuis `execution_quota_daily` est du **code mort jamais appelé** (`0` appel dans tout `server/`).
2. **`execute.js:17` (`anonIpState`)** : Le limiteur `15 exécutions / heure / IP` pour les visiteurs anonymes vit uniquement dans une `Map` en RAM (en plus d’être intégralement contournable via `SEC-010`).
3. **`exercises.js:27,44-89` (`attemptStore`)** : Le compteur d’échecs avant révélation de la solution (`3 échecs requis`) est lu en priorité depuis `attemptStore` en RAM, et perd les tentatives anonymes du Chapitre 1 à chaque recyclage d’instance serverless.
4. **`qcm.js:165` (`memActiveExamByUserCourse`)** : L’index empêchant d’utiliser `/api/qcm/verify` pendant un examen actif est stocké en RAM et purgé prématurément dès qu’une seconde session parallèle est soumise (`SEC-007`).
5. **`ai-pool/index.js:23-34` (`memoryState`)** : La rotation round-robin et la mise en quarantaine (`cooldownUntil`) des clés OpenRouter/DeepSeek en erreur 429 sont perdues à chaque cold start.
