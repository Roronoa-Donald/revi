# Audit du cours : b1-prog-web — Programmation Web (B1)
> **Navigation Cours `b1-prog-web`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-prog-web` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **36** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **12/36 (33.3 % strict)**, **18/36 (50 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 0]` |
| **Flashcards** | **30** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (javascript: 18) totalisant **61** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `javascript` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (CONFIRMÉ — CRITIQUE) : Outre `echapper()` corrompue (`chapitre3.html:178-185`), **`REV-P1-03` [ÉLEVÉE]** démontre que `server/content/b1-prog-web/pages.js:170,422,731` génère des sauts de ligne littéraux dans `.split("\n")` provoquant une `SyntaxError` JS immédiate dans `atelier.html`, `chapitres/formules.html` et `exercices/exercices.html:143-144`.

---

## OVERVIEW

- **Identifiant du cours** : `b1-prog-web` ([server/courses.js](file:///home/rd/Desktop/proba/server/courses.js), [server/content/b1-prog-web.js](file:///home/rd/Desktop/proba/server/content/b1-prog-web.js), [server/exercises/b1-prog-web.js](file:///home/rd/Desktop/proba/server/exercises/b1-prog-web.js))
- **Domaine & Niveau** : Développement Web Front-End & fondamentaux Web (clients/serveurs, URL, HTTP, HTML5 sémantique, formulaires & sécurité XSS, CSS3 sélecteurs/spécificité/modèle de boîte/Flexbox/Grid/responsive, JavaScript ES6 & DOM), **Bachelor 1 (B1)**.
- **Architecture éditoriale** : Cours **généré par `scripts/course-kit.js`** depuis `server/content/b1-prog-web.js`, `chapitres-1-3.js`, `chapitres-4-6.js` et `pages.js`, avec 18 code labs générés depuis [server/exercises/b1-prog-web.js](file:///home/rd/Desktop/proba/server/exercises/b1-prog-web.js).
- **Statistiques exactes observées** :
  - **6 chapitres** (`chapitre1.html` à `chapitre6.html`) : Ch. 1 en accès libre (`sommaire.html:64`), Ch. 2–6 protégés (`B1 et plus`).
  - **46 QCM interactifs** : **36 QCM de chapitre** (6 questions × 6 chapitres, mélangées côté client par Fisher-Yates dans `b1-prog-web/assets/js/cours.js:42-71`) + **10 QCM sécurisés** sur [simulateur-examen.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/simulateur-examen.html#L142-L233) (réponses dans `server/content/b1-prog-web/pages.js:585-596`).
  - **8 exercices écrits d’examen blanc** sur [simulateur-examen.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/simulateur-examen.html#L67-L138) : Examen 1 (`/4 + /5 + /6 + /5 = 20/20`) et Examen 2 (`/5 + /5 + /5 + /5 = 20/20`).
  - **30 flashcards** sur [cartes.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/cartes.html) (5 par module).
  - **18 exercices interactifs exécutables** (`web-c1-e1` à `web-c6-e3`, 3 par chapitre, tous en `language: "javascript"` **Node.js CLI** via `fs.readFileSync(0, 'utf8')`, avec `preview: 'html'` pour les chapitres 2–6), dont **18/18 solutions de référence passent `runTests` et concordent avec `examples[0]`** sous `node` réel.
  - **1 atelier bac à sable** ([atelier.html](file:///home/rd/Desktop/proba/b1-prog-web/atelier.html)) et **1 page d’exercices supplémentaires + projet intégrateur « relevé de notes interactif »** ([exercices/exercices.html](file:///home/rd/Desktop/proba/b1-prog-web/exercices/exercices.html)).
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Aucun prérequis de programmation annoncé sur `index.html` (le JS n’arrive qu’au Ch. 6).
  - *Réels* : **Dès le Chapitre 1 (`web-c1-e1`)**, l’apprenant doit maîtriser JavaScript ES6 + Node.js (`const`, `fs.readFileSync(0, 'utf8')`, `.split()`, `.slice()`, `.indexOf()`, `.map()`, objets, `Array.from()`, expressions régulières `RegExp`, ternaires, `.toFixed(2)`) **cinq chapitres avant que JavaScript ne soit enseigné au Ch. 6** !
- **Objectifs annoncés (`b1-prog-web/index.html:70-80`)** : Expliquer HTTP/URL, structurer du HTML sémantique accessible, sécuriser un formulaire, styler avec sélecteurs/box-model/flexbox/grid/responsive, rendre une page interactive via le DOM.
- **Verdict critique global** : **PARTIELLEMENT NON CONFORME (leçons théoriques solides mais gravement desservies par un bug de code sécurité XSS en Ch. 3, un bug `SyntaxError` dans l’atelier/mémo, et une rupture langage/prérequis critique sur les 18 exercices JS/Node.js)**.
  - **Points solides** : Prose pédagogique claire et précise sur HTTP/URL, accessibilité HTML (`label for`, `alt=""`, `caption`, `th scope`), XSS (`textContent` vs `innerHTML`), spécificité CSS, modèle de boîte (`border-box`) et responsive mobile-first.
  - **Défaillances critiques et élevées** :
    1. **Bug critique dans le corrigé XSS du Ch. 3 (`chapitre3.html:180-184`)** : Les entités HTML de la fonction `echapper(texte)` dans `chapitres-1-3.js:660-664` n’ont pas été double-échappées pour le rendu `<pre><code>`, affichant littéralement `.replace(/&/g, "&")`, `.replace(/</g, "<")`, `.replace(/"/g, """)` (erreur de syntaxe JS + fonction qui n’échappe rien !).
    2. **Bug `SyntaxError: Unterminated string literal` sur 3 extraits JS publiés dont le starter exécutable de `atelier.html`** (`atelier.html:85-86`, `formules.html:216-217`, `exercices.html:143-144`) : `pages.js:170` utilise `"\n"` dans une chaîne JS simple-quote, générant un saut de ligne littéral au milieu de `.split("...")`. Cliquer « Exécuter » sur `atelier.html` échoue immédiatement !
    3. **Rupture langage/compétence sur les Ch. 1–5 (`web-c1-e1`..`web-c5-e3`)** : Les 15 exercices des chapitres HTTP/HTML/CSS exigent de coder des générateurs en **Node.js** (`fs.readFileSync(0)`) bien avant l’introduction de JavaScript au Ch. 6, tout en imposant une comparaison stricte au caractère près de CSS minifié (`web-c3-e2`, `c4-e1`, `c4-e2`, `c5-e1..e3`).
    4. **Contradiction frontale et note de brouillon dans les exercices** : `web-c6-e3` exige dans ses `tests` le mot-clé `var` (explicitement banni en Ch. 6 §2 `chapitre6.html:108`) et rend `hints[1]` (`let total = TOTAL`) incompatible avec les tests ; `web-c3-e1` affiche un commentaire de relecture interne non nettoyé (`? Ici entrées simples alphanumériques`) ; `web-c4-e1` évalue `--accent` et BEM `.carte--top` jamais enseignés en Ch. 4 ; `Module 04 - Javascript.pdf` (async/await, `fetch`, JSON, `localStorage`, ES6 modules) et les 2 maquettes WhatsApp sont absents.

---


---

## CONSTATS_PROVISOIRES

- **`PED-C05-04` — Gravité : `CRITIQUE` — Code JavaScript de protection XSS (`echapper`) corrompu par défaut de double-échappement HTML dans Ch. 3**
  - **Preuves** : [b1-prog-web/chapitres/chapitre3.html:180-184](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre3.html#L180-L184) et [server/content/b1-prog-web/chapitres-1-3.js:660-664](file:///home/rd/Desktop/proba/server/content/b1-prog-web/chapitres-1-3.js#L660-L664) produisent `.replace(/&/g, "&")`, `.replace(/</g, "<")`, `.replace(/>/g, ">")`, `.replace(/"/g, """)`, `.replace(/'/g, "'")` dans la leçon « Insérer une entrée utilisateur sans danger ».
  - **Impact** : Le code de référence enseigné à l’étudiant pour neutraliser les failles XSS provoque une erreur de syntaxe (`"""`) et n’échappe aucun caractère, faisant échouer `web-c3-e3` s’il est recopié.
  - **Remédiation** : Double-échapper `&amp;amp;`, `&amp;lt;`, `&amp;gt;`, `&amp;quot;`, `&amp;#39;` dans `chapitres-1-3.js:660-664` puis régénérer `npm run courses -- b1-prog-web`.

- **`PED-C05-05` — Gravité : `CRITIQUE` — Bug `SyntaxError: Unterminated string literal` sur le starter exécutable de `atelier.html`, `formules.html` et `exercices.html`**
  - **Preuves** : [server/content/b1-prog-web/pages.js:170](file:///home/rd/Desktop/proba/server/content/b1-prog-web/pages.js#L170) écrit `'\n'` non échappé dans une chaîne JS simple-quote, générant un retour à la ligne littéral à l’intérieur de `.split("...")` dans [b1-prog-web/atelier.html:85-86](file:///home/rd/Desktop/proba/b1-prog-web/atelier.html#L85-L86), [formules.html:216-217](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/formules.html#L216-L217) et [exercices/exercices.html:143-144](file:///home/rd/Desktop/proba/b1-prog-web/exercices/exercices.html#L143-L144).
  - **Impact** : Exécuter le programme de démonstration fourni dans l’atelier échoue immédiatement avec une erreur de syntaxe ; copier les extraits du Mémo ou des Exercices produit la même erreur.
  - **Remédiation** : Remplacer `.split("\n")` par `.split("\\n")` dans `pages.js` (les 3 occurrences) et régénérer.

- **`EXO-C05-02` — Gravité : `CRITIQUE` — Contradiction bloquante en `web-c6-e3` (ES5 `var` imposé contre le cours et contre `hints[1]`) + note de brouillon en `web-c3-e1`**
  - **Preuves** : [server/exercises/b1-prog-web.js:833-870](file:///home/rd/Desktop/proba/server/exercises/b1-prog-web.js#L833-L870) (`chapitre6.html:371-389`) : les `tests` vérifient mot pour mot `<script>(function(){var t=...,v=...,ev=document.getElementById("v")...})();</script>`, contredisant [chapitre6.html:108](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre6.html#L108) (qui bannit `var`), [chapitre6.html:166](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre6.html#L166) (`querySelector`), et **`hints[1]` (`:846`)** qui dicte `let total = TOTAL, val = VAL`. Par ailleurs, `web-c3-e1` (`:346`, `chapitre3.html:251`) publie la note brute `(échappez ", <, > dans value si besoin? Ici entrées simples alphanumériques)`.
  - **Impact** : L’étudiant qui suit le cours ou l’indice de `web-c6-e3` échoue automatiquement aux tests et se voit forcé de recopier littéralement le `var` de `examples[0]`.
  - **Remédiation** : Refondre `web-c6-e3` en utilisant `const`/`let` et `querySelector` conformément à Ch. 6 (ou valider fonctionnellement/DOM plutôt que sur une chaîne JS minifiée opaque) et nettoyer le brief de `web-c3-e1`.

- **`LANG-C05-02` — Gravité : `ÉLEVÉE` — Rupture de prérequis langage : Node.js `fs` et ES6 imposés dès Ch. 1–5 avant l’enseignement de JS au Ch. 6**
  - **Preuves** : [server/exercises/b1-prog-web.js:11-725](file:///home/rd/Desktop/proba/server/exercises/b1-prog-web.js#L11-L725) injecte `const fs = require('fs'); const lignes = fs.readFileSync(0, 'utf8')...` dans les 15 exercices des chapitres HTTP, HTML et CSS (exigeant `.map`, `.split('|')`, `.filter(Boolean)`, `RegExp`, `Array.from`, `.toFixed(2)`, `Math.ceil`), alors que JavaScript n’est introduit qu’en [chapitre6.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre6.html) et que `fs` n’y est jamais enseigné. De plus `web-c4-e1` (`:485-513`) évalue `--accent` et BEM `.carte--top` absents du Ch. 4.
  - **Impact** : Un apprenant débutant B1 en programmation web (sans JS préalable) est bloqué dès l’Exercice 1 du Ch. 1–5 sur des idiomes Node/ES6 non enseignés, ou réduit à imiter aveuglément les starters.
  - **Remédiation** : Ajouter une leçon ou fiche d’initiation JavaScript CLI en amont (ou proposer des exercices HTML/CSS natifs évalués par analyseur DOM/CSS client comme le simulateur SQL de `b1-sql`), et ajouter une section Variables CSS + BEM au Ch. 4.

- **`SRC-C05-02` — Gravité : `ÉLEVÉE` — Omission des chapitres JS asynchrones (`fetch`, `async/await`, `JSON`, `localStorage`, modules ES6) de `Module 04 - Javascript.pdf`**
  - **Preuves** : `Module 04 - Javascript.pdf` §§14–19 couvre `localStorage`, `Promises`, `async/await`, `fetch`, `JSON`, gestion d’erreurs et modules ES6 ; [chapitre6.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre6.html) s’arrête à la sûreté DOM (`textContent`), sans aborder l’asynchrone ni les échanges réseau. Les 2 maquettes WhatsApp (`06.15.13.jpeg` blog, `06.15.14.jpeg` menu) ne sont pas non plus exploitées dans `exercices.html`, et `Introduction à la Cyber Sécurité B1 IT 2024 - 2025.pdf` est mal classé dans `Prog WEB/`.
  - **Remédiation** : Ajouter un Ch. 7 couvrant `JSON`, `localStorage` et `fetch`/`async-await` (indispensable pont vers `b1-php` / AJAX), intégrer une ou deux maquettes TP HTML/CSS en `exercices.html`, et reclasser le PDF Cybersécurité.

- **`PED-C05-06` — Gravité : `MOYENNE` — Fautes de français, tutoiement/vouvoiement mêlés, titre HTML double-échappé et imprécision Box Model**
  - **Preuves** : [b1-prog-web/exercices/exercices.html:6,9](file:///home/rd/Desktop/proba/b1-prog-web/exercices/exercices.html#L6) (`&amp;amp;`), `:65-68,98,125,127` (tu/vous mêlés) ; [atelier.html:110](file:///home/rd/Desktop/proba/b1-prog-web/atelier.html#L110) (`Modifiez ... change`) ; [chapitre2.html:111,137](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre2.html#L111) (`utilise-les`, `pose`) ; [chapitre4.html:168,174,208,214](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre4.html#L168) (`largeur occupée par le contenu` pour `224px`, `les triplet`, `vérifie/cherche`) ; [chapitre6.html:66,99,174,219,231-232](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre6.html#L66) (`clic`, `écris`, `liste.innerHTML = ""`, `réglé`, `convertis... vous`) ; `pages.js:618-620` (bands tutoiement) ; doublons Q9–Q10 au simulateur d’examen.
  - **Remédiation** : Unifier strictement le vouvoiement, corriger les coquilles et le titre `&amp;amp;`, rectifier le commentaire `:168` du Ch. 4 (`largeur de la boîte (hors marges)`) et `liste.textContent = ""` au Ch. 6.
