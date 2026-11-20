# Audit du cours : b1-sql — Bases de données & SQL — interroger une base (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Bases de données et SGBD (`server/content/b1-sql/chapitres-1-3.js:16-247`)
- **Contenu** : Définition BDD, fonctions/types (hiérarchique, réseau, relationnel), rôle du SGBD, modèle relationnel (tuple, attribut, PK, FK, `NULL`), introduction à `SELECT *`, projection, `DISTINCT`, `ORDER BY`.
- **Points positifs** : Exemples concrets ancrés sur la table `Marque` (`codemarque`, `nommarque`, `paysmarque`) ; distinction claire `NULL` vs `0` vs chaîne vide ; pièges pertinents (`chapitres-1-3.js:196-202`).
- **Lacunes / défauts** :
  - Commentaire obsolète en tête de fichier (`chapitres-1-3.js:5-6` : *« Ce cours n'a pas d'atelier de code : les exercices se font dans le simulateur SQL »*) alors que les 6 chapitres embarquent 18 code labs `data-language="sql"`.
  - **Désalignement leçon / QCM** : la section 5 (`154-184`) affirme *« Les exercices de ce chapitre n’utilisent que quatre idées »* (`SELECT *`, projection, `DISTINCT`, `ORDER BY`), mais le QCM de Ch.1 (`187-194`, 6 questions) ne pose **aucune question** sur `SELECT`, `DISTINCT` ou `ORDER BY` (les 6 questions portent uniquement sur BDD/SGBD/PK/modèle/`NULL`/multiutilisateur).
  - La section *Méthode* (`204-210`) porte sur la modélisation d'une base (« Identifier les tables, choisir les PK, déclarer les FK »), compétence jamais pratiquée ni évaluée au Ch.1.

### Chapitre 2 — Types de données et création de tables (`server/content/b1-sql/chapitres-1-3.js:248-449`)
- **Contenu** : Entiers MySQL (`TINYINT`..`BIGINT`, `INT(x)`, `DECIMAL`), `CHAR`/`VARCHAR`, types temporels, `CREATE TABLE` et `INSERT INTO` sur le schéma `PARC_SQL`, `ALTER TABLE ... ADD COLUMN`.
- **Défauts critiques** :
  - **Question de QCM hors leçon (`chapitres-1-3.js:394`)** : Q6 demande `Que fait IF NOT EXISTS dans CREATE TABLE ?` alors que `IF NOT EXISTS` n'apparaît **nulle part** dans les sections du chapitre (`268-386`) ni dans le reste du cours (1 seule occurrence dans tout `server/content/b1-sql/`, la question Q6 elle-même).
  - **Contradiction dialectale avec les exercices** : les sections 1–3 (`270-336`) enseignent `INT`, `VARCHAR(x)`, `CHAR(3)`, `DATE`, mais dès qu'un étudiant applique `VARCHAR(50)` dans `sq-c2-e1` ou `sq-c2-e2`, le test `pragma_table_info` échoue à `0/5` car la table attend littéralement `TEXT`.
  - **Subtilité SQLite non expliquée pour PK** : en SQLite, `codemarque TEXT PRIMARY KEY` (sans `NOT NULL`) autorise historiquement `NULL` (`notnull=0` dans `pragma_table_info`, et une insertion `NULL` réussit) à la différence de MySQL et de `INTEGER PRIMARY KEY`. Ch.2 (`345-351`) montre `TEXT NOT NULL PRIMARY KEY` dans `referenceSchema` sans expliquer *pourquoi* `NOT NULL` est indispensable en SQLite alors qu'en SQL standard/MySQL `PRIMARY KEY` implique `NOT NULL`. Résultat : un étudiant écrivant `codemarque TEXT PRIMARY KEY` échoue à `0/5` sur `sq-c2-e1`.

### Chapitre 3 — Interroger : SELECT, WHERE, tri et restrictions (`server/content/b1-sql/chapitres-1-3.js:450-626`)
- **Contenu** : Rappel `SELECT`, opérateurs `WHERE` (`=`, `!=`, `<`, `>`, `BETWEEN`, `IN`, `LIKE` `%`/`_`, `IS NULL`/`IS NOT NULL`, `AND`/`OR`), `DISTINCT`, `ORDER BY` multi-critères, `LIMIT`.
- **Points positifs** : Très bonne couverture progressive des opérateurs avec résultats attendus sur `Voiture`, mise en garde explicite sur `= NULL` vs `IS NULL` et `''` vs `NULL`.
- **Lacunes / défauts** : Rassemble deux niveaux hétérogènes : les bases (`SELECT` déjà vues en Ch.1) et tout le filtrage + `LIMIT` en un seul bloc, avec des exercices imposant systématiquement un `ORDER BY` précis sous peine de rejet (`sq-c3-e1..e3`), parfois absent du focus conceptuel du titre.

### Chapitre 4 — Jointures : relier les tables (`server/content/b1-sql/chapitres-4-6.js:14-224`)
- **Contenu** : Produit cartésien vs jointure, forme implicite `WHERE` puis `INNER JOIN ... ON`, `USING`, `NATURAL JOIN`, `LEFT JOIN` (avec comptage des `NULL`), table d'association N–N (`VoitureEquipement`), alias de tables.
- **Lacunes / défauts** :
  - `RIGHT JOIN` est cité dans une ligne d'un tableau récapitulatif (`chapitres-4-6.js:124`) sans aucun exemple SQL ni mention des limites de versions SQLite, puis exigé directement en `exercices/exercices.html` (`pages.js:601, 607`).
  - L'encart `ON DELETE CASCADE` (`chapitres-4-6.js:142`) n'est qu'une phrase descriptive dans l'exemple N–N, sans démonstration ni exercice.

### Chapitre 5 — Agrégation : compter, regrouper, filtrer les groupes (`server/content/b1-sql/chapitres-4-6.js:225-419`)
- **Contenu** : `COUNT(*)`, `COUNT(colonne)`, `COUNT(DISTINCT ...)`, `SUM`, `AVG`, `MIN`, `MAX`, `GROUP BY`, `HAVING`, ordre syntaxique vs ordre logique des clauses.
- **Points positifs** : Explication soignée de `COUNT(*)` vs `COUNT(datecirc)` avec `NULL`, avertissement sur le comportement non déterministe de SQLite pour les colonnes hors `GROUP BY` (`355-356`), bonne distinction `WHERE` vs `HAVING` (`324-328`).
- **Lacunes / défauts** :
  - **Doublon exact avec l'examen blanc** : la question Q2 de Ch.5 (`chapitres-4-6.js:363` : *« Dans un jeu hypothétique de 34 voitures dont 9 dates sont NULL, COUNT(datecirc) vaut… »*) est copiée mot pour mot en Q1 du QCM final de `simulateur-examen.html` (`pages.js:442`).
  - Mention incidente des sous-requêtes (`chapitres-4-6.js:327`) sans aucun exemple SQL.

### Chapitre 6 — Modifier les données et gérer les droits (`server/content/b1-sql/chapitres-4-6.js:420-613`)
- **Contenu** : `UPDATE ... SET ... WHERE`, `DELETE FROM ... WHERE`, `ALTER TABLE` (`ADD`/`DROP`/`MODIFY COLUMN`), `CREATE USER 'login'@'hote'`, jokers d'hôte MySQL 8.4, `GRANT`, `REVOKE`, `USAGE`, `WITH GRANT OPTION`.
- **Défauts critiques** :
  - **Hétérogénéité extrême des exercices du chapitre** : Ch.6 enseigne LMD (`UPDATE`/`DELETE`) + DDL (`ALTER`) + DCL MySQL (`CREATE USER`/`GRANT`/`REVOKE`), mais les 3 exercices du chapitre (`sq-c6-e1..e3`) couvrent `UPDATE`, `DELETE`, puis **une sous-requête dans `WHERE`** (hors chapitre et hors cours !), tandis que toute la partie DCL (`CREATE USER`/`GRANT`/`REVOKE`, qui occupe 67 lignes sur 113 de contenu soit ~60 % des sections 3–4) n'a **aucun exercice pratique**.
  - Absence complète de gestion transactionnelle (`BEGIN`, `COMMIT`, `ROLLBACK`), pourtant testée dans `exercices/exercices.html` (`pages.js:616`).

### Pages transversales (`server/content/b1-sql/pages.js` & `b1-sql/assets/js/sql-simulator.js`)
- **`atelier.html` (`pages.js:172-295`, `b1-sql/atelier.html`)** :
  - Contient **deux environnements séparés** : une `Zone libre` (Monaco + exécution serveur `/api/execute` avec `PARC_SQL` en `data-stdin`) et le `Simulateur SQL` client (`sql.js`).
  - **Notice mensongère dans `atelier.html` (`pages.js:220`)** : *« Historique garde vos requêtes de la session »* alors que l'interface (`b1-sql/atelier.html:142-147`) ne possède aucun bouton ni onglet *Historique* — uniquement deux onglets : `Résultat` et `Journal` (le `Journal` liste le statut d'exécution et les erreurs, pas un historique cliquable de requêtes réutilisables).
  - **Simulateur SQL (`sql-simulator.js:93-171, 470-506`)** :
    - **Mission `m6` (`144-151`) défectueuse** : sur la base initiale `PARC_SQL`, toutes les 12 marques ont au moins une voiture dans `Voiture` (`SELECT M.nommarque, M.paysmarque ... HAVING COUNT(V.immat) = 0` renvoie **0 ligne**). Dans `sameTables` (`474-476`), une table vide est comparée uniquement sur le nombre de colonnes (`2`) et leurs noms (`nommarque`, `paysmarque`) : donc **`SELECT nommarque, paysmarque FROM Marque WHERE 1=0;`** (ou n'importe quelle requête fausse renvoyant 0 ligne avec ces 2 colonnes) valide `m6` comme « résultat conforme » !
    - **Mission `m3` (`114-122`) piégeuse** : attend **2 résultats simultanés** (`actual.length === 2` dans `sameTables` ligne `471`) parce que `mission.sql` contient 2 requêtes (`SELECT DISTINCT moteur...; SELECT COUNT(DISTINCT marque)...;`). Si l'apprenant exécute les 2 requêtes l'une après l'autre (pratique normale), la mission ne se valide jamais.
    - **Éditeur initial vs `m1` (`atelier.html:129-136`)** : l'éditeur démarre prérempli avec deux requêtes (`GROUP BY marque` suivi de `SELECT * FROM Voiture;`). L'élève qui clique simplement sur *Exécuter* dès l'ouverture obtient 2 tables (`actual.length = 2`), donc ne valide pas `m1` (`expectRows: 23`, 1 table) tant qu'il n'efface pas la première requête.
- **`cartes.html`** : 30 flashcards (5 par chapitre), pertinentes et exactes dans l'ensemble, mais 2 cartes de Ch.2 renvoient aux spécificités MySQL non testables dans le simulateur.
- **`formules.html` (`pages.js:350-436`)** : mémo complet et clair (distinction MySQL/SQLite bien signalée, sauf l'absence de mention des sous-requêtes pourtant attendues en `sq-c6-e3` et sur `exercices.html`).
- **`simulateur-examen.html` (`pages.js:441-564`)** : 2 examens blancs cohérents + QCM final de 10 questions (`data-secure="1"`), mais Q1 (`pages.js:442`) duplique littéralement Ch.5 Q2 (`chapitres-4-6.js:363`).
- **`exercices/exercices.html` (`pages.js:568-655`)** :
  - Section *Application* exige `RIGHT JOIN` (`601, 607`).
  - Section *Raisonnement* (`613-633`) introduit `EXISTS`/`NOT EXISTS`, `BEGIN`/`COMMIT`/`ROLLBACK`, `CREATE VIEW`, `substr()`, `CREATE INDEX`, `EXPLAIN QUERY PLAN` — **6 notions jamais enseignées** dans les 6 chapitres.
  - **Dossier de synthèse vide (`635-646`)** : affiche uniquement un encart *Cahier des charges* (e-commerce) et une liste de 4 compétences (« Modélisation DDL », « Requêtage complexe », « Intégrité transactionnelle ACID », « Optimisation / indexation ») — **aucun schéma, aucun jeu de données, aucune question, aucun corrigé**.

---
