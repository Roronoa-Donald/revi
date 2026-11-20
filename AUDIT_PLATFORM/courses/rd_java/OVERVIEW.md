# Audit du cours : rd_java — Java B2 (B2)
> **Navigation Cours `rd_java`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `rd_java` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **23/48 (47.9 % strict)**, **29/48 (60.4 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (java: 18) totalisant **56** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `java` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / dossier** : `rd_java` (`server/content/rd_java.js:23`, `rd_java/`)
- **Nom affiché** : `Java B2 — du langage aux objets, collections et exceptions` (`server/content/rd_java.js:37`)
- **Niveau annoncé** : `B2` (Bachelor 2)
- **Structure générée (`scripts/generate-courses.js`)** : 13 pages HTML (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`).
- **Volumétrie pédagogique** :
  - 6 chapitres (`server/content/rd_java/chapitre1.js` à `chapitre6.js`).
  - 48 QCM formatifs de chapitre (8 par chapitre, 3 options chacun, distribution `[16, 16, 16]`) + 10 QCM finaux `mastery` (`server/content/rd_java/pages/examens-exercices.js:94-105`, distribution ultra-biaisée `[1, 9, 0]` — 9 réponses à l’index 0!) = **58 QCM**.
  - 36 flashcards dans `chapitres/cartes.html` (6 par chapitre).
  - **18 exercices interactifs** (`java2-c1-e1` à `java2-c6-e3` dans `server/exercises/rd_java/chapitre1.js` à `chapitre6.js`), soit 3 par chapitre, tous en langage `java` (`public class Main`).
- **Dépendances d’exécution / moteur utilisé** :
  - `server/services/execution/local-runner.js:22-25` et `assets/js/execution-router.js:45-83` ne supportent pas `java` localement ni dans le navigateur.
  - Toutes les exécutions (`atelier.html` et les 18 exercices) passent exclusivement par `/api/execute` ou `/api/exercise/submit` (`server/services/execution/index.js:399-412`, `server/routes/exercises.js:380-391`), requérant `PISTON_URL` ou `OANOR_API_KEY`. Sans fournisseur distant configuré, **tout clic sur Exécuter ou Valider retourne HTTP 503**.
  - Hors plateforme, avec OpenJDK 21.0.2 (`javac`/`java`), **18/18 solutions compilent sans erreur et passent 100 % des tests cachés** (`grading-policy` non suspendu).
- **Supports originaux présents** :
  - **Aucun PDF ou DOCX de cours Java B2 n’est présent** dans `/home/rd/Desktop/proba/rd_java/` ni dans `/home/rd/Desktop/proba_archives_raw/` (seules existent une ancienne version HTML générée dans `proba_archives_raw/revi-mu-plateforme/revi-cours/rd_java/` et l’**épreuve officielle de rattrapage Java B2 2024/2025** dans `epreuves/Recueil_Epreuves_2024_2025.pdf` pp. 17–20 + OCR dans `old_exam/deepseek_json_20260221_7a0a51.json`).
- **Synthèse du verdict** : Cours syntaxiquement propre sur le socle Java élémentaire, mais **gravement sous-dimensionné pour un niveau B2** (condensation de « 12 modules » en 6 chapitres où la moitié du cours réenseigne `int`, `if`, `for`, tableaux de base déjà vus en B1 `b1-algo`/`b1-c-cpp`, tandis que `interface`, surcharge de constructeurs/méthodes, `static`, encapsulation complète/modificateurs et I/O fichiers sont absents — lacunes directement sanctionnées par l’épreuve réelle B2 2024/2025 !). De plus, il comporte **une fuite PHP/C# critique dans l’examen blanc n°2 (`InvalidArgumentException`, classe inexistante en Java standard!)**, un exercice dont l’exigence principale est du code mort non testé (`java2-c4-e3` `setAge`), un QCM avec distracteur absurde (`« Seulement à midi »`), 10/10 questions de l’examen final dupliquées des chapitres et plusieurs défauts d’énoncés/corrigés.

---


---

## CONSTATS_PROVISOIRES

### 1. `[PED-C07-07]` — Erreur Java critique copiée-collée de PHP : recommandation d’utiliser `InvalidArgumentException` en Java
- **Gravité** : **CRITIQUE**
- **Preuves exactes** :
  - `server/content/rd_java/pages/examens-exercices.js:56` (Examen blanc n°2, Exercice 1) : `'Dans retirer(), lancer une exception : <code>InvalidArgumentException</code>, <code>IllegalStateException</code> ou une exception métier dédiée.'`
- **Impact apprenant** : `InvalidArgumentException` n’existe pas dans la bibliothèque standard Java (`javac` rejette le code avec `cannot find symbol` ; l’exception Java est `IllegalArgumentException`). L’étudiant qui apprend ce nom pour l’examen écrit du code invalide.
- **Remédiation** : Remplacer `InvalidArgumentException` par `IllegalArgumentException`.

### 2. `[SRC-C07-04]` — Déficit niveau B2 et non-alignement sur l’épreuve officielle Java B2 (absence d’interfaces, surcharge, `static`, `final` sur méthodes, JVM bytecode)
- **Gravité** : **CRITIQUE**
- **Preuves exactes** :
  - `server/content/rd_java/chapitre1.js` à `chapitre3.js` consacrent 50 % du cours et 9/18 exercices aux bases algorithmiques B1 (`Scanner`, `if`, `for`, max d’un tableau).
  - `epreuves/Recueil_Epreuves_2024_2025.pdf:17-20` évalue la surcharge de constructeurs (`Q1`), les membres `static` (`Q1c, Q3`), le bytecode JVM `.class` (`Q5`) et `final` sur les méthodes (`Q7`) — notions toutes absentes des leçons `chapitre1.js..chapitre6.js`, tout comme `interface` / `implements`.
  - Absence totale du support source historique (« modules 1 à 12 » cité à `rd_java.js:49`) dans le dépôt et dans `proba_archives_raw/`.
- **Impact apprenant** : Faux niveau B2 sur la moitié du parcours, et échec assuré sur les questions de cours POO et modélisation attendues à l’examen B2 de l’école.
- **Remédiation** : Compresser les rappels de syntaxe B1 dans le chapitre 1 ; introduire surcharge, `static`, JVM/bytecode, `final` (méthodes/classes), `interface`, `equals`/`hashCode` et `try-with-resources` ; rattacher un support source B2 traçable.

### 3. `[EXO-C07-04]` — Exercice `java2-c4-e3` incohérent (setter mort non testé), `java2-c1-e2` anticipé et dépendance distante 503
- **Gravité** : **ÉLEVÉE**
- **Preuves exactes** :
  - `server/exercises/rd_java/chapitre4.js:156-240` (`java2-c4-e3`) : le `goal` vise un « setter validant » et le `starter` (`L179`) indique `// À compléter : setter qui refuse un âge négatif`, mais le `brief` (`L157-159`) ne le demande pas, `main()` dans `solution` (`L237-238`) ne l’appelle jamais, et les 3 tests (`L201-203` : `3`, `22`, `0`) ne testent aucun âge négatif.
  - `server/exercises/rd_java/chapitre1.js:59-114` (`java2-c1-e2`) exige une boucle `for` avant Ch2 et `Locale.US` alors que l’extrait Ch1 (`chapitre1.js:69`) omet `import java.util.Locale;`.
  - `server/services/execution/local-runner.js:22-25` & `assets/js/execution-router.js:45-83` : toute exécution/validation Java retourne HTTP 503 sans `PISTON_URL`/`OANOR_API_KEY`.
- **Impact apprenant** : L’étudiant ignore s’il doit coder `setAge()` dans `java2-c4-e3` (et sa validation d’âge négatif n’est jamais vérifiée), bloque dès le Ch1 sur une boucle non vue, et perd tout feedback sur une plateforme sans Piston.
- **Remédiation** : Intégrer explicitement `setAge()` dans le `brief` de `java2-c4-e3`, l’appeler dans `main()` avec `try/catch` sur un test d’âge négatif ; déplacer `java2-c1-e2` en Ch2 ou supprimer la boucle ; ajouter `import java.util.Locale;` en Ch1 (`L69`).

### 4. `[PED-C07-08]` — QCM final entièrement dupliqué et biaisé (`9/10` à 0), distracteur absurde `« Seulement à midi »`, corrigés incomplets et tutoiement
- **Gravité** : **MOYENNE**
- **Preuves exactes** :
  - `server/content/rd_java/pages/examens-exercices.js:94-105` : `mastery` duplique **10/10** questions des chapitres 1–6 et place **9/10** bonnes réponses à l’index `0`.
  - `server/content/rd_java/chapitre5.js:82` (`C5Q7`) : distractor `'Seulement à midi'` sur l’instanciation d’une classe abstraite.
  - `server/content/rd_java/pages/examens-exercices.js:226` vs `231-236` (`exercices.html`) : oublie `Cercle` et l’affichage des aires dans le corrigé ; `L252-254` trie une `ArrayList` vide ; `L241` écrit `retirer()` hors classe.
  - Coquilles & tutoiement : `'formatter'` (`chapitre1.js:24`), `'vous la parcours'` (`chapitre3.js:122`), `'Avale une exception'` (`chapitre6.js:90`), `'ne mélange pas'` (`pages/cartes-formules.js:117`), `'ajoute'`, `'Déplie'`, `'saisis'` (`pages/accueil.js:165, 175`), tutoiement dans 14/18 `hints` et le starter `java2-c2-e3` (`Pense à`).
- **Remédiation** : Rédiger 10 vraies questions d’examen inédites aux index équilibrés ; remplacer `'Seulement à midi'` par `'Seulement par une sous-classe anonyme'` ou `'Oui si elle a un constructeur'` ; compléter `Cercle` et `liste.add(...)` dans `exercices.html` ; corriger toutes les coquilles et passer les indices/starters/pages au vouvoiement intégral.
