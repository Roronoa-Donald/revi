# Audit du cours : b1-projet — Projet (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-projet`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Évaluation transversale sur les 12 critères ([server/exercises/b1-projet.js](file:///home/rd/Desktop/proba/server/exercises/b1-projet.js))
1. **Objectif** : Cohérent avec l’application stock Python/Tkinter/PostgreSQL (`tutoriel_projet.pdf`), mais déconnecté du support de monitoring réseau et de la page `exercices.html`.
2. **Préparation** : Bonne sur 16/18 exercices ; **défaillante** sur les affirmations Bash de l’accueil/chapitres qui trompent l’étudiant avant d’arriver aux exercices `analyse`.
3. **Consigne** :
   - **16 exercices migrés (`pr-c1-e1..c4-e2`, `c5-e2..c6-e3`)** : clairs, contextualisés à la librairie Sésame, avec questions numérotées et format attendu explicite.
   - **2 exercices non migrés (`pr-c4-e3`, `pr-c5-e1`)** : consignes CLI opaques (`[Cas N]`, `# Données : 5`, `# Données : a confirme`), sans mise en situation narrative et faisant appel à une logique de script Bash (`-eq 0`, `-lt seuil` en `pr-c5-e1:676`).
4. **Contexte** : Réaliste pour les 16 exercices « librairie Sésame » ; inexistant sur `pr-c4-e3` et `pr-c5-e1` (`a`, `b`, `c`, `x`, `y`, `z`).
5. **Entrées** : Tableaux lisibles sur les 16 migrés ; listes `# Données :` brutes héritées du générateur Bash sur `pr-c4-e3` et `pr-c5-e1`.
6. **Sortie** : Clair sur les 16 migrés (`[Question N]` + réponses courtes) ; **absence d’exemple de sortie visible** sur `pr-c4-e3` et `pr-c5-e1` (`generate-code-labs.js:125` masque `expected` quand `language === 'analyse'` et ce sont les deux seuls cas où l’exemple n’est pas intégré dans `stdin` !).
7. **Contraintes** : Pertinentes (cas limites égal au seuil, rupture `0`, égalité sur maximum, recherche vide, catalogue vide pour CSV).
8. **Exemple** : **2/18 au sens technique (`ex0Match=2/18`)**, mais il faut distinguer les deux régimes :
   - Les 16 exercices `[Question N]` ont un `Exemple résolu` complet visible dans `stdin` (`1) ... 2) ...`), tandis que `examples[0].expected` sert de synthèse narrative (d’où l’échec du matcher strict `runAnalyse` sur `ex0Match`, sans gravité pour les tests réels `q:1..6`).
   - En revanche, **`pr-c4-e3` (`chapitre4.html:296-302`) et `pr-c5-e1` (`chapitre5.html:177-183`)** n’ont dans `stdin` que des données brutes (`3\nclavier confirme...`) sans aucune réponse résolue, et le HTML cache `expected` — **l’apprenant ne voit aucun exemple résolu du format de sortie exact** (`suppressions : X\nintrouvables : Y`, `ruptures : R\nalertes : A`) !
9. **Format (`analyse`)** : Questionnable pour un projet de programmation Python/Tkinter/PostgreSQL : l’étudiant n’écrit aucune ligne de code Python ni SQL exécutable dans les 18 exercices, alors même que la plateforme dispose d’un runner Python (`b1-python`) et SQLite (`b1-sql`) !
10. **Correction (`tests` & `solution`)** : **18/18** passent `runTests` via `localRunner.runAnalyse`.
11. **Feedback (`takeaway` + hints)** : Les 16 migrés ont des `takeaway` pas-à-pas complets et vérifiables ; `pr-c4-e3` (`:664`) et `pr-c5-e1` (`:704`) n’ont qu’une ligne générique *« À retenir : <objectif> »*, et `pr-c5-e1:676` donne un indice en **Bash** (`-eq 0`, `-lt seuil`).
12. **Difficulté** : Plutôt homogène (`n1`–`n3`) ; relève davantage de la lecture de spécifications que de la réalisation logicielle.

### Tableau exhaustif des 18 exercices (`server/exercises/b1-projet.js`)

| ID | Ch | Niv | Titre | Tests | Verdict 12 critères & défauts précis |
| :--- | :-: | :-: | :--- | :-: | :--- |
| `pr-c1-e1` | 1 | n1 | Le cahier des charges de la librairie Sésame | 6 | Bon exercice d’analyse (`[Question N]`), `exemple résolu` inclus ; annoncé à tort « en Bash » par le Ch. 1 (`:12`). |
| `pr-c1-e2` | 1 | n1 | Les postes prêts pour le développement | 5 | Bon exercice de filtrage ET logique ; annoncé à tort en Bash (`chapitre1.html:129` dit `version -ge 37`). |
| `pr-c1-e3` | 1 | n2 | Quatre fichiers, quatre rôles | 6 | Bon (`main.py`, `database.py`, `requirements.txt`, `README.md`, CRUD). |
| `pr-c2-e1` | 2 | n1 | La table produits de la librairie | 6 | Bon sur schéma SQL PostgreSQL (`SERIAL`, `DECIMAL`), contredit par l’exemple SQLite `stock.db` de `chapitre2.html:85`. |
| `pr-c2-e2` | 2 | n2 | Connexion, commit et bonne fermeture | 6 | Bon sur cycle `psycopg2` (`commit`, `fetchall`, `except`, `cursor`). |
| `pr-c2-e3` | 2 | n3 | Les premières requêtes de la vendeuse | 6 | Bon sur lecture de table et clauses SQL (`WHERE`, `INSERT`, `DELETE`, `id`). |
| `pr-c3-e1` | 3 | n1 | Les widgets de l’écran principal | 6 | Bon sur maquette Tkinter (`Entry`, `Label`, `Button`, `Treeview`, `Listbox`, `get`). |
| `pr-c3-e2` | 3 | n2 | La grille du formulaire | 6 | Bon sur placement `grid(row, column)`, `command=`, `callback`. |
| `pr-c3-e3` | 3 | n3 | Protéger les saisies de la vendeuse | 6 | Bon sur `messagebox` + `ValueError`, mais l’exemple du cours `chapitre3.html:155-156` omet justement `try/except` et `float()` ! |
| `pr-c4-e1` | 4 | n1 | La première journée de saisies | 6 | Bon sur flux Valider → INSERT → Actualiser (`actualiser_tableau`). |
| `pr-c4-e2` | 4 | n2 | Entrées et sorties du stylo bleu | 6 | Bon sur arithmétique de stock et refus des sorties excessives. |
| `pr-c4-e3` | 4 | n3 | Suppression protégée | 3 | **NON MIGRÉ (`[Cas N]` / `# Données :`, `:627-665`)** : brief CLI brut sans contexte, **aucun exemple de sortie visible dans `chapitre4.html:296-302`**, `takeaway:664` minimaliste d’une ligne. |
| `pr-c5-e1` | 5 | n1 | Alertes de stock bas | 3 | **NON MIGRÉ (`[Cas N]` / `# Données :`, `:667-705`)** : **indice 1 (`:676`, `chapitre5.html:187`) écrit en Bash (`stock -eq 0`, `stock -lt seuil`)**, **aucun exemple de sortie visible dans `chapitre5.html:177-183`**, `takeaway:704` d’une ligne. |
| `pr-c5-e2` | 5 | n2 | Que vaut le rayon papeterie ? | 6 | Bon calcul de valeurs de ligne et total accumulé. |
| `pr-c5-e3` | 5 | n3 | Chercher, filtrer, mettre en vitrine | 6 | Bon sur filtre et maximum strict (premier gagne à égalité). |
| `pr-c6-e1` | 6 | n1 | Les quatre pannes du premier lancement | 6 | Bon diagnostic multi-couches (`service`, `pip`, `apt`, `utf-8`, `test`). |
| `pr-c6-e2` | 6 | n2 | L’export CSV pour le comptable | 6 | Bon sur `;`, en-tête avant boucle et bilan hors en-tête. |
| `pr-c6-e3` | 6 | n3 | Le tableau de bord de la soutenance | 6 | Bon exercice de synthèse (`total`, `alertes`, `vitrine`). |

### Citations exactes des deux exercices défectueux (`pr-c4-e3`, `pr-c5-e1`)
- **`pr-c4-e3`** ([server/exercises/b1-projet.js:633-645](file:///home/rd/Desktop/proba/server/exercises/b1-projet.js#L633-L645)) :
  - `brief` : `"Analysez chaque ligne proposée « produit motif » : motif est un code parmi confirme, annule ou absent... Bilan : suppressions : X puis introuvables : Y (dans cet ordre, sur deux lignes)."`
  - `starter` : `"[Cas 1 — Nettoyage du catalogue]\n# Données : 5\n# Données : a confirme\n...\nA_COMPLETER"`
  - `examples[0]` : `stdin` = `"3\nclavier confirme\necran annule\nsouris absent\n"` (sans réponse dans `stdin`), `expected` masqué sur `chapitre4.html:296-302`.
- **`pr-c5-e1`** ([server/exercises/b1-projet.js:673-685](file:///home/rd/Desktop/proba/server/exercises/b1-projet.js#L673-L685)) :
  - `hints[0]` (`:676`, `chapitre5.html:187`) : **`"Trois cas dans l'ordre : stock -eq 0 → rupture ; stock -lt seuil → alerte ; sinon ok."`** (test Bash pur !).
  - `starter` : `"[Cas 1 — Inventaire du soir]\n# Données : 5\n# Données : a 5 0..."` — et `examples[0].expected` masqué sur `chapitre5.html:177-183`.

### Audit des pages transversales (`index.html`, `sommaire.html`, `atelier.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`)
- **[b1-projet/index.html](file:///home/rd/Desktop/proba/b1-projet/index.html)** (`:7,10`, depuis `server/content/b1-projet.js:12-14,45`) : Ment carrément sur le format du cours : *« Six chapitres qui s'exercent tous en Bash... Chaque règle est scriptée en Bash et réellement exécutée dans la page. »*
- **[b1-projet/atelier.html](file:///home/rd/Desktop/proba/b1-projet/atelier.html)** (`:78-129`, depuis `pages.js:148-209`) :
  - Le brief du starter `:103` demande d’analyser les 4 colonnes, mais `:105` dit *« Le script proposé rejette un champ vide ou non numérique »* alors que le starter contient des cases `A_COMPLETER` sous `[Cas 1]` ;
  - `:107` demande de remplir un champ `« Entrée du programme »` (inexistant en mode `analyse`) ;
  - `:118-120` met en garde contre des bugs Bash (`Case incomplet`, `Ordre des lectures inversé`) ;
  - `:127-129` affirme à tort que l’atelier envoie le code à un serveur d’exécution sandboxé à quota journalier (alors que `analyse` s’exécute localement dans le navigateur).
- **[b1-projet/exercices/exercices.html](file:///home/rd/Desktop/proba/b1-projet/exercices/exercices.html)** (**DÉFAUT CRITIQUE**) :
  - `:6,9` (`pages.js:589`) : `<title>Exercices &amp;amp; dossier de synthèse — Projet tutoré B1</title>` — **double échappement `&amp;amp;`**.
  - `:56-123` (`pages.js:516-585`) : Toute la page enseigne le **management de projet générique (Triangle d’or qualité-coût-délai, WBS, RACI, Gantt, PERT/chemin critique, Scrum/Agile, EVM SPI/CPI)** et propose un dossier de synthèse sans rapport avec la librairie Sésame, Tkinter ou PostgreSQL (contredisant le sommaire `:126` qui annonce *« la soutenance de bout en bout »*) !
- **[b1-projet/chapitres/simulateur-examen.html](file:///home/rd/Desktop/proba/b1-projet/chapitres/simulateur-examen.html)** : Barèmes exacts (`20/20` et `20/20`), contenu cohérent avec Ch. 1–6 (avec `meilleur = "rien"/0` dans Examen 2 Ex. 3 `:114` et `cartes.html:105` acceptable pour des prix positifs, mais fragile si un prix était négatif). Dans `pages.js:461-472`, les 10 questions du QCM final ont toutes `correct: 0` en source (atténué à l’exécution navigateur par le mélange Fisher-Yates de `cours.js:42-71`).

---
