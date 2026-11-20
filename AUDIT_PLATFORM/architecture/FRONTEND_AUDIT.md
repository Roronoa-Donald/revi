# Audit d’Architecture — Front-End, Client Web et Intégration DOM (`FRONTEND_AUDIT`)

> **Navigation** : [← README Principal](../README.md) · [Vue d’ensemble Architecture](ARCHITECTURE_OVERVIEW.md) · **Audit Frontend** · [Audit Backend & API](BACKEND_AUDIT.md) · [Modèle de Données & Stockage](DATA_MODEL_AUDIT.md) · [Pipeline de Contenu](CONTENT_PIPELINE_AUDIT.md) · [Authentification & Sécurité](AUTH_AND_SECURITY_AUDIT.md)

---

## 1. Architecture Front-End et Fragmentation en 5 Produits Distincts (`UX-020`, `DATA-006`)

Le front-end de la plateforme n’utilise pas de framework SPA (React/Vue), mais repose sur **975 pages HTML statiques** enrichies par des scripts vanilla JavaScript. L’inspection révèle que la plateforme juxtapose **cinq sous-systèmes front-end hétérogènes** qui ne partagent ni les mêmes feuilles CSS, ni les mêmes composants de navigation, ni les mêmes contrats d’événements :

| Sous-système Front-End | Pages concernées | Feuilles CSS chargées | Scripts JS chargés | Défauts architecturaux majeurs |
|---|---|---|---|---|
| **1. Coquille `course-kit` (Gabarit standard)** | **845 pages** sur **65 cours** (`b1-*` hors manuels, `b2`, `b3`) | `/assets/css/tokens.css`, `/assets/css/components.css`, `/assets/css/code-lab.css`, `<cours>/assets/css/cours.css` | `<cours>/assets/js/cours.js`, `/assets/js/progress-sync.js`, `/assets/js/code-lab.js`, KaTeX, `/_auth/js/auth-check.js`, `/rd-ai-chat.js` | Classes `.grid*`/`.card*`/`.box--standard` manquantes dans `cours.css` (`UX-006`), collisions KaTeX `$...$` (`UX-010`), CSS cassé sur `Cyber securite B2` (`REV-P1-01`), double envoi `[data-mark-done]` (`ARCH-004`), examens `data-secure="1"` sans corrigé (`QA-001`). |
| **2. Cours B1 manuscrits (« Hand-written »)** | **60 pages** sur **4 cours** (`b1-python`, `b1-c-cpp`, `b1-algo`, `b1-php`) | Copies figées `<cours>/assets/css/cours.css` (sans surcharges dark mode de `--accent`) | Copies locales `<cours>/assets/js/cours.js`, `code-lab.js`, KaTeX | Contrastes mode sombre illisibles `2.37:1` (`UX-002`), absence de `skip-link` et de `.cfoot` (`UX-017`), `404` sur `/api/qcm/*` chapitre (`DATA-006`). |
| **3. Simulateur SQL `b1-sql/atelier.html`** | `b1-sql/atelier.html` | `b1-sql/assets/css/cours.css` + `code-lab.css` | `b1-sql/assets/vendor/sqljs/sql-wasm.js`, `b1-sql/assets/js/sql-simulator.js` + `code-lab.js` | Superposition d’un widget `sql-simulator.js` dédié et d’un widget `code-lab.js` sur la même page (`MON-014`), verrouillé par paywall bien que promu sur `sommaire.html` (`UX-012`). |
| **4. Atelier `preparation-web`** | `preparation-web/index.html` + `preparation-{classement,progression,cheatsheet}.html` | `preparation-web/assets/css/style.css` + `/assets/vendor/codemirror/codemirror.min.css` | `preparation-web/assets/js/projects.js`, `app.js` (2 261 l.), CodeMirror 5 local | Double `<header class="topbar">`, grille `.workbench > 1236 px` cassée sur mobile, icônes soleil/lune inversées, double bouton flottant IA (`UX-005`), emojis Unicode `\u{1F511}` et absence de mode sombre sur les 3 pages annexes (`UX-021`). |
| **5. Simulateur d’annales `epreuves/index.html`** | `epreuves/index.html` (1 871 lignes autonomes) | CSS inline spécifique (`--text-main: #f8fafc` sur fond sombre) + `code-lab.css` | Logique QCM/onglets inline + `code-lab.js` + `auth-check.js` | Cadenas paywall invisible (`1.00:1`), `<iframe src="Recueil_Epreuves_2024_2025.pdf">` chargé avant auth (`UX-003`), boucle sur « Retour au sommaire » (`UX-023`), 8 éditeurs Monaco pré-remplis avec les solutions et notés `+10/20` d’office (`EXO-E10`). |

---

## 2. Analyse Détaillée des Défaillances Front-End Validées (Niveau 3)

### 2.1 Rupture totale de la chaîne de progression client (`ARCH-003` — CRITIQUE)
La communication entre les 4 scripts front-end chargés de suivre la progression de l’apprenant est cassée par **quatre incompatibilités de contrat** :
1. **Clé `localStorage` et schéma JSON incompatibles entre `progress-sync.js` et `index.html`** :
   - [`assets/js/progress-sync.js:17,204-215`](file:///home/rd/Desktop/proba/assets/js/progress-sync.js#L17-L215) écrit dans `localStorage.setItem('rd:progress:v1', JSON.stringify(state))` où `state` a la forme `{ chapters: {}, exercises: {}, flashcards: {}, exams: {}, stats: {} }`.
   - Le portail [`index.html:2107,2123-2132`](file:///home/rd/Desktop/proba/index.html#L2107-L2132) lit `localStorage.getItem('rd-progress')` et cherche `progressData.courses[courseId].overall` ainsi que `progressData.courses[courseId].completedChapters[]`.
2. **Cible d’événement DOM incompatible (`document` sans `bubbles` vs `window`)** :
   - [`assets/js/progress-sync.js:210`](file:///home/rd/Desktop/proba/assets/js/progress-sync.js#L210) exécute `document.dispatchEvent(new CustomEvent('rd:progress-loaded', { detail: state }))` (par défaut `bubbles: false`).
   - [`index.html:2153`](file:///home/rd/Desktop/proba/index.html#L2153) écoute `window.addEventListener('rd:progress-loaded', ...)` : l’événement n’atteint jamais `window`.
3. **Événements d’exercices jamais émis par `code-lab.js` (`REV-T2-04`)** :
   - `progress-sync.js:370` écoute `document.addEventListener('rd:exercise-attempt', ...)` pour enregistrer les exercices résolus localement et les synchroniser à la connexion, et [`assets/js/delight.js:130-131`](file:///home/rd/Desktop/proba/assets/js/delight.js#L130-L131) écoute `bf:exercise-passed` et `bf:chapter-complete`.
   - Or [`assets/js/code-lab.js`](file:///home/rd/Desktop/proba/assets/js/code-lab.js) **n’émet aucun de ces événements** (`0` occurrence de `rd:exercise-attempt` ou `bf:exercise-passed` dans `code-lab.js`).
4. **Double écouteur sur le bouton `[data-mark-done]` (`ARCH-004` — MOYENNE)** :
   - Lorsqu’un apprenant clique sur « Marquer ce chapitre comme terminé », [`scripts/templates/cours.js:453-468`](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L453-L468) et [`assets/js/progress-sync.js:368,373-383`](file:///home/rd/Desktop/proba/assets/js/progress-sync.js#L368-L383) interceptent tous deux le clic sur `[data-mark-done]` et envoient chacun un `POST /api/progress/chapter` concurrent.

### 2.2 Régression bloquante du lecteur de QCM d’examen sécurisé (`QA-001` — CRITIQUE)
Sur les **32 cours** (33 pages HTML) dont la section d’examen final porte l’attribut `data-secure="1"` :
- À la soumission, [`scripts/templates/cours.js:141-205`](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L141-L205) envoie `POST /api/qcm/submit`.
- Le backend [`server/routes/qcm.js:368`](file:///home/rd/Desktop/proba/server/routes/qcm.js#L368) renvoie volontairement `explanation: null` et omet `correctChoice` dans la réponse de `/submit`, ayant déplacé la revue post-examen vers `GET /api/qcm/exam/review/:sessionId` (`:519-564`).
- Or `cours.js` **n’appelle jamais `/api/qcm/exam/review/:sessionId`** (ni `GET /api/qcm/session/:sessionId` au chargement). Résultat : après soumission de son examen, l’étudiant voit uniquement son score global sans savoir quelles réponses étaient bonnes ou fausses ni lire aucune explication pédagogique.
- De plus, lorsque `det.explanation` est présent (sur les QCM de chapitres ou examens locaux), [`scripts/templates/cours.js:172`](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L172) affecte `exp.textContent = det.explanation;`, ce qui affiche littéralement en texte brut les balises `<code>...</code>`, `<strong>` et `<svg>` présentes dans `server/exercises/handwritten-exam-qcm.js:14` (**`UX-013`** / **`PED-E19`**).

### 2.3 Défauts d’injection et de configuration globale côté client
1. **Collisions KaTeX `$...$` sur les pages techniques non mathématiques (`UX-010` — CRITIQUE)** :
   - L’appel global à `renderMathInElement(document.body, { delimiters: [{left: "$$", right: "$$", display: true}, {left: "$", right: "$", display: false}, ...] })` s’exécute sur l’ensemble des cours, y compris PHP, Git, Linux, Docker, Hacking et VoIP. Sur **14 pages non mathématiques** (`b1-php` ch.1,4,5,6,7,exam ; `b1-git` ch.2,3,4,5,6 ; `docker` ch.5 ; `b3-hacking` ch.3 ; `b3-voip` ch.4), la présence d’au moins deux symboles `$` dans un même élément DOM (`<p>`, `<li>`, `<button class="opt">`) fusionne le texte en formule mathématique illisible.
2. **XSS stockée dans le tableau de bord administrateur (`SEC-012` / `REV-T1-04` — ÉLEVÉE)** :
   - Dans [`public/admin/dashboard.html:442-446,520-527,922`](file:///home/rd/Desktop/proba/public/admin/dashboard.html#L442-L527), la fonction `esc(s)` remplace `'` par `&#039;`, puis la valeur est interpolée dans des attributs HTML d’événements inline : `onclick="confirmAction('...', '${esc(u.email)}')"`. Le parseur HTML décodant `&#039;` en `'` avant d’invoquer le moteur JS (et la CSP de `server/app.js:49` autorisant `'unsafe-inline'`), un email ou un libellé de clé contenant `'); alert(1); //` exécute du JavaScript arbitraire dans la session de l’administrateur.
3. **Widget `rd-ai-chat.js` et contexte tronqué (`QA-010` — MOYENNE)** :
   - [`rd-ai-chat.js:248`](file:///home/rd/Desktop/proba/rd-ai-chat.js#L248) annonce un catalogue figé à « 23 cours B1 » (au lieu de 24 B1, 24 B2, 23 B3 = 71), et [`preparation-web/assets/js/app.js:1271-1282`](file:///home/rd/Desktop/proba/preparation-web/assets/js/app.js#L1271-L1282) envoie son prompt système avec `role: 'system'` dans `messages[]` sans objet `context`, lequel est systématiquement supprimé par le filtre `m.role === 'user' || m.role === 'assistant'` de [`server/routes/ai-chat.js:213`](file:///home/rd/Desktop/proba/server/routes/ai-chat.js#L213).
