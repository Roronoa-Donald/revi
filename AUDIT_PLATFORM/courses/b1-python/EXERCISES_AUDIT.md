# Audit du cours : b1-python — Python (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-python`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Évaluation transversale sur les 12 critères ([server/exercises/b1-python.js](file:///home/rd/Desktop/proba/server/exercises/b1-python.js))
1. **Objectif** : Clair et adapté à l’UE `INF-1001` sur les 18 fiches.
2. **Préparation** : Déficit sur `py-c1-e1` (fonctions avant Ch. 3, rattrapé par rustine en Ch. 1) et surtout sur **`py-c5-e3` (module `json` / `json.dump` / `json.load` jamais enseignés au Ch. 5)**.
3. **Consigne** : Précise sur les entrées, les signatures de fonctions imposées et les formats de sortie.
4. **Contexte** : Adapté au public B1 (températures, moyennes, durées, mentions, statistiques d’examen, fréquence de mots, fichiers notes/journal/JSON).
5. **Entrées** : Claires sur `STDIN` (`input()`).
6. **Sortie** : Sans ambiguïté (espaces, décimales `.2f`, affichage exact des tuples `()`).
7. **Contraintes** : Interdictions pertinentes (`sum()` interdit en `c2-e1` et `c3-e1`, `max()` interdit en `c3-e1`), bons tests aux bornes (`n=0`, `-40`, `b=0`, `n=1`, `0` en somme des chiffres, `0` ajout journal).
8. **Exemple** : 18/18 visibles et exacts (`ex0Match = 18/18`).
9. **Format (`python`)** : Totalement pertinent et homogène sur les 18 exercices, l’atelier et le projet intégrateur.
10. **Correction (`tests` & `solution`)** : **18/18** passent sous `python3` réel. À noter en `py-c3-e3:381`, la solution teste tous les diviseurs jusqu’à `n - 1` (alors que `chapitre3.html:198` et `takeaway:390` enseignent `sqrt(n)`, sans impact sur les tests jusqu’à 100).
11. **Feedback (`takeaway` + hints)** : **3 `takeaway` sont erronés ou contredisent le corrigé** (`py-c1-e2`, `py-c2-e3`, `py-c4-e2`) et **9 `takeaway` ont leurs apostrophes supprimées** (`L94, 169, 244, 346, 390, 432, 622, 712, 802`).
12. **Difficulté** : Bien graduée (`n1` → `n5`), fidèle au niveau `EF 2024-2025`.

### Tableau exhaustif des 18 exercices (`server/exercises/b1-python.js`)

| ID | Ch | Niv | Titre | Tests | Verdict 12 critères & défauts précis |
| :--- | :-: | :-: | :--- | :-: | :--- |
| `py-c1-e1` | 1 | n1 | Conversion Celsius vers Fahrenheit | 3 | **Prérequis décalé** : impose `def` + `return` dès le Ch. 1 (rattrapé par rustine `chapitre1.html:285-297`) avant Ch. 3. |
| `py-c1-e2` | 1 | n2 | Moyenne de trois notes, formatée | 3 | **`takeaway` inexact (`:94`)** : écrit `conversion float()` alors que le starter (`:68-70`) et la solution (`:87-89`) convertissent en **`int(input())`** ! Apostrophe manquante (`d affichage`). |
| `py-c1-e3` | 1 | n3 | Découpage d’une durée | 4 | Très bon sur `//` et `%` (`59s`, `3600s`, `60s`). |
| `py-c2-e1` | 2 | n2 | Somme des entiers de 1 à n | 3 | Bon (couvre `0`, `1`, `100`) ; `takeaway:169` apostrophes manquantes (`d accumulation`, `d itérer`). |
| `py-c2-e2` | 2 | n3 | Décision d’admission | 3 | Bon (`>= 10`, `>= 8`, `else`). |
| `py-c2-e3` | 2 | n3 | Somme des chiffres d’un nombre | 3 | **`takeaway` décalé (`:244`)** : décrit uniquement `while` + `% 10` / `//= 10`, alors que la solution (`:239-240`) parcourt `for chiffre in str(nombre):` ! Apostrophe manquante (`n importe`). |
| `py-c3-e1` | 3 | n3 | `calcul_statistiques` — sujet d’examen | 3 | Très bon, fidèle au sujet EF ; note : starter retourne `0, 0` (explicitement commenté). |
| `py-c3-e2` | 3 | n3 | Division qui ne plante pas | 3 | Bon (`ZeroDivisionError`) ; `takeaway:346` apostrophes manquantes (`l erreur`, `d autres`). |
| `py-c3-e3` | 3 | n4 | `est_premier` — sujet d’examen | 4 | Bon ; solution boucle jusqu’à `n`, tandis que `chapitre3.html:198` et `takeaway:390` indiquent `sqrt(n)` (et apostrophe manquante `jusqu à`). |
| `py-c4-e1` | 4 | n3 | Liste, tri et tuple | 3 | Bon (`0\n()` bien testé) ; `takeaway:432` apostrophe manquante (`l original`). |
| `py-c4-e2` | 4 | n4 | Moyennes d’une promotion — sujet d’examen | 3 | **`takeaway` faux vs solution (`:470`)** : parle d’*« Itérer sur un dictionnaire de listes via .items() »*, alors que le corrigé (`:459-468`) ne crée aucun dictionnaire et calcule/affiche ligne par ligne ! |
| `py-c4-e3` | 4 | n4 | Fréquence des mots | 3 | Excellent (`.get(mot, 0) + 1` et ordre d’apparition). |
| `py-c5-e1` | 5 | n4 | Écrire puis relire un fichier | 3 | Bon (`with open`, `"w"` puis `"r"`, `strip()`). |
| `py-c5-e2` | 5 | n4 | Ajouter sans effacer | 3 | Très bon (`"w"` puis `"a"` puis relecture, cas `m=0`) ; `takeaway:622` apostrophe manquante (`l écriture`). |
| `py-c5-e3` | 5 | n5 | Sauvegarde au format JSON | 4 | **Prérequis non enseigné dans Ch. 5** : évalue `json.dump()` et `json.load()` alors que le module `json` est absent du cours `chapitre5.html` ! |
| `py-c6-e1` | 6 | n4 | Réparer une erreur d’indice | 3 | Bon débogage `IndexError` ; `takeaway:712` apostrophes manquantes (`d un`, `l initialisation`). |
| `py-c6-e2` | 6 | n4 | Entrées robustes | 3 | Très bon (`ValueError` sur `abc` et `3.5` rejeté par `int()`). |
| `py-c6-e3` | 6 | n5 | Valider un argument | 3 | Très bon (`raise ValueError` + `try/except`) ; `takeaway:802` apostrophes manquantes (`l intérieur`, `d une`, `l appelant`). |

### Audit des pages transversales (`atelier.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`)
- **[b1-python/chapitres/simulateur-examen.html](file:///home/rd/Desktop/proba/b1-python/chapitres/simulateur-examen.html)** :
  - **Barèmes justes** (`20/20` et `20/20`), bons sujets calqués sur les examens réels.
  - **Bug dans le corrigé de l’Examen 2 Ex. 5 (`:199-220`)** :
    1. Si une ligne du CSV n’a aucune note (`nom`), `len(notes)` vaut `0` et `sum(notes) / len(notes)` lève **`ZeroDivisionError`** (`:208`) ;
    2. Si `etudiants.csv` est absent, `FileNotFoundError` est attrapé (`:210-211`), puis le script exécute quand même `with open("classement.txt", "w")` (`:217-219`), **écrasant `classement.txt` avec un fichier vide** !
    3. Le commentaire récapitulatif `:220` affirme à tort que ce code combine un **« dictionnaire de structures »**, alors qu’il ne contient que des listes et tuples.
  - **Mélange tu/vous** (`:73-74, 126-127, 176, 186`) : *« Complète... Explique... Donne... Identifie... Corrige... Ajoute... affiche... gère... Trouve »* à côté de *« Créez... Lisez... Écrivez... »*.
  - Dans [handwritten-exam-qcm.js:5-106](file:///home/rd/Desktop/proba/server/exercises/handwritten-exam-qcm.js#L5-L106), les 10 QCM ont tous `"correct": 1` en source (mitigé à l’exécution par Fisher-Yates).
- **[b1-python/exercices/exercices.html](file:///home/rd/Desktop/proba/b1-python/exercices/exercices.html)** :
  - `:48` tutoiement isolé (*« Demande deux nombres et affichez... »*) ;
  - `:75` syntaxe invalide dans la consigne d’affichage : `{a:1, b:2}` et `{1:a, 2:b}` **sans guillemets** autour des clés chaînes (`"a"`, `"b"`) ;
  - `:84, 87` utilisent une expression génératrice et une compréhension de dictionnaire `{v: k for k, v in d.items()}` jamais enseignées ;
  - `:179` écrit `"Ajourne"` sans accent dans `rapport()` contrairement à `"Ajourné"` exigé au cahier des charges `:129` (et `py-c2-e2`) ;
  - `:198` utilise `if __name__ == "__main__":` jamais expliqué dans les 6 chapitres.
- **[b1-python/chapitres/cartes.html](file:///home/rd/Desktop/proba/b1-python/chapitres/cartes.html)** : 59 flashcards propres dans l’ensemble, avec un mélange tu/vous isolé (`:86` : `retournes` vs `utilisez`).
- **[b1-python/atelier.html](file:///home/rd/Desktop/proba/b1-python/atelier.html)** & **[formules.html](file:///home/rd/Desktop/proba/b1-python/chapitres/formules.html)** : Cohérents et propres pour Python 3 CLI.

---
