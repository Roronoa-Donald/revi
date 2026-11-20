# Plan de Refonte du Système d'Exercices et d'Évaluation (`recommendations/EXERCISE_SYSTEM_REDESIGN.md`)

> [!IMPORTANT]
> **Objectif** : Spécifier l'architecture cible du système d'exercices pour remplacer l'usage abusif de Monaco Editor en mode `analyse` (`848` exercices), éliminer les simulacres STDIN (`react`, `api-rest-flask`, `csharp`, `b1-prog-web`), garantir l'exécutabilité locale/serveur des `420` exercices de code et fiabiliser le moteur de correction.

---

## 1. Taxonomie Cible : Trois Composants d'Interaction Adaptés à la Compétence

Au lieu d'imposer un unique widget `<div class="lab" data-lab>` basé sur Monaco Editor pour les 71 cours, la plateforme doit router chaque exercice vers l'un des **3 composants spécialisés** suivants selon `exercise.language` et `exercise.mode` :

```mermaid
flowchart TD
    Exo["Catalogue server/exercises/<cours>.js"]
    Type{"Nature de la compétence"}
    Exo --> Type

    subgraph CompA["1. Composant 'CaseStudyLab' (Études de cas & Calculs guidés — ~750 exos)"]
        FormUI["Interface HTML native accessible (Zéro Monaco)<br/>• Cartes de questions [Question 1..6] ou onglets [Cas 1..4]<br/>• Champs <input>/<select>/<textarea> typés avec unité affichée<br/>• Exemple résolu (Cas 0 / Exemple) affiché en clair"]
        GraderA["Évaluateur granulaire par question<br/>• Normalisation numérique (12,5 == 12.5 == 12.50, unités tolérées)<br/>• Retour immédiat question par question (✓ / ✗ + indice ciblé)"]
        FormUI --> GraderA
    end

    subgraph CompB["2. Composant 'CodeEditorLab' (Programmation & Scripting — ~460 exos)"]
        MonacoUI["Monaco Editor (chargement différé IntersectionObserver)<br/>• Coloration Monarch complète (dont 'algo' et 'powershell')<br/>• Hauteur redimensionnable + alwaysConsumeMouseWheel: false"]
        Harness["Harnais d'exécution métier<br/>• Python : Pyodide WebAssembly (local) ou Piston<br/>• SQL : sql.js WebAssembly (SQLite + transpileur DDL MySQL/PG)<br/>• Algo : RDPseudoCode dans un Web Worker (indiçage unifié)<br/>• React/Flask/C#/C/Java/Bash/PHP : Harnais unitaire sans STDIN"]
        MonacoUI --> Harness
    end

    subgraph CompC["3. Composant 'WebPreviewLab' (HTML/CSS/DOM & React visuel — ~78 exos)"]
        SplitUI["Éditeur multi-fichiers (HTML / CSS / JS-JSX) + Aperçu iframe sandboxé"]
        DOMTest["Validation par assertions DOM / Testing Library dans l'iframe<br/>(et non par regex statiques sur le code source)"]
        SplitUI --> DOMTest
    end

    Type -->|"Droit, Français, Anglais, Gestion, Maths, Architecture théorique"| CompA
    Type -->|"Python, C/C++, Java, C#, PHP, Bash, PowerShell, SQL, Algo"| CompB
    Type -->|"b1-prog-web (Ch.1–5 HTML/CSS, Ch.6 DOM), preparation-web, react UI"| CompC
```

---

## 2. Spécification du Nouveau Composant `CaseStudyLab` (Remplacement de Monaco en Mode `analyse`)

Pour les cours non-programmation (`b1-droit`, `droit`, `b1-fr-pro`, `b1-anglais`, `b3-anglais`, `erp-si`, `ingenierie-besoin`, `masterclass-apprendre`, `b3-agile`, `b3-veille`, `b3-document-technique`, etc.) :
1. **Suppression totale de Monaco Editor (`MON-001`, `UX-003`, `UX-020`)** :
   - Remplacer `<div class="lab__editor">` par un formulaire structuré généré automatiquement à partir des blocs `[Question N]` ou `[Cas N]` du `starter`.
   - Chaque question dispose de son propre champ `<input type="text">` (ou `<textarea rows="2">`) avec :
     - `spellcheck="true"` pour les cours de Français/Droit/Anglais ;
     - Un suffixe d'unité visible à côté du champ (`Hz`, `kWh`, `Go`, `%`, `FCFA`, `€`) lorsque la réponse attendue est une grandeur physique ou monétaire ;
     - Une navigation naturelle à la touche `Tab` d'une question à la suivante (`MON-013`).
2. **Transparence totale du format attendu (`EXO-005`)** :
   - Pour tout exercice à cas multiples (`[Cas 1]` à `[Cas 4]`), afficher un encadré **« Exemple résolu »** montrant l'entrée et la sortie formatée exacte de `examples[0].expected`.
   - Supprimer le masquage `hidden: true` sur le nom et le numéro de la question échouée (`EVAL-009`) : si l'apprenant réussit les Questions 1, 2, 3, 5 et 6 mais échoue à la Question 4, l'interface coche en vert les 5 questions réussies et encadre en orange uniquement la **Question 4** avec son indice associé.

---

## 3. Refonte du Moteur de Comparaison `matchOutputs` (`EVAL-005` à `EVAL-008`, `EVAL-017`)

1. **Source unique partagée UMD (`assets/js/shared-grader.js`)** :
   - Factoriser `normaliseOutput`, `normaliseAnalyse` et `matchOutputs` dans un seul fichier UMD importé à la fois par `server/exercises/runner.js` (`require('../../assets/js/shared-grader.js')`) et par `assets/js/local-runner.js` (`window.RDSharedGrader`), éliminant tout risque de dérive (`EVAL-017`).
2. **Correction de la normalisation numérique et lexicale (`EVAL-006`, `EVAL-007`, `EXO-008`)** :
   - **Nombres décimaux français** : Avant de remplacer la virgule par un espace dans `normToken`, convertir les motifs numériques décimaux `(\d),(\d)` en `$1.$2` et canoniser les flottants (`parseFloat("3.60") === 3.6`, `-0` $\to$ `0`).
   - **Unités physiques et informatiques** : Étendre `ANALYSE_UNIT_SUFFIX` pour détacher proprement les unités accolées (`6800Hz` $\to$ `6800`, `576kWh` $\to$ `576`, `8Go` $\to$ `8`, `150 000 FCFA` $\to$ `150000`).
   - **Apostrophes** : Normaliser `['’]` en espace dans `normToken` pour que `"chiffre d'affaires"` et `"chiffre d affaires"` produisent exactement les mêmes jetons.
   - **Protection contre la variante vide `||;||`** : Conserver les symboles de ponctuation isolés lorsque l'attendu porte sur un délimiteur CSV (`;`, `,`, `\t`) au lieu de les réduire à `""` (`runner.js:131`).
3. **Abandon du matching par sous-chaîne global sans ordre (`EVAL-005`)** :
   - Évaluer la réponse de la Question $k$ **exclusivement contre l'attendu de la Question $k$**, interdire la validation si une négation contradictoire (`ne ... pas`, `aucun`, `jamais`, `non`) précède le mot-clé attendu, et exiger des frontières de mots (`\b`) au lieu de `indexOf(v) !== -1`.

---

## 4. Élimination des Simulacres STDIN et des Pièges de Starters dans les Cours de Code (`LANG-001`, `EXO-006`, `EXO-007`)

1. **Purge des `54` starters `shell` (`docker`, `b3-github`, `b3-linux` — `EXO-006` / `REV-P2-01`)** :
   - Retirer la ligne `input_data="$(cat)"` des 54 starters afin que `stdin` reste disponible pour les pipelines Unix standard (`awk`, `grep`, `sed`, `cut`, `sort`, `while read`), ou fournir un commentaire explicite `# Les données arrivent sur l'entrée standard (stdin)`.
2. **Introduction d'un champ `testHarness` (code épilogue caché) dans `runner.js` (`LANG-001`)** :
   - Ajouter le support d'une propriété optionnelle `harness` dans la définition des exercices serveur : lors de l'exécution d'un test, `runner.js` concatène le code de l'étudiant avec le harnais de test caché avant de l'envoyer à l'exécuteur :
     - **En `csharp`** : l'étudiant écrit uniquement la classe métier demandée (`public class CompteBancaire { ... }`), et le `harness` caché contient `public class Program { public static void Main() { ... } }` qui instancie la classe et vérifie ses méthodes.
     - **En `react`** : l'étudiant écrit une vraie fonction composant React (`function BadgeStatut({ actif }) { ... }`) avec `className=`, transpilation JSX légère (ou évaluation de l'arbre d'éléments retourné par un mock `React.createElement`).
     - **En `api-rest-flask`** : l'étudiant écrit ses routes `@app.route(...)`, et le `harness` exécute `app.test_client().get(...)` / `.post(...)` pour vérifier le code HTTP et le JSON retourné.
     - **En `b1-prog-web`** : les Chapitres 1 à 5 évaluent du vrai code HTML5 et CSS3 dans une `<iframe>` (comme dans `preparation-web`), réservant JavaScript au Chapitre 6.
3. **Standard de couverture minimale de tests (`EXO-001`)** :
   - Porter tous les exercices de code à **$\ge 5$ tests** (actuellement 203/420 ont $\le 3$ tests) et ajouter dans [tests/exercise-solutions.test.js](file:///home/rd/Desktop/proba/tests/exercise-solutions.test.js) une assertion obligatoire vérifiant que :
     1. `runTests(ex, ex.solution)` réussit à **100 %** (sur tous les langages, y compris `analyse`, `algo`, `sql`, `java`, `csharp`, `powershell`) ;
     2. `runTests(ex, ex.starter)` échoue avec **`0` test validé** (prévenant les 15 starters qui valident à vide).
