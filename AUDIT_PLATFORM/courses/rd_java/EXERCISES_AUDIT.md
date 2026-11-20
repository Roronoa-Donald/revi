# Audit du cours : rd_java — Java B2 (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `rd_java`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/rd_java/chapitre1.js` à `chapitre6.js`)

> Remarque globale : sans `PISTON_URL`/`OANOR_API_KEY`, **0/18 exercices** ne s’exécutent sur la plateforme (HTTP 503). Compilés et exécutés localement sous OpenJDK 21.0.2, **18/18 passent 100 % des tests cachés**. Toutefois, les chapitres 1–3 sont purement algorithmiques de niveau B1, et **plusieurs indices tutoient l’étudiant** (`formate`, `boucle`, `remplace`, `ajoute`, `crée`, `concatène`, `lève`, `affiche`, `utilise`, `déclare`).

| ID | Chap | Niv | Enseigné avant ? | Clarté énoncé | Format attendu explicite | Starter cohérent | Indices sans fuite / registre | Exemple réaliste | Tests pertinents (cas limites) | Alignement B2 | Exécution locale (`javac`/`java`) |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `java2-c1-e1` | 1 | n1 | Oui | Oui | Oui (`somme : X`) | Oui | **Tutoiement** (`affiche`, `concatène`) | Oui | 3 tests (`10/5`, `-2/7`, `0/0`) | **Non (B1)** | OK (3/3) |
| `java2-c1-e2` | 1 | n1 | **Partiel** (`for` enseigné en Ch2, `Locale.US` non importé dans l’exemple Ch1) | Oui | Oui (`moyenne : X.XX`) | Oui (contient déjà `Locale`) | **Tutoiement** (`boucle`, `ajoute`, `formate`) | Oui | 3 tests (`3`, `2`, `5` valeurs) | **Non (B1)** | OK (3/3) |
| `java2-c1-e3` | 1 | n2 | Oui (`double`, `Locale.US`) | Oui | Oui (`32.0`, 1 déc.) | Oui | **Tutoiement** (`formate`) | Oui | 3 tests (`0`, `100`, `-40`) | **Non (B1)** | OK (3/3) |
| `java2-c2-e1` | 2 | n1 | Oui (`if`/`%`/ternaire) | Oui | Oui (`pair`/`impair`) | Oui | OK | Oui | 3 tests (`4`, `0`, `13`) | **Non (B1)** | OK (3/3) |
| `java2-c2-e2` | 2 | n1 | Oui (`for`) | Oui | Oui (`somme : X`) | Oui | **Tutoiement** (`boucle`) | Oui | 3 tests (`1`, `10`, `100`) | **Non (B1)** | OK (3/3) |
| `java2-c2-e3` | 2 | n3 | Oui (`StringBuilder` en code Ch2) | Oui | Oui (Fibonacci sans espace final) | Starter tutoie (`Pense à ne pas mettre`) | **Tutoiement** (`calcule`) | Oui | 3 tests (`1`, `8`, `3`) | **Non (B1)** | OK (3/3) |
| `java2-c3-e1` | 3 | n1 | Oui (tableau, max) | Oui | Oui (`max : X`) | Oui | **Tutoiement** (`boucle`, `remplace`) | Oui | 4 tests (dont tout négatif `-5,-2,-9,-1`) | **Non (B1)** | OK (4/4) |
| `java2-c3-e2` | 3 | n2 | Oui (tableau inversé) | Oui | Oui (`40 30 20 10`) | Oui | **Tutoiement** (`boucle`, `ajoute`) | Oui | 3 tests (`n=1,2,4`) | **Non (B1)** | OK (3/3) |
| `java2-c3-e3` | 3 | n3 | Oui (méthode `static boolean`) | Oui | Oui (`premier`/`non premier`) | Oui | **Tutoiement** (`boucle`) | Oui | 4 tests (`1`, `2`, `9`, `97`) | **Non (B1)** | OK (4/4) |
| `java2-c4-e1` | 4 | n1 | Oui (classe, constructeur) | Oui | Oui (`aire : X`) | Oui | **Tutoiement** (`crée`) | Oui | 3 tests (`3x3`, `1x7`, `10x2`) | Oui | OK (3/3) |
| `java2-c4-e2` | 4 | n2 | Oui (`private`, `@Override toString`) | Oui | Oui (`(x, y)`) | Oui | **Tutoiement** (`concatène`) | Oui | 3 tests (`0,0`, `-2,7`, `12,12`) | Oui | OK (3/3) |
| `java2-c4-e3` | 4 | n2 | Oui (`getNom`, `getAge`, `setAge`) | **Contradiction** : `brief` ne mentionne pas `setAge()`, `starter` demande un setter qui refuse `<0`, mais ni la solution ni les tests ne l’appellent ! | Oui (`nom (age ans)`) | **Piège inutile** (`// À compléter : setter qui refuse un âge négatif`) | OK | Oui | **Incomplet** (tests `3`, `22`, `0` — aucun âge négatif ni appel à `setAge`!) | Oui (en intention, raté dans les tests) | OK (3/3) |
| `java2-c5-e1` | 5 | n2 | Oui (`HashSet`) | Oui | Oui (`mots distincts : k`) | Oui | OK | Oui | 3 tests | Oui | OK (3/3) |
| `java2-c5-e2` | 5 | n3 | Oui (`abstract`, `Locale.US`) | **Mineur** : précise `aire = π·r²` sans dire explicitement `Math.PI` (utilisé en solution) | Oui (`aire : X.XX`) | Oui | **Tutoiement** (`déclare`, `formate`) | Oui | 3 tests (`cercle 1/2`, `carre 5`) | Oui | OK (3/3) |
| `java2-c5-e3` | 5 | n2 | Oui (`extends`, `super`, `@Override`) | Oui | Oui (`Nom dit Wouf`) | Oui | **Tutoiement** (`utilise`) | Oui | 3 tests (`Buddy`, `Max`, `Luna`) | Oui | OK (3/3) |
| `java2-c6-e1` | 6 | n2 | Oui (`ArithmeticException`) | Oui | Oui (`resultat : q` / `erreur : ...`) | Oui | **Tutoiement** (`lève`, `affiche`, `utilise`) | Oui | 3 tests (`7/2`, `5/0`, `100/10`) | Oui | OK (3/3) |
| `java2-c6-e2` | 6 | n2 | Oui (`NumberFormatException`) | Oui | Oui (`saisie invalide` / `valeur : v`) | Oui | **Tutoiement** (`affiche`, `utilise`) | Oui | 3 tests (`abc`, `7`, `999`) | Oui | OK (3/3) |
| `java2-c6-e3` | 6 | n3 | Oui (`extends Exception`, `throws`) | Oui | Oui (`erreur : solde insuffisant` / `reste : r`) | Oui | **Tutoiement** (`déclare`) | Oui | 3 tests (`100<150`, `50/50`, `200/1`) | Oui | OK (3/3) |

### Critique détaillée des exercices problématiques
1. **`java2-c4-e3` (`server/exercises/rd_java/chapitre4.js:151-240`)** :
   - Le `goal` (`L156`) promet : `'Combiner getters, setter validant et affichage formaté.'`
   - Le `brief` (`L157-159`) demande **uniquement** : `Écrivez une classe Personne avec des getters getNom() et getAge(), puis affichez nom (age ans).` — il ne mentionne pas le setter !
   - Le `starter` (`L179`) ajoute en commentaire : `// À compléter : setter qui refuse un âge négatif.`
   - Et la `solution` (`L224-229`) définit bien `void setAge(int age)`, **mais `main()` (`L237-238`) construit `new Personne(nom, age)` sans appeler `setAge()`, et les 3 tests (`L201-203`) ne passent que des âges positifs ou nuls (`3`, `22`, `0`) !**
   - Résultat : le « setter validant » du `goal` et du `starter` est **du code mort jamais appelé ni testé** ; un étudiant qui supprime le commentaire sans écrire `setAge` réussit 3/3 !
2. **`java2-c1-e2` (`server/exercises/rd_java/chapitre1.js:59-114`)** :
   - Proposé dès le chapitre 1 (« Bases du langage »), avant que la boucle `for` ne soit enseignée au chapitre 2.
3. **Tutoiement systématique dans les `hints` et le `starter`** :
   - 14 exercices sur 18 tutoient dans leurs `hints` (`boucle`, `ajoute`, `formate`, `remplace`, `crée`, `concatène`, `déclare`, `lève`, `affiche`, `utilise`), et `java2-c2-e3` tutoie dans le `starter` (`chapitre2.js:124` : `// Pense à ne pas mettre d'espace avant le premier terme.`), alors que tous les `brief` vouvoient (`Écrivez`, `Affichez`, `Lisez`).

### Audit de `atelier.html`, `formules.html`, `simulateur-examen.html` et `exercices/exercices.html`
- **`atelier.html` (`server/content/rd_java/pages/accueil.js:119-219`)** :
  - `L165` et `L175` : tutoiement (`ajoute une boucle`, `Déplie « Entrée du programme » et saisis un entier`).
  - Dépendance distante (`local-runner.js` → 503 sans Piston/Oanor).
- **`formules.html` (`server/content/rd_java/pages/cartes-formules.js:117`)** :
  - Tutoiement : `'ne mélange pas les deux sans précaution.'`
- **`simulateur-examen.html` (`server/content/rd_java/pages/examens-exercices.js:11-145`)** :
  - **ERREUR TECHNIQUE CRITIQUE à `L56` (Examen blanc n°2, Exercice 1)** : le corrigé officiel propose en Java :
    `Dans retirer(), lancer une exception : InvalidArgumentException, IllegalStateException ou une exception métier dédiée.`
    **`InvalidArgumentException` N’EXISTE PAS dans le JDK Java standard !** C’est le nom d’exception de **PHP** (et C#) copié-collé depuis le cours PHP B2 (`php/pages/examens-exercices.js:27, 199`) ! En Java, l’exception standard s’appelle **`IllegalArgumentException`** (`java.lang.IllegalArgumentException`) !
  - **QCM final `mastery` (`L94-105`) gravement dégradé** :
    1. **9/10 bonnes réponses sont placées à l’index 0** (`[1, 0, 0, 0, 0, 0, 0, 0, 0, 0]`).
    2. **10/10 questions sont des doublons quasi textuels des QCM de chapitres 1 à 6** (`C1Q3`, `C2Q7`, `C2Q5`, `C3Q2`, `C4Q5`, `C5Q1`, `C5Q5`, `C6Q2`, `C6Q4`, `C6Q7`). Aucune question nouvelle pour l’examen !
- **`exercices/exercices.html` (`server/content/rd_java/pages/examens-exercices.js:149-342`)** :
  - **Raisonnement item 1 (`L226` vs `L231-236`)** : demande `Hiérarchie Forme → Carre, Cercle avec aire() redéfinie : afficher l’aire de chaque forme.`, mais le corrigé **oublie `Cercle` et n’affiche rien** (exact même copier-coller incomplet que dans `php/pages/examens-exercices.js:218-228`!).
  - **Raisonnement item 2 (`L241-244`)** : écrit `void retirer(int m) throws SoldeInsuffisant { if (m > solde) ... }` hors classe sans déclarer `solde`.
  - **Raisonnement item 4 (`L252-254`)** : `ArrayList<Integer> liste = new ArrayList<>(); Collections.sort(liste);` trie une liste vide sans aucun ajout ni `import java.util.*`.

---
