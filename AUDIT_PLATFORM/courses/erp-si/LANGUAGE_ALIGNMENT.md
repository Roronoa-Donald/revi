# Audit du cours : `erp-si` — ERP & Systèmes d'Information (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `erp-si`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Fichier / Composant | Langage affiché / promis | Langage réel exécuté | Rupture constatée |
| :--- | :--- | :--- | :--- |
| `server/content/erp-si/pages.js:27` | *« exercices Python exécutables »* | `analyse` | **Oui** (métadonnées mensongères sur les 6 chapitres) |
| `server/content/erp-si/pages/accueil.js:40,89` | *« trois exercices interactifs de manière méthodique »* | `analyse` | **Oui** (remplacement automatique défectueux de *« en Python »* par *« de manière méthodique »*, syntaxiquement incorrect) |
| `erp-si/atelier.html` (`accueil.js:121-160`) | Titre : *« Atelier pratique Python »*, texte : *« relié au moteur d’exécution Python. Écrivez votre script »* | `data-language="analyse"`, starter `# Grille d'analyse libre` | **Critique** : le titre, l'intro et l'exemple (calcul JSON d'une ligne de commande `ART-501`) contredisent totalement le widget `analyse` et son starter ! |
| `erp-si/exercices/exercices.html` (`examens-exercices.js:122-135`) | *« 18 ateliers de programmation Python »* + liste de 18 exercices | 18 exercices `analyse` différents | **Critique** : non seulement le langage annoncé est Python, mais les 18 sujets listés sur la page ne correspondent plus aux exercices du cours ! |
| Exercices `erp2-c3-e2` et `erp2-c3-e3` | Consignes et indices en Python (`json.dumps`, `.upper()`, `lambda`) | `analyse` (`[Cas 1]`, `[Cas 2]`, `[Cas 3]`) | **Critique** : un code Python saisi dans l'éditeur échoue à 100 % car le runner attend une grille `[Cas N]`. |

---
