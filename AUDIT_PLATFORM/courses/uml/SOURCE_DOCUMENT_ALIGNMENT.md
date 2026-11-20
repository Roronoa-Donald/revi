# Audit du cours : `uml` — UML B2 — Modélisation Objet, Diagrammes Structurels & Comportementaux (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `uml`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
- **Supports bruts identifiés dans `/home/rd/Desktop/proba_archives_raw/root_clutter/`** :
  1. `UML 2.0.pdf` (James ADEOLA, `jadeola@collegedeparis.fr`, 1,53 Mo) : support de cours officiel du Collège de Paris structuré en 5 parties : (01) Modélisation UML, (02) Diagramme de Classes, (03) Diagramme de Cas d'utilisation, (04) Diagramme d'activité, (05) Diagramme de séquence, (06) Références.
  2. `SUPPORT_CONCEPTION_MEDELISATION_SI.pdf` (Simon Pierre EDOH, 2,56 Mo, annoté *« NIVEAU : B1 - IT »*) : support orienté Systèmes d'Information et méthode MERISE (couvert en B1 par `b1-merise`), non spécifique au cours UML B2.
- **Comparaison avec l'épreuve officielle B2 (`epreuves/Recueil_Epreuves_2024_2025.pdf`, p. 15, L831-875)** :
  - L'examen officiel **UML (DIAGRAMMES)** (Collège de Paris Supérieur, 2024/2025) comporte 2 exercices :
    1. **Exercice 1 : Diagramme de Classes (Académie / Écoles / Départements / Enseignants / Étudiants / Matières / Salles)** : exige de modéliser une classe d'association porteuse de la `note` entre `Etudiant` et `Matiere`, des méthodes calculées (`calculerMoyenneMatiere()`, `calculerMoyenneDepartement()`, `calculerMoyenneGenerale()`) et une **généralisation/héritage** (ou factorisation de `Personne` avec `nom, prenom, tel, mail` et `imprimerFicheSignaletique()` pour `Enseignant` et `Etudiant`).
    2. **Exercice 2 : Diagramme de Cas d'Utilisation (Préparation d'achat de chevaux : jument vs étalon)** : met en œuvre la **généralisation entre cas d'utilisation** (acheter un cheval ← acheter une jument / acheter un étalon), `«include»` (examiner l'état de maternité, examiner les conditions), `«extend»` (vérifier absence de jeune poulain, choisir calibre, choisir robe) et un **acteur secondaire externe** (Base de données des haras nationaux).
  - **Alignement du cours** : Les chapitres 2 et 3 du cours couvrent très bien tous ces concepts (y compris la classe d'association et l'héritage), mais aucun des 3 exercices du Chapitre 3 (`um2-c3-e1` à `e3`) ne fait pratiquer **la classe d'association** ni **l'héritage de classes** (alors qu'ils sont au cœur de l'Exercice 1 de l'examen).
