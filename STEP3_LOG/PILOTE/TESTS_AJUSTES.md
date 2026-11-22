# Tests ajustés pendant le pilote (Vague 1)

Règle suivie : aucun test n'a été modifié pour le « faire passer » sans raison écrite. Le diff complet est `git diff e56f1b89 -- tests corrections scripts/smoke-code-lab.js scripts/capture-pages.js` (fichier `diff-tests.patch` pour la partie `tests/`).

Relecture : sonnet-reviewer (indépendant de l'auteur), effort `high`, a comparé « ce que le test garantissait avant » et « ce qu'il garantit maintenant ». Il a conclu à **4 relâchements d'exigence** (section 1). Les 4 ont été traités dans le cycle de correction 1/2. Le relecteur n'a exécuté aucun test : les codes de sortie ci-dessous sont les miens.

## 1. Relâchements constatés par le relecteur, et traitement

| Test | Ce qui avait été relâché | Traitement (cycle 1) | Preuve |
|---|---|---|---|
| `tests/pratiques-lot2.test.js` F34 | L'exigence « premier pas guidé (pas à pas, `read -r`, `echo`, renvoi au chapitre 6, script exécuté → `Bonjour Awa`) » avait été remplacée par un test de progression. Elle était devenue **orpheline** : les ateliers Bash lx-c1-e1..e3 sont passés au Ch.2 mais leur leçon préalable avait disparu avec l'ancien Ch.1 (constat R-01, P1). | **Contenu restauré, pas seulement le test** : les deux sections de l'ancien Ch.1 (« Se repérer dans l'arborescence », « Avant les ateliers : la structure minimale d'un script Bash ») sont réinstallées verbatim dans le Ch.2 (`server/content/b1-linux/chapitres-1-3.js`). Le test d'origine est rétabli à l'identique sur le Ch.2, plus une vérification que `read -r`, `mkdir`, `touch`, « chemin relatif » et « tableau » sont enseignés avant les ateliers. Le test de progression est conservé en plus. | `node --test tests/pratiques-lot2.test.js` : 7/7 |
| `corrections/outils/test-lot2-php-linux.js` F92 | Perte de la garde « la ligne 1991 ne cite pas la GPL » ; la bonne réponse du QCM n'était plus vérifiée contre le fait mais seulement contre sa source. | Gardes rétablies : la ligne 1991 (source et page) ne contient pas « GPL » ; la bonne réponse doit correspondre à `Torvalds (1991) … Stallman … GNU en 1984`. | `node --test corrections/outils/test-lot2-php-linux.js` : 5/5 |
| `tests/chapitres1-lot3d.test.js` (quotient plancher) | La garantie « le cours explique le quotient plancher et la convention d'arrondi de la remise » a été supprimée avec les exercices durée/remise retirés du Ch.1. Elle n'existe plus dans aucune page. | Exigence **reportée, pas perdue** : elle est inscrite au plan Vague 2 (`STEP2_PLAN/04_PLAN_PAR_VAGUES.md`, Ch.2 algo : `DIV`/`MOD`, bornes 59/60/3600, « on arrondit la remise vers le bas avant de la soustraire »). Un nouveau test échoue si ces énoncés disparaissent du plan. Il devra être remplacé par une assertion sur la page du Ch.2 quand celui-ci sera reconstruit. | `node --test tests/chapitres1-lot3d.test.js` : 8/8 |
| `tests/exercise-solutions.test.js` (exemple shell-sim) | L'exemple n'était plus rejoué du tout. | Les exemples qui montrent la machine du simulateur (utilisateur `awa`) sont maintenant **rejoués** dans le simulateur et leur sortie comparée. Pour les autres (autre machine « tom »), seul reste le contrôle « chaque commande montrée est enseignée au plus tard à ce chapitre ». Le premier essai de rejeu a échoué à cause d'un défaut de mon test (il rejouait la solution au lieu des commandes de l'exemple) ; corrigé, l'exemple de lx-c1-e7 passe. | `node --test tests/exercise-solutions.test.js` : 9380/9380 |

**Réserve levée (décision 5, 2026-11-21)** : les exemples « tom » (lx-c1-e6, lx-c1-e11) déclarent désormais leur machine (`examples[].machine`) et sont TOUS rejoués par `tests/exercise-solutions.test.js` (sortie montrée = sortie du terminal, utilisateur de l'invite = utilisateur de la machine). Le harnais gère aussi `machine` par test et par exercice.

## 2. Liste complète des tests modifiés

Verdicts du relecteur : L = légitime, R = renforcé, X = relâchement (traité en section 1).

| Fichier | Raison | Verdict |
|---|---|---|
| `tests/qcm-distribution.test.js` | La part de la lettre D était rapportée à toutes les questions. b1-algo mélange des QCM à 3 et 4 options : 46 questions sur 55 n'ont pas de D, le calcul donnait 5,5 % pour un cours équilibré. D est maintenant rapportée aux seules questions à 4 options. | L (réserve : échantillon de 9 questions ; le titre du test dit « 10 % », le code 15 %) |
| `corrections/outils/test-lot2-php-linux.js` F92 (Node) | Frise et QCM reconstruits au gabarit V2 : mêmes exigences (dates 1985/1989/1992, sources officielles, pas de « System V 1980 »), portées sur les blocs au lieu des anciennes sections. | X → corrigé (§1) |
| idem F92 (Chromium) | Sélecteurs adaptés (tableau des dates + phrase « Pour situer »). | L |
| `corrections/outils/test-lot2-algo.js` F107 | Le tableau « Boucle » du Ch.1 n'existe plus (TantQue/Répéter ne sont pas enseignés au Ch.1). L'assertion est déplacée au Ch.5, où la distinction est vérifiée présente, et le test vérifie que le Ch.1 ne les cite plus. | L (réserve : l'expression du Ch.5 est moins stricte, « arrête » retiré) |
| `tests/pratiques-lot2.test.js` F34 | Voir §1. | X → corrigé |
| `tests/chapitres1-lot3d.test.js` (convention Linux) | La convention simplifiée des chemins est au Ch.2. | L |
| idem (quotient plancher) | Voir §1. | X → reporté, tracé |
| idem (mutation) | Mutation sur la permutation (`b ← tmp` → `b ← a`) au lieu de `DIV 60` → `DIV 61`, l'exercice ayant changé. | L (mutant unique, attrapé par les 3 tests cachés) |
| Compteurs `848→859`, `420→424`, `282→284`, `47→49`, `21→20` (`code-lab-formative-lot1-partie3`, `grilles-confidentialite-lot1-partie3`, `grading-prelot3`, `indices-code-lot1`) | Recomptés : +6 grilles Linux, +5 grilles Algo, +1 exercice algo, +3 terminaux simulés. | L |
| `tests/exercises.test.js` (clé d'unicité) | La clé incluait seulement `stdin` ; deux tests d'un terminal simulé de même entrée vide mais d'état attendu différent étaient refusés. La clé inclut maintenant `state`. | L |
| `tests/exercises.test.js` (`idChapter`) | lx-c1-e1..e3 gardent leur identifiant (progression conservée) mais sont au chapitre 2 ; le contrôle de préfixe d'identifiant lit `idChapter`. | L |
| `tests/exercise-solutions.test.js` (état) | Le moteur doit fournir l'état si le test en attend un (avant : silencieux si absent). | R |
| `tests/exercise-solutions.test.js` (exemple shell-sim) | Voir §1. | X → partiellement rétabli |
| `tests/analysis-scope-lot1.test.js` | Un chapitre mixte (grilles + terminal simulé) est accepté : chaque grille doit porter son avis formatif, aucun exercice de code, pas d'avis global. Avant, un chapitre mixte faisait échouer le test. | L (réserve : seul l'identifiant de l'avis est vérifié, pas son texte) |
| `tests/native-exercise-component.test.js` | Le cours est classé par son premier exercice non-grille ; `shell-sim` est autorisé pour les cours Linux. | L (affaiblissement léger : un cours de programmation commençant par une grille n'est plus détecté) |
| `tests/suspension-visibilite-lot3.test.js` | Page Linux Ch.1 → Ch.2 (déplacement). | L |
| `tests/course-rendering-lot1.test.js` | F29 : mêmes impératifs au vouvoiement sur la nouvelle phrase ; indices lus sur la page du Ch.2. | L |
| `tests/algo-f116-f118-contre-verification-lot2.test.js`, `tests/linux-f97-f99-contre-verification-lot2.test.js` | Bancs bubblewrap : ajout en lecture seule des dossiers de contenu (`server/content/b1-algo`, `lib`, `b1-linux`) dont dépendent les nouveaux modules. | L (non exécuté par le relecteur) |
| `tests/catalogue-hygiene.test.js` | Le test d'exécution des starters n'exécutait rien (mauvaise signature, `catch` silencieux) ; il exécute maintenant réellement, avec garde-fou (>1000 exécutions). Il a révélé 13 dettes préexistantes, hors Ch.1, inscrites en liste « ne peut que rétrécir ». | R |
| `tests/pseudo-course-notation.test.js` | Ajouts seulement : non-régressions sur en-têtes, `;`, espaces insécables. | R |
| `tests/shell-sim-state.test.js` | La non-exposition de l'état interne du terminal est vérifiée au niveau HTTP (`/api/execute`) et non plus dans une fonction locale ; ajout de tests de `checkState` et du refus « de mémoire ». | L (réserve : toute nouvelle route renvoyant `execute()` fuirait l'état) |
| `tests/persistence-db.test.js`, `tests/progress-integrity.test.js`, `tests/sec-001-progress.test.js`, `tests/eval-002-003-comparator.test.js`, `tests/qcm-eval-001.test.js` | Hérités de la Vague 0 / piste sécurité fusionnée (pas des ajustements du pilote). | n/a |
| `tests/shell-sim-submit.test.js` (nouveau) | Soumission réelle d'un exercice shell-sim via `/api/exercise/submit`, sans mock du moteur : bonne séance acceptée, commande refusée, « réponse de mémoire » refusée avec la vraie raison, option erronée refusée, état interne jamais renvoyé. | n/a (ajout) |
| `scripts/smoke-code-lab.js` | Pages et nombres d'ateliers : Linux Ch.1 (9), Linux Ch.2 (6), Algo Ch.1 (9). L'ancien marqueur « absolu / relatif » est au Ch.2. | L (modifié après la relecture) |
| `scripts/capture-pages.js` | Ajout d'un QCM répondu (bonne et mauvaise réponse), d'une commande refusée dans le terminal, et d'une assertion de contraste texte/fond ≥ 4,5:1 sur l'explication. Contrôle négatif exécuté : sans la correction CSS, l'assertion échoue à 1,02:1. | R (modifié après la relecture) |

## 3. Preuves exécutées (cette session)

- `npm test` après les corrections du cycle 1 : voir `PILOTE_RAPPORT.md` (résultat de la dernière exécution complète).
- Tests ciblés : `pratiques-lot2` 7/7, `chapitres1-lot3d` 8/8, `test-lot2-php-linux` 5/5, `test-lot2-algo` 16/16, `exercise-solutions` 9380/9380, `shell-sim-submit` 4/4.
- Non exécutés : 3 tests « SKIP » de la suite (confinement d'audit du moteur d'exécution : worker historique, moteur SQL du banc, sondes hostiles).

## 3. Tests ajoutés après les décisions du propriétaire (2026-11-21), relus par sonnet-reviewer (effort `high`)

| Fichier | Ce qu'il verrouille |
|---|---|
| `tests/retired-exercises.test.js` (nouveau) | Retirés absents du catalogue, remplaçants présents ; équivalence de tâche rejouée (e1 -> e10) ; règles de fusion (report, écart, `last_code` jamais reporté, MAX et non somme, note cohérente) ; base en mémoire sans fuite entre cours ; **routes** : submit et reveal répondent 400 et `/sync` n'écrit rien pour un identifiant retiré |
| `tests/shell-sim-machine.test.js` (nouveau) | `~` refusé par défaut et développé si enseigné (y compris avant `;` `&` `\|`) ; machine par exercice/test/défaut ; validation du catalogue (dossier personnel, dossier de départ) ; `data-machine` sans attendu ni solution ni test ; **POST /api/execute authentifié ignore `machine` et `options.fs/user`** (contrôle négatif réalisé : le test échoue si la route la transmet) |
| `tests/course-dictates-exercise.test.js` (ajouts) | Linter étendu au terminal simulé : séance de l'exemple (invites `$` et `#`, chemins à espaces), `state.expectCmds`, `allow` de la machine, des tests et des exemples ; contrôle négatif sur chaque source |
| `scripts/smoke-code-lab.js` | Marqueur b1-algo Ch.1 : avec `position` (e10..e12 en tête), le premier labo est `algo-c1-e10` ; le marqueur est un extrait de son code de départ (« ranger l'aire dans aire »), vérifié dans l'éditeur Monaco. Ce n'est pas un affaiblissement : même contrôle (le code de départ du premier labo est affiché), autre exercice |
| `tests/exam-end-to-end.test.js` (nouveau, 2026-11-21 soir) | Passage d'examen de bout en bout : démarrage, soumission (score forgé ignoré), score recalculé indépendamment, résultat relu dans `/api/progress`, faux examen par `/sync` sans effet, rejeu sans effet, isolation entre élèves ; **contrôle négatif exécuté** (enregistrement neutralisé -> le test échoue) |
