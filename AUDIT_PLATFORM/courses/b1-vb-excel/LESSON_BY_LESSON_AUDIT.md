# Audit du cours : b1-vb-excel — Programmation VBA sous Excel — B1 — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-vb-excel`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Introduction à VBA, Développeur, Enregistreur et VBE (`server/content/b1-vb-excel/chapitres-1-3.js:19-261`)
- **Contenu** : Macros, activation de l'onglet Développeur, formats `.xlsm` vs `.xlsx`, `PERSO.XLS`/`PERSONAL.XLSB`, références absolues vs relatives, VBE (`Alt+F11`), `Sub ... End Sub`, touches `F5`/`F8`.
- **Points positifs** : Très progressif et pragmatique ; distinction claire entre enregistrer une macro pour découvrir la syntaxe et nettoyer/réutiliser le code.
- **Lacunes / défauts** : Mention récurrente de *« support1.pdf, 47 pages »* (`chapitres-1-3.js:5, 29`) alors que `pdfinfo` relève **46 pages** sur `support1.pdf`.

### Chapitre 2 — Le Modèle Objet Excel (`server/content/b1-vb-excel/chapitres-1-3.js:262-487`)
- **Contenu** : Arborescence `Application → Workbooks → Worksheets → Range / Cells`, collections, `Cells(ligne, colonne)` vs `Range("A1")`, `Rows`/`Columns`, `Offset`, `Selection` vs `ActiveCell`, Explorateur d'objets `F2`.
- **Points positifs** : Insiste à juste titre sur l'inversion fréquente `(ligne, colonne)` dans `Cells` par rapport à `ColonneLigne` dans `Range("D9")`.

### Chapitre 3 — Propriétés, Méthodes et Événements (`server/content/b1-vb-excel/chapitres-1-3.js:488-741`)
- **Contenu** : Propriétés vs méthodes, `Clear` vs `ClearContents`, `AutoFit`, `ScreenUpdating`, `With...End With`, `WorksheetFunction` (fonctions en anglais), `Workbook_Open` dans `ThisWorkbook` et `Worksheet_Change(ByVal Target As Range)` dans le module feuille.
- **Points positifs** : Enrichissement professionnel très pertinent par rapport au support brut (notamment `ClearContents` vs `Clear`, `Application.ScreenUpdating`, `Workbook_Open` et `Worksheet_Change`).

### Chapitre 4 — Variables, Types, Opérateurs et Fonctions (`server/content/b1-vb-excel/chapitres-4-6.js:20-261`)
- **Contenu** : `Dim`, `Option Explicit`, types (`Integer` plafonné à `32 767`, `Long` recommandé pour lignes Excel, `Double`, `String`, `Boolean`, `Variant`, `Object` avec `Set`), portée locale/module/publique, opérateurs (`&`, `\`, `Mod`, logiques), `Sub` vs `Function`.
- **Point positif notable** : `chapitres-4-6.js:51` corrige explicitement l'erreur du support papier (`support1.pdf` p. 20/21 qui prétendait à tort que VBA distingue majuscules et minuscules sur les noms) : *« VBA ne distingue pas les majuscules des minuscules dans les noms de variables »*.
- **Point de vigilance** : la section 3 (`chapitres-4-6.js:102`) utilise les montants en **`FCFA`** (`"Client " & code & " : " & montant & " FCFA"`), tout comme l'indice de `vba-c4-e3` (`b1-vb-excel.js:907`), mais `vba-c4-e3` Q3 rejette `18000 FCFA` (`2/5`).

### Chapitre 5 — Structures de contrôle (`server/content/b1-vb-excel/chapitres-4-6.js:262-504`)
- **Contenu** : `If...Then...ElseIf...Else...End If`, `Select Case` (`Is`, `To`, `Case Else`), `For...Next`, piège de la suppression de lignes avec `Step -1`, `For Each...In`, `Do While`/`Do Until` et `Exit For`/`Exit Do`.
- **Points positifs** : Traitement exemplaire du bug classique de suppression en boucle croissante illustré étape par étape dans `vba-c5-e2`.

### Chapitre 6 — Boîtes de dialogue, Erreurs et UserForm (`server/content/b1-vb-excel/chapitres-4-6.js:505-761`)
- **Contenu** : `MsgBox`, `InputBox` (`:=`, retour `""` sur Annuler), gestion d'erreurs `On Error GoTo ... Exit Sub ... Err.Number`, `UserForm` (contrôles, `UserForm_Initialize`, `.AddItem`, `.Show`, `.Hide`, `Unload Me`).
- **Points positifs** : Très bonne synthèse des éléments pratiques de `support1.pdf` (pp. 32–44) enrichis par `On Error GoTo` (code `11` division par zéro, `Exit Sub` avant l'étiquette).

### Pages transversales (`server/content/b1-vb-excel/pages.js`)
- **`atelier.html` (`pages.js:140-188`)** :
  - **Contradiction fonctionnelle avec `code-lab.js`** : la balise `<div class="lab">` (`155-159`) porte `data-language="analyse"`, **`data-languages="1"`**, et **n'a pas `data-exercise`**. Or :
    - L'encart d'instructions (`145-151`) promet *« Exécuter / Valider vérifie votre grille... »*, *« Indice dévoile progressivement 3 indices »*, *« Expliquer mon erreur sollicite le tuteur pédagogique »*, et le `starter` (`161`) dit *« cliquez sur Exécuter »*.
    - En réalité, d'après `assets/js/code-lab.js:676-715`, en zone libre `analyse` sans `data-exercise`, il n'y a **aucun bouton `Exécuter`**, **aucun bouton `Valider`**, **aucun bouton `Indice`**, le bouton `Expliquer mon erreur` est `disabled`, et `data-languages="1"` affiche inutilement un menu `<select data-lab-picker>` !
  - **Contradiction sur la notation (`pages.js:179`)** : affirme *« Chaque chapitre du cours contient 3 exercices notés automatiquement »*, alors que l'avis officiel injecté par `scripts/generate-code-labs.js:142` sur chaque exercice `analyse` indique : *« Cette vérification est une aide à l’apprentissage : elle ne donne pas de note et ne valide pas les acquis. »*
- **`cartes.html`** : 30 flashcards (5 par chapitre), claires et conformes.
- **`formules.html`** : Mémo structuré en 6 sections miroir des 6 chapitres, clair et exhaustif.
- **`simulateur-examen.html`** : 2 examens blancs (2 h, `/20`) bien calibrés + QCM final de 8 questions (`data-secure="1"`), sans doublon observé.
- **`exercices/exercices.html` (`490-532`)** : 3 blocs (*Acquisition*, *Application*, *Raisonnement*) cohérents avec le cours, mais **Dossier de synthèse (`524-527`) vide** : seul un paragraphe de cahier des charges (`Catalogue`, `Facture`, UDF remise dégressive, `UserForm`), sans grille d'architecture, sans questions étape par étape ni corrigé.

---
