# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-veille` — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-veille`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 5: LANGUAGE_ALIGNMENT

### 5.1 Matrice d'Alignement Langage / Runtime

| Composant | Langage déclaré / affiché | Comportement réel | Alignement |
|---|---|---|---|
| `server/content/b3-veille.js:42` (`lead`) | *« 18 ateliers de code interactifs de manière méthodique »* | Aucun exercice de code : 18 questionnaires en texte (`analyse`) | **NON CONFORME (`LANG-C16-01`)** |
| `server/content/b3-veille/pages/accueil.js:106` | *« Expérimentez librement vos scripts de parsing RSS, calcul de TF-IDF et modélisation TRL »* | Le bac à sable `atelier.html` est configuré en `data-language="analyse"` et n'exécute aucun script Python/JS | **NON CONFORME (`LANG-C16-01`)** |
| `b3-veille/atelier.html` | `data-language="analyse"` | Évaluateur de correspondance textuelle (`runner.js`) | **TROMPEUR** face au texte de `accueil.js:106` |
| `server/exercises/b3-veille.js` (18 exercices) | `language: "analyse"` | Grilles `[Question 1..6]` évaluées par comparaison de chaînes normalisées (`q:1`..`q:6`) | **COHÉRENT EN INTERNE**, mais contredit `b3-veille.js:42` |

---
