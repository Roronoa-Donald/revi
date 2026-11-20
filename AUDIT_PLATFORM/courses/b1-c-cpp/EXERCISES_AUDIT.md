# Audit du cours : b1-c-cpp — Langage C & C++ (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-c-cpp`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 24 exercices (`server/exercises/b1-c-cpp.js`)

| ID | Ch. | Niv. | Lang. | Titre | Ex. / Tests | Compile `-Wall -Wextra` & passe | Anomalies majeures (12 critères) |
|---|---:|:---:|:---:|---|---:|:---:|---|
| `c-c1-e1` | 1 | `n1` | `c` | Premier affichage personnalisé | 1 / 4 | Oui | **CRITIQUE** : starter place `scanf(" %c", &initiale);` hors zone à compléter, mais `tests[3]` (`Entrée vide EOF`, `stdin: ""`) attend sortie vide — compléter naïvement le `/* À compléter */` produit `"Bonjour, \u0000 !\n"` et **échoue** ! |
| `c-c1-e2` | 1 | `n1` | `c` | Somme de deux nombres | 1 / 3 | Oui | Conforme (attention aux entrées valides uniquement) |
| `c-c1-e3` | 1 | `n2` | `c` | Deux valeurs scalaires dans une phrase | 1 / 3 | Oui | Starter utilise `double` avec `%lf` avant le Ch. 2 (le Ch. 1 enseigne surtout `%f`) |
| `c-c2-e1` | 2 | `n2` | `c` | Conversion Celsius vers Fahrenheit | 1 / 3 | Oui | Conforme |
| `c-c2-e2` | 2 | `n2` | `c` | Aire et périmètre d’un rectangle | 1 / 3 | Oui | Conforme |
| `c-c2-e3` | 2 | `n3` | `c` | Moyenne de trois notes | 1 / 3 | Oui | Conforme (bien pensé contre la division entière) |
| `c-c3-e1` | 3 | `n2` | `c` | Plus grand de trois nombres | 1 / 3 | Oui | Conforme (teste aussi les négatifs et ex æquo) |
| `c-c3-e2` | 3 | `n3` | `c` | Table de multiplication | 1 / 3 | Oui | Conforme |
| `c-c3-e3` | 3 | `n3` | `c` | Somme des entiers de 1 à n | 1 / 3 | Oui | Conforme (`n = 0` bien testé) |
| `c-c4-e1` | 4 | `n3` | `c` | Somme et maximum d’un tableau | 1 / 4 | Oui | Conforme (attention si `n == 0` non testé mais borne implicite `n >= 1`) |
| `c-c4-e2` | 4 | `n3` | `c` | Compter les voyelles d’un mot | 1 / 4 | Oui | **CRITIQUE** : même piège `EOF` que `c-c1-e1` : starter impose `scanf("%127s", mot);` mais `tests[3]` (`Entrée vide EOF`, `stdin: ""`) attend `""` ; `%127s` jamais expliqué en Ch. 4 |
| `c-c4-e3` | 4 | `n4` | `c` | Afficher un tableau à l’envers | 1 / 3 | Oui | Conforme (contraintes de formatage sans espace final bien testées) |
| `c-c5-e1` | 5 | `n3` | `c` | Une fonction qui renvoie une valeur | 1 / 3 | Oui | Conforme (`carre`) |
| `c-c5-e2` | 5 | `n3` | `c` | Fonction de test booléenne | 1 / 3 | Oui | Conforme (`est_pair` avec `stdbool.h` ou `int`) |
| `c-c5-e3` | 5 | `n4` | `c` | Factorielle d’un entier | 1 / 3 | Oui | Conforme (`0! = 1` testé) |
| `c-c6-e1` | 6 | `n3` | `c` | Échanger deux valeurs par pointeurs | 1 / 3 | Oui | Conforme |
| `c-c6-e2` | 6 | `n4` | `c` | Deux résultats par paramètres de sortie | 1 / 3 | Oui | Conforme |
| `c-c6-e3` | 6 | `n4` | `c` | Parcourir un tableau par pointeur | 1 / 3 | Oui | Conforme |
| `c-c7-e1` | 7 | `n4` | `c` | Structurer un point | 1 / 3 | Oui | Ne couvre ni `typedef`, ni `->`, ni `FILE *` |
| `c-c7-e2` | 7 | `n4` | `c` | Fiche d’un étudiant | 1 / 3 | Oui | Ne couvre ni `typedef`, ni `->`, ni `FILE *` |
| `c-c7-e3` | 7 | `n4` | `c` | Structure passée à une fonction | 1 / 3 | Oui | **Incohérence `takeaway`** : vante `struct Point *p` et `p->champ` alors que l’exercice passe `struct Rectangle r` par valeur (`r.largeur`). Aucun exercice du Ch. 7 ne teste `FILE *` |
| `c-c8-e1` | 8 | `n4` | `cpp` | Entrées/sorties C++ | 1 / 3 | Oui | Conforme (`takeaway` mentionne `std::fixed + setprecision` absents de la leçon Ch. 8) |
| `c-c8-e2` | 8 | `n4` | `cpp` | Première classe C++ | 1 / 3 | Oui | `takeaway` parle d’attributs `private` et de constructeurs alors que la leçon et le starter utilisent des attributs `public` sans constructeur |
| `c-c8-e3` | 8 | `n5` | `cpp` | Conteneur dynamique | 1 / 3 | Oui | Ne pratique ni `push_back()`, ni `new`/`delete[]` enseignés en Ch. 8 |

*(Compilation et exécution vérifiées en session via `gcc -std=c11 -O2 -Wall -Wextra` et `g++ -std=c++17 -O2 -Wall -Wextra` : les 24 solutions compilent et passent tous leurs exemples et tests ; un test expérimental a confirmé que compléter naïvement le starter de `c-c1-e1` produit `"Bonjour, \u0000 !\n"` sur `stdin: ""` et échoue au test 4.)*

### Analyse détaillée des exercices problématiques (12 critères)

1. **`c-c1-e1` — Premier affichage personnalisé (`server/exercises/b1-c-cpp.js:24-73`)**
   - **Brief** : `Le programme reçoit l’initiale d’un prénom (un seul caractère, type char) sur l’entrée standard. Affichez la phrase Bonjour, <initiale> !.`
   - **Starter** : `char initiale;\n    scanf(" %c", &initiale);\n\n    /* À compléter : afficher « Bonjour, <initiale> ! ». */`
   - **Tests** : `tests[3]` = `{ label: "Entrée vide EOF", stdin: "", expected: "" }`.
   - **Problèmes (Consigne, Préparation, Starter, Correction)** :
     - Le starter fournit déjà la ligne `scanf(" %c", &initiale);` au-dessus du marqueur `/* À compléter */`, laissant croire à un débutant au chapitre 1 que la lecture est déjà gérée.
     - Ni le `brief`, ni aucun des 3 `hints`, ni le chapitre 1 n’évoquent l’entrée vide (`EOF`) ni la valeur de retour `!= 1` de `scanf` !
     - Un étudiant écrivant logiquement `printf("Bonjour, %c !\n", initiale);` sous le commentaire lit une variable `initiale` non initialisée (comportement indéfini en C : affiche `Bonjour, \0 !` sous `gcc -O2` dans notre test) et est rejeté sans comprendre pourquoi sur un test caché `Entrée vide EOF`.

2. **`c-c4-e2` — Compter les voyelles d’un mot (`server/exercises/b1-c-cpp.js:507-560`)**
   - **Starter** : `char mot[128];\n    scanf("%127s", mot);\n\n    /* À compléter : compter les voyelles. */`
   - **Tests** : `tests[3]` = `{ label: "Entrée vide EOF", stdin: "", expected: "" }`.
   - **Problèmes (Starter, Consigne, Préparation)** :
     - Exactement le même piège que `c-c1-e1` : si `stdin` est vide (`""`), `mot` reste non initialisé (valeurs aléatoires sur la pile : boucle potentiellement hors limites ou comptage parasite !) à moins de modifier la ligne déjà écrite du starter en `if (scanf("%127s", mot) != 1) return 0;`.
     - Le spécificateur de largeur `%127s` n’est expliqué ni dans la leçon du Ch. 4 ni dans les indices.

3. **`c-c7-e1`, `c-c7-e2`, `c-c7-e3` — Chapitre 7 sans aucun fichier (`server/exercises/b1-c-cpp.js:954-1124`)**
   - **Brief / Starter (`c-c7-e3`)** : `int aire(struct Rectangle r)` (passage par valeur).
   - **Takeaway (`c-c7-e3`)** : `Passer struct Point *p en paramètre évite de copier toute la structure et donne accès aux champs via p->champ.`
   - **Problèmes (Alignement objectifs/exercices, Feedback `takeaway`)** :
     - Le chapitre 7 consacre sa section 4, 3 QCMs sur 6, l’exercice 4 d’examen et le projet intégrateur aux fichiers (`FILE *`, `fopen`, `fprintf`, `fscanf`, `fclose`), mais **aucun des 3 exercices interactifs du chapitre** ne demande d’ouvrir, d’écrire ou de lire un fichier (pourtant parfaitement réalisable dans le bac à sable `gcc` via un fichier créé dans le répertoire courant ou `/tmp`), ni d’utiliser `typedef` ou `->`.
     - Le `takeaway` de `c-c7-e3` parle d’un `struct Point *p` et de `p->champ` absents de l’exercice.

4. **`c-c8-e1`, `c-c8-e2`, `c-c8-e3` — Décalage leçon / `takeaway` en C++ (`server/exercises/b1-c-cpp.js:1125-1296`)**
   - `c-c8-e2` garde les attributs en `public:` et n’utilise aucun constructeur, tandis que son `takeaway` affirme l’encapsulation `private` + constructeur ; `c-c8-e1` mentionne `std::fixed + setprecision` dans son `takeaway` sans que `<iomanip>` soit montré ; `c-c8-e3` n’évalue ni `push_back()` ni `new`/`delete[]`.

---
