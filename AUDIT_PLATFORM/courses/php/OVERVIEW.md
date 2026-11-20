# Audit du cours : php — PHP POO B2 (B2)
> **Navigation Cours `php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `php` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **28/48 (58.3 % strict)**, **33/48 (68.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (php: 18) totalisant **55** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `php` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / dossier** : `php` (`server/content/php.js:22`, `php/`)
- **Nom affiché** : `PHP POO B2 — objets, architecture et base de données` (`server/content/php.js:36`)
- **Niveau annoncé** : `B2` (Bachelor 2)
- **Structure générée (`scripts/generate-courses.js`)** : 13 pages HTML (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`).
- **Volumétrie pédagogique** :
  - 6 chapitres (`server/content/php/chapitre1.js` à `chapitre6.js`).
  - 48 QCM formatifs de chapitre (8 par chapitre, 3 options, distribution `[16, 16, 16]`) + 10 QCM finaux `mastery` (`server/content/php/pages/examens-exercices.js:83-94`, distribution `[1, 9, 0]`) = **58 QCM**.
  - 36 flashcards dans `chapitres/cartes.html` (6 par chapitre).
  - **18 exercices interactifs** (`php2-c1-e1` à `php2-c6-e3` dans `server/exercises/php.js`), soit 3 par chapitre, tous en langage `php`.
- **Dépendances d’exécution / moteur utilisé** :
  - `server/services/execution/local-runner.js:22-25` et `assets/js/execution-router.js:45-83` ne supportent pas `php` en exécution locale/navigateur.
  - Toutes les exécutions (`atelier.html` et les 18 exercices) passent par `/api/execute` ou `/api/exercise/submit` (`server/services/execution/index.js:399-412`, `server/routes/exercises.js:380-391`), requérant `PISTON_URL` ou `OANOR_API_KEY`. Sans service distant configuré, **l’exécution et la validation renvoient HTTP 503**.
  - Hors plateforme, le dépôt embarque `tools/php-cli/php` (PHP 8.5.8) avec lequel **18/18 solutions passent 100 % des tests cachés** (`grading-policy` non suspendu).
- **Supports originaux présents** :
  - `php/COURS PHP OBJET CDP B2 IT 2026_part3.pdf` (60 pages, chapitres 1 à 6 : Généralités/POO, Héritage/Abstraction/Interfaces, Autoloading/Namespaces/Traits, Exceptions, MySQLi/PDO/ORM-CRUD-ActiveRecord-DataMapper, MVC/Routage/Formulaires/Sessions/Cookies).
  - `php/TP3 PHP OBJET CDP B2 IT 2026.pdf` (et son doublon identique `TP3 PHP OBJET CDP B2 IT 2026 (1).pdf` — même taille 413 561 octets).
  - `epreuves/Recueil_Epreuves_2024_2025.pdf` (pp. 14–15 : `PROGRAMMATION ORIENTEE OBJET EN PHP`, 4 exercices : classe `Livre`, encapsulation `setNbPages`, héritage `LivreElectronique`, exceptions).
- **Synthèse du verdict** : Cours cohérent et progressif sur les bases de la POO PHP, nettement mieux ciblé niveau B2 que `linux` ou `rd_java`. Cependant, il souffre d’**une erreur conceptuelle grave en PHP 7/8** (affirmer que `catch (Exception $e)` attrape « tous les types du langage » en ignorant `Throwable` / `Error`), de **propriétés non typées façon PHP 7.0** alors qu’il revendique PHP 8.4, de **coupes massives par rapport au support officiel** (absence complète du chapitre 6 du PDF : MVC, routage, `$_POST`/`$_GET`, sessions/cookies, ainsi que MySQLi et ORM/Active Record/Data Mapper), d’une faute sur le nom de constante PDO (`ERRORMODE_EXCEPTION`) et de plusieurs défauts dans `exercices.html` et les consignes.

---


---

## CONSTATS_PROVISOIRES

### 1. `[PED-C07-04]` — Erreur technique majeure en PHP 7/8 : affirmation fausse que `catch (Exception $e)` « attrape tout »
- **Gravité** : **CRITIQUE**
- **Preuves exactes** :
  - `server/content/php/chapitre5.js:62` : `'<code>catch (Exception $e)</code> attrape <strong>tout</strong>, y compris des erreurs qu’on ne savait pas prévoir.'`
  - `server/content/php/chapitre5.js:87` (`C5Q7`) : `{ stem: 'Attraper (Exception $e) attrape…', opts: ['seulement Exception', 'rien', 'tous les types du langage'], correct: 2, exp: 'Exception est la racine : elle attrape très large, parfois trop.' }`
- **Impact apprenant** : Faux en PHP 7 et PHP 8 (notamment PHP 8.5 embarqué dans `tools/php-cli/php`), où `Throwable` est la racine et `Error` (`DivisionByZeroError`, `TypeError`) échappe à `catch (Exception $e)`. Un apprenant échoue en production ou en entretien technique en pensant sécuriser tout le script avec `Exception`.
- **Remédiation** : Introduire la hiérarchie `Throwable` → (`Error` | `Exception`), corriger `L62` et reformuler `C5Q7` sur `Throwable` vs `Exception`.

### 2. `[SRC-C07-02]` — Abandon complet du chapitre 6 du PDF officiel (MVC, routage, formulaires, sessions/cookies) et de l’ORM/MySQLi
- **Gravité** : **ÉLEVÉE**
- **Preuves exactes** :
  - `php/COURS PHP OBJET CDP B2 IT 2026_part3.pdf` pp. 39–60 (Table des matières lignes 87–160) : `II. L'extension mysqli`, `IV. ORM et CRUD (Active Record, Data Mapper)`, `CHAPITRE 6 : Architecture web et POO (MVC, routage simple, $_POST/$_GET, sessions, cookies)`.
  - `server/content/php/chapitre6.js:1-146` : se limite à une connexion `sqlite::memory:`, `prepare`/`execute` et une `TodoList` en tableau mémoire, sans MVC web ni ORM ni sessions.
- **Impact apprenant** : L’étudiant B2 en « PHP POO — architecture et base de données » ignore comment relier ses classes POO à une application web MVC avec routage, sessions et requêtes HTTP.
- **Remédiation** : Intégrer au moins un chapitre/module complet sur MVC + routage simple + gestion ORM/Active Record vs Data Mapper (même sans serveur HTTP exécuté en labo, avec exercices de routage/contrôleur en CLI simulé ou QCM approfondis).

### 3. `[PED-C07-05]` — Orthographe fautive de constante PDO (`ERRORMODE_EXCEPTION`), incohérence PHP 8.4 / PHP 7.0 et lacune `SELECT`/`fetchColumn`/`spl_autoload_register`
- **Gravité** : **MOYENNE**
- **Preuves exactes** :
  - `server/content/php/chapitre6.js:90` : `'Pourquoi ERRORMODE_EXCEPTION ?'` (faute d’orthographe : `PDO::ERRMODE_EXCEPTION`).
  - `server/content/php/chapitre4.js:72-75` : aucun exemple de code de `spl_autoload_register()`.
  - `server/content/php/chapitre3.js:69-77` présente PHP 8.4 (`{ get; }`), tandis que toutes les classes du cours (`chapitre1.js:51`, `chapitre2.js:36`, `chapitre6.js:66`, 18/18 exercices) omettent le typage des propriétés (`private $x;`).
  - `server/content/php/chapitre6.js` n’enseigne ni `exec()`, ni `query()`, ni `fetchColumn()` pourtant utilisés dans `php2-c6-e1` (`server/exercises/php.js:849-855`).
- **Impact apprenant** : Confusion syntaxique sur les constantes PDO et blocage sur `php2-c6-e1` sans lire les indices, tout en acquérant des habitudes PHP 7.0 datées.
- **Remédiation** : Corriger `ERRORMODE_EXCEPTION` → `PDO::ERRMODE_EXCEPTION`, montrer un exemple minimal de `spl_autoload_register` et de `PDO::exec` / `fetchColumn`, et moderniser progressivement vers les propriétés typées PHP 8.

### 4. `[EXO-C07-02]` — Défauts d’exercices et de corrigés (`php2-c1-e2` anticipé, `php2-c5-e3` sur-guidé, `exercices.html` corrigé incomplet, tutoiement et dépendance 503)
- **Gravité** : **MOYENNE**
- **Preuves exactes** :
  - `server/exercises/php.js:83-140` (`php2-c1-e2`) pratique `return $this` fluide avant son enseignement en Ch2 (`chapitre2.js:50`).
  - `server/exercises/php.js:779-793` (`php2-c5-e3`) fournit le `try/catch/finally` complet dans le starter d’un exercice niveau `n3`.
  - `server/exercises/php.js:843-847` (`php2-c6-e1`) ne teste aucune apostrophe/injection dans les 3 cas d’essai.
  - `server/content/php/pages/examens-exercices.js:218` vs `223-228` (`exercices.html`) demande `Forme → Cercle, Carre` et l’affichage des aires mais omet `Cercle` et l’affichage dans le corrigé.
  - Tutoiement résiduel dans `pages/accueil.js:177, 186` (`ajoute`, `remplace`, `Déplie`, `saisis`), `php.js:31, 566, 614, 668, 718, 772`, `chapitre4.js:81, 134` (`qu’on importer`, `Role`).
  - Dépendance distante (`local-runner.js:22-25` → 503 sans `PISTON_URL`/`OANOR_API_KEY`) et redondance de **7/10** QCM dans `mastery` (`examens-exercices.js:83-94`, 9/10 réponses à l’index 1) + doublon `TP3 PHP OBJET CDP B2 IT 2026 (1).pdf` dans `php/`.
- **Remédiation** : Déplacer le chaînage fluide ou l’introduire en Ch1 ; alléger le starter de `php2-c5-e3` ; ajouter un test avec apostrophe (`O'Reilly`) dans `php2-c6-e1` ; compléter `Cercle` dans `exercices.html` ; homogénéiser le vouvoiement ; supprimer les doublons QCM de `mastery` et nettoyer les PDF bruts du dossier servi `php/`.
