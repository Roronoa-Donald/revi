# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-cloud-azure` — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-cloud-azure`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 5: LANGUAGE_ALIGNMENT

### 5.1 Matrice d'Alignement Langage / Runtime

| Composant | Langage déclaré / affiché | Comportement réel | Alignement |
|---|---|---|---|
| `server/content/b3-cloud-azure.js:42` (`lead`) | *« 18 exercices interactifs de code de manière méthodique »* | 18 exercices d'analyse (`language: "analyse"`, 12 `[Question N]` + 6 `[Cas N]`) | **NON CONFORME (`LANG-C16-04`)** |
| `server/content/b3-cloud-azure/pages/accueil.js:35` | Bouton *« Bac à sable Azure CLI & Python »* | Pointeur vers `atelier.html` qui est en `data-language="analyse"` (ni Azure CLI ni Python) | **CRITIQUE (`LANG-C16-04`)** |
| `b3-cloud-azure/atelier.html` (`accueil.js:126-135`) | H1 *« Bac à Sable Azure CLI & Études de Cas »* + `data-stdin="az group create..."` sous `data-language="analyse"` | Les commandes `az` dans `data-stdin` sont ignorées par l'évaluateur `analyse` | **CRITIQUE (`LANG-C16-04`)** |
| `server/exercises/b3-cloud-azure.js` | `language: "analyse"` | Évaluation de correspondance textuelle via `runner.js` | **COHÉRENT EN INTERNE**, mais hétérogène (`12 [Question N]` vs `6 [Cas N]`) |

---
