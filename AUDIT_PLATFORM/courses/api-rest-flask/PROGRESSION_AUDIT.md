# Audit du cours : `api-rest-flask` — API REST avec Flask (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `api-rest-flask`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

La progression pédagogique sur les 6 chapitres suit un découpage logique et adapté au niveau B2 :
1. **Ch. 1 — API Web & le protocole HTTP** (`chapitre1.js:10`) : Modèle client-serveur, anatomie d'une requête/réponse HTTP, en-têtes `Content-Type` / `Accept` / `Authorization`, syntaxe JSON (RFC 8259) et premier aperçu de Flask + `app.test_client()`.
2. **Ch. 2 — Architecture REST & modélisation des ressources** (`chapitre2.js:10`) : Les 6 contraintes de Roy Fielding, principe *Stateless*, conventions d'URI canoniques, matrice CRUD des verbes HTTP, sécurité (*safe*) et idempotence (`PUT` vs `PATCH`).
3. **Ch. 3 — Démarrage avec Flask & Routage** (`chapitre3.js:10`) : Environnement virtuel, `Flask(__name__)`, décorateur `@app.route`, convertisseurs typés (`string`, `int`, `float`, `path`, `uuid`), filtrage `methods=[...]` (code `405`), objet contextuel `request` (`args`, `headers`, `get_json()`).
4. **Ch. 4 — Codes d'état HTTP & réponses JSON** (`chapitre4.js:10`) : Familles 1xx à 5xx, statuts REST indispensables (`200`, `201`, `204`, `400`, `401`, `403`, `404`, `409`, `422`, `500`), sérialisation `jsonify()`, tuples `(body, status, headers)`, enveloppe d'erreur et pagination, décorateur JWT `@token_required`.
5. **Ch. 5 — Validation des données & gestion d'erreurs** (`chapitre5.js:10`) : Validation défensive des entrées, prévention du *Mass Assignment* par *whitelisting*, interruption via `abort()`, gestionnaires globaux `@app.errorhandler()`, tests avec `cURL` et `app.test_client()`.
6. **Ch. 6 — Mini API complète & persistance** (`chapitre6.js:10`) : Synthèse CRUD en mémoire, découpage modulaire avec `Blueprint` (`url_prefix`), persistance ORM `Flask-SQLAlchemy` (`to_dict()`), contrat OpenAPI/Swagger et déploiement WSGI avec `Gunicorn` (interdiction de `debug=True` en production).

**Anomalies de progression et de cohérence interne** :
- **Anticipation non expliquée dès le chapitre 1** : La 5e section du chapitre 1 (`chapitre1.js:103-133`) injecte d'emblée une application Flask complète utilisant `@app.route("/api/v1/commandes/<int:cmd_id>", methods=["GET"])`, `request.get_json(silent=True)`, `jsonify()` et `app.test_client()`, alors que Flask, `@app.route`, les convertisseurs `<int:...>` et `request.get_json()` ne sont introduits qu'au chapitre 3 (`chapitre3.js:32-90`), `jsonify()` au chapitre 4 (`chapitre4.js:72-85`) et `app.test_client()` au chapitre 5 (`chapitre5.js:70-77`).
- **Rupture entre le cours (orienté Flask) et les exercices (100 % Python standard sans Flask)** : Alors que chaque chapitre se termine par une section « Implémentation Flask complète » avec `@app.route` et `app.test_client()`, les 18 exercices demandent à l'étudiant de lire des chaînes sur `stdin` avec `input()` et de parser manuellement des URL ou des routes avec `.split('/')`.

---
