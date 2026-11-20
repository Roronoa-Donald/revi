# Audit Pédagogique, Exercices et Alignement : `b3-agile` (Méthodes Agiles B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-agile`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT

### Chapitre 1 : Fondements de la Gestion de Projet : Du Cycle Prédictif au Manifeste Agile (`server/content/b3-agile/chapitre1.js`, `free: true`)
- **Structure & Contenu** : Situation contextualisée (1 069 car., citant le Rapport Chaos du Standish Group et Snowbird 2001), 6 objectifs, 4 sections HTML (~6,4 Ko de cours pur), 6 étapes méthodologiques, 4 erreurs classiques (`pitfalls`), 6 points de synthèse, 6 items de `checklist`, 8 `notions`, 6 flashcards.
- **Qualité pédagogique** : Explications claires sur l'inversion du Triangle de Fer en agilité et le calcul de chemin critique PERT ($ES = \max(EF_{\text{préd}})$, $EF = ES + d$). Cependant, le cours définit dans les objectifs le calcul de la date au plus tard ($LF$) mais la section 2 (`chapitre1.js:58-62`) n'expose la formule mathématique que pour $ES$ et $EF$ sans détailler la passe arrière ($LF = \min(LS_{\text{succ}})$, $LS = LF - d$).
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 6/8 (75,0 %) strict** (`Q1`, `Q2`, `Q3`, `Q5`, `Q6`, `Q7` ont la bonne réponse strictement la plus longue ; ex. `Q7` : bonne réponse de 171 car. contre ~110-135 car. pour les distracteurs).

### Chapitre 2 : Le Cadre Scrum : Rôles, Artefacts & Cérémonies (`server/content/b3-agile/chapitre2.js`, `free: false`)
- **Structure & Contenu** : Situation (919 car.), 6 objectifs, 4 sections HTML (~6,0 Ko) couvrant la séparation des pouvoirs (PO, SM, Developers), les 3 artefacts et leurs 3 engagements (Product Goal, Sprint Goal, DoD) selon le Scrum Guide 2020, les 5 événements timeboxés et l'amélioration continue.
- **Qualité pédagogique** : Bonne conformité au Scrum Guide 2020 (les engagements sont bien rattachés aux artefacts). Légère coquille orthographique dans le titre de la section 4 (`chapitre2.js:103`) : « Amélioration Continue (Kaisen) » au lieu de *Kaizen*. Par ailleurs, l'exercice `ag3-c2-e2` porte sur la méthode **MoSCoW** et le ratio Valeur/Effort, alors que MoSCoW n'est mentionné que très brièvement dans le cours sans exemple chiffré de tri combiné MoSCoW + ratio Valeur/Effort dans les 4 sections du chapitre.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 3/8 (37,5 %) strict, 4/8 (50,0 %) ex-aequo** (`Q4` 106 car., `Q5` 112 car., `Q8` 161 car.).

### Chapitre 3 : Kanban & Maîtrise des Flux : Visualisation, WIP & Métriques (`server/content/b3-agile/chapitre3.js`, `free: false`)
- **Structure & Contenu** : Situation (925 car.), 6 objectifs, 4 sections HTML (~5,8 Ko) traitant du système Toyota/Lean, des 6 pratiques de David J. Anderson, des limites WIP, du Lead Time vs Cycle Time, du CFD et de la Loi de Little ($TH = WIP / CT$).
- **Qualité pédagogique** : Très bonne clarté sur la distinction Lead Time (vision client) vs Cycle Time (vision équipe) et sur l'interprétation géométrique du Diagramme de Flux Cumulé (CFD). Attention toutefois au titre de la section 4 (`chapitre3.js:91`) qui laisse du LaTeX brut non rendu `$TH = WIP / CT$` dans la balise `<h2>` HTML (`b3-agile/chapitres/chapitre3.html`), car la plateforme n'embarque pas MathJax/KaTeX.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 7/8 (87,5 %) strict, 8/8 (100 %) avec ex-aequo** (`Q1`, `Q3`, `Q4`, `Q5`, `Q6`, `Q7`, `Q8` stricts, `Q2` ex-aequo à 29 car.).

### Chapitre 4 : Spécification Agile & Estimation : User Stories, INVEST & Planning Poker (`server/content/b3-agile/chapitre4.js`, `free: false`)
- **Structure & Contenu** : Situation (1 015 car.), 6 objectifs, 4 sections HTML (~5,4 Ko) couvrant les 3C de Ron Jeffries, le canevas narratif de Mike Cohn, l'acronyme INVEST de Bill Wake, la syntaxe Gherkin BDD (`Given/When/Then`) et le Planning Poker (suite de Fibonacci modifiée).
- **Qualité pédagogique** : Exposé limpide et directement applicable. Le lien entre critères d'acceptation et testabilité (le *T* de INVEST) prépare parfaitement les exercices du chapitre.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 7/8 (87,5 %) strict** (seule `Q6` échappe au biais, 104 car. contre 117 car.).

### Chapitre 5 : Planification de Release, Vélocité & Suivi de Projet : Burn-down / Burn-up (`server/content/b3-agile/chapitre5.js`, `free: false`)
- **Structure & Contenu** : Situation (1 063 car.), 6 objectifs, 4 sections HTML (~5,2 Ko) sur la vélocité empirique, la loi de Goodhart, le Focus Factor, le Sprint Burn-down, le Release Burn-up (qui isole le Scope Creep) et le cône d'incertitude.
- **Qualité pédagogique** : Bonne rigueur sur le calcul de capacité nette et sur l'interdiction de comparer la vélocité entre deux équipes distinctes.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 8/8 (100,0 %) strict** — toutes les bonnes réponses (`Q1` à `Q8`) sont systématiquement l'option la plus longue (jusqu'à 176 caractères sur `Q8`).

### Chapitre 6 : Agilité à l’Échelle (Scaling), Approches Hybrides & Gouvernance d’Entreprise (`server/content/b3-agile/chapitre6.js`, `free: false`)
- **Structure & Contenu** : Situation (1 094 car.), 6 objectifs, 4 sections HTML (~6,0 Ko) sur la loi de Brooks, la loi de Conway, SAFe (ART, PI Planning, Program Board), LeSS, le modèle matriciel Spotify (Squads, Tribes, Chapters, Guilds), le Water-Scrum-Fall et les radars de maturité agile.
- **Qualité pédagogique** : Synthèse critique appréciable qui mentionne explicitement que le « modèle Spotify » de 2012 était une photographie aspirationnelle et que le Water-Scrum-Fall est souvent un anti-patron de gouvernance.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 8/8 (100,0 %) strict** — ici encore, 100 % des bonnes réponses sont les plus longues (jusqu'à 197 caractères sur `Q3`).

### Pages transversales (`cartes.html`, `formules.html`, `examens.html`, `exercices.html`)
- `chapitres/formules.html` et `chapitres/examens.html` contiennent des entités doublement échappées `&amp;amp;` (2 occurrences par page, issues du titre du cours `Vélocité &amp; Agilité` ré-échappé par le gabarit) ainsi que des formules LaTeX brutes `$...$` non interprétées dans `formules.html` et `chapitre3.html`.

---
