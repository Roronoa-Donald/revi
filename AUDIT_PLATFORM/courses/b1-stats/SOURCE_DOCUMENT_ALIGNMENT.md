# Audit du cours : b1-stats — Statistique descriptive — décrire une population (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-stats`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

Les supports bruts archivés dans `/home/rd/Desktop/proba_archives_raw/cours B1 IT/STATISTIQUE DESCRIPTIVE/` comprennent :
1. `STAT DESCRIPTIVES.pdf` (BOUWE Abalo, 10 nov. 2025, 2 332 lignes) : 4 chapitres officiels (*Terminologie de base*, *Statistique descriptive unidimensionnelle*, *Statistique descriptive bidimensionnelle*, *Prise de décision basée sur les résultats*).
2. `EXO STAT DESCRIPTIVE/SERIES D'EXERCICES COLLEGE DE PARIS.pdf` (BOUWE Abalo, 11 nov. 2025, 737 lignes) et 4 sujets PDF d'examens/devoirs du Collège de Paris dans `fwdstatitistiquedescriptives.zip`.
3. `test.xlsx`, `Copie de test(1).xlsx` (57 lignes d'âges), `base de données.xlsx` (15 lignes : *Jours*, *Argent de poche*, *Dépense pour transport*, *Dépense de déjeuner*, *Dépense liée à l'école*, *Autres dépenses*, `MOYENNE`, `MEDIANE`, `VARIANCE`, `ECART-TYPE`).

**Comparaison de fidélité et écarts constatés** :
- **Forte fidélité conceptuelle au polycopié de BOUWE Abalo** : l'ordre des chapitres 1 à 6 déroule fidèlement les chapitres 1 à 3 du PDF (vocabulaire, tableaux/fréquences/cumuls, position, dispersion, graphiques, bivariée) avec des conventions cohérentes (variance de population divisée par $N$, formule de König, droite des moindres carrés).
- **Chapitre 4 du support (« Prise de décision basée sur les résultats ») largement dilué** : réduit à un encart `Du calcul à la décision` dans `atelier.html` et à une compétence théorique du *Projet intégrateur* vide (`pages.js:557-568`).
- **Sous-exploitation des fichiers de données bruts** : ni l'exercice d'enquête sur la lecture de livres de `SERIES D'EXERCICES COLLEGE DE PARIS.pdf` ni les jeux tabulaires réels de `test.xlsx` (âges, 57 lignes) ou `base de données.xlsx` (budget étudiant sur 15 jours avec indicateurs Excel) n'ont été intégrés comme cas pratiques ou projet intégrateur — à la place, 13 exercices utilisent des suites anonymes `# Données : 1 / 2 / 3...` héritées d'un ancien set générique d'exercices Python.
- **Ajouts hors support mal intégrés** : l'étiquetage « Python exécuté dans la page », les *Labos Python appliqué* et le reste des indices Python ne proviennent pas du support de BOUWE Abalo et entrent en conflit direct avec l'exécution réelle en mode `analyse`.

---
