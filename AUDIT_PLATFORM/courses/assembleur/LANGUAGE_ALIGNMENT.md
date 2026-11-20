# Audit du cours : `assembleur` — Architecture & Programmation en Assembleur (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `assembleur`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Dimension | Attendu Pédagogique (B2 Assembleur) | Implémentation actuelle | Verdict |
| :--- | :--- | :--- | :--- |
| **Registre dans `AGENTS.md`** | Cohérence documentaire | `AGENTS.md` indique encore *« assembleur/ (18 Python exercises) »* alors que `server/exercises/assembleur.js` est en `language: "analyse"` | **DÉRIVE DOCUMENTAIRE** |
| **Pratique de l'assembleur** | Écrire ou compléter de courts programmes assembleur (NASM x86 ou AVR) et vérifier l'état des registres/mémoire | 18 grilles d'analyse statiques (`[Cas 1]` à `[Cas 4]`) où l'étudiant calcule de tête le résultat attendu | **ABSENCE DE CODE ASM** |
| **Cohérence des indices (`hints`)** | Indices méthodologiques de calcul binaire/hexadécimal/registres | Indices donnant des instructions Python (`int(val_hex, 16)`, `{:016X}`, `reg = {"EAX": 0}`) | **RUPTURE LANGAGE (VESTIGES PYTHON)** |

---
