# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `epreuves` (Examens & Épreuves B2 2024/2025) — Audit de la Progression Pédagogique
> **Navigation Cours `epreuves`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 2. PROGRESSION_AUDIT
- **Organisation de l'entraînement par matière** :
  - Chaque onglet matière (`#pane-0` à `#pane-7`) est divisé en deux parties annoncées sur 10 points chacune :
    - **Partie 1 (10 points)** : Questions QCM avec validation instantanée au clic (`checkOption(this, isCorrect, qid)`) et affichage immédiat de l'encadré `Corrigé officiel`.
    - **Partie 2 (10 points)** : Atelier pratique de programmation dans un widget Monaco Editor (`assets/js/code-lab.js`).
- **Ruptures majeures dans le parcours d'évaluation** :
  1. **Absence totale d'effort demandé sur les 8 épreuves pratiques** : au lieu de fournir un squelette à compléter (`# TODO`), les 8 éditeurs Monaco s'ouvrent avec le corrigé intégral déjà écrit, assertions de validation comprises.
  2. **Déconnexion totale entre les éditeurs Monaco et le relevé de notes** : l'exécution ou la modification du code dans Monaco n'a aucun lien avec le script de notation de `epreuves/index.html` (`L1700-1820`).
  3. **Chronomètre purement cosmétique** : le compte à rebours de `02:00:00` (`epreuves/index.html:1825-1864`) est unique pour l'ensemble des 8 matières (qui représentent en réalité 18 heures d'épreuves cumulées : $2\text{h}+3\text{h}+2\text{h}+2\text{h}+3\text{h}+2\text{h}+2\text{h}+2\text{h}$) et ne verrouille rien lorsqu'il expire (simple `alert("Temps officiel d'examen écoulé !")`, `L1849`).

---
