# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-algo` (Algorithmique B3)
> **Navigation Cours `b3-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-algo` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **23/48 (47.9 % strict)**, **28/48 (58.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **74** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (python: 18) totalisant **60** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `python` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## 1. OVERVIEW

| Champ | Valeur vérifiée | Preuve / Fichier |
|---|---|---|
| **Slug / Niveau** | `b3-algo` / Bachelor 3 (`b3`) | `server/courses.js`, `server/content/b3-algo.js:18-19` |
| **Titre affiché** | *Algorithmique B3 — Complexité Asymptotique, ABR, Heapsort, Graphes, Dijkstra & Programmation Dynamique* | `server/content/b3-algo.js:31` |
| **Gabarit / Pages HTML** | Kit généré (`scripts/course-kit.js`), 13 pages HTML générées (`index`, `sommaire`, `atelier`, 6 chapitres, `cartes`, `formules`, `examens`, `exercices`) | `b3-algo/*.html`, `b3-algo/chapitres/*.html` |
| **Volume de cours** | 6 chapitres, 18 sections, 36 objectifs (6/ch), 24 pièges (4/ch), 36 items checklist (6/ch), 18 bandes `mastery` (3/ch) | `server/content/b3-algo/chapitre1.js` à `chapitre6.js` |
| **Évaluations intégrées** | 48 questions QCM (8/chapitre, distribution uniforme `[2,2,2,2]`), 74 flashcards (`14+10+13+13+12+12`), 4 sujets d'examen | `server/content/b3-algo/chapitre*.js`, `pages/examens-exercices.js` |
| **Biais de longueur QCM** | **23/48 (47,9 %)** strictement les plus longues ; **28/48 (58,3 %)** avec ex-aequo (pic à **8/8 = 100 %** au Ch. 5) | `server/content/b3-algo/chapitre5.js` |
| **Catalogue d'exercices** | 18 exercices (`al3-c1-e1` à `al3-c6-e3`), langage déclaré `python` | `server/exercises/b3-algo/chapitre1.js` à `chapitre6.js` |
| **Exécution des solutions** | **18/18 PASS en Python 3 natif** (`python3`), mais **0/18 PASS dans le navigateur sous Skulpt** (`sys.stdin`, `re`, `heapq`, `collections.deque`) | `assets/js/code-lab.js`, `server/exercises/b3-algo/*.js` |
| **Supports bruts mappés** | 9 PDF dans `COURS_B3/SEMESTRE I/Algorithmique/` dont `ALGO_B3.pdf` (M. Ajavon A. Elom, 76 304 car.) + 8 petits PDF de TD/TP niveau B1 | `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Algorithmique/` |

**Verdict synthétique** : Le cours `b3-algo` présente un contenu théorique de niveau Licence 3 (CLRS : Théorème Maître, ABR, Heapsort, Graphes/Kruskal/Union-Find, Dijkstra/Bellman-Ford, Programmation Dynamique), mais souffre de **trois ruptures critiques** :
1. **Divergence majeure avec le support officiel de l'enseignant (`ALGO_B3.pdf` de M. Ajavon A. Elom)** : le cours officiel B3 (`B3COM0101 — Algorithmique Décisionnels : listes, tris et arbres`) consacre son Chapitre 04 aux tris classiques (bulles, sélection, insertion, fusion, rapide) et son Chapitre 06 entier (p. 35–52) à l'**algorithmique des listes chaînées** (simples, doublement chaînées, circulaires, piles/files avec pointeurs). Or `b3-algo` **supprime intégralement les listes chaînées et les tris classiques**, remplacés par 4 chapitres hors support (Tas/Heapsort, Graphes/Kruskal, Dijkstra/Bellman-Ford, Programmation Dynamique).
2. **Crash 18/18 des exercices Python côté navigateur (Skulpt) et surcharge de parsing string/regex** : les 18 exercices imposent `sys.stdin.read().splitlines()` et des expressions régulières (`re.search`) pour parser des mini-DSL textuels (`DIJKSTRA nom=... SOURCE=...`), plus `collections.deque` (`al3-c4-e2`) et `heapq` (`al3-c5-e2`).
3. **Biais de longueur QCM marqué (47,9 % strict, 100 % sur le Chapitre 5)** et troncature de mise en gras `leadParts` sur 2 items (`chapitre1.js` pitfalls, `chapitre5.js` checklist).

---


---

## 7. CONSTATS_PROVISOIRES

- **`PED-C13-01` (Majeur — Couverture / Programme)** : Suppression totale du Chapitre 06 (*Algorithmique des Listes : listes simplement chaînées, doublement chaînées, circulaires, piles et files*) et du Chapitre 04 (*Tris classiques : bulles, insertion, sélection, fusion, rapide*) du support officiel `ALGO_B3.pdf` de M. Ajavon A. Elom (`B3COM0101`), remplacés par 4 chapitres CLRS hors support (Ch. 3 à Ch. 6).
- **`PED-C13-02` (Moyen — Cours vs Exercice)** : L'exercice `al3-c6-e3` (*Plus Longue Sous-Séquence Commune — LCS*) exige la construction et la remontée déterministe d'une table DP LCS qui n'est pas enseignée dans les 3 sections du Chapitre 6 (`server/content/b3-algo/chapitre6.js`).
- **`PED-C13-03` (Majeur — QCM Biais de longueur)** : Biais de longueur global de **47,9 % strict (23/48)** et **58,3 % ex-aequo (28/48)**, culminant à **100 % (8/8 strict)** sur le Chapitre 5 (`server/content/b3-algo/chapitre5.js`) et 62,5 % strict (87,5 % ex-aequo) sur le Chapitre 6.
- **`PED-C13-04` (Mineur — Rendu `leadParts` & `&amp;amp;`)** : Troncature de mise en gras `leadParts` dans `chapitre1.js` (`pitfalls[0]` coupé sur `(ex. : n < 10)`) et `chapitre5.js` (`checklist` coupé sur `|V| - 1 passes`), et double échappement `&amp;amp;` dans `b3-algo/chapitres/formules.html`.
- **`EX-C13-01` (Critique — Exécution Python / Skulpt & Parsing)** : Les 18 exercices Python (`al3-c1-e1` à `al3-c6-e3`) reposent à 100 % sur `sys.stdin.read().splitlines()`, `re`, `collections.deque` (`al3-c4-e2`) et `heapq` (`al3-c5-e2`), échouant à 18/18 hors serveur Piston/Oanor, et imposent un parsing de mini-DSL textuels fastidieux au lieu d'évaluer des fonctions algorithmiques.
- **`EX-C13-02` (Mineur — Hints mécaniques)** : Le 3e indice (`hints[2]`) des 18 exercices de `b3-algo` est un boilerplate générique copiant-collant le `goal` de l'exercice.
