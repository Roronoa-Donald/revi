# Audit du cours : b1-robotique — Club de Robotique — programmer, simuler, contrôler (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-robotique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Structure `setup` / `loop` (Arduino) | Ch 1 | Partiellement (analogie) | Oui | Non | `rb-c1-e1` (théorique) | C++ Arduino évoqué -> évalué en `analyse` texte |
| Lecture entrée (`input()` vs `donnees_capteur`) | Ch 1 (`L60-61`) | **Cassée** (faux nom `donnees_capteur`) | **Fausse** (`l’extraction des champs`) | Aucune exécution | `rb-c1-e2` (QCM + `[Cas]`) | **Rupture** : pseudo-Python invalide -> `analyse` |
| Formatage `f-strings` (`:.2f`, `:g`, alignement) | Ch 1 & Ch 6 | Oui | Contradictoire sur `,.` vs `.` | Non exécuté | `rb-c1-e3`, `rb-c6-e2` | Python syntaxe -> `analyse` (Q3 enseigne virgule `,`) |
| Boucle `for _ in range(k)` & accumulateurs | Ch 2 | Oui | Oui | Trace manuelle | `rb-c2-e1..e3` | Pseudo-Python -> `analyse` |
| Fonctions booléennes & primalité $\sqrt{x}$ | Ch 3 | Oui | Oui | Trace manuelle | `rb-c3-e1..e3` | Pseudo-Python -> `analyse` |
| Découpage chaîne & dictionnaires / tri / dichotomie | Ch 4 (`L83-92`) | **Cassée** (`l’extraction des champs`, `donnees_actionneur`) | **Syntaxe invalide** | Trace manuelle | `rb-c4-e1..e3` | **Rupture** : texte français dans code -> `analyse` |
| Portes logiques (`and`, `or`, `^`, `**`) | Ch 5 | **Corrompue** (`de manière méthodique`) | Oui | Calcul bit à bit | `rb-c5-e1..e2` | Python opérateurs -> `analyse` |
| Chiffre de César (`ord`, `chr`, `% 26`) | Ch 5 | Oui | Oui | Chiffrement papier | `rb-c5-e3` | Python `ord`/`chr` -> `analyse` |
| Afficheur 7 segments & régulation | Ch 6 | Partielle (table seule, sans broches) | Partielle | Lecture de table / agrégats | `rb-c6-e1..e3` | Concept Arduino/Python -> `analyse` |
| Cinématique MGD, couple $P = C\omega$, PID Ziegler-Nichols, AMDEC | **Absente des Ch 1–6** | **Non** | **Non** | **Non** | `pages.js` (`formules`, `simulateur-examen`, `exercices`) | **Rupture totale** : hors-programme mécatronique B2/B3 |

**Explication des ruptures** : Le cours est officiellement un cours de programmation et simulation (`index.html`, `atelier.html` parlent de « simuler », « MicroPython », « Entrée du programme »), mais la conversion en `language: "analyse"` a laissé deux couches incompatibles : des restes d’un remplacement textuel défectueux de « Python »/« `input()` »/« `.split()` » jusque dans les blocs `<code>` et les QCM, et aucun environnement d’exécution Python/MicroPython ou Arduino malgré l’existence de Piston/local-runner sur la plateforme.

---
