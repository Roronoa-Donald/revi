# Audit du cours : b1-prog-web — Programmation Web (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-prog-web`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

### Chaîne pédagogique chapitre par chapitre (6 chapitres)
1. **Ch. 1 — Le Web : clients, serveurs, URL et HTTP** *(Accès libre)* : Dialogue requête/réponse, anatomie URL (avec diagramme ASCII), 9 méthodes HTTP et idempotence, familles `1xx`–`5xx`, séparation HTML/CSS/JS et `defer`.
2. **Ch. 2 — HTML : structure, sémantique et contenu** : Squelette HTML5 (`charset`, `viewport`), repères (`header`, `nav`, `main`, `article`, `section`, `aside`, `footer`), hiérarchie `h1..h6`, listes `ul/ol/dl`, liens/images accessibles (`alt=""`), tableaux (`caption`, `thead/tbody`, `th scope`), validation.
3. **Ch. 3 — Formulaires, validation et sécurité des entrées** *(ajout éditorial non issu d’un module PDF séparé)* : `form`, `action/method` (`GET` vs `POST`), 8 types d’`input`, `select/textarea`, `label for/id` vs `placeholder`, `fieldset/legend`, validation native vs validation serveur obligatoire, injection HTML/XSS (`textContent` vs `innerHTML` + `echapper`).
4. **Ch. 4 — CSS : sélecteurs, cascade et modèle de boîte** : CSS externe/interne/inline, sélecteurs (type, classe, id, descendant, enfant direct, attribut, pseudo-classe/élément), cascade + calcul de spécificité `(id, classe, type)`, héritage, `!important`, Box Model (`content-box` vs `border-box`), unités (`px`, `rem`, `em`, `%`, `vw/vh`), couleurs, débogage DevTools.
5. **Ch. 5 — CSS : mise en page, flexbox et responsive** : Flux normal, `display`, `position` (`relative/absolute/fixed/sticky`), Flexbox (`justify-content`, `align-items`, `gap`, `flex: 1 1 260px`), Grid (`repeat`, `minmax`, `fr`, `auto-fit` vs `auto-fill`, `grid-column: 1 / -1`), responsive mobile-first (`@media min-width`), `clamp()`.
6. **Ch. 6 — JavaScript : le DOM et les événements** : Chargement (`defer`/`async`), `const`/`let` (interdiction de `var`), `===`, fonctions & fléchées, `map`/`filter`/`sort`/`reduce`/`localeCompare`, sélection DOM (`querySelector`/`All`), `createElement`/`textContent`/`append`/`classList`, événements (`addEventListener`, `preventDefault`, délégation `matches`), sûreté XSS et `null`.

### Ruptures de progression relevées
- **Rupture majeure Ch. 1–5 → Labs Node.js** : L’étudiant n’a vu ni variables, ni chaînes, ni boucles, ni tableaux, ni fonctions JS avant le Ch. 6, mais doit résoudre 15 exercices JS (Node.js) dès le Ch. 1 (`split`, `slice`, `indexOf`, `.map`, `.filter(Boolean)`, `RegExp`, `Array.from`, `Math.ceil`, `.toFixed(2)`).
- **Rupture Ch. 4 ↔ `web-c4-e1`** : `chapitre4.html` n’enseigne ni les variables CSS (`:root { --accent: ... }`, `var(--accent)`) ni la convention BEM (`.carte--top`), alors que `web-c4-e1` (`chapitre4.html:243-263`) les exige dès l’Exercice 1 du chapitre !
- **Rupture Ch. 6 ↔ `web-c6-e3`** : Le Ch. 6 §2 interdit `var` et §4 enseigne `querySelector`, tandis que `web-c6-e3` impose dans ses tests de générer `<script>(function(){var t=...,v=...,ev=document.getElementById("v")...})();</script>` avec `var` et `getElementById` !
- **Rupture Ch. 6 ↔ `Module 04 - Javascript.pdf` & `b1-php`** : L’asynchrone (`Promises`, `async/await`, `fetch`, `JSON`, `localStorage`, modules ES6), pourtant présent dans `Module 04 - Javascript.pdf` §§14–19, disparaît totalement du Ch. 6, privant le Ch. 6 de tout lien avec les appels serveur (AJAX).

---
