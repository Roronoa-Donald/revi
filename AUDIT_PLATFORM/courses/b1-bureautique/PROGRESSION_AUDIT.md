# Audit du cours : `b1-bureautique` — Bureautique (`B1`) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-bureautique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Chaîne thématique** :
  1. `Chapitre 1` — Word : interface et saisie (ruban, 5 modes d'affichage, barre d'état, sélection clavier/souris, enregistrement).
  2. `Chapitre 2` — Word : mise en forme et mise en page (police/paragraphe, alignements, taquets de tabulation, marges `2,5 cm`, orientation, numéros de page, aperçu avant impression).
  3. `Chapitre 3` — Excel : la feuille de calcul (classeur, 7 onglets par défaut, 5 barres, alignement par défaut, gestion des feuilles par clic droit, formats de cellules).
  4. `Chapitre 4` — Excel : formules et fonctions statistiques (`=`, opérateurs arithmétiques/`^`/`&`, `:`, `SOMME`, `MOYENNE`, `MAX`, `MIN`, `NB`/`NBVAL`, `Gauche`/`Droite`/`STXT`).
  5. `Chapitre 5` — Excel : conditionnelles et compteurs conditionnels (`SI`, `SI` imbriqué du plus strict au plus large, `NB.SI`, `SOMME.SI`, `MOYENNE.SI`, `RANG`).
  6. `Chapitre 6` — PowerPoint : la présentation (modes Normal / Trieuse / Diaporama / Page de commentaire, bouton Office, modèles, thèmes, minutage automatique).

- **Transitions et ruptures identifiées** :
  - **Rupture Ch1–Ch2 Word → Manque de synthèse pratique** : On passe directement à Excel au Ch3 sans jamais aborder l'insertion de tableaux, d'images, de sauts de page/section ni les styles de titres (pourtant évalués dans `exercices/exercices.html`).
  - **Rupture Ch4/Ch5 → Références absolues (`$`) absentes** : L'étudiant manipule `SOMME(B2:B8)` et `NB.SI(A2:A7;"Cahiers")` sur une seule formule sans apprendre le recopiage ni la différence entre `B2` relatif et `$B$2` absolu (indispensable en bureautique réelle et exigée dès le 1er item d'`exercices/exercices.html`).
  - **Rupture Ch5 (`chapitre5.html`) & `formules.html` → Intrusions Bash** : `chapitres-4-6.js:169` explique la conditionnelle Excel en annonçant *"tester une condition par études de cas avec if/elif/else"*, et `pages.js:329` (`formules.html`) affiche `"bash : if / elif / else — meme ordre, memes bornes"`.
  - **Rupture Ch5 (`bu-c5-e2` → `bu-c5-e3`)** : Après 14 exercices en scénarios guidés `[Question 1..6]`, l'exercice `bu-c5-e3` retombe brutalement dans une grille brute `[Cas 1..3]` sans exemple de sortie visible ni mention du `n` annoncé dans la consigne.
  - **Rupture Ch6 → `exercices/exercices.html`** : Décrochage complet de niveau et de périmètre (`$A$1`, mise en forme conditionnelle, `RECHERCHEV`, `INDEX`/`EQUIV`, TCD, graphiques, `SOMME.SI.ENS`, macros, `#N/A`, `#DIV/0!`).

---
