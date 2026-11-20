# Audit du cours : `b1-architecture` — Circuit logique & architecture des ordinateurs (`B1`) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-architecture`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Chaîne thématique** :
  1. `Chapitre 1` — Généralités : définitions (ordinateur, informatique, électronique, calculateur), histoire et 5 générations, système informatique, types d'OS, unités de mesure (SI vs IEC, Mbps ↔ Mo/s) + complément von Neumann.
  2. `Chapitre 2` — Systèmes de numération et conversions (bit, quartet, octet, base 2/8/10/16, conversions entières et fractionnaires, BCD, ASCII).
  3. `Chapitre 3` — Nombres signés et arithmétique binaire (SVA et double zéro, C1, C2, additions, débordements, multiplication par décalage).
  4. `Chapitre 4` — Circuits logiques combinatoires (8 portes logiques, algèbre de Boole, synthèse table de vérité, Karnaugh, additionneur complet, décodeur, multiplexeur).
  5. `Chapitre 5` — Circuits séquentiels (bascules RS asynchrone, D synchrone, JK synchrone, set/reset asynchrones, registres à décalage, compteurs modulo $n$, division de fréquence).
  6. `Chapitre 6` — Architecture d'un PC et périphériques (modèle de von Neumann, carte mère/CPU/RAM/SSD/GPU/PSU/boîtier, périphériques E / S / E-S, qualification d'un poste).

- **Transitions et ruptures identifiées** :
  - **Incohérence `pages.js:54` (Index)** : L'accueil promet *"déroule **quatre** chapitres"* alors que le cours en comporte **six** (copie directe du plan en 4 chapitres du PDF source dont le Ch3 combinait combinatoire et séquentiel).
  - **Rupture Ch1 → `ar-c1-e2` (unités SI vs binaires historiques)** : Le Chapitre 1 (`chapitres-1-3.js`) insiste rigoureusement sur la réforme IEC de 1998 (`1 Kio = 1024 octets` vs `1 ko = 1000 octets`), puis dès l'exercice `ar-c1-e2`, oblige l'élève à utiliser `"1 mo = 1024 ko"` et à produire `0.0009765625 mo` sans calculatrice mentionnée ni tolérance d'arrondi.
  - **Rupture Ch1/Ch6 → Redondance von Neumann** : Le modèle de von Neumann est présenté dès Ch1 section 4 (*"Pour aller plus loin"*) puis réexpliqué en Ch6 section 1 — progression redondante héritée de la fusion du PDF (Ch4 = PC) et du TD1 (Ch1 question 3 = von Neumann).
  - **Rupture Ch4 → `ar-c4-e3` (ordre des bits inversé)** : Le décodeur `ar-c4-e3` inverse les bits d'entrée (`a b` où `a` = LSB et `b` = MSB, alors que l'adresse s'écrit `ba`), ajoutant une difficulté syntaxique artificielle sur un format caché `[Cas N]`.
  - **Rupture Ch6 → `exercices/exercices.html`** : Passage brutal d'une introduction matérielle B1 (périphériques, DIMM, M.2) à des calculs avancés B2/B3 (AMAT cache L1, IEEE 754, PCIe, pipeline RAW/WAR/WAW, MESI, Amdahl, NUMA, RAID 10, TDP).

---
