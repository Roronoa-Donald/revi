# Audit du cours : b1-droit — Droit B1 — règles, sources, juridictions, contrats (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-droit`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Qualification juridique & rédaction analytique | Ch 1–6 | Oui | Oui | `dr-c1-e2`..`dr-c6-e3` (format Q&A) | Oui | `analyse` texte — **format pertinent** pour le droit |
| Syntaxe/automation **Bash** (`read`, `Entrée du programme`, `rang 0`, `Bilan dans la boucle`) | `b1-droit.js` + `pages.js:144,181,191,203` | **Non** | **Non** | **Jamais** | **Jamais** | **Rupture artificielle** : habillage Bash faux sur un cours 100 % juridique en `analyse` |
| Droit positif togolais (sources, TPI/CA/CS, personne, temps) | Ch 1–5 | Oui | Oui | `dr-c1-e1`..`dr-c5-e3` | QCM + `analyse` | Français juridique B1 (coquille `arrrete` dans `dr-c1-e1`) |
| Contrats classiques (`objet + cause`, pré-2016) | Ch 6 (`L309`) | Oui | Oui | `dr-c6-e1..e3` | QCM Ch6 + exos Ch6 | Français juridique (non sourcé dans PDF) |
| Contrats post-2016 (`contenu licite et certain`, `art. 1217 C. civ.`) & droit IT B2 (`CPI`, `RGPD`, `Chronopost`) | **Absente des Ch 1–6** | **Non** | **Non** | **Non** | `exercices/exercices.html` (`pages.js:517-568`) | **Rupture totale** de niveau, de juridiction et de doctrine |

**Explication des ruptures** : Sur un cours de Droit, le format `analyse` (réponses textuelles structurées `[Question N]`) est intrinsèquement adapté, mais deux parasites le dégradent : d’une part des mentions automatiques de `Bash` / `read` / `Entrée du programme` copiées depuis le modèle technique (`b1-droit.js`, `pages.js`) ; d’autre part une page `exercices/exercices.html` importée d’un programme de droit du numérique français B2 sans rapport avec le cours togolais d’Introduction au Droit B1.

---
