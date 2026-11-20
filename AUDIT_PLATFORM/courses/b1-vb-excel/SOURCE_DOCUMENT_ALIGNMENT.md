# Audit du cours : b1-vb-excel — Programmation VBA sous Excel — B1 — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-vb-excel`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

Source archivée unique présente : `/home/rd/Desktop/proba_archives_raw/cours B1 IT/VB Excel/support1.pdf`.
- **Métadonnées réelles constatées (`pdfinfo` + `pdftotext`)** :
  - **46 pages** (et non 47 comme indiqué partout dans le cours).
  - Couverture p. 1 : *« Programmation VBA — Chargé du cours : Dr. TCHAZINO Tchamiè »* ; pied de page pages 2–16 : *« Excel VBA – DA GIA – AgroParisTech – Christine MARTIN »*.
  - Plan réel du PDF : Prise en main & macros (pp. 5–8), VBE (pp. 8–14), Objets/propriétés/méthodes/collections (pp. 14–20), Variables & constantes (p. 20), Fonctions (pp. 23–25), Conditions (pp. 25–26), Boucles (pp. 26–28), Bonnes pratiques (pp. 28–29), Tutoriel Événements (`Worksheet_SelectionChange`, p. 30), Tutoriel Entrées/Sorties (`MsgBox`/`InputBox`, p. 32), Tutoriel `UserForm` (pp. 37–44), Requêtes URL `FollowHyperlink` (p. 46).
- **Fidélité et écarts constatés** :
  - **Correction bénéfique** : page 21 du PDF affirmait à tort à propos des identifiants VBA : *« Les minuscules sont distinguées des majuscules »* ; le cours web (`chapitres-4-6.js:51`) corrige explicitement cette erreur factuelle.
  - **Enrichissements techniques légitimes** : le cours web a ajouté `ClearContents` vs `Clear`, `AutoFit`, `Application.ScreenUpdating`, `Workbook_Open`/`Worksheet_Change` (à la place de `Worksheet_SelectionChange`), `Select Case`, `Step -1`, `On Error GoTo` — tous absents (`0 hit`) de `support1.pdf`, mais tous proprement enseignés dans les chapitres avant d'être évalués.
  - **Inexactitudes bibliographiques et omissions** : le cours prétend à tort que `support1.pdf` fait **47 pages** (`b1-vb-excel.js:5,44,46`, `pages.js:5,55`), cite des supports `support2` et `support3` inexistants dans l'archive (`pages.js:56`), et omet `FollowHyperlink` (p. 46 du support — omission mineure et justifiable en B1).

---
