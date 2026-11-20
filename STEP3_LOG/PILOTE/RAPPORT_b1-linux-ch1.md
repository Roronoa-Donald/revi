# Compte rendu de chapitre : b1-linux Ch.1 « Le système GNU/Linux : histoire, licence, architecture »

```
Chapitre : b1-linux Ch.1     Auteur : orchestrateur (Sonnet) + haiku-implementer (mécanique)     Relecteur : sonnet-reviewer (effort high, ≠ auteur)
Cycles de correction : 1/2 (sur le retour du relecteur)     Décision du propriétaire attendue : OUI (voir §5)
```

Niveau de la tâche : 3 (nouveau gabarit, terminal simulé branché sur le correcteur, premier `@widget` réel). Sources : `server/content/b1-linux/chapitre1.js`, `chapitre1-exercices.js`, `notions.json` ; page générée `b1-linux/chapitres/chapitre1.html` (jamais éditée à la main, produite par `npm run courses -- b1-linux`).

## 1. Fait

- Chapitre reconstruit au gabarit V2 : 5 blocs de leçon (à quoi sert un OS ; d'UNIX à Linux ; logiciel libre et licences GPL/BSD ; distributions et couches ; premier contact avec le terminal), chacun avec exemple résolu, analogie, piège, mnémonique ; objectifs, matrice de notions, mémo, test de maîtrise.
- 10 QCM, **chaque distracteur réfuté** ; porte G8 : bonne réponse seule la plus longue dans 2 questions sur 10, répartition A3 B2 C3 D2.
- 9 exercices `lx-c1-e4` à `lx-c1-e12` : 6 grilles d'analyse (dont le premier composant `@widget:order`, « Remettre la frise en ordre ») et **3 terminaux simulés** (`lx-c1-e6`, `e7`, `e11`) corrigés par le serveur, avec tests « par état » (les commandes attendues doivent avoir été tapées).
- Anciens exercices `lx-c1-e1..e3` (scripts Bash) déplacés au **Ch.2** avec leurs identifiants (`chapter: 2`, `idChapter: 1`) ; leur leçon préalable réinstallée dans le Ch.2 après le retour du relecteur (voir §3, R-01).
- Sources historiques officielles restaurées (manuel UNIX System V 1983, FSF 1985, première GPL 1989 « février »), 1992 = noyau Linux sous GPL.

## 2. Preuves (commande → sortie réelle de cette session)

| Porte | Commande | Résultat |
|---|---|---|
| G1 | `node scripts/lint-course-dictates-exercise.js --strict --json`, findings du chapitre 1 de b1-linux | 0 finding. **Limite** : le linter ne couvre ni `analyse` (859 exercices) ni `shell-sim` (3) : G1 est **vacuant** pour les 9 exercices de ce chapitre |
| G2 | `node --test tests/exercise-solutions.test.js` | 9380/9380 ; les 3 terminaux : solution rejouée dans le simulateur, tests par état vérifiés ; exemple de lx-c1-e7 rejoué |
| G3 | sonnet-reviewer, checklist A.6 | **ACCEPTER AVEC RÉSERVES**, pas 14/14 (voir §4) |
| G4 | `node scripts/capture-pages.js STEP3_LOG/PILOTE/captures` | 24/24 sans anomalie ; page, **QCM répondu** (bonne et mauvaise réponse), **terminal avec commande refusée**, clair/sombre, 1100 et 390 px, contraste de l'explication ≥ 4,5:1 mesuré. Contrôle visuel complet par le propriétaire : non fait |
| G6 | `npm test` | 10646 tests, 10643 réussis, **0 échec**, 3 ignorés (confinement d'audit) |
| G6 | `labs:check` / `courses:check` / `sync-courses --check` | ateliers à jour (1283 exercices, 69 cours) ; cours à jour (845 pages, 65 cours) ; listes synchronisées |
| G6 | `npm run build` ; `smoke-code-lab.js` ; `smoke-lab-widgets.js` | exit 0 (937 HTML) ; exit 0 ; 21/21 |
| G6 | `node scripts/generate-grading-evidence.js --verify` | 0 suspendu / 1283 exercices actifs, 424/424 empreintes à jour |
| G7 | scan d'émojis sur les fichiers modifiés ; `leak_check.js` | 0 émoji ; aucun test caché ni solution dans `toClient()` ; attendus du chapitre absents des pages |
| G8 | `checkQcm` sur les 10 questions + registre | OK, 0 erreur |
| bout en bout | `node --test tests/shell-sim-submit.test.js` | 4/4 : séance correcte acceptée ; `rm` refusé ; réponse « de mémoire » avec `echo` refusée avec le message « les commandes attendues n'ont pas toutes été tapées » ; option erronée refusée ; état interne jamais renvoyé |

## 3. Retour du relecteur et traitement (cycle 1)

- **R-01 (P1) : régression que j'avais introduite.** Les prérequis des ateliers Bash (`read -r`, shebang, `mkdir`, `touch`, `while read`, tableaux) avaient disparu avec l'ancien Ch.1. **Corrigé** : les deux sections d'origine sont réinstallées dans le Ch.2 ; F34 rétabli à l'identique (voir `TESTS_AJUSTES.md`).
- **R-02 (GPL citée avant d'être expliquée) : corrigé** par un renvoi explicite (« le bloc suivant l'explique »).
- **R-04 (question sur la vente sans code source, valable seulement sous GPL) : corrigé** : l'énoncé dit « sous licence GPL ».
- **R-03 (référence aux blocs) : partiellement corrigé** : les réfutations renvoient maintenant au **titre** du bloc et non à un numéro qui ne correspond pas à l'affichage.

## 4. Reste (réserves du relecteur, non traitées)

| Id | Gravité | Constat |
|---|---|---|
| R-03 (suite) | P2 | « Évalué par : q1, q2, lx-c1-e10 » est illisible pour l'élève (les exercices s'affichent « Exercice 1 à 9 », les QCM « q1 » n'apparaissent pas) ; les « Pratique guidée » ne sont pas des liens ; tous les exercices sont rendus en fin de chapitre, pas après leur bloc |
| R-05 | P2 | q7 « pourquoi la liberté 0 porte le numéro 0 » : la réponse retenue est une glose pédagogique, la numérotation historique est liée à l'ajout tardif de cette liberté ; à reformuler ou sourcer |
| R-06 | P2 | Le trajet de `ls` (shell → noyau → matériel) saute la couche « applications » alors que l'objectif annonce cinq couches |
| R-07 | P2 | `lx-c1-e11` (« autonome ») et `e7` : la solution est déjà donnée telle quelle par le tableau de la leçon (copie, pas évaluation) |
| R-08 | P2 | `lx-c1-e12` cas 1 recopie le QCM q3 ; dans e12 la bonne option est la plus longue dans 2 cas (les menus ne passent pas G8) |
| R-09 | P2 | Réponses devinables : l'ordre de présentation est la bonne réponse (e8 cas 1, e5 cas 2) |
| R-10 | P3 | « 1974 (branche BSD à Berkeley) » imprécis (première distribution BSD vers 1977-78) |
| R-11..13 | P3 | Mnémoniques arbitraires ; `concept.distribution` ni pratiqué ni évalué ; exemple de e10 = identité |

## 5. Écarts au contrat, risques, décisions attendues

Écarts au contrat : `Lire` ramené au Ch.1 d'algo (pas ici) ; identifiants `lx-c1-e4..e12` (e10/e11 permutés) ; `idChapter` pour garder les identifiants des anciens exercices ; convention simplifiée des chemins déplacée au Ch.2 ; ls en espace simple ; terminal = éditeur + console (pas de prompt interactif).

Risques :
- **Progression existante** : la progression est stockée par couple (utilisateur, identifiant d'exercice) : `lx-c1-e1..e3` conservent leur état `solved` ; en revanche la progression **par chapitre** est calculée par (cours, numéro de chapitre) : un élève qui avait validé ces trois exercices voit son avancement Ch.1 changer. Aucune collision d'identifiant (1283 identifiants uniques vérifiés).
- G1 vacuant sur analyse et shell-sim ; G3 non à 14/14.
- Exemples de e6 et e11 (machine « tom ») non rejouables sans simulateur paramétrable.

Décisions du propriétaire : (a) accepter les réserves R-03 à R-09 pour le pilote ou autoriser le cycle 2 ; (b) simulateur paramétrable (machine par exercice) : oui/non ; (c) étendre le linter à `analyse` et `shell-sim` avant la Vague 2.
