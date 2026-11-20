# Audit du cours : b1-sql — Bases de données & SQL — interroger une base (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

Tous les exercices sont de type `sql` (`server/exercises/b1-sql.js`, `runner.js` concatène `code + '\n' + test.stdin` et exécute sur `sqlite3`/SQLite local). Note architecturale majeure : pour tout exercice à tests multiples utilisant `-- VERIFY:` (`sq-c2-e1`, `sq-c2-e2`, `sq-c2-e3`, `sq-c6-e1`, `sq-c6-e2`), l'interface affiche `test.stdin` (parfois avec le bloc `-- VERIFY:`) dans « Entrée du programme », ce qui révèle une partie du harnais de test dans le chapitre, et toute requête `SELECT` finale ajoutée par l'élève pour contrôler son résultat casse la correspondance de sortie (`0/5 wrong_output`).

| ID | Ch. | Niveau | Langage | Tests | Résumé du brief | Verdict | Problèmes identifiés |
|---|---|---|---|---|---|---|---|
| `sq-c1-e1` | 1 | `n1` | `sql` | 5 | Afficher toutes les colonnes de `Voiture`, triées par `immat` croissant | **Acceptable (rigide)** | Starter non trié, mais tri exigé en sortie ; casse minuscule OK (`5/5`). |
| `sq-c1-e2` | 1 | `n2` | `sql` | 5 | Afficher `immat` et `marque` de `Voiture`, triées par `immat` croissant | **Acceptable (rigide)** | Exige `ORDER BY immat ASC` exact (`0/5` sans `ORDER BY`), alors que le brief en `n2` porte sur la projection. |
| `sq-c1-e3` | 1 | `n3` | `sql` | 5 | Lister les moteurs distincts de `Voiture`, triés par ordre alphabétique | **Acceptable (rigide)** | Exige `ORDER BY moteur ASC` (`0/5` sans tri), alors que le focus est `DISTINCT`. |
| `sq-c2-e1` | 2 | `n1` | `sql` | 5 | Créer `Marque` (`codemarque`, `nommarque`, `paysmarque` avec PK, UNIQUE, `UNIQUE(codemarque, nommarque)`) et insérer `BMW` | **Problématique** | (1) `VARCHAR(3)`/`VARCHAR(50)` enseigné en Ch.2 échoue à `0/5` (`pragma_table_info` impose `TEXT`) ; (2) `TEXT PRIMARY KEY` sans `NOT NULL` explicite échoue à `0/5` (subtilité SQLite non expliquée en cours) ; (3) un `SELECT * FROM Marque;` de vérification à la fin du code casse tous les tests (`0/5`) ; (4) le bloc `-- VERIFY:` fuite dans l'exemple de `chapitre2.html`. |
| `sq-c2-e2` | 2 | `n2` | `sql` | 5 | Créer `Equipement` (`codeequipement`, `nomequipement`, `prix` `DEFAULT 0`) et insérer `AIR`/`Climatisation` | **Problématique** | Mêmes défauts que `sq-c2-e1` : `VARCHAR(50)` échoue à `0/5` (`pragma_table_info` / contrainte), `SELECT` final casse les tests, `-- VERIFY:` visible dans l'exemple. |
| `sq-c2-e3` | 2 | `n3` | `sql` | 5 | Ajouter la colonne `prix INTEGER DEFAULT 0` à `Equipement` avec `ALTER TABLE` | **Problématique** | Impose `DEFAULT 0` + `INTEGER` strict et le starter `SELECT codeequipement...` doit être entièrement remplacé (sinon sa sortie pollue stdout et échoue à `0/5`) ; un `UPDATE Equipement SET prix = 0` après `ADD COLUMN prix INTEGER` échoue (`0/5`). |
| `sq-c3-e1` | 3 | `n1` | `sql` | 5 | Lister `immat`, `km` des voitures avec `km >= 5`, triées par `km DESC, immat ASC` | **Bon** | Enoncé précis, critère de tri explicite pour lever l'ambiguïté. |
| `sq-c3-e2` | 3 | `n2` | `sql` | 5 | `immat`, `marque`, `pxachat` avec `pxachat` entre 6M et 50M inclus et `marque` commençant par `M`, triées | **Bon** | Enoncé précis, test des bornes incluses et du motif `'M%'` vs `'%M%'`. |
| `sq-c3-e3` | 3 | `n3` | `sql` | 6 | 3 premières voitures (`immat`, `marque`) à `datecirc IS NULL` triées par `immat ASC` | **Bon** | Enoncé clair, teste bien `''` distinct de `NULL` et `LIMIT 3`. |
| `sq-c4-e1` | 4 | `n1` | `sql` | 5 | `INNER JOIN` `Marque`/`Voiture` (`nommarque`, `immat`) triée par `nommarque, immat` | **Bon** | Enoncé clair ; la syntaxe avec ou sans alias fonctionne si les 2 colonnes attendues sont projetées. |
| `sq-c4-e2` | 4 | `n2` | `sql` | 5 | `LEFT JOIN` `Marque`/`Voiture` pour garder toutes les marques, triée par `nommarque, immat` | **Bon** | `LEFT OUTER JOIN` passe aussi (`5/5`). |
| `sq-c4-e3` | 4 | `n3` | `sql` | 5 | Double jointure N–N `Voiture`–`VoitureEquipement`–`Equipement` (`immat`, `nomequipement`) | **Bon** | Cohérent avec l'exemple du Ch.4 et `PARC_SQL`. |
| `sq-c5-e1` | 5 | `n1` | `sql` | 6 | Par `paysmarque` (`LEFT JOIN`), compter `nb_lignes`, `nb_voitures`, `total_achat`, trié par `paysmarque` | **Bon** | Excellent test de `COUNT(*)` vs `COUNT(V.immat)` sur une marque sans voiture (`SUM` retourne `NULL` quand aucune voiture — conforme SQLite). |
| `sq-c5-e2` | 5 | `n2` | `sql` | 5 | Marques dont le total d'achats est `>= 50 000 000`, triées par `total DESC, marque ASC` | **Bon** | Cible bien `GROUP BY` + `HAVING`, borne exacte testée. |
| `sq-c5-e3` | 5 | `n3` | `sql` | 5 | Par `marque`, afficher `effectif`, `km_min`, `km_max`, triés par `marque` | **Bon** | Cohérent avec Ch.5. |
| `sq-c6-e1` | 6 | `n1` | `sql` | 5 | Augmenter de 10 le `km` des voitures ayant `km < 5` (`UPDATE ... WHERE`) | **Problématique** | Si l'étudiant ajoute `SELECT * FROM Voiture;` pour vérifier sa mise à jour, il obtient `0/5 wrong_output` (testé via `node -e`) car le harnais concatène `-- VERIFY:` après son code. |
| `sq-c6-e2` | 6 | `n2` | `sql` | 6 | Supprimer les voitures dont `datecirc IS NULL` (`DELETE ... WHERE`) | **Problématique** | Même piège que `sq-c6-e1` : tout `SELECT` de contrôle ajouté après le `DELETE` casse le comparateur stdout ; starter contient `SELECT * FROM Voiture;` qu'il faut impérativement supprimer. |
| `sq-c6-e3` | 6 | `n3` | `sql` | 5 | « Sous-requête dans WHERE » : `immat, marque` des voitures de marques japonaises | **Critique** | **Double défaut** : (1) les sous-requêtes dans `WHERE` (`IN (SELECT ...)`) ne sont pas enseignées dans le cours (ni en Ch.6 ni ailleurs) ; (2) un `INNER JOIN` (`SELECT V.immat, V.marque FROM Voiture V INNER JOIN Marque M ON V.codemarque = M.codemarque WHERE M.paysmarque = 'JAPON' ORDER BY V.immat ASC;`) passe les tests cachés à **`5/5 PASS`** (vérifié via `node -e`). |

### Analyse détaillée des exercices problématiques

- **`sq-c2-e1` — Créer et initialiser la table Marque (`server/exercises/b1-sql.js:233-282`)**
  - **Brief** : demande de créer `Marque` (`codemarque`, `nommarque`, `paysmarque`) avec clé primaire, unicité de `nommarque`, contrainte composée `UNIQUE (codemarque, nommarque)` puis d'insérer `BMW`.
  - **Starter** (`240`) : `CREATE TABLE Marque ( codemarque TEXT NOT NULL PRIMARY KEY, nommarque TEXT NOT NULL, paysmarque TEXT NOT NULL );` — préremplit `TEXT NOT NULL PRIMARY KEY`, mais si un élève recode depuis zéro avec le chapitre 2 (`VARCHAR(3)`, `VARCHAR(50)` — `chapitres-1-3.js:294-305`) ou sans `NOT NULL` redondant sur la PK (`codemarque TEXT PRIMARY KEY`), le harnais de test rejette sa solution à **`0/5`** (vérifié : `sq-c2-e1-varchar -> 0/5`, `sq-c2-e1-pk-no-notnull -> 0/5`).
  - **Tests / exemple** : `example.stdin` (`248`) et chaque test injectent `-- VERIFY:\nSELECT name, type, "notnull", dflt_value, pk FROM pragma_table_info('Marque') ORDER BY cid; ...`. En conséquence : (1) l'élève voit ce `-- VERIFY:` brut dans *Entrée du programme* sur `chapitres/chapitre2.html:234-236` ; (2) s'il ajoute `SELECT * FROM Marque;` à la fin de son script pour vérifier son insertion (réflexe enseigné en Ch.2 `chapitres-1-3.js:359, 378`), la table s'affiche deux fois et le test échoue (`sq-c2-e1-trailing-select -> 0/5`).

- **`sq-c2-e2` — Valeur par défaut (`DEFAULT`) et contrainte `NOT NULL` (`server/exercises/b1-sql.js:283-330`)**
  - Mêmes défauts mécaniques que `sq-c2-e1` : l'utilisation de `VARCHAR(10)`/`VARCHAR(50)` (pourtant enseigné en Ch.2) donne `0/5`, tout `SELECT` final casse stdout, et les requêtes `pragma_table_info` du bloc `-- VERIFY:` sont exposées dans l'exemple.

- **`sq-c2-e3` — Ajouter une colonne avec `ALTER TABLE` (`server/exercises/b1-sql.js:331-375`)**
  - **Starter** (`338`) : `SELECT codeequipement, nomequipement FROM Equipement;` (aucun rapport avec `ALTER TABLE` — si l'élève laisse ce `SELECT` au-dessus de son `ALTER`, tous les tests échouent).
  - Un élève écrivant `ALTER TABLE Equipement ADD COLUMN prix INTEGER;` sans `DEFAULT 0` échoue (`0/5`), même s'il exécute ensuite `UPDATE Equipement SET prix = 0;`, car le test inspecte `dflt_value` via `pragma_table_info`.

- **`sq-c6-e1` & `sq-c6-e2` — `UPDATE ... WHERE` et `DELETE ... WHERE` (`server/exercises/b1-sql.js:731-797`)**
  - **Starter `sq-c6-e2`** (`767`) contient `SELECT * FROM Voiture;` : l'élève qui oublie de l'effacer ou l'élève qui ajoute `SELECT * FROM Voiture;` après son `UPDATE`/`DELETE` pour inspecter les lignes modifiées/supprimées obtient **`0/5`** (`sq-c6-e1-trailing-select -> 0/5`) car le harnais compare littéralement tout le `stdout` généré avant `-- VERIFY:`.

- **`sq-c6-e3` — Sous-requête dans `WHERE` (`server/exercises/b1-sql.js:798-824`)**
  - **Brief** (`803`) : demande `immat, marque` des voitures de marques japonaises via une sous-requête dans `WHERE` (`codemarque IN (SELECT ...)`).
  - **Solution** (`822`) : `SELECT immat, marque FROM Voiture WHERE codemarque IN (SELECT codemarque FROM Marque WHERE paysmarque = 'JAPON') ORDER BY immat ASC;`.
  - **Double défaut critique** : (1) aucune section de cours du Ch.1 au Ch.6 n'enseigne ni ne montre d'exemple de `WHERE col IN (SELECT ...)` ; (2) `runner.js` ne vérifiant que le résultat tabulaire de SQLite sans analyser l'AST ni interdire `JOIN`, une requête par jointure interne (`INNER JOIN Marque M ON ...`) passe **`5/5 PASS`** (vérifié via `node -e`).

---
