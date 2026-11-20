# Audit du cours : RD-RO — Recherche Opérationnelle B2 (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `RD-RO`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
Supports bruts inspectés :
- `RD-RO/RO-Cours-Complet-Bases-Detaillees.txt` (`.docx`/`.pdf` : 8 chapitres pédagogiques très progressifs : variables, PL, modélisation étape par étape avec l'usine de meubles, formes canonique/standard, résolution graphique détaillée avec tracé, simplexe chiffré complet, dualité).
- `RD-RO/RO-10-Exercices-Modelisation.txt` (`.docx`/`.pdf` : méthode en 6 étapes et 10 exercices de modélisation entièrement rédigés pas à pas, incluant PL binaire et affectation).
- `RD-RO/RO-QCM-100-questions.txt` & `RD-RO/qcm-ro.js` (100 QCM avec explications, annotés « PAS de dualité »).
- `RD-RO/ref/RO-slide1.pdf` (23 slides de Dr. Tchamiè Tchazino, Collège de Paris Supérieur 2024-2025 : historique Harris 1913, Blackett 1940, définition, modélisation graphique), `Algo simplexe.pdf` (Chapitre 2 Simplexe avec exemples chiffrés pas à pas et tableaux complets), `Programmation-lineaire-methode-de-simplexe-avec-exemples-dapplications-a-lappui.pdf`.
- `RD-RO/ref/Examen Final RO.pdf`, `DS-B2A-IT.pdf`, `DS-B2B-IT.pdf`, `exam-RO-DA-SRI.pdf`, `EXamen B2-IT.pdf` et `epreuves/Recueil_Epreuves_2024_2025.pdf` (pages 4–5).

Écarts majeurs cours publié vs supports originaux :
1. **Perte des exemples chiffrés et tableaux pas à pas** : `RO-Cours-Complet-Bases-Detaillees` et `Algo simplexe.pdf` contenaient de vrais exemples numériques pas à pas (usine de meubles graphique, tableaux du simplexe itérés). Le cours web publié en Ch.2–Ch.6 a remplacé ces déroulés complets par des formules abstraites sans calcul chiffré.
2. **Ajouts pertinents mais incomplets (Ch.4–Ch.6)** : Le cours publié ajoute Deux Phases, Dualité, Transport/MODI/Hongrois, PERT/CPM et Ford-Fulkerson (présents dans `EXamen B2-IT.pdf` qui évalue PERT avec accélération/crashing et transport/sensibilité), mais laisse des lacunes techniques (Edmonds-Karp, Vogel VAM, intervalles de stabilité, stepping-stone, arcs retour).
3. **Divergences sur QCM d'examen et sujets de référence** : Les sujets B2 réels (`Recueil_Epreuves_2024_2025.pdf:p.4-5`, `Examen Final RO.pdf`) posent des QCM à choix multiples (« choisir la ou les bonnes réponses » sur $n$ activités / $m$ contraintes) et des modélisations à 3 variables (`farine, pain, sandwich`). Le site web ne propose aucun QCM d'examen interactif sur `examens.html`, et `qcm-ro.js` (100 questions) + `assets/js/simulators.js` + `assets/js/exercises.js` sont des reliquats morts non branchés.
