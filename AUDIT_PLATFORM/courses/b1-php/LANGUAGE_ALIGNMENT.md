# Audit du cours : b1-php — PHP (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Scripts CLI, `$var`, `echo`, `fgets(STDIN)` | Ch. 1 (`chapitre1.html:87-128`) | Oui | Oui | `php-c1-e1..e3` | QCM Ch. 1 + Exam 1 & 2 | PHP CLI (`php`) — **collision KaTeX** sur `$...$` hors `<code>` |
| Types, casts, `intdiv`, `%`, `number_format`, chaînes | Ch. 2 (`chapitre2.html:66-142`) | Oui | Partielle (`explode`/`substr` non illustrés en bloc) | `php-c2-e1..e3` | QCM Ch. 2 | PHP CLI |
| Conditions `if / elseif / else`, `&&`/`||`, `===` | Ch. 3 (`chapitre3.html:67-151`) | Oui | Oui | `php-c3-e1..e3` | QCM Ch. 3 + Exam 1 Ex. 4 | PHP CLI |
| Boucles `for` / `while`, accumulateurs | Ch. 4 (`chapitre4.html:67-149`) | Oui | Oui | `php-c4-e1..e3` | QCM Ch. 4 (bug `$i = n`) + Exam 1 Ex. 1 | PHP CLI |
| Tableaux indexés, `array_search`, tri sélection | Ch. 5 (`chapitre5.html:66-156`) | Oui | Oui | `php-c5-e1..e3` | QCM Ch. 5 + Exam 1 Ex. 2 | PHP CLI (`array_sum` interdit avant d’être vu en `c4-e2`) |
| Fonctions, `return`, retour multiple, portée | Ch. 6 (`chapitre6.html`) | Oui | Oui | `php-c6-e1..e3` | QCM Ch. 6 + Exam 1 Ex. 4, Exam 2 Ex. 2 | PHP CLI (starter C6 avec `\n` littéral) |
| Tableaux associatifs, `isset`, fréquences | Ch. 7 (`chapitre7.html:67-149`) | Oui | Oui | `php-c7-e1..e3` | QCM Ch. 7 + Exam 1 Ex. 3, Exam 2 Ex. 2 | PHP CLI (contredit Ch. 5 avec `$max = 0`) |
| Formulaires `$_POST`, XSS, `$_SESSION`, PDO (`?`) | Ch. 8 (`chapitre8.html:67-157`) | Oui (sans `FETCH_ASSOC` ni `filter_var`) | Oui (extraits web) | **Partiellement** (`c8-e1..e3` = CLI pur sans `$_POST`/`PDO`) | QCM Ch. 8 + Exam 2 Ex. 1, 3 | **Rupture** théorie Web/MySQL vs pratique CLI pur |
| **Typage de paramètres/retour** (`function f(): string`) | **Non enseignée** | **Non** | **Non** | Non | Non | Mentionné hors cours dans `php-c6-e1` takeaway |
| **`filter_var` / `!empty`** | **Non enseignées** | **Non** | **Non** | Non | Non | Mentionnés hors cours dans `php-c8-e1` takeaway |
| **`PDO::FETCH_ASSOC` & `fetchAll()`** | **Non expliquées en Ch. 8** | **Non** | **Non** | Non | Non | Mentionnés en `cartes.html:103` et `c8-e2` takeaway |
| **XML & `xmllint` / DOM / SimpleXML** | **Absent (0 chapitre)** | **Non** | **Non** | **Non** | **Non** | Syllabus B1COM0306 + `xml.pdf` + `TP1.pdf` |
| **AJAX (`fetch` / XMLHttpRequest / asynchrone)** | **Absent (0 chapitre)** | **Non** | **Non** | **Non** | **Non** | Syllabus B1COM0306 |

---
