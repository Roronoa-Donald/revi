# Audit du cours : `b1-bureautique` — Bureautique (`B1`) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-bureautique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Word : l'interface et la saisie (`chapitre1.html`, `chapitres-1-3.js:24-165`)
- **A. Intro** : Contexte accessible (prise en main de Word pour un rapport), objectifs clairs.
- **B. Explication** : Description précise du ruban, des 5 modes d'affichage (`Page`, `Lecture plein écran`, `Web`, `Plan`, `Brouillon`), du comptage particulier des mots (`"Ah !"` = 2 mots) et des raccourcis de sélection. **Obsolescence interface** : décrit Word 2007 (*Bouton Office*, absence d'évocation de l'onglet *Fichier* ou du mode *Lecture* moderne).
- **C. Exemples** : Clairs pour les clics (double-clic mot, `Ctrl+clic` phrase, triple-clic paragraphe).
- **D. Mémorisation** : Méthode *"se repérer dans Word en trois gestes"* et 4 pièges bien ciblés.
- **E. Vérification / QCM** : 8 QCM justes et sans ambiguïté. En-tête source JS mentionne encore *"exercices Bash"* (`chapitres-1-3.js:13`).

### Chapitre 2 — Word : mise en forme et mise en page (`chapitre2.html`, `chapitres-1-3.js:167-298`)
- **A. Intro** : Continuité naturelle (mettre en forme un courrier après saisie).
- **B. Explication** : Règle d'or *"sélectionner d'abord"*, alignements (`justifier`), interlignes, retraits, taquets sur la règle horizontale, marges `2,5 cm`, orientation, pagination, aperçu avant impression. **Obsolescence** : place *Thèmes* et *Filigrane* dans *Mise en page* (Word 2007/2010), alors que depuis Word 2013 ils sont sous *Conception*.
- **C. Exemples** : Pose et retrait de taquets concrets.
- **D. Mémorisation** : Bonne grille récapitulative et cartes de révision alignées.
- **E. Vérification / QCM** : 8 QCM valides.

### Chapitre 3 — Excel : la feuille de calcul (`chapitre3.html`, `chapitres-1-3.js:300-427`)
- **A. Intro** : Transition claire vers le tableur.
- **B. Explication** : 5 barres de la fenêtre, 7 onglets par défaut (modèle Excel 2007), gestion des feuilles (`Déplacer ou copier` → *Créer une copie*), alignement par défaut (texte à gauche, nombres à droite), formats (`Nombre`, `Pourcentage`, `Texte`). **Limite** : ignore l'adressage absolu/relatif (`$`) pourtant fondamental.
- **C. Exemples** : Insertion de colonne à gauche / ligne au-dessus bien illustrée.
- **D. Mémorisation** : Mnémo efficace (*"la formule voit la cellule, le titre voit le nom, l'état voit les options"*).
- **E. Vérification / QCM** : 8 QCM justes.

### Chapitre 4 — Excel : formules et fonctions statistiques (`chapitre4.html`, `chapitres-4-6.js:24-151`)
- **A. Intro** : Bonne progression (de la saisie brute aux calculs automatisés).
- **B. Explication** : Règle du `=`, opérateurs (`+ - * / ^ &`), plage `:`, fonctions `SOMME`, `MOYENNE`, `MAX`, `MIN`, distinction `NB` vs `NBVAL`, fonctions texte (`Gauche`, `Droite`, `STXT`). Note : corrige heureusement la coquille du PDF Excel source sur `GAUCHE`.
- **C. Exemples** : Exemples numériques (`10, 20, 30, 40` → moyenne `25`, `"INFORMATIQUE"` → `INF`/`NFO`).
- **D. Mémorisation** : Méthode *"construire une formule en trois gestes"* claire.
- **E. Vérification / QCM** : 8 QCM pertinents et sans erreur.

### Chapitre 5 — Excel : conditionnelles et compteurs conditionnels (`chapitre5.html`, `chapitres-4-6.js:153-277`)
- **A. Intro** : Cas concret de commission commerciale par paliers (`10 %`, `15 %`, `20 %`).
- **B. Explication** : Syntaxe `SI(Test; V; F)`, principe de l'imbrication du palier le plus strict au plus large, `NB.SI`, `SOMME.SI`, `MOYENNE.SI`, `RANG`. **Anomalie linguistique** : `chapitres-4-6.js:169` écrit *"tester une condition par études de cas avec if/elif/else"* (intrusion syntaxique Python/Bash dans une leçon Excel !).
- **C. Exemples** : Exemple chiffré sur `CA = 10000` et `50000` bien posé.
- **D. Mémorisation** : Méthode *"poser une condition en trois gestes"* claire, mais le mémo associé dans `formules.html` (`pages.js:329`) répète `"bash : if / elif / else — meme ordre, memes bornes"`.
- **E. Vérification / QCM** : 8 QCM corrects, **mais** la question `M9` de la banque `mastery` sur ce thème (`pages.js:449`) est **tronquée au parsing dans `server/routes/qcm.js:128`** et l'exercice `bu-c5-e3` reste cassé en format `[Cas N]`.

### Chapitre 6 — PowerPoint : la présentation (`chapitre6.html`, `chapitres-4-6.js:279-410`)
- **A. Intro** : Clôture logique de la suite bureautique (restitution orale/visuelle).
- **B. Explication** : 4 modes (Normal, Trieuse, Diaporama, Page de commentaire), bouton Office (*Ouvrir et réparer* en cas de fichier corrompu), modèles vs vierge, thèmes sous *Création > Couleurs* (PowerPoint 2007–2010), minutage.
- **C. Exemples** : Minutage en boucle et calcul du tour complet bien illustrés.
- **D. Mémorisation** : Un verbe par mode (éditer, organiser, projeter, commenter).
- **E. Vérification / QCM** : 8 QCM clairs et fidèles.

### Pages transversales (`index.html`, `sommaire.html`, `atelier.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`)
- **`index.html` & `sommaire.html`** : `b1-bureautique.js:11-13,45` annonce *"Six chapitres qui s'exercent tous en Bash"* et *"Chaque règle est scriptée en Bash et réellement exécutée dans la page"* ; `pages.js:116` titre *"Scripts gradués"*.
- **`atelier.html` (`pages.js:143-220`)** : **Page incohérente avec l'interface réelle**. Déclare `Exécuter`, `Entrée du programme`, `read`, `Ctrl + Entrée exécute le script`, *"Trois lignes attendues : déplie « Entrée du programme » et saisis-les avant d'exécuter"* (alors que l'exemple juste au-dessus affiche **4** lignes et que le panneau stdin et le bouton Exécuter sont masqués en mode `analyse`), mentionne *"le script qui oublie sa sortie"* (`:203`) et bascule au tutoiement (`déplie`, `saisis`).
- **`formules.html` (`pages.js:329`)** : Mention explicite `"bash : if / elif / else — meme ordre, memes bornes"`.
- **`simulateur-examen.html` (`pages.js:380-493`)** : 2 examens blancs cohérents avec les chapitres, mais `mastery` M9 cassé côté serveur `qcm.js:128`.
- **`exercices/exercices.html` (`pages.js:504-578`)** : Entièrement hors programme des 6 chapitres (`$A$1`, mise en forme conditionnelle, styles `Titre 1`/`Titre 2`, sauts de section, `SI(ET/OU)`, `RECHERCHEV`, `INDEX`/`EQUIV`, TCD, graphiques, KPI/segments, `SOMME.SI.ENS`, validation, protection, macros, `#N/A`, `#DIV/0!`).

---
