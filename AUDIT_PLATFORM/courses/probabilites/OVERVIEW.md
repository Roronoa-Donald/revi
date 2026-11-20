# Audit du cours : probabilites — Probabilités B2 (B2)
> **Navigation Cours `probabilites`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `probabilites` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **24/48 (50 % strict)**, **37/48 (77.1 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **99** tests (`[Cas N]` : 2, `[Question N]` : 16, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / dossier** : `probabilites` (`server/content/probabilites.js:24`, `probabilites/`)
- **Nom affiché** : `Probabilités B2 — variables aléatoires, lois et théorèmes limites` (`server/content/probabilites.js:38`)
- **Niveau annoncé** : `B2` (Bachelor 2)
- **Structure générée (`scripts/generate-courses.js`)** : 13 pages HTML (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`). Des fichiers bruts non compilés et fichiers utilitaires hérités polluent encore le dossier servi (`probabilites/cours/*.pdf/*.docx`, `probabilites/exos/TD_1*.pdf`, `robots.txt`, `sitemap.xml`, `update_chapters.py`).
- **Volumétrie pédagogique** :
  - 6 chapitres (`server/content/probabilites/chapitre1.js` à `chapitre6.js`).
  - 48 QCM formatifs de chapitre (8 par chapitre, 3 options chacun, distribution `[16, 16, 16]`) + 10 QCM finaux `mastery` (`server/content/probabilites/pages/examens-exercices.js:83-94`, distribution fortement biaisée `[8, 2, 0]`) = **58 QCM**.
  - 36 flashcards dans `chapitres/cartes.html` (6 par chapitre).
  - **18 exercices interactifs** (`pb2-c1-e1` à `pb2-c6-e3` dans `server/exercises/probabilites/chapitre1.js` à `chapitre6.js`), soit 3 par chapitre, tous convertis en langage `analyse` (« Étude de cas »).
- **Dépendances d’exécution / moteur utilisé** :
  - `language: "analyse"` est géré **localement** par `server/services/execution/local-runner.js:22-25` (`runAnalyse`), qui parse les blocs `[...]` et compare chaque réponse attendue par normalisation numérique/textuelle (`eq` / `fraction_reduite`), sans aucune dépendance Piston/Oanor.
  - Les 18 solutions officielles passent **18/18** tous leurs tests locaux (`grading-policy` non suspendu).
  - En revanche, **des traces résiduelles de la migration Python → `analyse` subsistent en pleine vue des étudiants** : la meta-description du cours (`probabilites.js:43`) affirme toujours que les notions sont exécutées « dans un programme Python », et les chapitres 3, 5 et 6 contiennent chacun une section entière **« Labo Python appliqué »** jamais pratiquée ni évaluée !
- **Supports originaux présents** :
  - Cours officiels du Dr AGBOKOU K. Fomestein (`probabilites/cours/Prépa_Cours_Probabilites.pdf` + `.docx`, `Prépa_Cours_VADiscretes-1.pdf` + `.docx`, `Prépa_Cours_VAContinues.pdf` + `.docx`).
  - 7 fiches de TD (`probabilites/exos/TD_1.pdf`, `TD_1-1.pdf` à `TD_1-6.pdf`, 25 exercices au total).
  - Épreuve officielle `epreuves/Recueil_Epreuves_2024_2025.pdf` (pp. 1–3 : `PROBABILITES`, 8 exercices).
- **Synthèse du verdict** : Cours mathématiquement propre sur ses formules de base et doté d’un rendu KaTeX fonctionnel (aucun `$` non apparié détecté), avec 16 études de cas contextualisées (`pb2-c1-e3` à `pb2-c6-e3`) très bien conçues pédagogiquement. Mais il est entaché par **trois défauts majeurs** :
  1. **Rupture langage/compétence schizophrène** : le cours enseigne du **Python** (`math.comb`, `math.erf`, `random.seed`) aux chapitres 3, 5 et 6 et promet une exécution Python dans sa description (`probabilites.js:43`), alors que **100 % des exercices (`18/18`) et `atelier.html` sont des grilles mathématiques `analyse` sans une ligne de Python** !
  2. **Omissions critiques par rapport au programme B2 réel et à l’examen officiel** : ni **formule de Bayes / probabilités totales** (cœur de 5 exercices sur 8 de l’épreuve 2024/2025 !), ni **arbres pondérés de probabilités conditionnelles**, ni **couples de variables aléatoires $(X, Y)$ / lois marginales / covariance**, ni **calcul intégral de $E(X)$ / $V(X)$ continues**, ni **opérations sur lois normales ($aX+b$, $X+Y$)**, ni **table de la loi normale fournie** sur la plateforme !
  3. **Deux exercices cassés à l’ouverture (`pb2-c1-e1`, `pb2-c1-e2`)** laissés à l’état de grilles STDIN semi-converties sans étiquette de paramètres et avec sortie d’exemple masquée par `toClient()`, plus un écart d’indice/consigne dans `pb2-c4-e3`.

---


---

## CONSTATS_PROVISOIRES

### 1. `[LANG-C07-01]` — Schizophrénie langage Python / moteur `analyse` dans le cours de probabilités
- **Gravité** : **CRITIQUE**
- **Preuves exactes** :
  - `server/content/probabilites.js:43` (meta `description`) : `'Chaque notion est mise en œuvre dans un programme Python exécuté réellement dans la page.'`
  - `server/content/probabilites/chapitre3.js:85-93`, `chapitre5.js:88-96`, `chapitre6.js:86-94` : trois sections entières `« Labo Python appliqué »` avec code CPython (`math.comb`, `math.erf`, `import random`).
  - `server/exercises/probabilites/chapitre1.js..chapitre6.js` : **18/18 exercices** sont en `language: "analyse"` (0 ligne de Python écrite ou exécutée) et `atelier.html` (`pages/accueil.js:132`) est `data-language="analyse"`.
- **Impact apprenant** : Le cours promet une pratique Python inexistante, injecte du code Python non expliqué en plein chapitre de maths (dont `math.comb` dès Ch3 avant d’enseigner la binomiale en Ch4) et ne l’évalue nulle part.
- **Remédiation** : Mettre à jour `probabilites.js:11,43` et remplacer les 3 sections « Labo Python appliqué » par des encarts « Méthode calculatrice / grille d’analyse » ou des études de cas pas à pas alignées sur `analyse` (ou alors proposer de vrais labs Python facultatifs via Skulpt si souhaité, mais sans fausse promesse).

### 2. `[SRC-C07-03]` — Omission des notions centrales des supports et de l’épreuve officielle B2 (Probabilités totales, Bayes, Couples de VA, $E/V$ continues, opérations normales)
- **Gravité** : **CRITIQUE**
- **Preuves exactes** :
  - `epreuves/Recueil_Epreuves_2024_2025.pdf` pp. 1–3 : **5 exercices sur 8** (Ex 2, 5, 6, 7, 8) portent sur la formule des probabilités totales et la formule de Bayes ; `Prépa_Cours_Probabilites.pdf` y consacre sa section III (`pp. 5–7`), `Prépa_Cours_VADiscretes-1.pdf` consacre sa partie II aux couples $(X, Y)$, et `Prépa_Cours_VAContinues.pdf` couvre $E(X)/V(X)$ par intégrale et $aX+b$, $X\pm Y$ pour la loi normale.
  - `server/content/probabilites/chapitre1.js:70, 130` cite `probabilités totales` sans jamais énoncer la formule ; **Bayes, arbres conditionnels pondérés, tableaux de contingence, couples $(X, Y)$ et $E(X)$ continue sont totalement absents des 6 chapitres, 58 QCM et 18 exercices**.
- **Impact apprenant** : Un étudiant qui valide 100 % du cours en ligne échoue sur la majorité des exercices de l’examen officiel B2 et des fiches de TD (`TD_1-2` à `TD_1-6`).
- **Remédiation** : Ajouter dans Ch1 une section complète « Arbres pondérés, probabilités totales et formule de Bayes » (+ exercice dédié), intégrer une section « Couples de variables aléatoires et indépendance » en Ch3, et ajouter calcul d’espérance par intégrale + table de loi normale en annexe de `formules.html`.

### 3. `[EXO-C07-03]` — Deux exercices d’ouverture cassés (`pb2-c1-e1`, `pb2-c1-e2`) et consigne erronée dans `pb2-c4-e3`
- **Gravité** : **ÉLEVÉE**
- **Preuves exactes** :
  - `server/exercises/probabilites/chapitre1.js:16, 72` : `pb2-c1-e1` et `pb2-c1-e2` affichent `# Grille de calcul` avec `# Données : 8 / # Données : 2` non labellisés (`n`/`k` ou `pA`/`pB`/`pAB`), tandis que `server/exercises/index.js:117-118` supprime `expected` de leur exemple (`6\n3` seul visible dans `probabilites/chapitres/chapitre1.html`), laissant l’étudiant deviner le format `0/1` et `1/1`.
  - `server/exercises/probabilites/chapitre4.js:131` (`pb2-c4-e3`) : le starter indique `# Réponse attendue : ... un mot pour les questions 1, 2 et 6`, alors que Q1 attend `"2"` et Q2 attend `"20"` (`L148, L153`).
  - `server/exercises/probabilites/chapitre3.js` vs `pb2-c3-e2` et `chapitre6.js` vs `pb2-c6-e2` Q4 / `pb2-c6-e3` Q4 : formules $V(aX+b)=a^2V(X)$, minorant $1-V/\varepsilon^2$ et $\sigma(F)=\sigma/\sqrt{n}$ testées en exercice sans avoir été formulées dans le cours du chapitre correspondant.
- **Impact apprenant** : Blocage immédiat dès les deux tout premiers exercices du cours (`pb2-c1-e1`, `pb2-c1-e2`) et rejet de réponse sur `pb2-c4-e3` Q1–Q2 si l’étudiant écrit les nombres en lettres.
- **Remédiation** : Réécrire `pb2-c1-e1` et `pb2-c1-e2` sur le format contextualisé des 16 autres exercices (avec exemple complet dans `stdin`) ; corriger le commentaire starter de `pb2-c4-e3` (« pour la question 6 ») ; expliciter $V(aX+b)$, le minorant de Tchebychev et $\sigma/\sqrt{n}$ dans les leçons Ch3 et Ch6.

### 4. `[PED-C07-06]` — Incohérences éditoriales (`exercices.html` 4 vs 5, `mastery` biaisé 8/10 à 0, tutoiement, pollution du dossier servi)
- **Gravité** : **MOYENNE**
- **Preuves exactes** :
  - `server/content/probabilites.js:11` : typo commentaire `méthodiqueexécuté`.
  - `server/content/probabilites/pages/examens-exercices.js:182-191` : Raisonnement liste **4** exercices mais affiche **5** corrigés.
  - `server/content/probabilites/pages/examens-exercices.js:83-94` : `mastery` QCM place 8/10 bonnes réponses à l’index `0` et répète 9/10 questions des chapitres.
  - Tutoiement résiduel dans `chapitre2.js:130`, `chapitre3.js:141`, `chapitre4.js:132`, `chapitre5.js:144`, `chapitre6.js:142` (`Revois`) et coquille `vous approximes` (`chapitre6.js:144`).
  - Présence de `probabilites/cours/`, `probabilites/exos/`, `robots.txt`, `sitemap.xml`, `update_chapters.py` dans le dossier servi `/probabilites/`.
- **Remédiation** : Aligner 4 questions / 4 corrigés dans `exercices.html`, diversifier `mastery` et équilibrer ses indices avant génération, corriger `approximes` / `Revois`, archiver les fichiers bruts hors du dossier servi.
