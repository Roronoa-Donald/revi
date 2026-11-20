# Audit du cours : b1-python — Python (B1)
> **Navigation Cours `b1-python`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-python` (Niveau **B1**, type : `manual`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `N/A`) |
| **QCM de chapitre** | **61** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **19/61 (31.1 % strict)**, **28/61 (45.9 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[21, 20, 20, 0]` |
| **Flashcards** | **59** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (python: 18) totalisant **57** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `python` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant du cours** : `b1-python` ([server/courses.js](file:///home/rd/Desktop/proba/server/courses.js), [server/exercises/b1-python.js](file:///home/rd/Desktop/proba/server/exercises/b1-python.js))
- **Domaine & Niveau** : Programmation impérative et modulaire en **Python 3** (environnement, variables/types, opérateurs, `f-strings`, structures de contrôle, fonctions, exceptions, listes/tuples/ensembles/dictionnaires, fichiers/CSV/JSON, débogage & PEP 8), **Bachelor 1 (B1)** — `INF-1001`.
- **Architecture éditoriale** : Cours **rédigé manuellement en HTML** (`b1-python/index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html`..`chapitre6.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`), avec injection des labs de code depuis [server/exercises/b1-python.js](file:///home/rd/Desktop/proba/server/exercises/b1-python.js) via `scripts/generate-code-labs.js`.
- **Statistiques exactes observées** :
  - **6 chapitres** (`chapitre1.html` à `chapitre6.html`) : Ch. 1 en accès libre (`sommaire.html`), Ch. 2–6 protégés (`B1 et plus`).
  - **71 QCM interactifs** : **61 QCM de chapitre** (10 questions en Ch. 1, 2, 4, 5, 6 ; **11** en Ch. 3, mélangées côté client au chargement par Fisher-Yates dans `b1-python/assets/js/cours.js:42-71` malgré un motif cyclique statique strict en HTML) + **10 QCM sécurisés** sur [simulateur-examen.html](file:///home/rd/Desktop/proba/b1-python/chapitres/simulateur-examen.html) (réponses en [server/exercises/handwritten-exam-qcm.js:5-106](file:///home/rd/Desktop/proba/server/exercises/handwritten-exam-qcm.js#L5-L106), toutes placées à `"correct": 1` en source).
  - **10 exercices écrits d’examen blanc** sur [simulateur-examen.html](file:///home/rd/Desktop/proba/b1-python/chapitres/simulateur-examen.html#L55-L221) : Examen 1 (`/4 + /6 + /4 + /3 + /3 = 20/20`) et Examen 2 (`/4 × 5 = 20/20`).
  - **59 flashcards** sur [cartes.html](file:///home/rd/Desktop/proba/b1-python/chapitres/cartes.html) (`<div class="fc">`).
  - **18 exercices interactifs exécutables** (`py-c1-e1` à `py-c6-e3`, 3 par chapitre, tous en `language: "python"` CLI via `input()`), dont **18/18 solutions de référence passent `runTests` et concordent avec `examples[0]`** sous `python3` réel.
  - **1 atelier bac à sable** ([atelier.html](file:///home/rd/Desktop/proba/b1-python/atelier.html)) et **1 page d’exercices supplémentaires + projet intégrateur « Mini-gestionnaire de notes »** ([exercices/exercices.html](file:///home/rd/Desktop/proba/b1-python/exercices/exercices.html)).
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Introduction à la programmation sans langage préalable exigé (`INF-1001`).
  - *Réels* : Dès la fin du Ch. 1 (`py-c1-e1`), l’étudiant doit écrire et retourner une valeur depuis une **fonction `def`** (via un encadré de rustine inséré dans `chapitre1.html`), et dès Ch. 3/Ch. 5, des **compréhensions de liste/dictionnaire** apparaissent dans les corrigés sans jamais être enseignées formellement en leçon !
- **Verdict critique global** : **SOLIDE SUR LE FOND MAIS PARTIELLEMENT NON CONFORME (omission de JSON dans la leçon Ch. 5 avant un exercice JSON, fonctions prématurées en Ch. 1 par rustine, compréhensions jamais enseignées, 3 `takeaway` faux/décalés, et défauts d’harmonisation/typos/corrigés)**.
  - **Points solides** : Cours très bien structuré, aligné sur les vrais sujets d’examen B1 (`DST` et `EF 2024-2025` : `calcul_statistiques`, `est_premier`, gestion CSV/fichiers/exceptions), exercices CLI clairs et tous testables à 18/18 sous `python3`.
  - **Défaillances critiques et élevées** :
    1. **Omission complète du module `json` dans le Ch. 5 alors que `py-c5-e3` évalue `json.dump()` / `json.load()`** : `Fondamentaux_Python.pdf` §5.7 (p. 153–156) consacre bien une section complète à `import csv` et `import json` (`json.dump`, `json.load`), mais `chapitre5.html` n’enseigne ni `json`, ni `import csv`, et laisse l’étudiant livré à un indice vague (*« cherchez les deux fonctions du module json »*) dans `py-c5-e3`.
    2. **Introduction prématurée des fonctions en Ch. 1 par rustine (« patch ») avant le Ch. 3** : `py-c1-e1` exige d’écrire `def convertir_temperature(celsius):` dès le Chapitre 1 ; un mini-encadré de rattrapage (`chapitre1.html:285-297`) a été greffé juste avant le Niveau 5 alors que les fonctions ne sont enseignées qu’au Ch. 3.
    3. **Utilisation répétée de notions non enseignées et contradiction PEP 8 interne** : compréhensions de listes/ensembles/dictionnaires et expressions génératrices employées dès `chapitre3.html:203` (avant même les listes au Ch. 4 !), `chapitre4.html:129`, `chapitre5.html:188`, `exercices.html:84,87`, `simulateur-examen.html:95,162,179,213` sans aucune leçon dédiée ; `carre = lambda x: x * x` en `chapitre3.html:162` contredit la règle PEP 8 E731 enseignant `def` plutôt qu’une `lambda` nommée ; `if __name__ == "__main__":` apparaît sans explication en `exercices.html:198`.
    4. **3 `takeaway` factuellement faux ou décalés dans `server/exercises/b1-python.js`** (`py-c1-e2`, `py-c2-e3`, `py-c4-e2`) + apostrophes supprimées sur 9 fiches + **corrigé fragile/inexact** à l’Examen 2 Ex. 5 (`simulateur-examen.html:199-220`) et typo visible *« le rythme final »* (`chapitre5.html:195`).

---


---

## CONSTATS_PROVISOIRES

- **`SRC-C05-04` — Gravité : `ÉLEVÉE` — Omission de la leçon `import json` (`dump`/`load`) de `Fondamentaux_Python.pdf` dans Ch. 5 alors que `py-c5-e3` l’évalue**
  - **Preuves** : `Fondamentaux_Python.pdf` §5.7 (p. 153–156) enseigne `import csv` et `import json` (`json.dump`, `json.load`). Dans le cours publié, [chapitre5.html:68-197](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre5.html#L68-L197) n’explique ni `json`, ni `json.dump()`, ni `json.load()` (juste nommé en passant `:148`), alors que `py-c5-e3` ([server/exercises/b1-python.js:625-671](file:///home/rd/Desktop/proba/server/exercises/b1-python.js#L625-L671), `chapitre5.html:356-394`) oblige à sérialiser/désérialiser un dictionnaire dans `notes.json`.
  - **Impact** : Un apprenant débutant qui lit consciencieusement tout le Ch. 5 ne dispose pas des API `json.dump(obj, fichier)` / `json.load(fichier)` exigées par l’Exercice 3 du même chapitre.
  - **Remédiation** : Ajouter une section §6bis dans `chapitre5.html` expliquant `import json`, `json.dump()`/`json.load()` (et `import csv`) d’après `Fondamentaux_Python.pdf` §5.7.

- **`LANG-C05-04` — Gravité : `ÉLEVÉE` — Fonctions prématurées en Ch. 1 par rustine + compréhensions jamais enseignées + contradiction PEP 8 en Ch. 3**
  - **Preuves** : `py-c1-e1` ([server/exercises/b1-python.js:22-59](file:///home/rd/Desktop/proba/server/exercises/b1-python.js#L22-L59)) impose `def convertir_temperature(celsius):` + `return` dès le Ch. 1, compensé par une boîte rustine à `chapitre1.html:285-297` avant le cours complet sur les fonctions en Ch. 3. Les compréhensions et expressions génératrices apparaissent sans leçon dans [chapitre3.html:203](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre3.html#L203) (avant les listes en Ch. 4 !), `chapitre4.html:129`, `chapitre5.html:188`, [exercices.html:84,87](file:///home/rd/Desktop/proba/b1-python/exercices/exercices.html#L84), et [simulateur-examen.html:95,162,179,213](file:///home/rd/Desktop/proba/b1-python/chapitres/simulateur-examen.html#L95). Enfin [chapitre3.html:162](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre3.html#L162) écrit `carre = lambda x: x * x` (contraire à PEP 8 E731 enseigné en Ch. 6) et `exercices.html:198` utilise `if __name__ == "__main__":` sans explication.
  - **Impact** : Sauts cognitifs dès le Ch. 1 et lecture opaque des corrigés dès le Ch. 3.
  - **Remédiation** : Transformer `py-c1-e1` en script séquentiel `input()`/`print()` (ou le déplacer au Ch. 3) et supprimer la rustine Ch. 1 ; introduire formellement les compréhensions de listes/dicts en Ch. 4 (après les listes/dicts) ; remplacer `carre = lambda ...` en Ch. 3 par une `lambda` passée à `sorted(..., key=lambda ...)`.

- **`EXO-C05-04` — Gravité : `ÉLEVÉE` — 3 `takeaway` faux/décalés vs énoncés & solutions + apostrophes supprimées dans `server/exercises/b1-python.js`**
  - **Preuves** : [server/exercises/b1-python.js](file:///home/rd/Desktop/proba/server/exercises/b1-python.js) : `py-c1-e2:94` parle de `conversion float()` alors que le starter et le corrigé utilisent `int(input())` ; `py-c2-e3:244` décrit uniquement `while` + `% 10 //= 10` alors que la solution parcourt `str(nombre)` en boucle `for` ; `py-c4-e2:470` mentionne « un dictionnaire de listes via `.items()` » inexistant dans la solution (`:459-468`). Neuf `takeaway` (`:94,169,244,346,390,432,622,712,802`) ont leurs apostrophes supprimées (`d affichage`, `n importe`, `jusqu à`, etc.).
  - **Impact** : L’étudiant reçoit après validation des synthèses qui ne décrivent pas le code de l’exercice qu’il vient de résoudre.
  - **Remédiation** : Corriger les 3 `takeaway` de fond et rétablir les apostrophes françaises sur les 9 fiches concernées.

- **`PED-C05-09` — Gravité : `MOYENNE` — Bugs et approximations dans les corrigés de `simulateur-examen.html` et `exercices.html` + typo Ch. 5 + mélange tu/vous**
  - **Preuves** : [b1-python/chapitres/simulateur-examen.html:199-220](file:///home/rd/Desktop/proba/b1-python/chapitres/simulateur-examen.html#L199-L220) (Ex. 5 écrase `classement.txt` même après `FileNotFoundError`, crashe par `ZeroDivisionError` si une ligne n’a pas de note, et prétend à tort utiliser un « dictionnaire de structures ») ; [b1-python/exercices/exercices.html:75,179](file:///home/rd/Desktop/proba/b1-python/exercices/exercices.html#L75) (`{a:1, b:2}` sans guillemets, `"Ajourne"` sans accent vs `"Ajourné"` dans le cahier des charges `:129`) ; [chapitre5.html:195](file:///home/rd/Desktop/proba/b1-python/chapitres/chapitre5.html#L195) (`le rythme final`) ; tutoiement résiduel dans Ch. 1–6, `cartes.html:86`, `exercices.html:48` et `simulateur-examen.html:73-74,126-127,176,186` ; [handwritten-exam-qcm.js:5-106](file:///home/rd/Desktop/proba/server/exercises/handwritten-exam-qcm.js#L5-L106) a 10/10 réponses à `correct: 1` (mélangées côté client).
  - **Remédiation** : Protéger l’écriture de `classement.txt` et la division dans `simulateur-examen.html`, corriger `le rythme final`, guillemeter `{"a": 1, "b": 2}`, harmoniser `"Ajourné"` et le vouvoiement sur l’ensemble des pages.
