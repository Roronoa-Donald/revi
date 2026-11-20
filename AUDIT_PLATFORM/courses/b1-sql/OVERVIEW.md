# Audit du cours : b1-sql — Bases de données & SQL — interroger une base (B1)
> **Navigation Cours `b1-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-sql` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **36** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **21/36 (58.3 % strict)**, **27/36 (75 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 0]` |
| **Flashcards** | **28** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (sql: 18) totalisant **93** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `sql` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / dossier** : `b1-sql` (`server/courses.js`, `server/content/b1-sql.js`, `server/exercises/b1-sql.js`)
- **Niveau** : B1 (Licence 1 / Bachelor 1 IT)
- **Pages HTML générées** : 13 pages (`index.html`, `sommaire.html`, `atelier.html`, `exercices/exercices.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`), toutes synchronisées (`node scripts/generate-courses.js --check b1-sql` sans écart) et sans `undefined` ni lien cassé.
- **Chapitres** : 6 chapitres (Ch.1 gratuit : *Bases de données et SGBD* ; Ch.2–6 protégés : *Types de données et création de tables*, *Interroger : SELECT, WHERE, tri et restrictions*, *Jointures : relier les tables*, *Agrégation : compter, regrouper, filtrer les groupes*, *Modifier les données et gérer les droits*).
- **Évaluations et activités** :
  - **18 exercices de code** (`sq-c1-e1` à `sq-c6-e3`, `language: "sql"`, 3 par chapitre, 5 à 6 tests cachés par exercice). `18/18` solutions passent via `runTests` (`execution.execute`), `0/18` starters passent.
  - **Simulateur SQLite WebAssembly client-side** sur `atelier.html` (`b1-sql/assets/js/sql-simulator.js`, vendored `sql.js`) : base `PARC_SQL` préchargée (`Marque` 12 lignes, `Voiture` 23 lignes, `Equipement` 4 lignes, `VoitureEquipement` 6 lignes), éditeur libre, **8 missions guidées** (`m1`–`m8`) et **1 mode examen intégré** (`EXAMEN`, 4 requêtes).
  - **Zone libre** (`atelier.html`, `data-language="sql"`, `data-languages="1"`) avec `PARC_SQL` injecté en `data-stdin`.
  - **QCM de chapitres** : 36 questions (`6 × 6`, `data-correct` présent dans le DOM HTML non sécurisé).
  - **Flashcards** (`chapitres/cartes.html`) : 30 cartes avec barre Leitner.
  - **Examens blancs** (`chapitres/simulateur-examen.html`) : 2 sujets écrits (2 h, `/20`) + **QCM final** de 10 questions (`data-secure="1"`).
  - **Page `exercices/exercices.html`** : 3 blocs (*Entraînement rapide*, *Application*, *Raisonnement*) avec corrigés déroulants + section *Dossier de synthèse — Conception & Requêtage Relationnel*.
- **Sources archivées correspondantes** (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/SQL/`) : `SUPPORT_BDD_SQL_IT-B1_LITE.pdf` (Simon Pierre EDOH, IT-B1 2025–2026), `COURS.FBDcomplet 1.pdf` (Ing. KPELOU Manzamasso), `EXO-SQL.docx`, `SQL/TUTO-AnalyseSI.pdf`, `SQL/data_marques.sql`, `SQL/data_voitures.sql`, `SQL/MAJ_Code_marques_Voiture.sql`.
- **Verdict synthétique** : Cours globalement structuré et appuyé sur un vrai moteur SQLite exécutable côté serveur et côté navigateur, mais miné par **plusieurs défauts graves d'alignement programme/évaluation et de conception de tests** : (1) rupture dialectale constante entre les cours théoriques centrés MySQL (`VARCHAR`, `CHAR`, `CREATE USER`, `GRANT`) et la correction stricte SQLite (`pragma_table_info`, `TEXT NOT NULL PRIMARY KEY`) qui rejette du SQL valide enseigné en Ch.2 ; (2) exercices et QCM évaluant des notions non enseignées dans la leçon (`IF NOT EXISTS`, sous-requête dans `WHERE` en `sq-c6-e3`, `RIGHT JOIN`, `EXISTS`/`NOT EXISTS`, transactions `BEGIN`/`COMMIT`/`ROLLBACK`, `CREATE VIEW`, `CREATE INDEX`, `EXPLAIN QUERY PLAN`) ; (3) tests SQL concaténant `code + '\n' + test.stdin` de sorte qu'un `SELECT` d'inspection ajouté par l'étudiant fait échouer `sq-c2-e1` ou `sq-c6-e1` à `0/5`, tandis que `sq-c6-e3` laisse passer un `INNER JOIN` au lieu d'une sous-requête ; (4) un Dossier de synthèse réduit à un cahier des charges sans tâches ni énoncé, et un bug de validation sur la mission `m6` du simulateur.

---


---

## CONSTATS_PROVISOIRES

- **EXO-C06-01 [CRITIQUE]** — **`sq-c6-e3` évalue une notion non enseignée et accepte une requête sans sous-requête (`5/5 PASS` avec `INNER JOIN`)**
  - *Preuve* : `server/exercises/b1-sql.js:798-824` (titre *« Sous-requête dans WHERE »*, solution en `IN (SELECT ...)`) vs `server/content/b1-sql/chapitres-4-6.js:327` (1 seule mention incidente du mot `sous-requête`, zéro exemple ni explication). Exécution vérifiée via `node -e` : remplacer la sous-requête par `INNER JOIN` donne `5/5 PASS`.
  - *Impact* : un étudiant sérieux ne dispose pas du cours pour réussir l'exercice attendu, tandis qu'un étudiant contournant la consigne valide quand même `5/5`.
  - *Remédiation* : soit enseigner formellement les sous-requêtes (`IN`, `EXISTS`, scalaires) dans Ch.5/Ch.6 avant de les exercer, soit déplacer `sq-c6-e3` après ajout d'une section dédiée et vérifier la présence de la structure attendue (ou poser une requête difficilement réécrite par un simple `INNER JOIN`, ex. comparaison à `AVG(pxachat)`).

- **EXO-C06-02 [CRITIQUE]** — **Les tests DDL/LMD (`sq-c2-e1`, `sq-c2-e2`, `sq-c2-e3`, `sq-c6-e1`, `sq-c6-e2`) cassent quand l'étudiant vérifie ses données avec `SELECT` et rejettent `VARCHAR` pourtant enseigné en Ch.2**
  - *Preuve* : `server/exercises/b1-sql.js:233-375, 731-797`, `server/content/b1-sql/chapitres-1-3.js:294-305`, `b1-sql/chapitres/chapitre2.html:234-236`. Vérifications `node -e` : `sq-c2-e1-varchar -> 0/5`, `sq-c2-e1-pk-no-notnull -> 0/5`, `sq-c2-e1-trailing-select -> 0/5`, `sq-c6-e1-trailing-select -> 0/5`, `sq-c2-e3-no-update -> 0/5`. De plus `-- VERIFY:` fuite dans *Entrée du programme*.
  - *Impact* : des étudiants écrivant du SQL conforme au chapitre (`VARCHAR(50)`, `TEXT PRIMARY KEY`, ou ajoutant `SELECT * FROM Marque;` après `CREATE/INSERT` ou `UPDATE` comme montré dans les exemples du Ch.2) échouent à `0/5` sans comprendre pourquoi.
  - *Remédiation* : (1) expliquer explicitement en Ch.2 la différence SQLite (`TEXT` vs `VARCHAR`, `TEXT PRIMARY KEY` nécessitant `NOT NULL` explicite) et le préciser dans le brief de `sq-c2-e1`/`sq-c2-e2` ; (2) isoler la phase `-- VERIFY:` côté runner (`sqlite3` exécutant d'abord `code` silencieux puis les requêtes de vérification, sans mélanger le `stdout` du `SELECT` de l'étudiant) et ne pas afficher `-- VERIFY:` dans l'exemple élève.

- **EXO-C06-03 [ÉLEVÉE]** — **La mission `m6` du simulateur SQLite valide toute requête vide à 2 colonnes (`WHERE 1=0`) et `m3`/`m1` présentent des pièges d'ergonomie**
  - *Preuve* : `b1-sql/assets/js/sql-simulator.js:95-122, 144-151, 470-482` (`m6` attend `0` ligne car toutes les marques ont des voitures dans `PARC_SQL`, et `sameTables` compare uniquement les noms/nombre de colonnes quand `rows.length === 0`) ; `b1-sql/atelier.html:129-136` (script par défaut à 2 requêtes empêchant `m1` de se valider au clic initial).
  - *Remédiation* : ajouter dans `PARC_SQL` au moins une marque sans voiture (ex. `FERRARI` ou `AUDI`) pour rendre `m6` (`LEFT JOIN ... HAVING COUNT(V.immat) = 0`) réellement discriminante ; découper `m3` en une seule requête ou valider l'union des résultats ; initialiser l'éditeur avec une seule requête.

- **PED-C06-01 [ÉLEVÉE]** — **QCM de Ch.2 Q6 hors leçon (`IF NOT EXISTS`) et QCM de Ch.1 muet sur `SELECT`/`DISTINCT`/`ORDER BY`**
  - *Preuve* : `server/content/b1-sql/chapitres-1-3.js:394` (`IF NOT EXISTS` absent des sections `268-386`, 1 seule occurrence dans tout le cours = la question Q6) ; `chapitres-1-3.js:158, 187-194` (0 question QCM sur `SELECT`).
  - *Remédiation* : enseigner `CREATE TABLE IF NOT EXISTS` en Ch.2 section 4 ; ajouter 2 questions sur `SELECT`/`DISTINCT`/`ORDER BY` au QCM de Ch.1.

- **PED-C06-02 [ÉLEVÉE]** — **Page `exercices/exercices.html` : section *Raisonnement* et *Dossier de synthèse* hors-programme et inachevés**
  - *Preuve* : `server/content/b1-sql/pages.js:601, 613-646` (exige `RIGHT JOIN`, `EXISTS`/`NOT EXISTS`, `BEGIN`/`COMMIT`/`ROLLBACK`, `CREATE VIEW`, `substr()`, `CREATE INDEX`, `EXPLAIN QUERY PLAN` jamais enseignés ; *Dossier de synthèse* réduit à un cahier des charges e-commerce sans tables, sans données, sans questions ni corrigé).
  - *Remédiation* : rédiger un vrai dossier guidé (schéma relationnel + 6 à 8 requêtes corrigées sur un mini-cas e-commerce) utilisant exclusivement les notions du programme B1, et soit enseigner transactions/vues/index dans un chapitre dédié, soit retirer ces exercices hors-programme.

- **LANG-C06-01 [ÉLEVÉE]** — **Double fracture MySQL / SQLite non pratiquée pour la DCL (`CREATE USER`/`GRANT`)**
  - *Preuve* : `server/content/b1-sql/chapitres-4-6.js:488-553` (~60 % du cours Ch.6 porte sur l'administration MySQL), aucun exercice pratique interactif sur la DCL (`sq-c6-e1..e3` ne touchent ni `CREATE USER` ni `GRANT`), la notice `atelier.html` (`pages.js:220`) mentionne un bouton *Historique* inexistant (`b1-sql/atelier.html:142-147` n'a que `Résultat` et `Journal`), et `chapitres-1-3.js:5-6` contient un commentaire obsolète niant l'existence des code labs.
  - *Remédiation* : corriger le texte d'`atelier.html` (*Journal* au lieu d'*Historique*), supprimer les commentaires obsolètes, et proposer pour la partie DCL des exercices d'analyse structurés ou un vérificateur syntaxique dédié au lieu d'un `sq-c6-e3` hors sujet.

- **PED-C06-03 [MOYENNE]** — **Doublon exact entre QCM de Ch.5 Q2 et QCM final d'examen Q1**
  - *Preuve* : `server/content/b1-sql/chapitres-4-6.js:363` et `server/content/b1-sql/pages.js:442` (même jeu hypothétique exact : `34 voitures dont 9 dates sont NULL, COUNT(datecirc)`).
  - *Remédiation* : rédiger une question inédite dans `EXAMEN_QCM`.

- **SRC-C06-01 [MOYENNE]** — **Omission de la passerelle Merise (MCD→MLD) et de l'algèbre relationnelle des supports bruts**
  - *Preuve* : `/home/rd/Desktop/proba_archives_raw/cours B1 IT/SQL/COURS.FBDcomplet 1.pdf`, `EXO-SQL.docx`, `SQL/TUTO-AnalyseSI.pdf` (MCD/MLD, algèbre relationnelle $\sigma, \pi, \bowtie$) vs `server/content/b1-sql/chapitres-1-3.js:119-151`.
  - *Remédiation* : expliciter dès l'accueil/Ch.1 le lien avec `b1-merise` pour MCD/MLD et clarifier si l'algèbre relationnelle reste hors périmètre de `b1-sql`.
