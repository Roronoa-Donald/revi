# Audit du cours : RD-RO — Recherche Opérationnelle B2 (B2)
> **Navigation Cours `RD-RO`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `RD-RO` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **50** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **34/50 (68 % strict)**, **40/50 (80 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[13, 13, 12, 12]` |
| **Flashcards** | **37** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **20** exercices (analyse: 20) totalisant **60** tests (`[Cas N]` : 20, `[Question N]` : 0, starters passant à vide : 20) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW
- **Identifiant & nom** : `RD-RO` — « Recherche Opérationnelle B2 » (`server/content/RD-RO.js:18-20`).
- **Domaine & niveau visé** : Mathématiques appliquées à l’aide à la décision / Optimisation linéaire (Bachelor 2 IT).
- **Prérequis déclarés (`scripts/course-kit.js:71-74`, rendus dans `RD-RO/index.html`)** : `b1-algebre` (Algèbre Linéaire B1) et `b1-algo` (Algorithmique & Structures de Données B1).
- **Prérequis réels constatés** : Calcul matriciel élémentaire (systèmes $2\times 2$, Gauss-Jordan), manipulation d’inéquations dans $\mathbb{R}^2$, bases de théorie des graphes (DAG, parcours topologique / BFS) et, pour l’atelier projet (`chapitres/exercices.html`), connaissances en Python/algorithmique ou méthodes non enseignées dans le cours (Vogel VAM, analyse de sensibilité).
- **Objectifs affichés (`server/content/RD-RO.js:32-42`)** : Modélisation linéaire, formes canonique/standard, méthode graphique & Cramer, algorithme du simplexe (Dantzig, Bland), méthode des deux phases, théorie de la dualité & KKT/prix d’ombre, problèmes de transport (Coin Nord-Ouest, Moindre Coût, MODI) & affectation (Hongrois), ordonnancement PERT/CPM & flots maximaux (Ford-Fulkerson / Edmonds-Karp).
- **Statistiques exactes vérifiées** :
  - **Chapitres** : 6 chapitres générés (`chapitre1.html` libre ; `chapitre2.html`..`chapitre6.html` réservés B2).
  - **QCM chapitres** : **50 questions** au total (Ch.1 : 10, Ch.2 : 8, Ch.3 : 8, Ch.4 : 8, Ch.5 : 8, Ch.6 : 8). *Anomalie statbar* : `RD-RO/pages/accueil.js:42` et `RD-RO/index.html:82` affichent **48** au lieu de 50.
  - **Distribution `correct` QCM chapitres** : `[13, 13, 12, 12]` sur `[0, 1, 2, 3]` (équilibrée en indice brut, mais biais de longueur massif : **34/50 = 68,0 %** strictement les plus longues et **40/50 = 80,0 %** ex-æquo les plus longues ; Ch.2 = 7/8 strict, Ch.6 = 8/8 ex-æquo). 0 doublon de question, 0 option vide, 0 explication manquante.
  - **QCM Examen (`examens.html` & `server/routes/qcm.js`)** : **0 QCM interactif** sur `examens.html` (deux examens écrits ouverts avec `<details>` corrigés), donc `loadCourseExamQuestions('RD-RO')` renvoie `null`. Par ailleurs, un fichier orphelin `RD-RO/qcm-ro.js` (100 questions) existe dans le dossier sans être lié à aucune page HTML.
  - **Exercices (`server/exercises/RD-RO.js`)** : **20 exercices** (Ch.1 : 5, Ch.2..6 : 3 par chapitre), tous en `language: "analyse"` (aucun suspendu). *Anomalie statbar* : `RD-RO/pages/accueil.js:41` et `RD-RO/index.html:80` affichent **18** au lieu de 20.
  - **Langages** : `AGENTS.md` annonce à tort « 18 Python exercises » pour `RD-RO`. En réalité, les 20 exercices ont été convertis en `analyse` (`Étude de cas`), mais **15 exercices sur 20** (Ch.2 à Ch.6) conservent des énoncés mutilés par regex (`Analysez les paramètres du problème pour chaque cas...</code>`) et des indices Python (`Parse les contraintes dans une liste de tuples`, `Convertissez r et c en indices 0-indexés`).
  - **Rendu KaTeX** : Aucune erreur de syntaxe KaTeX détectée sur les nœuds `#text` DOM hors `code`/`pre`/`script`.
- **Appréciation structurée** : Le cours possède une charpente théorique complète et ambitieuse couvrant tout le programme B2 (et allant au-delà des supports bruts sur la dualité, le transport et PERT/flots). En revanche, sa qualité pédagogique pratique est gravement dégradée sur deux plans : (1) les chapitres 2 à 6 sont purement formels et ne contiennent **aucun exemple numérique résolu pas à pas** dans le corps de leçon ; (2) les 15 exercices des chapitres 2 à 6 ont été corrompus lors de la migration Python → `analyse`, rendant le format des données `# Données :` incompréhensible pour un apprenant, tandis que les 5 exercices du chapitre 1 masquent totalement les données de `Cas d'exemple` (`ex:1`) et la sortie attendue.


---

## CONSTATS_PROVISOIRES

- **EXO-C10-01** — **CRITIQUE** — **15/20 exercices ont des énoncés mutilés (`Analysez les paramètres...</code>`) et des données brutes cryptiques**
  - *Preuves* : `server/exercises/RD-RO.js:231,272,313,354,395,436,477,518,559,600,641,682,723,764,805` ; rendu HTML visible `RD-RO/chapitres/chapitre2.html:202,294`.
  - *Impact* : L'apprenant ne connaît pas la signification des champs séparés par `;` ou `|` dans `# Données :` (ex. `2;2,5;LE;30` dans `ro2-c2-e1` où `2` est l'indice de `s2`) et voit des balises `</code>` orphelines.
  - *Remédiation* : Réécrire intégralement les `brief` et `starter` de `ro2-c2-e1`..`ro2-c6-e3` en français mathématique lisible (tableaux ou équations explicites au lieu de chaînes CSV/pipe `stdin`), supprimer tout résidu `</code>` et `Analysez les paramètres...`.

- **EXO-C10-02** — **ÉLEVÉE** — **Indices (`hints`) en jargon Python dans des exercices `analyse` + opacité des `Cas d'exemple`**
  - *Preuves* : `server/exercises/RD-RO.js:234-235,316-317,357,439-440,522,562,726` (`Découpez par ";"`, `Parse les contraintes dans une liste de tuples`, `indices 0-indexés (r-1, c-1)`) ; `RD-RO/chapitres/chapitre1.html:248,297,349,398,447` (`Cas d'exemple: ex:1` sans `expected` masqué par `scripts/generate-code-labs.js:125` et `server/exercises/index.js:117-119`).
  - *Impact* : Désoriente un étudiant B2 en RO qui ne code pas en Python ici, et le prive d'un exemple de réponse formatée avant de répondre.
  - *Remédiation* : Remplacer tous les indices de parsing Python par des indices mathématiques ; remplacer `stdin: "ex:1"` par de vrais exemples explicites et afficher un exemple de format attendu dans `brief` (ou autoriser l'affichage d'un exemple dédié pour `analyse`).

- **EXO-C10-03** — **ÉLEVÉE** — **Incohérence `AGENTS.md` (18 Python) vs réalité (20 `analyse`) + rigidité du comparateur `runner.js` sur les virgules suivies d'espaces**
  - *Preuves* : `AGENTS.md` (lignes sur B2 `RD-RO` : « 18 Python exercises ») vs `server/exercises/RD-RO.js` (20 exercices `analyse`) ; `node` test `matchOutputs("0.33, 1.00, 3.00 | 1.67, 0.00, 5.00", ...)` sur `ro2-c3-e3` → `false`, et `matchOutputs("MARGES: A=0, B=0, C=0 CRITIQUES: A-B-C", ...)` sur `ro2-c6-e2` → `false` (`server/exercises/runner.js:124-149`).
  - *Impact* : Une simple espace après une virgule dans une réponse mathématique valide provoque un faux négatif.
  - *Remédiation* : Mettre à jour `AGENTS.md` ; normaliser `,\s*` uniformément dans `cleanAnalyse`/`freeFormAnalyse` de `runner.js` (hors nombres décimaux `\d,\d` uniquement si non séparateurs de listes) ou tolérer les espaces après virgule.

- **PED-C10-01** — **ÉLEVÉE** — **Absence totale d'exemples numériques pas à pas dans les chapitres 2 à 6 et lacunes techniques (Bland, stepping-stone, Edmonds-Karp, arcs retour, collision `a_1` / `m`)**
  - *Preuves* : `server/content/RD-RO/chapitre2.js:34-116`, `chapitre3.js:35-128` (convention $\Delta$ ambiguë `L91`, règle de Bland absente du cours mais testée Q5 `L177`), `chapitre4.js:48` (collision `$a_1 x_1 ... + a_1 = b_1$`), `chapitre5.js:107,124` (stepping-stone non expliqué, collision `m`), `chapitre6.js:119,215` (arcs retour omis dans la formule, Edmonds-Karp non enseigné mais testé Q8).
  - *Impact* : L'apprenant ne voit aucun tableau de simplexe, de Phase 1/2, de MODI, de Hongrois ou de PERT chiffré dans les leçons avant de devoir les calculer en exercices.
  - *Remédiation* : Ajouter au moins 1 exemple numérique complet et détaillé par chapitre (avec tableaux HTML/KaTeX et graphes SVG), lever les collisions de notation ($a_1 \to A_1$ ou $\alpha_1$, $m \to \mu$), expliquer Bland, stepping-stone, arcs résiduels inverses et Edmonds-Karp dans le corps de leçon.

- **PED-C10-02** — **MOYENNE** — **Biais massif vers l'option la plus longue dans les QCM (80,0 % ex-æquo) + tutoiement résiduel dans `mastery` + évaluation de notions hors cours dans le Projet MODI**
  - *Preuves* : Biais longueur QCM : Ch.1 `7/10`, Ch.2 `7/8` (strict), Ch.3 `5/8`, Ch.4 `6/8`, Ch.5 `7/8`, Ch.6 `8/8` (100 % ex-æquo, `7/8` strict) ; `chapitre1.js:321,324`, `chapitre3.js:269,272` (`Revois`, `passe à`) ; `server/content/RD-RO/pages/examens-exercices.js:248,253` (exige Vogel VAM et intervalles de stabilité absents des Ch.1–6).
  - *Impact* : Un étudiant peut réussir ~80 % des QCM par simple heuristique de longueur ; le Projet MODI demande deux méthodes non enseignées.
  - *Remédiation* : Équilibrer la longueur des distracteurs dans les 50 QCM ; passer les `mastery` au vouvoiement ; ajouter Vogel (VAM) et analyse de sensibilité en Ch.4/5 ou les retirer du cahier des charges MODI.

- **SRC-C10-01** — **MOYENNE** — **Statistiques erronées sur `index.html`, `atelier.html` contradictoire, absence de QCM d'examen interactif et fichiers orphelins non purgés**
  - *Preuves* : `server/content/RD-RO/pages/accueil.js:41-42` (`18` vs 20 exercices ; `48` vs 50 QCM) et `L152,160` (`RD-RO/atelier.html:168,192` : `data-languages="1"` sur `analyse` + mention « Valider » sans bouton) ; `RD-RO/chapitres/examens.html` (0 QCM `/api/qcm`) ; fichiers non liés `RD-RO/qcm-ro.js`, `RD-RO/assets/js/simulators.js`, `RD-RO/assets/js/exercises.js`.
  - *Impact* : Contradiction factuelle dès la page d'accueil, confusion UX dans l'atelier libre, absence d'entraînement type examen QCM alors qu'une banque de 100 questions existe localement.
  - *Remédiation* : Corriger les compteurs (`20` et `50`) ; nettoyer `atelier.html` (retirer `data-languages="1"` et corriger le texte sur `Valider`) ; intégrer un simulateur d'examen QCM ou supprimer/archiver les scripts morts.
