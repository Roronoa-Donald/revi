# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `preparation-web` (Preparation Web B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `preparation-web`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT

### Piste HTML — Projets 1 à 5 (`preparation-web/assets/js/projects.js` & `server/preparation-content.js:4-133`)
- **Projet 1 (`1. Carte de profil`)** : 6 étapes guidées. Enseigne `<section>`, `<img>`, `<h1>`, `<p>`, `<ul>/<li>`, `<a>` et l'attribution des classes CSS (`.profile-card`, `.profile-avatar`, etc.).
- **Projet 2 (`2. Fiche produit`)** : 7 étapes. Introduit `<article>` et `<button class="buy-button">`.
- **Projet 3 (`3. Formulaire`)** : 8 étapes. Couvre `<form>`, `<label>`, `<input>` (`text`, `email`, `password`, `checkbox`, `radio`), `<select>` et `<textarea>`.
- **Projet 4 (`4. Mini CV`)** : 6 étapes. Structure sémantique avec `<header>`, `<section class="cv-section">`, listes de compétences et lien `mailto:`.
- **Projet 5 (`5. Mini portfolio`)** : 5 étapes. Combine `<main>`, section hero, grille de projets (`.project-grid` / `<article class="project-card">`) et section contact.
- **Critique pédagogique (Projets 1 à 5)** : Chaque étape affiche un mémo concis, un exemple de syntaxe et une consigne précise, avec aperçu visuel immédiat dans l'`iframe`. En revanche, **la quasi-totalité des textes des projets, des solutions et de l'interface est rédigée sans accents français** (ex. `server/preparation-content.js:392-409` : `"Etudiante web"`, `"J aime creer des interfaces claires"`, `"Sac a dos urbain"`, `"Poignee renforcee"`, `"Etudiante en reseaux"`, `"Competences"`, `"Creativite"` ; `preparation-web/index.html:153,178,220` : `"Precedent"`, `"Reinitialiser"`, `"Apercu temps reel"`, `"Resultat"`), ce qui dégrade fortement la qualité linguistique perçue.

### Piste JavaScript & Projet Final — Projets 6 à 12 (`preparation-web/assets/js/projects.js` & `server/preparation-content.js:134-388`)
- **Projet 6 (`6. Message dynamique`)** : 4 étapes. Sélection `#messageText` et `#changeMessageBtn`, fonction `changeMessage()`, modification de `textContent` au clic.
- **Projet 7 (`7. Carte interactive`)** : 5 étapes. Variable d'état booléenne `isActive`, bascule `toggleStatus()` avec `classList.toggle` et mise à jour du badge `#statusBadge`.
- **Projet 8 (`8. Compteur`)** : 4 étapes. Variable numérique `score`, fonction `incrementer()` incrémentant `#countValue`.
- **Projet 9 (`9. Quiz`)** : 4 étapes. Sélection multiple `querySelectorAll('.answer')`, lecture de l'attribut `data-correct` via `dataset.correct`, mise à jour de `#quizFeedback` et `#quizScore`.
- **Projet 10 (`10. Todo list`)** : 4 étapes. Lecture de `#todoInput.value`, création dynamique de nœud DOM `document.createElement('li')` et insertion `appendChild` dans `#todoList`.
- **Projet 11 (`11. Calculatrice`)** : 4 étapes. Conversion numérique `Number()` / `parseFloat()`, lecture de l'opérateur `data-op` (`+`, `-`, `*`, `/`), affichage dans `#calcResult`.
- **Projet 12 (`12. Pierre Papier Ciseaux`)** : 5 étapes. Tableau `choices`, tirage aléatoire `Math.floor(Math.random() * choices.length)`, comparaison des coups `playRound()`, affichage dans `#resultMessage` et remise à zéro `resetGame()`.

---
