# Audit du cours : `api-rest-flask` — API REST avec Flask (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `api-rest-flask`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Élément | Langage promis | Langage réel | Exécutable sur serveur Piston/Oanor ? | Exécutable dans navigateur sans serveur ? | Alignement |
| :--- | :--- | :--- | :-: | :-: | :-: |
| Exemples des chapitres 1 à 6 | Python + Flask (`from flask import ...`) | Python + Flask | Non (Flask non sollicité dans les labs) | Non | **Rupture** avec les exercices |
| 18 exercices (`fl2-c1-e1` à `fl2-c6-e3`) | Python / Flask (`course.description` L36) | Python 3 standard CLI (`input()`, `json`, `urllib.parse`) | Oui (via `/api/execute` si Piston/Oanor actif) | Non (et 10/18 utilisent `json`/`urllib`/`sys.stdin`) | **Décalage pédagogique** : 0 % Flask |
| `atelier.html` (`pages/accueil.js:134-157`) | Python / API REST | Python 3 (`json`, `sys.stdin`) | Oui | Non | Partiel (pas de Flask) |

**Analyse de la rupture langage / compétence** :
- La description officielle (`server/content/api-rest-flask.js:33-36`) promet : *« micro-framework Flask, convertisseurs de route, codes d’état HTTP, formatage JSON avec jsonify, validation défensive, gestion d’erreurs avec @app.errorhandler, et persistance CRUD modulaire avec Blueprints. Chaque notion est mise en œuvre dans un exercice interactif en Python. »*
- En réalité, **aucun exercice n'utilise Flask**. L'étudiant n'écrit jamais `@app.route`, `request.args`, `request.get_json()`, `jsonify()`, `abort()`, `@app.errorhandler` ni `Blueprint` dans les 18 exercices : il écrit uniquement des scripts de manipulation de chaînes et de dictionnaires sur `stdin`/`stdout`.
- De plus, l'exécution dépend intégralement du backend `/api/execute` (Piston/Oanor) : sans lui, 0/18 exercices ne s'exécutent (d'où le `0/18` hors-ligne relevé dans le briefing).

---
