# Audit du cours : b1-algebre — Algèbre linéaire (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-algebre`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

### Inventaire des supports bruts (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/Algèbre linéaire/`)
Dossier contenant **6 fichiers PDF** (<= 15) :
1. `cours_AL_IT_OK.pdf` — Support complet officiel (67 pages, Edem K. Hovi, Code `B1COM0101`, CDPS 2025-2026) : Syllabus + 5 chapitres de cours + 5 TD + 1 TP.
2. `cours_AL_IT_tome1_new.pdf` — Tome 1 révisé.
3. `cours_AL_IT_tome_1-1.pdf` — Tome 1 antérieur.
4. `cours_AL_IT_tome_2-1.pdf` — Tome 2 (applications linéaires / réduction).
5. `corrige_CC1_AlgebreLineaire_B1_A_IT.pdf` — Corrigé du Contrôle Continu 1.
6. `corrige_CC2_B1_IT.pdf` — Corrigé du Contrôle Continu 2.

### Comparaison Sources (`cours_AL_IT_OK.pdf` + CC1/CC2) vs Cours publié (`b1-algebre`)
- **Structure du cours brut (`cours_AL_IT_OK.pdf` TOC & Syllabus, p. 3–67)** :
  - **Syllabus** (`p. 4–5`) : Prérequis = géométrie analytique du lycée et systèmes linéaires (Gauss ou Cramer) ; approche = Excel pour calculs + TD/TP.
  - **Ch. 1** : Introduction et matrices (opérations, identité, inverse, Gauss) — **repris en Ch. 1–3**.
  - **Ch. 2** : Espaces vectoriels (vecteurs, **norme, produit scalaire, produit vectoriel**, bases, dimensions, **changement de base §2.6.3**) — **norme, produit scalaire, produit vectoriel et changement de base ont été omis** des Ch. 4–5 du site (puis le produit scalaire et la norme réapparaissent sans explication dans `exercices.html` !).
  - **Ch. 3** : Applications linéaires (représentation matricielle, **rotations, mise à l’échelle, traitement d’images / modélisation 3D**) — repris partiellement en Ch. 5 §4 + `al-c2-e3`, mais les rotations 2D/3D et changements de base sont absents.
  - **Ch. 4** : Déterminants et systèmes (déterminant, **comatrice / méthode des cofacteurs §4.1.4–4.1.5**, **règle de Cramer §4.2.3**) — **comatrice et règle de Cramer ont été entièrement omises** de Ch. 3 et Ch. 6 du site, bien que `index.html:77` promette Cramer et que `al-c3-e2` utilise le mot anglais *adjugate* et `al-c3-e3` cite Cramer !
  - **Ch. 5** : Valeurs propres et vecteurs propres + TD 5 + TP 1 (*notes d’étudiants, graphes $M^2, M^3$, Markov/réservoir $P D^n P$, chiffrement de Hill*) — le site a bien repris **Hill** (`al-c3-e1`) et **matrices d’adjacence** (`al-c1-e3`), mais a amputé **le calcul des vecteurs propres et la diagonalisation $P D^n P^{-1}$**, laissant le projet intégrateur de `exercices.html` demander une compétence non traitée dans les leçons.

---
