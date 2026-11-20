# Audit du cours : rd_java — Java B2 (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `rd_java`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Structure `Main`, `int`/`double`, `Scanner`, `Locale.US` | Oui (Ch1, `chapitre1.js:30-73`) | Oui (sans `import Locale` ni JVM) | Oui | Oui (`java2-c1-e1..e3`) | Oui (Ch1 QCM, Exam Q1) | Java / QCM |
| Conditions (`if`, ternaire, `switch`), boucles (`for`, `while`) | Ch2 (`chapitre2.js:29-72`) | Oui (sauf `StringBuilder` non expliqué) | Oui | **Dès Ch1** (`java2-c1-e2`) + Ch2 (`e1..e3`) | Oui (Ch2 QCM, Exam Q2/3) | Java / QCM |
| Tableaux fixes, `ArrayList`, méthodes `static` | Oui (Ch3, `chapitre3.js:29-72`) | Oui | Oui | Oui (`java2-c3-e1..e3`) | Oui (Ch3 QCM, Exam Q4) | Java / QCM |
| Classes, `this`, `private`, getters/setters, `toString`, `final` | Oui (Ch4, `chapitre4.js:30-73`) | Oui (manque surcharge & `static` objet) | Oui | Partiellement (`java2-c4-e3` setter mort) | Oui (Ch4 QCM, Exam Q5) | Java / QCM |
| `Set`/`Map`, `extends`/`super`, `@Override`, `abstract` | Oui (Ch5, `chapitre5.js:30-72`) | Oui (très condensée) | Oui | Oui (`java2-c5-e1..e3`) | Oui (Ch5 QCM `C5Q7` absurde, Exam Q6/7) | Java / QCM |
| **Interfaces (`interface`/`implements`), surcharge, `static` POO, `final` méthode** | **NON** | **NON** | **NON** | **NON** | **NON** | **Manquant (exigé en B2)** |
| Exceptions (`try/catch/finally`, standard, métier, `throws`) | Oui (Ch6, `chapitre6.js:30-75`) | Oui (**faute PHP `InvalidArgumentException` en exam blanc `pages:56`**) | Oui | Oui (`java2-c6-e1..e3`) | Oui (Ch6 QCM, Exam Q8/9/10) | Java / QCM |

**Explication des ruptures** :
1. **Rupture de copier-coller depuis le cours PHP (`InvalidArgumentException`, `Forme/Cercle`)** : `examens-exercices.js:56` recommande en Java une classe d’exception PHP/C# inexistante (`InvalidArgumentException` au lieu d’`IllegalArgumentException`), et `examens-exercices.js:226-236` reproduit à l’identique le corrigé tronqué sans `Cercle` de `php/pages/examens-exercices.js`.
2. **Rupture leçon/exercice (`java2-c1-e2` & `java2-c4-e3`)** : les boucles `for` sont requises dès `java2-c1-e2` avant Ch2, et `java2-c4-e3` demande dans son objectif/starter un setter `setAge` qui n’est ni demandé dans le `brief` ni testé ni appelé dans la solution.
3. **Rupture niveau B2** : 50 % du cours réenseigne des bases procédurales (variables, `if`, `for`, max d’un tableau) et néglige des piliers Java B2 (`interface`, surcharge, `static`, `equals`/`hashCode`, `Collections.sort`, flux I/O).
4. **Surface KaTeX (`course-kit.js:655-659`)** : 0 collision `$` détectée dans les 13 HTML générés de `rd_java/`.

---
