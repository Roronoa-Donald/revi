# Audit du cours : `api-rest-flask` — API REST avec Flask (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `api-rest-flask`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — API Web & le protocole HTTP (`server/content/api-rest-flask/chapitre1.js`)
- **Contenu** : 5 sections claires (L30-134), 5 pièges (L148-154), méthode en 5 étapes (L156-163), 6 flashcards (L190-197).
- **Défaut technique critique (`IndentationError`)** : À la ligne `chapitre1.js:110`, l'exemple de code Flask contient un espace initial parasite devant `COMMANDES` :
  ```python
  app = Flask(__name__)
   COMMANDES = {1: {"id": 1, "client": "Alice", "montant": 120.0}}
  ```
  Si un apprenant copie-colle cet exemple dans un script Python, l'exécution échoue immédiatement avec `IndentationError: unexpected indent`.
- **QCM (8 questions, L137-146)** : Distribution `[3, 3, 2]`. **Biais de longueur** : **4/8 (50 %)** strictement les plus longues (Q1 `HTTP / HTTPS`, Q3 `Content-Type: application/json`, Q6 `La méthode, le chemin cible et la version du protocole`, Q8 `Après le point d’interrogation ?`) et **5/8 (62,5 %)** ex-aequo (Q4).
- **Incohérence de registre** : Dans `mastery` (`chapitre1.js:184-187`), les paliers `low` et `top` tutoient (*« Révise les bases »*, *« passe à la modélisation »*) tandis que `mid` et `good` vouvoient (*« Entraînez-vous »*, *« vous maîtrisez »*).

### Chapitre 2 — Architecture REST & modélisation des ressources (`server/content/api-rest-flask/chapitre2.js`)
- **Contenu** : 5 sections (L30-145) couvrant les 6 contraintes de Fielding, le nommage d'URI, la matrice CRUD et le couple sécurité/idempotence (`PUT` vs `PATCH`), plus un exemple Flask complet (L109-143).
- **QCM (8 questions, L147-156)** : Distribution `[3, 2, 3]`. **Biais de longueur** : **4/8 (50 %)** strictement les plus longues (Q2, Q5, Q7, Q8). En Q2 (L149) et Q5 (L152), la bonne réponse fait 65 à 72 caractères contre 42 à 55 pour les distracteurs.
- **Incohérence de registre** : Même mélange tutoiement/vouvoiement dans `mastery` (`chapitre2.js:194-197`).

### Chapitre 3 — Démarrage avec Flask & Routage (`server/content/api-rest-flask/chapitre3.js`)
- **Contenu** : 5 sections (L30-129) expliquant `venv`/`pip`, `@app.route`, les 5 convertisseurs (`string`, `int`, `float`, `path`, `uuid`), le paramètre `methods` et l'objet `request`.
- **QCM (8 questions, L131-140)** : Distribution `[2, 3, 3]`, biais de longueur maîtrisé (**2/8 = 25 %** strict).
- **Incohérence de registre** : Même mélange tutoiement/vouvoiement dans `mastery` (`chapitre3.js:178-181`).

### Chapitre 4 — Codes d'état HTTP & réponses JSON (`server/content/api-rest-flask/chapitre4.js`)
- **Contenu** : 5 sections (L30-135) sur les familles HTTP, la table des 10 codes REST clés, `jsonify()`, les tuples de retour, la pagination et un middleware JWT `@token_required`.
- **Défaut technique critique (`IndentationError`)** : À la ligne `chapitre4.js:110`, dans la fonction `verifier_jwt(token)`, la ligne `attendu = ...` comporte **9 espaces d'indentation au lieu de 8** :
  ```python
          header_b64, payload_b64, sig_b64 = token.split(".")
          msg = f"{header_b64}.{payload_b64}".encode("utf-8")
           attendu = base64.urlsafe_b64encode(...)
  ```
  Ce code lève une `IndentationError: unexpected indent` dès l'import ou l'exécution.
- **Saut de prérequis** : La section 5 (`chapitre4.js:97-133`) introduit d'un bloc `functools.wraps`, `flask.g`, `hmac`, `hashlib.sha256`, et `base64.urlsafe_b64decode` avec calcul de padding modulo 4 sans aucune explication préalable dans le chapitre.
- **QCM (8 questions, L137-146)** : Distribution `[3, 2, 3]`, biais de longueur de **3/8 (37,5 %)** strict.
- **Incohérence de registre** : Même mélange tutoiement/vouvoiement dans `mastery` (`chapitre4.js:184-187`).

### Chapitre 5 — Validation des données & gestion d'erreurs (`server/content/api-rest-flask/chapitre5.js`)
- **Contenu** : 5 sections (L30-116) bien construites sur la validation défensive, le *Mass Assignment*, `abort()`, `@app.errorhandler()` et les tests (`cURL` / `app.test_client()`).
- **QCM (8 questions, L118-127)** : Distribution `[2, 3, 3]`. **Biais de longueur** : **5/8 (62,5 %)** strictement les plus longues (Q2, Q3, Q4, Q5, Q8).
- **Incohérence de registre** : Même mélange tutoiement/vouvoiement dans `mastery` (`chapitre5.js:165-168`).

### Chapitre 6 — Mini API complète & persistance (`server/content/api-rest-flask/chapitre6.js`)
- **Contenu** : 5 sections (L30-127) couvrant le CRUD complet, les `Blueprints`, `Flask-SQLAlchemy`, OpenAPI/Swagger et `Gunicorn`.
- **QCM (8 questions, L129-138)** : Distribution `[3, 3, 2]`. **Biais de longueur caricatural : 8/8 (100 %)** des bonnes réponses sont strictement l'option la plus longue ! Un apprenant qui coche systématiquement la réponse la plus longue obtient 8/8 sans lire les questions.
- **Lien cassé dans `chapitre6.js:192`** : La propriété `next.href` du module vaut `'examens-exercices.html'` (page inexistante), heureusement écrasée à la volée par `pages.js:18` vers `'../atelier.html'`.

### Pages transversales (`pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`)
- **Fautes de conjugaison et mélange tutoiement/vouvoiement** :
  - `server/content/api-rest-flask/pages/accueil.js:165-166` : *« Écrivez une fonction de validation, **simule** une table de routage ou **teste** un algorithme »*.
  - `server/content/api-rest-flask/pages/accueil.js:169` : *« **Modifiez** l’entrée standard ci-dessous et **clique** sur Exécuter »*.
  - `server/content/api-rest-flask/pages/accueil.js:175` : *« **Déplie** « Entrée du programme » et **modifie** les valeurs »*.
  - `server/content/api-rest-flask/pages/examens-exercices.js:93` : *« **Entraînez-vous** en conditions réelles, puis **consulte** les corrigés détaillés. »*

---
