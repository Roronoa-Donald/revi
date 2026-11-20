# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `preparation-web` (Preparation Web B2)
> **Navigation Cours `preparation-web`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `preparation-web` (Niveau **B2**, type : `special_prep`) |
| **Chapitres & Accès** | **12** chapitres (0 gratuit / 0 protégés — badge Ch. 2 : `N/A`) |
| **QCM de chapitre** | **0** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **0/0 (0 % strict)**, **0/0 (0 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[0, 0, 0, 0]` |
| **Flashcards** | **0** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **0** exercices (Aucun catalogue (`server/exercises/`)) totalisant **0** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `N/A` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## 1. OVERVIEW
- **Identifiant & Niveau** : `preparation-web` — *Preparation Web — HTML & JavaScript* (classé sous le portail `b2` dans `server/courses.js`).
- **Architecture spécifique (hors gabarit `course-kit`)** :
  - Contrairement aux 22 cours B2 standards générés depuis `server/content/<course>.js`, `preparation-web` est une **application monopage (SPA) écrite à la main** (`gen=False`, 0 fichier dans `server/content/`, 0 exercice dans `server/exercises/`).
  - **Côté client (`preparation-web/`)** : 5 fichiers — `preparation-web/index.html`, `preparation-web/assets/css/style.css`, `preparation-web/assets/js/app.js` (2 261 lignes, logique SPA + éditeur CodeMirror 5 + aperçu temps réel `iframe` + assistant IA d'indices), `preparation-web/assets/js/projects.js` (définition des 12 projets, mini-cours pas-à-pas, starters HTML/CSS/JS et cheatsheet) et `preparation-web/assets/data/preparation-quiz.json` (60 questions QCM, 5 par projet).
  - **Côté serveur** : `server/routes/preparation.js` (584 lignes, API REST `/api/preparation/*` avec persistance PostgreSQL et classement B2) et `server/preparation-content.js` (441 lignes, règles de validation statique `VALIDATION_RULES`, `BEHAVIOR_RULES` et corrigés `SOLUTIONS` des 12 projets).
- **Architecture de double authentification** :
  1. **Niveau 1 (Clé d'abonnement B2)** : `verifyUser()` (`server/routes/preparation.js:30-61`) et `isProtectedPreparationPath()` (`server/middleware/access-control.js` et `middleware.js`) exigent un cookie JWT `auth_token` associé à une session PostgreSQL valide et un abonnement actif (`db.hasActiveSubscription(user)`). Les fichiers sous `preparation-web/assets/*` restent publics.
  2. **Niveau 2 (Mot de passe de section `PREPARATION_PASSWORD`)** : la route `POST /api/preparation/login` (`server/routes/preparation.js:369-410`, limitée à 6 requêtes/minute) compare le mot de passe saisi avec `process.env.PREPARATION_PASSWORD` via `crypto.timingSafeEqual` (`sameSecret`, `L23-28`) et émet un second cookie HTTP-only `preparation_token` signé pour 365 jours (`L63-65, 115-124`). Si `PREPARATION_PASSWORD` est absent de l'environnement, toute la section est désactivée et renvoie `503 Service Unavailable` (`L19-21, 90-94`).
- **Verdict global** : **INTERFACE D'ATELIER WEB SOIGNÉE ET PROGRESSIVE, MAIS VALIDATION PUREMENT STATIQUE PAR REGEX (CONTOURNABLE SANS EXÉCUTION DOM), SCORE QCM ET DÉBLOCAGE DES SOLUTIONS FALSIFIABLES CÔTÉ CLIENT, NIVEAU RÉEL B1 DÉBUTANT, ET TEXTES SANS ACCENTS**.

---


---

## 7. CONSTATS_PROVISOIRES

| ID | Sévérité | Catégorie | Localisation (`fichier:ligne`) | Description factuelle & Preuve |
|---|---|---|---|---|
| `EX-C12-05` | **HAUTE** | Validation statique par Regex contournable | `server/routes/preparation.js:177-303`, `server/preparation-content.js:3-388` | `POST /api/preparation/validate` valide le HTML et le JavaScript uniquement par expressions régulières (`hasTag`, `hasExactClass`, `hasJsName`, `testJsPattern`) sans parser le DOM ni exécuter le script JS. Du code JS inopérant ou commenté contenant les mots-clés attendus valide les projets 6 à 12. |
| `EX-C12-06` | **HAUTE** | Score QCM non vérifié côté serveur | `server/routes/preparation.js:539-575`, `preparation-web/assets/data/preparation-quiz.json` | Les réponses des 60 questions QCM sont exposées en clair dans `preparation-quiz.json`, et `POST /api/preparation/quiz` fait confiance à `body.score` et `body.total` envoyés par le client (`L545-546`) pour attribuer les XP et classer l'étudiant sur le leaderboard B2. |
| `EX-C12-07` | **MOYENNE** | Contournement du verrou de solution | `server/routes/preparation.js:512-516` | Dans `POST /api/preparation/solution`, `Math.max(Number(body.attempts \|\| 0), Number(current && current.attempts \|\| 0))` fait confiance au champ client `body.attempts`, permettant d'obtenir la solution dès 0 tentative réelle. |
| `PED-C12-04` | **MOYENNE** | Français sans accents généralisé | `preparation-web/index.html:153-283`, `server/preparation-content.js:235-438`, `server/routes/preparation.js:92,247-256` | Les textes de l'interface (`Apercu temps reel`, `Resultat`, `Reinitialiser`, `Solution bloquee`), des corrigés (`Etudiante en reseaux`, `Competences`) et des messages d'erreur serveur sont rédigés en français sans accents. |
| `PED-C12-05` | **BASSE** | Décalage de niveau B1 vs B2 & Dépendance CDN CodeMirror | `preparation-web/index.html`, `preparation-web/assets/js/projects.js` | Le contenu (balises HTML de base et `getElementById`/`addEventListener` débutant) relève d'une initiation B1 et non d'un cours B2. En outre, l'éditeur repose sur CodeMirror 5 via CDN externe au lieu du Monaco Editor vendored localement. |
