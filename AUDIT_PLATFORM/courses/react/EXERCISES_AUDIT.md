# Audit du cours : `react` — React (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `react`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/react/chapitre1.js` à `chapitre6.js`)
*(Note technique : toutes les solutions 18/18 passent à 100 % sous Node.js local `/usr/bin/node` ; l'échec `err=[object Object]` du harnais générique provenait uniquement d'un appel sans binaire Piston distant, tandis que `tests/exercise-solutions.test.js` valide bien les 18 solutions en local).*

| ID | Ch. | Niv. | Langage | Titre | Tests | Exécution Node local | Starter vide | Anomalies pédagogiques / techniques |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :--- |
| `rx2-c1-e1` | 1 | `n1` | `javascript` | Créer un React Element (createElement) | 3 | PASS (3/3) | Rejeté (0/3) | CLI Node `fs.readFileSync(0)`, simple `JSON.stringify` sans React |
| `rx2-c1-e2` | 1 | `n1` | `javascript` | Rendu conditionnel JSX | 3 | PASS (3/3) | Rejeté (0/3) | Concaténation de chaîne `<Dashboard user="..." />` via `console.log` |
| `rx2-c1-e3` | 1 | `n2` | `javascript` | Décomposition en arbre de composants | 3 | PASS (3/3) | Rejeté (0/3) | Impression de texte indenté en console au lieu d'écrire des composants |
| `rx2-c2-e1` | 2 | `n1` | `javascript` | Valeurs par défaut des props | 3 | PASS (3/3) | Rejeté (0/3) | Parsing de chaîne `nom role` sur `stdin`, aucune fonction composant |
| `rx2-c2-e2` | 2 | `n1` | `javascript` | Composition et prop children | 3 | PASS (3/3) | Rejeté (0/3) | Écrit `class="..."` au lieu de `className="..."` en JSX ! |
| `rx2-c2-e3` | 2 | `n2` | `javascript` | Déstructuration et filtrage de props | 3 | PASS (3/3) | Rejeté (0/3) | Parsing manuel `k=v` par `.split('=')` au lieu de déstructuration JS |
| `rx2-c3-e1` | 3 | `n1` | `javascript` | Simulateur du Hook useState | 4 | PASS (4/4) | Rejeté (0/4) | Boucle `for` impérative qui mute `let count` (contraire à `useState`) |
| `rx2-c3-e2` | 3 | `n1` | `javascript` | Validation d'input contrôlé (onChange) | 4 | PASS (4/4) | Rejeté (0/4) | Simple test regex sur une chaîne `stdin`, aucun événement `onChange` |
| `rx2-c3-e3` | 3 | `n2` | `javascript` | Mise à jour immuable d'un tableau d'état | 3 | PASS (3/3) | Rejeté (0/3) | Pertinent sur `.filter` / `[...arr, x]`, mais en script CLI Node |
| `rx2-c4-e1` | 4 | `n1` | `javascript` | Génération de liste avec la prop key | 3 | PASS (3/3) | Rejeté (0/3) | `console.log` de `<li key="...">` en texte ; backticks bruts dans `hints[1]` |
| `rx2-c4-e2` | 4 | `n1` | `javascript` | Filtrage dynamique de liste | 3 | PASS (3/3) | Rejeté (0/3) | Bon exercice `.filter()`, mais aucun composant React |
| `rx2-c4-e3` | 4 | `n2` | `javascript` | Opérateur court-circuit (&&) | 3 | PASS (3/3) | Rejeté (0/3) | Utilise `class="badge"` (HTML) au lieu de `className="badge"` (JSX) |
| `rx2-c5-e1` | 5 | `n1` | `javascript` | Détection de changement de dépendances (useEffect) | 4 | PASS (4/4) | Rejeté (0/4) | Compare des chaînes `stdin` avec `Object.is` (ne teste pas les références d'objets) |
| `rx2-c5-e2` | 5 | `n1` | `javascript` | Machine d'états d'une requête API | 3 | PASS (3/3) | Rejeté (0/3) | `if/else` affichant une chaîne `<Spinner ... />` sur `stdout` |
| `rx2-c5-e3` | 5 | `n2` | `javascript` | Nettoyage d'effet (Cleanup function) | 3 | PASS (3/3) | Rejeté (0/3) | Traduit `"MOUNT"` en `"Timer demarre"` dans un `forEach` sans aucun timer ni hook |
| `rx2-c6-e1` | 6 | `n1` | `javascript` | Paramètres de route dynamiques (useParams) | 4 | PASS (4/4) | Rejeté (0/4) | Réimplémente le routeur par `.split('/')` au lieu d'utiliser `useParams()` |
| `rx2-c6-e2` | 6 | `n1` | `javascript` | Garde de navigation côté client et composant Navigate | 3 | PASS (3/3) | Rejeté (0/3) | `console.log('<Navigate to="/login" replace />')` |
| `rx2-c6-e3` | 6 | `n2` | `javascript` | Architecture d'état par Reducer (useReducer) | 3 | PASS (3/3) | Rejeté (0/3) | Mute `let total` dans une boucle au lieu d'écrire une fonction `reducer(state, action)` |

### Zoom sur les anomalies majeures des exercices
1. **Confusion entre attribut HTML `class` et prop JSX `className` (`rx2-c2-e2` et `rx2-c4-e3`)** :
   - Dans `server/content/react/chapitre1.js`, le cours enseigne (à juste titre) qu'en JSX il est obligatoire d'écrire `className="..."` car `class` est un mot réservé en JavaScript.
   - Or, les exercices `rx2-c2-e2` (`server/exercises/react/chapitre2.js:47-83`) et `rx2-c4-e3` (`server/exercises/react/chapitre4.js:93-129`) obligent l'étudiant à afficher `<div class="card card-info">` et `<span class="badge">` avec `class=` ! Si l'étudiant applique son cours React et écrit `className=`, tous les tests échouent.
2. **Dénaturation de `useState`, `useEffect`, `useParams` et `useReducer` (`rx2-c3-e1`, `rx2-c5-e3`, `rx2-c6-e1`, `rx2-c6-e3`)** :
   - Au lieu de faire écrire à l'étudiant une vraie fonction composant `function Counter({ initial })` ou une vraie fonction pure `function cartReducer(state, action)` testée par un harnais JS qui appelle sa fonction, tous les starters imposent de parser `fs.readFileSync(0, 'utf8')` ligne par ligne et d'écrire une boucle impérative qui mute une variable globale `let count` ou `let total`.

---
