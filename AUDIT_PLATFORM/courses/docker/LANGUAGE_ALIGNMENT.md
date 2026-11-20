# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `docker` (Docker B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `docker`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 5. LANGUAGE_ALIGNMENT
- **Incohérence frontale entre le langage réel des exercices (`shell` / Bash) et les pages du cours (`Python`)** :
  - `server/exercises/docker/*.js` et `docker/atelier.html` (`data-language="shell"`) configurent les 18 exercices en **Bash (`shell`)**.
  - En revanche, **`server/content/docker.js:47`** annonce : *« Six chapitres complets combinant théorie des systèmes, architectures Cloud Native, 18 ateliers de programmation Python et QCM d’évaluation »*.
  - **`server/content/docker/pages/accueil.js`** (`docker/index.html`) affiche sur la carte d'accueil et la présentation des ateliers la mention **Python**.
  - **`server/content/docker/pages/examens-exercices.js`** (`docker/chapitres/simulateur-examen.html` et `docker/exercices/exercices.html`) mentionne également **Python** au lieu de **Bash**.
  - **`AGENTS.md`** décrit encore `docker/` comme ayant `18 Python exercises`.
- **Évaluation pédagogique du choix de langage** :
  - Utiliser Bash/Shell pour un cours Docker B2 est pertinent en soi (un ingénieur DevOps écrit des scripts shell d'entrée `entrypoint.sh` et d'automatisation CLI), **à condition** que les exercices portent sur de vraies tâches shell/Docker accessibles en Bash standard (`grep`, `cut`, `case`, `while IFS= read -r`) et non sur de la réimplémentation en `awk` d'algorithmes Python (BigInt $>2^{53}$, tri topologique de Kahn).

---
