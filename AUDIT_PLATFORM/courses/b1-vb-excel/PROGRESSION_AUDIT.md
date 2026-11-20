# Audit du cours : b1-vb-excel — Programmation VBA sous Excel — B1 — Audit de la Progression Pédagogique
> **Navigation Cours `b1-vb-excel`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Architecture générale** : Progression très solide et fidèle à l'apprentissage de VBA sous Excel :
  1. **Ch.1** — Onglet Développeur, `.xlsm`, `PERSO.XLS`, enregistreur (références absolues vs relatives), VBE (`Alt+F11`), anatomie `Sub` et pas-à-pas `F8`/`F5`.
  2. **Ch.2** — Hiérarchie du Modèle Objet (`Application → Workbooks → Worksheets → Range`), `Cells(ligne, colonne)`, `Rows`, `Columns`, `Offset(lignes, colonnes)`, `Selection` vs `ActiveCell`, `F2`.
  3. **Ch.3** — Propriétés (`.Value`, `.Formula`, `.Font.Bold`, `.Interior`, `Application.ScreenUpdating`) vs Méthodes (`.Select`, `.Clear`, `.ClearContents`, `.Copy`, `.AutoFit`), bloc `With...End With`, `WorksheetFunction` (noms anglais), événements (`Workbook_Open`, `Worksheet_Change`).
  4. **Ch.4** — `Dim`, `Option Explicit`, types (`Integer`, `Long`, `Double`, `String`, `Boolean`, `Variant`, `Object` + `Set`), portée (`Sub` vs `Module` vs `Public`), opérateurs (`&`, `\`, `Mod`), `Sub` vs `Function` (UDF).
  5. **Ch.5** — `If...Then...ElseIf...End If`, `Select Case` (`Is`, `To`, `Case Else`), boucles `For...Next` (`Step -1` pour suppression), `For Each...In`, `Do While`/`Do Until` et `Exit`.
  6. **Ch.6** — `MsgBox`/`InputBox` (constantes, argument nommé `:=`, retour `""` sur Annuler), `On Error GoTo` + `Exit Sub` + `Err.Number`, formulaires `UserForm` (`Show`, `Hide`, `Unload Me`, `AddItem`, `UserForm_Initialize`).
- **Ruptures et sauts dans la progression** :
  - **Cohérence globale élevée entre les 6 chapitres et les 18 exercices** : aucune notion majeure des 18 exercices n'est parachutée sans leçon préalable.
  - **Écart d'évaluation sur l'écriture de code libre** : les 18 exercices testent exclusivement la compréhension/lecture et les micro-réponses (`1` mot, `1` valeur numérique, `1` référence de cellule comme `B7` ou `D7`), jamais l'écriture autonome d'une procédure `Sub` ou d'un bloc complet (celle-ci n'apparaît que dans les examens blancs et la page `exercices.html`, corrigés statiquement sans vérificateur automatique).
  - **Dossier de synthèse vide (`server/content/b1-vb-excel/pages.js:524-527`)** : réduit à un seul encart *Cahier des charges du Projet B1* sans aucune liste d'étapes, ni jeu de données d'exemple, ni question, ni corrigé.

---
