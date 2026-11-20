# Audit du cours : b1-c-cpp — Langage C & C++ (B1)
> **Navigation Cours `b1-c-cpp`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-c-cpp` (Niveau **B1**, type : `manual`) |
| **Chapitres & Accès** | **8** chapitres (1 gratuit / 7 protégés — badge Ch. 2 : `N/A`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **25/48 (52.1 % strict)**, **35/48 (72.9 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **57** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **24** exercices (c: 21, cpp: 3) totalisant **75** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `c` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant & titre** : `b1-c-cpp` — « Langage C et C++ — de la compilation aux pointeurs » (`b1-c-cpp/index.html`).
- **Niveau & mode** : `B1`, mode **manuel** (pages HTML rédigées à la main dans `b1-c-cpp/`, code labs injectés via `scripts/generate-code-labs.js`, QCM d’examen dans `server/exercises/handwritten-exam-qcm.js:107-208`).
- **Domaine & langages d’exercice** : Programmation impérative en **C** (Ch. 1 à 7) et introduction à la POO/STL en **C++** (Ch. 8).
- **Volumétrie vérifiée** :
  - 8 chapitres (`chapitre1.html` à `chapitre8.html`), 15 pages HTML au total (`index.html`, `sommaire.html`, `chapitre1..8.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`, `atelier.html`).
  - **48 QCM de chapitres** (6 QCM × 8 chapitres, 3 options chacun) + **10 QCM d’examen sécurisés** (`server/exercises/handwritten-exam-qcm.js:107-208`).
  - **57 cartes de révision** (`b1-c-cpp/chapitres/cartes.html`).
  - **24 exercices codés** (`c-c1-e1` à `c-c8-e3`, 3 par chapitre : 21 en langage `c` et 3 en `cpp`, niveaux `n1` à `n5`) + 2 examens blancs (9 exercices) + 3 blocs d’exercices supplémentaires et 1 projet intégrateur CSV (`exercices/exercices.html`).
- **Prérequis déclarés vs réels** :
  - *Déclarés* : débutant en programmation B1.
  - *Réels* : corrects pour la progression C/C++, **mais** plusieurs exercices ou starters présupposent des réflexes défensifs non enseignés avant tard (`scanf(...) != 1` pour gérer `EOF` dès `c-c1-e1`, `scanf(" %c", ...)` et `%127s` non expliqués au Ch. 1/Ch. 4, `tolower`/`ctype.h` utile en `c-c4-e2`).
- **Appréciation globale** : **Cours globalement bien construit sur les bases du C (Ch. 1–6), mais entaché par deux pièges bloquants à l’`EOF` (`c-c1-e1` et `c-c4-e2`) où compléter naïvement le starter fourni fait échouer le test caché `Entrée vide EOF`, une absence totale de pratique sur `FILE *` au Ch. 7, la suppression de l’allocation dynamique `malloc`/`calloc`/`free` du syllabus brut, un barème `/16` affiché `/20` dans l’examen blanc n° 2, un bug d’affichage HTML brut (`textContent`) dans le corrigé du QCM d’examen, et plusieurs coquilles/doublons dans les pages manuelles.**

---


---

## CONSTATS_PROVISOIRES

| ID | Gravité | Catégorie | Preuves exactes | Impact | Remédiation |
|---|---|---|---|---|---|
| `EXO-C04-07` | **CRITIQUE** | Piège caché `EOF` bloquant le starter (`c-c1-e1`, `c-c4-e2`) | `server/exercises/b1-c-cpp.js:31-73` (`c-c1-e1`: `scanf(" %c", &initiale);` dans le starter avant `/* À compléter */`, `tests[3]` `Entrée vide EOF` `stdin: ""` → `""`) et `L507-560` (`c-c4-e2`: `scanf("%127s", mot);`, `tests[3]` `Entrée vide EOF`). Reproduit avec `gcc`: sortie `"Bonjour, \u0000 !\n"`. | Un apprenant débutant qui complète exactement la zone `/* À compléter */` échoue systématiquement au 4e test caché sans savoir que l’entrée peut être vide ni comment tester le retour de `scanf`. | Soit garder la validation `if (scanf(...) != 1) return 0;` directement dans le `starter`, soit supprimer `Entrée vide EOF` si l’exercice suppose une saisie valide (ou expliquer explicitement `EOF` + retour de `scanf` dans `brief` et Ch. 1). |
| `EXO-C04-08` | **ÉLEVÉE** | Chapitre 7 sans aucun exercice sur `FILE *` ni `->` + `takeaway` faux | `b1-c-cpp/chapitres/chapitre7.html:61-62, 122-137, 338-365` (3 QCMs fichiers + `p->note`) vs `server/exercises/b1-c-cpp.js:954-1124` (`c-c7-e1..e3` ne pratiquent que `struct` par valeur ; `c-c7-e3` `takeaway` cite `struct Point *p` / `p->champ` inexistants). | Compétence centrale du chapitre 7 (entrées/sorties sur fichiers, test `NULL`, `->`) non pratiquée avant l’examen. | Remplacer l’un des 3 exercices (ou ajouter `c-c7-e4`) par un atelier `FILE *` (écriture/lecture de notes avec test `NULL`) et faire passer `struct Rectangle *r` par pointeur dans `c-c7-e3`. |
| `PED-C04-05` | **ÉLEVÉE** | Bug d’affichage HTML brut dans le QCM d’examen (`textContent`) | `b1-c-cpp/assets/js/cours.js:171-172` (`exp.textContent = det.explanation;`) vs `server/exercises/handwritten-exam-qcm.js:107-208` (`<code>scanf</code>`, `&amp;`, `<code>NULL</code>`). | Après soumission de l’examen QCM sécurisé, toutes les explications affichent des balises `<code>` et entités `&amp;` brutes à l’élève. | Stocker des chaînes texte sans balises dans `handwritten-exam-qcm.js["b1-c-cpp"]` ou rendre les explications de manière sûre (ex. helper DOM créant de vrais nœuds `<code>`). |
| `PED-C04-06` | **ÉLEVÉE** | Barème d’examen incohérent (`/16` au lieu de `/20`) + bugs de code dans les corrigés HTML | `b1-c-cpp/chapitres/simulateur-examen.html:41` (`durée 2 h, /20`), `L182-221` (4 exercices à `/4` = `/16`), `L124` (`max = t[0]` si `n == 0`) ; `b1-c-cpp/exercices/exercices.html:113, 132-137` (oublie d’afficher le reste demandé), `L200-208` (`strtok`/`\n` si ligne sans `;`, `atoi` sur notes décimales). | Induit l’apprenant en erreur sur la notation et propose des corrigés modèles bogués en cas limite. | Ajouter 4 points à l’Examen 2 (ou afficher `/16`), garder `n > 0` dans Exam 1 Ex 3, afficher le reste final dans `exercices.html:137`, et corriger le parseur CSV (`strcspn(ligne, "\r\n")` + `atof` ou `double`). |
| `SRC-C04-03` | **ÉLEVÉE** | Omission complète de l’allocation dynamique C (`malloc`/`calloc`/`free`) et des tableaux 2D | `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Langage C et C+/Manipulation-de-la-memoire-dynamique-en-C.pptx` (6 slides) + `Cours C.pdf` Ch. 6.2 & Ch. 9 vs `b1-c-cpp/chapitres/chapitre1..7.html` (zéro mention hors 1 ligne du tableau C++ en `chapitre8.html:77`). | Rupture majeure entre le programme B1 officiel du dossier source et le cours publié ; l’étudiant aborde C++ (`new`/`vector`) sans jamais avoir vu le tas (`malloc`/`free`) en C. | Réintégrer l’allocation dynamique C (`malloc`, `calloc`, `free`, `NULL`) en fin de chapitre 6 ou dans un chapitre dédié, ainsi que les tableaux 2D en Ch. 4. |
| `PED-C04-07` | **MOYENNE** | QCM hors chapitre (Ch. 6 q4) et anticipation prématurée (Ch. 1 & cartes) | `b1-c-cpp/chapitres/chapitre6.html:342` (`(double)a / b` dans le chapitre Pointeurs) ; `chapitre1.html:181` (cite « pointeur » au Ch. 1) ; `cartes.html` (`C08`/`C09` introduisent `%s` et `'\0'` dès le Module 1). | Perturbe l’évaluation ciblée du chapitre 6 et confronte le grand débutant à des notions non encore vues. | Remplacer Ch. 6 q4 par une vraie question sur les pointeurs (ex. pointeur `NULL` ou passage par adresse) et déplacer `C09` vers le Module 4. |
| `EXO-C04-09` | **MOYENNE** | `takeaway` décalés en Ch. 8 et `new`/`delete[]` non pratiqué | `server/exercises/b1-c-cpp.js:1125-1296` (`c-c8-e1` cite `setprecision`, `c-c8-e2` cite `private`/constructeur absents de la leçon/starter, `c-c8-e3` n’utilise ni `push_back` ni `new`/`delete[]`). | Le message « À retenir » contredit ce que l’élève vient d’écrire (`public:` sans constructeur). | Aligner les `takeaway` de Ch. 8 sur les exercices réels et pratiquer `push_back()` + méthode ou destructeur dans `c-c8-e2`/`e3`. |
| `LANG-C04-03` | **MOYENNE** | Écart `std::cout`/`vector` vs `new`/`delete[]` et `%127s` non expliqué | `b1-c-cpp/chapitres/chapitre8.html:142-145, 345` (`new`/`delete[]` en QCM seulement) ; `c-c4-e2` starter (`%127s`). | Notion de libération mémoire manuelle C++ vérifiée uniquement par mémorisation QCM ; spécificateur de largeur `%127s` opaque en Ch. 4. | Expliquer brièvement `%127s` dans le cours du Ch. 4 et proposer une mise en pratique de `new`/`delete[]` (ou `std::vector` avec `push_back`). |
| `PED-C04-08` | **FAIBLE** | Fautes d’orthographe/grammaire et 4 doublons dans `cartes.html` | `chapitre1.html:126` (`C distinguez`), `chapitre5.html:96` (`vous y mets`), `chapitre8.html:369` (`; ` espace dans `<code>`), `formules.html:72` (`Incémentation`), `cartes.html` doublons (`C12`/`C14`, `C39`/`C43`, `C41`/`C44`, `C47`/`C49`, `C50`/`C54`). | Nuit au soin éditorial et alourdit artificiellement le paquet Leitner (57 cartes dont 5 redondantes). | Corriger les 4 coquilles et fusionner/dédoublonner les cartes redondantes de `cartes.html`. |
| `SRC-C04-04` | **FAIBLE** | Omission des fichiers binaires et compilation séparée (`Cours C.pdf` Ch. 11.1.2 & 12) | `Cours C.pdf` (Ch. 11.1.2 `fread`/`fwrite`, Ch. 12 `.h`/`.c`). | Lacune acceptable si réservée à un module avancé B1/B2, mais mériterait une mention dans les limites du cours. | Mentionner la compilation séparée (`.h`/`.c`) en perspective de fin de chapitre 7 ou en fiche annexe. |
