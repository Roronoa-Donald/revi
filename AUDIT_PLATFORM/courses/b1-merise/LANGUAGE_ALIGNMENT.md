# Audit du cours : b1-merise — Modélisation (MERISE) (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-merise`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Donnée / information / connaissance, 3 sous-systèmes, domaines | Oui (Ch. 1) | Oui | Oui | Oui (`mr-c1-e1..e3`) | QCM Ch. 1 + Examen | `analyse` |
| Méthode MERISE, 3 niveaux, 6 modèles, TVA | Oui (Ch. 2) | Oui | Oui | Oui (`mr-c2-e1..e3`) | QCM Ch. 2 + Examen | `analyse` |
| Dictionnaire, DF, matrice des DF, CIF | Oui (Ch. 3) | Oui | Oui | Oui (`mr-c3-e1..e3`) | QCM Ch. 3 + Examen | `analyse` |
| MCD (entité, identifiant, association, cardinalités) | Oui (Ch. 4) | Oui | Oui | Oui (`mr-c4-e1..e3`) | QCM Ch. 4 + Examen | `analyse` |
| MLD relationnel, règles de passage, PK/FK `#`, intégrités | Oui (Ch. 5) | Oui | Oui | Oui (`mr-c5-e1..e3`) | QCM Ch. 5 + Examen | `analyse` |
| Normalisation 1FN, 2FN, 3FN | Oui (Ch. 6) | Oui | Oui | Oui (`mr-c6-e1..e3`) | QCM Ch. 6 + Examen | `analyse` |
| **Extensions MCD** (réflexives `[n,n]`/`[1,n]`/`[1,1]`, identification relative, agrégation) | **Non** | **Non** | **Non** | **Non** (`exercices.html` App #4 la cite sans cours !) | Mention implicite Ch. 5 q2 + App #4 | Manque |
| **Modélisation des flux & traitements (Diagrammes de flux, MCT, MOT)** | **Tableau Ch. 2 uniquement** | **Non** | **Non** | **Non** (`exercices.html` App #3, Rais #3, Dossier la demandent !) | Évaluée dans `exercices.html` + QCM Ch. 2 q4 | Manque critique |
| **Outil graphique `AnalyseSI`** (`AnalyseSI-0.80.jar`) | Mentionnée (`atelier.html`) | **Non** | **Non** | **Non** | **Non** | Manque outil |

**Pertinence du format `analyse` vs éditeur de code** : choisir `analyse` (au lieu d’imposer Bash ou Python pour modéliser des MCD/MLD) est **pédagogiquement très pertinent**, et la réécriture de 16 des 18 exercices en `[Question N]` avec exemple résolu intégré dans `stdin` compense habilement la limitation de `toClient()`. En revanche, la coexistence de 2 exercices résiduels (`mr-c1-e1`, `mr-c5-e1`) en format `[Cas N]` sans exemple résolu visible, et l’impossibilité de tracer graphiquement un MCD/MCT dans le navigateur (sans tutoriel `AnalyseSI`), constituent les principales limites.

---
