# Audit du cours : `b1-bureautique` — Bureautique (`B1`) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-bureautique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/b1-bureautique.js`)

| ID | Ch | Format / Lang | Titre | Objectif / Préparation | Consigne / Contexte | Entrées / Sortie | Contraintes / Exemple | Correction (`runner.js`) / Feedback | Difficulté | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| `bu-c1-e1` | 1 | `[Question N]` / `analyse` | Le ruban du rapport de stage | Clair (`n1`), préparé Ch1 | Contexte rapport de stage réaliste, mais `brief` inclut un *"Rappel du cours"* spoiler | `q:1..q:6` ; nom d'onglet seul | Variantes `||` et `ex[0]` clairs | Solution passe ; accents tolérés par `runner.js` ; feedback générique | Facile | **Bon** (spoiler dans `brief`) |
| `bu-c1-e2` | 1 | `[Question N]` / `analyse` | Les modes d'affichage du mémoire | Clair (`n1`), préparé Ch1 | Mémoire de Koffi (45 p.), spoiler partiel dans `brief` | `q:1..q:5` ; nom de mode puis nombre (`"Ah !"`) | `ex[0]` clair | Solution passe ; feedback générique | Facile | **Bon** (spoiler partiel) |
| `bu-c1-e3` | 1 | `[Question N]` / `analyse` | Sélectionner et enregistrer le compte rendu | Clair (`n2`), préparé Ch1 | Récit structuré sans spoiler excessif | `q:1..q:6` | Variantes `ctrl+a` / `ctrl a` bien prévues | Solution passe ; feedback générique | Adapté | **Très bon** |
| `bu-c2-e1` | 2 | `[Question N]` / `analyse` | Le devis du menuisier à mettre en forme | Clair (`n1`), préparé Ch2 | Contexte devis réaliste, sans spoiler direct | `q:1..q:6` | Variantes souples | Solution passe ; feedback générique | Facile | **Très bon** |
| `bu-c2-e2` | 2 | `[Question N]` / `analyse` | Portrait ou paysage au dossier locatif | Clair (`n1`), préparé Ch2 | Scénario dossier locatif bien posé | `q:1..q:6` | `2,5 cm` / `2.5` tolérés | Solution passe ; feedback générique | Facile | **Très bon** |
| `bu-c2-e3` | 2 | `[Question N]` / `analyse` | La facture alignée aux taquets de tabulation | Clair (`n2`), préparé Ch2 | Facture réaliste, mais `brief` redonne presque toutes les règles en rappel | `q:1..q:6` | `ex[0]` lisible | Solution passe ; feedback générique | Moyen | **Bon** (spoiler dans `brief`) |
| `bu-c3-e1` | 3 | `[Question N]` / `analyse` | Le tableau de suivi des ventes du magasin | Clair (`n1`), préparé Ch3 | Tableau concret, mais rappel en `brief` mâche les réponses | `q:1..q:6` | Variantes `||` adaptées | Solution passe ; feedback générique | Facile | **Bon** (spoiler) |
| `bu-c3-e2` | 3 | `[Question N]` / `analyse` | Le classeur du planning d'équipe de la clinique | Clair (`n1`), préparé Ch3 | Clinique Saint-Joseph, `brief` dévoile le mnémo exact | `q:1..q:6` | Variantes claires | Solution passe ; feedback générique | Facile | **Bon** (spoiler) |
| `bu-c3-e3` | 3 | `[Question N]` / `analyse` | La trame de facture du garage | Clair (`n2`), préparé Ch3 | Contexte garage, `brief` redonne les règles avant Q1–Q6 | `q:1..q:6` | Variantes adaptées | Solution passe ; feedback générique | Moyen | **Bon** (spoiler) |
| `bu-c4-e1` | 4 | `[Question N]` / `analyse` | La facture du fournisseur à totaliser | Clair (`n1`), préparé Ch4 | Scénario fournisseur clair, rappel fort dans `brief` ; coquille `"sans espaces superflues"` | `q:1..q:6` | `=`, formules ou valeurs selon question | Solution passe ; feedback générique | Facile | **Bon** (spoiler + coquille) |
| `bu-c4-e2` | 4 | `[Question N]` / `analyse` | Le bulletin de notes du module Bureautique | Clair (`n1`), préparé Ch4 | Tableau concret, sans spoiler ; coquille `"superflues"` | `q:1..q:6` ; `=SOMME(B2:B8)` | Espaces autour de `:` tolérés ; si l'élève met un espace ou `;`, à vérifier selon formule | Solution passe ; feedback générique | Adapté | **Très bon** (coquille mineure) |
| `bu-c4-e3` | 4 | `[Question N]` / `analyse` | Le relevé d'absences du lycée technique | Clair (`n2`), préparé Ch4 | Lycée technique, `NB` vs `NBVAL` + texte ; rappel dans `brief` ; `"superflues"` | `q:1..q:6` | Variantes formules avec/sans `=` | Solution passe ; feedback générique | Moyen | **Bon** (spoiler + coquille) |
| `bu-c5-e1` | 5 | `[Question N]` / `analyse` | Le jury du module Excel : admis ou refusé | Clair (`n2`), préparé Ch5 | Scénario notes avec bornes `12, 9, 10` ; `"superflues"` | `q:1..q:6` ; formule `=SI(...)` puis verdicts | Testé en Node : `=SI(B2 >= 10; "Admis"; "Refusé")` avec espaces passe ! | Solution passe ; feedback générique | Moyen | **Très bon** (coquille mineure) |
| `bu-c5-e2` | 5 | `[Question N]` / `analyse` | Les ventes de la Librairie des Nations | Clair (`n2`), préparé Ch5 | Tableau ventes réel (`NB.SI`, `SOMME.SI`, `MOYENNE.SI`) ; `"superflues"` | `q:1..q:6` | Variantes formules avec/sans guillemets acceptées | Solution passe ; feedback générique | Moyen | **Très bon** (coquille mineure) |
| `bu-c5-e3` | 5 | `[Cas N]` / `analyse` | Le SI imbriqué | **Inadapté (`n3`)** : seule grille Bash non convertie | Pas de scénario contextualisé, consigne parle d'**abord `n`, puis `n` lignes** | `# Données : ana 16` (**sans `n` !**) ; sortie stricte `ana : tres bien` + `recales : 0` | `expected` masqué au client ; **hint 3 contredit la sortie** | Solution passe mais impossible à saisir à l'aveugle ; feedback générique | Artificiellement dure | **CRITIQUE** (grille Bash résiduelle, `n` absent, format caché, indice ambigu) |
| `bu-c6-e1` | 6 | `[Question N]` / `analyse` | L'écran du briefing trimestriel des ventes | Clair (`n1`), préparé Ch6 | Scénario briefing commercial ; **coquille `"elle répère"`** | `q:1..q:6` | `ex[0]` complet et utile | Solution passe ; feedback générique | Facile | **Très bon** (typo `"répère"`) |
| `bu-c6-e2` | 6 | `[Question N]` / `analyse` | Monter la présentation des résultats trimestriels | Clair (`n2`), préparé Ch6 | Rappel fort dans `brief`, basé sur UI PowerPoint 2007 (`Création`, `Office Online`) | `q:1..q:6` | Variantes claires | Solution passe ; feedback générique | Moyen | **Bon** (UI 2007 + spoiler) |
| `bu-c6-e3` | 6 | `[Question N]` / `analyse` | Le minutage du diaporama du salon | Clair (`n3`), préparé Ch6 | Scénario Lomé salon réaliste (calcul durée/moyenne) ; léger rappel | `q:1..q:6` | `0,5` / `1,5` clair | Solution passe ; feedback générique | Moyen | **Très bon** |

### Analyse détaillée des exercices problématiques

1. **`bu-c5-e3` (« Le SI imbriqué », `server/exercises/b1-bureautique.js:801-839` approx. / `chapitre5.html:250-292`) — CRITIQUE** :
   - `brief` : *« L'analyse porte sur d'abord **n**, puis **n lignes** « eleve note ». Il applique la fonction SI imbriquée du support : note >= 16 → `eleve : tres bien` ; note >= 14 → `eleve : bien` ; note >= 10 → `eleve : passe` ; sinon `eleve : rattrapage`. Concluez par `recales : X` (notes sous 10). »*
   - `starter` :
     ```text
     [Cas 1 — Frontières]
     # Données : ana 16
     # Données : ben 15
     # Données : cleo 14
     A_COMPLETER
     ```
   - `tests[0]` (`cas:1`) : `expected: "ana : tres bien\nben : bien\ncleo : bien\nrecales : 0"`.
   - `hints[2]` : *« Suivez la cascade de seuils exacts du SI imbriqué (>=16 tres bien, >=10 passe, etc.) sans espace superflu ni accent. »*
   - **Problèmes cumulés** : (a) **Incohérence interne** entre le `brief` (qui réclame un entier `n` en entrée) et le `starter` (qui n'affiche aucun `n`, à l'inverse de l'exemple résolu `stdin: "4\nana 17\n..."`) ; (b) `examples[0].expected` est masqué au client (`index.js:117-119`, `generate-code-labs.js:125`) ; (c) l'élève ne peut donc pas savoir s'il faut écrire `ana : tres bien` ou `tres bien`, ni deviner `recales : X` s'il lit vite, ni écrire une vraie formule Excel `=SI(...)` comme dans `bu-c5-e1` ; (d) le `hint 3` interdit *"espace superflu"* juste après avoir montré `tres bien` (avec espace) sans clarifier les espaces autour de `:` ; (e) contraste choquant avec les 17 autres exercices déjà refondus en `[Question N]`.

2. **Tendance récurrente sur les exercices `[Question N]` (10 exercices) — FAIBLE / MOYENNE** :
   - Plusieurs énoncés (`bu-c1-e1`, `bu-c1-e2`, `bu-c2-e3`, `bu-c3-e1`, `bu-c3-e2`, `bu-c3-e3`, `bu-c4-e1`, `bu-c4-e3`, `bu-c6-e2`, `bu-c6-e3`) incluent dans `brief` un encart *"Rappel du cours"* qui recopie mot pour mot l'information demandée immédiatement après dans les questions 1 à 6 (ex. `bu-c3-e2` donne le mnémo exact des barres juste au-dessus des questions sur ces barres), réduisant la charge cognitive à de la simple recopie.
   - Coquille orthographique dans `bu-c6-e1:848` : *"elle répère"* (au lieu de *repère*).
   - Faute de genre récurrente (`bu-c4-e1`, `e2`, `e3`, `bu-c5-e1`, `e2`) : *"sans espaces superflues"* (masculin *espaces* → *superflus*).

---
