# Audit du cours : `sql` — SQL & SGBD Relationnels (B2)
> **Navigation Cours `sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `sql` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **30** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **19/30 (63.3 % strict)**, **20/30 (66.7 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[8, 8, 7, 7]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (sql: 18) totalisant **80** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `sql` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

---

## OVERVIEW
- **Identifiant et Niveau** : `sql` (`idPrefix: sql2`, niveau Bachelor 2 / `b2`, Cluster 10 — Bases de Données & SGBD).
- **Titre déclaré** : *« SQL B2 — Modélisation Relationnelle, Transactions ACID & Optimisation de Requêtes »* (`server/content/sql.js:31`).
- **Architecture de génération** : Module principal `server/content/sql.js` + 13 sous-modules dans `server/content/sql/` (`chapitre1.js` à `chapitre6.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, `pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`, `pages/helpers.js`).
- **Pages HTML servies (`sql/`)** : 42 fichiers au total, soit les 13 pages du kit (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`) **plus 29 fichiers résiduels/orphelins de deux anciennes versions du cours** :
  - 16 fichiers d'une ancienne plateforme modulaire (`sql/modules/mod01-ddl.html` à `mod12-triggers.html`, `modules/cartes.html`, `modules/formules.html`, `modules/rappels.html`, `sql/simulateur-examen.html`),
  - 1 cours monolithique brut `sql/cours_ecommerce_sql.html`,
  - 2 pages de l'ancien kit (`sql/chapitres/examens.html`, `sql/chapitres/exercices.html`),
  - 10 anciens assets JS/CSS/SVG (`assets/js/sql-engine.js`, `assets/js/transaction-visualizer.js`, `assets/js/drag-drop.js`, `assets/js/gamification.js`, `assets/js/download.js`, `assets/js/main.js`, `assets/css/style.css`, `assets/img/favicon.svg`, `assets/img/logo.svg`).
- **Catalogue d'exercices** : `server/exercises/sql.js` (873 lignes, 18 exercices `sql2-c1-e1` à `sql2-c6-e3`, tous en vrai langage **`sql`** exécuté côté client/harnais via SQLite / `sql.js` avec requêtes de vérification `-- VERIFY:`).
- **Verdict synthétique** : Sur le plan de l'alignement langage et de la conception des exercices, **`sql` B2 est une réussite exemplaire** : contrairement à ce qu'indique encore `AGENTS.md` (*« sql/ (SQL B2, idPrefix sql2, 18 Python exercises) »*), les 18 exercices ont été intégralement réécrits en **vrai SQL exécutable** (`CREATE TABLE`, `FOREIGN KEY`, `PRIMARY KEY` composite, `UPPER`/`LENGTH`, `COALESCE`, `ROUND`, `CASE WHEN`, sous-requête scalaire `AVG`, `NOT EXISTS`, fonctions de fenêtrage `RANK() OVER` et `SUM() OVER`, CTE `WITH ... AS`, transactions `UPDATE`, `CREATE VIEW`, `CREATE TRIGGER AFTER UPDATE` avec `OLD`/`NEW`, et `CREATE INDEX`). Les 18 solutions passent 100 % des tests (78/78 assertions SQL) et aucun starter ne passe à vide.
  Les trois défauts à corriger concernent :
  1. **La pollution massive du dossier servi `sql/` par 29 fichiers HTML/JS/CSS orphelins** (dont `cours_ecommerce_sql.html` et tout le sous-dossier `sql/modules/`).
  2. **Le biais de longueur élevé dans les 30 QCM de chapitres** : **19/30 (63,3 % strict, 20/30 = 66,7 % ex-aequo)** ont pour bonne réponse l'option la plus longue (100 % au Chapitre 1, 80 % au Chapitre 6).
  3. **Le double échappement `&amp;amp;` dans `sql/index.html`** et un tutoiement résiduel dans l'indice de `sql2-c5-e1`.

---


---

## CONSTATS_PROVISOIRES

### `SRC-C10-SQL-01` — 29 fichiers HTML/JS/CSS orphelins de deux anciennes versions (`cours_ecommerce_sql.html`, `modules/mod01..12.html`, anciens assets) servis dans `sql/`
- **Gravité** : Majeure
- **Preuves** : `sql/cours_ecommerce_sql.html`, `sql/simulateur-examen.html` (doublon de `sql/chapitres/simulateur-examen.html`), `sql/chapitres/examens.html`, `sql/chapitres/exercices.html`, `sql/modules/mod01-ddl.html` à `sql/modules/mod12-triggers.html`, `sql/assets/js/sql-engine.js`, `sql/assets/js/transaction-visualizer.js`, `sql/assets/js/drag-drop.js`, `sql/assets/js/gamification.js`.
- **Impact** : Pollue le dossier public `sql/` (29 fichiers orphelins sur 42 fichiers au total) et crée des doublons de pages d'examen et d'exercices hors du contrôle du générateur `scripts/generate-courses.js`.
- **Remédiation** : Archiver `cours_ecommerce_sql.html`, le dossier `sql/modules/` et les anciens scripts/pages hors kit dans `/home/rd/Desktop/proba_archives_raw/`.

### `PED-C10-SQL-01` — Biais de longueur élevé dans les QCM (63,3 % strict, dont 100 % au Chapitre 1 et 80 % au Chapitre 6) et volume limité à 30 questions
- **Gravité** : Moyenne
- **Preuves** : `server/content/sql/chapitre1.js` (5/5 = 100 % strict), `chapitre6.js` (4/5 = 80 % strict) ; total sur le cours : 19/30 (63,3 % strict) et 20/30 (66,7 % ex-aequo).
- **Impact** : L'étudiant peut identifier la bonne réponse à la majorité des questions (et à 100 % du Chapitre 1) en choisissant systématiquement la proposition la plus longue.
- **Remédiation** : Équilibrer la longueur des distracteurs dans `server/content/sql/chapitre1.js` à `chapitre6.js` et étoffer le QCM de 5 à 8 questions par chapitre.

### `PED-C10-SQL-02` — Double échappement `&amp;amp;` dans `server/content/sql.js` et les titres de chapitres
- **Gravité** : Mineure
- **Preuves** : `server/content/sql.js:31` (`Transactions ACID &amp; Optimisation`), `server/content/sql/chapitre1.js:10` à `chapitre6.js:2` (produisant `&amp;amp;` dans `sql/index.html`).
- **Impact** : Affiche `&amp;` au lieu de `&` dans les titres sur la page d'accueil.
- **Remédiation** : Remplacer `&amp;` par `&` dans les chaînes de titres des fichiers `server/content/sql*.js`.
