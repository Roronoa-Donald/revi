# Audit du cours : b1-stats — Statistique descriptive — décrire une population (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-stats`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Vocabulaire (population, individu, caractère, modalité) | Ch.1 (`chapitres-1-3.js:36-82`) | Oui | Oui | Oui (`st-c1-e1`, `st-c1-e2`) | Oui (QCM Ch.1 Q1–Q4, Examen) | Français / `analyse` (`[Question N]`) |
| Regroupement en classes `[a ; b[`, amplitude, centre | Ch.1 (`chapitres-1-3.js:104-137`) | Oui | Oui | Oui (`st-c1-e3`), redondant en `st-c5-e1..e2` | Oui (QCM Ch.1 Q5–Q6, Examen 2 Ex.1) | Français / `analyse` (mais `st-c5-e1` rejette `[a ; b[`) |
| Effectifs, fréquences $f_i$, ECC, ECD | Ch.2 (`chapitres-1-3.js:221-297`) | **Erreur math tableau (`227-231`)** | Oui | `st-c2-e1`, `st-c2-e3` + `st-c2-e2` (cassé) | Oui (QCM Ch.2, Examen) | Français / `analyse` (`st-c2-e2` encore STDIN Python) |
| Moyenne simple, pondérée, classes ; médiane & quartiles ($r=(n+1)p$) | Ch.3 (`chapitres-1-3.js:380-450`) | Oui | Oui | `st-c3-e1..e3`, `st-c5-e3` | Oui (QCM Ch.3, Examen 2 Ex.2) | `analyse` (format STDIN Python, `st-c5-e3` hint contredit $r$) |
| Mode (caractère qualitatif, multimodal) | Ch.3 (`chapitres-1-3.js:452-472`) | Oui | Oui | **Non (0 exo dédié)** | Oui (QCM Ch.3 Q5–Q6) | Conceptuel |
| Étendue, $EI$ (ou `IQR`), variance ($/N$), König, $\sigma$, $CV$ | Ch.4 (`chapitres-4-6.js:33-124`) | Oui | Oui | `st-c4-e1..e3` (format STDIN, pas `EI`) | Oui (QCM Ch.4, Examen) | `analyse` (STDIN Python) + `exercices.html` utilise `IQR` |
| Graphiques (bâtons, circulaire, histogramme densité, boîte Tukey) | Ch.5 (`chapitres-4-6.js:219-302`) | Oui | Oui | **Non (aucun exo sur graphiques, densités ou Tukey)** | QCM Ch.5 seulement | Conceptuel / `st-c5-e1..e3` décalés du Ch.5 |
| Covariance (`cov`), Pearson $r$, moindres carrés ($a, b$) | Ch.6 (`chapitres-4-6.js:395-487`) | Oui (mais Mémo `pages.js:320` met $n_{ij}$ inconnu) | Oui | `st-c6-e1..e3` (calcul brut 4 décimales, zéro interprétation) | Oui (QCM Ch.6, Examen 2 Ex.3–4) | `analyse` (STDIN Python) |
| Coefficient de détermination $R^2 = r^2$ | **Non (`0` dans Ch.1–6)** | **Non** | **Non** | **Non** | Cité dans Projet intégrateur vide (`pages.js:564`) | Hors-programme |
| Python (`statistics`, `zip`, `f-string`, `math`) | **Labos Ch.4–6 uniquement (`pages` accueil dit « exercices Python »)** | **Non** (jamais enseigné) | Oui (3 scripts) | **Non (`0/18` exercices Python)** | **Non** | Rupture totale accueil/cours/exercices |

---
