# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-anglais` — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-anglais`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 5: LANGUAGE_ALIGNMENT

### 5.1 Matrice d'Alignement Langage / Runtime

| Composant | Langage déclaré / affiché | Comportement réel | Alignement |
|---|---|---|---|
| `server/content/b3-anglais.js:42` (`lead`) | *« 18 ateliers de programmation interactifs de manière méthodique »* | Cours d'anglais professionnel avec 18 grilles `language: "analyse"` | **CRITIQUE (`LANG-C16-03`)** |
| `server/exercises/b3-anglais/chapitre1..6.js` (`hints`) | Consignes Python (`re.search`, `re.sub`, `math.ceil`, `sorted()`, `:.2f`, `dictionnaire`) | Éditeur configuré en `language: "analyse"` (comparaison statique des blocs `[Cas 1..4]`) | **CRITIQUE (`EX-C16-03`)** |
| `server/content/b3-anglais/pages/examens-exercices.js:110` | Corrigé d'examen exigeant le module Python `re` avec `\b` | Épreuve écrite d'anglais professionnel B3 | **CRITIQUE (`LANG-C16-03`)** |
| `b3-anglais/atelier.html` (`accueil.js:146-150`) | `data-language="analyse"` avec `data-stdin="ACRONYM API..."` | Bac à sable d'analyse de cas inerte | **NON CONFORME** |

---
