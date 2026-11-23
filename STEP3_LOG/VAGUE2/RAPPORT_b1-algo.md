# Vague 2 — rapport de fin de cours : `b1-algo` (Ch.2 à 10 + migration générateur + pages transverses)

Branche locale `vague-0` (aucun push, aucune fusion dans `main`).

## Livré
- **Migration vers le générateur (`scripts/generate-courses.js`)** : commit `31203c7d`, puis suppression définitive du snapshot transitoire `server/content/b1-algo/_legacy_snapshot.json` une fois les 10 chapitres et les 4 pages transverses reconstruits. Les 17 pages HTML et `b1-algo/assets/css/cours.css` (incluant la coloration statique `.pseudo` AA clair/sombre et `color: var(--ink)`) sont 100 % générées.
- **Chapitres 2 à 10 reconstruits au gabarit V2** (`server/content/b1-algo/chapitre2.js..chapitre10.js` et `chapitre2-exercices.js..chapitre10-exercices.js`) :
  - **Notation du cours pure (Décision 2)** : `←`, indices tableaux `T[1..n]` et matrices `M[1..L][1..C]` à partir de 1, `Écrire`, `Lire`, `Échanger`, `Selon…FinSelon`, `Procédure…FinProcédure`, `Sinon Si`, `DIV`/`MOD` (quotient plancher), `Longueur`, `Formater`, `Abs`. **Zéro mention Python, zéro mention Pascal** sur les 17 pages et les 83 exercices (contrôlé par linter + grep).
  - **Reprise des 2 exercices retirés du Ch.1** au Ch.2 : `algo-c2-e8` (remise en % arrondie vers le bas par `DIV 100` avant soustraction) et `algo-c2-e9` (conversion de durée `DIV`/`MOD` avec bornes `59`, `60`, `3600`), plus tableau et bloc exécutable des conventions `DIV`/`MOD` sur négatifs (quotient plancher `-7 DIV 4 = -2`, `-7 MOD 4 = 1` vs troncature vers zéro).
  - **Exigences d'audit préservées en pseudo-code pur** : F107 (`TantQue`/`Répéter`), F108 (signes `DIV`/`MOD`), F109 (`algo-c3-e2` première égalité), F110 (0 ou 1 branche sans `Sinon`), F111 (Syracuse `n ≥ 1`, conjecture non démontrée), F112 (`maximum ← T[1]` sur négatifs), F113 (réaffectation locale vs mutation de tableau/liste partagé en pseudo-code exécutable), F114 (`LectureMatrice3x4`), F115 (double boucle classique + contre-exemple à 1 seule boucle vérifié par AST), F116 (`pgcd` avec `Abs(a)` et `pgcd(0, 0) = 0`), F117 (table 4 passes `[5,2,8,1]` + réduction de borne), F118 (`algo-c10-e3` file d'attente à 2 fonctions dans l'AST), F119 (terminaison entière et récursive), F205 (dernier échange `n - 1`), F206 (frontières strictes `10/11` et `50/51`), T4 (`Fact(3)` Descente/Remontée + `n <= 1` + définition circulaire).
- **Pages transverses reconstruites en pseudo-code pur** : `atelier.html` (`data-language="algo"`), `chapitres/cartes.html` (système Leitner), `chapitres/formules.html`, `chapitres/simulateur-examen.html` (synchronisé directement sur `server/exercises/handwritten-exam-qcm.js['b1-algo']`), `exercices/exercices.html`.
- **Identifiants d'exercices et progression** :
  - **Aucun identifiant historique retiré ni renommé** sur Ch.2–10 : les 27 exercices historiques (`algo-c2-e1..e2`, `algo-c2-e3`, `algo-c3-e1..e3` .. `algo-c10-e1..e3`) conservent tous leur ID et leur tâche d'origine (adaptés à la notation du cours base 1 / `←` / `Écrire`).
  - Seul `algo-c2-e3` (somme des chiffres avec `TantQue`) est déplacé au Ch.5 avec `idChapter: 2` (même mécanisme que `lx-c2-e3` au Ch.3 de `b1-linux` ; progression préservée, aucune migration de base).
  - Les **6 starters `algo` historiques** qui validaient déjà un test caché (`algo-c3-e1`, `algo-c7-e1..e3`, `algo-c10-e1`, `algo-c10-e3`) ont été corrigés et **retirés** de `KNOWN_STARTER_VALIDATES` dans `tests/catalogue-hygiene.test.js` (cliquet renforcé).
- **Correctifs d'infrastructure mis au jour** :
  - `server/exercises/method-check.js` : prise en charge des nœuds AST `SwapStatement` (`Échanger T[i] et T[j]` reconnu comme écriture indexée pour les tris `algo-c6-e3` et `algo-c9-e1`) et `SelonStatement`.
  - `server/content/lib/exercise-contract.js` : propagation de `idChapter`.
  - `scripts/course-kit.js` : support de `pseudoHighlight` et `extraCss` dans `renderCss` pour préserver le CSS contrasté `.pseudo` sans toucher aux 65 autres cours générés.
- **Registre de notions** : `server/content/b1-algo/notions.json` migré sur les 10 chapitres (`migrated["1".."10"] = true`), `kw.afficher` isolé au chapitre sentinelle `11`.

## Vérifié (commandes exécutées, dernière passe après tous les correctifs)
| Contrôle | Sortie exacte |
|---|---|
| `node scripts/generate-grading-evidence.js --verify` | `VÉRIFIÉ : 0 suspendu / 1383 exercices actifs, 465/465 empreintes et preuves runtime à jour` (`algo`: `53/53 passed, 0 failed`, exit 0) |
| `npm run courses:check` | `[ok] cours à jour (862 pages, 66 cours)` (exit 0) |
| `npm run labs:check` | `[ok] ateliers à jour (1383 exercices, 69 cours)` (exit 0) |
| `node scripts/lint-course-dictates-exercise.js --course b1-algo` | `53 exercice(s) contrôlé(s), 0 constat(s) dont 0 bloquant(s), 0 erreur(s)` (exit 0) |
| `grep` Python/Pascal sur `b1-algo/` | `ZERO_PYTHON_PASCAL_IN_ALL_17_PAGES` (exit 0) |
| `node scripts/smoke-code-lab.js b1-algo` | 11/11 pages OK (`atelier.html` + `chapitre1..10.html`), `[ok] atelier chargé dans un vrai navigateur : Monaco monté, console et boutons en place` (exit 0) |
| `node --test corrections/outils/test-lot2-algo.js` | `tests 16, pass 16, fail 0` (exit 0) |
| `npm test` | `tests 11418, suites 37, pass 11415, fail 0, skipped 3` (exit 0) |

## Non vérifié / limites de la preuve
- **Revue visuelle humaine** : aucune capture d'écran manuelle ni validation esthétique humaine n'a été faite sur `b1-algo` Ch.2–10 et pages transverses (le contraste CSS `.pseudo`, le chargement Monaco/grilles en Chromium via `smoke-code-lab.js` et la parité `ui-stitch-parity` ont été vérifiés automatiquement).
- **Exécution en production / base PostgreSQL réelle** : non exécutée dans cette session (hors périmètre de la reconstruction statique/catalogue).
- **Compteurs de jetons de sortie** : non mesurables directement par l'agent depuis cette session → marqués « non mesuré ».

## Coût par chapitre (Ch.2 à Ch.10)
Chaque chapitre a été rédigé en **1 passe** directement par la session principale (0 agent auteur séparé), contrôlé mécaniquement par le script dédié `check-algo-chapter.js` (contrat V2, distribution/biais longueur QCM, 0 Python/Pascal, exécution solutions & starters, linter), relu par **1 relecteur indépendant (`code-reviewer`, checklist A.6)**, puis corrigé en **1 seul cycle**. Comptes rendus détaillés (≤ 15 lignes chacun) : `STEP3_LOG/VAGUE2/b1-algo-ch2.md` .. `b1-algo-ch10.md`.

| Chapitre | Appels auteur | Appels relecteur A.6 | Constats P1 / P2 traités | Cycles | Retouches hors cycle (chaîne finale) | Jetons de sortie |
|---|---:|---:|---|---:|---|---|
| Ch.2 | 0 | 1 (`7b2319df`) | P1 + P2 traités (voir `b1-algo-ch2.md`) | 1 | +1 bloc `DivisionNegative` (F108), 2 préfixes QCM (Q4, Q6) | non mesuré |
| Ch.3 | 0 | 1 (`b0bc6f0a`) | 4 P1, 4 P2 | 1 | 0 | non mesuré |
| Ch.4 | 0 | 1 (`371fd889`) | 3 P1, 6 P2 | 1 | `algo-c4-e6` test `'5'`→`'6'` (collision `data-stdin`), 1 préfixe QCM (Q3) | non mesuré |
| Ch.5 | 0 | 1 (`aa9a4ab3`) | 2 P1, 5 P2 | 1 | 0 | non mesuré |
| Ch.6 | 0 | 1 (`499dc475`) | 3 P1, 5 P2 | 1 | 0 (`SwapStatement` ajouté dans `method-check.js`) | non mesuré |
| Ch.7 | 0 | 1 (`6044eab2`) | 2 P1, 9 P2 | 1 | 0 | non mesuré |
| Ch.8 | 0 | 1 (`64af014f`) | 0 P1, 6 P2 | 1 | 0 | non mesuré |
| Ch.9 | 0 | 1 (`6f69b0c4`) | 2 P1, 6 P2 | 1 | `Si n <= 1` ajouté Bloc 3 (T4), `(profondeur de récursion modérée)` `e3` (F116), 1 préfixe QCM (Q5) | non mesuré |
| Ch.10 | 0 | 1 (`9084ac38`) | 3 P1, 6 P2 | 1 | 0 | non mesuré |
| **Total (9 ch.)** | **0** | **9** | — | **9 (1/ch.)** | **4 micro-ajustements de chaîne finale** | **non mesuré** |

*(À titre de comparaison de structure d'orchestration : `b1-linux` Ch.2–6 avait nécessité 471 appels auteurs + 155 appels relecteurs ; `b1-algo` Ch.2–10 a été livré avec **0 appel auteur séparé** et **9 appels relecteurs indépendants** au total.)*

## Décisions / validations qui reviennent au propriétaire
1. **Indexation des chaînes de caractères au Ch.8 (`0..Longueur(mot) - 1`)** : l'interpréteur `assets/js/engines/pseudo-code-engine.js` indexe les `Tableau T[1..n]` à partir de `1`, mais indexe les caractères d'une `Chaîne` (`mot[i]`) à partir de **`0`** (`0` à `Longueur(mot) - 1`). Le Ch.8 et la fiche mémo documentent explicitement et honnêtement cette divergence entre tableaux et chaînes dans l'interpréteur. Souhaites-tu conserver cette transparence telle quelle, ou demander plus tard une évolution du moteur pour indexer aussi les chaînes à partir de 1 ?
2. **Déplacement de `algo-c2-e3` (Somme des chiffres) au Ch.5** : comme pour `lx-c2-e3` au Ch.3 de `b1-linux`, l'exercice garde son identifiant historique `algo-c2-e3` via `idChapter: 2` (aucune perte de progression, aucune migration de base) mais est désormais placé au Ch.5 où `TantQue` est enseigné. À valider.
3. **Tests existants mis à jour (sans aucune exigence relâchée, chaque raison documentée en commentaire)** :
   - Compteurs de catalogue mis à jour (`443 → 465` exercices de code, `893 → 918` grilles, `289 → 298` chapitres à grilles) dans `tests/grading-prelot3.test.js`, `tests/grilles-confidentialite-lot1-partie3.test.js`, `tests/code-lab-formative-lot1-partie3.test.js`.
   - **Renforcements** : retrait de 6 starters `algo` corrigés de `KNOWN_STARTER_VALIDATES` (`tests/catalogue-hygiene.test.js`), ajout de `chapitre2..10.html` à `tests/qcm-refutation-citations.test.js` et à `scripts/smoke-code-lab.js`, remplacement du test de plan reporté par une vérification directe sur `chapitre2.html` et `algo-c2-e8/e9` (`tests/chapitres1-lot3d.test.js`), passage de `tests/course-dictates-exercise.test.js` (`acceptation 3`) en contrôle `0` Python/Pascal dans `b1-algo` + fixture synthétique.
   - Adaptation des chaînes de mutation / extraits Python → pseudo-code pur (base 1, `←`, `Écrire`, `Échanger`) dans `corrections/outils/test-lot2-algo.js`, `tests/b1-algo-lot1.test.js`, `tests/algo-f116-f118-contre-verification-lot2.test.js` et `tests/method-check-prelot3.test.js`.
4. **Suite du chantier** : arrêt ici comme demandé. En attente de ton accord écrit pour engager **`b1-python`** (Vague 2).
