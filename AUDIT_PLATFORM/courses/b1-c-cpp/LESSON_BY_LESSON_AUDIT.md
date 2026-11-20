# Audit du cours : b1-c-cpp — Langage C & C++ (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-c-cpp`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Premier programme : structure et compilation (`b1-c-cpp/chapitres/chapitre1.html`)
- **A. Intro & objectifs** : Propres, contextualisent compilation et entrées/sorties.
- **B. Explication** : Accessible. **Défauts** : faute grammaticale `C distinguez les majuscules` (`chapitre1.html:126`) ; anticipation prématurée de la notion de « pointeur » (`L181` : `"le nom d'un tableau est automatiquement converti en pointeur"`, alors que tableaux = Ch. 4 et pointeurs = Ch. 6) ; les spécificateurs `scanf(" %c", ...)` (espace absorbant les blancs) et le retour `int` de `scanf` (nécessaires pour `c-c1-e1`) ne sont pas expliqués.
- **C. Exemples** : Clairs pour `printf`/`scanf` de base.
- **D. Mémorisation** : `cartes.html` Module 1 (`C01`–`C09`) introduit dès le Ch. 1 le format `%s` (`C08`) et la représentation en mémoire `'\0'` (`C09`), avant le Ch. 4.
- **E. Vérification / QCM** : 6 QCM exacts (`chapitre1.html:322-371`).

### Chapitre 2 — Variables, types et opérateurs (`b1-c-cpp/chapitres/chapitre2.html`)
- **A–C** : Explications et exemples clairs sur division entière, modulo `%`, `double`, transtypage.
- **D. Mémorisation** : `cartes.html` Module 2 (`C10`–`C15`) contient un **doublon quasi identique** sur `%` (`C12` `"Que fait % ?"` et `C14` `"Comment calculer le reste de la division entière en C ?"` citant tous deux `17 % 5 vaut 2`). `formules.html:72` comporte une coquille `"Incémentation"`.
- **E. Vérification / QCM** : 6 QCM exacts et bien ciblés.

### Chapitre 3 — Conditions et boucles (`b1-c-cpp/chapitres/chapitre3.html`)
- **A–E** : Chapitre très homogène : distinction `=`/`==`, `switch`+`break`, `for`/`while`/`do-while`, `continue`, accumulateurs. 6 QCM exacts.

### Chapitre 4 — Tableaux et chaînes de caractères (`b1-c-cpp/chapitres/chapitre4.html`)
- **A–C** : Explications justes sur les indices `0..n-1` et `'\0'`. Manque la présentation de `<ctype.h>` (`tolower`, pourtant cité dans `C31` de `cartes.html` et très utile pour `c-c4-e2`) et des tableaux à 2 dimensions du support brut.
- **D–E** : 6 QCM exacts (`sizeof(t)/sizeof(t[0])`, `"bonjour"` = 8 cases, `string.h`).

### Chapitre 5 — Fonctions (`b1-c-cpp/chapitres/chapitre5.html`)
- **A–E** : Clair sur prototypes, passage par valeur, `void`, portée locale. **Coquille** : `"vous y mets des valeurs"` (`chapitre5.html:96`). 6 QCM exacts (`L313-358`).

### Chapitre 6 — Pointeurs et mémoire (`b1-c-cpp/chapitres/chapitre6.html`)
- **A–C** : Bonnes analogies adresse/`&`/`*` et arithmétique `p++`.
- **D. Mémorisation** : `cartes.html` Module 6 (`C38`–`C44`) présente deux paires redondantes (`C39` vs `C43` sur `*p`, `C41` vs `C44` sur `p++`/`p + 1`).
- **E. Vérification / QCM** : **Anomalie sur Q4** (`chapitre6.html:342`) : `"Que vaut (double)a / b pour a = 9 et b = 2 ?"` est un QCM du **Chapitre 2** inséré par erreur dans le chapitre sur les pointeurs !

### Chapitre 7 — Structures et fichiers (`b1-c-cpp/chapitres/chapitre7.html`)
- **A–C** : Couvre `struct`, `typedef`, `->` et `fopen`/`fclose`/`fprintf`/`fscanf` (`chapitre7.html:122-137`). Toutefois, ni `fgets` ni `feof`/boucle de lecture par ligne ne sont vraiment travaillés avant le projet intégrateur d’`exercices.html`.
- **D. Mémorisation** : `cartes.html` (`C47` et `C49`) répète le test `NULL` de `fopen()`.
- **E. Vérification / QCM** : 6 QCM exacts (`L320-365`), dont 3 sur les fichiers (`fopen`, mode `"a"`, `fclose`) et 1 sur `p->note` (non pratiqués en lab).

### Chapitre 8 — Introduction au C++ (`b1-c-cpp/chapitres/chapitre8.html`)
- **A–E** : Introduit `g++`, `cout`/`cin`, `class`, `public:`, `const`, `vector`, `new`/`delete[]`. **Typographie** : espace parasite dans la balise `` <code>; </code> après la classe `` (`chapitre8.html:369`). `cartes.html` duplique `cout` (`C50` et `C54`). 6 QCM exacts (`L309-354`).

### Pages transversales (`simulateur-examen.html`, `exercices.html`, `cours.js`, `handwritten-exam-qcm.js`)
1. **Bug d’affichage HTML brut dans le QCM d’examen (`b1-c-cpp/assets/js/cours.js:171-172` + `server/exercises/handwritten-exam-qcm.js:107-208`)** :
   - `handwritten-exam-qcm.js` encode les explications des 10 questions avec des balises HTML (`<code>scanf</code>`, `&amp;`, `<code>string.h</code>`, `<code>NULL</code>`, `<code>cout</code>`).
   - Or `b1-c-cpp/assets/js/cours.js:172` injecte la réponse via `exp.textContent = det.explanation;` ! L’élève voit littéralement la chaîne brute `<code>scanf</code> remplit la variable... d'où le &amp;.` au lieu du code mis en forme.
2. **Barème incohérent à l’Examen blanc n° 2 (`b1-c-cpp/chapitres/simulateur-examen.html:41, 182-221`)** :
   - L’en-tête annonce `durée 2 h, /20`, mais l’Examen blanc n° 2 n’a que 4 exercices notés `/4 + /4 + /4 + /4 = /16` !
3. **Code risqué / buggué dans `simulateur-examen.html` et `exercices/exercices.html`** :
   - `simulateur-examen.html:122-125` (Exam 1 Ex 3) : lit `t[0..n-1]` mais initialise `max = t[0], min = t[0]` sans vérifier `n > 0` (lecture non initialisée + division par `0` dans `somme / (double)n` si `n == 0`).
   - `exercices/exercices.html:113, 132-137` : l’énoncé demande `Décomposer un montant en billets (5000, 2000, 1000) et afficher le reste`, mais le corrigé s’arrête à `montant %= billets[i];` **sans afficher le reste final** et omet `#include`/`main()`.
   - `exercices/exercices.html:192-208` (Projet intégrateur CSV `lire_etudiants`) : si une ligne contient uniquement un nom (sans `;`), `strtok` ne retire pas le `\n` terminal de `nom` ; de plus `etudiants[n].notes[...] = atoi(token);` tronque les notes décimales en entiers et appelle `strtok` sans vérifier le dépassement de taille du tableau `notes`.

---
