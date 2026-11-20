# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-algo` (Algorithmique B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 5. LANGUAGE_ALIGNMENT

- **Pertinence du langage (`python`)** : Pour un cours d'algorithmique B3, Python 3 est un choix pédagogique défendable (et cohérent avec `accueil.js:58`, `atelier.html:64` `data-language="python"`, `examens-exercices.js:176`), bien que le support original `ALGO_B3.pdf` utilise du **pseudo-code algorithmique francisé** (`Algorithme`, `Variable`, `Début`, `Fin`, `Tant que`, pointeurs `^Element`).
- **Rupture d'infrastructure** : Le maintien de `python` avec lecture `sys.stdin.read().splitlines()`, `re`, `heapq` et `collections.deque` impose une dépendance stricte au serveur d'exécution distant (Piston/Oanor) et casse l'exécution client autonome.

---
