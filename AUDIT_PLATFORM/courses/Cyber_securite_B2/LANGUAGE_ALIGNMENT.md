# Audit du cours : `Cyber securite B2` — Cybersécurité B2 (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `Cyber securite B2`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Dimension | Attendu Pédagogique (B2 Cybersécurité) | Implémentation actuelle | Verdict |
| :--- | :--- | :--- | :--- |
| **Registre dans `AGENTS.md`** | Cohérence documentaire | `AGENTS.md` indique encore *« Cyber securite B2/ (18 Python exercises) »* alors que les 18 exercices sont en `language: "analyse"` | **DÉRIVE DOCUMENTAIRE** |
| **Outillage pour les calculs cryptographiques** | Python (`hashlib`, `base64`, `pow(s, e, n)`) ou fourniture des empreintes précalculées dans l'énoncé | Grille texte statique `analyse` où l'étudiant doit deviner des hash SHA-256 de 64 caractères (`cs2-c2-e2`, `cs2-c5-e1`) | **RUPTURE CRITIQUE** |
| **Cohérence des énoncés (`brief`)** | Énoncé d'analyse de cas | `cs2-c3-e2` et `cs2-c4-e1` disent encore *« Votre programme analyse... »* alors qu'il n'y a plus de programme à écrire | **VESTIGE PYTHON** |

---
