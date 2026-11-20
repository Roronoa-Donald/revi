# Audit du cours : b1-vb-excel — Programmation VBA sous Excel — B1 — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-vb-excel`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

Tous les 18 exercices utilisent `language: "analyse"` avec un format homogène `[Question 1]`..`[Question 5]`, un exemple résolu commenté visible (`example.stdin`), 3 indices progressifs et un `takeaway` détaillé.

| ID | Ch. | Niveau | Langage | Tests | Résumé du brief | Verdict | Problèmes identifiés |
|---|---|---|---|---|---|---|---|
| `vba-c1-e1` | 1 | `n1` | `analyse` | 5 | Macro d'export au cabinet *Kossi Audit* : onglet, `.xlsm`, `PERSO.XLS`, nom valide, disponibilité après fermeture | **Bon** | Enoncé contextualisé, variantes bien couvertes (`lowercase -> 5/5`). |
| `vba-c1-e2` | 1 | `n2` | `analyse` | 5 | Raccourci VBE (`Alt+F11`), mode absolu, `Offset`, touches `F8` et `F5` | **Bon** | Clair, tolère `alt+f11` / `alt + f11` / `alt f11`. |
| `vba-c1-e3` | 1 | `n3` | `analyse` | 5 | Lire et nettoyer une macro `Sub` enregistrée : `Modules`, `Sub`, `End Sub`, commentaires verts, `Call` | **Bon** | Pertinent pour apprendre à lire le code généré par l'enregistreur. |
| `vba-c2-e1` | 2 | `n1` | `analyse` | 5 | Hiérarchie du Modèle Objet chez *Togo Fret* (`Application`, `Workbooks`, `Worksheets`, `ThisWorkbook`, `ActiveSheet`) | **Bon** | Enoncé et variantes corrects (`5/5`). |
| `vba-c2-e2` | 2 | `n2` | `analyse` | 5 | Conversion `Range` ↔ `Cells` (`B7`, `E2`, `9`, `4`, `12` cellules) | **Bon** | Cible précisément l'inversion ligne/colonne (`5/5`). |
| `vba-c2-e3` | 2 | `n3` | `analyse` | 5 | Déplacements relatifs `Offset` depuis `C5` + raccourci `F2` | **Bon** | Progressif, gère déplacements positifs, négatifs et nuls. |
| `vba-c3-e1` | 3 | `n1` | `analyse` | 5 | Propriétés vs Méthodes (`Value`, `AutoFit`, `ClearContents`, `Interior`, `ScreenUpdating`) | **Bon** | Clair et complet. |
| `vba-c3-e2` | 3 | `n2` | `analyse` | 5 | Bloc `With...End With` et `WorksheetFunction` en anglais | **Bon** | Cible bien le piège des noms anglais (`SUM`, `AVERAGE`). |
| `vba-c3-e3` | 3 | `n3` | `analyse` | 5 | Événements `Workbook_Open` (`ThisWorkbook`) et `Worksheet_Change` (`Feuil1`, `Target.Column`, `C10`) | **Bon** | Bien guidé ; note : hors `support1.pdf` mais enseigné en Ch.3. |
| `vba-c4-e1` | 4 | `n1` | `analyse` | 5 | `Option Explicit`, plafond `Integer` (`32767`), `Long`, `Variant`, `Set` | **Bon** | Enoncé complet, variante casse acceptée (`5/5`). |
| `vba-c4-e2` | 4 | `n2` | `analyse` | 5 | Opérateurs `47 \ 10`, `47 Mod 10`, `&`, portée `locale`, `Const` | **Bon** | Trace claire. |
| `vba-c4-e3` | 4 | `n3` | `analyse` | 5 | Fonction UDF `PrixNet(20000, 0.1)` : `Function`, retour `PrixNet`, résultat `18000`, `.` VBA vs `;` Excel FR | **À corriger (mineur)** | Q3 (`tests[2]`, L925) attend `"18000||18 000"` alors que l'indice L907 parle en `FCFA` ; répondre `18000 FCFA` échoue à **`2/5 FAIL`** (vérifié via `node -e`). |
| `vba-c5-e1` | 5 | `n1` | `analyse` | 5 | Barème coopérative avec `If...ElseIf` et `Select Case` (`40000`, `100000`, `Is`, `To`, `Case Else`) | **Bon** | Attention également à `FCFA` non listé dans `ANALYSE_UNIT_SUFFIX` pour Q1/Q2. |
| `vba-c5-e2` | 5 | `n2` | `analyse` | 5 | `For...Next`, suppression avec `Step -1`, ligne sautée (`4`) en boucle croissante | **Bon** | Exercice conceptuel très formateur sur un vrai piège VBA. |
| `vba-c5-e3` | 5 | `n3` | `analyse` | 5 | Trace `Do While Cells(lig, 1) <> ""` : itérations (`3`), `cumul` (`500`), `lig` (`5`), `Until`, `Exit Do` | **Bon** | Trace précise à la main (attention : test purement de lecture). |
| `vba-c6-e1` | 6 | `n1` | `analyse` | 5 | `InputBox` / `MsgBox` : retour sur Annuler (`""` / `chaîne vide`), `:=`, `vbYesNo`, `vbYes` | **À corriger (mineur)** | Q2 (`tests[1]`, L1239) accepte `chaine vide||chaîne vide||vide` mais échoue sur `une chaîne vide` (`1/5 FAIL` vérifié via `node -e`) ou si l'apprenant écrit `"" (chaîne vide)`. |
| `vba-c6-e2` | 6 | `n2` | `analyse` | 5 | `On Error GoTo GestionErreur`, `Exit Sub`, objet `Err`, `.Number`, code `11` | **Bon** | Variante `On Error GoTo GestionErreur` passe (`5/5`). |
| `vba-c6-e3` | 6 | `n3` | `analyse` | 5 | `UserForm` `FrmClient` : `.Show`, `.AddItem`, `TextBox`, `.Hide`, `Unload Me` | **Bon** | Variante `FrmClient.Show` passe (`5/5`). |

### Analyse détaillée des points sensibles sur les exercices
- **`vba-c4-e3` (`server/exercises/b1-vb-excel.js:871-949`)** : l'indice 2 (`907`) formule le calcul en francs CFA (*« 10 % de 20 000 FCFA (soit 2 000 FCFA déduits) »*). Or `fcfa` est absent de `ANALYSE_UNIT_SUFFIX` (`server/exercises/runner.js:122`) et Q3 (`925`) n'accepte que `"18000||18 000"`. Vérifié via `node -e` : un apprenant qui répond `18000 FCFA` échoue sur Q3 (`2/5`). Même risque sur `vba-c5-e1` Q1/Q2 (`40000||40 000`, `100000||100 000`).
- **`vba-c6-e1` (`server/exercises/b1-vb-excel.js:1192-1270`)** : Q2 attend `"\"\"||chaine vide||chaîne vide||vide"`. Vérifié via `node -e` : répondre `"une chaîne vide"` (avec article) échoue à `1/5` alors que les exercices du même jeu acceptent souvent l'article (`une propriété`, `la ligne 4`).
- **Absence générale d'écriture de code libre évaluée** : les 18 exercices ne demandent jamais d'écrire une ligne complète d'instruction ou un bloc `With`/`For`/`If` (contrairement à `exercices.html` et `simulateur-examen.html`). L'étudiant peut réussir `18/18` exercices en donnant uniquement des mots-clés isolés ou des résultats de trace numérique sans jamais savoir rédiger une macro VBA syntaxiquement valide.

---
