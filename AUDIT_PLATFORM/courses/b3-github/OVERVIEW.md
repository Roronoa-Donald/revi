# Audit du cours : `b3-github` — Git & GitHub B3 (B3)
> **Navigation Cours `b3-github`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-github` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **29/48 (60.4 % strict)**, **30/48 (62.5 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (shell: 18) totalisant **99** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `shell` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **OUI (trompeur)** · Double échappement `&amp;amp;` dans `index.html` : **2** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (CONFIRMÉ) : (1) Le rapport initial du Cluster 14 indiquait par erreur `0/48 (0,0 %)` de biais de longueur QCM ; la mesure réelle directe établit **`29 / 48 (60,4 %)`** strict et **`30 / 48 (62,5 %)`** (`34/48` avec balises) ex-æquo inclus. (2) **`REV-P2-01` [CRITIQUE]** : Tout comme `docker`, les **18/18 starters Bash** (`gh3-c1-e1..c6-e3`) commencent par `input_data="$(cat)"`, vidant `stdin` dès la ligne 4.

---

## OVERVIEW
- **Identifiant et Niveau** : `b3-github` (`idPrefix: gh3`, niveau Bachelor 3 / `b3`, Cluster 14 — Ingénierie Logicielle, Contrôle de Version & CI/CD).
- **Titre déclaré** : *« Git & GitHub B3 — Modèle Objet, Fusions Avancées, Reflog, CI/CD Actions & Sécurité du Dépôt »* (`server/content/b3-github.js:31`).
- **Architecture de génération** : Module principal `server/content/b3-github.js` + 13 sous-modules dans `server/content/b3-github/` (`chapitre1.js` à `chapitre6.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, `pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`, `pages/helpers.js`).
- **Pages HTML servies (`b3-github/`)** : 15 fichiers (les 13 pages HTML du standard B3 incluant `chapitres/examens.html` et `chapitres/exercices.html`, plus `assets/css/cours.css` et `assets/js/cours.js`).
- **Catalogue d'exercices** : `server/exercises/b3-github.js` agrégeant `server/exercises/b3-github/chapitre1.js` à `chapitre6.js` (18 exercices, `gh3-c1-e1` à `gh3-c6-e3`, tous déclarés en `language: "shell"` / Bash).
- **Verdict synthétique** : Le cours théorique est d'un niveau d'ingénierie B3 remarquable, creusant l'architecture interne de Git bien au-delà du cours B1 (`b1-git`) : plomberie CAS/Merkle (`blob`, `tree`, `commit`, `tag`), algorithmes de fusion LCA/3-way/ORT et `git rebase -i`, sauvetage via `git reflog` et recherche dichotomique `git bisect`, gouvernance (Git Flow vs GitHub Flow vs Trunk-Based, signature GPG/SSH, Conventional Commits 1.0.0), sécurité des pipelines GitHub Actions (matrices et prévention des injections shell CWE-78 via `${{ github.event... }}`) et administration avancée (Git LFS, hooks, purge d'historique `git-filter-repo`). Les **48 questions QCM** (8 par chapitre) présentent **0,0 % de biais de longueur (0/48)** et une distribution idéale `[12, 12, 12, 12]`, avec **36 flashcards** et **0 corruption regex `mastery`**. En revanche, l'audit révèle **trois problèmes majeurs sur les exercices et l'alignement langage** :
  1. **Échec 100 % (`0/18`, HTTP 503) des exercices `shell` sur la plateforme sans fournisseur distant (`PISTON_URL` / `OANOR_API_KEY`)** : bien que les 18 solutions Bash passent **18/18** lorsqu'on les exécute localement via `/bin/bash`, le langage `shell` ne dispose d'aucun moteur d'exécution côté navigateur ni d'un fallback local dans `server/services/execution/index.js`, bloquant toute soumission d'exercice en mode hors-Piston.
  2. **Simulation artificielle en Bash sans aucune commande `git` réelle** : aucun des 18 exercices n'exécute la commande `git` sur un vrai dépôt temporaire ; l'étudiant doit coder en Bash pur (tableaux associatifs `declare -A`, `BASH_REMATCH`, `nameref` `local -n`) des parseurs de formats textuels ad hoc (`OBJECT type=blob content=...`, `COMMIT id=C1 parents=NONE`, `TODO action=pick...`) — y compris un algorithme de calcul du *Lowest Common Ancestor* (LCA) sur un DAG en Bash (`gh3-c2-e1`) !
  3. **Dérive documentaire Python 3 vs Bash dans les pages publiques** : `b3-github/index.html` (`server/content/b3-github/pages/accueil.js:110`) et `b3-github/chapitres/exercices.html` (`pages/examens-exercices.js:195`) annoncent une *« Console Python 3 avec éditeur intégré »* et *« 18 exercices de programmation en Python 3 »* alors que tous les labs sont en **Bash (`data-language="shell"`)**.

---


---

## CONSTATS_PROVISOIRES

### `EXO-C14-GH3-01` — Les 18 exercices `shell` n'exécutent aucune commande `git` réelle, imposent de coder des algorithmes de graphes (LCA sur DAG en `n1`) en Bash pur, et échouent en HTTP 503 sans Piston/Oanor
- **Gravité** : Majeure
- **Preuves** : `server/exercises/b3-github/chapitre1.js` à `chapitre6.js` (`gh3-c1-e1` à `gh3-c6-e3`, `language: "shell"`), en particulier `gh3-c2-e1` (`chapitre2.js:5-59`, calcul de LCA sur DAG en Bash pur au niveau `n1`) et `gh3-c1-e1` (`chapitre1.js:48`, dépendance cachée à `export LC_ALL=C` pour `${#content}` en UTF-8).
- **Impact** : Sans `PISTON_URL` ou `OANOR_API_KEY`, aucun des 18 exercices ne peut être validé par l'étudiant (erreur 503). De plus, même avec un serveur d'exécution Bash, l'étudiant ne tape pas une seule commande `git` sur les 18 exercices et doit maîtriser `declare -A`, `local -n` et `BASH_REMATCH` pour simuler des structures de graphes bien plus naturelles en Python.
- **Remédiation** : Soit convertir ces 18 simulateurs algorithmiques de graphes/parsers (déjà conçus sur un protocole `stdin`/`stdout` `KEY=VALUE`) en **Python 3** (exécutable à 100 % dans le navigateur via Skulpt sans serveur distant et parfaitement aligné avec `accueil.js:110`), soit initialiser un vrai dépôt Git temporaire (`git init`) dans les exercices Bash pour que l'étudiant exécute de vraies commandes `git hash-object`, `git ls-tree`, `git rev-parse`, `git merge-base` et `git bisect`.

### `LANG-C14-GH3-01` — Contradiction entre `accueil.js` / `examens-exercices.js` (qui promettent une « Console Python 3 » et « 18 exercices en Python 3 ») et les ateliers réellement configurés en Bash (`data-language="shell"`)
- **Gravité** : Moyenne
- **Preuves** : `server/content/b3-github/pages/accueil.js:110` (*« Console Python 3 avec éditeur intégré pour simuler les arbres d’objets Git, inspecter les commits et auditer les workflows GitHub Actions. »*, rendu dans `b3-github/index.html` et `b3-github/sommaire.html`) et `server/content/b3-github/pages/examens-exercices.js:195` (`description: 'Répertoire complet des 18 exercices de programmation en Python 3 du cours Git & GitHub B3.'`), face à `atelier.html` (`data-language="shell"`) et `server/exercises/b3-github/*.js` (`language: "shell"`).
- **Impact** : Information contradictoire affichée dès la page d'accueil et le sommaire du cours.
- **Remédiation** : Aligner les textes de `pages/accueil.js:110` et `pages/examens-exercices.js:195` sur le langage effectif des exercices, et corriger les 2 occurrences de double échappement `&amp;amp;` dans `b3-github/index.html`.
