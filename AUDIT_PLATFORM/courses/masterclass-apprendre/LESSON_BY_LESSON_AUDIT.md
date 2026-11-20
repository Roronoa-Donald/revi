# Audit du cours : `masterclass-apprendre` — Masterclass Apprendre à apprendre (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `masterclass-apprendre`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Neurobiologie & Architecture des Mémoires (`server/content/masterclass-apprendre/chapitre1.js`)
- **Contenu** : 3 sections denses (L30-90), 5 pièges (L103-109), méthode en 5 étapes (L111-118), 6 flashcards (L145-152).
- **QCM (8 questions, L92-101)** : Distribution `[3, 3, 2]`, biais de longueur de **3/8 (37,5 %)** strict (4/8 ex-aequo).
- **Incohérence de registre** : Dans `mastery` (`chapitre1.js:139-142`), mélange tutoiement/vouvoiement (*« Révise... »*, *« Entraînez-vous... »*, *« passe à... »*), répété dans les chapitres 2, 3, 4 et 6.

### Chapitre 2 — L'Illusion de Compétence & Le Rappel Actif (`server/content/masterclass-apprendre/chapitre2.js`)
- **Contenu** : 3 sections très claires sur l'illusion de fluidité, l'expérience de Roediger & Karpicke (SSSS vs STTT) et les 4 étapes de Feynman (L31-86).
- **QCM (8 questions, L88-97)** : Distribution `[2, 2, 4]`. **Biais de longueur** : **5/8 (62,5 %)** des bonnes réponses sont strictement les plus longues (Q1, Q4, Q5, Q6, Q7).

### Chapitre 3 — La Répétition Espacée & Algorithmes de Mémorisation (`server/content/masterclass-apprendre/chapitre3.js`)
- **Contenu** : 3 sections solides sur Ebbinghaus, les 5 boîtes de Leitner et la formule SM-2 de Wozniak (L31-93).
- **QCM (8 questions, L95-104)** : Distribution `[3, 3, 2]`, biais de longueur de **4/8 (50 %)** strict (5/8 ex-aequo).

### Chapitre 4 — Organisation de la Pensée, Double Codage & Cartes Mentales (`server/content/masterclass-apprendre/chapitre4.js`)
- **Contenu** : 3 sections sur Paivio (et le neuromythe VAK), le comparatif Mind Map / Concept Map et la méthode des Loci (L31-85).
- **QCM (8 questions, L87-96)** : Distribution `[3, 3, 2]`. **Biais de longueur caricatural : 8/8 (100 %)** des bonnes réponses sont strictement l'option la plus longue !

### Chapitre 5 — Pratique Délibérée, Entrelacement & Résolution de Problèmes (`server/content/masterclass-apprendre/chapitre5.js`)
- **Contenu** : 3 sections sur Ericsson, l'entrelacement (Rohrer & Taylor), Wilson et al. (2019) et la taxonomie ENC/REC/TRA (L31-89).
- **QCM (8 questions, L91-100)** : Distribution `[2, 3, 3]`. **Biais de longueur** : **6/8 (75 %)** strictement les plus longues, et **7/8 (87,5 %)** ex-aequo.

### Chapitre 6 — Métacognition, Chronobiologie & Routines Durables (`server/content/masterclass-apprendre/chapitre6.js`)
- **Contenu** : 3 sections sur Flavell, les cycles circadiens/ultradiens (Pomodoro) et le score de Brier (L30-91).
- **QCM (8 questions, L93-102)** : Distribution `[3, 2, 3]`. **Biais de longueur** : **6/8 (75 %)** des bonnes réponses sont strictement les plus longues.

### Pages transversales (`pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`) — Bugs critiques
1. **Liens 404 vers les exercices et les examens blancs** :
   - `pages/accueil.js:55-56` (`index.html`) et `pages/accueil.js:99,101` (`sommaire.html`), ainsi que le menu latéral généré par `scripts/course-kit.js`, pointent vers `exercices/exercices.html` et `chapitres/simulateur-examen.html`.
   - Or `pages/examens-exercices.js:150` et `234` génèrent ces pages sous les clés `'chapitres/examens.html'` et `'chapitres/exercices.html'` ! Les URLs standards renvoient donc **404 Not Found**.
2. **Contenu des boîtes intégralement disparu dans `chapitres/exercices.html` (`examens-exercices.js:170-228`)** :
   - La fonction `box(type, title, icon, bodyHtml)` de `scripts/course-kit.js` attend **4 arguments**.
   - Dans `examens-exercices.js:170,176,182,191,217`, les 5 appels sont écrits avec **3 arguments seulement** : `box('info', 'Atelier 1 — ...', [...].join('\n'))`. Le HTML du corps est passé à la place du paramètre `icon` (ce qui renvoie une icône vide) et `bodyHtml` vaut `undefined` ! Dans `masterclass-apprendre/chapitres/exercices.html`, les 3 ateliers et le cahier des charges + barème du projet PAHP affichent uniquement leur bandeau de titre avec un corps vide.
3. **`Sources : undefined.` dans `chapitres/examens.html` (`examens-exercices.js:144`)** :
   - L'appel `disclaimer('Ces sujets synthétisent...')` passe une chaîne au lieu de l'objet `course` attendu par `helpers.js:18` (`course.sources`), ce qui génère dans le HTML : `Sources : undefined.`.

---
