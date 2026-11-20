# Audit du cours : `b3-github` — Git & GitHub B3 (B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-github`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Dimension | Attendu Pédagogique (B3 Git & GitHub) | Implémentation actuelle | Verdict |
| :--- | :--- | :--- | :--- |
| **Exécution des exercices sur la plateforme** | Exécution fonctionnelle locale ou navigateur | `language: "shell"` dépend à 100 % de Piston/Oanor (`503 EXECUTION_UNAVAILABLE` sans clé distante, alors que `/bin/bash` est présent sur le serveur et que Python tourne dans le navigateur via Skulpt) | **BLOCAGE D'EXÉCUTION (503)** |
| **Adéquation langage / compétence** | Manipulation de vraies commandes `git` (`git hash-object`, `git ls-tree`, `git merge-base`, `git bisect`) en Bash, OU simulation algorithmique du DAG Git en Python | Simulation algorithmique de graphes DAG (LCA, `git-filter-repo`, dichotomie) en **Bash pur sans aucune commande `git`** | **DÉCALAGE OUTIL / COMPÉTENCE** |
| **Cohérence des pages `index.html`, `sommaire.html`, `exercices.html`** | Annoncer le langage réellement utilisé dans les labs | `pages/accueil.js:110` annonce *« Console **Python 3** avec éditeur intégré pour simuler les arbres d’objets Git... »* et `pages/examens-exercices.js:195` annonce *« 18 exercices de programmation en **Python 3** »* alors que les 18 labs sont en **Bash (`shell`)** | **CONTRADICTION FRONTALE** |

---
