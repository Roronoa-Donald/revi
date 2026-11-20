# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-cloud-computing` (Cloud Computing B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-cloud-computing`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 5. LANGUAGE_ALIGNMENT

- **Pertinence du mode `analyse`** : Pour un cours d'architecture Cloud, de Green IT, de conformité RGPD/SecNumCloud et de FinOps, remplacer l'écriture de scripts Python par des études de cas (`analyse`) est pertinent sur le principe.
- **Incohérences résiduelles dans les pages et les exercices** :
  - Dans `server/content/b3-cloud-computing/pages/accueil.js` et `b3-cloud-computing/atelier.html:68`, le composant `<div class="lab" data-lab data-language="analyse">` conserve un attribut orphelin `data-stdin="99.9\n99.95"` hérité de l'ancienne version Python.
  - Le format `[Cas N]` exigeant une sortie de type log machine (`FINOPS_OPTIM: pipeline_etl -> COUT_NAIF=$2760.00 | COUT_FINOPS=$984.00 (RI=$144.00, SPOT=$720.00, OD=$120.00) | ECONOMIE=$1776.00 (-64.3%)`) devrait être remplacé par le format `[Question N]` à réponses atomiques (comme dans `b3-devops` Ch. 2–6).

---
