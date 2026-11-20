# Audit du cours : `ingenierie-besoin` — Ingénierie du besoin (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `ingenierie-besoin`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Besoin vs Exigence & Parties Prenantes (`server/content/ingenierie-besoin/chapitre1.js`)
- **Contenu** : 4 sections claires (L30-100), 5 pièges (L113-119), méthode en 5 étapes (L121-128), 6 flashcards (L155-162).
- **QCM (8 questions, L102-111)** : Distribution `[3, 3, 2]`. **Biais de longueur** : **6/8 (75 %)** des bonnes réponses sont strictement les plus longues (Q1, Q2, Q4, Q6, Q7, Q8).
- **Reliquat d'explication dans Q7 (`chapitre1.js:109`)** : L'explication `exp` mentionne *« il n’économise pas la mémoire et **n’est pas une règle fiscale générale** »*, référant à un ancien distracteur remplacé depuis.
- **Incohérence de registre** : Dans `mastery` (`chapitre1.js:149-152`), mélange tutoiement/vouvoiement (*« Révise... »*, *« Entraînez-vous... »*, *« passe aux types... »*), présent dans les 6 chapitres.

### Chapitre 2 — Types & Qualités des Exigences (`server/content/ingenierie-besoin/chapitre2.js`)
- **Contenu** : 4 sections bien structurées sur FR vs NFR, FURPS+, ISO 29148 / SMART et le tableau de reformulation des mots vagues (L31-100).
- **QCM (8 questions, L102-111)** : Distribution `[2, 2, 4]`. **Biais de longueur** : **6/8 (75 %)** des bonnes réponses sont strictement les plus longues (Q1, Q2, Q4, Q5, Q7, Q8).

### Chapitre 3 — Techniques d'Élicitation & Découverte du Besoin (`server/content/ingenierie-besoin/chapitre3.js`)
- **Contenu** : 4 sections solides sur les techniques d'élicitation, le *shadowing*, la formule de Taro Yamane avec exemple chiffré ($N = 2\,000, e = 0{,}05 \Rightarrow n \approx 334$) et les personas (L31-99).
- **Anomalie d'alignement cours/exercice** : Le cours consacre toute sa 3e section (`chapitre3.js:69-84`), son mémo (`cartes-formules.js:74-81`) et la page `exercices.html` (`examens-exercices.js:155`) à la formule de Taro Yamane, mais l'exercice correspondant a été remplacé par `ib2-c3-e2` (dépouillement de moyennes sur 5 d'un questionnaire), si bien que la formule de Yamane n'est plus pratiquée dans aucun des 18 exercices.
- **QCM (8 questions, L101-110)** : Distribution `[3, 3, 2]`. **Biais de longueur critique** : **7/8 (87,5 %)** des bonnes réponses sont strictement les plus longues (toutes sauf Q1).

### Chapitre 4 — Modélisation & Priorisation des Exigences (`server/content/ingenierie-besoin/chapitre4.js`)
- **Contenu** : 4 sections très claires sur le canevas Connextra, DoR vs DoD, MoSCoW (60/20/20) et WSJF (L31-99).
- **QCM (8 questions, L101-110)** : Distribution `[3, 3, 2]`. **Biais de longueur** : **6/8 (75 %)** des bonnes réponses sont strictement les plus longues (Q2, Q4, Q5, Q6, Q7, Q8).

### Chapitre 5 — Spécification Formelle & Traçabilité (`server/content/ingenierie-besoin/chapitre5.js`)
- **Contenu** : 4 sections sur le SRS ISO 29148, la codification, la matrice RTM amont/aval (*Gold Plating*) et Gherkin BDD (L30-99).
- **Artefact de remplacement automatique dans le QCM (Q8, `chapitre5.js:109`)** : L'explication de Q8 indique : *« Cucumber (en JS/Java) ou **Behave (de manière méthodique)** automatisent l’exécution directe des fichiers de scénarios Gherkin. »* Le script qui a remplacé l'expression *« en Python »* par *« de manière méthodique »* a altéré la mention du framework Python *Behave* !
- **QCM (8 questions, L101-110)** : Distribution `[2, 3, 3]`. **Biais de longueur** : **6/8 (75 %)** des bonnes réponses sont strictement les plus longues.

### Chapitre 6 — Validation, Gestion du Changement & Audit (`server/content/ingenierie-besoin/chapitre6.js`)
- **Contenu** : 4 sections complètes sur INVEST, l'inspection de Fagan, le comité CCB / triangle de fer et les *Baselines* (L31-99).
- **QCM (8 questions, L101-110)** : Distribution `[3, 2, 3]`. **Biais de longueur critique** : **7/8 (87,5 %)** des bonnes réponses sont strictement les plus longues (Q1 à Q7).

---
