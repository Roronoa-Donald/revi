# Audit du cours : b1-c-cpp — Langage C & C++ (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-c-cpp`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

| Ch. | Titre | Notions clés | Cohérence |
|---:|---|---|---|
| 1 | Premier programme : structure et compilation | `#include <stdio.h>`, `main`, `printf`, `scanf`, `%d`/`%f`/`%c`, compilation `gcc` | Bonne entrée, **mais** le Ch. 1 mentionne déjà « pointeur » (`chapitre1.html:181`), le module 1 de `cartes.html` introduit `'\0'` (Ch. 4), et `c-c1-e1` exige une garde `EOF` non enseignée. |
| 2 | Variables, types et opérateurs | `int`, `double`, `char`, division entière, `%`, transtypage `(double)`, priorité | Cohérent et progressif ; bon alignement des 3 exercices (`c-c2-e1..e3`). |
| 3 | Conditions et boucles | `if/else`, `switch`, `for`, `while`, `do-while`, `break`/`continue` | Solide ; les 3 exercices (`c-c3-e1..e3`) couvrent bien sélections, tables et accumulateurs. |
| 4 | Tableaux et chaînes de caractères | Tableaux 1D, indices `0..n-1`, `char s[]`, `'\0'`, `<string.h>` | Bon enchaînement ; toutefois `c-c4-e2` déclare `scanf("%127s", mot);` dans le starter avec un piège `EOF` caché non enseigné. Les tableaux 2D du support brut sont absents. |
| 5 | Fonctions | Signature, prototype, passage par valeur, `void`, portée locale | Clair et bien pratiqué (`c-c5-e1..e3`). Faute de français en `chapitre5.html:96` (« vous y mets »). |
| 6 | Pointeurs et mémoire | Adresses `&`, déréférencement `*`, passage par adresse, arithmétique de pointeurs | Bon cours ; **anomalie QCM** : `q4` (`chapitre6.html:342`) teste `(double)a / b` (notion du Ch. 2 !) au lieu des pointeurs. |
| 7 | Structures et fichiers | `struct`, `.`, `typedef`, `->`, `FILE *`, `fopen`/`fclose`/`fprintf`/`fscanf` | **Rupture leçon → exercices** : la moitié du chapitre, 3/6 QCMs, l’examen 2 Ex 4 et le projet portent sur `FILE *`, mais **0/3 exercices** (`c-c7-e1..e3`) ne pratique ni les fichiers, ni `typedef`, ni `->` ! |
| 8 | Introduction au C++ | `g++`, `iostream`, `cin`/`cout`, `class`/`public:`/`const`, `vector`, `new`/`delete[]` | Passage C → C++ fluide ; `new`/`delete[]` est testé en QCM (`chapitre8.html:345`) mais jamais pratiqué dans les 3 exercices (`c-c8-e1..e3`). |

**Ruptures majeures de progression** :
1. **Absence totale de `malloc` / `calloc` / `realloc` / `free` en C** : le support brut comporte pourtant un diaporama dédié (`Manipulation-de-la-memoire-dynamique-en-C.pptx`) et le chapitre 9 de `Cours C.pdf` ; en ligne publiée, `malloc` n’apparaît plus que dans une ligne de comparaison du chapitre 8 C++ (`chapitre8.html:77`).
2. **Décrochage complet sur les fichiers (`FILE *`) en Ch. 7** : enseigné théoriquement et évalué en QCM/examen, mais aucun code lab du chapitre 7 ne le met en œuvre.
3. **Prérequis implicite de test `EOF` en Ch. 1 et Ch. 4** : le starter impose un `scanf` avant `/* À compléter */`, rendant la solution de l’élève vulnérable à un test `stdin: ""` non documenté.

---
