# Audit du cours : `droit` — Droit Informatique (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `droit`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Dimension | Attendu Pédagogique (B2 Droit IT) | Implémentation actuelle | Verdict |
| :--- | :--- | :--- | :--- |
| **Modalité d'exercice** | Cas pratiques juridiques structurés (qualification, fondement textuel, calcul de sanction/délai) | `language: "analyse"` au format `[Question N]` évalué localement sans appel serveur | **ALIGNÉ sur le moteur** |
| **Promesse dans les métadonnées et l'UI** | Cohérence entre la description du cours et les exercices | `server/content/droit.js:32` et `droit/index.html` affirment : *« Chaque notion est mise en œuvre dans un script Bash exécuté dans la page »* | **RUPTURE CRITIQUE** |
| **Interface de l'Atelier (`droit/atelier.html`)** | Grille de réponse juridique sans jargon de compilation | `droit/atelier.html` affiche `Ctrl+Entrée` et une zone `Entrée du programme (stdin)` | **DÉSALIGNÉ (UI code-lab)** |
| **Référentiel juridique** | Droit positif togolais (Loi n° 2019-014, OHADA) + Droit comparé UE (RGPD) clairement distingués | Mélange de droit français applicable à Lomé (`dr2-c4-e1`), de droit français des sociétés/travail (`dr2-c1-e3`, `dr2-c5-e1`) et de loi togolaise (Ch.6) | **CONFUSION JURIDICTIONNELLE** |

---
