# Audit du cours : b1-algo — Algorithmique (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Évaluation transversale sur les 12 critères (`server/exercises/b1-algo.js`)
1. **Objectif** : Clair et bien rattaché à chaque notion du chapitre.
2. **Préparation** : Déficits sur les fonctions prédéfinies et opérateurs du moteur non enseignés en leçon : `Formater(x, 2)` en Ch. 2 (`algo-c2-e2`), `&` en Ch. 3 et Ch. 8 (`algo-c3-e2`, `c8-e3`), `Longueur()` en Ch. 7/8 (`algo-c7-e2`, `c8-e3`, `c10-e3`), `Tableau t[n]` dynamique en Ch. 6 (`algo-c6-e1..e3`), `Tableau m[l][c]` 0-based en Ch. 8, et contradiction sur la variable globale en Ch. 7 (`algo-c7-e2`).
3. **Consigne** : Précise sur le comportement attendu et les entrées/sorties, parfois gênée par la contradiction de langage (Ch. 1 promet Python puis impose `algo`). Note positive : les starters fournissent généralement la squelette `Variables ... Début ... Fin`.
4. **Contexte** : Bon mix de mises en situation B1 (cantine, commandes, durée, mentions, notes, facture, file d’attente) et de problèmes algorithmiques classiques (Syracuse, tri sélection/bulles, dichotomie, PGCD récursif).
5. **Entrées** : Claires (1 entier par ligne, ou taille $n$ suivie des éléments, avec `stdin` fourni sur l’exemple).
6. **Sortie** : Bien spécifiée dans `brief` et illustrée par `examples[0]`, mais exige parfois des prédéfinis non enseignés (`Formater(..., 2)` pour garantir 2 décimales exactes comme `"13.80"`, `"10.00"`, `"6.67"`).
7. **Contraintes** : Bornes et cas limites (`n = 0`, négatifs dans `algo-c6-e1`, `0^0` et grands entiers dans `algo-c9-e3`, paliers exacts 10/11/50/51 dans `algo-c10-e1`) très bien pensés et testés.
8. **Exemple** : Présent et visible (`stdin` + `expected` non masqués car `language === 'algo'`).
9. **Format (`algo`)** : **Rupture majeure** : `server/exercises/b1-algo.js:6-9` commente à tort que les exercices ne sont pas notés côté serveur (alors que `local-runner.js` les exécute bel et bien en Worker Node.js), tandis que la page Ch. 1 (`chapitre1.html:124`) annonce Python 3 et que `atelier.html` + `exercices.html` + `simulateur-examen.html` utilisent Python 3 !
10. **Correction (`tests` & `solution`)** : **30/30** solutions passent `runTests` via `execution.execute`. Bonne couverture de cas limites (`algo-c5-e2` sur `0`, `algo-c6-e1` sur tous négatifs, `algo-c9-e3` sur négatifs/0/grands entiers, `algo-c10-e1` sur seuils exacts).
11. **Feedback (`takeaway` + runtime)** : **5 `takeaway` faux ou décalés dans `server/exercises/b1-algo.js`** :
    - `algo-c1-e2:108` : parle d’additionner des sous-totaux prix × quantité alors que l’exercice calcule une remise en % sur un seul article × quantité !
    - `algo-c3-e1:324` : écrit `>= 12, >= 10` alors que la consigne et les tests utilisent **`>= 10` et `>= 8`** (`9 => Rattrapage`, `10 => Admis`) !
    - `algo-c6-e2:795` : écrit *« ou retourne -1 »* alors que la consigne exige d’afficher **`"absent"`** (et une position 1-based) !
    - `algo-c7-e2:978` : prône le retour dans une *« structure de retour »* alors que le starter et le corrigé utilisent une **variable globale** (et le moteur ne supporte pas le retour d’objet/tuple) !
    - `algo-c10-e3:1592` : décrit une *« file (FIFO) qui défile l’élément de tête et maintient taille courante et capacité »* alors que l’exercice calcule seulement les temps d’attente cumulés d’un tableau `durees` !
12. **Difficulté** : Très bien graduée (`n1` en Ch. 1 → `n5` en Ch. 9–10).

### Tableau exhaustif des 30 exercices (`server/exercises/b1-algo.js`)

| ID | Ch | Niv | Titre | Tests | Verdict 12 critères & défauts précis |
| :--- | :-: | :-: | :--- | :-: | :--- |
| `algo-c1-e1` | 1 | n1 | Le rectangle de la cantine | 3 | Bon (`n1`), mais annoncé en Python à `chapitre1.html:124` alors qu’il tourne en `algo`. |
| `algo-c1-e2` | 1 | n2 | Repas et commandes | 3 | **Takeaway faux (`:108`)** : parle de somme de sous-totaux au lieu d’une remise sur 1 produit. |
| `algo-c1-e3` | 1 | n2 | Découper une durée | 4 | Très bon (`DIV`/`MOD` et formatage). |
| `algo-c2-e1` | 2 | n2 | Permuter deux valeurs | 3 | Bon ; starter guide déjà avec `tmp`. |
| `algo-c2-e2` | 2 | n2 | Moyenne pondérée | 3 | **Prérequis non enseigné** : exige `Formater(moyenne, 2)` uniquement évoqué dans un commentaire du starter (`:214`). |
| `algo-c2-e3` | 2 | n3 | Somme des chiffres | 3 | Très bon (`MOD 10` / `DIV 10`, cas `0`). |
| `algo-c3-e1` | 3 | n2 | Admis, rattrapage, ajourné | 3 | **Takeaway faux (`:324`)** : cite des seuils `>= 12, >= 10` contraires à l’énoncé (`>= 10, >= 8`). |
| `algo-c3-e2` | 3 | n3 | Le plus grand de trois | 3 | Bon ; l’indice 1 enseigne `&` (concaténation) absent de la leçon Ch. 3. |
| `algo-c3-e3` | 3 | n3 | Année bissextile | 4 | Excellent sur `ET`/`OU` et cas 1900 vs 2000. |
| `algo-c4-e1` | 4 | n2 | Table de multiplication | 3 | Bon pour `Pour` ; `algo` vs `Python` non levé. |
| `algo-c4-e2` | 4 | n3 | Somme des entiers de 1 à n | 3 | Bon (inclut cas limite `n = 0`). |
| `algo-c4-e3` | 4 | n4 | Factorielle | 4 | Bon (`18!` testé, accumulateur à `1`). |
| `algo-c5-e1` | 5 | n3 | Somme jusqu’au seuil | 3 | Bon (`TantQue`, cas `seuil = 0`). |
| `algo-c5-e2` | 5 | n3 | Compter les chiffres | 3 | Excellent (`Répéter...Jusqu'à` et cas `n = 0` → `1`). |
| `algo-c5-e3` | 5 | n4 | Conjecture de Syracuse | 3 | Bon (`27 => 111`, condition `x != 1`). |
| `algo-c6-e1` | 6 | n3 | Somme et maximum d’un tableau | 3 | **Dialecte** : impose `Tableau t[n]` dynamique 0-based (non montré en Ch. 6) ; bon test négatifs. |
| `algo-c6-e2` | 6 | n3 | Recherche séquentielle | 3 | **Takeaway faux (`:795`)** : dit *« retourne -1 »* alors que la consigne exige `"absent"` et position 1-based. |
| `algo-c6-e3` | 6 | n4 | Tri par sélection | 4 | **Dialecte** : la leçon utilise `Échanger` (invalide en `algo`), l’exercice impose variable `tmp`. |
| `algo-c7-e1` | 7 | n3 | Une fonction qui renvoie une valeur | 3 | Bon (`Fonction ... Retourner`). |
| `algo-c7-e2` | 7 | n4 | `calcul_statistiques` — sujet d’examen | 3 | **Contradiction majeure leçon/exo/takeaway** : impose une **variable globale** interdite par Ch. 7 §2 et critiquée dans le QCM, tout en ayant un `takeaway` (`:978`) parlant de « structure de retour ». |
| `algo-c7-e3` | 7 | n4 | Fonction booléenne et réutilisation | 3 | Très bon (`est_premier` + `compte_premiers`). |
| `algo-c8-e1` | 8 | n3 | Somme d’une matrice | 3 | **Dialecte** : leçon Ch. 8 déclare `Tableau T[1..L, 1..C]` 1-based ; exo utilise `Tableau m[l][c]` 0-based. |
| `algo-c8-e2` | 8 | n4 | Diagonale d’une matrice carrée | 3 | Bon (diagonale + antidiagonale), même écart 0-based vs 1-based. |
| `algo-c8-e3` | 8 | n4 | Inverser une chaîne sans découpage auto | 3 | **Prérequis manquant** : utilise `Longueur(mot)` et `&` sans que la leçon Ch. 8 ne présente ces prédéfinis `algo`. |
| `algo-c9-e1` | 9 | n4 | Tri à bulles | 3 | Bon (drapeau booléen + compteur de passes). |
| `algo-c9-e2` | 9 | n4 | Recherche dichotomique | 3 | **Dialecte** : leçon Ch. 9 utilise bornes `1..n` et `←` ; exo impose `0..n-1` et `<-`. |
| `algo-c9-e3` | 9 | n5 | Récursivité — puissance et PGCD | 7 | Solide (7 cas limites dont négatifs et `10^12`). |
| `algo-c10-e1` | 10 | n4 | Corriger l’algorithme de facturation | 7 | Excellent exercice de débogage sur seuils `> 10` et `> 50` (7 cas limites). |
| `algo-c10-e2` | 10 | n4 | Du pseudo-code au programme complet | 3 | **Comique / incohérent** : demande de traduire du pseudo-code... vers le même dialecte pseudo-code `algo` ! |
| `algo-c10-e3` | 10 | n5 | Synthèse — gestion d’une file d’attente | 3 | **Takeaway hors-sujet (`:1592`)** : parle de file FIFO taille/capacité absente du cours et de l’énoncé. |

### Audit des pages transverses (`atelier.html`, `cartes.html`, `exercices.html`, `simulateur-examen.html`)
- **[atelier.html](file:///home/rd/Desktop/proba/b1-algo/atelier.html) (`:48-87`)** : Tourne en **`data-language="python"`** (`input()`, tri par sélection en Python), en rupture totale avec les 30 exercices en `algo`.
- **[chapitres/cartes.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/cartes.html)** :
  - **KaTeX cassé** à la ligne 116 : `complexité en (\log n)$.` (parenthèse ouvrante au lieu de `$\mathcal{O}(\log n)$` ou `$\log n$`).
  - **Carte dupliquée** dans le Module 1 (`:50` et `:59` posent toutes deux exactement la question *« Qu'est-ce qu'un algorithme ? »* suite à une double définition / fusion de source).
- **[chapitres/simulateur-examen.html](file:///home/rd/Desktop/proba/b1-algo/chapitres/simulateur-examen.html)** :
  - **Barème faux sur l’Examen blanc n° 2** (`:147-205`) : la page annonce une épreuve `/20` (`:42`), mais l’Examen 2 ne contient que 4 exercices notés `/4 + /4 + /4 + /4 = 16/20` (4 points manquants !).
  - Les corrigés des Exercices 2–4 de l’Examen 2 sont en **Python** (avec bug d’énoncé implicite à l’Ex. 3 `:186` : utilise `t[milieu]` et `len(t)` sans lire `t`), tandis que les leçons et `index.html` annoncent Pascal en examen écrit (`chapitre1.html:124`).
  - Tutoiement résiduel dans l’Examen 1 (`Traduis`, `affiche`, `explique` `:110,121`) mélangé avec du vouvoiement partout ailleurs (`Réalisez`, `reprenez`).
- **[exercices/exercices.html](file:///home/rd/Desktop/proba/b1-algo/exercices/exercices.html)** : Tous les corrigés sont en **Python** (`:42,77-194`), aucun en pseudo-code `algo` ni en Pascal.

---
