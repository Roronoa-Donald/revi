# Plan de Refonte Technique et Architecturale (`recommendations/TECHNICAL_REDESIGN.md`)

> [!IMPORTANT]
> **Objectif** : Spécifier les correctifs architecturaux, la sécurisation du contrôle d'accès, l'unification du pipeline de build, le modèle de données PostgreSQL cible et les gardes CI/CD permettant de résoudre définitivement les constats techniques (`ARCH-001..008`, `SEC-001..012`, `DATA-001..012`, `MON-001..018`, `QA-001..011`).

---

## 1. Unification et Sécurisation de la Chaîne de Contrôle d'Accès (`ARCH-001`, `ARCH-003`, `SEC-001` à `SEC-008`)

### 1.1 Décodage d'URL canonique avant toute vérification d'accès (`SEC-001` — P0)

Dans [server.js:155-198](file:///home/rd/Desktop/proba/server.js#L155-L198) et [middleware.js:110-125](file:///home/rd/Desktop/proba/middleware.js#L110-L125), le chemin HTTP doit être décodé et normalisé **une seule fois en tout début de requête**, avant l'appel à `checkProtectedContent` :

```javascript
// Correction P0 à appliquer dans server.js et middleware.js
let cleanPath;
try {
    cleanPath = decodeURIComponent(rawPathname).replace(/\/+/g, '/');
} catch {
    return reply.code(400).send('Bad Request');
}
const accessCheck = checkProtectedContent(cleanPath, cookies);
```

Cette correction bloque immédiatement le contournement d'authentification `/Cyber%20securite%20B2/chapitres/chapitre2.html` et tout double encodage.

### 1.2 Génération automatique de `middleware.js` depuis `server/middleware/access-control.js` (`ARCH-001`, `ARCH-003` — P0)

Actuellement, [scripts/sync-courses.js](file:///home/rd/Desktop/proba/scripts/sync-courses.js) ne synchronise que le tableau `COURSES`, laissant la fonction `hasRequiredClass()` diverger entre [server/middleware/access-control.js:115](file:///home/rd/Desktop/proba/server/middleware/access-control.js#L115) (`rank = { b1: 1, b2: 2, b3: 3, both: 3 }`) et [middleware.js:231](file:///home/rd/Desktop/proba/middleware.js#L231) (`rank = { b1: 1, b2: 2, both: 3 }` — où **`b3` est absent**).
- **Solution cible** : Extraire la logique pure (`COURSES`, `hasRequiredClass`, `getCourseFromPath`, `isProtectedPath`) dans un module ESM/CJS sans dépendance Node (`shared/access-rules.js`), importé à la fois par `server/middleware/access-control.js` et par `middleware.js` (et vérifié par `tests/access-control.test.js`).

### 1.3 Restriction par liste blanche des extensions servies statiquement (`QA-010`, `SRC-023` — P0)

Dans [server.js:195-245](file:///home/rd/Desktop/proba/server.js#L195-L245), interdire le service direct des fichiers de travail ou d'archives brutes (`.pptx`, `.docx`, `.xlsx`, `.py`, `.pas`, `.txt`, `.zip` et images hors `assets/`) présents dans la racine des dossiers de cours B2, et supprimer le répertoire legacy `sql/modules/` (`SRC-037`).

### 1.4 Vérification de session et d'empreinte d'appareil sur `/api/verify` et les routes statiques (`SEC-002`, `SEC-005` — P0)

- Dans [server/routes/auth.js:126-165](file:///home/rd/Desktop/proba/server/routes/auth.js#L126-L165) (`/api/verify`) et [server/utils/auth.js](file:///home/rd/Desktop/proba/server/utils/auth.js) (`requireUser`), vérifier non seulement que la clé `key_id` est active dans `activation_keys`, mais aussi que le couple `(key_id, device_id)` du JWT correspond bien à une session active dans la table `user_sessions` (empêchant le partage illimité d'un cookie JWT copié après révocation d'appareil).

---

## 2. Refonte du Pipeline de Build Statique `scripts/build.js` (`ARCH-002`, `DATA-005` — P0)

Dans [scripts/build.js:17-60,109-125](file:///home/rd/Desktop/proba/scripts/build.js#L17-L125) :
1. **Dérivation dynamique des 71 cours** : Remplacer le tableau statique `COURSE_DIRS` (bloqué à 36 dossiers et incluant le dossier fantôme `'roadmap'`) par :
   ```javascript
   const { COURSES } = require('../server/courses');
   const COURSE_DIRS = Object.keys(COURSES); // 71/71 cours garantis
   ```
2. **Copie complète de `assets/js/`** : Ajouter `'js'` à la boucle de copie des sous-dossiers de `assets/` ([scripts/build.js:112](file:///home/rd/Desktop/proba/scripts/build.js#L112) : `['css', 'img', 'js', 'vendor']`) afin que `code-lab.js`, `local-runner.js` et `pseudo-code-engine.js` soient présents dans `dist/assets/js/`.

---

## 3. Remplacement du Parseur Regex de `server/routes/qcm.js` (`DATA-001` / `PED-013` — P0)

Dans [server/routes/qcm.js:110-155](file:///home/rd/Desktop/proba/server/routes/qcm.js#L110-L155), `extractExamQuiz` parse actuellement les fichiers `server/content/<slug>/pages.js` et `pages/examens-exercices.js` avec des expressions régulières fragiles qui tronquent **48 / 272 questions B1** contenant `\'`.
- **Solution cible** : Exporter proprement le tableau `examQuiz` depuis chaque module `server/content/<slug>.js` (ou charger le module via `require()` au démarrage du serveur Fastify dans une `Map` en mémoire), garantissant un chargement natif V8 en $O(1)$ sans aucune expression régulière ni lecture disque à chaque requête HTTP.

---

## 4. Extension du Modèle de Données PostgreSQL (`server/db.js`) pour la Persistance Pédagogique (`DATA-006`, `EVAL-001`, `EVAL-002`)

Ajouter dans [server/db.js](file:///home/rd/Desktop/proba/server/db.js) deux tables légères indexées sur `key_id` :

```sql
CREATE TABLE IF NOT EXISTS user_exercise_submissions (
    id SERIAL PRIMARY KEY,
    key_id INTEGER NOT NULL REFERENCES activation_keys(id) ON DELETE CASCADE,
    course_slug VARCHAR(64) NOT NULL,
    exercise_id VARCHAR(64) NOT NULL,
    passed BOOLEAN NOT NULL DEFAULT FALSE,
    last_code TEXT,
    passed_tests INTEGER NOT NULL DEFAULT 0,
    total_tests INTEGER NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (key_id, exercise_id)
);

CREATE TABLE IF NOT EXISTS user_course_progress (
    id SERIAL PRIMARY KEY,
    key_id INTEGER NOT NULL REFERENCES activation_keys(id) ON DELETE CASCADE,
    course_slug VARCHAR(64) NOT NULL,
    done_chapters JSONB NOT NULL DEFAULT '[]',
    known_cards JSONB NOT NULL DEFAULT '[]',
    exam_best_score NUMERIC(5,2),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (key_id, course_slug)
);
```

Parallèlement, dans [server/routes/exercises.js:34-49](file:///home/rd/Desktop/proba/server/routes/exercises.js#L34-L49) :
- **Fermer la fuite des tests cachés (`EVAL-002`)** : pour les exercices `analyse` et `algo`, évaluer la soumission côté serveur dans `POST /api/exercise/submit` (en moins de 2 ms CPU en Node.js, sans consommer de quota Piston !) et ne plus jamais exposer `test.expected` des tests cachés via `GET /api/exercise/tests`.

---

## 5. Nouvelles Gardes Automatisées dans la Suite CI (`tests/`) (`QA-004` à `QA-009`)

Ajouter dans `tests/` cinq tests de non-régression permanents :
1. **`tests/build-parity.test.js`** : vérifie que `scripts/build.js` inclut 100 % des clés de `server/courses.js` et copie `assets/js/`.
2. **`tests/qcm-integrity.test.js`** : vérifie que les 28 banques `/api/qcm/:course` se chargent sans aucune chaîne tronquée par rapport à l'objet JS réel, que chaque QCM a 4 options distinctes, et que le biais de longueur strict d'un cours ne dépasse pas 35 %.
3. **`tests/starter-non-passing.test.js`** : vérifie sur les **1 268 exercices** que `runTests(ex, ex.starter)` ne valide aucun test (`passedTests === 0`) et qu'aucun starter `shell` ne contient `input_data="$(cat)"`.
4. **`tests/html-css-validity.test.js`** : vérifie sur les 900+ fichiers HTML et 69 feuilles `cours.css` l'absence de sélecteurs CSS avec espaces non échappés (`--Cyber securite B2`), l'absence de `SyntaxError` dans les blocs `<script>`, l'absence de `&amp;amp;` et l'équilibre des balises `<code>...</code>` dans les énoncés.
