# Audit du cours : `b1-bureautique` — Bureautique (`B1`) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-bureautique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

- **Inventaire complet des supports bruts** (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/Bureautique/Supports de cours Bureautique.zip`, **1 archive ZIP contenant 3 fichiers PDF**) :
  1. `Support de cours Word.pdf` (17 pages extraites — auteur : AHADJI Katé Kékéli, niveau lycée `2nde G2 et G3`, Word 2007).
  2. `Support de cours EXCEL.pdf` (19 pages extraites — auteur : AHADJI Katé Kékéli, niveau lycée `Terminale G2`, Excel 2007).
  3. `Support de cours PowerPoint.pdf` (12 pages extraites — auteur : AHADJI Katé Kékéli, PowerPoint 2007).
- **Comparaison sources ↔ cours publié** :
  - **Fidélité forte mais datée (Office 2007)** : Le cours publié reprend presque mot pour mot les définitions, le vocabulaire (*Bouton Office*, *7 onglets par défaut* d'Excel, *Création* pour les thèmes PowerPoint, exemple `"Ah !"` = 2 mots, règles d'insertion ligne au-dessus / colonne à gauche, paliers commerciaux `10 % / 15 % / 20 %`) des polycopiés de lycée datés d'Office 2007, sans aucune mise à jour vers Office 2016/2021/365 (`Fichier`, onglet `Conception` Word).
  - **Manquants importants par rapport aux PDF sources** :
    - Dans `Support de cours Word.pdf` : toute la section **II.3 Tableaux** (onglets contextuels Création/Disposition), l'insertion et habillage d'images/objets flottants, Dessins/Formes/WordArt, Caractères spéciaux, Bordures et trames de page, Coupure de mots, **III.2 changements d'orientation portrait + paysage dans un même document** (saut de section) et **III.5 texte en colonnes** ont été omis.
    - Dans `Support de cours EXCEL.pdf` : la fonction `MODE` (p. 16), la **mise en page Excel avant impression** (marges, orientation, taille A4, quadrillage), et l'objectif explicitement annoncé dans l'en-tête du PDF (*« représentations graphiques en histogramme et en secteur »*) sont absents (le PDF Excel lui-même s'arrêtait avant les graphiques).
  - **Corrections bénéfiques réalisées par l'auteur du cours publié** :
    - Dans `EXCEL.pdf` p. 17, l'exemple `=gauche(B1;2)` appliqué à `"INFORMATION"` produisait à tort 4 lettres (`"INFO"`) : corrigé correctement dans Ch4 et les QCM.
    - Dans `EXCEL.pdf` p. 14, une formule de moyenne utilisait à tort `=Somme(...)` : corrigé en `=MOYENNE(...)`.
  - **Ajouts non sourcés / Hors programme** :
    - Toute la couche **Bash** (`atelier.html`, `formules.html`, `chapitre5.html`, `bu-c5-e3`).
    - Toute la page **`exercices/exercices.html`** (Excel avancé : TCD, `RECHERCHEV`, `INDEX`/`EQUIV`, macros, protection, références `$`).

---
