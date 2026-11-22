# Compte rendu de chapitre : b1-algo Ch.1 « Qu'est-ce qu'un algorithme ? »

```
Chapitre : b1-algo Ch.1     Auteur : orchestrateur (Sonnet) + haiku-implementer (mécanique)     Relecteur : sonnet-reviewer (effort high, ≠ auteur)
Cycles de correction : 1/2 (sur le retour du relecteur)     Décision du propriétaire attendue : OUI (voir §5)
```

Niveau de la tâche : 3. Page **écrite à la main** (cours hors générateur) : `b1-algo/chapitres/chapitre1.html`. Sources : `server/content/b1-algo/chapitre1-exercices.js` (9 exercices), `chapitre1-qcm.json` (10 QCM), `notions.json` ; ateliers générés par `node scripts/generate-code-labs.js`.

## 1. Fait

- Pseudo-code **du cours uniquement** (Décision 2) : `←`, `Écrire`, `Lire`, `Algorithme / Variable / Début / Fin` ; aucun Pascal, Python, `readln`, `:=`, `Afficher`, `DIV`, `MOD` (0 occurrence, vérifié).
- Ordre voulu : recette, `Écrire`, variable (analogie de la boîte), `←`, `Lire`, table de trace ; piège de l'affectation ; 12 sections.
- 10 QCM, **chaque distracteur réfuté** ; G8 : bonne réponse seule la plus longue dans 3 questions sur 10 ; répartition A2 B2 C3 D3.
- 9 exercices `algo-c1-e1` à `e9` : 4 en pseudo-code exécuté par le moteur (e1 rectangle, e2 commande, e3 permutation, e8 double) et 5 grilles d'analyse (dont trace de variables). Identifiants des trois anciens (`e1..e3`) conservés (règle R6), énoncés réécrits en notation du cours.
- Exercices retirés du Ch.1 et inscrits au plan de la Vague 2 (`STEP2_PLAN/04_PLAN_PAR_VAGUES.md`, §5) : **durée H/M/S** (`DIV`/`MOD`, bornes 59/60/3600, quotient plancher) et **remise en pourcentage** (« on arrondit la remise vers le bas avant de la soustraire »).
- Ajout après relecture : note « Au clavier » (`<-` pour `←`, `*` pour `×`, parenthèses, commentaires `//`), vérifiée contre le moteur (`a <- 2 * (3 + 4)` donne 14).
- Défaut trouvé par les captures et corrigé : en mode sombre, les explications de QCM et les bandes de maîtrise étaient du texte clair sur fond clair (contraste 1,02:1, illisible) dans **tous** les chapitres de b1-algo ; 7 lignes de CSS sombre ajoutées dans `b1-algo/assets/css/cours.css` ; contraste ≥ 11:1 mesuré ; assertion ajoutée au banc de captures, contrôle négatif exécuté.

## 2. Preuves (commande → sortie réelle de cette session)

| Porte | Commande | Résultat |
|---|---|---|
| G1 | linter `--strict --json`, findings du chapitre 1 de b1-algo | 0 finding. **Limite** : couvre les 4 exercices `algo` ; les 5 grilles d'analyse sont hors couverture |
| G2 | `node --test tests/exercise-solutions.test.js` | 9380/9380. Traces recalculées **à la main** par le relecteur (e4, e6, e7, e9 ; e1, e2, e8) : toutes justes |
| G3 | sonnet-reviewer, checklist A.6 | **ACCEPTER AVEC RÉSERVES**, pas 14/14 : critères 1, 5, 6, 7, 9 non satisfaits (page manuelle, voir A-05) |
| G4 | `capture-pages.js` | 24/24 sans anomalie ; page, **QCM répondu** (1 mauvaise + 1 bonne réponse, explications visibles), clair/sombre, 1100 et 390 px |
| G6 | `npm test` ; `labs:check` ; `courses:check` ; `sync-courses --check` ; `build` ; smoke | 10646/10643 réussis/0 échec/3 ignorés ; ateliers et cours à jour ; build exit 0 ; smoke-code-lab exit 0 (page Algo Ch.1 : 9 ateliers) ; widgets 21/21 |
| G6 | `generate-grading-evidence.js --verify` | 0 suspendu / 1283, 424/424 |
| G7 | émojis ; `leak_check.js` | 0 émoji ; les lignes de solution e1/e2 ne sont pas dans la page (contrôle fait à la main), seule l'ancre pédagogique de la permutation y figure |
| G8 | `check-qcm-quality.js chapitre1-qcm.json --registry … --chapter 1` | G8 : OK |

## 3. Retour du relecteur et traitement (cycle 1)

- **A-04 (énoncé de e2 contradictoire avec le point de départ) : corrigé** (e2 et e3 : « complétez le corps entre Début et Fin », indice cohérent avec les variables déjà déclarées).
- **A-06 (énoncé de q3 : « quel symbole » alors que 3 options sont des mots) : corrigé** (« quelle écriture »).
- **A-03 (`//`, parenthèses, saisie de `←` et `×` jamais enseignés) : corrigé** par la note « Au clavier ».
- **A-01 (exercice « autonome » dont la solution est l'encadré du cours) : partiellement corrigé** : e3 requalifié « semi-guidé » (niveau honnête) et indice renvoyé à l'encadré du cours. Les doublons e7 cas 1 = q6 et q4 = e5 cas 2 restent.

## 4. Reste (réserves du relecteur, non traitées)

| Id | Gravité | Constat |
|---|---|---|
| A-02 | P2 | L'ordre affiché n'est pas progressif (niveaux 2, 2, 2, 1, 1, 1, 2, 1, 3) alors que la phrase d'introduction, **commune à tous les cours**, promet « du plus guidé au plus autonome » ; les identifiants conservés (R6) imposent l'ordre. Décision du propriétaire (21 novembre) : phrase conditionnelle dans le générateur ; faite. *(Erratum : « ~138 pages » était faux, la phrase n'existe que dans la branche V2, 2 pages.)* |
| A-05 | P2 | Le gabarit V2 n'est pas appliqué à cette page manuelle : pas de bloc prérequis, pas de matrice de notions, pas de mnémoniques, pas de tableau objectifs → items, pièges agrégés sans source |
| A-01 (suite) | P2 | Doublons QCM/exercices (e7 cas 1 = q6 ; q4 = e5 cas 2) |
| A-07 | P3 | q2 « cuit » : le distracteur « effectivité » est défendable ; 6 QCM sur 10 sont du rappel de vocabulaire |
| A-08 | P3 | `concept.identificateur` déclaré dans e6 sans être mobilisé ; la notation « (6) » d'une valeur lue n'est pas définie dans e9 |

## 5. Écarts au contrat, risques, décisions attendues

Écarts au contrat : `Lire` enseigné dès le Ch.1 (nécessaire aux exercices) ; exercices durée et remise retirés (Vague 2) ; e3 requalifié semi-guidé.

Risques :
- **Progression existante : décision du propriétaire requise.** `algo-c1-e1`, `e2` et `e3` gardent leur identifiant mais **leurs énoncés ont changé** (rectangle, commande, permutation au lieu de l'ancien contenu). L'état `solved`, `last_code` et les brouillons locaux d'un élève se rapportent donc à un autre énoncé. Alternatives : (1) assumer et laisser ; (2) nouveaux identifiants et migration de l'état (R6 viole).
- G1 non couvrant sur 5 exercices ; G3 non à 14/14 ; contrôle visuel du propriétaire non fait.

Décisions du propriétaire : (a) A-05 acceptable pour une page manuelle, ou compléter la page ; (b) A-02 : renuméroter ou adapter la phrase générique ; (c) sort de la progression d'`algo-c1-e1..e3` ; (d) cycle 2 de correction autorisé ou non.

**Mise à jour du 21 novembre** : `algo-c1-e1..e3` retirés, remplacés par `algo-c1-e10..e12` (alias de progression, voir `PILOTE_RAPPORT.md` § 10.1) ; ordre de la page = identifiants triés (les trois exercices renommés sont les n° 7 à 9).
