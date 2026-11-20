# Audit Pédagogique, Exercices et Alignement : `b3-agile` (Méthodes Agiles B3)
> **Navigation Cours `b3-agile`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-agile` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **39/48 (81.3 % strict)**, **41/48 (85.4 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **106** tests (`[Cas N]` : 0, `[Question N]` : 18, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (PARTIELLEMENT CONFIRMÉ) : Contrairement à une mention de la fiche, KaTeX est bien chargé dans `b3-agile/chapitres/chapitre3.html:18,560-582`, mais l’underscore `_` non échappé dans `$WIP = Throughput \times Cycle_Time$` (`chapitre3.html:165`) dégrade le rendu mathématique.

---

## 1. OVERVIEW
- **Slug & Niveau** : `b3-agile` — Niveau Bachelor 3 (`b3`, préfixe d'exercices `ag3`).
- **Titre affiché** : « Méthodes Agiles B3 — Scrum, Kanban, User Stories INVEST, Vélocité & Agilité à l’Échelle » (`server/content/b3-agile.js:31`).
- **Architecture des fichiers** :
  - Contenu serveur : `server/content/b3-agile.js`, `server/content/b3-agile/chapitre1.js` à `chapitre6.js` (agrégés par `chapitres-1-3.js` et `chapitres-4-6.js`), et pages transverses dans `server/content/b3-agile/pages/` (`accueil.js`, `cartes-formules.js`, `examens-exercices.js`, `helpers.js`).
  - Pages HTML générées (`b3-agile/`) : 13 pages au gabarit standard (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html`).
  - Catalogue d'exercices : `server/exercises/b3-agile.js` ré-exportant `server/exercises/b3-agile/chapitre1.js` à `chapitre6.js` (18 exercices en `language: 'analyse'`, format homogène `[Question N]`).
- **Volumétrie & Évaluations** :
  - 6 chapitres de ~42,5 Ko à 44,5 Ko HTML chacun (total ~259 Ko pour les 6 chapitres).
  - 48 questions QCM (8 par chapitre), distribution parfaitement équilibrée `[12, 12, 12, 12]` (`[2, 2, 2, 2]` par chapitre), mais affectées d'un **biais de longueur massif : 39/48 (81,3 %) strictement les plus longues** (et **41/48 soit 85,4 %** ex-aequo inclus), atteignant **8/8 (100 %)** sur les chapitres 5 et 6.
  - 36 flashcards (6 par chapitre) + page récapitulative `cartes.html` et `formules.html`.
- **Verdict synthétique** : Cours doctrinalement riche, bien écrit et doté de 18 exercices d'études de cas en français (`[Question N]`) très propres pédagogiquement, mais pénalisé par un QCM trivialisable à 81,3 % à l'œil nu, un libellé trompeur « 18 Exercices de code exécutables » sur la page d'accueil (`accueil.js:41`), et une divergence de périmètre avec le support local B3 (`Révisions_Agile/`), dont les études de cas locales (Abalo et Afi à Lomé/Agoè/Kégué, CFAO, startup AKAM / Collège de Paris) ont été remplacées par un syllabus générique de certification Scrum/Kanban/SAFe.

---


---

## 7. CONSTATS_PROVISOIRES

- **`PED-C15-01` (Majeur — Biais de longueur QCM massif sur `b3-agile`)** : Sur les 48 questions QCM de `server/content/b3-agile/chapitre1.js` à `chapitre6.js`, **39/48 (81,3 %)** ont la bonne réponse strictement la plus longue (**41/48 soit 85,4 %** ex-aequo inclus), avec **8/8 (100 %)** sur les chapitres 5 et 6 et **7/8 (87,5 %)** sur les chapitres 3 et 4. Un étudiant peut valider l'évaluation sans lire les énoncés.
- **`PED-C15-02` (Mineur — LaTeX brut non interprété et double échappement `&amp;amp;`)** : La plateforme n'embarquant pas de moteur KaTeX/MathJax, les formules `$TH = WIP / CT$` et `$Cycle\_Time = WIP / Throughput$` apparaissent en syntaxe LaTeX brute dans le titre `<h2>` de `server/content/b3-agile/chapitre3.js:91`, dans son résumé (`chapitre3.js:132`) et dans `server/content/b3-agile/pages/cartes-formules.js`. De plus, `b3-agile/index.html`, `chapitres/formules.html` et `chapitres/examens.html` affichent `&amp;amp;` dans le titre du cours.
- **`PED-C15-03` (Mineur — Passe arrière PERT $LF/LS$ annoncée dans les objectifs mais absente du cours)** : L'objectif 3 du Chapitre 1 (`server/content/b3-agile/chapitre1.js:19`) promet le calcul des dates « au plus tôt (ES), au plus tard (LF) », mais la section 2 (`chapitre1.js:58-62`) ne donne que les formules de la passe avant ($ES$ et $EF$).
- **`LANG-C15-01` (Mineur — Promesse erronée d'« Exercices de code exécutables » sur l'accueil)** : `server/content/b3-agile/pages/accueil.js:41` annonce `18 Exercices de code exécutables`, alors que le cours utilise exclusivement des grilles textuelles `[Question N]` en mode `analyse`.
- **`SRC-C15-01` (Moyen — Omission des études de cas et de la grille d'outils de l'examen officiel B3)** : Bien que le cours couvre les fondamentaux agiles à un excellent niveau, il omet la matrice d'outils collaboratifs (`Miro`, `Trello`, `MS Project`, `Gantt`) évaluée sur 2 points dans `ExamenB3_Agile_Entrainement.pdf` (Partie 2.1), l'analogie directrice en 5 étapes de `Synthèse Méthodologique.md` (Abalo et Afi), ainsi que les études de cas d'examen **CFAO** et **AKAM / Collège de Paris** (Parties 3 et 4, 8 points sur 20).
