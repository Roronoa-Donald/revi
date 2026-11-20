# Audit du cours : b1-merise — Modélisation (MERISE) (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-merise`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/b1-merise.js`)

| ID | Ch. | Niv. | Lang. | Titre | Style | Ex. / Tests | Solution passe | Anomalies majeures (12 critères) |
|---|---:|:---:|:---:|---|---|---:|:---:|---|
| `mr-c1-e1` | 1 | `n1` | `analyse` | Donnée ou information | **Legacy `[Cas 1]`** | 1 / 3 | Oui | **ÉLEVÉE** : `toClient()` masque `expected` → aucun exemple de format visible dans `.lab__sample` ; rejette l’apostrophe `chiffre d'affaires` (`0/3` vérifié) alors que le starter écrit sans apostrophe `d affaires` et sans accents `Lome`/`unites` ; `13 juin : donnee` ambigu sans précision |
| `mr-c1-e2` | 1 | `n1` | `analyse` | Trois sous-systèmes à la pharmacie du Marché | Scénarisé Q1–Q5 | 1 / 5 | Oui | **ÉLEVÉE** : `examples[0].stdin` montre `5) ... : le caractère regulé`, mais `tests[4].expected` vaut uniquement `"regule"` → taper `"le caractère régulé"` **échoue (`4/5` vérifié)** ! |
| `mr-c1-e3` | 1 | `n2` | `analyse` | Les informations qui entourent l'auto-école Moderne | Scénarisé Q1–Q5 | 1 / 5 | Oui | Bien conçu (exemple intégré dans `stdin`, tolère `le raisonnement`) |
| `mr-c2-e1` | 2 | `n1` | `analyse` | La librairie Le Comptoir des Mots passe au relationnel | Scénarisé Q1–Q5 | 1 / 5 | Oui | Bien conçu |
| `mr-c2-e2` | 2 | `n2` | `analyse` | Le cabinet du Dr Savi entreprend sa modélisation | Scénarisé Q1–Q5 | 1 / 5 | Oui | Bien conçu (accepte `dictionnaire de` et `des donnees`) |
| `mr-c2-e3` | 2 | `n3` | `analyse` | Les frais de réservation de la billetterie Sonolive | Scénarisé Q1–Q5 | 1 / 5 | Oui | Bien conçu |
| `mr-c3-e1` | 3 | `n1` | `analyse` | Le dictionnaire de données du camping Les Pins Bleus | Scénarisé Q1–Q6 | 1 / 6 | Oui | Bon tableau HTML dans `brief` (`Q5` exige un nombre nu `30`, `expected: "30"`) |
| `mr-c3-e2` | 3 | `n2` | `analyse` | Les règles de gestion du vidéoclub CinéPalmes | Scénarisé Q1–Q6 | 1 / 6 | Oui | Bon exercice sur le sens des DF |
| `mr-c3-e3` | 3 | `n3` | `analyse` | La matrice des dépendances de la pharmacie du Marché | Scénarisé Q1–Q5 | 1 / 5 | Oui | **Ambiguïté** : `NumMedicament → CodeFamille` ET `NumMedicament → NumFournisseur` sont toutes deux des CIF, mais Q2 isole seulement `NumFournisseur` ; matrice omet la diagonale `*` enseignée dans le PDF source (`L1899`) et `takeaway` classe les clés étrangères CIF comme « propriétés du groupe » |
| `mr-c4-e1` | 4 | `n1` | `analyse` | Lire les cardinalités de l'auto-école Moderne | Scénarisé Q1–Q6 | 1 / 6 | Oui | Bon (accepte `(1,n)` comme `1,n` grâce à `freeFormAnalyse`, et `ÉLÈVE` grâce à `stripAccents`) |
| `mr-c4-e2` | 4 | `n2` | `analyse` | L'association Réserver de la billetterie Sonolive | Scénarisé Q1–Q6 | 1 / 6 | Oui | Bon |
| `mr-c4-e3` | 4 | `n3` | `analyse` | Le MCD des rendez-vous du Dr Savi | Scénarisé Q1–Q6 | 1 / 6 | Oui | Bon |
| `mr-c5-e1` | 5 | `n1` | `analyse` | Les règles de passage MCD vers MLD | **Legacy `[Cas 1]`** | 1 / 3 | Oui | **ÉLEVÉE** : `toClient()` masque `expected` → `CLIENT entite\nFACTURE entite\nEMETTRE assoc n 1 non` s’affiche sans aucun attendu dans `.lab__sample` ! Exige des jetons codés (`TABLE_LIAISON`, `CLE_MIGREE`, `CHOIX_1_1`) hors notation MERISE du cours (`COMMANDE (NumCde, ..., #NumClt)`) |
| `mr-c5-e2` | 5 | `n2` | `analyse` | Le schéma relationnel du camping Les Pins Bleus | Scénarisé Q1–Q6 | 1 / 6 | Oui | **Ordre contraignant Q4** : `expected` accepte `NumCampeur NumEmpl` mais pas l’ordre inverse `NumEmpl NumCampeur` |
| `mr-c5-e3` | 5 | `n3` | `analyse` | Le schéma relationnel complet du vidéoclub CinéPalmes | Scénarisé Q1–Q6 | 1 / 6 | Oui | **Ordre contraignant Q4** : `NumEmprunt NumFilm` seulement (pas `NumFilm NumEmprunt`) ; aucune question ne fait écrire la syntaxe complète avec `#` soulignée |
| `mr-c6-e1` | 6 | `n1` | `analyse` | La fiche élèves de l'auto-école Moderne passe en 1FN | Scénarisé Q1–Q6 | 1 / 6 | Oui | Bon (`takeaway` note à raison que `PermisPrepares` viole aussi la 1FN) |
| `mr-c6-e2` | 6 | `n2` | `analyse` | La table des ventes de Sonolive passe en 2FN | Scénarisé Q1–Q6 | 1 / 6 | Oui | **Ordre contraignant Q1** : `NumConcert NumClient` accepté (y compris avec virgule), pas `NumClient NumConcert` |
| `mr-c6-e3` | 6 | `n3` | `analyse` | La table médicaments de la pharmacie du Marché passe en 3FN | Scénarisé Q1–Q6 | 1 / 6 | Oui | Bon |

*(Tests exécutés en session via `runAnalyse` + `runTests` : les 18 solutions officielles obtiennent 100 %, mais les tests de saisie étudiante réaliste ont reproduit les deux rejets décrits ci-dessous sur `mr-c1-e1` et `mr-c1-e2`.)*

### Analyse détaillée des exercices problématiques (12 critères)

1. **`mr-c1-e1` — Donnée ou information (`server/exercises/b1-merise.js:5-43` & `b1-merise/chapitres/chapitre1.html:175-179`)**
   - **Brief** : `Dans la grille, écrivez une ligne élément : donnee ou élément : information pour chaque élément.`
   - **Starter** :
     `[Cas 1 — Relevés A]\n# Données : 12000\n# Données : chiffre d affaires de mars 12000 euros\nA_COMPLETER\n...\n[Cas 3 — Relevés C]\n# Données : 8\n# Données : temperature mesuree a Lome 30 C\n# Données : 13 juin\nA_COMPLETER`
   - **Examples** : `{ stdin: "42\nventes du lundi 42 articles\n", expected: "42 : donnee\nventes du lundi 42 articles : information" }`
   - **Problèmes (Exemple masqué, Correction fragile, Contexte)** :
     - `server/exercises/index.js:117-119` supprime `expected` des `examples` quand `language === 'analyse'`, et `chapitre1.html:175-179` n’affiche que le `stdin` nu dans `<div class="lab__sample">`. Contrairement aux 16 exercices réécrits qui incluent la réponse dans `stdin`, `mr-c1-e1` n’affiche **aucun exemple résolu**.
     - Notre test via `runAnalyse` + `matchOutputs` démontre que si l’étudiant écrit normalement `chiffre d'affaires de mars 12000 euros : information` (avec apostrophe française !), il obtient **`0/3`** (`got="...\nchiffre d'affaires..." exp="...\nchiffre d affaires..."`), car `freeFormAnalyse()` dans `server/exercises/runner.js:124-137` ne supprime pas les apostrophes ni `°` (`30 °C` échoue également).
     - `13 juin : donnee` est sujet à caution sans précision de l’énoncé expliquant pourquoi une date calendaire sans événement reste brute.

2. **`mr-c1-e2` — Trois sous-systèmes à la pharmacie du Marché (`server/exercises/b1-merise.js:44-95`)**
   - **Examples (`L61`)** : `5) L'embauche qui corrige la saturation du samedi : le caractère regulé.`
   - **Tests (`tests[4]`, `L88-91`)** : `{ label: "Question 5 — Caractère illustré par la décision corrective", stdin: "q:5", expected: "regule" }`
   - **Problèmes (Exemple vs Correcteur)** : Un apprenant qui imite fidèlement le modèle donné dans l’exemple résolu (`le caractère régulé`) échoue avec **`4/5`** (vérifié en session : `got="le caractère régulé" exp="regule"`), car `tests[4]` ne contient aucune variante (`||caractere regule||le caractere regule`), contrairement à `tests[0..2]` qui listent les formes longues (`systeme operant`, `systeme d'information`, `systeme de decision`).

3. **`mr-c5-e1` — Les règles de passage MCD vers MLD (`server/exercises/b1-merise.js:641-680` & `chapitre5.html:181-186`)**
   - **Starter** : `[Cas 1 — Association sans propriété]\n# Données : SUIVRE assoc n n non\n# Données : ETUDIANT entite\n# Données : COURS entite\nA_COMPLETER`
   - **Examples** : `{ stdin: "CLIENT entite\nFACTURE entite\nEMETTRE assoc n 1 non\n", expected: "CLIENT : TABLE\nFACTURE : TABLE\nEMETTRE : CLE_MIGREE" }`
   - **Problèmes (Exemple masqué, Format artificiel)** :
     - Comme `mr-c1-e1`, `toClient()` et `chapitre5.html:181-186` masquent `expected` : l’élève ne voit que 3 lignes d’entrée brute (`CLIENT entite / FACTURE entite / EMETTRE assoc n 1 non`) sans jamais voir le résultat résolu attendu !
     - Le formalisme DSL (`nom assoc n 1 non` → `CLE_MIGREE` / `CHOIX_1_1` / `TABLE_LIAISON`) impose une codification informatique absente du cours MERISE, alors que `mr-c5-e2` et `mr-c5-e3` utilisent directement de vraies situations métier et des noms de tables.

4. **Sensibilité à l’ordre des clés composées (`mr-c5-e3` Q4, `mr-c6-e2` Q1, `mr-c5-e2` Q4)** :
   - Sur des ensembles de deux attributs non ordonnés (clé composée `(NumEmprunt, NumFilm)` ou `(NumConcert, NumClient)` ; deux clés étrangères `NumCampeur NumEmpl`), l’ordre inverse échoue alors qu’il est sémantiquement équivalent en relationnel.

---
