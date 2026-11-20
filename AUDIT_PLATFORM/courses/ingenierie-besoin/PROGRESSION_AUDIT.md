# Audit du cours : `ingenierie-besoin` — Ingénierie du besoin (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `ingenierie-besoin`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

La progression pédagogique sur les 6 chapitres suit le cycle de vie de l'ingénierie des exigences (norme ISO/IEC/IEEE 29148 et référentiel IREB) :
1. **Ch. 1 — Besoin vs Exigence & Parties Prenantes** (`chapitre1.js:10`) : Espace problème vs espace solution (méthode des 5 Pourquoi), définition ISO/IEC/IEEE 29148, 4 macro-activités (Élicitation, Analyse/Négociation, Spécification, Validation/Gestion), matrice Pouvoir/Intérêt de Mendelow, gouvernance RACI et attributs d'une fiche d'exigence.
2. **Ch. 2 — Types & Qualités des Exigences** (`chapitre2.js:10`) : Exigences fonctionnelles (FR) vs non-fonctionnelles (NFR), taxonomie FURPS+, critères normatifs ISO 29148 et SMART, éradication des termes vagues (*« rapide »*, *« convivial »*, *« robuste »*) au profit de seuils chiffrés.
3. **Ch. 3 — Techniques d'Élicitation & Découverte du Besoin** (`chapitre3.js:10`) : Matrice de choix (entretiens, ateliers JAD, questionnaires, observation), *shadowing* (travail prescrit vs travail réel, *workarounds*, effet Hawthorne), taille d'échantillon de Taro Yamane ($n = N / (1 + N e^2)$), personas d'Alan Cooper.
4. **Ch. 4 — Modélisation & Priorisation des Exigences** (`chapitre4.js:10`) : User Stories agiles au canevas Connextra (*En tant que / Je veux / Afin de*), *Acceptance Criteria*, *Definition of Ready* (DoR) vs *Definition of Done* (DoD), priorisation MoSCoW (règle 60/20/20), algorithme économique WSJF ($\text{CoD} / \text{Duration}$) et modèle de Kano.
5. **Ch. 5 — Spécification Formelle & Traçabilité (SRS & BDD)** (`chapitre5.js:10`) : Structure en 3 parties du document SRS (ISO 29148), codification normalisée, matrice de traçabilité RTM bidirectionnelle (amont contre les oublis, aval contre le *Gold Plating*), BDD et scénarios Gherkin (*Étant donné / Quand / Alors*).
6. **Ch. 6 — Validation, Gestion du Changement & Audit** (`chapitre6.js:10`) : Grille INVEST (Bill Wake), inspections formelles de Fagan en 6 étapes, *Change Request* (CR), comité CCB (*Change Control Board*), règle du triangle de fer (*dé-scoping*), analyse d'impact et *Baselines*.

**Légère incohérence interne de notation** :
- Le chapitre 1 (`chapitre1.js:91`) et l'exercice `ib2-c5-e1` (`server/exercises/ingenierie-besoin.js:615`) codifient les exigences sur 3 segments `[DOMAINE]-[TYPE]-[NUMÉRO]` (ex. `AUTH-FR-001`), tandis que le chapitre 5 (`chapitre5.js:51-58`) enseigne un format à 4 segments `[PROJET]-[MODULE]-[TYPE]-[NUMÉRO]` (ex. `BNK-AUTH-FR-001`).

---
