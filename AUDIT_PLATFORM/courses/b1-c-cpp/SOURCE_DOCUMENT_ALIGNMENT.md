# Audit du cours : b1-c-cpp — Langage C & C++ (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-c-cpp`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

Dossier brut inspecté : `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Langage C et C+/` (125 fichiers : 3 PDF, 7 PPTX, projets Code::Blocks dans `Code C/` et `EXO C/`).

| Support brut | Contenu réel | Reprise dans `b1-c-cpp` | Écarts / Manquants / Remarques |
|---|---|---|---|
| `Cours C.pdf` (1918 l.) | Cours structuré de langage C complet (Ch. 1–12 : bases, types, opérateurs, contrôle, fonctions, tableaux **1D et 2D**, pointeurs, chaînes, **allocation dynamique Ch. 9 `malloc`/`calloc`/`free`**, structures & fichiers **texte et binaires Ch. 11.1.2**, **compilation séparée Ch. 12**) | **Bonne sur Ch. 1–8 et Ch. 10–11 (texte)** ; réécriture pédagogique nettement modernisée (ex. correction du `%lld` sur `int`, retrait des `void main()` / `conio.h`) | **Omissions majeures** : Ch. 9 (**allocation dynamique `malloc`/`calloc`/`free`**), tableaux à **2 dimensions** (Ch. 6.2), **fichiers binaires** (`fread`/`fwrite`), **compilation séparée** (`.h`/`.c`, Ch. 12). |
| 7 PPTX (`Les-bases...`, `Types...`, `Operateurs...`, `Tableaux-et-chaines...`, `Introduction-aux-fonctions...`, `Introduction-aux-pointeurs...`, `Manipulation-de-la-memoire-dynamique-en-C.pptx`) | 48 slides au total couvrant la progression C complète, dont un module dédié de **6 slides** sur `malloc`/`calloc`/`free` | **6/7 PPTX couverts** (Ch. 1–6) | Le 7e PPTX (`Manipulation-de-la-memoire-dynamique-en-C.pptx`) est entièrement omis des chapitres C (`Ch. 1–7`). |
| `Chap_1_Notions_de_base C++.pdf` (231 l.) | Introduction C++ débutant : langages compilés/interprétés, Dev-Cpp / Visual C++, `iostream`, `cout`, `system("PAUSE")` | **Adapté en Ch. 8** (modernisé avec `g++`, classes et `std::vector`, sans `system("PAUSE")`) | Bonne modernisation technique, complétée par la POO et `vector`. |
| `Exercice2.pdf` + `Code C/` + `EXO C/` | Projets Code::Blocks d’exercices de classe (`Entier.c`, `Exemple_air_rectangle.c`, `Table_multiplication.c`, `somme.c`, `exo_factorielle.c`, `sujet1..3.c`, fichiers C nommés `.pas` comme `EXO1.pas/main.c`) | **Inspirations reprises et assainies** (`c-c1-e2`, `c-c2-e2`, `c-c3-e2`, `c-c5-e3`) | Le cours corrige opportunément les défauts du brut (extensions `.pas`, bugs de `sujet1.c`, mauvais spécificateur `%lld` dans `EXO4.c`). |

---
