# Audit du cours : `masterclass-apprendre` — Masterclass Apprendre à apprendre (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `masterclass-apprendre`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Fichier / Composant | Langage promis / affiché | Langage réel exécuté | Rupture constatée |
| :--- | :--- | :--- | :--- |
| `server/content/masterclass-apprendre/pages.js:27` | *« simulateurs Python interactifs »* | `analyse` | **Oui** (aucun simulateur Python dans les chapitres) |
| `server/content/masterclass-apprendre/pages/accueil.js:40,90,110` | *« trois exercices interactifs de manière méthodique »* / *« exercices Python interactifs »* | `analyse` | **Oui** (artefact de remplacement textuel + meta description Python) |
| `masterclass-apprendre/atelier.html` (`accueil.js:122-162`) | *« Atelier pratique Python / Algorithmes d’Apprentissage »*, *« relié au moteur d’exécution Python »* | `data-language="analyse"`, starter `# Grille d’analyse libre` | **Critique** : promet Python et affiche un exemple JSON `CARD-777` qui contredit le starter `# Grille d'analyse libre` ! |
| `chapitres/exercices.html` (`examens-exercices.js:182-184`) | *« Implémentation d’un Planificateur SM-2 de manière méthodique : Écrivez un grille d’analyse qui prend en entrée... »* | Boîte vide (bug `box()` à 3 arguments) | **Critique** : remplacement aveugle de *« script Python »* par *« un grille d'analyse »* (faute de genre incluse) et boîte non rendue. |
| 18 exercices (`mc2-c1-e1` à `mc2-c6-e3`) | Énoncés *« Lit une ligne »* et indices Python (`round()`, `exp()`, `max()`, `//`) | `analyse` (`[Cas 1..3]`) | **Majeure** : 100 % des exercices sont d'anciens problèmes de code Python figés en grilles de texte statiques. |

---
