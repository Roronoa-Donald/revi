# Audit Pédagogique, Exercices et Alignement : `b3-sql` (SQL Avancé B3)
> **Navigation Cours `b3-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-sql` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **28/48 (58.3 % strict)**, **32/48 (66.7 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (sql: 18) totalisant **77** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `sql` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## 1. OVERVIEW
- **Slug & Niveau** : `b3-sql` — Niveau Bachelor 3 (`b3`, préfixe d'exercices `sql3`).
- **Titre affiché** : « SQL Avancé B3 — Théorie Relationnelle, Transactions ACID, Indexation B-Tree/GIN/BRIN, Plans EXPLAIN CBO, Fenêtrage & Partitionnement » (`server/content/b3-sql.js:31`).
- **Architecture des fichiers** :
  - Contenu serveur : `server/content/b3-sql.js`, `server/content/b3-sql/chapitre1.js` à `chapitre6.js` (agrégés par `chapitres-1-3.js` et `chapitres-4-6.js`), et pages transverses dans `server/content/b3-sql/pages/` (`accueil.js`, `cartes-formules.js`, `examens-exercices.js`, `helpers.js`).
  - Pages HTML générées (`b3-sql/`) : 13 pages au gabarit standard (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html`).
  - Catalogue d'exercices : `server/exercises/b3-sql.js` (18 exercices en **vrai langage `sql`** exécutés par le moteur SQLite / `sql.js` avec tables pré-peuplées et vérifications multi-jeux de tests).
- **Volumétrie & Évaluations** :
  - 6 chapitres de ~35,8 Ko à 39,2 Ko HTML chacun (total ~223 Ko sur les 6 chapitres).
  - 48 questions QCM (8 par chapitre), distribution parfaitement équilibrée `[12, 12, 12, 12]` (`[2, 2, 2, 2]` par chapitre), mais présentant un **biais de longueur de 28/48 (58,3 %) strict** et **32/48 (66,7 %) ex-aequo inclus** (atteignant 6/8 soit 75 % strict sur les chapitres 5 et 6).
  - 36 flashcards (6 par chapitre) + pages `cartes.html` et `formules.html`.
- **Verdict synthétique** : **`b3-sql` est de loin le cours le plus abouti et le plus rigoureux du Cluster 15**. Son alignement langage est exemplaire (18 vrais exercices SQL exécutables dans SQLite couvrant auto-jointures de verrous, `COUNT(DISTINCT)`, index partiels `CREATE INDEX ... WHERE`, index couvrants, `LAG() OVER`, `DENSE_RANK()` en CTE, `WITH RECURSIVE`, `CREATE TRIGGER ... WHEN NEW.solde < 0`, vues RLS multi-tenant et routage de partitions `CASE WHEN`), sa page d'accueil est honnête et transparente sur l'usage de SQLite pour modéliser des concepts PostgreSQL, et sa progression B1 → B2 → B3 est explicitement balisée. Les deux seuls points perfectibles sont le biais de longueur des QCM (58,3 % strict) et l'absence de mention des structures de données en C (Chapitre 5 du PDF brut local, qui relève toutefois d'un mélange de syllabus dans le PDF source).

---


---

## 7. CONSTATS_PROVISOIRES

- **`PED-C15-07` (Moyen — Biais de longueur QCM de 58,3 % strict / 66,7 % ex-aequo sur `b3-sql`)** : Sur les 48 questions QCM de `server/content/b3-sql/chapitre1.js` à `chapitre6.js`, **28/48 (58,3 %)** ont la bonne réponse strictement la plus longue (**32/48 soit 66,7 %** ex-aequo inclus), avec un pic à **6/8 (75,0 %) strict** sur les chapitres 5 et 6.
- **`SRC-C15-04` (Mineur — Omission des points `SAVEPOINT` et expressions régulières SQL du PDF source)** : Le support officiel `Cours BDR SQL et Structures de donnees CDP 2025 Part 1.pdf` inclut explicitement les points de sauvegarde transactionnels `SAVEPOINT` / `ROLLBACK TO SAVEPOINT` (Chapitre 3.IV, p. 52) et les expressions régulières / fonctions de chaînes et dates en SQL (Chapitre 2.V, pp. 32–34), qui ne sont pas détaillés dans les chapitres 1 et 4 de `b3-sql`.
- **`PED-C15-08` (Mineur — `methodTitle` vide sur les 6 chapitres de `b3-sql`)** : Comme sur `b3-reseau-lan`, la propriété `methodTitle` est laissée vide dans `server/content/b3-sql/chapitre1.js` à `chapitre6.js`, générant le titre générique « Méthodologie de résolution » au lieu d'un intitulé métier spécifique.
