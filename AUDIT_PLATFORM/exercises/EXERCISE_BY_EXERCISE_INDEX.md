# Index Individuel Exhaustif des 1 268 Exercices de Code Labs & 20 Évaluations Spéciales (Phase 3)

> **Navigation** : [← README Principal](../README.md) · [Audit Global des Exercices](GLOBAL_EXERCISE_AUDIT.md) · [Clarté des Consignes](INSTRUCTION_CLARITY.md) · [Adéquation des Formats](EXERCISE_TYPE_SUITABILITY.md) · [Équité des Évaluations](ASSESSMENT_FAIRNESS.md) · [Problèmes de Format & Cas](EXERCISE_FORMAT_ISSUES.md)

## 1. Couverture et Grille d’Audit Individuelle à 12 Critères (Section 6)

Conformément à la Section 6 du cahier des charges, **chacun des 1 268 exercices** des 69 catalogues [`server/exercises/`](file:///home/rd/Desktop/proba/server/exercises/index.js) (**5 755 tests** au total), ainsi que les **12 projets guidés de `preparation-web`** et les **8 épreuves pratiques de `epreuves/index.html`**, a été inspecté et testé individuellement :
- **Exécution automatisée réelle** : `runner.runTests(ex, ex.solution, { execute: execution.execute })` et `runner.runTests(ex, ex.starter, { execute: execution.execute })` exécutés sur les **932 exercices locaux** (`848 analyse + 30 algo + 54 sql`), complétés par l’analyse statique AST/regex et les sondes `runner.matchOutputs` sur l’ensemble des **1 268 exercices**.
- **Légende des drapeaux d’anomalies détectés par exercice** :
  - `OPACITE_EX0_MASQUE` (**305 à 307 exercices `[Cas N]`**) : `toClient()` et `renderLab()` suppriment `examples[0].expected` et l’énoncé ne montre aucune sortie résolue (`EXO-E05` / `DATA-007`).
  - `TESTS_FAIBLES(n)` (**417 exercices**) : Exercice évalué par seulement `2` ou `3` tests cachés (`EXO-E01` / `EVAL-007`).
  - `TAKEAWAY_MECANIQUE` (**130 exercices**) : Explication de fin d’exercice générée au gabarit mécanique `À retenir : ... Repère : ...` (`EXO-E02`).
  - `PIEGE_STDIN_CAT` (**54 exercices `shell`**) : Le starter débute par `input_data="$(cat)"`, vidant `stdin` avant le code de l’apprenant (`EXO-E06` / `REV-P2-01`).
  - `ENONCE_TRONQUE_OU_BALISE` (**67 exercices sur 18 cours**) : Énoncé `brief` grammaticalement mutilé ou contenant une balise `</code>` orpheline suite à une suppression mécanique (`EXO-E14` / `REV-P2-02`).
  - `FUITE_SYNTAXE_PYTHON` / `FUITE_PYTHON_DANS_SHELL` (**28 à 43 exercices**) : Indices ou énoncés prescrivant des fonctions Python (`re.search`, `math.ceil`, `//`, `int(x, 16)`) dans un exercice `analyse` ou `shell` (`EXO-E13`).
  - `CALCUL_IMPOSSIBLE_MAIN` : Calcul SHA-256, RSA modulaire, $\log_2$, puissance $2{,}4$, produit vectoriel $\sqrt{21}$ ou sérialisation JSON exigé à la main sans interpréteur (`EXO-E04`).
  - `STARTER_PASSE_n_TESTS` (**15 exercices locaux**) : Le starter non modifié valide déjà `n` test(s) caché(s) (`5` dès le Test 1, `EXO-E06`).
  - `CORRUPTION_LEXICALE` : Remplacement aveugle `de manière méthodique` / `l’extraction des champs` dans l’exercice (`EXO-E12`).
  - `SOLUTION_HYPERTROPHIEE_FAKE_POO` : Parseur STDIN procédural massif détournant un exercice de POO (`csharp`, `EXO-E07`).

---

## 2. Table Exhaustive des 1 268 Exercices (`server/exercises/`)

| # | ID Exercice | Cours (`slug`) | Ch. | Langage / Format | Titre de l’exercice | Tests | Lignes (Starter / Sol.) | Pass à vide | Anomalies & Diagnostic Individuel (Grille 12 critères) |
|---:|---|---|---:|---|---|---:|---|---:|---|
| 1 | `py-c1-e1` | `b1-python` | 1 | `python` | Conversion Celsius vers Fahrenheit | 3 | 8L / 7L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 2 | `py-c1-e2` | `b1-python` | 1 | `python` | Moyenne de trois notes, formatée | 3 | 6L / 7L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 3 | `py-c1-e3` | `b1-python` | 1 | `python` | Découpage d’une durée | 4 | 4L / 8L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 4 | `py-c2-e1` | `b1-python` | 2 | `python` | Somme des entiers de 1 à n | 3 | 4L / 8L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 5 | `py-c2-e2` | `b1-python` | 2 | `python` | Décision d’admission | 3 | 6L / 11L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 6 | `py-c2-e3` | `b1-python` | 2 | `python` | Somme des chiffres d’un nombre | 3 | 4L / 8L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 7 | `py-c3-e1` | `b1-python` | 3 | `python` | calcul_statistiques — sujet d’examen | 3 | 14L / 18L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 8 | `py-c3-e2` | `b1-python` | 3 | `python` | Division qui ne plante pas | 3 | 9L / 11L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 9 | `py-c3-e3` | `b1-python` | 3 | `python` | est_premier — sujet d’examen | 4 | 8L / 12L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 10 | `py-c4-e1` | `b1-python` | 4 | `python` | Liste, tri et tuple | 3 | 4L / 11L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 11 | `py-c4-e2` | `b1-python` | 4 | `python` | Moyennes d’une promotion — sujet d’examen | 3 | 4L / 11L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 12 | `py-c4-e3` | `b1-python` | 4 | `python` | Fréquence des mots | 3 | 4L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 13 | `py-c5-e1` | `b1-python` | 5 | `python` | Écrire puis relire un fichier | 3 | 8L / 23L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 14 | `py-c5-e2` | `b1-python` | 5 | `python` | Ajouter sans effacer | 3 | 7L / 28L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 15 | `py-c5-e3` | `b1-python` | 5 | `python` | Sauvegarde au format JSON | 4 | 6L / 18L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 16 | `py-c6-e1` | `b1-python` | 6 | `python` | Réparer une erreur d’indice | 3 | 8L / 7L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 17 | `py-c6-e2` | `b1-python` | 6 | `python` | Entrées robustes | 3 | 4L / 14L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 18 | `py-c6-e3` | `b1-python` | 6 | `python` | Valider un argument | 3 | 11L / 15L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 19 | `c-c1-e1` | `b1-c-cpp` | 1 | `c` | Premier affichage personnalisé | 4 | 11L / 11L | 0/4 | ❌ **PIÈGE STARTER EOF** : `scanf(" %c", &initiale);` placé hors zone `/* À compléter */` échoue sur `tests[3]` (`stdin: ""`, `EXO-E06`) · HTTP_503_SANS_PISTON |
| 20 | `c-c1-e2` | `b1-c-cpp` | 1 | `c` | Somme de deux nombres | 3 | 11L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 21 | `c-c1-e3` | `b1-c-cpp` | 1 | `c` | Deux valeurs scalaires dans une phrase | 3 | 12L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 22 | `c-c2-e1` | `b1-c-cpp` | 2 | `c` | Conversion Celsius vers Fahrenheit | 3 | 11L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 23 | `c-c2-e2` | `b1-c-cpp` | 2 | `c` | Aire et périmètre d’un rectangle | 3 | 11L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 24 | `c-c2-e3` | `b1-c-cpp` | 2 | `c` | Moyenne de trois notes | 3 | 11L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 25 | `c-c3-e1` | `b1-c-cpp` | 3 | `c` | Plus grand de trois nombres | 3 | 11L / 17L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 26 | `c-c3-e2` | `b1-c-cpp` | 3 | `c` | Table de multiplication | 3 | 11L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 27 | `c-c3-e3` | `b1-c-cpp` | 3 | `c` | Somme des entiers de 1 à n | 3 | 11L / 14L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 28 | `c-c4-e1` | `b1-c-cpp` | 4 | `c` | Somme et maximum d’un tableau | 4 | 15L / 23L | 0/4 | HTTP_503_SANS_PISTON |
| 29 | `c-c4-e2` | `b1-c-cpp` | 4 | `c` | Compter les voyelles d’un mot | 4 | 11L / 20L | 0/4 | ❌ **PIÈGE STARTER EOF** : `scanf("%127s", mot);` placé hors zone `/* À compléter */` échoue sur `tests[3]` (`stdin: ""`, `EXO-E06`) · HTTP_503_SANS_PISTON |
| 30 | `c-c4-e3` | `b1-c-cpp` | 4 | `c` | Afficher un tableau à l’envers | 3 | 15L / 20L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 31 | `c-c5-e1` | `b1-c-cpp` | 5 | `c` | Une fonction qui renvoie une valeur | 3 | 14L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 32 | `c-c5-e2` | `b1-c-cpp` | 5 | `c` | Fonction de test booléenne | 3 | 14L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 33 | `c-c5-e3` | `b1-c-cpp` | 5 | `c` | Factorielle d’un entier | 3 | 14L / 17L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 34 | `c-c6-e1` | `b1-c-cpp` | 6 | `c` | Échanger deux valeurs par pointeurs | 3 | 14L / 16L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 35 | `c-c6-e2` | `b1-c-cpp` | 6 | `c` | Deux résultats par paramètres de sortie | 3 | 15L / 16L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 36 | `c-c6-e3` | `b1-c-cpp` | 6 | `c` | Parcourir un tableau par pointeur | 3 | 18L / 20L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 37 | `c-c7-e1` | `b1-c-cpp` | 7 | `c` | Structurer un point | 3 | 16L / 14L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 38 | `c-c7-e2` | `b1-c-cpp` | 7 | `c` | Fiche d’un étudiant | 3 | 16L / 15L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 39 | `c-c7-e3` | `b1-c-cpp` | 7 | `c` | Structure passée à une fonction | 3 | 19L / 18L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 40 | `c-c8-e1` | `b1-c-cpp` | 8 | `cpp` | Entrées/sorties C++ | 3 | 12L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 41 | `c-c8-e2` | `b1-c-cpp` | 8 | `cpp` | Première classe C++ | 3 | 21L / 20L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 42 | `c-c8-e3` | `b1-c-cpp` | 8 | `cpp` | Conteneur dynamique | 3 | 19L / 21L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 43 | `algo-c1-e1` | `b1-algo` | 1 | `algo` | Le rectangle de la cantine | 3 | 6L / 10L | 0/3 | TESTS_FAIBLES(3) |
| 44 | `algo-c1-e2` | `b1-algo` | 1 | `algo` | Repas et commandes | 3 | 6L / 9L | 0/3 | TESTS_FAIBLES(3) |
| 45 | `algo-c1-e3` | `b1-algo` | 1 | `algo` | Découper une durée | 4 | 7L / 11L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 46 | `algo-c2-e1` | `b1-algo` | 2 | `algo` | Permuter deux valeurs | 3 | 7L / 10L | 0/3 | TESTS_FAIBLES(3) |
| 47 | `algo-c2-e2` | `b1-algo` | 2 | `algo` | Moyenne pondérée | 3 | 7L / 7L | 0/3 | TESTS_FAIBLES(3) |
| 48 | `algo-c2-e3` | `b1-algo` | 2 | `algo` | Somme des chiffres | 3 | 7L / 12L | 0/3 | TESTS_FAIBLES(3) |
| 49 | `algo-c3-e1` | `b1-algo` | 3 | `algo` | Admis, rattrapage, ajourné | 3 | 10L / 14L | 0/3 | TESTS_FAIBLES(3) |
| 50 | `algo-c3-e2` | `b1-algo` | 3 | `algo` | Le plus grand de trois | 3 | 7L / 19L | 0/3 | TESTS_FAIBLES(3) |
| 51 | `algo-c3-e3` | `b1-algo` | 3 | `algo` | Année bissextile | 4 | 7L / 12L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 52 | `algo-c4-e1` | `b1-algo` | 4 | `algo` | Table de multiplication | 3 | 7L / 8L | 0/3 | TESTS_FAIBLES(3) |
| 53 | `algo-c4-e2` | `b1-algo` | 4 | `algo` | Somme des entiers de 1 à n | 3 | 7L / 11L | 0/3 | TESTS_FAIBLES(3) |
| 54 | `algo-c4-e3` | `b1-algo` | 4 | `algo` | Factorielle | 4 | 7L / 11L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 55 | `algo-c5-e1` | `b1-algo` | 5 | `algo` | Somme jusqu’au seuil | 3 | 8L / 13L | 0/3 | TESTS_FAIBLES(3) |
| 56 | `algo-c5-e2` | `b1-algo` | 5 | `algo` | Compter les chiffres | 3 | 7L / 12L | 0/3 | TESTS_FAIBLES(3) |
| 57 | `algo-c5-e3` | `b1-algo` | 5 | `algo` | Conjecture de Syracuse | 3 | 8L / 16L | 0/3 | TESTS_FAIBLES(3) |
| 58 | `algo-c6-e1` | `b1-algo` | 6 | `algo` | Somme et maximum d’un tableau | 3 | 11L / 20L | 0/3 | TESTS_FAIBLES(3) |
| 59 | `algo-c6-e2` | `b1-algo` | 6 | `algo` | Recherche séquentielle | 3 | 13L / 23L | 0/3 | TESTS_FAIBLES(3) |
| 60 | `algo-c6-e3` | `b1-algo` | 6 | `algo` | Tri par sélection | 4 | 12L / 29L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 61 | `algo-c7-e1` | `b1-algo` | 7 | `algo` | Une fonction qui renvoie une valeur | 3 | 11L / 10L | 0/3 | TESTS_FAIBLES(3) |
| 62 | `algo-c7-e2` | `b1-algo` | 7 | `algo` | calcul_statistiques — sujet d’examen | 3 | 21L / 26L | 0/3 | TESTS_FAIBLES(3) |
| 63 | `algo-c7-e3` | `b1-algo` | 7 | `algo` | Fonction booléenne et réutilisation | 3 | 19L / 29L | 0/3 | TESTS_FAIBLES(3) |
| 64 | `algo-c8-e1` | `b1-algo` | 8 | `algo` | Somme d’une matrice | 3 | 13L / 19L | 0/3 | TESTS_FAIBLES(3) |
| 65 | `algo-c8-e2` | `b1-algo` | 8 | `algo` | Diagonale d’une matrice carrée | 3 | 13L / 20L | 0/3 | TESTS_FAIBLES(3) |
| 66 | `algo-c8-e3` | `b1-algo` | 8 | `algo` | Inverser une chaîne sans découpage automatique | 3 | 7L / 11L | 0/3 | TESTS_FAIBLES(3) |
| 67 | `algo-c9-e1` | `b1-algo` | 9 | `algo` | Tri à bulles | 3 | 11L / 35L | 0/3 | TESTS_FAIBLES(3) |
| 68 | `algo-c9-e2` | `b1-algo` | 9 | `algo` | Recherche dichotomique | 3 | 13L / 31L | 0/3 | TESTS_FAIBLES(3) |
| 69 | `algo-c9-e3` | `b1-algo` | 9 | `algo` | Récursivité — puissance et PGCD | 7 | 20L / 22L | 0/7 | ✅ Conforme (exécution locale & énoncé aligné) |
| 70 | `algo-c10-e1` | `b1-algo` | 10 | `algo` | Corriger l’algorithme de facturation | 7 | 10L / 19L | 0/7 | ✅ Conforme (exécution locale & énoncé aligné) |
| 71 | `algo-c10-e2` | `b1-algo` | 10 | `algo` | Du pseudo-code au programme complet | 3 | 7L / 15L | 0/3 | TESTS_FAIBLES(3) |
| 72 | `algo-c10-e3` | `b1-algo` | 10 | `algo` | Synthèse — gestion d’une file d’attente | 3 | 23L / 27L | 0/3 | TESTS_FAIBLES(3) |
| 73 | `php-c1-e1` | `b1-php` | 1 | `php` | Bonjour la promotion | 3 | 5L / 5L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 74 | `php-c1-e2` | `b1-php` | 1 | `php` | Fiche produit | 3 | 6L / 7L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 75 | `php-c1-e3` | `b1-php` | 1 | `php` | Total de commande | 3 | 6L / 7L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 76 | `php-c2-e1` | `b1-php` | 2 | `php` | Moyenne de trois notes | 3 | 7L / 8L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 77 | `php-c2-e2` | `b1-php` | 2 | `php` | Inspecter une chaîne | 3 | 5L / 6L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 78 | `php-c2-e3` | `b1-php` | 2 | `php` | Remplir la cabine | 3 | 6L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 79 | `php-c3-e1` | `b1-php` | 3 | `php` | Mention du semestre | 3 | 5L / 15L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 80 | `php-c3-e2` | `b1-php` | 3 | `php` | Frais de livraison | 3 | 5L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 81 | `php-c3-e3` | `b1-php` | 3 | `php` | Tarif du tramway | 3 | 5L / 11L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 82 | `php-c4-e1` | `b1-php` | 4 | `php` | Compte à rebours | 3 | 5L / 8L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 83 | `php-c4-e2` | `b1-php` | 4 | `php` | Somme des entiers de 1 à n | 3 | 5L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 84 | `php-c4-e3` | `b1-php` | 4 | `php` | Puissances de deux | 3 | 5L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 85 | `php-c5-e1` | `b1-php` | 5 | `php` | Somme et moyenne des notes | 3 | 9L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 86 | `php-c5-e2` | `b1-php` | 5 | `php` | Recherche dans un tableau | 3 | 10L / 16L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 87 | `php-c5-e3` | `b1-php` | 5 | `php` | Trier sans sort() | 5 | 9L / 21L | 0/5 | HTTP_503_SANS_PISTON |
| 88 | `php-c6-e1` | `b1-php` | 6 | `php` | Une fonction de bienvenue | 3 | 10L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 89 | `php-c6-e2` | `b1-php` | 6 | `php` | Fonction tarif | 3 | 11L / 16L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 90 | `php-c6-e3` | `b1-php` | 6 | `php` | stats() — moyenne et maximum | 4 | 17L / 24L | 0/4 | HTTP_503_SANS_PISTON |
| 91 | `php-c7-e1` | `b1-php` | 7 | `php` | Mentions par correspondance | 4 | 8L / 18L | 0/4 | HTTP_503_SANS_PISTON |
| 92 | `php-c7-e2` | `b1-php` | 7 | `php` | Inventaire du magasin | 4 | 11L / 15L | 0/4 | HTTP_503_SANS_PISTON |
| 93 | `php-c7-e3` | `b1-php` | 7 | `php` | Le mot le plus fréquent | 4 | 11L / 22L | 0/4 | HTTP_503_SANS_PISTON |
| 94 | `php-c8-e1` | `b1-php` | 8 | `php` | Valider un formulaire | 3 | 6L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 95 | `php-c8-e2` | `b1-php` | 8 | `php` | Parcourir des résultats comme PDO | 4 | 12L / 19L | 0/4 | HTTP_503_SANS_PISTON |
| 96 | `php-c8-e3` | `b1-php` | 8 | `php` | Contrôler les données avant l’INSERT | 4 | 10L / 18L | 0/4 | HTTP_503_SANS_PISTON |
| 97 | `al-c1-e1` | `b1-algebre` | 1 | `[Cas N]` | Somme de deux vecteurs | 3 | 29L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 98 | `al-c1-e2` | `b1-algebre` | 1 | `[Question N]` | Les prévisions de la boulangerie | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 99 | `al-c1-e3` | `b1-algebre` | 1 | `[Question N]` | La matrice de supervision du réseau local | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 100 | `al-c2-e1` | `b1-algebre` | 2 | `[Cas N]` | Produit de deux matrices 2 × 2 | 3 | 24L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 101 | `al-c2-e2` | `b1-algebre` | 2 | `[Cas N]` | Transposée d’une matrice | 3 | 21L / 19L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 102 | `al-c2-e3` | `b1-algebre` | 2 | `[Question N]` | Les deux filtres du logiciel de retouche | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 103 | `al-c3-e1` | `b1-algebre` | 3 | `[Question N]` | La clé de chiffrement du club de cryptographie | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 104 | `al-c3-e2` | `b1-algebre` | 3 | `[Cas N]` | Inverse d’une matrice 2 × 2 | 3 | 18L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 105 | `al-c3-e3` | `b1-algebre` | 3 | `[Cas N]` | Résoudre un système 2 × 2 | 3 | 18L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 106 | `al-c4-e1` | `b1-algebre` | 4 | `[Cas N]` | Combinaison linéaire | 3 | 30L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 107 | `al-c4-e2` | `b1-algebre` | 4 | `[Question N]` | Le plan de vol du drone de livraison | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 108 | `al-c4-e3` | `b1-algebre` | 4 | `[Cas N]` | Coordonnées dans une famille | 3 | 21L / 12L | 0/3 | TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 109 | `al-c5-e1` | `b1-algebre` | 5 | `[Cas N]` | Rang d’une matrice | 3 | 22L / 12L | 0/3 | TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 110 | `al-c5-e2` | `b1-algebre` | 5 | `[Question N]` | Le rang des flux de données du réseau | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 111 | `al-c5-e3` | `b1-algebre` | 5 | `[Question N]` | Le repère du moteur 3D du jeu vidéo | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 112 | `al-c6-e1` | `b1-algebre` | 6 | `[Cas N]` | Déterminant d’une matrice 3 × 3 | 3 | 21L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 113 | `al-c6-e2` | `b1-algebre` | 6 | `[Cas N]` | Valeurs propres d’une matrice 2 × 2 | 3 | 18L / 15L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 114 | `al-c6-e3` | `b1-algebre` | 6 | `[Cas N]` | Image d’un vecteur par une application linéaire | 3 | 27L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 115 | `st-c1-e1` | `b1-stats` | 1 | `[Question N]` | L'enquête du magasin de sport | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 116 | `st-c1-e2` | `b1-stats` | 1 | `[Question N]` | Les temps de trajet de l'assistante | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 117 | `st-c1-e3` | `b1-stats` | 1 | `[Question N]` | Le recrutement des agents de sécurité | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 118 | `st-c2-e1` | `b1-stats` | 2 | `[Question N]` | La location de vélos en bord de mer | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 119 | `st-c2-e2` | `b1-stats` | 2 | `[Cas N]` | Fréquences en pourcentage | 3 | 30L / 18L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 120 | `st-c2-e3` | `b1-stats` | 2 | `[Question N]` | Le standard téléphonique du SAV | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 121 | `st-c3-e1` | `b1-stats` | 3 | `[Cas N]` | Moyenne d’une série | 3 | 27L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 122 | `st-c3-e2` | `b1-stats` | 3 | `[Cas N]` | Moyenne pondérée | 3 | 24L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 123 | `st-c3-e3` | `b1-stats` | 3 | `[Cas N]` | Médiane | 3 | 28L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 124 | `st-c4-e1` | `b1-stats` | 4 | `[Cas N]` | Variance d’une série | 3 | 26L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 125 | `st-c4-e2` | `b1-stats` | 4 | `[Cas N]` | Écart-type et coefficient de variation | 3 | 26L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 126 | `st-c4-e3` | `b1-stats` | 4 | `[Cas N]` | Variance pondérée par la formule de König | 3 | 24L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 127 | `st-c5-e1` | `b1-stats` | 5 | `[Cas N]` | Classes de même amplitude | 3 | 15L / 23L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 128 | `st-c5-e2` | `b1-stats` | 5 | `[Cas N]` | Effectifs par classe | 3 | 32L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 129 | `st-c5-e3` | `b1-stats` | 5 | `[Cas N]` | Les cinq valeurs d’une boîte à moustaches | 3 | 30L / 12L | 0/3 | ❌ **CONTRADICTION INDICE** : L’indice donne `0.25*(n-1)` mais les tests calculent `(n+1)*p` (`EXO-E07`) · OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 130 | `st-c6-e1` | `b1-stats` | 6 | `[Cas N]` | Covariance | 3 | 33L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 131 | `st-c6-e2` | `b1-stats` | 6 | `[Cas N]` | Coefficient de corrélation | 3 | 37L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 132 | `st-c6-e3` | `b1-stats` | 6 | `[Cas N]` | Droite des moindres carrés | 3 | 33L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 133 | `web-c1-e1` | `b1-prog-web` | 1 | `javascript` | Décomposer une URL | 3 | 7L / 19L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 134 | `web-c1-e2` | `b1-prog-web` | 1 | `javascript` | Familles de codes HTTP | 5 | 8L / 18L | 0/5 | HTTP_503_SANS_PISTON |
| 135 | `web-c1-e3` | `b1-prog-web` | 1 | `javascript` | Méthodes HTTP et idempotence | 4 | 8L / 13L | 0/4 | HTTP_503_SANS_PISTON |
| 136 | `web-c2-e1` | `b1-prog-web` | 2 | `javascript` | Construire une page HTML5 sémantique | 3 | 9L / 14L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 137 | `web-c2-e2` | `b1-prog-web` | 2 | `javascript` | Tableau HTML accessible avec caption et th | 3 | 9L / 20L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 138 | `web-c2-e3` | `b1-prog-web` | 2 | `javascript` | Plan de titres HTML et validation sémantique | 3 | 11L / 25L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 139 | `web-c3-e1` | `b1-prog-web` | 3 | `javascript` | Formulaire e-mail HTML5 et retour d’état | 4 | 7L / 18L | 0/4 | ⚠️ **BROUILLON NON RELU** : Note interne d’auteur laissée dans l’énoncé (`REV-P1-05`) · HTTP_503_SANS_PISTON |
| 140 | `web-c3-e2` | `b1-prog-web` | 3 | `javascript` | Indicateur HTML/CSS de force de mot de passe | 3 | 7L / 15L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 141 | `web-c3-e3` | `b1-prog-web` | 3 | `javascript` | Neutraliser une injection XSS dans un composant HTML | 3 | 7L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 142 | `web-c4-e1` | `b1-prog-web` | 4 | `javascript` | Feuille CSS : variables et spécificité des cartes | 3 | 7L / 8L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 143 | `web-c4-e2` | `b1-prog-web` | 4 | `javascript` | Comparateur visuel content-box vs border-box | 3 | 7L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 144 | `web-c4-e3` | `b1-prog-web` | 4 | `javascript` | Échelle typographique CSS en rem et px | 3 | 9L / 15L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 145 | `web-c5-e1` | `b1-prog-web` | 5 | `javascript` | Rangée Flexbox réelle avec display: flex et gap | 3 | 7L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 146 | `web-c5-e2` | `b1-prog-web` | 5 | `javascript` | Grille CSS responsive selon la largeur d’écran | 4 | 7L / 9L | 0/4 | HTTP_503_SANS_PISTON |
| 147 | `web-c5-e3` | `b1-prog-web` | 5 | `javascript` | Placement explicite grid-row et grid-column | 3 | 7L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 148 | `web-c6-e1` | `b1-prog-web` | 6 | `javascript` | Construire une liste HTML réelle depuis des données | 4 | 8L / 16L | 0/4 | HTTP_503_SANS_PISTON |
| 149 | `web-c6-e2` | `b1-prog-web` | 6 | `javascript` | Tableau d’admis filtré et trié en HTML | 4 | 8L / 17L | 0/4 | HTTP_503_SANS_PISTON |
| 150 | `web-c6-e3` | `b1-prog-web` | 6 | `javascript` | Compteur DOM interactif avec état initial et événements | 3 | 8L / 14L | 0/3 | ❌ **PIÈGE TEST CACHÉ** : Impose `var t=` contre Ch. 6 et envoie une ligne surnuméraire au Test 3 (`EXO-E07`, `REV-P1-05`) · TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 151 | `rb-c1-e1` | `b1-robotique` | 1 | `[Question N]` | La première mise en route de l'aspirateur | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 152 | `rb-c1-e2` | `b1-robotique` | 1 | `[Cas N]` | Calculatrice de bord | 3 | 15L / 26L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 153 | `rb-c1-e3` | `b1-robotique` | 1 | `[Question N]` | Le rapport de tournée du robot d'inventaire | 5 | 18L / 14L | 0/5 | ❌ **ERREUR FACTUELLE** : Prétend que `f"{22.5:.2f}"` affiche une virgule française `22,50` (`EXO-E07`) |
| 154 | `rb-c2-e1` | `b1-robotique` | 2 | `[Question N]` | L'auto-test de la LED de l'aspirateur | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 155 | `rb-c2-e2` | `b1-robotique` | 2 | `[Question N]` | La LED témoin du suiveur de ligne | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 156 | `rb-c2-e3` | `b1-robotique` | 2 | `[Question N]` | Le feu tricolore du carrefour | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 157 | `rb-c3-e1` | `b1-robotique` | 3 | `[Question N]` | Les allées paires du robot d'inventaire | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 158 | `rb-c3-e2` | `b1-robotique` | 3 | `[Question N]` | Les caisses à numéro premier du bras | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 159 | `rb-c3-e3` | `b1-robotique` | 3 | `[Question N]` | Le freinage anti-collision de l'aspirateur | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 160 | `rb-c4-e1` | `b1-robotique` | 4 | `[Question N]` | Le tri des mesures du robot d'inventaire | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 161 | `rb-c4-e2` | `b1-robotique` | 4 | `[Question N]` | Le registre d'entretien des robots du club | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 162 | `rb-c4-e3` | `b1-robotique` | 4 | `[Question N]` | La recherche dichotomique de la référence 47 | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 163 | `rb-c5-e1` | `b1-robotique` | 5 | `[Question N]` | Le départ sécurisé du suiveur de ligne | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 164 | `rb-c5-e2` | `b1-robotique` | 5 | `[Question N]` | Le compteur binaire du bras robotisé | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 165 | `rb-c5-e3` | `b1-robotique` | 5 | `[Question N]` | Le journal de bord chiffré du club | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 166 | `rb-c6-e1` | `b1-robotique` | 6 | `[Question N]` | L'afficheur de zone du robot d'inventaire | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 167 | `rb-c6-e2` | `b1-robotique` | 6 | `[Question N]` | La station météo du club | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 168 | `rb-c6-e3` | `b1-robotique` | 6 | `[Question N]` | Le régulateur de distance de l'aspirateur | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 169 | `lx-c1-e1` | `b1-linux` | 1 | `shell` | Chemins absolus ou relatifs | 3 | 7L / 11L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 170 | `lx-c1-e2` | `b1-linux` | 1 | `shell` | Fonctions d'une arborescence | 3 | 6L / 14L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 171 | `lx-c1-e3` | `b1-linux` | 1 | `shell` | Arborescence artificielle | 3 | 7L / 22L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 172 | `lx-c2-e1` | `b1-linux` | 2 | `shell` | Lire une ligne ls -l | 3 | 6L / 8L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 173 | `lx-c2-e2` | `b1-linux` | 2 | `shell` | Compter les permissions | 3 | 6L / 14L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 174 | `lx-c2-e3` | `b1-linux` | 2 | `shell` | Liens symboliques simulés | 6 | 15L / 30L | 0/6 | HTTP_503_SANS_PISTON |
| 175 | `lx-c3-e1` | `b1-linux` | 3 | `shell` | find -name simulé | 4 | 9L / 27L | 0/4 | HTTP_503_SANS_PISTON |
| 176 | `lx-c3-e2` | `b1-linux` | 3 | `shell` | find par taille | 7 | 9L / 50L | 0/7 | HTTP_503_SANS_PISTON |
| 177 | `lx-c3-e3` | `b1-linux` | 3 | `shell` | Squelette de /etc/passwd | 3 | 9L / 21L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 178 | `lx-c4-e1` | `b1-linux` | 4 | `shell` | chmod octal → symbolique | 3 | 6L / 15L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 179 | `lx-c4-e2` | `b1-linux` | 4 | `shell` | chmod symbolique simple | 4 | 6L / 51L | 0/4 | HTTP_503_SANS_PISTON |
| 180 | `lx-c4-e3` | `b1-linux` | 4 | `shell` | Droits et accès : qui peut quoi | 3 | 7L / 22L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 181 | `lx-c5-e1` | `b1-linux` | 5 | `shell` | useradd et /etc/passwd simulés | 3 | 6L / 43L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 182 | `lx-c5-e2` | `b1-linux` | 5 | `shell` | groupadd et appartenance | 4 | 6L / 30L | 0/4 | HTTP_503_SANS_PISTON |
| 183 | `lx-c5-e3` | `b1-linux` | 5 | `shell` | Audit des comptes | 6 | 8L / 27L | 0/6 | HTTP_503_SANS_PISTON |
| 184 | `lx-c6-e1` | `b1-linux` | 6 | `shell` | Le shebang et la syntaxe | 5 | 5L / 7L | 0/5 | HTTP_503_SANS_PISTON |
| 185 | `lx-c6-e2` | `b1-linux` | 6 | `shell` | Compteurs dans une boucle de surveillance | 4 | 7L / 23L | 0/4 | HTTP_503_SANS_PISTON |
| 186 | `lx-c6-e3` | `b1-linux` | 6 | `shell` | Rapport de parc | 4 | 7L / 29L | 0/4 | ❌ **HORS-SUJET** : Concession automobile (`TOYOTA HYBRIDE 20000000`) en admin Linux + takeaway `IFS=";"` faux (`EXO-E07`) · HTTP_503_SANS_PISTON |
| 187 | `gt-c1-e1` | `b1-git` | 1 | `shell` | Journal du dépôt | 5 | 6L / 28L | 0/5 | HTTP_503_SANS_PISTON |
| 188 | `gt-c1-e2` | `b1-git` | 1 | `shell` | Identité git config et refus de commit | 5 | 13L / 28L | 0/5 | HTTP_503_SANS_PISTON |
| 189 | `gt-c1-e3` | `b1-git` | 1 | `shell` | git status classé | 7 | 10L / 38L | 0/7 | HTTP_503_SANS_PISTON |
| 190 | `gt-c2-e1` | `b1-git` | 2 | `shell` | Cycle réel git add / git commit | 4 | 14L / 25L | 0/4 | HTTP_503_SANS_PISTON |
| 191 | `gt-c2-e2` | `b1-git` | 2 | `shell` | Retirer de l’index avec git reset HEAD | 4 | 15L / 27L | 0/4 | HTTP_503_SANS_PISTON |
| 192 | `gt-c2-e3` | `b1-git` | 2 | `shell` | Messages de commit disciplinés et commit réel | 4 | 15L / 27L | 0/4 | HTTP_503_SANS_PISTON |
| 193 | `gt-c3-e1` | `b1-git` | 3 | `shell` | git log --format=%s réel | 4 | 14L / 19L | 0/4 | HTTP_503_SANS_PISTON |
| 194 | `gt-c3-e2` | `b1-git` | 3 | `shell` | git reset --soft / --mixed / --hard réel | 6 | 17L / 44L | 0/6 | HTTP_503_SANS_PISTON |
| 195 | `gt-c3-e3` | `b1-git` | 3 | `shell` | git revert --no-edit : annuler avec trace | 3 | 14L / 28L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 196 | `gt-c4-e1` | `b1-git` | 4 | `shell` | git branch et git checkout réels | 4 | 15L / 22L | 0/4 | HTTP_503_SANS_PISTON |
| 197 | `gt-c4-e2` | `b1-git` | 4 | `shell` | Commits par branche avec git rev-list | 5 | 17L / 28L | 0/5 | HTTP_503_SANS_PISTON |
| 198 | `gt-c4-e3` | `b1-git` | 4 | `shell` | git merge réel et détection de conflit | 4 | 17L / 34L | 0/4 | HTTP_503_SANS_PISTON |
| 199 | `gt-c5-e1` | `b1-git` | 5 | `shell` | git push refusé puis git pull sur un vrai distant | 4 | 25L / 52L | 0/4 | HTTP_503_SANS_PISTON |
| 200 | `gt-c5-e2` | `b1-git` | 5 | `shell` | git clone d’un vrai dépôt distant | 4 | 15L / 36L | 0/4 | HTTP_503_SANS_PISTON |
| 201 | `gt-c5-e3` | `b1-git` | 5 | `shell` | git fetch origin vs origin/main vs main | 4 | 23L / 35L | 0/4 | HTTP_503_SANS_PISTON |
| 202 | `gt-c6-e1` | `b1-git` | 6 | `shell` | git stash push et git stash pop réels | 4 | 18L / 32L | 0/4 | HTTP_503_SANS_PISTON |
| 203 | `gt-c6-e2` | `b1-git` | 6 | `shell` | .gitignore réel et filtrage de git add | 4 | 20L / 27L | 0/4 | HTTP_503_SANS_PISTON |
| 204 | `gt-c6-e3` | `b1-git` | 6 | `shell` | git archive : exporter une livraison propre | 3 | 17L / 40L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 205 | `cy-c1-e1` | `b1-cyber` | 1 | `[Cas N]` | Calculateur de risque | 3 | 26L / 21L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 206 | `cy-c1-e2` | `b1-cyber` | 1 | `[Cas N]` | Police de la triade CIA | 3 | 23L / 24L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 207 | `cy-c1-e3` | `b1-cyber` | 1 | `[Question N]` | Le quiz « L'histoire apprend » de la ville de Saint-Amont | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 208 | `cy-c2-e1` | `b1-cyber` | 2 | `[Question N]` | Trois tickets pour un lundi matin chez Mediafiche | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 209 | `cy-c2-e2` | `b1-cyber` | 2 | `[Question N]` | Le courriel de la banque qui n'en était pas une | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 210 | `cy-c2-e3` | `b1-cyber` | 2 | `[Question N]` | La nuit noire de Kabiloo, marchand en ligne | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 211 | `cy-c3-e1` | `b1-cyber` | 3 | `[Question N]` | Les codes promo chiffrés à la César de la librairie Page 17 | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 212 | `cy-c3-e2` | `b1-cyber` | 3 | `[Question N]` | L'entropie des mots de passe du service comptable de Bâtiplus | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 213 | `cy-c3-e3` | `b1-cyber` | 3 | `[Question N]` | Les règles du pare-feu du lycée des Fontaines | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 214 | `cy-c4-e1` | `b1-cyber` | 4 | `[Question N]` | Les correctifs en retard au garage Relais 7 | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 215 | `cy-c4-e2` | `b1-cyber` | 4 | `[Question N]` | Le formulaire piégé du site de l'école de musique | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 216 | `cy-c4-e3` | `b1-cyber` | 4 | `[Question N]` | L'inventaire des accès de la mairie de Villefroid | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 217 | `cy-c5-e1` | `b1-cyber` | 5 | `[Question N]` | Le journal de la nuit chez Transport Lemoine | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 218 | `cy-c5-e2` | `b1-cyber` | 5 | `[Question N]` | Le SIEM sonne à trois heures du matin | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 219 | `cy-c5-e3` | `b1-cyber` | 5 | `[Question N]` | Le plan de reprise de la chocolaterie Aubry | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 220 | `cy-c6-e1` | `b1-cyber` | 6 | `[Question N]` | Le plafond d'amende RGPD de la marketplace Artizan | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 221 | `cy-c6-e2` | `b1-cyber` | 6 | `[Question N]` | L'audit de conformité de la mairie de Beauvoir-sur-Marne | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 222 | `cy-c6-e3` | `b1-cyber` | 6 | `[Question N]` | La sauvegarde 3-2-1 de l'étude notariale Maret et Filles | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 223 | `mr-c1-e1` | `b1-merise` | 1 | `[Cas N]` | Donnée ou information | 3 | 19L / 16L | 0/3 | ❌ **FAUX NÉGATIF APOSTROPHE** : Rejette `"chiffre d'affaires..."` avec apostrophe droite/courbe (`EXO-E08`) · OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 224 | `mr-c1-e2` | `b1-merise` | 1 | `[Question N]` | Trois sous-systèmes à la pharmacie du Marché | 5 | 19L / 14L | 0/5 | ❌ **CONTRADICTION EXEMPLE** : L’exemple montre `"le caractère regulé"` mais Q5 exige `"regule"` seul (`EXO-E07`) |
| 225 | `mr-c1-e3` | `b1-merise` | 1 | `[Question N]` | Les informations qui entourent l'auto-école Moderne | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 226 | `mr-c2-e1` | `b1-merise` | 2 | `[Question N]` | La librairie Le Comptoir des Mots passe au relationnel | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 227 | `mr-c2-e2` | `b1-merise` | 2 | `[Question N]` | Le cabinet du Dr Savi entreprend sa modélisation | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 228 | `mr-c2-e3` | `b1-merise` | 2 | `[Question N]` | Les frais de réservation de la billetterie Sonolive | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 229 | `mr-c3-e1` | `b1-merise` | 3 | `[Question N]` | Le dictionnaire de données du camping Les Pins Bleus | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 230 | `mr-c3-e2` | `b1-merise` | 3 | `[Question N]` | Les règles de gestion du vidéoclub CinéPalmes | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 231 | `mr-c3-e3` | `b1-merise` | 3 | `[Question N]` | La matrice des dépendances de la pharmacie du Marché | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 232 | `mr-c4-e1` | `b1-merise` | 4 | `[Question N]` | Lire les cardinalités de l'auto-école Moderne | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 233 | `mr-c4-e2` | `b1-merise` | 4 | `[Question N]` | L'association Réserver de la billetterie Sonolive | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 234 | `mr-c4-e3` | `b1-merise` | 4 | `[Question N]` | Le MCD des rendez-vous du Dr Savi | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 235 | `mr-c5-e1` | `b1-merise` | 5 | `[Cas N]` | Les règles de passage MCD vers MLD | 3 | 21L / 19L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 236 | `mr-c5-e2` | `b1-merise` | 5 | `[Question N]` | Le schéma relationnel du camping Les Pins Bleus | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 237 | `mr-c5-e3` | `b1-merise` | 5 | `[Question N]` | Le schéma relationnel complet du vidéoclub CinéPalmes | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 238 | `mr-c6-e1` | `b1-merise` | 6 | `[Question N]` | La fiche élèves de l'auto-école Moderne passe en 1FN | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 239 | `mr-c6-e2` | `b1-merise` | 6 | `[Question N]` | La table des ventes de Sonolive passe en 2FN | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 240 | `mr-c6-e3` | `b1-merise` | 6 | `[Question N]` | La table médicaments de la pharmacie du Marché passe en 3FN | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 241 | `dr-c1-e1` | `b1-droit` | 1 | `[Cas N]` | Droit objectif et droits subjectifs | 3 | 20L / 23L | 0/3 | ❌ **BLOQUANT P0** : Test 3 exige la faute `"arrrete : regle"` (3 `r`) et le pluriel `"1 prerogatives"` (`EXO-E07`, `EVAL-002`) · OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 242 | `dr-c1-e2` | `b1-droit` | 1 | `[Question N]` | Les affiches du grand marché de Sokodé | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 243 | `dr-c1-e3` | `b1-droit` | 1 | `[Question N]` | La revue de presse du palais de justice de Lomé | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 244 | `dr-c2-e1` | `b1-droit` | 2 | `[Question N]` | Le dossier du tailleur du grand marché | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 245 | `dr-c2-e2` | `b1-droit` | 2 | `[Question N]` | De l'Assemblée nationale au Journal officiel | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 246 | `dr-c2-e3` | `b1-droit` | 2 | `[Question N]` | Quatre textes en conflit au port de Lomé | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 247 | `dr-c3-e1` | `b1-droit` | 3 | `[Question N]` | Quatre dossiers au bureau d'ordre | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 248 | `dr-c3-e2` | `b1-droit` | 3 | `[Question N]` | Woyo Transport contre Tetteh : le parcours judiciaire | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 249 | `dr-c3-e3` | `b1-droit` | 3 | `[Question N]` | La bailleuse d'Atakpamé et la justice privée | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 250 | `dr-c4-e1` | `b1-droit` | 4 | `[Question N]` | Le rôle d'audience du TPI de Lomé | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 251 | `dr-c4-e2` | `b1-droit` | 4 | `[Question N]` | Le livre de famille des Ayélé d'Aného | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 252 | `dr-c4-e3` | `b1-droit` | 4 | `[Question N]` | La succession de Kwami Tchalim | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 253 | `dr-c5-e1` | `b1-droit` | 5 | `[Question N]` | La loi des registres du commerce | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 254 | `dr-c5-e2` | `b1-droit` | 5 | `[Question N]` | Le plafonnement des loyers d'entrepôt à Tsévié | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 255 | `dr-c5-e3` | `b1-droit` | 5 | `[Question N]` | La réforme du transport urbain de Lomé | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 256 | `dr-c6-e1` | `b1-droit` | 6 | `[Question N]` | Le bail de Tokoin et le scooter de Gbémassi | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 257 | `dr-c6-e2` | `b1-droit` | 6 | `[Question N]` | Trois signatures viciées à Kara | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 258 | `dr-c6-e3` | `b1-droit` | 6 | `[Question N]` | Mariage à Lomé, crues à Cinkassé, accident du Mono | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 259 | `en-c1-e1` | `b1-anglais` | 1 | `[Question N]` | La réunion de lancement du portail Aurora | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 260 | `en-c1-e2` | `b1-anglais` | 1 | `[Question N]` | Client ou customer ? Le fichier contacts de la société Lumen | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 261 | `en-c1-e3` | `b1-anglais` | 1 | `[Question N]` | Les faux amis du rapport d'avancement de Zoe | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 262 | `en-c2-e1` | `b1-anglais` | 2 | `[Question N]` | L'anatomie de l'email de Zoe à son directeur | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 263 | `en-c2-e2` | `b1-anglais` | 2 | `[Question N]` | Le premier email du stagiaire au client | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 264 | `en-c2-e3` | `b1-anglais` | 2 | `[Question N]` | La « reply all » catastrophe de Zoe | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 265 | `en-c3-e1` | `b1-anglais` | 3 | `[Question N]` | Cinq minutes devant M. Tanaka : le plan de Leo | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 266 | `en-c3-e2` | `b1-anglais` | 3 | `[Question N]` | La Grandma Rule : expliquer la panne à Mme Deniau | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 267 | `en-c3-e3` | `b1-anglais` | 3 | `[Question N]` | Transitions et questions : les trous du passage de Leo | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 268 | `en-c4-e1` | `b1-anglais` | 4 | `[Question N]` | Le tri des -ed au stand-up quotidien | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 269 | `en-c4-e2` | `b1-anglais` | 4 | `[Question N]` | Sons et accents : le débriefing de l'appel avec Liverpool | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 270 | `en-c4-e3` | `b1-anglais` | 4 | `[Question N]` | Groupes de souffle et intonation au recording lab | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 271 | `en-c5-e1` | `b1-anglais` | 5 | `[Question N]` | Gonna, wanna, gotta : les deux appels de Leo | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 272 | `en-c5-e2` | `b1-anglais` | 5 | `[Question N]` | Montante ou descendante ? L'appel avec le fournisseur | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 273 | `en-c5-e3` | `b1-anglais` | 5 | `[Question N]` | Le carnet de fluidité de Leo | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 274 | `en-c6-e1` | `b1-anglais` | 6 | `[Question N]` | S-V-P : les phrases télégraphiques de Leo | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 275 | `en-c6-e2` | `b1-anglais` | 6 | `[Question N]` | L'accord sujet-verbe dans le rapport mensuel | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 276 | `en-c6-e3` | `b1-anglais` | 6 | `[Cas N]` | The final assessment | 3 | 22L / 27L | 0/3 | ❌ **INSOLUBLE P0** : Le starter omet le paramètre `seuil` annoncé dans `brief` (`EXO-E06`) · OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 277 | `fr-c1-e1` | `b1-fr-pro` | 1 | `[Question N]` | L'accueil des visiteurs au salon des métiers | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 278 | `fr-c1-e2` | `b1-fr-pro` | 1 | `[Question N]` | Le discours de lancement du logiciel | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 279 | `fr-c1-e3` | `b1-fr-pro` | 1 | `[Question N]` | Le compte rendu de la réunion client | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 280 | `fr-c2-e1` | `b1-fr-pro` | 2 | `[Question N]` | Le tweet trop familier de l'agence | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 281 | `fr-c2-e2` | `b1-fr-pro` | 2 | `[Question N]` | Trois versions du même message | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 282 | `fr-c2-e3` | `b1-fr-pro` | 2 | `[Question N]` | La chasse aux verbes passe-partout | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 283 | `fr-c3-e1` | `b1-fr-pro` | 3 | `[Question N]` | La première lettre du stagiaire | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 284 | `fr-c3-e2` | `b1-fr-pro` | 3 | `[Question N]` | Ci-joint dans le courrier de la comptable | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 285 | `fr-c3-e3` | `b1-fr-pro` | 3 | `[Cas N]` | L'audit du courrier | 3 | 23L / 44L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 286 | `fr-c4-e1` | `b1-fr-pro` | 4 | `[Question N]` | La note de service alourdie | 6 | 22L / 17L | 0/6 | ❌ **ERREUR FACTUELLE P0** : Impose le barbarisme `"je vous serai gré"` contre `"je vous saurai gré"` (`PED-E04`) |
| 287 | `fr-c4-e2` | `b1-fr-pro` | 4 | `[Question N]` | Les barbarismes du devis | 6 | 22L / 17L | 0/6 | ❌ **ERREUR FACTUELLE P0** : Enseigne `"je vous saurai gré → je vous serai gré"` (`PED-E04`, `EXO-E07`) |
| 288 | `fr-c4-e3` | `b1-fr-pro` | 4 | `[Question N]` | Le compte rendu à reconstruire | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 289 | `fr-c5-e1` | `b1-fr-pro` | 5 | `[Question N]` | Les neuf blocs de la lettre de Kiryang | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 290 | `fr-c5-e2` | `b1-fr-pro` | 5 | `[Question N]` | L'appel et la formule de politesse | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 291 | `fr-c5-e3` | `b1-fr-pro` | 5 | `[Question N]` | Le corps de la lettre à remettre en ordre | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 292 | `fr-c6-e1` | `b1-fr-pro` | 6 | `[Cas N]` | Avoir ou être | 3 | 23L / 27L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 293 | `fr-c6-e2` | `b1-fr-pro` | 6 | `[Question N]` | Accorder le participe passé au salon | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 294 | `fr-c6-e3` | `b1-fr-pro` | 6 | `[Question N]` | Le bilan de stage d'Amina | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 295 | `re-c1-e1` | `b1-reseaux` | 1 | `[Cas N]` | LAN ou WAN | 3 | 23L / 26L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 296 | `re-c1-e2` | `b1-reseaux` | 1 | `[Cas N]` | Poste-à-poste ou client-serveur | 3 | 23L / 22L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 297 | `re-c1-e3` | `b1-reseaux` | 1 | `[Cas N]` | Les cinq types de réseaux | 3 | 24L / 25L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 298 | `re-c2-e1` | `b1-reseaux` | 2 | `[Cas N]` | Bus, anneau, étoile | 3 | 23L / 22L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 299 | `re-c2-e2` | `b1-reseaux` | 2 | `[Cas N]` | Choisir le support | 3 | 23L / 23L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 300 | `re-c2-e3` | `b1-reseaux` | 2 | `[Cas N]` | La panne de câble | 3 | 23L / 23L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 301 | `re-c3-e1` | `b1-reseaux` | 3 | `[Cas N]` | Les sept couches OSI | 3 | 23L / 23L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 302 | `re-c3-e2` | `b1-reseaux` | 3 | `[Question N]` | L'inventaire du local réseau de l'agence | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 303 | `re-c3-e3` | `b1-reseaux` | 3 | `[Cas N]` | Le dépannage par couches | 3 | 23L / 23L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 304 | `re-c4-e1` | `b1-reseaux` | 4 | `[Cas N]` | Les quatre couches TCP/IP | 3 | 23L / 23L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 305 | `re-c4-e2` | `b1-reseaux` | 4 | `[Question N]` | Le three-way handshake de la banque en ligne | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 306 | `re-c4-e3` | `b1-reseaux` | 4 | `[Cas N]` | TCP contre UDP | 3 | 23L / 22L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 307 | `re-c5-e1` | `b1-reseaux` | 5 | `[Cas N]` | Lire une adresse MAC | 3 | 23L / 22L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 308 | `re-c5-e2` | `b1-reseaux` | 5 | `[Question N]` | Réseau ou hôte : le masque du bureau Nuit et Jour | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 309 | `re-c5-e3` | `b1-reseaux` | 5 | `[Cas N]` | La classe de l'adresse | 3 | 24L / 24L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 310 | `re-c6-e1` | `b1-reseaux` | 6 | `[Cas N]` | Emprunter des bits | 3 | 23L / 18L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 311 | `re-c6-e2` | `b1-reseaux` | 6 | `[Cas N]` | Le nouveau masque | 3 | 23L / 22L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 312 | `re-c6-e3` | `b1-reseaux` | 6 | `[Cas N]` | Le plan d'adressage VLSM | 3 | 23L / 23L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 313 | `bu-c1-e1` | `b1-bureautique` | 1 | `[Question N]` | Le ruban du rapport de stage | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 314 | `bu-c1-e2` | `b1-bureautique` | 1 | `[Question N]` | Les modes d'affichage du mémoire | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 315 | `bu-c1-e3` | `b1-bureautique` | 1 | `[Question N]` | Sélectionner et enregistrer le compte rendu | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 316 | `bu-c2-e1` | `b1-bureautique` | 2 | `[Question N]` | Le devis du menuisier à mettre en forme | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 317 | `bu-c2-e2` | `b1-bureautique` | 2 | `[Question N]` | Portrait ou paysage au dossier locatif | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 318 | `bu-c2-e3` | `b1-bureautique` | 2 | `[Question N]` | La facture alignée aux taquets de tabulation | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 319 | `bu-c3-e1` | `b1-bureautique` | 3 | `[Question N]` | Le tableau de suivi des ventes du magasin | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 320 | `bu-c3-e2` | `b1-bureautique` | 3 | `[Question N]` | Le classeur du planning d'équipe de la clinique | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 321 | `bu-c3-e3` | `b1-bureautique` | 3 | `[Question N]` | La trame de facture du garage | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 322 | `bu-c4-e1` | `b1-bureautique` | 4 | `[Question N]` | La facture du fournisseur à totaliser | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 323 | `bu-c4-e2` | `b1-bureautique` | 4 | `[Question N]` | Le bulletin de notes du module Bureautique | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 324 | `bu-c4-e3` | `b1-bureautique` | 4 | `[Question N]` | Le relevé d'absences du lycée technique | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 325 | `bu-c5-e1` | `b1-bureautique` | 5 | `[Question N]` | Le jury du module Excel : admis ou refusé | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 326 | `bu-c5-e2` | `b1-bureautique` | 5 | `[Question N]` | Les ventes de la Librairie des Nations | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 327 | `bu-c5-e3` | `b1-bureautique` | 5 | `[Cas N]` | Le SI imbriqué | 3 | 22L / 26L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 328 | `bu-c6-e1` | `b1-bureautique` | 6 | `[Question N]` | L'écran du briefing trimestriel des ventes | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 329 | `bu-c6-e2` | `b1-bureautique` | 6 | `[Question N]` | Monter la présentation des résultats trimestriels | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 330 | `bu-c6-e3` | `b1-bureautique` | 6 | `[Question N]` | Le minutage du diaporama du salon | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 331 | `cc-c1-e1` | `b1-ccna1` | 1 | `[Question N]` | L'installation du nouveau plateau de bureaux | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 332 | `cc-c1-e2` | `b1-ccna1` | 1 | `[Cas N]` | Câble droit ou câble croisé | 3 | 26L / 25L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 333 | `cc-c1-e3` | `b1-ccna1` | 1 | `[Cas N]` | Choisir la catégorie du câble | 3 | 23L / 22L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 334 | `cc-c2-e1` | `b1-ccna1` | 2 | `[Question N]` | Le schéma TCP/IP de la stagiaire | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 335 | `cc-c2-e2` | `b1-ccna1` | 2 | `[Question N]` | Sept étages pour un message | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 336 | `cc-c2-e3` | `b1-ccna1` | 2 | `[Cas N]` | Qui fait quoi entre OSI et TCP/IP | 4 | 38L / 36L | 0/4 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 337 | `cc-c3-e1` | `b1-ccna1` | 3 | `[Question N]` | SOHO ou entreprise : deux réseaux à comparer | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 338 | `cc-c3-e2` | `b1-ccna1` | 3 | `[Question N]` | La baie de brassage du cybercafé | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 339 | `cc-c3-e3` | `b1-ccna1` | 3 | `[Question N]` | Trame captée et table MAC du 2960 | 7 | 25L / 20L | 0/7 | ✅ Conforme (exécution locale & énoncé aligné) |
| 340 | `cc-c4-e1` | `b1-ccna1` | 4 | `[Cas N]` | Comparer des sous-réseaux IPv4 | 3 | 22L / 20L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 341 | `cc-c4-e2` | `b1-ccna1` | 4 | `[Question N]` | Un paquet dans le routeur | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 342 | `cc-c4-e3` | `b1-ccna1` | 4 | `[Question N]` | Trois agences sur un WAN | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 343 | `cc-c5-e1` | `b1-ccna1` | 5 | `[Cas N]` | Les trois modes de la CLI | 4 | 33L / 31L | 0/4 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 344 | `cc-c5-e2` | `b1-ccna1` | 5 | `[Question N]` | Le diagnostic de l'accès distant | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 345 | `cc-c5-e3` | `b1-ccna1` | 5 | `[Question N]` | Sauvegarder avant l'orage | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 346 | `cc-c6-e1` | `b1-ccna1` | 6 | `[Cas N]` | Sécuriser les accès | 3 | 24L / 22L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 347 | `cc-c6-e2` | `b1-ccna1` | 6 | `[Cas N]` | IPv4 sur le commutateur | 3 | 26L / 25L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 348 | `cc-c6-e3` | `b1-ccna1` | 6 | `[Cas N]` | Le confort du laboratoire | 3 | 22L / 21L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 349 | `ar-c1-e1` | `b1-architecture` | 1 | `[Question N]` | L'inventaire du labo du lycée technique | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 350 | `ar-c1-e2` | `b1-architecture` | 1 | `[Cas N]` | Convertir Ko, Mo et Go | 3 | 26L / 26L | 0/3 | ❌ **CONTRADICTION & 10 DÉCIMALES** : Contredit la norme IEC du Ch. 1 et exige `0.0009765625 mo` (`EXO-E07`) · OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 351 | `ar-c1-e3` | `b1-architecture` | 1 | `[Question N]` | Le débit du lien fibre de l'internat | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 352 | `ar-c2-e1` | `b1-architecture` | 2 | `[Cas N]` | Du binaire au decimal | 3 | 28L / 27L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 353 | `ar-c2-e2` | `b1-architecture` | 2 | `[Question N]` | Les codes de l'automate de la chaîne d'embouteillage | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 354 | `ar-c2-e3` | `b1-architecture` | 2 | `[Question N]` | La balance et le lecteur du laboratoire d'analyses | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 355 | `ar-c3-e1` | `b1-architecture` | 3 | `[Question N]` | Le régulateur d'humidité du magasin de semences | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 356 | `ar-c3-e2` | `b1-architecture` | 3 | `[Question N]` | Les écarts de température du grossiste TogoFroid | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 357 | `ar-c3-e3` | `b1-architecture` | 3 | `[Question N]` | La caisse électronique du marché de Kara | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 358 | `ar-c4-e1` | `b1-architecture` | 4 | `[Question N]` | Les portes logiques du portail du lycée | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 359 | `ar-c4-e2` | `b1-architecture` | 4 | `[Question N]` | L'additionneur complet du totalisateur de l'atelier | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 360 | `ar-c4-e3` | `b1-architecture` | 4 | `[Cas N]` | Decodeur 2 vers 4 | 3 | 22L / 21L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 361 | `ar-c5-e1` | `b1-architecture` | 5 | `[Question N]` | La bascule D de la barrière du parking du lycée | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 362 | `ar-c5-e2` | `b1-architecture` | 5 | `[Cas N]` | Bascule JK | 3 | 30L / 27L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 363 | `ar-c5-e3` | `b1-architecture` | 5 | `[Question N]` | Le compteur modulo 8 de la banque de quartier | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 364 | `ar-c6-e1` | `b1-architecture` | 6 | `[Question N]` | Les périphériques du poste de la bibliothèque | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 365 | `ar-c6-e2` | `b1-architecture` | 6 | `[Question N]` | Les blocs de von Neumann du poste de comptabilité | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 366 | `ar-c6-e3` | `b1-architecture` | 6 | `[Question N]` | Qualifier les postes de la salle multimédia | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 367 | `aw-c1-e1` | `b1-admin-windows` | 1 | `[Question N]` | La matinée d'Aïcha au support de Sahel Distribution | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 368 | `aw-c1-e2` | `b1-admin-windows` | 1 | `[Question N]` | Trois périmètres pour l'administrateur de TransitRapide | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 369 | `aw-c1-e3` | `b1-admin-windows` | 1 | `[Question N]` | L'entretien d'embauche de l'hôpital privé Le Relais | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 370 | `aw-c2-e1` | `b1-admin-windows` | 2 | `[Question N]` | Quatre clients, quatre éditions chez InformatiquePlus | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 371 | `aw-c2-e2` | `b1-admin-windows` | 2 | `[Question N]` | Le parc de la menuiserie Duval face à la configuration requise | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 372 | `aw-c2-e3` | `b1-admin-windows` | 2 | `[Question N]` | Trois écritures pour une session chez Delta Confection | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 373 | `aw-c3-e1` | `b1-admin-windows` | 3 | `[Question N]` | Premier tour du Gestionnaire de serveur chez BâtirPlus | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 374 | `aw-c3-e2` | `b1-admin-windows` | 3 | `[Question N]` | Le pare-feu à trois profils du serveur du ComptoirNiger | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 375 | `aw-c3-e3` | `b1-admin-windows` | 3 | `[Question N]` | Une identité fixe pour le serveur de la scierie ForêtVert | 6 | 22L / 17L | 0/6 | ❌ **CONTRADICTION EXEMPLE** : L’exemple montre `New-NetIPAddress...` mais Q3/Q4/Q6 rejettent la commande complète (`EXO-E07`) |
| 376 | `aw-c4-e1` | `b1-admin-windows` | 4 | `[Question N]` | L'annuaire de l'organisme de formation FormAction | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 377 | `aw-c4-e2` | `b1-admin-windows` | 4 | `[Question N]` | Le rachat qui fait grandir la forêt de Vernis-Sud | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 378 | `aw-c4-e3` | `b1-admin-windows` | 4 | `[Question N]` | Dessiner la forêt de ProtecSécurité | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 379 | `aw-c5-e1` | `b1-admin-windows` | 5 | `[Question N]` | Le premier contrôleur de domaine de la Menuiserie Bois d'Or | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 380 | `aw-c5-e2` | `b1-admin-windows` | 5 | `[Question N]` | La fiche de préparation d'ImprimaLocal | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 381 | `aw-c5-e3` | `b1-admin-windows` | 5 | `[Question N]` | Remettre l'assistant AD DS en ordre chez VulcanMéca | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 382 | `aw-c6-e1` | `b1-admin-windows` | 6 | `[Question N]` | Le domaine Transit-Ouaga se peuple | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 383 | `aw-c6-e2` | `b1-admin-windows` | 6 | `[Question N]` | Les comptes de CotonTchad : UPN et options | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 384 | `aw-c6-e3` | `b1-admin-windows` | 6 | `[Question N]` | Groupes et jointure au domaine chez Assurances Baobab | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 385 | `vt-c1-e1` | `b1-virtualisation` | 1 | `[Question N]` | La journée de M. Fainéant | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 386 | `vt-c1-e2` | `b1-virtualisation` | 1 | `[Question N]` | Un service par serveur : la semaine du parc | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 387 | `vt-c1-e3` | `b1-virtualisation` | 1 | `[Question N]` | La facture d'électricité du serveur fainéant | 5 | 18L / 14L | 0/5 | ❌ **FAUX NÉGATIF UNITÉ** : Rejette `"576 kWh"` (`kwh` absent de `ANALYSE_UNIT_SUFFIX`, `EXO-E08`) |
| 388 | `vt-c2-e1` | `b1-virtualisation` | 2 | `[Question N]` | L'idée de l'ingénieur et les deux familles d'hyperviseurs | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 389 | `vt-c2-e2` | `b1-virtualisation` | 2 | `[Question N]` | « On ne prendra que ce dont on a besoin » | 6 | 21L / 17L | 0/6 | ❌ **FAUX NÉGATIF UNITÉ** : Rejette `"8 Go"` (`go` absent de `ANALYSE_UNIT_SUFFIX`, `EXO-E08`) |
| 390 | `vt-c2-e3` | `b1-virtualisation` | 2 | `[Question N]` | La conversation et le premier partage | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 391 | `vt-c3-e1` | `b1-virtualisation` | 3 | `[Question N]` | Quatre services, quatre rôles | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 392 | `vt-c3-e2` | `b1-virtualisation` | 3 | `[Question N]` | L'inventaire du parc et le snapshot du serveur de test | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 393 | `vt-c3-e3` | `b1-virtualisation` | 3 | `[Question N]` | La charge de chaque service : le seuil des 70 % | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 394 | `vt-c4-e1` | `b1-virtualisation` | 4 | `[Question N]` | Le réveil du parc : taux avant, taux après | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 395 | `vt-c4-e2` | `b1-virtualisation` | 4 | `[Question N]` | Le plafond de la division : combien de VM ? | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 396 | `vt-c4-e3` | `b1-virtualisation` | 4 | `[Question N]` | Le plan de consolidation : premier hôte suffisant | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 397 | `vt-c5-e1` | `b1-virtualisation` | 5 | `[Question N]` | La question finale de l'histoire : la surcharge | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 398 | `vt-c5-e2` | `b1-virtualisation` | 5 | `[Question N]` | Le seuil de saturation : une VM refusée plutôt qu'un serveur noyé | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 399 | `vt-c5-e3` | `b1-virtualisation` | 5 | `[Question N]` | Surallocation et symptômes : la grille 90/90/500 | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 400 | `vt-c6-e1` | `b1-virtualisation` | 6 | `[Question N]` | Le pitch en quatre étapes | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 401 | `vt-c6-e2` | `b1-virtualisation` | 6 | `[Question N]` | Le bilan avant/après du parc | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 402 | `vt-c6-e3` | `b1-virtualisation` | 6 | `[Question N]` | Le plan de réveil v/e/s et le verdict | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 403 | `pr-c1-e1` | `b1-projet` | 1 | `[Question N]` | Le cahier des charges de la librairie Sésame | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 404 | `pr-c1-e2` | `b1-projet` | 1 | `[Question N]` | Les postes prêts pour le développement | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 405 | `pr-c1-e3` | `b1-projet` | 1 | `[Question N]` | Quatre fichiers, quatre rôles | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 406 | `pr-c2-e1` | `b1-projet` | 2 | `[Question N]` | La table produits de la librairie | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 407 | `pr-c2-e2` | `b1-projet` | 2 | `[Question N]` | Connexion, commit et bonne fermeture | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 408 | `pr-c2-e3` | `b1-projet` | 2 | `[Question N]` | Les premières requêtes de la vendeuse | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 409 | `pr-c3-e1` | `b1-projet` | 3 | `[Question N]` | Les widgets de l'écran principal | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 410 | `pr-c3-e2` | `b1-projet` | 3 | `[Question N]` | La grille du formulaire | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 411 | `pr-c3-e3` | `b1-projet` | 3 | `[Question N]` | Protéger les saisies de la vendeuse | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 412 | `pr-c4-e1` | `b1-projet` | 4 | `[Question N]` | La première journée de saisies | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 413 | `pr-c4-e2` | `b1-projet` | 4 | `[Question N]` | Entrées et sorties du stylo bleu | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 414 | `pr-c4-e3` | `b1-projet` | 4 | `[Cas N]` | Suppression protégée | 3 | 27L / 30L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 415 | `pr-c5-e1` | `b1-projet` | 5 | `[Cas N]` | Alertes de stock bas | 3 | 27L / 30L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 416 | `pr-c5-e2` | `b1-projet` | 5 | `[Question N]` | Que vaut le rayon papeterie ? | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 417 | `pr-c5-e3` | `b1-projet` | 5 | `[Question N]` | Chercher, filtrer, mettre en vitrine | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 418 | `pr-c6-e1` | `b1-projet` | 6 | `[Question N]` | Les quatre pannes du premier lancement | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 419 | `pr-c6-e2` | `b1-projet` | 6 | `[Question N]` | L'export CSV pour le comptable | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 420 | `pr-c6-e3` | `b1-projet` | 6 | `[Question N]` | Le tableau de bord de la soutenance | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 421 | `sq-c1-e1` | `b1-sql` | 1 | `sql` | Lister toutes les colonnes d’une table | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 422 | `sq-c1-e2` | `b1-sql` | 1 | `sql` | Projection de colonnes ciblées | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 423 | `sq-c1-e3` | `b1-sql` | 1 | `sql` | Éliminer les doublons avec DISTINCT | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 424 | `sq-c2-e1` | `b1-sql` | 2 | `sql` | Créer et initialiser la table Marque | 5 | 6L / 7L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 425 | `sq-c2-e2` | `b1-sql` | 2 | `sql` | Valeur par défaut (DEFAULT) et contrainte NOT NULL | 5 | 6L / 6L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 426 | `sq-c2-e3` | `b1-sql` | 2 | `sql` | Ajouter une colonne avec ALTER TABLE | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 427 | `sq-c3-e1` | `b1-sql` | 3 | `sql` | Filtrer les lignes avec WHERE | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 428 | `sq-c3-e2` | `b1-sql` | 3 | `sql` | Recherche par motif avec LIKE et intervalle BETWEEN | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 429 | `sq-c3-e3` | `b1-sql` | 3 | `sql` | Valeurs absentes IS NULL et pagination LIMIT | 6 | 1L / 1L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 430 | `sq-c4-e1` | `b1-sql` | 4 | `sql` | Jointure interne (INNER JOIN) entre deux tables | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 431 | `sq-c4-e2` | `b1-sql` | 4 | `sql` | Jointure externe gauche (LEFT JOIN) | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 432 | `sq-c4-e3` | `b1-sql` | 4 | `sql` | Jointure sur table d’association (N–N) | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 433 | `sq-c5-e1` | `b1-sql` | 5 | `sql` | Compter et sommer par pays avec GROUP BY | 6 | 1L / 1L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 434 | `sq-c5-e2` | `b1-sql` | 5 | `sql` | Filtrer les groupes après agrégation avec HAVING | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 435 | `sq-c5-e3` | `b1-sql` | 5 | `sql` | Statistiques par marque (MIN, MAX, COUNT) | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 436 | `sq-c6-e1` | `b1-sql` | 6 | `sql` | Mettre à jour des lignes ciblées avec UPDATE ... WHERE | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 437 | `sq-c6-e2` | `b1-sql` | 6 | `sql` | Supprimer des lignes ciblées avec DELETE ... WHERE | 6 | 1L / 1L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 438 | `sq-c6-e3` | `b1-sql` | 6 | `sql` | Sous-requête dans WHERE | 5 | 1L / 1L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 439 | `vba-c1-e1` | `b1-vb-excel` | 1 | `[Question N]` | Paramétrer l’enregistreur de macros au cabinet Kossi Audit | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 440 | `vba-c1-e2` | `b1-vb-excel` | 1 | `[Question N]` | Références absolues vs relatives et navigation dans VBE | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 441 | `vba-c1-e3` | `b1-vb-excel` | 1 | `[Question N]` | Lire et nettoyer le code d’une première procédure Sub | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 442 | `vba-c2-e1` | `b1-vb-excel` | 2 | `[Question N]` | Remonter la hiérarchie du Modèle Objet chez Togo Fret | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 443 | `vba-c2-e2` | `b1-vb-excel` | 2 | `[Question N]` | Conversion entre Range("A1") et Cells(ligne, colonne) | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 444 | `vba-c2-e3` | `b1-vb-excel` | 2 | `[Question N]` | Déplacements relatifs avec Offset(lignes, colonnes) | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 445 | `vba-c3-e1` | `b1-vb-excel` | 3 | `[Question N]` | Distinguer Propriétés et Méthodes sur un modèle de facture | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 446 | `vba-c3-e2` | `b1-vb-excel` | 3 | `[Question N]` | Factoriser avec With...End With et calculer avec WorksheetFunction | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 447 | `vba-c3-e3` | `b1-vb-excel` | 3 | `[Question N]` | Procédures événementielles : Workbook_Open et Worksheet_Change | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 448 | `vba-c4-e1` | `b1-vb-excel` | 4 | `[Question N]` | Typage des variables et Option Explicit au service comptable | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 449 | `vba-c4-e2` | `b1-vb-excel` | 4 | `[Question N]` | Opérateurs VBA (&, \, Mod) et portée des variables | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 450 | `vba-c4-e3` | `b1-vb-excel` | 4 | `[Question N]` | Créer et appeler une fonction personnalisée Function (UDF) | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 451 | `vba-c5-e1` | `b1-vb-excel` | 5 | `[Question N]` | Barème de remises avec If...Then...ElseIf et Select Case | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 452 | `vba-c5-e2` | `b1-vb-excel` | 5 | `[Question N]` | Boucles For...Next, Step -1 et For Each sur une feuille de stock | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 453 | `vba-c5-e3` | `b1-vb-excel` | 5 | `[Question N]` | Parcours conditionnel Do While...Loop et arrêt sur cellule vide | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 454 | `vba-c6-e1` | `b1-vb-excel` | 6 | `[Question N]` | Dialogue utilisateur avec InputBox et MsgBox | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 455 | `vba-c6-e2` | `b1-vb-excel` | 6 | `[Question N]` | Gestion des erreurs d’exécution avec On Error GoTo et l’objet Err | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 456 | `vba-c6-e3` | `b1-vb-excel` | 6 | `[Question N]` | Concevoir et piloter un formulaire UserForm de saisie client | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 457 | `lx2-c1-e1` | `linux` | 1 | `shell` | Reconnaître un chemin absolu | 3 | 8L / 11L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 458 | `lx2-c1-e2` | `linux` | 1 | `shell` | Compter les entrées par type | 3 | 10L / 16L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 459 | `lx2-c1-e3` | `linux` | 1 | `shell` | Assembler un chemin | 3 | 6L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 460 | `lx2-c2-e1` | `linux` | 2 | `shell` | Copier ou déplacer | 3 | 9L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 461 | `lx2-c2-e2` | `linux` | 2 | `shell` | Rechercher par extension | 4 | 8L / 10L | 0/4 | HTTP_503_SANS_PISTON |
| 462 | `lx2-c2-e3` | `linux` | 2 | `shell` | Compter les erreurs d’un journal | 3 | 8L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 463 | `lx2-c3-e1` | `linux` | 3 | `shell` | Décoder une permission | 3 | 6L / 15L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 464 | `lx2-c3-e2` | `linux` | 3 | `shell` | Interroger une permission | 3 | 6L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 465 | `lx2-c3-e3` | `linux` | 3 | `shell` | Vérifier une appartenance | 3 | 6L / 15L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 466 | `lx2-c4-e1` | `linux` | 4 | `shell` | Valider une adresse IPv4 | 3 | 6L / 7L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 467 | `lx2-c4-e2` | `linux` | 4 | `shell` | Classer une adresse privée ou publique | 4 | 6L / 10L | 0/4 | HTTP_503_SANS_PISTON |
| 468 | `lx2-c4-e3` | `linux` | 4 | `shell` | Décoder une cible SSH | 3 | 6L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 469 | `lx2-c5-e1` | `linux` | 5 | `shell` | Additionner une série de valeurs | 3 | 8L / 8L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 470 | `lx2-c5-e2` | `linux` | 5 | `shell` | Trouver le maximum | 5 | 8L / 10L | 0/5 | HTTP_503_SANS_PISTON |
| 471 | `lx2-c5-e3` | `linux` | 5 | `shell` | Classer des fichiers par taille | 3 | 8L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 472 | `lx2-c6-e1` | `linux` | 6 | `shell` | Superviser un service | 3 | 8L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 473 | `lx2-c6-e2` | `linux` | 6 | `shell` | Détecter un processus anormal | 3 | 8L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 474 | `lx2-c6-e3` | `linux` | 6 | `shell` | Vérifier une tâche planifiée | 3 | 8L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 475 | `php2-c1-e1` | `php` | 1 | `php` | Premier objet | 3 | 14L / 20L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 476 | `php2-c1-e2` | `php` | 1 | `php` | Enchaîner les appels | 3 | 11L / 21L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 477 | `php2-c1-e3` | `php` | 1 | `php` | Constructeur qui valide | 3 | 11L / 16L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 478 | `php2-c2-e1` | `php` | 2 | `php` | Propriété privée et setter | 4 | 11L / 22L | 0/4 | HTTP_503_SANS_PISTON |
| 479 | `php2-c2-e2` | `php` | 2 | `php` | Constante de classe | 3 | 10L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 480 | `php2-c2-e3` | `php` | 2 | `php` | Méthode statique | 3 | 8L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 481 | `php2-c3-e1` | `php` | 3 | `php` | Héritage et classe abstraite | 3 | 12L / 20L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 482 | `php2-c3-e2` | `php` | 3 | `php` | Polymorphisme | 3 | 6L / 43L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 483 | `php2-c3-e3` | `php` | 3 | `php` | Implémenter une interface | 3 | 7L / 24L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 484 | `php2-c4-e1` | `php` | 4 | `php` | Réutiliser du code avec un trait | 3 | 6L / 14L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 485 | `php2-c4-e2` | `php` | 4 | `php` | Ranger ses classes dans un namespace | 3 | 6L / 19L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 486 | `php2-c4-e3` | `php` | 4 | `php` | Importer une classe avec un alias | 3 | 12L / 16L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 487 | `php2-c5-e1` | `php` | 5 | `php` | Attraper une exception | 3 | 9L / 16L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 488 | `php2-c5-e2` | `php` | 5 | `php` | Exception personnalisée | 3 | 11L / 18L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 489 | `php2-c5-e3` | `php` | 5 | `php` | Attraper plusieurs types et conclure | 3 | 11L / 16L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 490 | `php2-c6-e1` | `php` | 6 | `php` | Insérer avec une requête préparée | 3 | 7L / 11L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 491 | `php2-c6-e2` | `php` | 6 | `php` | Un dépôt en mémoire | 3 | 16L / 20L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 492 | `php2-c6-e3` | `php` | 6 | `php` | Mini projet : liste de tâches | 3 | 16L / 22L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 493 | `pb2-c1-e1` | `probabilites` | 1 | `[Cas N]` | Probabilité d’un événement | 5 | 28L / 18L | 0/5 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 494 | `pb2-c1-e2` | `probabilites` | 1 | `[Cas N]` | Formule de la réunion | 3 | 21L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 495 | `pb2-c1-e3` | `probabilites` | 1 | `[Question N]` | Le tri des tickets du support informatique | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 496 | `pb2-c2-e1` | `probabilites` | 2 | `[Question N]` | Le séminaire annuel de la PME | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 497 | `pb2-c2-e2` | `probabilites` | 2 | `[Question N]` | Le prélèvement du poste de contrôle qualité | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 498 | `pb2-c2-e3` | `probabilites` | 2 | `[Question N]` | Les mots de passe du Wi-Fi visiteur | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 499 | `pb2-c3-e1` | `probabilites` | 3 | `[Question N]` | La roue de la fête de fin d’année | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 500 | `pb2-c3-e2` | `probabilites` | 3 | `[Question N]` | Le ticket fidélité à gratter | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 501 | `pb2-c3-e3` | `probabilites` | 3 | `[Question N]` | Le serveur et ses interventions quotidiennes | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 502 | `pb2-c4-e1` | `probabilites` | 4 | `[Question N]` | Le questionnaire à choix forcé de l’entretien | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 503 | `pb2-c4-e2` | `probabilites` | 4 | `[Question N]` | Le contrôle des bouteilles sur la chaîne d’embouteillage | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 504 | `pb2-c4-e3` | `probabilites` | 4 | `[Question N]` | Le standard du SAV aux heures de pointe | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 505 | `pb2-c5-e1` | `probabilites` | 5 | `[Question N]` | La navette de l’accueil | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 506 | `pb2-c5-e2` | `probabilites` | 5 | `[Question N]` | La durée de vie des disques durs du serveur | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 507 | `pb2-c5-e3` | `probabilites` | 5 | `[Question N]` | L’enquête de satisfaction client | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 508 | `pb2-c6-e1` | `probabilites` | 6 | `[Question N]` | Le budget publicitaire de l’équipe marketing | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 509 | `pb2-c6-e2` | `probabilites` | 6 | `[Question N]` | Le pesage des colis du centre logistique | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 510 | `pb2-c6-e3` | `probabilites` | 6 | `[Question N]` | Le taux de conversion du site marchand | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 511 | `java2-c1-e1` | `rd_java` | 1 | `java` | Somme de deux entiers | 3 | 12L / 11L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 512 | `java2-c1-e2` | `rd_java` | 1 | `java` | Moyenne d’une série | 3 | 15L / 16L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 513 | `java2-c1-e3` | `rd_java` | 1 | `java` | Conversion Celsius → Fahrenheit | 3 | 12L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 514 | `java2-c2-e1` | `rd_java` | 2 | `java` | Pair ou impair | 3 | 11L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 515 | `java2-c2-e2` | `rd_java` | 2 | `java` | Somme des entiers de 1 à n | 3 | 14L / 14L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 516 | `java2-c2-e3` | `rd_java` | 2 | `java` | Suite de Fibonacci | 3 | 12L / 22L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 517 | `java2-c3-e1` | `rd_java` | 3 | `java` | Maximum d’un tableau | 4 | 15L / 20L | 0/4 | HTTP_503_SANS_PISTON |
| 518 | `java2-c3-e2` | `rd_java` | 3 | `java` | Inverser un tableau | 3 | 16L / 21L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 519 | `java2-c3-e3` | `rd_java` | 3 | `java` | Nombre premier | 4 | 15L / 22L | 0/4 | HTTP_503_SANS_PISTON |
| 520 | `java2-c4-e1` | `rd_java` | 4 | `java` | Classe Rectangle | 3 | 20L / 26L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 521 | `java2-c4-e2` | `rd_java` | 4 | `java` | Classe Point et toString | 3 | 18L / 26L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 522 | `java2-c4-e3` | `rd_java` | 4 | `java` | Classe Personne | 3 | 32L / 37L | 0/3 | ⚠️ **CODE MORT** : Aucun test n’appelle `setAge` (`EXO-E07`) · TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 523 | `java2-c5-e1` | `rd_java` | 5 | `java` | Mots distincts | 3 | 13L / 14L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 524 | `java2-c5-e2` | `rd_java` | 5 | `java` | Formes et polymorphisme | 3 | 25L / 41L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 525 | `java2-c5-e3` | `rd_java` | 5 | `java` | Héritage : Animal et Chien | 3 | 35L / 38L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 526 | `java2-c6-e1` | `rd_java` | 6 | `java` | Division protégée | 3 | 13L / 15L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 527 | `java2-c6-e2` | `rd_java` | 6 | `java` | Conversion d’une saisie | 3 | 12L / 15L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 528 | `java2-c6-e3` | `rd_java` | 6 | `java` | Exception personnalisée | 3 | 32L / 42L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 529 | `ws2-c1-e1` | `rd_winserver` | 1 | `powershell` | Taille totale des sauvegardes | 5 | 9L / 8L | 0/5 | HTTP_503_SANS_PISTON |
| 530 | `ws2-c1-e2` | `rd_winserver` | 1 | `powershell` | Contrôle de la stratégie 3-2-1 | 5 | 7L / 9L | 0/5 | HTTP_503_SANS_PISTON |
| 531 | `ws2-c1-e3` | `rd_winserver` | 1 | `powershell` | Espace restant sur la cible | 5 | 6L / 8L | 0/5 | HTTP_503_SANS_PISTON |
| 532 | `ws2-c2-e1` | `rd_winserver` | 2 | `powershell` | Nœuds encore actifs | 5 | 8L / 11L | 0/5 | HTTP_503_SANS_PISTON |
| 533 | `ws2-c2-e2` | `rd_winserver` | 2 | `powershell` | Charge par serveur | 6 | 6L / 6L | 0/6 | HTTP_503_SANS_PISTON |
| 534 | `ws2-c2-e3` | `rd_winserver` | 2 | `powershell` | Analyse des alertes de supervision | 5 | 9L / 15L | 0/5 | HTTP_503_SANS_PISTON |
| 535 | `ws2-c3-e1` | `rd_winserver` | 3 | `powershell` | Quorum d’un cluster | 5 | 6L / 9L | 0/5 | HTTP_503_SANS_PISTON |
| 536 | `ws2-c3-e2` | `rd_winserver` | 3 | `powershell` | Nœuds actifs d’un cluster | 5 | 9L / 15L | 0/5 | HTTP_503_SANS_PISTON |
| 537 | `ws2-c3-e3` | `rd_winserver` | 3 | `powershell` | Restes de la répartition de charge | 5 | 5L / 8L | 0/5 | HTTP_503_SANS_PISTON |
| 538 | `ws2-c4-e1` | `rd_winserver` | 4 | `powershell` | Suivi des mises à jour | 5 | 9L / 15L | 0/5 | HTTP_503_SANS_PISTON |
| 539 | `ws2-c4-e2` | `rd_winserver` | 4 | `powershell` | Seuil de température CPU | 5 | 5L / 12L | 0/5 | HTTP_503_SANS_PISTON |
| 540 | `ws2-c4-e3` | `rd_winserver` | 4 | `powershell` | Planning de maintenance | 7 | 4L / 10L | 0/7 | HTTP_503_SANS_PISTON |
| 541 | `ws2-c5-e1` | `rd_winserver` | 5 | `powershell` | Type d’hyperviseur | 5 | 6L / 9L | 0/5 | HTTP_503_SANS_PISTON |
| 542 | `ws2-c5-e2` | `rd_winserver` | 5 | `powershell` | Mode réseau d’une VM | 3 | 5L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 543 | `ws2-c5-e3` | `rd_winserver` | 5 | `powershell` | Surallocation de vCPU | 5 | 6L / 11L | 0/5 | HTTP_503_SANS_PISTON |
| 544 | `ws2-c6-e1` | `rd_winserver` | 6 | `powershell` | Durée de vie d’un snapshot | 5 | 5L / 8L | 0/5 | HTTP_503_SANS_PISTON |
| 545 | `ws2-c6-e2` | `rd_winserver` | 6 | `powershell` | Clone complet ou lié | 3 | 6L / 11L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 546 | `ws2-c6-e3` | `rd_winserver` | 6 | `powershell` | Planification de la sauvegarde Veeam | 5 | 9L / 14L | 0/5 | HTTP_503_SANS_PISTON |
| 547 | `vm2-c1-e1` | `admin-vm` | 1 | `powershell` | Total de VM à héberger | 3 | 5L / 6L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 548 | `vm2-c1-e2` | `admin-vm` | 1 | `powershell` | Type d’hyperviseur | 3 | 6L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 549 | `vm2-c1-e3` | `admin-vm` | 1 | `powershell` | Grands types de virtualisation | 3 | 4L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 550 | `vm2-c2-e1` | `admin-vm` | 2 | `powershell` | Prérequis de virtualisation | 5 | 6L / 11L | 0/5 | HTTP_503_SANS_PISTON |
| 551 | `vm2-c2-e2` | `admin-vm` | 2 | `powershell` | Nombre de VM tenables par la RAM | 5 | 5L / 6L | 0/5 | HTTP_503_SANS_PISTON |
| 552 | `vm2-c2-e3` | `admin-vm` | 2 | `powershell` | Pile KVM : rôle des composants | 2 | 4L / 9L | 0/2 | TESTS_FAIBLES(2) · HTTP_503_SANS_PISTON |
| 553 | `vm2-c3-e1` | `admin-vm` | 3 | `powershell` | Surallocation de vCPU | 3 | 5L / 11L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 554 | `vm2-c3-e2` | `admin-vm` | 3 | `powershell` | Phase du cycle de vie | 7 | 4L / 10L | 0/7 | HTTP_503_SANS_PISTON |
| 555 | `vm2-c3-e3` | `admin-vm` | 3 | `powershell` | Capacité utile pour les VM | 3 | 6L / 8L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 556 | `vm2-c4-e1` | `admin-vm` | 4 | `powershell` | LVM en trois notions | 2 | 4L / 9L | 0/2 | TESTS_FAIBLES(2) · HTTP_503_SANS_PISTON |
| 557 | `vm2-c4-e2` | `admin-vm` | 4 | `powershell` | Surveiller l’espace d’un volume | 4 | 5L / 9L | 0/4 | HTTP_503_SANS_PISTON |
| 558 | `vm2-c4-e3` | `admin-vm` | 4 | `powershell` | Stratégie de sauvegarde GFS | 2 | 4L / 9L | 0/2 | TESTS_FAIBLES(2) · HTTP_503_SANS_PISTON |
| 559 | `vm2-c5-e1` | `admin-vm` | 5 | `powershell` | Rôle des briques réseau | 3 | 4L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 560 | `vm2-c5-e2` | `admin-vm` | 5 | `powershell` | Zone d’un VLAN | 3 | 4L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 561 | `vm2-c5-e3` | `admin-vm` | 5 | `powershell` | Flux autorisé entre zones | 6 | 6L / 12L | 0/6 | HTTP_503_SANS_PISTON |
| 562 | `vm2-c6-e1` | `admin-vm` | 6 | `powershell` | Quorum d’un cluster | 4 | 5L / 9L | 0/4 | HTTP_503_SANS_PISTON |
| 563 | `vm2-c6-e2` | `admin-vm` | 6 | `powershell` | Alerte de monitoring | 4 | 5L / 9L | 0/4 | HTTP_503_SANS_PISTON |
| 564 | `vm2-c6-e3` | `admin-vm` | 6 | `powershell` | Gain du dédoublonnage | 4 | 5L / 6L | 0/4 | HTTP_503_SANS_PISTON |
| 565 | `dr2-c1-e1` | `droit` | 1 | `[Question N]` | La livraison en retard de la société TechImport | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 566 | `dr2-c1-e2` | `droit` | 1 | `[Question N]` | La licence de gestion annulée de l'association LireEnLigne | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 567 | `dr2-c1-e3` | `droit` | 1 | `[Question N]` | Le choix du statut de la startup Filament | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 568 | `dr2-c2-e1` | `droit` | 2 | `[Question N]` | Le formulaire d'inscription du site Kiféco | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 569 | `dr2-c2-e2` | `droit` | 2 | `[Question N]` | La fiche d'adhésion du club Athlé Santé | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 570 | `dr2-c2-e3` | `droit` | 2 | `[Question N]` | Le fichier clients de l'imprimeure Mosaïque | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 571 | `dr2-c3-e1` | `droit` | 3 | `[Question N]` | Les enseignements de l'affaire Cambridge Analytica | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 572 | `dr2-c3-e2` | `droit` | 3 | `[Question N]` | La page d'information de la ville de Sokodé | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 573 | `dr2-c3-e3` | `droit` | 3 | `[Question N]` | Le bilan de l'agence Vibration | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 574 | `dr2-c4-e1` | `droit` | 4 | `[Question N]` | La diffamation du compte « VeriteLome » | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 575 | `dr2-c4-e2` | `droit` | 4 | `[Question N]` | La frise chronologique du dossier de Me Adjovi | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 576 | `dr2-c4-e3` | `droit` | 4 | `[Question N]` | Le photographe plagié et les traités de l'OMPI | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 577 | `dr2-c5-e1` | `droit` | 5 | `[Question N]` | Le licenciement de M. Kodjo chez NovaData | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 578 | `dr2-c5-e2` | `droit` | 5 | `[Question N]` | L'amende de la société VegaData | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 579 | `dr2-c5-e3` | `droit` | 5 | `[Question N]` | Les demandes de Mme Tchandana | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 580 | `dr2-c6-e1` | `droit` | 6 | `[Question N]` | Le contrôle de l'IPDCP chez Fluxo Togo | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 581 | `dr2-c6-e2` | `droit` | 6 | `[Question N]` | Le traitement clandestin du laboratoire Biolyo | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 582 | `dr2-c6-e3` | `droit` | 6 | `[Question N]` | Trois dossiers sur le bureau de l'Instance | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 583 | `rx2-c1-e1` | `react` | 1 | `javascript` | Créer un React Element (createElement) | 3 | 8L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 584 | `rx2-c1-e2` | `react` | 1 | `javascript` | Rendu conditionnel JSX | 3 | 7L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 585 | `rx2-c1-e3` | `react` | 1 | `javascript` | Décomposition en arbre de composants | 3 | 9L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 586 | `rx2-c2-e1` | `react` | 2 | `javascript` | Valeurs par défaut des props | 3 | 7L / 7L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 587 | `rx2-c2-e2` | `react` | 2 | `javascript` | Composition et prop children | 3 | 8L / 7L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 588 | `rx2-c2-e3` | `react` | 2 | `javascript` | Déstructuration et filtrage de props | 3 | 7L / 15L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 589 | `rx2-c3-e1` | `react` | 3 | `javascript` | Simulateur du Hook useState | 4 | 8L / 14L | 0/4 | HTTP_503_SANS_PISTON |
| 590 | `rx2-c3-e2` | `react` | 3 | `javascript` | Validation d'input contrôlé (onChange) | 4 | 7L / 13L | 0/4 | HTTP_503_SANS_PISTON |
| 591 | `rx2-c3-e3` | `react` | 3 | `javascript` | Mise à jour immuable d'un tableau d'état | 3 | 9L / 18L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 592 | `rx2-c4-e1` | `react` | 4 | `javascript` | Génération de liste avec la prop key | 3 | 7L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 593 | `rx2-c4-e2` | `react` | 4 | `javascript` | Filtrage dynamique de liste | 3 | 8L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 594 | `rx2-c4-e3` | `react` | 4 | `javascript` | Opérateur court-circuit (&&) | 3 | 8L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 595 | `rx2-c5-e1` | `react` | 5 | `javascript` | Détection de changement de dépendances (useEffect) | 4 | 8L / 20L | 0/4 | HTTP_503_SANS_PISTON |
| 596 | `rx2-c5-e2` | `react` | 5 | `javascript` | Machine d'états d'une requête API | 3 | 8L / 14L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 597 | `rx2-c5-e3` | `react` | 5 | `javascript` | Nettoyage d'effet (Cleanup function) | 3 | 7L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 598 | `rx2-c6-e1` | `react` | 6 | `javascript` | Paramètres de route dynamiques (useParams) | 4 | 8L / 17L | 0/4 | HTTP_503_SANS_PISTON |
| 599 | `rx2-c6-e2` | `react` | 6 | `javascript` | Garde de navigation côté client et composant Navigate | 3 | 7L / 10L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 600 | `rx2-c6-e3` | `react` | 6 | `javascript` | Architecture d'état par Reducer (useReducer) | 3 | 8L / 17L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON |
| 601 | `fl2-c1-e1` | `api-rest-flask` | 1 | `python` | Ligne de requête HTTP | 3 | 4L / 6L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 602 | `fl2-c1-e2` | `api-rest-flask` | 1 | `python` | Extraction de la Query String | 3 | 6L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 603 | `fl2-c1-e3` | `api-rest-flask` | 1 | `python` | Validation des en-têtes HTTP JSON | 4 | 6L / 19L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 604 | `fl2-c2-e1` | `api-rest-flask` | 2 | `python` | Normalisation d’un chemin REST | 3 | 4L / 7L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 605 | `fl2-c2-e2` | `api-rest-flask` | 2 | `python` | Choix du verbe HTTP canonique | 4 | 4L / 14L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 606 | `fl2-c2-e3` | `api-rest-flask` | 2 | `python` | Structure d’URI : Collection vs Ressource | 3 | 4L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 607 | `fl2-c3-e1` | `api-rest-flask` | 3 | `python` | Convertisseurs de route Flask | 3 | 5L / 19L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 608 | `fl2-c3-e2` | `api-rest-flask` | 3 | `python` | Simulateur de dispatch de route | 4 | 5L / 29L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 609 | `fl2-c3-e3` | `api-rest-flask` | 3 | `python` | Filtrage de méthodes HTTP Flask | 3 | 5L / 9L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 610 | `fl2-c4-e1` | `api-rest-flask` | 4 | `python` | Codes d’état HTTP REST | 7 | 4L / 15L | 0/7 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 611 | `fl2-c4-e2` | `api-rest-flask` | 4 | `python` | Payload d’erreur JSON standardisé | 3 | 8L / 14L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 612 | `fl2-c4-e3` | `api-rest-flask` | 4 | `python` | Enveloppe paginée de collection | 3 | 8L / 19L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 613 | `fl2-c5-e1` | `api-rest-flask` | 5 | `python` | Validation des champs obligatoires | 3 | 7L / 12L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 614 | `fl2-c5-e2` | `api-rest-flask` | 5 | `python` | Validation des types JSON | 4 | 7L / 29L | 0/4 | ❌ **SOLUTION BOGUÉE** : `split(":", 1)` au lieu de `rsplit(":", 1)` fausse l’attendu du Test 4 (`meta:tag:str`, `EXO-E07`) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 615 | `fl2-c5-e3` | `api-rest-flask` | 5 | `python` | Filtrage de propriétés (Whitelisting) | 3 | 7L / 8L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 616 | `fl2-c6-e1` | `api-rest-flask` | 6 | `python` | Filtrage de collection en mémoire | 4 | 7L / 21L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 617 | `fl2-c6-e2` | `api-rest-flask` | 6 | `python` | Création avec ID auto-incrémenté | 3 | 7L / 13L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 618 | `fl2-c6-e3` | `api-rest-flask` | 6 | `python` | Gestion des mutations (UPDATE & DELETE) | 3 | 7L / 25L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 619 | `erp2-c1-e1` | `erp-si` | 1 | `[Question N]` | L'inventaire des composantes du SI chez MécaPrécis | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 620 | `erp2-c1-e2` | `erp-si` | 1 | `[Cas N]` | Détection des silos de données | 3 | 18L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 621 | `erp2-c1-e3` | `erp-si` | 1 | `[Cas N]` | Calcul du coût total de possession (TCO) | 3 | 30L / 20L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 622 | `erp2-c2-e1` | `erp-si` | 2 | `[Question N]` | Le circuit de validation des demandes d'achat chez Navalis | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 623 | `erp2-c2-e2` | `erp-si` | 2 | `[Question N]` | Le robot RPA du contrôle de factures de Solivac | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 624 | `erp2-c2-e3` | `erp-si` | 2 | `[Question N]` | Le cycle de vie des commandes du site Marin et Fils | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 625 | `erp2-c3-e1` | `erp-si` | 3 | `[Question N]` | Du spaghetti au bus : les interfaces de la clinique Saint-Paul | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 626 | `erp2-c3-e2` | `erp-si` | 3 | `[Cas N]` | Mappage de message pivot EDI / JSON | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE · FUITE_SYNTAXE_PYTHON |
| 627 | `erp2-c3-e3` | `erp-si` | 3 | `[Cas N]` | Pipeline ETL : Déduplication de flux | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE · FUITE_SYNTAXE_PYTHON |
| 628 | `erp2-c4-e1` | `erp-si` | 4 | `[Question N]` | Le rapprochement à trois voies d'Aquaterre | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 629 | `erp2-c4-e2` | `erp-si` | 4 | `[Question N]` | Remise volume et marge chez SportOuest | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 630 | `erp2-c4-e3` | `erp-si` | 4 | `[Question N]` | Les besoins nets de la table RE-450 chez Boisvert | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 631 | `erp2-c5-e1` | `erp-si` | 5 | `[Question N]` | L'écriture d'achat de la société Brumaire | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 632 | `erp2-c5-e2` | `erp-si` | 5 | `[Question N]` | La valorisation du stock de résine au PMP | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 633 | `erp2-c5-e3` | `erp-si` | 5 | `[Question N]` | La commande économique de lave-linge chez Delmas | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 634 | `erp2-c6-e1` | `erp-si` | 6 | `[Question N]` | SaaS ou on-premise : le choix de la PME Textura | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 635 | `erp2-c6-e2` | `erp-si` | 6 | `[Question N]` | La matrice des risques du projet ERP de Ferrovia | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 636 | `erp2-c6-e3` | `erp-si` | 6 | `[Question N]` | L'urbanisation du SI du groupe Verlaine | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 637 | `ib2-c1-e1` | `ingenierie-besoin` | 1 | `[Question N]` | Besoin ou solution ? Les verbatims du comité EcoRide | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 638 | `ib2-c1-e2` | `ingenierie-besoin` | 1 | `[Question N]` | La matrice Pouvoir/Intérêt de l'état civil de Sokodé | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 639 | `ib2-c1-e3` | `ingenierie-besoin` | 1 | `[Cas N]` | Complétude d’une fiche d’exigence | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 640 | `ib2-c2-e1` | `ingenierie-besoin` | 2 | `[Question N]` | Fonctionnelle ou non fonctionnelle ? Le dossier patient de la clinique Sainte-Marie | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 641 | `ib2-c2-e2` | `ingenierie-besoin` | 2 | `[Question N]` | Mots vagues : la relecture du cahier des charges de LoméBus | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 642 | `ib2-c2-e3` | `ingenierie-besoin` | 2 | `[Question N]` | SMART : l'audit des exigences de performance de TogoCapital | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 643 | `ib2-c3-e1` | `ingenierie-besoin` | 3 | `[Question N]` | Choisir la technique d'élicitation : trois missions du cabinet Agritec | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 644 | `ib2-c3-e2` | `ingenierie-besoin` | 3 | `[Question N]` | Dépouiller le questionnaire des salariés de Novaterra | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 645 | `ib2-c3-e3` | `ingenierie-besoin` | 3 | `[Question N]` | Personas : Abla la comptable et Marc le commercial | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 646 | `ib2-c4-e1` | `ingenierie-besoin` | 4 | `[Question N]` | User stories : le canevas Connextra d'EcoRide | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 647 | `ib2-c4-e2` | `ingenierie-besoin` | 4 | `[Cas N]` | Priorisation MoSCoW d’un Backlog | 3 | 19L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE · FUITE_SYNTAXE_PYTHON |
| 648 | `ib2-c4-e3` | `ingenierie-besoin` | 4 | `[Question N]` | WSJF : chiffrer le coût du retard des fonctionnalités d'EcoRide | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 649 | `ib2-c5-e1` | `ingenierie-besoin` | 5 | `[Question N]` | Codifier les exigences du SRS de TogoCapital | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 650 | `ib2-c5-e2` | `ingenierie-besoin` | 5 | `[Question N]` | L'audit de la matrice de traçabilité du dossier patient | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 651 | `ib2-c5-e3` | `ingenierie-besoin` | 5 | `[Cas N]` | Parseur de critère d’acceptation Gherkin | 3 | 21L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE · FUITE_SYNTAXE_PYTHON |
| 652 | `ib2-c6-e1` | `ingenierie-besoin` | 6 | `[Question N]` | INVEST : deux user stories d'EcoRide passées au crible | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 653 | `ib2-c6-e2` | `ingenierie-besoin` | 6 | `[Question N]` | Analyse d'impact : la demande de changement d'EcoRide | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 654 | `ib2-c6-e3` | `ingenierie-besoin` | 6 | `[Question N]` | Baseline V1.1 : le comparatif des référentiels d'EcoRide | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 655 | `mc2-c1-e1` | `masterclass-apprendre` | 1 | `[Cas N]` | Typologie des mémoires | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 656 | `mc2-c1-e2` | `masterclass-apprendre` | 1 | `[Cas N]` | Simulation arithmétique d’un seuil fictif | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 657 | `mc2-c1-e3` | `masterclass-apprendre` | 1 | `[Cas N]` | Regroupement de chiffres selon une règle fictive | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 658 | `mc2-c2-e1` | `masterclass-apprendre` | 2 | `[Cas N]` | Rappel actif vs Révision passive | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 659 | `mc2-c2-e2` | `masterclass-apprendre` | 2 | `[Cas N]` | Mesure de l’illusion de compétence | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 660 | `mc2-c2-e3` | `masterclass-apprendre` | 2 | `[Cas N]` | Audit de clarté Feynman | 3 | 15L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 661 | `mc2-c3-e1` | `masterclass-apprendre` | 3 | `[Cas N]` | Courbe de l’oubli d’Ebbinghaus | 3 | 15L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 662 | `mc2-c3-e2` | `masterclass-apprendre` | 3 | `[Cas N]` | Simulateur de boîtes de Leitner | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 663 | `mc2-c3-e3` | `masterclass-apprendre` | 3 | `[Cas N]` | Calculateur du facteur d’aisance SM-2 | 3 | 15L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 664 | `mc2-c4-e1` | `masterclass-apprendre` | 4 | `[Cas N]` | Théorie du double codage de Paivio | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 665 | `mc2-c4-e2` | `masterclass-apprendre` | 4 | `[Cas N]` | Aplatisseur de carte mentale (Mind Map) | 3 | 27L / 18L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 666 | `mc2-c4-e3` | `masterclass-apprendre` | 4 | `[Cas N]` | Le Palais de la mémoire (Méthode des Loci) | 3 | 18L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 667 | `mc2-c5-e1` | `masterclass-apprendre` | 5 | `[Cas N]` | Générateur de session entrelacée (Interleaving) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 668 | `mc2-c5-e2` | `masterclass-apprendre` | 5 | `[Cas N]` | Typologie des erreurs cognitives | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 669 | `mc2-c5-e3` | `masterclass-apprendre` | 5 | `[Cas N]` | Calcul d’un taux et classement dans des bandes fictives | 3 | 15L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 670 | `mc2-c6-e1` | `masterclass-apprendre` | 6 | `[Cas N]` | Planificateur de cycles Pomodoro | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 671 | `mc2-c6-e2` | `masterclass-apprendre` | 6 | `[Cas N]` | Indice de calibration métacognitive (Score de Brier) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 672 | `mc2-c6-e3` | `masterclass-apprendre` | 6 | `[Cas N]` | Rétroplanning de révision espacée avant examen | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 673 | `ro2-c1-e1` | `RD-RO` | 1 | `[Cas N]` | Évaluation d'un plan de production : variables, non-négativité & calcul de Z | 3 | 18L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 674 | `ro2-c1-e2` | `RD-RO` | 1 | `[Cas N]` | Faisabilité de contraintes de ressources, marges d'écart & saturation | 3 | 18L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 675 | `ro2-c1-e3` | `RD-RO` | 1 | `[Cas N]` | Sélection de mélange parmi des plans candidats & arbitrage de coût minimal | 3 | 21L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 676 | `ro2-c1-e4` | `RD-RO` | 1 | `[Cas N]` | Modélisation guidée d'un problème concret & contrainte d'égalité | 3 | 18L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 677 | `ro2-c1-e5` | `RD-RO` | 1 | `[Cas N]` | Validation des 4 hypothèses fondamentales & typologie des variables | 3 | 18L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 678 | `ro2-c2-e1` | `RD-RO` | 2 | `[Cas N]` | Conversion en forme standard (Écart & Excès) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 679 | `ro2-c2-e2` | `RD-RO` | 2 | `[Cas N]` | Intersection de deux droites par la règle de Cramer | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 680 | `ro2-c2-e3` | `RD-RO` | 2 | `[Cas N]` | Résolution graphique par évaluation des sommets | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 681 | `ro2-c3-e1` | `RD-RO` | 3 | `[Cas N]` | Critère de Dantzig (Choix de la variable entrante) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 682 | `ro2-c3-e2` | `RD-RO` | 3 | `[Cas N]` | Règle du ratio minimum & variable sortante | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 683 | `ro2-c3-e3` | `RD-RO` | 3 | `[Cas N]` | Opération de pivotage de Gauss-Jordan | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 684 | `ro2-c4-e1` | `RD-RO` | 4 | `[Cas N]` | Construction du problème Dual canonique | 3 | 15L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 685 | `ro2-c4-e2` | `RD-RO` | 4 | `[Cas N]` | Théorème fort de la dualité & Gap de dualité | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 686 | `ro2-c4-e3` | `RD-RO` | 4 | `[Cas N]` | Théorème des écarts complémentaires (Slackness) | 3 | 15L / 12L | 0/3 | TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 687 | `ro2-c5-e1` | `RD-RO` | 5 | `[Cas N]` | Méthode du Coin Nord-Ouest (Transport) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 688 | `ro2-c5-e2` | `RD-RO` | 5 | `[Cas N]` | Méthode du Moindre Coût (Transport économique) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 689 | `ro2-c5-e3` | `RD-RO` | 5 | `[Cas N]` | Algorithme Hongrois (Affectation minimale) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 690 | `ro2-c6-e1` | `RD-RO` | 6 | `[Cas N]` | Dates au plus tôt (Forward Pass PERT/CPM) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 691 | `ro2-c6-e2` | `RD-RO` | 6 | `[Cas N]` | Marges totales & Chemin critique | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 692 | `ro2-c6-e3` | `RD-RO` | 6 | `[Cas N]` | Goulot d’étranglement de Ford-Fulkerson | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 693 | `asm2-c1-e1` | `assembleur` | 1 | `[Cas N]` | Masquage binaire & opérations logiques (AND, OR, XOR) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 694 | `asm2-c1-e2` | `assembleur` | 1 | `[Cas N]` | Décodage du Complément à 2 (8 bits & 16 bits) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 695 | `asm2-c1-e3` | `assembleur` | 1 | `[Cas N]` | Décalages logiques & arithmétiques (SHL, SHR, SAR) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 696 | `asm2-c2-e1` | `assembleur` | 2 | `[Cas N]` | Décomposition des sous-registres x86_64 (RAX, EAX, AX, AH, AL) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE · FUITE_SYNTAXE_PYTHON |
| 697 | `asm2-c2-e2` | `assembleur` | 2 | `[Cas N]` | Simulateur d’ALU 8 bits & Drapeaux d’état (ZF, CF, SF) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 698 | `asm2-c2-e3` | `assembleur` | 2 | `[Cas N]` | Détection du débordement signé (Overflow Flag OF) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 699 | `asm2-c3-e1` | `assembleur` | 3 | `[Cas N]` | Configuration des broches GPIO AVR (DDRB & PORTB) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 700 | `asm2-c3-e2` | `assembleur` | 3 | `[Cas N]` | Gestion de l’Endianness (Little-Endian vs Big-Endian) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 701 | `asm2-c3-e3` | `assembleur` | 3 | `[Cas N]` | Calcul d’adresse physique en mode réel x86 (Segment:Offset) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 702 | `asm2-c4-e1` | `assembleur` | 4 | `[Cas N]` | Décodeur de directives de données NASM (db, dw, dd, dq) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 703 | `asm2-c4-e2` | `assembleur` | 4 | `[Cas N]` | Résolution d’adresses virtuelles de sections ELF | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 704 | `asm2-c4-e3` | `assembleur` | 4 | `[Cas N]` | Alignement mémoire & calcul de Padding (Directive ALIGN) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 705 | `asm2-c5-e1` | `assembleur` | 5 | `[Cas N]` | Simulateur d’instructions MOV entre registres | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE · CORRUPTION_LEXICALE |
| 706 | `asm2-c5-e2` | `assembleur` | 5 | `[Cas N]` | Calcul d’adresse effective LEA (Base + Index * Scale + Disp) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 707 | `asm2-c5-e3` | `assembleur` | 5 | `[Cas N]` | Exécuteur d’opérations arithmétiques x86 (ADD, SUB, INC, DEC, NEG, XOR) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 708 | `asm2-c6-e1` | `assembleur` | 6 | `[Cas N]` | Simulateur de pile x86 (PUSH & POP avec pointeur ESP) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 709 | `asm2-c6-e2` | `assembleur` | 6 | `[Cas N]` | Évaluateur de sauts conditionnels x86 (CMP & Jcc) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 710 | `asm2-c6-e3` | `assembleur` | 6 | `[Cas N]` | Modélisateur de cadre de pile (Stack Frame cdecl) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 711 | `cs2-c1-e1` | `Cyber securite B2` | 1 | `[Cas N]` | Évaluation quantitative du niveau de risque informatique | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 712 | `cs2-c1-e2` | `Cyber securite B2` | 1 | `[Cas N]` | Classification d’incidents selon la triade CIA | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 713 | `cs2-c1-e3` | `Cyber securite B2` | 1 | `[Cas N]` | Contrôles ciblés des mots de passe selon le NIST | 7 | 31L / 23L | 0/7 | OPACITE_EX0_MASQUE |
| 714 | `cs2-c2-e1` | `Cyber securite B2` | 2 | `[Cas N]` | Chiffrement symétrique par masque jetable XOR (Vernam) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 715 | `cs2-c2-e2` | `Cyber securite B2` | 2 | `[Cas N]` | Comparaison SHA-256 et fiabilité de la référence | 6 | 27L / 20L | 0/6 | OPACITE_EX0_MASQUE · CALCUL_IMPOSSIBLE_MAIN |
| 716 | `cs2-c2-e3` | `Cyber securite B2` | 2 | `[Cas N]` | Vérification de signature numérique asymétrique RSA | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE · CALCUL_IMPOSSIBLE_MAIN |
| 717 | `cs2-c3-e1` | `Cyber securite B2` | 3 | `[Cas N]` | Moteur de filtrage de paquets de pare-feu stateless (First-Match) | 4 | 23L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 718 | `cs2-c3-e2` | `Cyber securite B2` | 3 | `[Cas N]` | Audit de rapport de scan Nmap et détection de services en clair | 4 | 19L / 17L | 0/4 | OPACITE_EX0_MASQUE |
| 719 | `cs2-c3-e3` | `Cyber securite B2` | 3 | `[Cas N]` | Détecteur d’attaque par empoisonnement de table ARP (ARP Poisoning) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 720 | `cs2-c4-e1` | `Cyber securite B2` | 4 | `[Cas N]` | Détecteur de motifs d’injection SQL (SQLi) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 721 | `cs2-c4-e2` | `Cyber securite B2` | 4 | `[Cas N]` | Encodage pédagogique de texte HTML | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 722 | `cs2-c4-e3` | `Cyber securite B2` | 4 | `[Cas N]` | Contrôleur d’accès contre les failles IDOR (Broken Object Level Auth) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 723 | `cs2-c5-e1` | `Cyber securite B2` | 5 | `[Cas N]` | Dérivation itérative de mot de passe avec sel (Key Stretching) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE · CALCUL_IMPOSSIBLE_MAIN |
| 724 | `cs2-c5-e2` | `Cyber securite B2` | 5 | `[Cas N]` | Validateur de jeton JWT et détection de faille alg=none | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 725 | `cs2-c5-e3` | `Cyber securite B2` | 5 | `[Cas N]` | Moteur de contrôle d’accès basé sur les rôles (RBAC) | 4 | 27L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 726 | `cs2-c6-e1` | `Cyber securite B2` | 6 | `[Cas N]` | Moteur de détection de signature NIDS (Format Snort simplifié) | 4 | 23L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 727 | `cs2-c6-e2` | `Cyber securite B2` | 6 | `[Cas N]` | Détection d’attaque par force brute dans les journaux d’événements | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 728 | `cs2-c6-e3` | `Cyber securite B2` | 6 | `[Cas N]` | Analyseur de compromission et corrélation d’IoC (Hashes malveillants) | 4 | 23L / 15L | 0/4 | OPACITE_EX0_MASQUE |
| 729 | `sql2-c1-e1` | `sql` | 1 | `sql` | Création de table avec contraintes PRIMARY KEY, UNIQUE et CHECK | 5 | 2L / 6L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 730 | `sql2-c1-e2` | `sql` | 1 | `sql` | Clé étrangère et intégrité référentielle (FOREIGN KEY) | 6 | 2L / 6L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 731 | `sql2-c1-e3` | `sql` | 1 | `sql` | Clé primaire composite sur une table associative | 5 | 2L / 7L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 732 | `sql2-c2-e1` | `sql` | 2 | `sql` | Normalisation de texte avec UPPER et LENGTH | 5 | 2L / 2L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 733 | `sql2-c2-e2` | `sql` | 2 | `sql` | Gestion des valeurs nulles avec COALESCE | 4 | 2L / 2L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 734 | `sql2-c2-e3` | `sql` | 2 | `sql` | Calcul financier arrondi avec ROUND | 5 | 2L / 2L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 735 | `sql2-c3-e1` | `sql` | 3 | `sql` | Classification conditionnelle avec CASE WHEN ... THEN ... ELSE ... END | 5 | 2L / 2L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 736 | `sql2-c3-e2` | `sql` | 3 | `sql` | Sous-requête scalaire : filtrer au-dessus de la moyenne globale | 4 | 2L / 2L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 737 | `sql2-c3-e3` | `sql` | 3 | `sql` | Détecter l’absence de correspondance avec NOT EXISTS | 4 | 2L / 2L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 738 | `sql2-c4-e1` | `sql` | 4 | `sql` | Classement par partition avec RANK() OVER | 3 | 2L / 2L | 0/3 | TESTS_FAIBLES(3) |
| 739 | `sql2-c4-e2` | `sql` | 4 | `sql` | Cumul glissant avec SUM() OVER (ORDER BY ...) | 5 | 2L / 2L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 740 | `sql2-c4-e3` | `sql` | 4 | `sql` | Expression de table commune (CTE WITH ... AS) | 5 | 2L / 7L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 741 | `sql2-c5-e1` | `sql` | 5 | `sql` | Virement bancaire atomique entre deux comptes | 3 | 2L / 3L | 0/3 | TESTS_FAIBLES(3) |
| 742 | `sql2-c5-e2` | `sql` | 5 | `sql` | Validation atomique d’une commande et décrémentation de stock | 3 | 2L / 3L | 0/3 | TESTS_FAIBLES(3) |
| 743 | `sql2-c5-e3` | `sql` | 5 | `sql` | Audit de cohérence comptable (Écriture débit / crédit équilibrée) | 4 | 2L / 2L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 744 | `sql2-c6-e1` | `sql` | 6 | `sql` | Créer une vue relationnelle (CREATE VIEW) | 4 | 2L / 3L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 745 | `sql2-c6-e2` | `sql` | 6 | `sql` | Déclencheur d’audit automatique (CREATE TRIGGER AFTER UPDATE) | 5 | 2L / 7L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 746 | `sql2-c6-e3` | `sql` | 6 | `sql` | Créer un index composite pour accélérer les recherches (CREATE INDEX) | 5 | 2L / 3L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 747 | `csb2-c1-e1` | `csharp` | 1 | `csharp` | Détecteur de Boxing/Unboxing et allocation Stack vs Heap | 6 | 12L / 34L | 0/6 | HTTP_503_SANS_PISTON |
| 748 | `csb2-c1-e2` | `csharp` | 1 | `csharp` | Passage d'arguments par valeur, référence (ref) et sortie (out) | 7 | 12L / 144L | 0/7 | ❌ **DÉTOURNEMENT POO** : 144 lignes / 5 511 car. de parseur récursif STDIN pour un exercice sur `ref`/`out` (`EXO-E07`) · SOLUTION_HYPERTROPHIEE_FAKE_POO · HTTP_503_SANS_PISTON |
| 749 | `csb2-c1-e3` | `csharp` | 1 | `csharp` | Moteur de Pattern Matching et Switch Expressions C# | 6 | 12L / 44L | 0/6 | HTTP_503_SANS_PISTON |
| 750 | `csb2-c2-e1` | `csharp` | 2 | `csharp` | Propriétés auto-implémentées et validation get / set | 6 | 12L / 39L | 0/6 | HTTP_503_SANS_PISTON |
| 751 | `csb2-c2-e2` | `csharp` | 2 | `csharp` | Chaînage de constructeurs C# avec constructeur primaire et : this() | 7 | 12L / 32L | 0/7 | HTTP_503_SANS_PISTON |
| 752 | `csb2-c2-e3` | `csharp` | 2 | `csharp` | Records C# 9+ et mutabilité non destructive (with) | 5 | 12L / 53L | 0/5 | HTTP_503_SANS_PISTON |
| 753 | `csb2-c3-e1` | `csharp` | 3 | `csharp` | Polymorphisme dynamique (virtual/override) vs masquage (new) | 6 | 12L / 30L | 0/6 | HTTP_503_SANS_PISTON |
| 754 | `csb2-c3-e2` | `csharp` | 3 | `csharp` | Implémentation explicite d'interfaces multiples homonymes | 7 | 12L / 20L | 0/7 | HTTP_503_SANS_PISTON |
| 755 | `csb2-c3-e3` | `csharp` | 3 | `csharp` | Classes abstraites et patron de conception Template Method | 7 | 12L / 23L | 0/7 | HTTP_503_SANS_PISTON |
| 756 | `csb2-c4-e1` | `csharp` | 4 | `csharp` | Collections génériques C# et recherche sécurisée TryGetValue | 6 | 12L / 40L | 0/6 | HTTP_503_SANS_PISTON |
| 757 | `csb2-c4-e2` | `csharp` | 4 | `csharp` | Gestion des exceptions avec filtres catch ... when | 7 | 12L / 27L | 0/7 | HTTP_503_SANS_PISTON |
| 758 | `csb2-c4-e3` | `csharp` | 4 | `csharp` | Validateur de contraintes génériques (where T : ...) | 7 | 12L / 29L | 0/7 | HTTP_503_SANS_PISTON |
| 759 | `csb2-c5-e1` | `csharp` | 5 | `csharp` | Moteur LINQ de base : Where, Select, OrderBy et exécution différée | 6 | 12L / 30L | 0/6 | HTTP_503_SANS_PISTON |
| 760 | `csb2-c5-e2` | `csharp` | 5 | `csharp` | Pipeline LINQ de regroupement GroupBy et agrégations | 6 | 12L / 27L | 0/6 | HTTP_503_SANS_PISTON |
| 761 | `csb2-c5-e3` | `csharp` | 5 | `csharp` | Système Événementiel C# (event Action<string>, +=, -= multicast) | 6 | 12L / 31L | 0/6 | HTTP_503_SANS_PISTON |
| 762 | `csb2-c6-e1` | `csharp` | 6 | `csharp` | Simulateur de Machine à États Async/Await (TAP Pattern) | 7 | 12L / 28L | 0/7 | HTTP_503_SANS_PISTON |
| 763 | `csb2-c6-e2` | `csharp` | 6 | `csharp` | Orchestrateur concurrent avec Task.WhenAll et AggregateException | 5 | 12L / 31L | 0/5 | HTTP_503_SANS_PISTON |
| 764 | `csb2-c6-e3` | `csharp` | 6 | `csharp` | Gestion déterministe des ressources non managées (IDisposable et using) | 5 | 12L / 25L | 0/5 | HTTP_503_SANS_PISTON |
| 765 | `na2-c1-e1` | `ccna` | 1 | `[Question N]` | La capture Wireshark du poste de comptabilité | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 766 | `na2-c1-e2` | `ccna` | 1 | `[Question N]` | L'encapsulation de la session SSH du technicien | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 767 | `na2-c1-e3` | `ccna` | 1 | `[Question N]` | Le diagnostic ARP du lundi matin chez BatiPlus | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 768 | `na2-c2-e1` | `ccna` | 2 | `[Question N]` | Le plan d'adressage de l'imprimerie QuadriColor | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 769 | `na2-c2-e2` | `ccna` | 2 | `[Question N]` | L'analyse du sous-réseau commercial d'AutoVermeil | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 770 | `na2-c2-e3` | `ccna` | 2 | `[Question N]` | Le découpage VLSM du siège de TransGaz | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 771 | `na2-c3-e1` | `ccna` | 3 | `[Question N]` | La table CAM du commutateur de la mairie de Bonneval | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 772 | `na2-c3-e2` | `ccna` | 3 | `[Question N]` | L'élection du root bridge du lycée Victor-Hugo | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 773 | `na2-c3-e3` | `ccna` | 3 | `[Question N]` | La liaison redondante de la radio OndeNord | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 774 | `na2-c4-e1` | `ccna` | 4 | `[Question N]` | La première session console du routeur de l'agence Crédilienne | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 775 | `na2-c4-e2` | `ccna` | 4 | `[Cas N]` | Audit et durcissement de configuration Cisco IOS | 4 | 36L / 39L | 0/4 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 776 | `na2-c4-e3` | `ccna` | 4 | `[Question N]` | Le diagnostic des interfaces de la succursale du Crédilienne | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 777 | `na2-c5-e1` | `ccna` | 5 | `[Question N]` | La table de routage du routeur du siège de Verger&Co | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 778 | `na2-c5-e2` | `ccna` | 5 | `[Question N]` | L'aiguillage des paquets par plus long préfixe chez BreizhNet | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 779 | `na2-c5-e3` | `ccna` | 5 | `[Question N]` | Les routes statiques entre le siège et la succursale de MeublesDomus | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 780 | `na2-c6-e1` | `ccna` | 6 | `[Question N]` | Le plan VLAN du bâtiment administratif de Val-de-Loire | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 781 | `na2-c6-e2` | `ccna` | 6 | `[Question N]` | Le router-on-a-stick de la PME Novatek | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 782 | `na2-c6-e3` | `ccna` | 6 | `[Question N]` | Le trunk dysfonctionnel de l'hôtel BeauRivage | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 783 | `um2-c1-e1` | `uml` | 1 | `[Question N]` | Le choix des diagrammes pour la médiathèque de Brivelle | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 784 | `um2-c1-e2` | `uml` | 1 | `[Question N]` | Les contraintes OCL de la banque en ligne du Crédit Lumière | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 785 | `um2-c1-e3` | `uml` | 1 | `[Question N]` | L'architecture Entity-Control-Boundary de la boutique Pêche & Mer | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 786 | `um2-c2-e1` | `uml` | 2 | `[Question N]` | La réservation de trains sur le réseau Vertigo | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 787 | `um2-c2-e2` | `uml` | 2 | `[Question N]` | Les acteurs du carnet de notes du lycée Ampère | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 788 | `um2-c2-e3` | `uml` | 2 | `[Question N]` | L'audit des cas d'utilisation de la billetterie du stade Éclat | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 789 | `um2-c3-e1` | `uml` | 3 | `[Question N]` | La classe Adhérent de la médiathèque de Clavières | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 790 | `um2-c3-e2` | `uml` | 3 | `[Question N]` | Les multiplicités de l'agence immobilière Toit & Clef | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 791 | `um2-c3-e3` | `uml` | 3 | `[Question N]` | Composition et agrégation dans la plateforme Melodix | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 792 | `um2-c4-e1` | `uml` | 4 | `[Question N]` | Le diagramme de séquence du badgage de bus à Héricourt | 6 | 23L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 793 | `um2-c4-e2` | `uml` | 4 | `[Question N]` | Les fragments combinés du distributeur de la banque Aurore | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 794 | `um2-c4-e3` | `uml` | 4 | `[Question N]` | L'équilibrage des appels de la commande de Fleurs d'Avril | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 795 | `um2-c5-e1` | `uml` | 5 | `[Question N]` | Le tri des dossiers du péri-scolaire de Vellecomte | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 796 | `um2-c5-e2` | `uml` | 5 | `[Question N]` | Le service en parallèle du restaurant Le Bocage d'Argent | 6 | 23L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 797 | `um2-c5-e3` | `uml` | 5 | `[Question N]` | Les couloirs de traitement des sinistres de l'assureur Sécuria | 6 | 23L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 798 | `um2-c6-e1` | `uml` | 6 | `[Question N]` | La machine à états de la barrière du parking Silo 4 | 6 | 23L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 799 | `um2-c6-e2` | `uml` | 6 | `[Question N]` | Les interfaces des composants du poste de péage du Soleil | 6 | 23L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 800 | `um2-c6-e3` | `uml` | 6 | `[Question N]` | Le déploiement de la plateforme de visioconférence Claravox | 6 | 23L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 801 | `ux2-c1-e1` | `uiux` | 1 | `[Cas N]` | Classificateur de livrables et activités UI vs UX | 4 | 27L / 25L | 0/4 | OPACITE_EX0_MASQUE |
| 802 | `ux2-c1-e2` | `uiux` | 1 | `[Cas N]` | Calculateur de phases du Double Diamant | 4 | 28L / 27L | 0/4 | OPACITE_EX0_MASQUE |
| 803 | `ux2-c1-e3` | `uiux` | 1 | `[Cas N]` | Validateur de patterns d’interface (Loi de Jakob) | 4 | 27L / 25L | 0/4 | OPACITE_EX0_MASQUE |
| 804 | `ux2-c2-e1` | `uiux` | 2 | `[Cas N]` | Générateur et validateur de Persona | 4 | 28L / 21L | 0/4 | OPACITE_EX0_MASQUE |
| 805 | `ux2-c2-e2` | `uiux` | 2 | `[Cas N]` | Calculateur d’indice sur un Parcours Utilisateur | 4 | 19L / 30L | 0/4 | OPACITE_EX0_MASQUE |
| 806 | `ux2-c2-e3` | `uiux` | 2 | `[Cas N]` | Analyseur de tri de cartes (Card Sorting) | 4 | 31L / 17L | 0/4 | OPACITE_EX0_MASQUE |
| 807 | `ux2-c3-e1` | `uiux` | 3 | `[Cas N]` | Calculateur d’indice de difficulté (Loi de Fitts) | 4 | 22L / 19L | 0/4 | OPACITE_EX0_MASQUE · FUITE_SYNTAXE_PYTHON · CALCUL_IMPOSSIBLE_MAIN |
| 808 | `ux2-c3-e2` | `uiux` | 3 | `[Cas N]` | Simulateur de temps de décision (Loi de Hick-Hyman) | 4 | 22L / 20L | 0/4 | OPACITE_EX0_MASQUE · FUITE_SYNTAXE_PYTHON · CALCUL_IMPOSSIBLE_MAIN |
| 809 | `ux2-c3-e3` | `uiux` | 3 | `[Cas N]` | Évaluateur d’heuristiques de Nielsen sur des anomalies UI | 4 | 25L / 23L | 0/4 | OPACITE_EX0_MASQUE |
| 810 | `ux2-c4-e1` | `uiux` | 4 | `[Cas N]` | Validateur de dimensions sur Grille 8pt | 4 | 30L / 29L | 0/4 | OPACITE_EX0_MASQUE |
| 811 | `ux2-c4-e2` | `uiux` | 4 | `[Cas N]` | Classificateur Atomic Design de Brad Frost | 4 | 28L / 28L | 0/4 | OPACITE_EX0_MASQUE |
| 812 | `ux2-c4-e3` | `uiux` | 4 | `[Cas N]` | Générateur d’échelle typographique modulaire | 4 | 19L / 45L | 0/4 | OPACITE_EX0_MASQUE |
| 813 | `ux2-c5-e1` | `uiux` | 5 | `[Cas N]` | Détecteur de Breakpoint et adaptateur de disposition | 4 | 24L / 27L | 0/4 | ❌ **INSOLUBLE P0** : Le starter omet `# Données : 639` exigé par `cas:1` (`EXO-E06`) · OPACITE_EX0_MASQUE |
| 814 | `ux2-c5-e2` | `uiux` | 5 | `[Cas N]` | Audit de dimension des cibles tactiles (Touch Target) | 4 | 21L / 19L | 0/4 | ❌ **ABSURDE** : Exige littéralement `"-0px largeur"` / `"-0px hauteur"` au seuil (`EXO-E07`) · OPACITE_EX0_MASQUE |
| 815 | `ux2-c5-e3` | `uiux` | 5 | `[Cas N]` | Analyseur de zone du pouce mobile (Thumb Zone) | 4 | 26L / 24L | 0/4 | OPACITE_EX0_MASQUE |
| 816 | `ux2-c6-e1` | `uiux` | 6 | `[Cas N]` | Calculateur de contraste colorimétrique formel WCAG 2.1 | 4 | 20L / 18L | 0/4 | ❌ **CONTRADICTOIRE & INFAISABLE** : Linéarisation sRGB `** 2.4` à la main + Cas 4 dit `4.54:1`/`7.12:1` mais attend `7.00:1`/`12.63:1` (`EXO-E04`) · OPACITE_EX0_MASQUE · FUITE_SYNTAXE_PYTHON · CALCUL_IMPOSSIBLE_MAIN |
| 817 | `ux2-c6-e2` | `uiux` | 6 | `[Cas N]` | Validateur d’attributs sémantiques et textes alternatifs | 4 | 23L / 23L | 0/4 | OPACITE_EX0_MASQUE |
| 818 | `ux2-c6-e3` | `uiux` | 6 | `[Cas N]` | Vérificateur d’ordre de tabulation (tabindex) | 4 | 25L / 29L | 0/4 | OPACITE_EX0_MASQUE |
| 819 | `dk2-c1-e1` | `docker` | 1 | `shell` | Analyseur de primitives d’isolation Linux (Namespaces vs Cgroups) | 7 | 6L / 22L | 0/7 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 820 | `dk2-c1-e2` | `docker` | 1 | `shell` | Comparateur d’empreinte mémoire et stockage : VM vs Conteneur | 7 | 6L / 66L | 0/7 | ❌ **DISPROPORTION AWK** : Entier $> 2^{53}$ (`9007199254740995`) imposant 45 lignes d’addition BigInt chaîne par chaîne en AWK (`EXO-E07`) · PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 821 | `dk2-c1-e3` | `docker` | 1 | `shell` | Inspecteur des composants de l’architecture Docker (Daemon, Containerd, Runc) | 6 | 6L / 20L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 822 | `dk2-c2-e1` | `docker` | 2 | `shell` | Calculateur de taille d’image et déduplication des Layers (OverlayFS) | 7 | 6L / 21L | 0/7 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 823 | `dk2-c2-e2` | `docker` | 2 | `shell` | Parseur canonique de références d’images et de tags | 6 | 6L / 26L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 824 | `dk2-c2-e3` | `docker` | 2 | `shell` | Simulateur de stratégie Copy-On-Write (CoW) et couche conteneur | 5 | 6L / 39L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 825 | `dk2-c3-e1` | `docker` | 3 | `shell` | Validateur et linter de bonnes pratiques Dockerfile | 7 | 6L / 45L | 0/7 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 826 | `dk2-c3-e2` | `docker` | 3 | `shell` | Distributeur de commandes CMD vs ENTRYPOINT | 5 | 6L / 28L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 827 | `dk2-c3-e3` | `docker` | 3 | `shell` | Optimiseur de cache et build Multi-Stage | 6 | 6L / 22L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 828 | `dk2-c4-e1` | `docker` | 4 | `shell` | Gestionnaire d’états du cycle de vie d’un conteneur | 5 | 6L / 27L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 829 | `dk2-c4-e2` | `docker` | 4 | `shell` | Simulateur de redirection de ports (Port Mapping NAT) et conflits | 5 | 6L / 25L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 830 | `dk2-c4-e3` | `docker` | 4 | `shell` | Audit de persistance des données : Volumes nommés vs Bind Mounts vs Tmpfs | 5 | 6L / 40L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 831 | `dk2-c5-e1` | `docker` | 5 | `shell` | Parseur et validateur de services Docker Compose | 6 | 6L / 21L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 832 | `dk2-c5-e2` | `docker` | 5 | `shell` | Résolveur d’ordre de démarrage par graphe de dépendances (depends_on) | 7 | 6L / 34L | 0/7 | ❌ **DISPROPORTION AWK** : Tri topologique de Kahn avec détection de cycles en AWK (`EXO-E07`) · PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 833 | `dk2-c5-e3` | `docker` | 5 | `shell` | Interprète de variables d’environnement et fichiers .env dans Compose | 6 | 6L / 27L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 834 | `dk2-c6-e1` | `docker` | 6 | `shell` | Auditeur de privilèges root et directive USER | 6 | 6L / 18L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 835 | `dk2-c6-e2` | `docker` | 6 | `shell` | Calculateur de quotas cgroups (CPU & Mémoire) | 6 | 6L / 27L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 836 | `dk2-c6-e3` | `docker` | 6 | `shell` | Simulateur de politique de redémarrage (Restart Policy) | 5 | 6L / 20L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 837 | `ig2-c1-e1` | `infographie` | 1 | `[Question N]` | La charte graphique de la Brasserie du Vieux Port | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 838 | `ig2-c1-e2` | `infographie` | 1 | `[Question N]` | L'affiche A4 du Festival des Lumières | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 839 | `ig2-c1-e3` | `infographie` | 1 | `[Question N]` | Les formats d'images du site du traiteur Marcel | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 840 | `ig2-c2-e1` | `infographie` | 2 | `[Question N]` | Le visuel de couverture du fanzine | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 841 | `ig2-c2-e2` | `infographie` | 2 | `[Question N]` | L'arche du logo de La Rotonde | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 842 | `ig2-c2-e3` | `infographie` | 2 | `[Question N]` | L'étalonnage des photos du mariage | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 843 | `ig2-c3-e1` | `infographie` | 3 | `[Question N]` | Les textures du jeu mobile Champignons | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 844 | `ig2-c3-e2` | `infographie` | 3 | `[Question N]` | L'atlas de sprites du jeu Escalade | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 845 | `ig2-c3-e3` | `infographie` | 3 | `[Question N]` | La normal map du casque de moto | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 846 | `ig2-c4-e1` | `infographie` | 4 | `[Cas N]` | Calculateur de normale d’un triangle 3D (Produit vectoriel) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 847 | `ig2-c4-e2` | `infographie` | 4 | `[Question N]` | Le lampadaire du quartier virtuel | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 848 | `ig2-c4-e3` | `infographie` | 4 | `[Question N]` | Les LOD du château médiéval | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 849 | `ig2-c5-e1` | `infographie` | 5 | `[Question N]` | L'éclairage du stand de céramiques | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 850 | `ig2-c5-e2` | `infographie` | 5 | `[Question N]` | Le reflet spéculaire de la carrosserie | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 851 | `ig2-c5-e3` | `infographie` | 5 | `[Question N]` | L'audit PBR du boîtier de montre | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 852 | `ig2-c6-e1` | `infographie` | 6 | `[Question N]` | Le budget VRAM du jeu Ruines | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 853 | `ig2-c6-e2` | `infographie` | 6 | `[Question N]` | Les draw calls du marché médiéval | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 854 | `ig2-c6-e3` | `infographie` | 6 | `[Question N]` | La chaîne de mipmaps du terrain | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 855 | `al3-c1-e1` | `b3-algo` | 1 | `python` | Calculateur d’ordres de grandeur et notations asymptotiques (Grand O) | 4 | 7L / 30L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 856 | `al3-c1-e2` | `b3-algo` | 1 | `python` | Résolveur du Théorème Maître (Master Theorem) | 4 | 7L / 36L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 857 | `al3-c1-e3` | `b3-algo` | 1 | `python` | Traceur de pile récursive et détection de Stack Overflow | 3 | 6L / 36L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 858 | `al3-c2-e1` | `b3-algo` | 2 | `python` | Validateur de propriété d’Arbre Binaire de Recherche (ABR) | 4 | 6L / 53L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 859 | `al3-c2-e2` | `b3-algo` | 2 | `python` | Insertion et recherche dans un ABR | 3 | 6L / 55L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 860 | `al3-c2-e3` | `b3-algo` | 2 | `python` | Suppression de nœud dans un ABR (3 cas de figure) | 3 | 6L / 93L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 861 | `al3-c3-e1` | `b3-algo` | 3 | `python` | Validateur de propriété de Tas-Max (Max-Heap) | 4 | 6L / 33L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 862 | `al3-c3-e2` | `b3-algo` | 3 | `python` | Entassement et file de priorité (Sift-Up et Sift-Down) | 3 | 6L / 70L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 863 | `al3-c3-e3` | `b3-algo` | 3 | `python` | Tri par tas in-place (Heapsort) et comptage des échanges | 3 | 6L / 49L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 864 | `al3-c4-e1` | `b3-algo` | 4 | `python` | Représentation de graphe et calcul des degrés | 4 | 6L / 53L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 865 | `al3-c4-e2` | `b3-algo` | 4 | `python` | Parcours en largeur (BFS) et distance minimale | 3 | 6L / 61L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 866 | `al3-c4-e3` | `b3-algo` | 4 | `python` | Arbre couvrant minimal (MST) de Kruskal et Union-Find | 3 | 6L / 66L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 867 | `al3-c5-e1` | `b3-algo` | 5 | `python` | Relâchement d’arc (Edge Relaxation) | 3 | 6L / 43L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 868 | `al3-c5-e2` | `b3-algo` | 5 | `python` | Algorithme complet de Dijkstra avec file de priorité | 3 | 6L / 65L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 869 | `al3-c5-e3` | `b3-algo` | 5 | `python` | Détection de poids négatifs et de cycles absorbants | 4 | 6L / 49L | 0/4 | HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 870 | `al3-c6-e1` | `b3-algo` | 6 | `python` | Mémoïsation et tabulation : le problème de l’escalier | 3 | 6L / 24L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 871 | `al3-c6-e2` | `b3-algo` | 6 | `python` | Sac à dos 0/1 (0/1 Knapsack) et reconstruction optimale | 3 | 6L / 47L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 872 | `al3-c6-e3` | `b3-algo` | 6 | `python` | Plus Longue Sous-Séquence Commune (LCS) | 3 | 6L / 44L | 0/3 | TESTS_FAIBLES(3) · HTTP_503_SANS_PISTON · SKULPT_NAVIGATEUR_FRAGILE |
| 873 | `cc3-c1-e1` | `b3-cloud-computing` | 1 | `[Cas N]` | Classificateur de modèles de service (IaaS, PaaS, SaaS) et responsabilités | 3 | 15L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 874 | `cc3-c1-e2` | `b3-cloud-computing` | 1 | `[Cas N]` | Auditeur des 5 caractéristiques essentielles NIST (SP 800-145) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 875 | `cc3-c1-e3` | `b3-cloud-computing` | 1 | `[Cas N]` | Évaluateur de modèles de déploiement Cloud (Public, Privé, Hybride, Communautaire) | 3 | 15L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 876 | `cc3-c2-e1` | `b3-cloud-computing` | 2 | `[Cas N]` | Cartographe d’équivalences de services CSP (AWS, Azure, GCP) | 3 | 15L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 877 | `cc3-c2-e2` | `b3-cloud-computing` | 2 | `[Cas N]` | Calculateur de SLA composé et budget d’erreur annuel | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 878 | `cc3-c2-e3` | `b3-cloud-computing` | 2 | `[Cas N]` | Simulateur de passerelle multi-cloud et routage dynamique | 3 | 21L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 879 | `cc3-c3-e1` | `b3-cloud-computing` | 3 | `[Cas N]` | Classificateur d’hyperviseurs (Bare-Metal vs Hosted, HVM vs PV) | 3 | 15L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 880 | `cc3-c3-e2` | `b3-cloud-computing` | 3 | `[Cas N]` | Calculateur de consolidation et sur-allocation (Overcommitment) | 3 | 21L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 881 | `cc3-c3-e3` | `b3-cloud-computing` | 3 | `[Cas N]` | Dimensionnement illustratif : moyenne et pointe | 4 | 22L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 882 | `cc3-c4-e1` | `b3-cloud-computing` | 4 | `[Cas N]` | Calculateur d’indicateur d’efficacité énergétique PUE et DCiE | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 883 | `cc3-c4-e2` | `b3-cloud-computing` | 4 | `[Cas N]` | Simulateur d’empreinte carbone et réduction CO2 par migration Cloud | 3 | 15L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 884 | `cc3-c4-e3` | `b3-cloud-computing` | 4 | `[Cas N]` | Optimiseur d’extinction automatique d’instances (Auto-Shutdown FinOps) | 3 | 17L / 19L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 885 | `cc3-c5-e1` | `b3-cloud-computing` | 5 | `[Cas N]` | Matrice du modèle de responsabilité partagée (Shared Responsibility) | 3 | 15L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 886 | `cc3-c5-e2` | `b3-cloud-computing` | 5 | `[Cas N]` | Auditeur de posture de sécurité du stockage Cloud (CSPM) | 3 | 15L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 887 | `cc3-c5-e3` | `b3-cloud-computing` | 5 | `[Cas N]` | Inventaire préalable : données et qualification | 3 | 14L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 888 | `cc3-c6-e1` | `b3-cloud-computing` | 6 | `[Cas N]` | Arbre de décision des 6 R de la migration applicative Cloud | 3 | 15L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 889 | `cc3-c6-e2` | `b3-cloud-computing` | 6 | `[Cas N]` | Calculateur comparatif de TCO : CAPEX sur site vs OPEX Cloud sur 3 ans | 3 | 15L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 890 | `cc3-c6-e3` | `b3-cloud-computing` | 6 | `[Cas N]` | Analyseur FinOps d’arbitrage de tarification (On-Demand, Réservé, Spot) | 3 | 15L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 891 | `do3-c1-e1` | `b3-devops` | 1 | `[Question N]` | Le diagnostic CALMS de la société NovaLog | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 892 | `do3-c1-e2` | `b3-devops` | 1 | `[Cas N]` | Barème pédagogique fictif : quatre mesures de livraison | 3 | 15L / 11L | 0/3 | ⚠️ **RUPTURE PRÉREQUIS** : Évalue DORA au Ch. 1 (enseigné au Ch. 5) avec barème fictif du 30 octobre 2026 (`EXO-E09`) · OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 893 | `do3-c1-e3` | `b3-devops` | 1 | `[Question N]` | Le tableau Kanban de l'équipe MobileBank | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 894 | `do3-c2-e1` | `b3-devops` | 2 | `[Question N]` | Le versioning sémantique de l'application MétéoLive | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 895 | `do3-c2-e2` | `b3-devops` | 2 | `[Question N]` | La semaine d'intégration continue de l'équipe PayShop | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 896 | `do3-c2-e3` | `b3-devops` | 2 | `[Question N]` | GitFlow ou trunk-based development pour VisioTeam ? | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 897 | `do3-c3-e1` | `b3-devops` | 3 | `[Question N]` | L'audit du Dockerfile de l'API Resto'Kit | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 898 | `do3-c3-e2` | `b3-devops` | 3 | `[Question N]` | L'empreinte disque des images de la plateforme CloudCatalogue | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 899 | `do3-c3-e3` | `b3-devops` | 3 | `[Question N]` | L'ordre de démarrage du docker-compose de Meetup'Pro | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 900 | `do3-c4-e1` | `b3-devops` | 4 | `[Question N]` | La bascule blue-green du portail AssuranceDirecte | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 901 | `do3-c4-e2` | `b3-devops` | 4 | `[Question N]` | Le déploiement canari du moteur de recherche de VenteEnLigne | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 902 | `do3-c4-e3` | `b3-devops` | 4 | `[Question N]` | La mise à jour progressive de la plateforme RésaPlus | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 903 | `do3-c5-e1` | `b3-devops` | 5 | `[Question N]` | Les métriques DORA du trimestre de LivraisonExpress | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 904 | `do3-c5-e2` | `b3-devops` | 5 | `[Question N]` | Le post-mortem de la panne de SantéConnect | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 905 | `do3-c5-e3` | `b3-devops` | 5 | `[Question N]` | La fiabilité du LMS Studia : MTBF, MTTR et disponibilité | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 906 | `do3-c6-e1` | `b3-devops` | 6 | `[Question N]` | Le budget d'erreur de la plateforme VidéoStream | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 907 | `do3-c6-e2` | `b3-devops` | 6 | `[Question N]` | Le budget d'erreur du service de paiement FlotteBank | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 908 | `do3-c6-e3` | `b3-devops` | 6 | `[Question N]` | L'alerte qui oscille sur le monitoring de GreenMarket | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 909 | `dt3-c1-e1` | `b3-document-technique` | 1 | `[Cas N]` | Classificateur de typologie documentaire et d’audience cible | 3 | 16L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 910 | `dt3-c1-e2` | `b3-document-technique` | 1 | `[Cas N]` | Auditeur de complétude du cadre 5W1H (QQOQCP) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 911 | `dt3-c1-e3` | `b3-document-technique` | 1 | `[Cas N]` | Évaluateur d’adéquation du registre lexical selon l’audience cible | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 912 | `dt3-c2-e1` | `b3-document-technique` | 2 | `[Cas N]` | Validateur formel de cas d’utilisation (Use Case) en SFD | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 913 | `dt3-c2-e2` | `b3-document-technique` | 2 | `[Cas N]` | Matrice de traçabilité des exigences (Requirements Traceability Matrix - RTM) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 914 | `dt3-c2-e3` | `b3-document-technique` | 2 | `[Cas N]` | Validateur de matrice de flux réseau pour Spécification Technique Détaillée (STD) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 915 | `dt3-c3-e1` | `b3-document-technique` | 3 | `[Cas N]` | Analyseur d’objectifs de reprise d’activité (RTO & RPO) dans un DEX | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 916 | `dt3-c3-e2` | `b3-document-technique` | 3 | `[Cas N]` | Ordonnanceur de procédure d’arrêt et de démarrage d’infrastructure (Runbook DEX) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 917 | `dt3-c3-e3` | `b3-document-technique` | 3 | `[Cas N]` | Analyseur de procédure de bascule de secours PRA (Failover Downtime) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 918 | `dt3-c4-e1` | `b3-document-technique` | 4 | `[Cas N]` | Validateur de spécification de route d’API REST (OpenAPI 3.0) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 919 | `dt3-c4-e2` | `b3-document-technique` | 4 | `[Cas N]` | Extracteur et auditeur de docstrings de code (Format Google / Sphinx) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 920 | `dt3-c4-e3` | `b3-document-technique` | 4 | `[Cas N]` | Validateur de contrat de schéma JSON (JSON Schema Contract) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · CORRUPTION_LEXICALE · FUITE_SYNTAXE_PYTHON |
| 921 | `dt3-c5-e1` | `b3-document-technique` | 5 | `[Cas N]` | Linter de hiérarchie des titres Markdown (Structure Docs-as-Code) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 922 | `dt3-c5-e2` | `b3-document-technique` | 5 | `[Cas N]` | Validateur de diagramme textuel Mermaid (Docs-as-Code) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 923 | `dt3-c5-e3` | `b3-document-technique` | 5 | `[Cas N]` | Générateur d’arborescence de navigation MkDocs / Docusaurus (YAML Nav) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 924 | `dt3-c6-e1` | `b3-document-technique` | 6 | `[Cas N]` | Calculateur de longueur moyenne de phrase et de clarté documentaire | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · CALCUL_IMPOSSIBLE_MAIN |
| 925 | `dt3-c6-e2` | `b3-document-technique` | 6 | `[Cas N]` | Vérificateur automatisé de liens et d’ancres Markdown (Link Checker) | 3 | 16L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 926 | `dt3-c6-e3` | `b3-document-technique` | 6 | `[Cas N]` | Détecteur de dette documentaire et de désynchronisation (Stale Docs) | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 927 | `eq3-c1-e1` | `b3-etude-quantitative` | 1 | `[Question N]` | Le cadrage du mémoire de Nadia sur l'absentéisme | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 928 | `eq3-c1-e2` | `b3-etude-quantitative` | 1 | `[Question N]` | Le design mixte de l'étude DevOps chez CloudHarbor | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 929 | `eq3-c1-e3` | `b3-etude-quantitative` | 1 | `[Question N]` | L'audit de maturité DevOps du groupe Vitalis | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 930 | `eq3-c2-e1` | `b3-etude-quantitative` | 2 | `[Question N]` | Le baromètre annuel de la ville de Sainte-Rose | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 931 | `eq3-c2-e2` | `b3-etude-quantitative` | 2 | `[Cas N]` | Échantillonnage stratifié proportionnel | 6 | 27L / 37L | 0/6 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 932 | `eq3-c2-e3` | `b3-etude-quantitative` | 2 | `[Cas N]` | Contrôleur de conformité des quotas | 3 | 16L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 933 | `eq3-c3-e1` | `b3-etude-quantitative` | 3 | `[Question N]` | Le questionnaire de l'application de covoiturage MobiliX | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 934 | `eq3-c3-e2` | `b3-etude-quantitative` | 3 | `[Question N]` | Les questions piégées de l'enquête du portail de Porte-Verte | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 935 | `eq3-c3-e3` | `b3-etude-quantitative` | 3 | `[Question N]` | La mesure de la satisfaction du support de Logilane | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 936 | `eq3-c4-e1` | `b3-etude-quantitative` | 4 | `[Question N]` | Le guide d'entretien de Yasmine sur la migration Kubernetes | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 937 | `eq3-c4-e2` | `b3-etude-quantitative` | 4 | `[Question N]` | Le focus group sur l'outil collaboratif TeamSphere | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 938 | `eq3-c4-e3` | `b3-etude-quantitative` | 4 | `[Cas N]` | Grille d’observation comportementale et accord inter-observateurs | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 939 | `eq3-c5-e1` | `b3-etude-quantitative` | 5 | `[Question N]` | Les temps de chargement de la boutique Alizéa | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 940 | `eq3-c5-e2` | `b3-etude-quantitative` | 5 | `[Question N]` | Formation sécurité et charte des mots de passe : le Chi-deux chez Orion SI | 7 | 25L / 20L | 0/7 | ✅ Conforme (exécution locale & énoncé aligné) |
| 941 | `eq3-c5-e3` | `b3-etude-quantitative` | 5 | `[Question N]` | Expérience et résolution d'incidents au Noc de TéliaNet | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 942 | `eq3-c6-e1` | `b3-etude-quantitative` | 6 | `[Question N]` | Le codage des entretiens de Thomas sur le télétravail | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 943 | `eq3-c6-e2` | `b3-etude-quantitative` | 6 | `[Question N]` | Les co-occurrences du corpus de l'ONG DigitalSahel | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 944 | `eq3-c6-e3` | `b3-etude-quantitative` | 6 | `[Question N]` | La structure du mémoire de Sarah pour Vertex Advisory | 7 | 25L / 20L | 0/7 | ✅ Conforme (exécution locale & énoncé aligné) |
| 945 | `fw3-c1-e1` | `b3-firewall` | 1 | `[Cas N]` | Classificateur de génération et d’architecture de pare-feu | 3 | 15L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 946 | `fw3-c1-e2` | `b3-firewall` | 1 | `[Cas N]` | Auditeur de séparation des zones de confiance réseau | 3 | 15L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 947 | `fw3-c1-e3` | `b3-firewall` | 1 | `[Cas N]` | Moteur de filtrage de paquets sans état (Stateless Packet Filter) | 3 | 20L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 948 | `fw3-c2-e1` | `b3-firewall` | 2 | `[Cas N]` | Machine à états TCP conntrack (NEW, ESTABLISHED, INVALID) | 3 | 25L / 23L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 949 | `fw3-c2-e2` | `b3-firewall` | 2 | `[Cas N]` | Purge et gestion des délais d’expiration (Timeouts) conntrack | 3 | 23L / 15L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 950 | `fw3-c2-e3` | `b3-firewall` | 2 | `[Cas N]` | Détecteur de balayages furtifs (Scans Xmas, Null, FIN & Syn-Fin) | 3 | 17L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 951 | `fw3-c3-e1` | `b3-firewall` | 3 | `[Cas N]` | Moteur d’évaluation d’ACL First-Match-Wins avec Default DROP | 3 | 23L / 15L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 952 | `fw3-c3-e2` | `b3-firewall` | 3 | `[Cas N]` | Détecteur d’anomalies et masquage de règles (Rule Shadowing) | 3 | 21L / 18L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 953 | `fw3-c3-e3` | `b3-firewall` | 3 | `[Cas N]` | Simulateur de translation d’adresses NAT (SNAT Masquerade & DNAT) | 3 | 19L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 954 | `fw3-c4-e1` | `b3-firewall` | 4 | `[Cas N]` | Contrôleur de conformité des flux de sécurité DMZ | 3 | 20L / 17L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 955 | `fw3-c4-e2` | `b3-firewall` | 4 | `[Cas N]` | Évaluateur d’architectures et topologies pare-feu | 3 | 15L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 956 | `fw3-c4-e3` | `b3-firewall` | 4 | `[Cas N]` | Passerelle d’administration sécurisée et Bastion SSH / Jump Host | 3 | 16L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 957 | `fw3-c5-e1` | `b3-firewall` | 5 | `[Cas N]` | Filtrage de domaines DNS & inspection du Server Name Indication (SNI TLS) | 3 | 19L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 958 | `fw3-c5-e2` | `b3-firewall` | 5 | `[Cas N]` | Limiteur de débit et protection anti-DoS par fenêtre glissante | 3 | 26L / 25L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 959 | `fw3-c5-e3` | `b3-firewall` | 5 | `[Cas N]` | Moteur Deep Packet Inspection (DPI) et détection de signatures L7 | 3 | 18L / 15L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 960 | `fw3-c6-e1` | `b3-firewall` | 6 | `[Cas N]` | Compilateur de règles vers les syntaxes iptables et nftables | 4 | 19L / 18L | 0/4 | OPACITE_EX0_MASQUE |
| 961 | `fw3-c6-e2` | `b3-firewall` | 6 | `[Cas N]` | Parseur et agrégateur statistique de journaux de pare-feu (Logs) | 3 | 20L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 962 | `fw3-c6-e3` | `b3-firewall` | 6 | `[Cas N]` | Détecteur de force brute et bannissement dynamique (Fail2ban SIEM) | 3 | 23L / 21L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 963 | `gh3-c1-e1` | `b3-github` | 1 | `shell` | Calculateur de hachage SHA-1 d’objet Git (Plomberie git hash-object) | 6 | 6L / 14L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 964 | `gh3-c1-e2` | `b3-github` | 1 | `shell` | Parseur d’arbre Git et inspection de hiérarchie (git ls-tree) | 6 | 6L / 28L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 965 | `gh3-c1-e3` | `b3-github` | 1 | `shell` | Résolveur de références symboliques & pointeur HEAD (git rev-parse) | 5 | 6L / 52L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 966 | `gh3-c2-e1` | `b3-github` | 2 | `shell` | Détecteur de stratégie de fusion : Fast-Forward vs 3-Way Merge | 6 | 6L / 73L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 967 | `gh3-c2-e2` | `b3-github` | 2 | `shell` | Simulateur de Rebase Interactif (git rebase -i) | 5 | 6L / 30L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 968 | `gh3-c2-e3` | `b3-github` | 2 | `shell` | Moteur de résolution de conflits à 3 voies (Base, Ours, Theirs) | 5 | 6L / 27L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 969 | `gh3-c3-e1` | `b3-github` | 3 | `shell` | Explorateur de Reflog et récupération de commits orphelins (Dangling Commits) | 6 | 6L / 31L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 970 | `gh3-c3-e2` | `b3-github` | 3 | `shell` | Détecteur de régression dichotomique automatique (git bisect) | 5 | 6L / 51L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 971 | `gh3-c3-e3` | `b3-github` | 3 | `shell` | Gestionnaire de pile de remisage (git stash LIFO stack) | 6 | 6L / 42L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 972 | `gh3-c4-e1` | `b3-github` | 4 | `shell` | Validateur de conformité de workflow de branches (Git Flow vs GitHub Flow) | 5 | 6L / 30L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 973 | `gh3-c4-e2` | `b3-github` | 4 | `shell` | Contrôleur de règles de protection de branches (Branch Protection Rules) | 6 | 6L / 31L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 974 | `gh3-c4-e3` | `b3-github` | 4 | `shell` | Analyseur sémantique de commits selon Conventional Commits | 5 | 6L / 29L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 975 | `gh3-c5-e1` | `b3-github` | 5 | `shell` | Validateur de structure de workflow GitHub Actions | 6 | 6L / 47L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 976 | `gh3-c5-e2` | `b3-github` | 5 | `shell` | Générateur et évaluateur de matrice de build (strategy: matrix) | 5 | 6L / 29L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 977 | `gh3-c5-e3` | `b3-github` | 5 | `shell` | Détecteur d’injections de commandes et fuites de secrets dans les Actions | 5 | 6L / 18L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 978 | `gh3-c6-e1` | `b3-github` | 6 | `shell` | Simulateur de Git LFS (Large File Storage) et génération de pointeurs | 5 | 6L / 15L | 0/5 | FUITE_PYTHON_DANS_SHELL · PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 979 | `gh3-c6-e2` | `b3-github` | 6 | `shell` | Validateur de Hook Git pre-commit (Détection de secrets & conflits) | 7 | 6L / 22L | 0/7 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 980 | `gh3-c6-e3` | `b3-github` | 6 | `shell` | Purge médico-légale de secrets dans l’historique (git-filter-repo) | 5 | 6L / 50L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 981 | `lx3-c1-e1` | `b3-linux` | 1 | `shell` | Parseur et auditeur de métriques de processus (/proc/[pid]/stat) | 6 | 6L / 52L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 982 | `lx3-c1-e2` | `b3-linux` | 1 | `shell` | Analyseur de cartographie de mémoire virtuelle (/proc/[pid]/maps) | 6 | 6L / 88L | 0/6 | FUITE_PYTHON_DANS_SHELL · PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 983 | `lx3-c1-e3` | `b3-linux` | 1 | `shell` | Décodeur et profileur d’appels système (strace tracer) | 4 | 6L / 52L | 0/4 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 984 | `lx3-c2-e1` | `b3-linux` | 2 | `shell` | Validateur d’unité de service Systemd ([Unit], [Service], [Install]) | 5 | 6L / 53L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 985 | `lx3-c2-e2` | `b3-linux` | 2 | `shell` | Résolveur de dépendances et détection de cycles Systemd | 4 | 6L / 58L | 0/4 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 986 | `lx3-c2-e3` | `b3-linux` | 2 | `shell` | Parseur et filtreur d’événements Systemd Journald | 4 | 6L / 54L | 0/4 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 987 | `lx3-c3-e1` | `b3-linux` | 3 | `shell` | Calculateur d’allocation LVM Physical Extents (PE) et dimensionnement VG | 5 | 6L / 53L | 0/5 | FUITE_PYTHON_DANS_SHELL · PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 988 | `lx3-c3-e2` | `b3-linux` | 3 | `shell` | Simulateur d’état et de résilience de grappe RAID mdadm | 6 | 6L / 61L | 0/6 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 989 | `lx3-c3-e3` | `b3-linux` | 3 | `shell` | Analyseur de table d’inodes et détection de saturation de système de fichiers | 4 | 6L / 54L | 0/4 | FUITE_PYTHON_DANS_SHELL · PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 990 | `lx3-c4-e1` | `b3-linux` | 4 | `shell` | Classificateur et auditeur de namespaces Linux par processus | 4 | 6L / 50L | 0/4 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 991 | `lx3-c4-e2` | `b3-linux` | 4 | `shell` | Contrôleur de quotas et limites de ressources Cgroups v2 (cpu.max & memory.max) | 5 | 6L / 54L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 992 | `lx3-c4-e3` | `b3-linux` | 4 | `shell` | Détecteur de sacrifice OOM Killer et pondération oom_score_adj | 4 | 6L / 54L | 0/4 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 993 | `lx3-c5-e1` | `b3-linux` | 5 | `shell` | Validateur de topologie réseau virtuelle (veth pairs & Linux Bridge) | 4 | 6L / 53L | 0/4 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 994 | `lx3-c5-e2` | `b3-linux` | 5 | `shell` | Moteur d’évaluation de Policy-Based Routing (ip rule & multi-tables) | 5 | 6L / 60L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 995 | `lx3-c5-e3` | `b3-linux` | 5 | `shell` | Parseur et simulateur de résolution NSSwitch (/etc/nsswitch.conf) | 5 | 6L / 57L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 996 | `lx3-c6-e1` | `b3-linux` | 6 | `shell` | Auditeur de paramètres de durcissement du noyau (/etc/sysctl.conf) | 5 | 6L / 49L | 0/5 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 997 | `lx3-c6-e2` | `b3-linux` | 6 | `shell` | Évaluateur de chaîne de modules d’authentification PAM (required vs sufficient) | 4 | 6L / 59L | 0/4 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 998 | `lx3-c6-e3` | `b3-linux` | 6 | `shell` | Parseur de journaux d’audit Linux auditd et détection d’élévation de privilèges | 4 | 6L / 52L | 0/4 | PIEGE_STDIN_CAT · HTTP_503_SANS_PISTON |
| 999 | `ag3-c1-e1` | `b3-agile` | 1 | `[Question N]` | Le dépassement du projet ERP de Textilia | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1000 | `ag3-c1-e2` | `b3-agile` | 1 | `[Question N]` | Le réseau PERT du portail de réservation de TransVoyages | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1001 | `ag3-c1-e3` | `b3-agile` | 1 | `[Question N]` | Trois clients, trois démarches : les arbitrages de l'agence Novacode | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1002 | `ag3-c2-e1` | `b3-agile` | 2 | `[Question N]` | Le sprint 12 de l'équipe mobile de BankPlus | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1003 | `ag3-c2-e2` | `b3-agile` | 2 | `[Question N]` | La priorisation MoSCoW du backlog d'AssuranceDirect | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1004 | `ag3-c2-e3` | `b3-agile` | 2 | `[Question N]` | L'audit des timeboxes du sprint 7 de MediaStream | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1005 | `ag3-c3-e1` | `b3-agile` | 3 | `[Question N]` | Le tableau Kanban du support de Cloudia | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1006 | `ag3-c3-e2` | `b3-agile` | 3 | `[Question N]` | Les délais de traitement des demandes du Crédit Urbain | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1007 | `ag3-c3-e3` | `b3-agile` | 3 | `[Question N]` | La chaîne de remboursements de Vitalia et la loi de Little | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1008 | `ag3-c4-e1` | `b3-agile` | 4 | `[Question N]` | Les user stories de ColisTrack passées au crible | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1009 | `ag3-c4-e2` | `b3-agile` | 4 | `[Question N]` | La séance de Planning Poker de l'équipe Pylône | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1010 | `ag3-c4-e3` | `b3-agile` | 4 | `[Question N]` | Les scénarios Gherkin du retrait en magasin de ShopFast | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1011 | `ag3-c5-e1` | `b3-agile` | 5 | `[Question N]` | La vélocité de l'équipe Orion et l'atterrissage de la version 2.0 | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1012 | `ag3-c5-e2` | `b3-agile` | 5 | `[Question N]` | Le burn-down du sprint 9 de l'équipe Atlas | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1013 | `ag3-c5-e3` | `b3-agile` | 5 | `[Question N]` | La fourchette de livraison de la version 3.0 de Fluxo | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1014 | `ag3-c6-e1` | `b3-agile` | 6 | `[Question N]` | Le Program Board du PI Planning du groupe Vega | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1015 | `ag3-c6-e2` | `b3-agile` | 6 | `[Question N]` | L'organisation Spotify de StreamLine | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1016 | `ag3-c6-e3` | `b3-agile` | 6 | `[Question N]` | Le radar de maturité des équipes de NordicBank | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1017 | `pf3-c1-e1` | `b3-pfsense` | 1 | `[Cas N]` | Validateur d’assignation d’interfaces et calcul de sous-réseau CIDR | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE |
| 1018 | `pf3-c1-e2` | `b3-pfsense` | 1 | `[Cas N]` | Convertisseur de règles pfSense WebGUI vers syntaxe native FreeBSD PF (pf.conf) | 3 | 15L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1019 | `pf3-c1-e3` | `b3-pfsense` | 1 | `[Cas N]` | Auditeur de plage DHCP pfSense et détection de conflit de baux statiques | 3 | 15L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1020 | `pf3-c2-e1` | `b3-pfsense` | 2 | `[Cas N]` | Résolveur d’alias d’adresses et de ports pfSense (Firewall Aliases) | 3 | 22L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1021 | `pf3-c2-e2` | `b3-pfsense` | 2 | `[Cas N]` | Moteur d’évaluation séquentielle de règles de filtrage (First-Match Wins) | 3 | 23L / 14L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1022 | `pf3-c2-e3` | `b3-pfsense` | 2 | `[Cas N]` | Analyse pédagogique d’une table d’états simplifiée | 3 | 18L / 14L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1023 | `pf3-c3-e1` | `b3-pfsense` | 3 | `[Cas N]` | Simulateur de redirection de ports (Port Forwarding / DNAT) | 3 | 19L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1024 | `pf3-c3-e2` | `b3-pfsense` | 3 | `[Cas N]` | Moteur d’Outbound NAT (SNAT) : Masquerade vs Adresses Virtuelles (VIP) | 3 | 20L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · FUITE_SYNTAXE_PYTHON |
| 1025 | `pf3-c3-e3` | `b3-pfsense` | 3 | `[Cas N]` | Évaluateur de Gateway Groups Multi-WAN (Load Balancing vs Failover) | 3 | 19L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1026 | `pf3-c4-e1` | `b3-pfsense` | 4 | `[Cas N]` | Validateur d'encapsulation 802.1Q et calcul de sous-interfaces VLAN | 3 | 19L / 14L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1027 | `pf3-c4-e2` | `b3-pfsense` | 4 | `[Cas N]` | Contrôleur de matrice de flux inter-VLANs et filtrage DMZ | 3 | 17L / 14L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1028 | `pf3-c4-e3` | `b3-pfsense` | 4 | `[Cas N]` | Auditeur de fuite d'isolation réseau (VLAN Hopping & Double Tagging) | 3 | 19L / 15L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1029 | `pf3-c5-e1` | `b3-pfsense` | 5 | `[Cas N]` | Analyse pédagogique de certificats et de CRL OpenVPN | 6 | 49L / 26L | 0/6 | OPACITE_EX0_MASQUE |
| 1030 | `pf3-c5-e2` | `b3-pfsense` | 5 | `[Cas N]` | Classement pédagogique de propositions IKEv2 (IPsec) | 4 | 28L / 28L | 0/4 | OPACITE_EX0_MASQUE |
| 1031 | `pf3-c5-e3` | `b3-pfsense` | 5 | `[Cas N]` | Calculateur de routage de tunnel VPN (Split Tunneling vs Full Tunneling) | 3 | 24L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · FUITE_SYNTAXE_PYTHON |
| 1032 | `pf3-c6-e1` | `b3-pfsense` | 6 | `[Cas N]` | Simulateur d'élection de maître CARP (Common Address Redundancy Protocol) | 3 | 20L / 19L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1033 | `pf3-c6-e2` | `b3-pfsense` | 6 | `[Cas N]` | Parseur d'alertes IDS/IPS Snort/Suricata et blocage IP dynamique | 3 | 19L / 15L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1034 | `pf3-c6-e3` | `b3-pfsense` | 6 | `[Cas N]` | Auditeur de synchronisation d'états pfsync et dérive de configuration XMLRPC | 3 | 19L / 18L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1035 | `lan3-c1-e1` | `b3-reseau-lan` | 1 | `[Cas N]` | Calculateur de priorité et élection du Root Bridge STP (Bridge ID) | 3 | 18L / 20L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1036 | `lan3-c1-e2` | `b3-reseau-lan` | 1 | `[Question N]` | Le choix du port racine de l'immeuble Ravel | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1037 | `lan3-c1-e3` | `b3-reseau-lan` | 1 | `[Question N]` | L'audit de protection STP de la banque Cévale | 5 | 20L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1038 | `lan3-c2-e1` | `b3-reseau-lan` | 2 | `[Question N]` | La négociation des cinq agrégats du Crédit du Val | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1039 | `lan3-c2-e2` | `b3-reseau-lan` | 2 | `[Question N]` | Le dimensionnement du port-channel Po1 de Pharmalys | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1040 | `lan3-c2-e3` | `b3-reseau-lan` | 2 | `[Question N]` | Le diagnostic des membres du port-channel de la DMZ de Solidia | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1041 | `lan3-c3-e1` | `b3-reseau-lan` | 3 | `[Question N]` | L'élection du maître VRRP du site de production de Vellum | 5 | 20L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1042 | `lan3-c3-e2` | `b3-reseau-lan` | 3 | `[Question N]` | La bascule HSRP du siège de Transversale | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1043 | `lan3-c3-e3` | `b3-reseau-lan` | 3 | `[Question N]` | L'équilibrage GLBP du campus d'Aurelia | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1044 | `lan3-c4-e1` | `b3-reseau-lan` | 4 | `[Cas N]` | Calculateur de métrique de coût OSPF et sélection du meilleur chemin | 3 | 21L / 20L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1045 | `lan3-c4-e2` | `b3-reseau-lan` | 4 | `[Question N]` | La lecture des LSAs du siège de Calorix | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1046 | `lan3-c4-e3` | `b3-reseau-lan` | 4 | `[Question N]` | Les aires spéciales de l'agence de Montferand | 5 | 20L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1047 | `lan3-c5-e1` | `b3-reseau-lan` | 5 | `[Cas N]` | Contrôleur de Port Security et détection de violation (Protect, Restrict, Shutdown) | 3 | 23L / 18L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1048 | `lan3-c5-e2` | `b3-reseau-lan` | 5 | `[Question N]` | La base de liaisons DHCP Snooping de la résidence Néolis | 5 | 20L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1049 | `lan3-c5-e3` | `b3-reseau-lan` | 5 | `[Cas N]` | Filtre anti-usurpation Dynamic ARP Inspection (DAI) | 3 | 20L / 14L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1050 | `lan3-c6-e1` | `b3-reseau-lan` | 6 | `[Question N]` | Le marquage CoS et DSCP de la voix sur le réseau d'Helvétia | 5 | 20L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1051 | `lan3-c6-e2` | `b3-reseau-lan` | 6 | `[Question N]` | L'ordonnancement des files du commutateur d'étage de Norpareil | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1052 | `lan3-c6-e3` | `b3-reseau-lan` | 6 | `[Question N]` | La cartographie LLDP du plateau technique de Datagora | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1053 | `sql3-c1-e1` | `b3-sql` | 1 | `sql` | Audit d’un journal transactionnel fictif | 5 | 2L / 2L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1054 | `sql3-c1-e2` | `b3-sql` | 1 | `sql` | Visibilité dans un modèle MVCC fictif | 5 | 2L / 2L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1055 | `sql3-c1-e3` | `b3-sql` | 1 | `sql` | Détection de conflit de verrous (Lock Wait Graph) | 4 | 2L / 2L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1056 | `sql3-c2-e1` | `b3-sql` | 2 | `sql` | Calcul du ratio de sélectivité d’une colonne pour le choix d’un index | 4 | 2L / 2L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1057 | `sql3-c2-e2` | `b3-sql` | 2 | `sql` | Index partiel (CREATE INDEX ... WHERE) sur les commandes actives | 5 | 2L / 3L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1058 | `sql3-c2-e3` | `b3-sql` | 2 | `sql` | Estimation du taux de tuples morts (Dead Tuples / Bloat) pour VACUUM | 5 | 2L / 2L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1059 | `sql3-c3-e1` | `b3-sql` | 3 | `sql` | Calcul du coût CBO d’un parcours séquentiel (Seq Scan) | 4 | 2L / 2L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1060 | `sql3-c3-e2` | `b3-sql` | 3 | `sql` | Calcul du Cache Hit Ratio des tampons partagés (Shared Buffers) | 4 | 2L / 2L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1061 | `sql3-c3-e3` | `b3-sql` | 3 | `sql` | Réécriture SARGable et index couvrant (Index-Only Scan) | 5 | 2L / 3L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1062 | `sql3-c4-e1` | `b3-sql` | 4 | `sql` | Comparaison temporelle ligne à ligne avec LAG() OVER | 5 | 2L / 2L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1063 | `sql3-c4-e2` | `b3-sql` | 4 | `sql` | Top-N par département avec DENSE_RANK() dans une CTE | 3 | 2L / 6L | 0/3 | TESTS_FAIBLES(3) |
| 1064 | `sql3-c4-e3` | `b3-sql` | 4 | `sql` | Parcours d’arbre hiérarchique avec WITH RECURSIVE | 4 | 2L / 7L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1065 | `sql3-c5-e1` | `b3-sql` | 5 | `sql` | Alerte sur solde négatif (AFTER UPDATE + WHEN) | 4 | 2L / 8L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1066 | `sql3-c5-e2` | `b3-sql` | 5 | `sql` | Isolation multi-locataires (Row-Level Security / Politique RLS) | 4 | 2L / 5L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1067 | `sql3-c5-e3` | `b3-sql` | 5 | `sql` | Maintien automatique d’une table de matérialisation par Trigger | 3 | 2L / 9L | 0/3 | TESTS_FAIBLES(3) |
| 1068 | `sql3-c6-e1` | `b3-sql` | 6 | `sql` | Routage de partitions par intervalles de dates (Range Partitioning) | 5 | 2L / 2L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1069 | `sql3-c6-e2` | `b3-sql` | 6 | `sql` | Surveillance du retard de réplication (Replication Lag LSN) | 4 | 2L / 2L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1070 | `sql3-c6-e3` | `b3-sql` | 6 | `sql` | Élection du candidat de basculement automatique (Failover Patroni / HA) | 4 | 2L / 2L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1071 | `vt3-c1-e1` | `b3-veille` | 1 | `[Question N]` | Les brèves du lundi de la fromagerie du Val | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1072 | `vt3-c1-e2` | `b3-veille` | 1 | `[Question N]` | Le score de maturité des dispositifs de veille de la mairie de Saint-Rémy | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1073 | `vt3-c1-e3` | `b3-veille` | 1 | `[Question N]` | Le retour sur investissement des cellules de veille de la banque Sud Crédit | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1074 | `vt3-c2-e1` | `b3-veille` | 2 | `[Question N]` | La requête booléenne du veilleur de la startup AgriSense | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1075 | `vt3-c2-e2` | `b3-veille` | 2 | `[Question N]` | La fiabilité des sources de la chargée de veille juridique de la banque Filia | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1076 | `vt3-c2-e3` | `b3-veille` | 2 | `[Question N]` | Le signal faible du bureau d'études Bois & Habitat | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1077 | `vt3-c3-e1` | `b3-veille` | 3 | `[Question N]` | Le flux RSS de la compagnie aérienne TransAéro | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1078 | `vt3-c3-e2` | `b3-veille` | 3 | `[Question N]` | Le dédoublonnage du portail Villes & Mobilités | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1079 | `vt3-c3-e3` | `b3-veille` | 3 | `[Question N]` | Le plan de collecte du robot de l'association Aurevie | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1080 | `vt3-c4-e1` | `b3-veille` | 4 | `[Question N]` | L'index de recherche du service communication de la mairie | 5 | 18L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1081 | `vt3-c4-e2` | `b3-veille` | 4 | `[Question N]` | Le classement des notices de brevets par TF-IDF | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1082 | `vt3-c4-e3` | `b3-veille` | 4 | `[Question N]` | Le filtre anti-bruit de la cellule de veille du laboratoire Galiena | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1083 | `vt3-c5-e1` | `b3-veille` | 5 | `[Question N]` | La feuille de route TRL du constructeur Astra Mobil | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1084 | `vt3-c5-e2` | `b3-veille` | 5 | `[Question N]` | Le cycle du hype des technologies de la mutuelle Prévia | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1085 | `vt3-c5-e3` | `b3-veille` | 5 | `[Question N]` | La lecture PESTEL de la coopérative Prairies & Montagnes | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1086 | `vt3-c6-e1` | `b3-veille` | 6 | `[Question N]` | Le digest hebdomadaire de la communauté d'agglomération Grand Lac | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1087 | `vt3-c6-e2` | `b3-veille` | 6 | `[Question N]` | Le radar technologique du groupe de presse La Dépêche du Matin | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1088 | `vt3-c6-e3` | `b3-veille` | 6 | `[Question N]` | Le tableau Kanban de la cellule de veille de la maison d'édition Boréal | 6 | 21L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1089 | `ws3-c1-e1` | `b3-windows-server` | 1 | `[Question N]` | L'étendue DHCP du nouveau siège de Verdier SA | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1090 | `ws3-c1-e2` | `b3-windows-server` | 1 | `[Question N]` | La zone DNS du domaine verdier.local | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1091 | `ws3-c1-e3` | `b3-windows-server` | 1 | `[Question N]` | Le dimensionnement des licences de l'hôte HYP-01 | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1092 | `ws3-c2-e1` | `b3-windows-server` | 2 | `[Question N]` | Le partage Compta$ du groupe Marnier | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1093 | `ws3-c2-e2` | `b3-windows-server` | 2 | `[Question N]` | La panne du contrôleur DC-01 chez Marnier | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1094 | `ws3-c2-e3` | `b3-windows-server` | 2 | `[Question N]` | L'audit du journal de sécurité après l'alerte svc-backup | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1095 | `ws3-c3-e1` | `b3-windows-server` | 3 | `[Question N]` | L'ordre d'application des stratégies sur PC-COMPTA-12 | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1096 | `ws3-c3-e2` | `b3-windows-server` | 3 | `[Question N]` | La stratégie de mot de passe du domaine novaris.local | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1097 | `ws3-c3-e3` | `b3-windows-server` | 3 | `[Question N]` | Le blocage d'héritage de la filiale Sud chez Novaris | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1098 | `ws3-c4-e1` | `b3-windows-server` | 4 | `[Question N]` | Le partage Projets du cabinet Alpha Conseil | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1099 | `ws3-c4-e2` | `b3-windows-server` | 4 | `[Question N]` | Les droits sur le dossier Cadres de la direction | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1100 | `ws3-c4-e3` | `b3-windows-server` | 4 | `[Question N]` | Le choix du layout du pool de stockage de SRV-FICHIER | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1101 | `ws3-c5-e1` | `b3-windows-server` | 5 | `[Question N]` | Les commutateurs virtuels de l'hôte HYP-01 | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1102 | `ws3-c5-e2` | `b3-windows-server` | 5 | `[Question N]` | La mémoire dynamique des VM de l'hôte HYP-01 | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1103 | `ws3-c5-e3` | `b3-windows-server` | 5 | `[Question N]` | La chaîne de disques de la VM de formation | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1104 | `ws3-c6-e1` | `b3-windows-server` | 6 | `[Question N]` | Le script d'approvisionnement du nouvel arrivant | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1105 | `ws3-c6-e2` | `b3-windows-server` | 6 | `[Question N]` | Le quorum du cluster CLU-BDD pendant la maintenance | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1106 | `ws3-c6-e3` | `b3-windows-server` | 6 | `[Question N]` | Le plan de sauvegarde de SRV-FICHIER | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1107 | `an3-c1-e1` | `b3-anglais` | 1 | `[Cas N]` | Analyseur et expanseur d’acronymes IT critiques | 4 | 26L / 23L | 0/4 | OPACITE_EX0_MASQUE |
| 1108 | `an3-c1-e2` | `b3-anglais` | 1 | `[Cas N]` | Linter de précision terminologique technique en anglais | 4 | 19L / 15L | 0/4 | OPACITE_EX0_MASQUE |
| 1109 | `an3-c1-e3` | `b3-anglais` | 1 | `[Cas N]` | Classificateur de modèle Cloud (IaaS vs PaaS vs SaaS) | 4 | 20L / 16L | 0/4 | OPACITE_EX0_MASQUE |
| 1110 | `an3-c2-e1` | `b3-anglais` | 2 | `[Cas N]` | Analyseur et auditeur de conformité RFC 2119 | 4 | 22L / 18L | 0/4 | OPACITE_EX0_MASQUE |
| 1111 | `an3-c2-e2` | `b3-anglais` | 2 | `[Cas N]` | Linter de documentation d’endpoints REST & OpenAPI | 4 | 19L / 15L | 0/4 | OPACITE_EX0_MASQUE · FUITE_SYNTAXE_PYTHON |
| 1112 | `an3-c2-e3` | `b3-anglais` | 2 | `[Cas N]` | Générateur de sommaire technique Markdown et slugification | 4 | 28L / 32L | 0/4 | FUITE_SYNTAXE_PYTHON |
| 1113 | `an3-c3-e1` | `b3-anglais` | 3 | `[Cas N]` | Analyseur de registre et tonalité d’emails IT professionnels | 4 | 31L / 15L | 0/4 | OPACITE_EX0_MASQUE · FUITE_SYNTAXE_PYTHON |
| 1114 | `an3-c3-e2` | `b3-anglais` | 3 | `[Cas N]` | Validateur de structure de rapport de bug technique | 4 | 32L / 15L | 0/4 | OPACITE_EX0_MASQUE |
| 1115 | `an3-c3-e3` | `b3-anglais` | 3 | `[Cas N]` | Générateur d’alerte d’escalade d’incident pour le management | 4 | 20L / 52L | 0/4 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1116 | `an3-c4-e1` | `b3-anglais` | 4 | `[Cas N]` | Parseur de compte-rendu de Stand-up Meeting Agile | 4 | 20L / 16L | 0/4 | OPACITE_EX0_MASQUE |
| 1117 | `an3-c4-e2` | `b3-anglais` | 4 | `[Cas N]` | Calculateur de conformité SLA, Uptime et pénalités | 4 | 20L / 16L | 0/4 | OPACITE_EX0_MASQUE · FUITE_SYNTAXE_PYTHON |
| 1118 | `an3-c4-e3` | `b3-anglais` | 4 | `[Cas N]` | Extracteur de rétrospective agile : Sentiments et plan d’action | 4 | 26L / 19L | 0/4 | OPACITE_EX0_MASQUE |
| 1119 | `an3-c5-e1` | `b3-anglais` | 5 | `[Cas N]` | Choisir un message de support clair et prudent | 4 | 20L / 16L | 0/4 | OPACITE_EX0_MASQUE |
| 1120 | `an3-c5-e2` | `b3-anglais` | 5 | `[Cas N]` | Matrice de sévérité d’incident et calcul de SLA de réponse | 4 | 20L / 16L | 0/4 | OPACITE_EX0_MASQUE |
| 1121 | `an3-c5-e3` | `b3-anglais` | 5 | `[Cas N]` | Validateur de Post-Mortem Blameless et chaîne des 5 Pourquoi | 4 | 41L / 15L | 0/4 | OPACITE_EX0_MASQUE |
| 1122 | `an3-c6-e1` | `b3-anglais` | 6 | `[Cas N]` | Validateur de structure de réponse d’entretien STAR | 4 | 35L / 15L | 0/4 | OPACITE_EX0_MASQUE |
| 1123 | `an3-c6-e2` | `b3-anglais` | 6 | `[Cas N]` | Analyseur de balisage verbal de présentation technique | 4 | 19L / 15L | 0/4 | OPACITE_EX0_MASQUE |
| 1124 | `an3-c6-e3` | `b3-anglais` | 6 | `[Cas N]` | Évaluateur de CV technique : Verbes d’action et mots-clés ATS | 4 | 36L / 15L | 0/4 | OPACITE_EX0_MASQUE · CORRUPTION_LEXICALE |
| 1125 | `az3-c1-e1` | `b3-cloud-azure` | 1 | `[Cas N]` | Analyse d’une hiérarchie et convention de nommage fictives | 4 | 23L / 18L | 0/4 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE · CORRUPTION_LEXICALE |
| 1126 | `az3-c1-e2` | `b3-cloud-azure` | 1 | `[Cas N]` | Sélecteur de région, Zones de disponibilité et Paires géographiques | 4 | 22L / 17L | 0/4 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 1127 | `az3-c1-e3` | `b3-cloud-azure` | 1 | `[Question N]` | Le budget Azure de la boutique Norenza | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1128 | `az3-c2-e1` | `b3-cloud-azure` | 2 | `[Question N]` | Les affectations RBAC de Delcourt Logistique | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1129 | `az3-c2-e2` | `b3-cloud-azure` | 2 | `[Question N]` | L'audit Azure Policy de Brume Diffusion | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1130 | `az3-c2-e3` | `b3-cloud-azure` | 2 | `[Question N]` | L'expiration des secrets du coffre Fortis Finance | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1131 | `az3-c3-e1` | `b3-cloud-azure` | 3 | `[Cas N]` | Dimensionneur de VM Azure et calcul de SLA combiné | 3 | 17L / 18L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1132 | `az3-c3-e2` | `b3-cloud-azure` | 3 | `[Question N]` | La règle d'autoscaling du VMSS de Rideline | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1133 | `az3-c3-e3` | `b3-cloud-azure` | 3 | `[Cas N]` | Gestionnaire de déploiement Azure App Service & Slot Swap | 3 | 21L / 19L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1134 | `az3-c4-e1` | `b3-cloud-azure` | 4 | `[Cas N]` | Calculateur d'adressage Azure VNet & Adresses IP réservées | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 1135 | `az3-c4-e2` | `b3-cloud-azure` | 4 | `[Question N]` | Le filtrage du portail des Ateliers Norvian | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1136 | `az3-c4-e3` | `b3-cloud-azure` | 4 | `[Question N]` | La topologie hub-and-spoke du groupe Palissy | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1137 | `az3-c5-e1` | `b3-cloud-azure` | 5 | `[Question N]` | Les paliers d'accès des archives de l'étude Daubrun | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1138 | `az3-c5-e2` | `b3-cloud-azure` | 5 | `[Cas N]` | Validateur de requêtes avec jetons SAS | 3 | 22L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1139 | `az3-c5-e3` | `b3-cloud-azure` | 5 | `[Question N]` | La politique de cycle de vie du cabinet Ombrelys | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1140 | `az3-c6-e1` | `b3-cloud-azure` | 6 | `[Question N]` | Les premières requêtes KQL du support de Tic-Tac Web | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1141 | `az3-c6-e2` | `b3-cloud-azure` | 6 | `[Question N]` | L'alerte CPU et le budget de la plateforme Mezzaluna | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1142 | `az3-c6-e3` | `b3-cloud-azure` | 6 | `[Question N]` | Le gabarit Bicep de la coopérative Ardoise | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1143 | `cr3-c1-e1` | `b3-cryptographie` | 1 | `[Cas N]` | Chiffrement et Déchiffrement de César et Substitution Affine | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 1144 | `cr3-c1-e2` | `b3-cryptographie` | 1 | `[Cas N]` | Chiffre Polyalphabétique de Vigenère et Masque Jetable (OTP) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 1145 | `cr3-c1-e3` | `b3-cryptographie` | 1 | `[Cas N]` | Analyse Fréquentielle et Indice de Coïncidence (IC) pour Cryptanalyse | 3 | 15L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE · CALCUL_IMPOSSIBLE_MAIN |
| 1146 | `cr3-c2-e1` | `b3-cryptographie` | 2 | `[Question N]` | La liaison radio du drone de surveillance | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1147 | `cr3-c2-e2` | `b3-cryptographie` | 2 | `[Question N]` | Le choix d'AES ou de RSA à la banque NordFinance | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1148 | `cr3-c2-e3` | `b3-cryptographie` | 2 | `[Question N]` | Le logo visible : audit des modes d'opération d'ArchivePlus | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1149 | `cr3-c3-e1` | `b3-cryptographie` | 3 | `[Question N]` | La vérification de l'image ISO du logiciel libre | 5 | 19L / 14L | 0/5 | CALCUL_IMPOSSIBLE_MAIN |
| 1150 | `cr3-c3-e2` | `b3-cryptographie` | 3 | `[Question N]` | Les webhooks signés de la plateforme de paiement | 5 | 19L / 14L | 0/5 | CALCUL_IMPOSSIBLE_MAIN |
| 1151 | `cr3-c3-e3` | `b3-cryptographie` | 3 | `[Question N]` | L'audit des mots de passe du portail intranet | 5 | 19L / 14L | 0/5 | CALCUL_IMPOSSIBLE_MAIN |
| 1152 | `cr3-c4-e1` | `b3-cryptographie` | 4 | `[Question N]` | Le déchiffrement affine du journal du club | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1153 | `cr3-c4-e2` | `b3-cryptographie` | 4 | `[Question N]` | L'échange de clés des deux agences de presse | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1154 | `cr3-c4-e3` | `b3-cryptographie` | 4 | `[Question N]` | Le badge RSA pédagogique du fablab | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1155 | `cr3-c5-e1` | `b3-cryptographie` | 5 | `[Cas N]` | Simulateur de Signature Numérique et Vérification (RSA Sign & Verify) | 4 | 19L / 14L | 0/4 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE · FUITE_SYNTAXE_PYTHON · CALCUL_IMPOSSIBLE_MAIN |
| 1156 | `cr3-c5-e2` | `b3-cryptographie` | 5 | `[Cas N]` | Contrôle Partiel d’un Nom DNS SAN et des Dates d’un Certificat X.509 | 7 | 31L / 23L | 0/7 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 1157 | `cr3-c5-e3` | `b3-cryptographie` | 5 | `[Cas N]` | Contrôle Partiel de Chaîne PKI et de Liste de Révocation Fictive | 5 | 38L / 17L | 0/5 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 1158 | `cr3-c6-e1` | `b3-cryptographie` | 6 | `[Cas N]` | Analyseur de Suite Cryptographique TLS (Cipher Suite Parser) | 7 | 31L / 23L | 0/7 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE · CALCUL_IMPOSSIBLE_MAIN |
| 1159 | `cr3-c6-e2` | `b3-cryptographie` | 6 | `[Cas N]` | Analyse illustrative des phases TLS 1.3 et de la confidentialité persistante (PFS) | 7 | 31L / 23L | 0/7 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE · CALCUL_IMPOSSIBLE_MAIN |
| 1160 | `cr3-c6-e3` | `b3-cryptographie` | 6 | `[Question N]` | Préparer la migration post-quantique du groupe Meridor | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1161 | `gcp3-c1-e1` | `b3-google-cloud` | 1 | `[Question N]` | La hiérarchie de ressources de la scale-up Verdalia | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1162 | `gcp3-c1-e2` | `b3-google-cloud` | 1 | `[Cas N]` | Sélecteur de Région et Répartition Multi-Zones GCP | 7 | 31L / 24L | 0/7 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 1163 | `gcp3-c1-e3` | `b3-google-cloud` | 1 | `[Question N]` | Quotas, facturation et configurations gcloud de Norvelia | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1164 | `gcp3-c2-e1` | `b3-google-cloud` | 2 | `[Cas N]` | Analyse de liaisons IAM et audit des rôles de base | 3 | 20L / 17L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1165 | `gcp3-c2-e2` | `b3-google-cloud` | 2 | `[Question N]` | Moindre privilège : les rôles de CargoLys | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1166 | `gcp3-c2-e3` | `b3-google-cloud` | 2 | `[Question N]` | Comptes de service et clés de Vitalis Santé | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1167 | `gcp3-c3-e1` | `b3-google-cloud` | 3 | `[Question N]` | Dimensionner et chiffrer les VM de Bistronomie | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1168 | `gcp3-c3-e2` | `b3-google-cloud` | 3 | `[Question N]` | L'auto-scaling du MIG de Festilia | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1169 | `gcp3-c3-e3` | `b3-google-cloud` | 3 | `[Question N]` | Serverless : Cloud Run et App Engine pour SnapPhoto | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1170 | `gcp3-c4-e1` | `b3-google-cloud` | 4 | `[Question N]` | Le plan d'adressage VPC de Voltalys | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1171 | `gcp3-c4-e2` | `b3-google-cloud` | 4 | `[Question N]` | Les règles de pare-feu du VPC de Claravue | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1172 | `gcp3-c4-e3` | `b3-google-cloud` | 4 | `[Question N]` | Interconnexions et répartiteur global : HeliosPay | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1173 | `gcp3-c5-e1` | `b3-google-cloud` | 5 | `[Cas N]` | Analyse du cycle de vie et des classes Cloud Storage | 5 | 23L / 17L | 0/5 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 1174 | `gcp3-c5-e2` | `b3-google-cloud` | 5 | `[Cas N]` | Sélecteur de données GCP et objectifs de disponibilité | 7 | 37L / 29L | 0/7 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 1175 | `gcp3-c5-e3` | `b3-google-cloud` | 5 | `[Cas N]` | Analyse de messages et de relivraison Pub/Sub | 5 | 27L / 23L | 0/5 | OPACITE_EX0_MASQUE · TAKEAWAY_MECANIQUE |
| 1176 | `gcp3-c6-e1` | `b3-google-cloud` | 6 | `[Question N]` | Chercher un incident dans Cloud Logging : TransVille | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1177 | `gcp3-c6-e2` | `b3-google-cloud` | 6 | `[Question N]` | Budgets, alertes et remises : le FinOps de Pixelforge | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1178 | `gcp3-c6-e3` | `b3-google-cloud` | 6 | `[Question N]` | Auditer le manifeste Terraform de NordShield | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1179 | `hk3-c1-e1` | `b3-hacking` | 1 | `[Question N]` | Le mandat du pentest de la mairie de Saint-Amand | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1180 | `hk3-c1-e2` | `b3-hacking` | 1 | `[Question N]` | Le score CVSS de la faille de l'espace client d'Aérovel | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1181 | `hk3-c1-e3` | `b3-hacking` | 1 | `[Question N]` | La kill chain de l'intrusion chez Fabralux | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1182 | `hk3-c2-e1` | `b3-hacking` | 2 | `[Question N]` | La collecte passive avant le bug bounty de Petibonum | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1183 | `hk3-c2-e2` | `b3-hacking` | 2 | `[Question N]` | L'audit DNS et anti-usurpation de la ville de Saint-Rémy | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1184 | `hk3-c2-e3` | `b3-hacking` | 2 | `[Cas N]` | Comparaison de réponses DNS avec une adresse témoin | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1185 | `hk3-c3-e1` | `b3-hacking` | 3 | `[Question N]` | Le scan Nmap autorisé du serveur de la scierie Dumoulin | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1186 | `hk3-c3-e2` | `b3-hacking` | 3 | `[Question N]` | Les bannières obsolètes du serveur de recette de DevFan | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1187 | `hk3-c3-e3` | `b3-hacking` | 3 | `[Cas N]` | Recherche simulée dans une liste de communautés SNMP | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1188 | `hk3-c4-e1` | `b3-hacking` | 4 | `[Question N]` | Le classement OWASP du site de l'association Vél'Eau | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1189 | `hk3-c4-e2` | `b3-hacking` | 4 | `[Question N]` | Le journal d'attaques du portail santé Mylifeline | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1190 | `hk3-c4-e3` | `b3-hacking` | 4 | `[Question N]` | De la lecture de fichiers au web shell : la chaîne d'exploitation d'Alpaga | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1191 | `hk3-c5-e1` | `b3-hacking` | 5 | `[Question N]` | L'audit des binaires SUID du serveur de la coopérative Solvigne | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1192 | `hk3-c5-e2` | `b3-hacking` | 5 | `[Question N]` | Le fichier sudoers du serveur de l'agence Weblane | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1193 | `hk3-c5-e3` | `b3-hacking` | 5 | `[Question N]` | L'écrasement de l'adresse de retour du service borne de Navik | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1194 | `hk3-c6-e1` | `b3-hacking` | 6 | `[Cas N]` | Recherche illustrative de signatures textuelles | 3 | 15L / 12L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1195 | `hk3-c6-e2` | `b3-hacking` | 6 | `[Cas N]` | Recherche de motifs de persistance Linux | 3 | 15L / 11L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1196 | `hk3-c6-e3` | `b3-hacking` | 6 | `[Question N]` | La matrice des risques du rapport de l'hôpital Ventalis | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1197 | `aws3-c1-e1` | `b3-cloud-aws` | 1 | `[Question N]` | Le lancement européen de la plateforme Verdolivr | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1198 | `aws3-c1-e2` | `b3-cloud-aws` | 1 | `[Question N]` | L'audit de responsabilité partagée du site marchand Vitrio | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1199 | `aws3-c1-e3` | `b3-cloud-aws` | 1 | `[Question N]` | La disponibilité multi-AZ de la billetterie Skena | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1200 | `aws3-c2-e1` | `b3-cloud-aws` | 2 | `[Question N]` | La politique IAM du service facturation de Meridiem | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1201 | `aws3-c2-e2` | `b3-cloud-aws` | 2 | `[Question N]` | L'audit des clés d'accès de Norvia | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1202 | `aws3-c2-e3` | `b3-cloud-aws` | 2 | `[Question N]` | La gouvernance multi-comptes du groupe Vantara | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1203 | `aws3-c3-e1` | `b3-cloud-aws` | 3 | `[Question N]` | Le dimensionnement des serveurs de Culinia | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1204 | `aws3-c3-e2` | `b3-cloud-aws` | 3 | `[Question N]` | Les modèles d'achat EC2 de Diagora | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1205 | `aws3-c3-e3` | `b3-cloud-aws` | 3 | `[Question N]` | L'architecture Auto Scaling des ventes privées Eclat | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1206 | `aws3-c4-e1` | `b3-cloud-aws` | 4 | `[Cas N]` | Calculateur de Sous-réseaux CIDR & Adresses Réservées AWS | 3 | 15L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1207 | `aws3-c4-e2` | `b3-cloud-aws` | 4 | `[Question N]` | Les tables de routage du VPC de l'agence Pixeline | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1208 | `aws3-c4-e3` | `b3-cloud-aws` | 4 | `[Question N]` | Le pare-feu du VPC de la fintech Palladium | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1209 | `aws3-c5-e1` | `b3-cloud-aws` | 5 | `[Question N]` | La facture S3 de l'agence photographique GrandAngle | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1210 | `aws3-c5-e2` | `b3-cloud-aws` | 5 | `[Question N]` | La base de données du comparateur Assurio | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1211 | `aws3-c5-e3` | `b3-cloud-aws` | 5 | `[Question N]` | La capacité provisionnée de la table DynamoDB de Notifly | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1212 | `aws3-c6-e1` | `b3-cloud-aws` | 6 | `[Question N]` | La facture Lambda du service Vignetta | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1213 | `aws3-c6-e2` | `b3-cloud-aws` | 6 | `[Question N]` | Le découplage des commandes de l'épicerie Vitabio | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1214 | `aws3-c6-e3` | `b3-cloud-aws` | 6 | `[Question N]` | La facture mensuelle du service de podcasts Streamly | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1215 | `sup3-c1-e1` | `b3-supervision` | 1 | `[Cas N]` | Calculateur de Disponibilité SLA, MTBF et MTTR | 3 | 15L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1216 | `sup3-c1-e2` | `b3-supervision` | 1 | `[Question N]` | MTBF et MTTR du service de paiement PayFlux | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1217 | `sup3-c1-e3` | `b3-supervision` | 1 | `[Cas N]` | Auditeur de Respect SLO et Budget d’Erreur (Error Budget) | 3 | 15L / 13L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) · TAKEAWAY_MECANIQUE |
| 1218 | `sup3-c2-e1` | `b3-supervision` | 2 | `[Question N]` | Les protocoles de collecte du nouveau campus de ValRomane | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1219 | `sup3-c2-e2` | `b3-supervision` | 2 | `[Question N]` | Décoder les OIDs MIB-2 du commutateur de la mairie de Portval | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1220 | `sup3-c2-e3` | `b3-supervision` | 2 | `[Question N]` | Facility et sévérité : les trames syslog du pare-feu de FortVille | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1221 | `sup3-c3-e1` | `b3-supervision` | 3 | `[Question N]` | Lire les plugins Nagios du serveur web d'Aquaparc | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1222 | `sup3-c3-e2` | `b3-supervision` | 3 | `[Question N]` | Le trigger Zabbix à hystérésis du serveur de calcul NovaGrid | 5 | 19L / 14L | 0/5 | ⚠️ **RUPTURE PRÉREQUIS** : Évalue l’hystérésis Zabbix au Ch. 3 (enseignée au Ch. 6, `EXO-E09`) |
| 1223 | `sup3-c3-e3` | `b3-supervision` | 3 | `[Question N]` | Escalade et acquittement : la nuit du NAS de StudioSon | 5 | 20L / 14L | 0/5 | ⚠️ **HORS COURS** : Q5 exige `"le post-mortem"` (0 occurrence dans les 6 chapitres, `EXO-E09`) |
| 1224 | `sup3-c4-e1` | `b3-supervision` | 4 | `[Question N]` | Les quatre types de métriques de la plateforme StreamVOD | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1225 | `sup3-c4-e2` | `b3-supervision` | 4 | `[Question N]` | Le rate() de l'API de suivi de colis LivraisonPlus | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1226 | `sup3-c4-e3` | `b3-supervision` | 4 | `[Question N]` | Alertmanager : silences et routage pendant la migration de ShopExpress | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1227 | `sup3-c5-e1` | `b3-supervision` | 5 | `[Question N]` | Les journaux d'accès Nginx de la librairie LivrExpress | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1228 | `sup3-c5-e2` | `b3-supervision` | 5 | `[Question N]` | Le débit de journaux de la vente flash de PrimStyle | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1229 | `sup3-c5-e3` | `b3-supervision` | 5 | `[Question N]` | Corréler trois sources : l'intrusion du serveur de paie de ComptaPlus | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1230 | `sup3-c6-e1` | `b3-supervision` | 6 | `[Question N]` | Le flapping du capteur de température de la salle serveurs Datalium | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1231 | `sup3-c6-e2` | `b3-supervision` | 6 | `[Question N]` | La saturation du disque de la base de données SerenData | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1232 | `sup3-c6-e3` | `b3-supervision` | 6 | `[Question N]` | La panne détectée trop tard : le cache Redis de MediaPlace | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1233 | `vo3-c1-e1` | `b3-voip` | 1 | `[Cas N]` | Calculateur de Débit Voix & Bande Passante Réseau | 2 | 14L / 14L | 0/2 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(2) · TAKEAWAY_MECANIQUE |
| 1234 | `vo3-c1-e2` | `b3-voip` | 1 | `[Question N]` | Le diagnostic qualité des liaisons ToIP de Norvia Logistique | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1235 | `vo3-c1-e3` | `b3-voip` | 1 | `[Question N]` | La numérisation vocale du standard de l'opérateur TéléSud | 6 | 22L / 17L | 0/6 | ❌ **FAUX NÉGATIF UNITÉ** : Rejette `"6800 Hz"` (`hz` absent de `ANALYSE_UNIT_SUFFIX`, `EXO-E08`) |
| 1236 | `vo3-c2-e1` | `b3-voip` | 2 | `[Question N]` | Le premier appel SIP de l'entreprise Alpacom | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1237 | `vo3-c2-e2` | `b3-voip` | 2 | `[Question N]` | La négociation SDP de la visioconférence BioMédia | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1238 | `vo3-c2-e3` | `b3-voip` | 2 | `[Question N]` | La capture RTP du webinaire du Cnam Pays de la Loire | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1239 | `vo3-c3-e1` | `b3-voip` | 3 | `[Question N]` | Les postes du cabinet Vergnet & Associés | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1240 | `vo3-c3-e2` | `b3-voip` | 3 | `[Question N]` | La messagerie vocale du cabinet Vergnet | 5 | 19L / 14L | 0/5 | ❌ **CONTRADICTION EXEMPLE** : L’exemple affiche `"8 000 octets/s"` mais Q4 rejette `"/s"` (`EXO-E07`) |
| 1241 | `vo3-c3-e3` | `b3-voip` | 3 | `[Question N]` | Les enregistrements SIP du serveur de Vergnet & Associés | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1242 | `vo3-c4-e1` | `b3-voip` | 4 | `[Question N]` | Le menu vocal du standard d'UrgenceFuite | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1243 | `vo3-c4-e2` | `b3-voip` | 4 | `[Question N]` | Les masques de numérotation de la mutuelle Solidia | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1244 | `vo3-c4-e3` | `b3-voip` | 4 | `[Question N]` | La navigation dans le SVI d'AssurPharma | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1245 | `vo3-c5-e1` | `b3-voip` | 5 | `[Question N]` | Le dimensionnement du standard de la clinique Saint-Roch | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1246 | `vo3-c5-e2` | `b3-voip` | 5 | `[Question N]` | L'audit QoS du lycée technique Vercors | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1247 | `vo3-c5-e3` | `b3-voip` | 5 | `[Cas N]` | Observer les mappages STUN avant les vérifications ICE | 2 | 12L / 11L | 0/2 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(2) · TAKEAWAY_MECANIQUE |
| 1248 | `vo3-c6-e1` | `b3-voip` | 6 | `[Question N]` | La file d'attente du support d'Informatique Plus | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1249 | `vo3-c6-e2` | `b3-voip` | 6 | `[Question N]` | Le choix du trunk SIP pour le traiteur Delicealim | 5 | 19L / 14L | 0/5 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1250 | `vo3-c6-e3` | `b3-voip` | 6 | `[Question N]` | L'attaque brute-force sur l'IPBX de Delicealim | 6 | 22L / 17L | 0/6 | ✅ Conforme (exécution locale & énoncé aligné) |
| 1251 | `vrt3-c1-e1` | `b3-virtualisation` | 1 | `[Cas N]` | Calculateur de Ratio de Surallocation CPU (vCPU-to-pCPU Overcommitment) | 3 | 20L / 20L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1252 | `vrt3-c1-e2` | `b3-virtualisation` | 1 | `[Cas N]` | Estimateur de Mémoire Vive & Gestion des Mécanismes de Récupération (Ballooning, TPS, Swap) | 3 | 17L / 17L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1253 | `vrt3-c1-e3` | `b3-virtualisation` | 1 | `[Cas N]` | Comparateur de Performance I/O & Latence Hyperviseur (Type 1 vs Type 2 vs Conteneur) | 3 | 18L / 19L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1254 | `vrt3-c2-e1` | `b3-virtualisation` | 2 | `[Cas N]` | Parseur de Fichier de Configuration VM .vmx & Validateur d'Options Matérielles | 3 | 28L / 14L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1255 | `vrt3-c2-e2` | `b3-virtualisation` | 2 | `[Cas N]` | Calculateur d'Espace Disque & Arborescence de Snapshots VM (Delta VMDKs) | 3 | 17L / 18L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1256 | `vrt3-c2-e3` | `b3-virtualisation` | 2 | `[Cas N]` | Ordonnanceur de Pools de Ressources vCenter (Shares, Reservations, Limits CPU) | 3 | 22L / 19L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1257 | `vrt3-c3-e1` | `b3-virtualisation` | 3 | `[Cas N]` | Dimensionneur de Datastores VMFS & Provisionnement de Disques (Thin vs Thick) | 3 | 17L / 17L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1258 | `vrt3-c3-e2` | `b3-virtualisation` | 3 | `[Cas N]` | Calculateur de Capacité Utile vSAN & Politiques SPBM (FTT / RAID-1 / RAID-5) | 3 | 18L / 19L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1259 | `vrt3-c3-e3` | `b3-virtualisation` | 3 | `[Cas N]` | Moteur d'Arbitrage Multipathing MPIO (Round Robin & Fixed) | 3 | 27L / 14L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1260 | `vrt3-c4-e1` | `b3-virtualisation` | 4 | `[Cas N]` | Validateur de Configuration vSwitch & Modes de Balisage VLAN (VST, EST, VGT) | 3 | 17L / 18L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1261 | `vrt3-c4-e2` | `b3-virtualisation` | 4 | `[Cas N]` | Simulateur de Politiques de Sécurité vSwitch (Promiscuous, MAC Changes, Forged Transmits) | 3 | 16L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1262 | `vrt3-c4-e3` | `b3-virtualisation` | 4 | `[Cas N]` | Calculateur de Régulation de Trafic Réseau (Traffic Shaping : Average, Peak, Burst Size) | 3 | 16L / 16L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1263 | `vrt3-c5-e1` | `b3-virtualisation` | 5 | `[Cas N]` | Modèle simplifié de deux passes de pré-copie vMotion | 3 | 18L / 19L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1264 | `vrt3-c5-e2` | `b3-virtualisation` | 5 | `[Cas N]` | Calculateur d'Admission Control vSphere HA (Pourcentage de Cluster Réservé) | 3 | 17L / 17L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1265 | `vrt3-c5-e3` | `b3-virtualisation` | 5 | `[Cas N]` | Moteur de Recommandations DRS & Règles d'Anti-Affinité | 3 | 21L / 14L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1266 | `vrt3-c6-e1` | `b3-virtualisation` | 6 | `[Cas N]` | Parseur de Métadonnées XenServer / Citrix Hypervisor & Rôles Dom0 / DomU | 3 | 16L / 17L | 0/3 | ⚠️ **HORS COURS** : Évalue `Dom0`/`DomU` et `PV`/`HVM` (Xen) absents du Ch. 6 (`EXO-E09`) · OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1267 | `vrt3-c6-e2` | `b3-virtualisation` | 6 | `[Cas N]` | Dimensionneur de Catalogue VDI (Postes Virtuels, IOPS par Utilisateur, RAM & Stockage) | 3 | 16L / 17L | 0/3 | OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |
| 1268 | `vrt3-c6-e3` | `b3-virtualisation` | 6 | `[Cas N]` | Calculateur de RPO/RTO & Volumétrie Sauvegarde Incrémentielle CBT (Changed Block Tracking) | 3 | 16L / 16L | 0/3 | ❌ **PIÈGE D’ARRONDI P0** : Affiche `INC:30.7GB` mais additionne `30.72 * 29` pour exiger `1914.9GB` au lieu de `1914.3GB` (`EXO-E04`) · OPACITE_EX0_MASQUE · TESTS_FAIBLES(3) |

---

## 3. Audit Individuel des 12 Projets Guidés `preparation-web` (`server/preparation-content.js` & `server/routes/preparation.js`)

| # | ID Projet | Titre du Projet | Balises HTML vérifiées (`VALIDATION_RULES`) | Règles JS (`BEHAVIOR_RULES`) | Diagnostic Technique & Pédagogique (Niveau 3) |
|---:|---|---|---|---:|---|
| 1 | `prep-proj-1` | 1. Carte de profil | `<section>`, `<img>`, `<h1>`, `<p>`, `<ul>`, `<li>`, `<a>` | 0 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |
| 2 | `prep-proj-2` | 2. Fiche produit | `<article>`, `<img>`, `<h2>`, `<p>`, `<ul>`, `<li>`, `<button>` | 0 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |
| 3 | `prep-proj-3` | 3. Formulaire | `<form>`, `<label>`, `<input>`, `<textarea>`, `<select>`, `<button>` | 0 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |
| 4 | `prep-proj-4` | 4. Mini CV | `<header>`, `<section>`, `<h1>`, `<h2>`, `<p>`, `<ul>`, `<li>`, `<a>` | 0 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |
| 5 | `prep-proj-5` | 5. Mini portfolio | `<main>`, `<section>`, `<h1>`, `<h2>`, `<article>`, `<p>`, `<ul>`, `<li>`, `<a>` | 0 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |
| 6 | `prep-proj-6` | 6. Message dynamique | Aucune | 4 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |
| 7 | `prep-proj-7` | 7. Carte interactive | Aucune | 4 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |
| 8 | `prep-proj-8` | 8. Compteur | Aucune | 3 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |
| 9 | `prep-proj-9` | 9. Quiz | Aucune | 2 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |
| 10 | `prep-proj-10` | 10. Todo list | Aucune | 2 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |
| 11 | `prep-proj-11` | 11. Calculatrice | Aucune | 2 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |
| 12 | `prep-proj-12` | 12. Pierre Papier Ciseaux | `<button>` | 3 regex | ❌ **VALIDATION STATIQUE CONTOURNABLE (`EXO-E10` / `SEC-008`)** : vérifié par regex (`hasTag`, `hasExactClass`, `testJsPattern` contournable par un commentaire JS), déblocage `/solution` falsifiable via `attempts: 2` client, XP `/validate` falsifiables, et interface cassée sur mobile (`UX-005`). |

---

## 4. Audit Individuel des 8 Épreuves Pratiques `epreuves/index.html` (Simulateur B2)

| # | Sujet d’Épreuve B2 | Attributs du Widget Monaco | Lignes du Starter | 1re ligne injectée dans `data-lab-starter` | Diagnostic Technique & Pédagogique (Niveau 3) |
|---:|---|---|---:|---|---|
| 1 | 1. Épreuve de Probabilités (Bachelor 2 IT) | `class="lab" data-lab data-language="python" data-height="300" data-languages="1"` | **18 lignes** | `def bayes_conditional(p_a, p_b_given_a, p_b_given_not_a):` | ❌ **ÉVALUATION FACTICE (`EXO-E10` / `PED-E21` / `SRC-E56`)** : (1) **100 % du corrigé officiel est pré-rempli dans `data-lab-starter`** ; (2) aucun `data-exercise` n’est branché ; (3) la table de résultats affiche `<td>Validé</td>` en dur (`L1656-1663`) et ajoute **`+ 10/20` d’office** (`L1799`), garantissant `10/20 (« Admis »)` même avec 0 bonne réponse au QCM ! |
| 2 | 2. Recherche Opérationnelle &amp; Simplexe (B2 IT) | `class="lab" data-lab data-language="python" data-height="300" data-languages="1"` | **28 lignes** | `# Résolution du problème d'optimisation de l'examen` | ❌ **ÉVALUATION FACTICE (`EXO-E10` / `PED-E21` / `SRC-E56`)** : (1) **100 % du corrigé officiel est pré-rempli dans `data-lab-starter`** ; (2) aucun `data-exercise` n’est branché ; (3) la table de résultats affiche `<td>Validé</td>` en dur (`L1656-1663`) et ajoute **`+ 10/20` d’office** (`L1799`), garantissant `10/20 (« Admis »)` même avec 0 bonne réponse au QCM ! |
| 3 | 3. Réseau Informatique (CCNA 2) | `class="lab" data-lab data-language="python" data-height="300" data-languages="1"` | **16 lignes** | `# Calcul et découpage VLSM pour 4 sous-réseaux /26` | ❌ **ÉVALUATION FACTICE (`EXO-E10` / `PED-E21` / `SRC-E56`)** : (1) **100 % du corrigé officiel est pré-rempli dans `data-lab-starter`** ; (2) aucun `data-exercise` n’est branché ; (3) la table de résultats affiche `<td>Validé</td>` en dur (`L1656-1663`) et ajoute **`+ 10/20` d’office** (`L1799`), garantissant `10/20 (« Admis »)` même avec 0 bonne réponse au QCM ! |
| 4 | 4. Administration des Machines Virtuelles | `class="lab" data-lab data-language="bash" data-height="300" data-languages="1"` | **18 lignes** | `#!/bin/bash` | ❌ **ÉVALUATION FACTICE (`EXO-E10` / `PED-E21` / `SRC-E56`)** : (1) **100 % du corrigé officiel est pré-rempli dans `data-lab-starter`** ; (2) aucun `data-exercise` n’est branché ; (3) la table de résultats affiche `<td>Validé</td>` en dur (`L1656-1663`) et ajoute **`+ 10/20` d’office** (`L1799`), garantissant `10/20 (« Admis »)` même avec 0 bonne réponse au QCM ! |
| 5 | 5. Programmation C# &amp; POO | `class="lab" data-lab data-language="csharp" data-height="330" data-languages="1"` | **57 lignes** | `using System;` | ❌ **ÉVALUATION FACTICE (`EXO-E10` / `PED-E21` / `SRC-E56`)** : (1) **100 % du corrigé officiel est pré-rempli dans `data-lab-starter`** ; (2) aucun `data-exercise` n’est branché ; (3) la table de résultats affiche `<td>Validé</td>` en dur (`L1656-1663`) et ajoute **`+ 10/20` d’office** (`L1799`), garantissant `10/20 (« Admis »)` même avec 0 bonne réponse au QCM ! |
| 6 | 6. Programmation Orientée Objet en PHP | `class="lab" data-lab data-language="php" data-height="340" data-languages="1"` | **58 lignes** | `<?php` | ❌ **ÉVALUATION FACTICE (`EXO-E10` / `PED-E21` / `SRC-E56`)** : (1) **100 % du corrigé officiel est pré-rempli dans `data-lab-starter`** ; (2) aucun `data-exercise` n’est branché ; (3) la table de résultats affiche `<td>Validé</td>` en dur (`L1656-1663`) et ajoute **`+ 10/20` d’office** (`L1799`), garantissant `10/20 (« Admis »)` même avec 0 bonne réponse au QCM ! |
| 7 | 7. Modélisation UML &amp; Diagrammes de Classes | `class="lab" data-lab data-language="python" data-height="320" data-languages="1"` | **42 lignes** | `# Implémentation orientée objet du diagramme de classes UML de l'examen` | ❌ **ÉVALUATION FACTICE (`EXO-E10` / `PED-E21` / `SRC-E56`)** : (1) **100 % du corrigé officiel est pré-rempli dans `data-lab-starter`** ; (2) aucun `data-exercise` n’est branché ; (3) la table de résultats affiche `<td>Validé</td>` en dur (`L1656-1663`) et ajoute **`+ 10/20` d’office** (`L1799`), garantissant `10/20 (« Admis »)` même avec 0 bonne réponse au QCM ! |
| 8 | 8. Programmation Orientée Objet et Java | `class="lab" data-lab data-language="java" data-height="350" data-languages="1"` | **64 lignes** | `public class CompteBancaire {` | ❌ **ÉVALUATION FACTICE (`EXO-E10` / `PED-E21` / `SRC-E56`)** : (1) **100 % du corrigé officiel est pré-rempli dans `data-lab-starter`** ; (2) aucun `data-exercise` n’est branché ; (3) la table de résultats affiche `<td>Validé</td>` en dur (`L1656-1663`) et ajoute **`+ 10/20` d’office** (`L1799`), garantissant `10/20 (« Admis »)` même avec 0 bonne réponse au QCM ! |
