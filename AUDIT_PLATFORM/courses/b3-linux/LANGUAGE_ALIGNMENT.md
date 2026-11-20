# Audit du cours : `b3-linux` — Linux Avancé B3 (B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Dimension | Attendu Pédagogique (B3 Linux Avancé) | Implémentation actuelle | Verdict |
| :--- | :--- | :--- | :--- |
| **Exécution des exercices sur la plateforme** | Exécution fonctionnelle locale ou navigateur | `language: "shell"` échoue à **0/18 (HTTP 503)** dès que `PISTON_URL` / `OANOR_API_KEY` sont absents | **BLOCAGE D'EXÉCUTION (503)** |
| **Cohérence langage / indices (`brief` & `hints`)** | Syntaxe Bash / `awk` cohérente avec `language: "shell"` | Les énoncés et indices utilisent la syntaxe **Python** : `int(val, 16)`, `//`, `split(",")`, `{nom: requires}` (`lx3-c1-e2`, `lx3-c2-e2`, `lx3-c3-e1`, `lx3-c4-e2`, `lx3-c5-e3`) | **RUPTURE LANGAGE / INDICES** |
| **Cohérence des pages `index.html`, `sommaire.html`, `exercices.html`** | Annoncer Bash (`shell`) partout | `pages/accueil.js:110` annonce *« Console **Python 3** avec éditeur intégré »* et `pages/examens-exercices.js:211` annonce *« 18 exercices de programmation en **Python 3** »* | **CONTRADICTION FRONTALE** |

---
