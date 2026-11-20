# Audit du cours : b1-prog-web — Programmation Web (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-prog-web`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

### Inventaire complet des supports bruts (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/Prog WEB/`) — 8 fichiers
1. `Module 01 - Introduction au Web.pdf` (intro Web, client/serveur, DNS, URL, HTTP, navigateur/DOM, hébergement/domaine, accessibilité/SEO/performance).
2. `Module 02 - HTML.pdf` (1084 lignes extraites) : HTML5, squelette, texte, listes, liens, images, sémantique, tableaux, formulaires (§10), audio/vidéo (§11), SEO/métadonnées (§12), accessibilité (§13), caractères spéciaux (§15), mini-projet blog.
3. `Module 03 - CSS` (`Module 3 - CSS.pdf`, 1205 lignes extraites) : règles, intégration, sélecteurs, cascade/spécificité, héritage, unités, couleurs, typographie, Box Model, `display`, `position`, Flexbox, Grid, **variables CSS (§15)**, responsive, transitions/animations/transformations 2D-3D (§17–19), **BEM (§22)**.
4. `Module 04 - Javascript.pdf` (1202 lignes extraites) : intégration, console, variables (`let`/`const`), types, opérateurs, conditions, boucles, fonctions, tableaux, objets, DOM, événements, formulaires, **`localStorage` (§14)**, **`Promises` et `async/await` (§15)**, **`fetch` (§16)**, **`JSON` (§17)**, gestion d’erreurs (§18), **modules ES6 (§19)**.
5. `0549-apprenez-a-coder-en-html5-et-en-css3.pdf` (3002 lignes extraites, tutoriel HTML5/CSS3 complémentaire : bases, `font-*`, `text-*`, boîtes, background, audio/vidéo, tableaux, formulaires).
6. **`Introduction à la Cyber Sécurité B1 IT 2024 - 2025.pdf`** (4515 lignes extraites, Alex Nadjak Kan'Sam Ph.D) : cours complet de 7 modules de **Cybersécurité** (CIA, menaces/vulnérabilités, RGPD, incidents) — **document hors sujet mal classé dans `Prog WEB/`** (aucun lien direct avec HTML/CSS/JS, relève de `b1-cyber`).
7. `WhatsApp Image 2026-05-22 at 06.15.13.jpeg` : Maquette graphique d’article de blog **« Le Carnet — Pourquoi apprendre le HTML reste essentiel en 2026 »** (Kokou A.).
8. `WhatsApp Image 2026-05-22 at 06.15.14.jpeg` : Maquette graphique de menu de restaurant **« L'ÉLOQUENCE — La Table d'Awa »** (Entrées / Plats en 2 colonnes).

### Comparaison Sources brutes vs Cours publié
- **Ajouts pertinents justifiés dans le code source** ([server/content/b1-prog-web.js:8-11](file:///home/rd/Desktop/proba/server/content/b1-prog-web.js#L8-L11)) : Le Ch. 3 (Formulaires + XSS) et le Ch. 5 (Responsive) enrichissent judicieusement les modules 02 et 03 en vue des évaluations.
- **Écarts majeurs relevés** :
  1. **Omission de la moitié finale de `Module 04 - Javascript.pdf`** : `localStorage`, `Promises`, `async/await`, `fetch`, `JSON`, `try/catch` et les modules ES6 (`import/export`) sont totalement absents du Ch. 6.
  2. **Omission des variables CSS & BEM dans le Ch. 4** alors qu’ils figurent dans `Module 3 - CSS.pdf` (§15 et §22) ET qu’ils sont testés dans l’exercice `web-c4-e1` !
  3. **Omission des maquettes TP visuelles WhatsApp** (« Le Carnet » et « La Table d'Awa ») et des éléments `<audio>`/`<video>`, transitions/animations CSS (`@keyframes`) des Modules 02–03.
  4. **Fichier mal classé** : `Introduction à la Cyber Sécurité B1 IT 2024 - 2025.pdf` appartient à l’UE Cybersécurité (`b1-cyber`).

---
