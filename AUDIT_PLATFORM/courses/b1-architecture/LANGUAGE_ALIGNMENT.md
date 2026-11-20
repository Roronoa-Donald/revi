# Audit du cours : `b1-architecture` — Circuit logique & architecture des ordinateurs (`B1`) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-architecture`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Systèmes, OS, unités SI vs IEC, débit `÷ 8` | Ch1 (`chapitres-1-3.js:44-139`) | Oui | Oui | `ar-c1-e1`, `ar-c1-e3`, **`ar-c1-e2`** (`1 mo = 1024 ko`) | Ch1 QCM + Mastery M1–M2 | Conflit `Kio` Ch1 vs `mo=1024 ko` (`ar-c1-e2`) ; coquille `transfert` |
| Bases 2/8/10/16, fractionnaire, BCD, ASCII | Ch2 (`chapitres-1-3.js:211-277`) | Oui | Oui | `ar-c2-e1` (`[Cas N]`), `ar-c2-e2..e3` | Ch2 QCM + Mastery M3 | Encadré atelier Ch2 mentionne script ; `ar-c2-e1` format caché |
| SVA, Compléments à 1 et 2, Addition/Débordement | Ch3 (`chapitres-1-3.js:349-423`) | Oui | Oui | `ar-c3-e1..e3` (`[Question N]`) | Ch3 QCM + Mastery M4 | Alignement très propre sur `analyse` |
| Portes, Boole, Karnaugh, Additionneur, Décodeur, MUX | Ch4 (`chapitres-4-6.js:45-120`) | Oui mais **opérateurs shell `&& || !=`** (`:97`) | Sans schémas SVG de portes | `ar-c4-e1..e2` + **`ar-c4-e3` (`[Cas N]`)** | Ch4 QCM + Mastery M5–M6 | **Rupture** : algèbre de Boole assimilée au shell (`&&`, `||`, `!=`) ; `ar-c4-e3` indice `case` |
| Bascules RS/D/JK, Registres, Compteurs modulo $n$ | Ch5 (`chapitres-4-6.js:194-265`) | Oui mais **`if imbriqué 00/10/01/11`** (`:238-244`) | Sans chronogrammes SVG | `ar-c5-e1,e3` + **`ar-c5-e2` (`[Cas N]`)** | Ch5 QCM + Mastery M7–M8 | `ar-c5-e2` format caché |
| Von Neumann, Composants PC, Périphériques | Ch6 (`chapitres-4-6.js:338-419`) | Oui mais **`un case par famille` / `-ge`** (`:394`) | Oui | `ar-c6-e1..e3` (`[Question N]`) | Ch6 QCM + Mastery M9–M10 | **Rupture massive** dans `exercices.html` (AMAT, IEEE 754, MESI, Amdahl, NUMA hors cours) |

---
