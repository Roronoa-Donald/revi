# Audit du cours : `react` — React (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `react`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT
- **Cohérence de la progression B1 → B2** :
  - En B1 (`b1-prog-web`), l'apprenant a découvert HTML5, CSS3 et les bases de JavaScript/DOM.
  - Le Chapitre 1 de `react` B2 assure une transition soignée grâce à une 5e section dédiée (*« Pour aller plus loin : Rappels JavaScript ES6+ indispensables pour React »* dans `server/content/react/chapitre1.js`) couvrant déstructuration, fonctions fléchées, opérateur spread/rest et méthodes de tableaux (`map`, `filter`).
  - L'enchaînement des 6 chapitres est exemplaire :
    1. Modèle déclaratif `UI = f(state)`, Vite, JSX et `createRoot`.
    2. Composants fonctionnels, `props`, déstructuration, valeurs par défaut, composition via `children` et flux unidirectionnel.
    3. État local `useState`, mises à jour fonctionnelles `setCount(prev => prev + 1)`, événements synthétiques, formulaires contrôlés et immutabilité.
    4. Rendu conditionnel (`? :`, `&&` et le piège du `0 &&`), listes `.map()`, rôle de la prop `key` dans la réconciliation Virtual DOM, état dérivé.
    5. Effets de bord `useEffect`, tableau de dépendances (`Object.is`), fonction de nettoyage (`cleanup`), appels `fetch` asynchrones avec machine d'états `loading / data / error` et `AbortController`.
    6. Navigation SPA avec React Router v6 (`BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `useParams`, `Navigate`, `Outlet`), distinction garde UI vs sécurité serveur, et `useReducer`.
- **Hygiène des métadonnées `free`** : Seul `chapitre1.js` définit `free: true` ; `chapitre2.js` à `chapitre6.js` laissent `free: undefined`.

---
