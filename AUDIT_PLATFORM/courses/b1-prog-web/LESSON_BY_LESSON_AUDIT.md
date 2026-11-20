# Audit du cours : b1-prog-web — Programmation Web (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-prog-web`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Le Web : clients, serveurs, URL et HTTP ([chapitre1.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre1.html))
- **A. Intro** : Excellente mise en situation sur l’erreur 404 et le dialogue client-serveur (`:65-67`).
- **B. Explication** : Très juste techniquement (y compris la nuance fine sur l’idempotence RFC 9110 de `GET/HEAD/PUT/DELETE/OPTIONS/TRACE` et sur `401` vs `403`, `:140,164`). *Point faible* : aucune mention des ports standards (`80`/`443`) ou du DNS dans le corps alors que le diagramme montre `:443` et qu’un distracteur QCM Q1 parle de DNS.
- **C. Exemples** : Requête/réponse HTTP brute, diagramme ASCII de l’URL (`:107-109`), page squelette HTML/CSS/JS avec `defer` (`:179-191`).
- **D. Mémorisation** : Mnémotechnique « POST pousse, PUT pose » et encadré sur l’ordre de parsing HTML/JS efficaces.
- **E. Vérification / QCM** : 6 QCM rigoureux et bien alignés sur les subtilités du cours (`Module 1` Q1–Q6).

### Chapitre 2 — HTML : structure, sémantique et contenu ([chapitre2.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre2.html))
- **A. Intro** : Clair sur le rôle sémantique du HTML pour l’accessibilité et le SEO (`:65-67`).
- **B. Explication** : Très complète et rigoureuse (`<!DOCTYPE html>`, `lang`, `charset`, `viewport`, `main/article/section`, `h1..h6`, `ul/ol/dl`, `a` + `rel="noopener"`, `img` + `alt=""`, `table/caption/th scope`). *Défauts rédactionnels* : mélange tutoiement/vouvoiement à `:111` (*« utilise-les »*) et `:137` (*« Si vous hésitez, pose la question »*).
- **C. Exemples** : Complets (`<form>` gardé pour Ch. 3) ; `:210` annonce bien l’exercice 3 (`web-c2-e3`) sur le plan de titres.
- **D. Mémorisation** : Bonne distinction `<b>/<i>` vs `<strong>/<em>`, réflexe de relecture sans CSS (`:222`).
- **E. Vérification / QCM** : 6 QCM clairs, fidèles aux sections 1–6.

### Chapitre 3 — Formulaires, validation et sécurité des entrées ([chapitre3.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre3.html))
- **A. Intro** : Pertinente (« écrire deux fois la même règle : aider l’utilisateur, se protéger », `:65-67`).
- **B. Explication** : Très pédagogique sur `name`, `GET` vs `POST`, `label for` vs `placeholder`, `textarea`, `fieldset/legend`, limites de la validation client face à `curl`, mécanisme XSS.
- **C. Exemples** : **BUG CRITIQUE DE RENDU à `:180-184`** (`chapitres-1-3.js:660-664`) : dans l’exemple de la fonction `echapper(texte)` sous `// si le HTML est indispensable...`, les chaînes de remplacement `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;` ont été décodées par le navigateur car écrites sans double échappement HTML dans `code([...])`. Le lecteur voit à l’écran :
  `.replace(/&/g, "&")` / `.replace(/</g, "<")` / `.replace(/>/g, ">")` / `.replace(/"/g, """)` / `.replace(/'/g, "'")` — code syntaxiquement invalide qui casse l’apprentissage de `web-c3-e3` !
- **D. Mémorisation** : Encadrés mnémotechniques efficaces (`texte ou balisage ?`, `la règle des deux validations`).
- **E. Vérification / QCM** : 6 QCM clairs (`name`, `min/max`, `placeholder`, validation client, `textContent`, ordre `&`).

### Chapitre 4 — CSS : sélecteurs, cascade et modèle de boîte ([chapitre4.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre4.html))
- **A. Intro** : Situation parlante (règle CSS ignorée, `:65-67`).
- **B. Explication** : Explication exemplaire du calcul de spécificité `(identifiants, classes, types)` sans addition naïve (`:140-147`) et de la différence `content-box` vs `border-box` (`:160-175`).
  - *Imprécision technique (`:168` & `:174`)* : le commentaire CSS `:168` nomme `200 + 20 + 4 = 224px` « *largeur occupée par le contenu* » au lieu de *largeur de la boîte (hors marges)* ; de même `:174` dit « *300 px de contenu, padding et bordure compris* » (ambigu).
  - *Omission critique* : aucune mention des **variables CSS (`--accent`, `var()`)** ni du **BEM (`.carte--top`)**, pourtant testés dès `web-c4-e1`.
  - *Fautes & ton* : `:208` *« les triplet »* (sans `s`) ; `:214` tutoiement isolé (*« vérifie d’abord... cherche... »*).
- **C. Exemples** : Clairs mais sans exemple de variables CSS ni de combinateur `>` / `+` (pourtant testé dans `exercices.html:98`).
- **D. Mémorisation** : Bon encadré DevTools et `rem` vs `px`.
- **E. Vérification / QCM** : 6 QCM justes et pertinents.

### Chapitre 5 — CSS : mise en page, flexbox et responsive ([chapitre5.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre5.html))
- **A. Intro** : Clair sur le flux normal (`:65-67`).
- **B. Explication** : Très structurée : décision 1D vs 2D vs `position`, `display`, Flexbox (`justify-content`, `align-items`, `gap`, `flex: 1 1 260px`), Grid (`repeat(3, 1fr)`, `auto-fit` vs `auto-fill`, `grid-column: 1 / -1`), responsive mobile-first et paliers `600px`/`900px`, `clamp()`. *Point à noter* : `grid-row` et `grid-column` avec numéro de ligne simple (utilisés dans `web-c5-e3`) ne sont montrés qu’avec `grid-column: 1 / -1`.
- **C–E** : Exemples propres (manque un exemple d’unité `fr` combinée à `minmax(min(240px, 100%), 1fr)` comme dans `formules.html:203`) ; 6 QCM pertinents et sans erreur.

### Chapitre 6 — JavaScript : le DOM et les événements ([chapitre6.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre6.html))
- **A. Intro** : Situation réaliste, mais contient une faute d’orthographe dès la 1re ligne (`:66`: *« l’utilisateur clic sur un bouton »* au lieu de *« clique »*).
- **B. Explication** :
  - Bon exposé sur `defer` vs `async` (`:85-96`), `const`/`let` vs `var` (`:108`: *« var appartient au JavaScript d’avant 2015 : on ne l’utilise plus »*), `===` (`:124`), `map`/`filter`/`sort` + `localeCompare` (`:133-155`), DOM (`querySelector`, `createElement`, `textContent`), événements et délégation (`:193-216`), sûreté (`:228-240`).
  - *Contradiction interne (`:174`)* : utilise `liste.innerHTML = "";` pour vider une liste alors que `formules.html:230` et `exercices.html:245` montrent `textContent = ""` pour rester cohérent avec l’interdiction de `innerHTML`.
  - *Omissions graves par rapport aux exercices* : Ch. 6 ne montre JAMAIS `fs.readFileSync`, `.pop()`, `.join()`, `Number.isNaN` dans un code d’entrée CLI, ni `document.getElementById()` (exigé en `web-c6-e3` !) ni les IIFE `(function(){...})()`.
  - *Fautes & ton* : `:66` (`clic`), `:99` (`écris`), `:219` (`réglé le problème` au lieu de `règle`), `:231-232` mélange tu/vous (*« convertis, puis valide... teste le résultat avant de vous en servir »*).
- **C–E** : Exemples clairs ; 6 QCM pertinents (dont Q5 et Q6 seront toutefois dupliqués à l’identique dans `simulateur-examen.html`).

---
