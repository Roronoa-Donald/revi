# Audit du cours : rd_java — Java B2 (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `rd_java`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Cohérence niveau B2 vs contenu réel (Rupture majeure)** :
  - Annoncé comme niveau Bachelor 2 (`rd_java.js:37`), le cours consacre pourtant **ses trois premiers chapitres entiers** (`chapitre1.js` à `chapitre3.js`, soit 50 % du cours et 9/18 exercices) à l’algorithmique élémentaire de B1 : `int`/`double`, `Scanner`, `if`/`else`/`switch`, `for`/`while`, maximum d’un tableau, parcours inversé, test de primalité.
  - En parallèle, des notions fondamentales de Java B2 — notamment **explicitement évaluées à l’examen B2 du Collège de Paris (`epreuves/Recueil_Epreuves_2024_2025.pdf:17-20`)** — sont **totalement absentes des 6 chapitres** :
    - **Interfaces (`interface` / `implements`)** (même en PHP B2 et C# B2 les interfaces sont traitées ! En Java B2, zéro section).
    - **Surcharge (overloading) de constructeurs et méthodes** (évaluée explicitement à l’examen B2 Ex 1 Q1 & Ex 3.II.2–3).
    - **Membres `static` (attributs et méthodes statiques de classe)** : utilisés en passant en Ch1 (`public static void main`) et Ch3 (`static int somme`), mais **jamais expliqués comme concept POO** (évalués explicitement à l’examen B2 Ex 1 Q1c & Q3).
    - **Mot-clé `final` sur méthodes/classes** (évalué explicitement à l’examen B2 Ex 1 Q7 : empêcher la redéfinition — le cours Ch4 n’explique `final` que sur les attributs!).
    - **Fonctionnement JVM / bytecode `.class` vs `.java`** (évalué à l’examen B2 Ex 1 Q5).
- **Sauts et prérequis internes** :
  - `chapitre1.js:71` montre `String.format(Locale.US, "%.2f", valeur)` sans montrer l’`import java.util.Locale;` nécessaire en début de fichier (`L69` n’importe que `Scanner`).
  - `chapitre3.js:122` -> `java2-c1-e2` demande dès le chapitre 1 d’utiliser une **boucle `for`** et `Locale.US` alors que les boucles ne sont enseignées qu’au chapitre 2 (`chapitre2.js:53-60`) !
  - `chapitre4.js:47` utilise `throw new IllegalArgumentException(...)` deux chapitres avant le chapitre 6 sur les exceptions (non bloquant car explicite, mais non expliqué avant Ch6).

---
