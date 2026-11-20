# Audit du cours : `masterclass-apprendre` — Masterclass Apprendre à apprendre (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `masterclass-apprendre`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

La progression théorique des 6 chapitres est cohérente et bien articulée :
1. **Ch. 1 — Neurobiologie & Architecture des Mémoires** (`chapitre1.js:10`) : Modèle d'Atkinson & Shiffrin (sensorielle, travail, long terme), repère historique de Miller ($7 \pm 2$) et chunking, théorie de la charge cognitive de Sweller (intrinsèque, extrinsèque, germane), règle de Hebb (LTP), myélinisation et consolidation durant le sommeil (lent profond vs paradoxal).
2. **Ch. 2 — L'Illusion de Compétence & Le Rappel Actif** (`chapitre2.js:10`) : Fluidité perceptive, effet Dunning-Kruger, méta-analyse de Dunlosky (faible utilité du surlignage), *Testing Effect* de Roediger & Karpicke (2006), difficultés désirables de Bjork et méthode de Feynman en 4 étapes.
3. **Ch. 3 — La Répétition Espacée & Algorithmes de Mémorisation** (`chapitre3.js:10`) : Courbe de l'oubli d'Ebbinghaus ($R = e^{-t/S}$), effet d'espacement vs bachotage, système à 5 boîtes de Leitner et algorithme SM-2 de Piotr Wozniak (facteur d'aisance $EF \ge 1{,}30$).
4. **Ch. 4 — Organisation de la Pensée, Double Codage & Cartes Mentales** (`chapitre4.js:10`) : Double codage d'Allan Paivio, réfutation du neuromythe des styles VAK, Mind Maps (Buzan) vs Concept Maps (Novak) et méthode antique des Loci (Palais de mémoire).
5. **Ch. 5 — Pratique Délibérée, Entrelacement & Résolution de Problèmes** (`chapitre5.js:10`) : Pratique délibérée d'Anders Ericsson (contre le mythe des 10 000 h passives), entrelacement (*Interleaving*) vs pratique bloquée (Rohrer & Taylor), portée du modèle des 85 % de Wilson et al. (2019), taxonomie des erreurs (ENC, REC, TRA).
6. **Ch. 6 — Métacognition, Chronobiologie & Routines Durables** (`chapitre6.js:10`) : Métacognition de Flavell (connaissance vs régulation : planification, monitoring, évaluation), rythmes circadiens et ultradiens (BRAC 90 min de Kleitman), méthode Pomodoro, score de Brier ($BS = \frac{1}{N}\sum(c_i - o_i)^2$) et alternance mode concentré / mode diffus (Oakley).

**Contradictions internes relevées dans le cours** :
- **Contradiction frontale entre l'accroche du cours et le chapitre 1** : `masterclass-apprendre.js:39` promet en gros titre *« Apprenez deux fois plus vite avec deux fois moins d’efforts »*, tandis que `chapitre1.js:20` avertit quinze lignes plus bas : *« sans promettre un gain de vitesse ou une réduction de fatigue chiffrés »*.
- **Contradiction sur l'additivité de la charge cognitive de Sweller** : `chapitre1.js:55` explique que la distinction de Sweller *« ne permet pas d’additionner des notes arbitraires »*, mais la flashcard 2 du même chapitre (`chapitre1.js:147`) et le mémo (`cartes-formules.js:54`) enseignent la formule `Charge Totale = Charge Intrinsèque + Charge Extrinsèque + Charge Germane`, et l'exercice `mc2-c1-e2` fait additionner `S = I + E` !
- **Contradiction sur l'empan de la mémoire de travail** : La flashcard 1 (`chapitre1.js:146`) affirme *« la mémoire de travail (20-30 s, 7 chunks) »*, la flashcard 4 (`chapitre1.js:149`) dit que la capacité n'est pas fixe, et le mémo (`cartes-formules.js:51`) indique *« (4 ± 1 items, 15-30 s) »* (modèle de Cowan non introduit dans le chapitre 1).

---
