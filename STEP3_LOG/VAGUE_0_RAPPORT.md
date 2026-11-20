# Rapport de Vague 0 (socle) — Étape 3

Date : 2026-11-20. Périmètre exécuté : **uniquement la Vague 0** (W0.1 à W0.9 + piste sécurité). Aucun contenu de cours écrit. **Aucun commit, push, reset ni clean.** Je m'arrête ici : **la Vague 1 (pilote) n'est pas lancée.**

## 1. Verdict honnête

La Vague 0 est **techniquement prête au pilote**, avec des réserves explicites (section 6) dont **deux décisions qui vous reviennent**. Rien n'est « parfait » : plusieurs points sont des prototypes, aucun exercice migré n'utilise encore les nouveaux outils, et la piste sécurité n'est **pas fusionnée**.

## 2. Preuves globales (état final, espace principal `/home/rd/Desktop/proba`)

Batterie G6 relancée sur l'état final (tous les codes de sortie réels) :

| Commande | Code | Sortie clé |
|---|---|---|
| `node scripts/generate-grading-evidence.js` puis `--verify` | 0 / 0 | `VÉRIFIÉ : 0 suspendu / 1268 exercices actifs, 420/420` |
| `npm run courses:check` | 0 | `[ok] cours à jour (845 pages, 65 cours)` |
| `npm run labs:check` | 0 | `[ok] ateliers à jour (1268 exercices, 69 cours)` |
| `node scripts/sync-courses.js --check` | 0 | (synchronisé) |
| `node scripts/smoke-code-lab.js` | 0 | tous `[ok]` (éditeurs montés, repli 0) |
| `node scripts/smoke-lab-widgets.js` | 0 | 21/21 |
| `npm run build` | 0 | `dist/` contient `chapter-template.css`, `lab-widgets.css/js`, `pseudo-grammar.js`, `pseudo-highlight.js`, `shell-sim-engine.js` |
| `npm test` | 0 | **`# tests 10541 / # pass 10538 / # fail 0 / # skipped 3`** (base avant Vague 0 : 10381 tests) |
| `node STEP2_PLAN/_work/run_pseudo_fixtures.js` | 0 | `17 PASS / 0 FAIL` |

Les 3 tests sautés existaient déjà avant (worker historique, SQL du banc, sondes hostiles).

## 3. Les portes G1 à G8 sur le chapitre de test

| Porte | Résultat | Preuve | Limite |
|---|---|---|---|
| **G1** linter « le cours dicte l'exercice » | **opérationnel** | `--strict --fixture tests/fixtures/linter/conforme` : 0 constat, exit 0 ; fixture `chapitre2` (chapitre migré, `chmod` du Ch.2) : 2 constats bloquants, exit 1. b1-linux (non migré) : 253 constats rapportés, exit 0 en `--report`, 1 en `--strict` | Registres pilotes à relire par un humain ; 11 langages et 66 cours non couverts, listés par le rapport (`uncovered`) ; la prose n'est analysée que pour Bash |
| **G2** chaque solution exécutée | **opérationnel** | `tests/exercise-solutions.test.js` : 9302/9302 ; exécutées par langage : `algo:30 analyse:848 c:21 cpp:3 csharp:18 java:18 javascript:36 php:42 python:54 shell:108 sql:54` | **NON VÉRIFIÉ : `powershell:36`** (pas d'exécutant local) ; `shell-sim` prêt mais 0 exercice dans le catalogue |
| **G3** checklist A.6 par un relecteur indépendant | **outillé, non appliqué** | `a6Checklist` génère la checklist de 14 lignes | Pas de chapitre réel à relire en Vague 0 : le **premier passage réel de G3 est le pilote** |
| **G4** captures cours / exercice / QCM, clair, sombre, 390 px | **opérationnel** | `node scripts/capture-pages.js` : 12/12 sans anomalie (3 pages x 2 thèmes x 2 largeurs), 0 débordement à 390 px, Monaco monté 3/3 ; PNG dans `STEP3_LOG/captures/` | Contrôle visuel **à faire par vous** sur le pilote ; QCM capturé non répondu (le banc ne clique pas) |
| **G5** compte rendu par chapitre | **modèle appliqué** | `STEP3_LOG/W0.1.md` à `W0.9.md`, `W0.SEC.md` (fait / reste / preuves / écarts / cycles) | — |
| **G6** non-régression | **vert** | section 2 | — |
| **G7** règles produit | **vert avec nuance** | 0 emoji dans les 77 fichiers créés/modifiés ; `sync-courses --check` exit 0 ; `leak_check.js` : **aucun champ `tests`/`solution`/`hidden` n'atteint le client** | `leak_check.js` signale aussi `examples[].expected` (420) et 71 « exemple = test caché » : l'exemple visible expose volontairement sa sortie ; au sens strict (même entrée ET même sortie) **0** (voir W0.1) |
| **G8** QCM | **opérationnel** | `node scripts/check-qcm-quality.js` sur le QCM pilote : `G8 : OK` (bonne réponse seule plus longue : 2/10 = 20 % <= 40 % ; positions A3 B2 C3 D2) ; accepte désormais le format V2 brut (clés lettre ou index) | Le vocabulaire ∈ registre n'est pas exercé sur la fixture du gabarit |

## 4. Lots (détail dans `STEP3_LOG/`)

| Lot | Niveau | Qui | Revue indépendante | Cycles | État |
|---|---|---|---|---|---|
| W0.1 Hygiène | 1-2 | moi | non (changements localisés + tests) | 0/2 | fait **en partie** (3 sous-points reportés, section 6) |
| W0.2 moteur pseudo | 3 | moi | oui | 1/2 | fait ; dernière retouche non re-revue |
| W0.3 Monaco | 2 | Haiku + moi | oui | 1/2 | fait ; **défaut visuel trouvé et corrigé par les captures** |
| W0.4 registre | 2 | moi | oui (avec W0.5) | 1/2 | fait ; registres à relire |
| W0.5 linter | 2 | Haiku | oui | 1/2 | fait |
| W0.6 terminal simulé | 3-4 | Haiku + moi | oui, `high` | 1/2 | fait ; pas encore branché sur `runner.js` |
| W0.7 formats sans code | 2 | Haiku + moi | oui | 1/2 | **prototype** vérifié en navigateur ; aucun exercice réel ne l'utilise |
| W0.8 gabarit | 2 | Haiku + moi | oui x2 (REJETER puis ACCEPTER) | 1/2 | fait |
| W0.9 outillage | 2 | moi | non dédiée | 0/2 | fait |
| SEC (EVAL-001/017, SEC-001, EVAL-002/003) | 4 | moi | oui, `high` | 1/2 | fait, **non fusionné** |

Agents : haiku-implementer (W0.3, W0.5, W0.6a, W0.7a, W0.8), sonnet-reviewer (10 revues). Aucun agent n'a fait de commit/push/reset/clean. Un agent (W0.3) a atteint sa limite de tours sans rapport : j'ai relu le diff réel moi-même.

## 5. Ce qui a vraiment été trouvé en chemin (corrige le plan ou les rapports)

1. **Défaut visuel invisible aux tests** : blocs pseudo-code de b1-algo en thème clair = identifiants blancs sur fond clair. Trouvé en regardant une capture ; corrigé ; test statique ajouté.
2. **Régression que j'ai introduite** (en-tête `algo Début`), détectée par un test existant, corrigée.
3. **Un test existant pinait un comportement forgeable** (`box` Leitner client) : modifié volontairement (`tests/persistence-db.test.js`).
4. Chiffres du plan non reproduits : « 71 exemples = tests cachés » = **0 au sens strict** ; « starters qui valident un test : 6 algo / 7 sql » = **0 mesuré** (2 pour `analyse`, reproduits).
5. Défaut de la revue W0.8 : le gabarit insérait les exercices **dans** la section QCM, avant le QCM ; corrigé par marqueur, vérifié par exécution réelle du générateur.
6. Défauts du comparateur trouvés par la revue `high` et corrigés : `2,5 ms.` contournait la règle d'unité ; `10/12` n'était plus égal à `5/6`.

## 6. Écarts, points non faits, non vérifiés

**Décisions qui vous reviennent (rien n'a été forcé) :**
- **D1.** `score` et `total` d'un examen déclaré par le client restent crus sur parole dans `/sync` ; seul `passed` est recalculé. Le contrat demandait mieux. Corriger complètement = ne garder que les sessions serveur, ou marquer « auto-déclaré » (**migration SQL : feu vert Q12 requis**).
- **D2.** Trois sous-points de W0.1 reportés car ils contredisent des tests existants ou touchent la sécurité d'exécution : `data-stdin` des ateliers `analyse` (848 labs, 2 tests l'exigent), liste blanche `languages.js` (alias), clé `shell` de `LANGUAGE_PITFALLS` (~108 pages). À arbitrer avec la définition « 25 ou 30 » d'ateliers.

**Non fait / non vérifié :**
- **Piste sécurité non fusionnée** : worktree `/home/rd/Desktop/proba-security`, branche `security/wave0-sec-eval`, non commitée. Après fusion : régénérer `grading-runtime-evidence.json` (le fichier diffère dans les deux espaces). Résultat de la suite complète du worktree après corrections : voir section 8 ; son seul échec connu est un artefact (`node_modules` lien symbolique).
- **Aucune migration de base de données** n'a été écrite ni exécutée.
- **PowerShell non vérifié** (36 exercices). Installation de `pwsh` non faite (Q11 : avant la sous-vague 3b).
- `shell-sim` **pas branché** sur `runner.js` / `/api/exercise/submit` (fichier épinglé) : à faire au premier exercice migré.
- Aucun exercice réel ne porte de directive `@widget` : le crochet `code-lab.js` est vérifié par syntaxe, par le composant, et par navigateur sur harnais, **pas sur un exercice du catalogue**.
- Registres de notions (b1-linux 76, b1-algo 15, b1-python 15) : `a-relire-par-un-humain` ; b1-algo : `Lire`/`Afficher` en Ch.2 alors que des exercices du Ch.1 les emploient.
- P3 de revue volontairement non traités : liste dans chaque journal (W0.2 R-04/R-06-08, W0.6 R-05-08, W0.5 R-05, SEC milliers/`/`).
- Git/IOS : mesure de faisabilité du terminal simulé reportée (décision Q7 : après Docker).
- Lecteur d'écran réel (NVDA/VoiceOver) : jamais testé. Contrastes mesurés par calcul sur couleurs rendues, pas par audit externe.
- Intégration future du gabarit : propager `secure` et brancher `ch.exercises` / catalogue (deux P2 d'intégration notés par la 2e revue W0.8).

## 7. Risques résiduels pour la Vague 1
- Premier usage réel de `shell-sim`, des composants `@widget`, du gabarit V2 et de G3 : attendre des retouches ; le coût mesuré du pilote servira à calibrer les Vagues 2-3.
- Le moteur pseudo-code et le comparateur sont des chemins de **correction d'élèves** : toute évolution suspend la notation tant que les preuves ne sont pas régénérées (garde-fou volontaire).

## 8. Suite complète du worktree sécurité (après corrections de revue)
`npm test` dans `/home/rd/Desktop/proba-security` : **`# tests 10397 / # pass 10393 / # fail 1 / # skipped 3`, code de sortie 1**. L'unique échec est `régressions SQL et Chromium dans un instantané isolé`, qui échoue avec `Lien symbolique interdit : node_modules/playwright-core/package.json` : `node_modules` est un lien symbolique dans ce worktree, et le test d'instantané l'interdit. C'est un artefact du worktree, vérifié en relançant ce test seul (même message) ; le même test passe dans l'espace principal (section 2). Les 10393 autres tests passent, y compris les tests EVAL-001, SEC-001 et EVAL-002/003 (base du worktree : 10381 + 16 tests ajoutés).

---

**Je m'arrête ici. J'attends votre accord écrit pour lancer le pilote (Vague 1), et vos décisions sur D1 et D2.**

## Erratum (20 novembre 2026, pilote Vague 1)

La mesure « starters qui valident un test : **0 mesuré** » (algo/sql) était **fausse** : le test `tests/catalogue-hygiene.test.js` n'exécutait en réalité aucun starter (mauvaise signature d'appel, `catch` silencieux), donc il ne pouvait rien détecter. Corrigé pendant le pilote : le test exécute maintenant les starters (garde-fou : plus de 1000 exécutions) et mesure **15 starters qui valident un test** (analyse 2, algo 6, sql 7), ce qui **confirme** les chiffres du plan (6 algo, 7 sql). La liste `KNOWN_STARTER_VALIDATES` ne peut que rétrécir. Aucun de ces 15 n'est dans les deux chapitres pilotes. Le chiffre « 71 exemples = tests cachés = 0 au sens strict » (entrée + sortie identiques) reste exact ; `leak_check.js` en compte 71 au sens « sortie identique seulement », sans lien avec ce défaut.

