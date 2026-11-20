# Audit du cours : `api-rest-flask` — API REST avec Flask (B2)
> **Navigation Cours `api-rest-flask`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `api-rest-flask` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **26/48 (54.2 % strict)**, **27/48 (56.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (python: 18) totalisant **63** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `python` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Intitulé officiel** : *API REST avec Flask B2 — Architecture REST, Routage, Statuts HTTP, Validation et CRUD* (`server/content/api-rest-flask.js:31`).
- **Niveau cible** : Bachelor 2 (`b2`), identifiant d'exercices `fl2`.
- **Architecture du contenu** : Cours généré via `scripts/generate-courses.js` et `scripts/course-kit.js` à partir de `server/content/api-rest-flask.js` et de 13 sous-modules dans `server/content/api-rest-flask/` (`chapitre1.js` à `chapitre6.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, `pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`, `pages/helpers.js`).
- **Volume** : 6 chapitres, 48 questions QCM (8 par chapitre), 36 flashcards (6 par chapitre), 18 exercices Python (`server/exercises/api-rest-flask/chapitre1.js` à `chapitre6.js`), 1 atelier libre (`atelier.html`), 1 fiche mémo (`chapitres/formules.html`), 1 page d'examens blancs (`chapitres/simulateur-examen.html`, 2 sujets de 4 exercices) et 1 projet fil conducteur (*BookStore API* dans `exercices/exercices.html`).
- **Verdict synthétique** : Le cours théorique est bien structuré, progressif et pertinent pour des étudiants de B2 (du protocole HTTP jusqu'aux Blueprints, SQLAlchemy et Gunicorn). En revanche, il souffre de **quatre défauts majeurs** :
  1. **Aucun des 18 exercices n'utilise Flask** : tous sont des scripts Python CLI (`input()` / `sys.stdin` $\to$ `print()`) qui réimplémentent manuellement le parsing HTTP ou JSON sans jamais importer `flask`.
  2. **Deux exemples Flask du cours contiennent une `IndentationError` Python** (`chapitre1.js:110` et `chapitre4.js:110`).
  3. **Biais de longueur massif dans les QCM** : 26/48 bonnes réponses (54,2 %) sont strictement les plus longues, culminant à **8/8 (100 %)** au chapitre 6.
  4. **Un test d'exercice erroné figé comme attendu** dans `fl2-c5-e2` (`meta:tag:str` découpé avec `split(':', 1)` au lieu de `rsplit(':', 1)`), ainsi qu'un `takeaway` tronqué dans `fl2-c3-e1` et des mélanges constants tutoiement/vouvoiement.

---


---

## CONSTATS_PROVISOIRES

- **`LANG-C09-01`** | **Gravité : Majeure** | **Absence totale de Flask dans les 18 exercices du cours `api-rest-flask`**
  - *Preuves* : `server/content/api-rest-flask.js:33-36` vs `server/exercises/api-rest-flask/chapitre1.js` à `chapitre6.js`.
  - *Impact* : L'apprenant valide un cours intitulé « API REST avec Flask » sans jamais écrire une seule route `@app.route`, ni appeler `request.get_json()`, `jsonify()`, `abort()` ou `Blueprint`.
  - *Remédiation* : Faire tester de vraies fonctions vues ou applications Flask via `app.test_client()` dans le runner Python (ou fournir un mini-harnais compatible si Flask n'est pas installé dans l'image Piston).

- **`PED-C09-01`** | **Gravité : Majeure** | **`IndentationError` dans deux exemples Flask du cours (`chapitre1.js` et `chapitre4.js`)**
  - *Preuves* : `server/content/api-rest-flask/chapitre1.js:110` (`' COMMANDES = ...'`, 1 espace parasite) et `server/content/api-rest-flask/chapitre4.js:110` (`'         attendu = ...'`, 9 espaces au lieu de 8).
  - *Impact* : Les extraits présentés comme « Implémentation Flask complète » plantent dès l'exécution en Python.
  - *Remédiation* : Supprimer l'espace parasite dans `chapitre1.js:110` et aligner l'indentation à 8 espaces dans `chapitre4.js:110`.

- **`PED-C09-02`** | **Gravité : Majeure** | **Biais de longueur massif dans les QCM (54,2 % global, 100 % au chapitre 6)**
  - *Preuves* : `server/content/api-rest-flask/chapitre6.js:129-138` (8/8 bonnes réponses strictement les plus longues), `chapitre5.js:118-127` (5/8), `chapitre1.js:137-146` (4/8 strict, 5/8 ex-aequo), `chapitre2.js:147-156` (4/8).
  - *Impact* : Les QCM (notamment celui du chapitre 6) se réussissent sans lire les énoncés par simple heuristique visuelle.
  - *Remédiation* : Équilibrer la longueur des distracteurs dans les chapitres 1, 2, 5 et surtout 6.

- **`EXO-C09-01`** | **Gravité : Majeure** | **Test 4 bugué dans `fl2-c5-e2` et indice 2 trompeur dans `fl2-c6-e1`**
  - *Preuves* : `server/exercises/api-rest-flask/chapitre5.js:6` (`fl2-c5-e2`, test 4 `"meta:tag:str"` attendant `"Erreur type: champ meta attendu tag:str"` à cause de `split(':', 1)`) ; `server/exercises/api-rest-flask/chapitre6.js:5` (`fl2-c6-e1`, hint 2 `str(elem.get(cle)) == val` qui échoue sur le booléen JSON `true` du test 3) ; `chapitre3.js:5` (`fl2-c3-e1`, takeaway tronqué `Flask ( , , )`).
  - *Impact* : Échec injuste des étudiants qui gèrent correctement les clés contenant `:` ou qui suivent l'indice fourni.
  - *Remédiation* : Utiliser `rsplit(':', 1)` dans `fl2-c5-e2` et corriger `expected` du test 4 en `"Validation reussie"` ; corriger l'indice 2 de `fl2-c6-e1` ; échapper `&lt;int&gt;, &lt;float&gt;, &lt;path&gt;` dans le takeaway de `fl2-c3-e1`.

- **`PED-C09-03`** | **Gravité : Mineure** | **Mélange tutoiement/vouvoiement et fautes d'accord d'impératif**
  - *Preuves* : `server/content/api-rest-flask/pages/accueil.js:165-175`, `pages/examens-exercices.js:93`, `chapitre1.js:184-187` (et chapitres 2 à 6), énoncés et indices des exercices `fl2-c1-e1` à `fl2-c6-e3`.
  - *Impact* : Dégradation de la qualité rédactionnelle perçue.
  - *Remédiation* : Harmoniser tout le cours et les exercices au vouvoiement.

- **`SRC-C09-01`** | **Gravité : Mineure** | **Fichiers résiduels orphelins dans `api-rest-flask/`**
  - *Preuves* : `api-rest-flask/qcm-100.js`, `api-rest-flask/assets/css/style.css`, `api-rest-flask/assets/js/main.js`, `api-rest-flask/assets/js/qcm-page.js`.
  - *Impact* : Pollution du dépôt et du build statique par d'anciens fichiers non référencés.
  - *Remédiation* : Supprimer ces 4 fichiers orphelins.
