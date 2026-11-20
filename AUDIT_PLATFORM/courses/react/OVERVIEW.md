# Audit du cours : `react` — React (B2)
> **Navigation Cours `react`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `react` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **50** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **32/50 (64 % strict)**, **34/50 (68 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[17, 17, 16, 0]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (javascript: 18) totalisant **58** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `javascript` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (CONFIRMÉ — ÉLEVÉE) : `server/content/react/pages/accueil.js:140` génère un saut de ligne littéral dans `.split("\n")` dans `react/atelier.html:78-80` (`MON-004` / `REV-P1-03`), levant une `SyntaxError` immédiate à l’exécution.

---

## OVERVIEW
- **Identifiant et Niveau** : `react` (`idPrefix: rx2`, niveau Bachelor 2 / `b2`, Cluster 10 — Développement Web, Mobile & UI).
- **Titre déclaré** : *« React B2 — composants, JSX, hooks, state, effets et React Router »* (`server/content/react.js:31`).
- **Architecture de génération** : Module principal `server/content/react.js` + 13 sous-modules dans `server/content/react/` (`chapitre1.js` à `chapitre6.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, `pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`, `pages/helpers.js`).
- **Pages HTML servies (`react/`)** : 19 fichiers au total, soit les 13 pages du kit (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`) + assets du kit (`cours.css`, `cours.js`, `qcm.js`) **plus 4 fichiers orphelins de l'ancienne version** (`qcm-100.js` de 1 303 lignes, `assets/css/style.css`, `assets/js/main.js`, `assets/js/qcm-page.js`).
- **Catalogue d'exercices** : `server/exercises/react.js` agrégeant `server/exercises/react/chapitre1.js` à `chapitre6.js` (18 exercices, `rx2-c1-e1` à `rx2-c6-e3`, déclarés en `language: "javascript"`).
- **Supports bruts identifiés** : Aucun PDF externe dans `proba_archives_raw/`, mais un recueil interne `scripts/questions-react.js` et le fichier legacy `react/qcm-100.js` (100 questions QCM détaillées).
- **Verdict synthétique** : Le contenu théorique des 6 chapitres est moderne (React 18/19, Vite, composants fonctionnels, hooks `useState`, `useEffect`, `useReducer`, React Router v6), rigoureux et bien écrit. Cependant, **la modalité d'évaluation pratique (`server/exercises/react/chapitre1.js` à `chapitre6.js`) souffre d'une dénaturation pédagogique majeure** :
  1. **Zéro React, zéro JSX, zéro DOM dans les 18 exercices** : faute d'environnement React/JSX dans le bac à sable d'exécution, les 18 exercices sont de simples scripts Node.js en ligne de commande (`const fs = require('fs'); fs.readFileSync(0, 'utf8')`) qui lisent `stdin` et font des `console.log()` de chaînes HTML/JSX concaténées à la main (``console.log(`<Dashboard user="${identifiant}" />`)``).
  2. **Antinomie directe avec les principes de React** : demander à un étudiant B2 de générer du JSX par concaténation de chaînes de caractères (`template literals`) dans `console.log` lui enseigne exactement l'anti-pattern que React et JSX ont été créés pour remplacer (et introduit des réflexes de concaténation brute vulnérables aux XSS).
  3. **Biais de longueur élevé dans les QCM** : **32/50 (64,0 % strict, 35/50 = 70,0 % ex-aequo)** des questions QCM des chapitres ont pour bonne réponse l'option la plus longue (jusqu'à 7/8 = 87,5 % au Chapitre 5).

---


---

## CONSTATS_PROVISOIRES

### `LANG-C10-REACT-01` — Les 18 exercices React n'utilisent ni React, ni JSX, ni composants fonctionnels (scripts CLI Node `stdin`/`stdout`)
- **Gravité** : Critique
- **Preuves** : `server/exercises/react/chapitre1.js:10-135` à `chapitre6.js:10-130` (tous les 18 starters commencent par `const fs = require('fs'); const lignes = fs.readFileSync(0, 'utf8').trim().split('\n');` et vérifient un `console.log` de chaînes).
- **Impact** : Un étudiant peut valider 100 % des 18 exercices du cours React B2 sans jamais avoir écrit un seul composant React `function Comp({ prop })`, ni un seul appel à `useState`, `useEffect`, `useParams` ou `useReducer`.
- **Remédiation** : Même sous Node.js sans transpileur Babel, les exercices doivent faire écrire de vraies fonctions JavaScript (ex. `function reducer(state, action)`, `function filterItems(items, query)`, ou un composant retournant un arbre d'éléments via un mini-helper `h(type, props, ...children)`) appelées par un code de test injecté, au lieu de faire parser `stdin` et concaténer des chaînes HTML.

### `EXO-C10-REACT-01` — Contradiction JSX : `rx2-c2-e2` et `rx2-c4-e3` exigent l'attribut HTML `class=` au lieu de `className=`
- **Gravité** : Majeure
- **Preuves** : `server/exercises/react/chapitre2.js:52-82` (`<div class="card card-${variante}">`) et `server/exercises/react/chapitre4.js:98-127` (`<span class="badge">${nb}</span>`), alors que `server/content/react/chapitre1.js` enseigne que JSX impose `className`.
- **Impact** : Pénalise les étudiants qui appliquent la syntaxe JSX enseignée dans le chapitre et renforce une erreur syntaxique classique en React.
- **Remédiation** : Remplacer `class=` par `className=` dans les énoncés, exemples, tests et solutions de `rx2-c2-e2` et `rx2-c4-e3` (ou accepter les deux).

### `PED-C10-REACT-01` — Biais de longueur marqué dans les QCM de chapitres (64,0 % strict, 70,0 % ex-aequo)
- **Gravité** : Moyenne
- **Preuves** : `server/content/react/chapitre4.js` (6/8 = 75,0 % strict, 7/8 = 87,5 % ex-aequo), `chapitre5.js` (7/8 = 87,5 % strict) ; total sur le cours : 32/50 (64,0 % strict) et 35/50 (70,0 % ex-aequo).
- **Impact** : Permet de deviner la bonne réponse aux deux tiers des questions QCM sur la seule longueur du texte.
- **Remédiation** : Étoffer les distracteurs courts dans `server/content/react/chapitre1.js` à `chapitre6.js`.

### `SRC-C10-REACT-01` — Fichiers legacy orphelins servis dans `react/` (`qcm-100.js`, `qcm-page.js`, `main.js`, `style.css`)
- **Gravité** : Mineure
- **Preuves** : `react/qcm-100.js` (1 303 lignes), `react/assets/js/qcm-page.js`, `react/assets/js/main.js`, `react/assets/css/style.css`.
- **Impact** : Alourdit le bundle statique `dist/` avec d'anciens scripts inutilisés par le kit.
- **Remédiation** : Supprimer ou archiver les 4 fichiers orphelins hors du répertoire servi `react/`.
