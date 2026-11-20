# Audit du cours : b1-vb-excel — Programmation VBA sous Excel — B1
> **Navigation Cours `b1-vb-excel`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-vb-excel` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **29/48 (60.4 % strict)**, **40/48 (83.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **30** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **90** tests (`[Cas N]` : 0, `[Question N]` : 18, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / dossier** : `b1-vb-excel` (`server/courses.js`, `server/content/b1-vb-excel.js`, `server/exercises/b1-vb-excel.js`)
- **Niveau** : B1 (Licence 1 / Bachelor 1 IT)
- **Pages HTML générées** : 13 pages (`index.html`, `sommaire.html`, `atelier.html`, `exercices/exercices.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`), toutes synchronisées (`node scripts/generate-courses.js --check b1-vb-excel` sans écart) et sans `undefined` ni lien cassé.
- **Chapitres** : 6 chapitres (Ch.1 gratuit : *Introduction à VBA, l’onglet Développeur, l’enregistreur de macros et l’éditeur VBE (Alt+F11)* ; Ch.2–6 protégés : *Le Modèle Objet Excel*, *Propriétés, Méthodes et Événements*, *Variables, Types de données, Opérateurs et Fonctions*, *Structures de contrôle*, *Boîtes de dialogue, Gestion des erreurs et Formulaires UserForm*).
- **Évaluations et activités** :
  - **18 exercices** (`vba-c1-e1` à `vba-c6-e3`, tous en `language: "analyse"`, 3 par chapitre, 5 questions `[Question 1..5]` par exercice). `18/18` solutions passent via `runTests` (`execution.execute`), `0/18` starters passent.
  - **Zone libre** (`atelier.html`, `data-language="analyse"`, `data-languages="1"`, sans `data-exercise`).
  - **QCM de chapitres** : 48 questions (`6 × 8`, champ `q:` correctement rendu en `<p class="q__stem">` sans `undefined`, `data-correct` présent dans le DOM HTML).
  - **Flashcards** (`chapitres/cartes.html`) : 30 cartes avec barre Leitner.
  - **Examens blancs** (`chapitres/simulateur-examen.html`) : 2 sujets écrits (2 h, `/20`) + **QCM final** de 8 questions (`data-secure="1"`).
  - **Page `exercices/exercices.html`** : 3 blocs (*Acquisition*, *Application*, *Raisonnement*) avec corrigés + section *Dossier de synthèse — Application de Facturation & Suivi de Stock sous Excel/VBA*.
- **Sources archivées correspondantes** (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/VB Excel/`) : `support1.pdf` (`46` pages réelles d'après `pdfinfo`, couverture « Dr. TCHAZINO Tchamiè », pied de page interne pages 2–16 « Excel VBA – DA GIA – AgroParisTech – Christine MARTIN »). Aucun `support2` ni `support3` présent dans l'archive.
- **Verdict synthétique** : Cours globalement bien construit sur le plan didactique (les 18 exercices utilisent tous un format `[Question N]` propre, contextualisé en PME/cabinets locaux — *Kossi Audit*, *Togo Fret* — avec exemple résolu et récapitulatif complet, et l'auteur a corrigé une erreur importante du support original sur la sensibilité à la casse). Toutefois, **plusieurs incohérences UI/métadonnées, un Dossier de synthèse vide et quelques fragilités de normalisation** restent problématiques : (1) l'atelier `atelier.html` (`data-language="analyse"`, `data-languages="1"`, sans `data-exercise`) affiche à tort un sélecteur de langage, promet des boutons `Exécuter / Valider` et un tuteur IA pourtant absents/désactivés en zone libre ; (2) `pages.js:179` parle de *« 3 exercices notés automatiquement »* alors que l'encart formatif des chapitres précise *« ne donne pas de note et ne valide pas les acquis »* ; (3) le cours cite *« 47 pages »* au lieu de 46 et deux supports `support2`/`support3` inexistants dans l'archive ; (4) l'absence de `fcfa` et de formulations naturelles dans `ANALYSE_UNIT_SUFFIX` fait échouer des réponses justes (`18000 FCFA` -> `2/5`, `une chaîne vide` -> `1/5`). En outre, aucune exécution VBA réelle n'étant possible dans le navigateur, l'évaluation reste purement déclarative / trace sur papier (cohérent pour VBA, mais limitant l'écriture libre de procédures complètes).

---


---

## CONSTATS_PROVISOIRES

- **LANG-C06-03 [ÉLEVÉE]** — **`atelier.html` (`data-language="analyse"`, `data-languages="1"`) affiche des instructions mensongères par rapport au comportement réel de `code-lab.js` et contredit l'avis non noté des chapitres**
  - *Preuve* : `server/content/b1-vb-excel/pages.js:145-161` (promet `Exécuter / Valider`, `Indice`, `Expliquer mon erreur`, et « cliquez sur Exécuter ») + `pages.js:155-158` (`data-language="analyse"`, `data-languages="1"`, sans `data-exercise`) vs `assets/js/code-lab.js:676-715` (aucun bouton `Exécuter` ni `Valider` sans `exerciseId`, tuteur IA `disabled`, et `data-languages="1"` génère un `<select data-lab-picker>` inutile). De plus `pages.js:179` parle de *« 3 exercices notés automatiquement »* alors que `scripts/generate-code-labs.js:142` affiche *« ne donne pas de note et ne valide pas les acquis »*.
  - *Impact* : l'étudiant ouvre l'atelier en cherchant des boutons *Exécuter* et *Indice* inexistants et reçoit des informations contradictoires sur la validation de ses acquis.
  - *Remédiation* : retirer `data-languages="1"`, mettre à jour le texte de l'encart et du starter de `atelier.html` pour refléter qu'il s'agit d'une zone de brouillon libre non notée (ou le transformer en exercice guidé), et supprimer la mention « notés automatiquement » dans `pages.js:179`.

- **PED-C06-07 [MOYENNE]** — **Dossier de synthèse vide sur `exercices/exercices.html`**
  - *Preuve* : `server/content/b1-vb-excel/pages.js:524-527` ne contient qu'une boîte `situation` (*Cahier des charges du Projet B1* : `Catalogue`, `Facture`, UDF, `UserForm`) sans aucune consigne étape par étape, ni données, ni corrigé.
  - *Impact* : l'étudiant ne peut réaliser ni auto-vérifier le seul projet intégrateur du module.
  - *Remédiation* : ajouter un scénario guidé complet en 4–5 étapes (structure des feuilles, macro de réinitialisation `ClearContents`, fonction UDF, `UserForm`) accompagné d'un corrigé VBA complet commenté.

- **EXO-C06-06 [MOYENNE]** — **Unités monétaires (`FCFA`) et formulations naturelles rejetées sur `vba-c4-e3` et `vba-c6-e1`**
  - *Preuve* : `server/exercises/b1-vb-excel.js:907, 925` (`vba-c4-e3` Q3 rejette `18000 FCFA` à `2/5` malgré l'indice en FCFA) et `b1-vb-excel.js:1239` (`vba-c6-e1` Q2 rejette `une chaîne vide` à `1/5`). Plus généralement, `fcfa` est absent de `ANALYSE_UNIT_SUFFIX` (`server/exercises/runner.js:122`).
  - *Remédiation* : ajouter `fcfa` à `ANALYSE_UNIT_SUFFIX` (ou explicitement dans les variantes attendues de `vba-c4-e3` / `vba-c5-e1`), et élargir `vba-c6-e1` Q2 (`une chaine vide||"" (chaine vide)`).

- **SRC-C06-02 [FAIBLE]** — **Métadonnées source erronées (« 47 pages » au lieu de 46 et mention de `support2`/`support3` inexistants)**
  - *Preuve* : `pdfinfo` sur `/home/rd/Desktop/proba_archives_raw/cours B1 IT/VB Excel/support1.pdf` (`Pages: 46`, seul fichier présent dans le dossier) vs `server/content/b1-vb-excel.js:5, 44, 46` et `pages.js:5, 55-56`.
  - *Remédiation* : corriger le nombre de pages (`46 pages`) et retirer la référence aux fichiers `support2` et `support3` introuvables.

- **PED-C06-08 [FAIBLE]** — **Absence d'évaluation sur l'écriture autonome de blocs VBA complets dans les exercices de chapitres**
  - *Preuve* : `server/exercises/b1-vb-excel.js` (les `90` questions de `vba-c1-e1..vba-c6-e3` n'attendent que des mots-clés isolés, des valeurs numériques ou des noms de cellules).
  - *Remédiation* : introduire en `n3` des questions demandant une ligne d'instruction VBA complète (avec variantes syntaxiques normalisées en casse/espaces) en complément des exercices de trace.
