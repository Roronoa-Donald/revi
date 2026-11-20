# Audit du cours : b1-merise — Modélisation (MERISE) (B1)
> **Navigation Cours `b1-merise`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-merise` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **27/48 (56.3 % strict)**, **31/48 (64.6 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **30** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **96** tests (`[Cas N]` : 2, `[Question N]` : 16, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant & titre** : `b1-merise` — « Modélisation (MERISE) B1 » (`server/content/b1-merise.js`).
- **Niveau & mode** : `B1`, mode **généré** (`server/content/b1-merise*.js` → `scripts/generate-courses.js` → `b1-merise/**/*.html`).
- **Domaine & langage d’exercice** : Conception et modélisation des systèmes d’information (**MERISE**) via grilles textuelles **`analyse`** (`server/exercises/b1-merise.js` + `server/services/execution/local-runner.js` `runAnalyse`).
- **Volumétrie vérifiée** :
  - 6 chapitres (`chapitre1.html` à `chapitre6.html`), 13 pages HTML générées (`index.html`, `sommaire.html`, `chapitre1..6.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`, `atelier.html`).
  - **48 QCM de chapitres** (8 QCM × 6 chapitres, 3 options chacun) + **10 QCM d’examen sécurisés** (`data-mastery="1" data-secure="1"`, issus de `server/content/b1-merise/pages.js:435-444`).
  - **30 cartes de révision** (`b1-merise/chapitres/cartes.html`).
  - **18 exercices interactifs** (`mr-c1-e1` à `mr-c6-e3`, 3 par chapitre, niveaux `n1` à `n3`, **tous en langage `analyse`**) + 2 examens blancs (8 exercices) + 3 blocs d’exercices supplémentaires et 1 dossier de synthèse dans `exercices/exercices.html`.
- **Prérequis déclarés vs réels** :
  - *Déclarés* : débutant B1 IT ; aucune compétence de programmation requise pour les exercices (`analyse`). Note : un commentaire interne erroné de `server/content/b1-merise.js:10-12` prétend à tort « six chapitres qui s'exercent tous en Bash ».
  - *Réels* : lecture attentive de cas métier et respect strict du format texte attendu par le comparateur `runAnalyse`/`matchAnalyseVariant` (sensible notamment aux apostrophes dans `mr-c1-e1` et aux mots exacts dans `mr-c1-e2`).
- **Appréciation globale** : **Bon socle théorique sur la modélisation des données (SI, niveaux, dictionnaire, DF/CIF, MCD, MLD, 1FN–3FN) utilisant un format `analyse` adapté au domaine, avec 16 exercices scénarisés (Ch. 1.2 à 6.3) nettement plus riches que la moyenne. Toutefois : (1) le format `analyse` masque `expected` dans `toClient()`, privant totalement d’exemple de sortie les 2 exercices hérités `[Cas 1]` (`mr-c1-e1`, `mr-c5-e1`) ; (2) `mr-c1-e1` rejette les apostrophes françaises et `mr-c1-e2` Q5 rejette la formulation exacte de son propre exemple (`le caractère régulé`) ; (3) ~30 % du support officiel (tout le chapitre 6 sur les flux et le MCT/MOT, soit 25 pages sur 83, plus les extensions MCD réflexives/agrégation) ont été supprimés des 6 chapitres tout en restant exigés dans `exercices/exercices.html` ; (4) plusieurs coquilles éditoriales subsistent.**

---


---

## CONSTATS_PROVISOIRES

| ID | Gravité | Catégorie | Preuves exactes | Impact | Remédiation |
|---|---|---|---|---|---|
| `SRC-C04-07` | **CRITIQUE** | Amputation de 30 % du support brut (Flux & MCT) + contradiction interne avec `exercices.html` | `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Modélisation (MERISE)/SUPPORT_CONCEPTION_MEDELISATION_SI.pdf` (Ch. 6 p. 58–83 : flux niveau 0/1, MCT, cycles, événements-temps) + PDF p. 50–54 (extensions MCD) absents de `server/content/b1-merise/chapitres-1-3.js` et `chapitres-4-6.js`, **mais** exigés dans `b1-merise/exercices/exercices.html:83-84, 88-89, 99, 104, 112, 120`. | L’apprenant qui suit les 6 chapitres ne reçoit aucun enseignement sur les flux ni sur le MCT/MOT ni sur les réflexives, puis se voit demander un MCT, un MOT et une association réflexive dans `exercices.html` et le Dossier de synthèse ! | Ajouter un Chapitre 7 (*Flux d’information et MCT/MOT*) ainsi qu’une section sur les extensions du MCD (associations réflexives et identification relative) en Ch. 4–5, avec exercices `analyse` associés. |
| `EXO-C04-17` | **ÉLEVÉE** | Exemple de format masqué sur 2 exercices `analyse` (`mr-c1-e1`, `mr-c5-e1`) | `server/exercises/index.js:117-119` (supprime `expected` des `examples` en `analyse`), `b1-merise/chapitres/chapitre1.html:175-179` (`mr-c1-e1`: `.lab__sample` n’affiche que `42\nventes du lundi 42 articles`), `chapitre5.html:181-186` (`mr-c5-e1`: n’affiche que `CLIENT entite...` sans `CLIENT : TABLE...`). | Sur ces 2 exercices de niveau `n1` (premier exercice du Ch. 1 et premier du Ch. 5), l’étudiant n’a aucun exemple résolu montrant la syntaxe exacte attendue, contrairement aux 16 autres exercices. | Convertir `mr-c1-e1` et `mr-c5-e1` au même format scénarisé `[Question N]` avec exemple résolu inclus dans `stdin` (ou exposer explicitement la sortie d’exemple dans `lab__sample` / `note` pour `analyse`). |
| `EXO-C04-18` | **ÉLEVÉE** | Faux négatif apostrophe (`mr-c1-e1`) & rejet de la formulation de l’exemple (`mr-c1-e2` Q5) | Testé via `runAnalyse`+`matchOutputs` : `mr-c1-e1` rejette `chiffre d'affaires de mars 12000 euros : information` (`0/3`, `freeFormAnalyse()` `server/exercises/runner.js:124-137` ne normalise ni `'` ni `°`) ; `mr-c1-e2` `examples[0].stdin` (`L61`) écrit `: le caractère regulé`, mais `tests[4].expected` (`L90`) accepte uniquement `regule` (`4/5`). | Des étudiants francophones qui écrivent correctement avec apostrophe/degré (`mr-c1-e1`) ou qui recopient le modèle de l’exemple résolu (`mr-c1-e2`) sont sanctionnés à tort par le correcteur. | Normaliser les apostrophes (`'`, `’`) dans `freeFormAnalyse()` et ajouter `le caractere regule||caractere regule` dans `mr-c1-e2` `tests[4].expected` (et élargir les variantes d’ordre sur `mr-c5-e3` Q4, `mr-c6-e2` Q1, `mr-c5-e2` Q4). |
| `PED-C04-14` | **MOYENNE** | Examens blancs : règle manquante dans l’énoncé (Exam 1 Ex 4) & exemple métier maladroit (Exam 2 Ex 2) | `b1-merise/chapitres/simulateur-examen.html:90-92` (corrigé cite la CIF `NumFacture → NumClt` absente des 3 règles de l’énoncé), `L107-108` (`Commander (porteuse : QteCdee)` entre `CLIENT` et `COMMANDE`). | Désoriente l’apprenant à la lecture du corrigé d’examen 1 et ancre une mauvaise intuition de modélisation (quantité attachée à `CLIENT–COMMANDE` au lieu de `COMMANDE–PRODUIT`). | Ajouter « chaque facture concerne un et un seul client » à Exam 1 Ex 4 et remplacer l’exemple Exam 2 Ex 2 par une association réaliste (`DateConfirmation`, `Priorite`, etc., ou `COMMANDE–PRODUIT`). |
| `EXO-C04-19` | **MOYENNE** | Ambiguïtés sur `mr-c3-e3` et format DSL artificiel de `mr-c5-e1` | `server/exercises/b1-merise.js:426-468` (`mr-c3-e3`: 2 CIF dans la matrice mais 1 seule traitée comme CIF en Q2, diagonale `*` omise), `L648-678` (`mr-c5-e1`: jetons `TABLE_LIAISON`/`CLE_MIGREE`/`CHOIX_1_1` absents de la leçon Ch. 5). | Crée une dissonance entre la notation enseignée dans la leçon et celle exigée dans `mr-c5-e1`, ainsi qu’une lecture partielle des CIF en `mr-c3-e3`. | Harmoniser `mr-c5-e1` sur de vrais schémas relationnels (`TABLE(pk, #fk)`) et clarifier en `mr-c3-e3` que `CodeFamille` et `NumFournisseur` sont tous deux des CIF. |
| `PED-C04-15` | **FAIBLE** | Coquilles rédactionnelles, double échappement `<title>`, commentaire Bash mensonger et tutoiement résiduel | `b1-merise/chapitres/chapitre1.html:84` (`La information`), `L119` (`le membrane`), `chapitres-1-3.js:365` (`… si, ça marche — mais…`), `exercices.html:6,9` (`&amp;amp;`), `server/content/b1-merise.js:10-12` (commentaire « en Bash »), `pages.js:466-467` (tutoiement). | Fautes visibles dans le Ch. 1 et le titre d’onglet d’`exercices.html`. | Corriger les coquilles en Ch. 1 et Ch. 3, remplacer `&amp;` par `&` dans `pages.js:561`, corriger le commentaire dans `b1-merise.js` et uniformiser le vouvoiement. |
| `SRC-C04-08` | **MOYENNE** | Absence de prise en main de l’outil `AnalyseSI` fourni dans les sources | `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Modélisation (MERISE)/AnalyseSI-0.80.jar`, `AnalyseSI.pdf`, `TUTO-AnalyseSI.pdf` vs `b1-merise/atelier.html` (simple mention). | L’apprenant dispose dans l’environnement B1 d’un outil graphique complet (`AnalyseSI`) sans aucune notice pratique dans le cours pour dessiner un vrai MCD ni générer le SQL. | Ajouter une fiche pratique guidée sur `atelier.html` reprenant l’usage de base de `AnalyseSI` (dictionnaire, création entité/lien, vérification, passage MLD). |
| `LANG-C04-07` | **FAIBLE** | Limite assumée de `analyse` sans éditeur graphique MCD | `b1-merise/atelier.html:108` (« La grille ne dessine pas de schéma graphique »). | N’empêche pas l’apprentissage conceptuel grâce aux scénarios textuels Q1–Q6, mais mérite des schémas SVG/ASCII complets dans les cours Ch. 4–5. | Enrichir les exemples Ch. 4 et Ch. 6 (et futur Ch. 7 MCT) avec des schémas visuels nets de MCD/MCT. |
