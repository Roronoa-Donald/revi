# Rapport du pilote : Vague 1 (b1-linux Ch.1 et b1-algo Ch.1)

Date : 20 novembre 2026, mis à jour le 21 novembre 2026 (section 10 : suites aux décisions du propriétaire). Branche locale `vague-0`. Aucun push, aucune fusion dans `main`. **Arrêt après le pilote : aucune Vague 2 n'a été commencée.**

## 0. Verdict

**Le pilote n'est pas accepté au sens des critères du plan (§ Vague 1).** Les portes G1, G2, G6, G7, G8 sont vertes ; G4 est produit mais attend le contrôle visuel du propriétaire ; **G3 n'est pas atteint** : le relecteur indépendant a rendu « ACCEPTER AVEC RÉSERVES » pour les deux chapitres, sans checklist A.6 à 14/14 (critère d'acceptation du plan). Une régression grave (P1) a été trouvée par cette relecture puis corrigée. Des réserves P2 restent ouvertes (listes dans les deux comptes rendus de chapitre). Il faut une décision écrite du propriétaire (§ 9).

Comptes rendus : `RAPPORT_b1-linux-ch1.md`, `RAPPORT_b1-algo-ch1.md`. Tests ajustés : `TESTS_AJUSTES.md`.

## 1. Les priorités de reprise, une par une

1. **État git.** Branche locale `vague-0`. Un commit WIP `4e59f76f` existait ; l'état final est commité à la fin de ce rapport (voir § 8). Pas de push.
2. **Tout relancé** (sur l'état final, après les corrections) :
   - `npm test` : 10646 tests, 10643 réussis, **0 échec**, 3 ignorés (confinement d'audit du moteur : worker historique, moteur SQL du banc, sondes hostiles ; non exécutés, donc non vérifiés). Les « 30 échecs » du début sont passés à 0 : chaque test modifié est justifié dans `TESTS_AJUSTES.md`.
   - `generate-grading-evidence.js --verify` : « VÉRIFIÉ : 0 suspendu / 1283 exercices actifs, 424/424 ».
   - G8 sur les 10 QCM de b1-linux : OK (bonne réponse seule la plus longue : 2 questions sur 10 ; 0 erreur) ; b1-algo : OK (3 sur 10).
   - `npm run build` exit 0 (937 HTML) ; `smoke-code-lab.js` exit 0 ; `smoke-lab-widgets.js` 21/21 ; `labs:check`, `courses:check` (845 pages), `sync-courses --check` verts.
   - Scan d'émojis : 0 sur les fichiers modifiés. `leak_check.js` : aucun test caché ni solution dans `toClient()` ; valeurs (424 / 71 / 1) identiques avant et après le pilote, donc sans lien avec lui ; les 71 « sorties d'exemple identiques à un test caché » restent à examiner (P3, préexistant).
   - **Échecs restants : aucun.** Aucun test n'a été affaibli sans justification (relecteur indépendant : 4 relâchements trouvés, tous traités).
3. **Tests ajustés + relecture d'absence de relâchement** : `TESTS_AJUSTES.md` (27 fichiers de tests/scripts, avec la raison de chacun et le verdict du relecteur).
4. **Collisions d'identifiants et progression.** 1283 identifiants uniques (contrôle exécuté). `lx-c1-e1..e3` déplacés au Ch.2 (`chapter: 2`, `idChapter: 1`), nouveaux exercices `lx-c1-e4..e12` : aucune collision. La progression est stockée par (utilisateur, identifiant d'exercice), donc l'état `solved` de `lx-c1-e1..e3` est préservé ; la progression **par chapitre** (cours, numéro) change pour les élèves concernés. **Pour b1-algo, `algo-c1-e1..e3` gardent leur identifiant mais leurs énoncés ont changé : leur état stocké se rapporte à un autre énoncé. Décision du propriétaire requise.** (Analyse faite par lecture du code et des contrôles de tests ; non testée sur une base de production.)
5. **Exercices retirés de b1-algo Ch.1** (durée `DIV`/`MOD`, remise) : inscrits au plan `STEP2_PLAN/04_PLAN_PAR_VAGUES.md` § 5 ; un test échoue si l'énoncé de l'exigence disparaît du plan.
6. **Fusion de la branche sécurité.** `security/wave0-sec-eval` n'a aucun commit au-delà de `main` ; ses modifications sont non commitées dans le worktree séparé `/home/rd/Desktop/proba-security`. Ses 10 fichiers (db, progression, QCM, runner, trois tests, preuves) sont présents dans `vague-0` : 8 identiques, `runner.js` et les preuves en sur-ensemble (contrôle « par état » du terminal simulé en plus). **Rien n'est fusionné dans `main`** ; fusion et nettoyage du worktree = décision du propriétaire.
7. **Après les priorités :**
   - `/api/exercise/submit` pour shell-sim, de bout en bout : `tests/shell-sim-submit.test.js` 4/4.
   - Captures : `STEP3_LOG/PILOTE/captures/` (24 PNG + `resume-captures.json`), dont QCM répondu et commande refusée, clair/sombre, 1100 et 390 px.
   - Revue G3 indépendante avec A.6 : faite (voir § 3).
   - Comptes rendus par chapitre, ce rapport ; ZIP (§ 8).

## 2. Ce qui a été trouvé et corrigé pendant la reprise

| Défaut | Comment trouvé | Correction |
|---|---|---|
| Ateliers Bash du Ch.2 sans leçon préalable (P1) | Relecteur indépendant | Sections d'origine réinstallées dans le Ch.2 ; F34 rétabli à l'identique |
| Texte clair sur fond clair en mode sombre (contraste 1,02:1) dans tous les chapitres de b1-algo (explications de QCM, bandes de maîtrise) | Capture d'un QCM répondu | CSS sombre (7 lignes) ; assertion de contraste dans le banc de captures ; contrôle négatif exécuté |
| Refus d'un terminal simulé affiché comme « différence de format » | Test de bout en bout | Message explicite sur les 3 tests par état |
| Mesure fausse « starters qui valident un test : 0 » (le test n'exécutait rien) | Réparation du test d'hygiène | Erratum dans `VAGUE_0_RAPPORT.md` et `W0.1.md` : 15 mesurés (analyse 2, algo 6, sql 7), chiffres du plan confirmés |
| Notation `//`, parenthèses, saisie de `←` et `×` jamais enseignées (algo Ch.1) | Relecteur | Note « Au clavier », vérifiée contre le moteur |
| Énoncés e2/e3 contradictoires avec leur point de départ ; QCM q3 « quel symbole » ; GPL citée avant d'être expliquée ; question q5 valable seulement sous GPL ; renvois « bloc N » faux | Relecteur | Corrigés |

## 3. Portes G1 à G8, état par chapitre

| Porte | b1-linux Ch.1 | b1-algo Ch.1 |
|---|---|---|
| G1 linter strict | 0 finding, **vacuant** (le linter ne couvre pas `analyse` ni `shell-sim`) | 0 finding, couvre 4 exercices sur 9 |
| G2 solutions exécutées | 9380/9380 (global) | idem ; traces recalculées à la main par le relecteur : justes |
| G3 relecture A.6 | **non atteint** : accepter avec réserves | **non atteint** : critères 1, 5, 6, 7, 9 non satisfaits |
| G4 captures | 24 produites, sans anomalie ; contrôle visuel du propriétaire non fait | idem |
| G5 compte rendu | `RAPPORT_b1-linux-ch1.md` | `RAPPORT_b1-algo-ch1.md` |
| G6 non-régression | vert (voir § 1) | vert |
| G7 règles produit | 0 émoji, pas de fuite | idem |
| G8 QCM | OK | OK |

## 4. Écarts au contrat du pilote

`Lire` enseigné dès le Ch.1 d'algo ; identifiants `lx-c1-e4..e12` (e10/e11 permutés) ; `idChapter` pour conserver les identifiants des anciens exercices ; convention simplifiée des chemins déplacée au Ch.2 ; ls à espace simple ; terminal simulé = éditeur + console (pas de prompt interactif) ; exemples de e6 et e11 sur une autre machine (non rejouables) ; e3 requalifié « semi-guidé ».

## 5. Liste d'une page : constats P3 de la Vague 0 en suspens, avec avis

| Origine | Constat | Avis |
|---|---|---|
| Moteur pseudo-code (W0.2) R-04, R-06, R-07, R-08 | Cosmétique et robustesse du moteur (le journal W0.2 ne les détaille pas) ; **note de sécurité** : `MAX_ARRAY_CELLS` est par déclaration, non cumulé, donc déni de service mémoire théorique, borné par le délai du worker (2,5 s) | Reporter en Vague 2 ; traiter le plafond cumulé avant d'ouvrir de gros exercices à tableaux |
| Terminal simulé (W0.6) R-05 | `~` non refusé : `echo ~` affiche `~` | Peut tromper un élève (vrai terminal : répertoire personnel) ; à refuser ou simuler avant la Vague 2 Linux |
| W0.6 R-06 | `timeoutMs` virtuel 2000 inférieur à `maxSteps` 5000 | Sans effet visible ; aligner |
| W0.6 R-07 | `localeCompare` dépend d'ICU (tri des fichiers) | Fixer la locale pour des sorties reproductibles |
| W0.6 R-08 | `normalizeOptions` synchrone | Sans effet |
| `leak_check` | 71 exemples visibles dont la sortie est identique à un test caché | À examiner : un exemple ne doit pas pouvoir valider l'exercice |

Non repris faute d'éléments retrouvés dans les journaux : l'addendum W0.2 « R-01/R-02 » (R-01 est corrigé dans le journal, R-02 n'y apparaît pas) et la note « D2 : un test `data-stdin` fige-t-il un défaut ». À confirmer par le propriétaire ou à reprendre à la Vague 2.

## 6. Non vérifié

3 tests ignorés de la suite ; rendu visuel complet des 24 captures (j'ai regardé 2 images moi-même ; le reste est vérifié par assertions : débordement, console, Monaco, contraste) ; carte mémo imprimée (≤ 1 page A4) ; liens externes des sources historiques (bitsavers, gnu.org, fsf.org) ; comportement sur une base de production (progression réelle) ; saisie réelle de `←` au clavier par un élève ; exécution des bancs bubblewrap par le relecteur.

## 7. Coût réel mesuré (`python3 ~/.claude/bin/hybrid-usage.py`, session 9b139816, tokens de l'API)

| Agent | Modèle | Effort | Requêtes | Sortie (dont réflexion) | Cache lu |
|---|---|---|---|---|---|
| main (orchestrateur) | Sonnet 5.5 | high | 691 | 716 826 (238 142) | 161,6 M |
| haiku-implementer | Haiku 5.5 | medium | 129 | 384 493 (245 679) | 12,7 M |
| sonnet-reviewer | Sonnet 5.5 | high | 149 | 180 918 (93 454) | 12,5 M |
| sonnet-reviewer | Sonnet 5.5 | medium | 100 | 72 628 (16 482) | 4,2 M |
| Explore | Sonnet 5.5 | high | 19 | 16 891 | 1,4 M |
| **Total** | | | **1091 requêtes** | **1 371 756** | **192,3 M** |

- Ce sont des **mesures** de tokens ; aucune estimation en dollars n'est donnée (abonnement : pas une facture). Le total couvre toute la session, Vague 0 comprise ; la part strictement « pilote » n'est pas isolée.
- **Limites d'usage atteintes** : 3 messages synthétiques du harnais figurent sur la ligne `<synthetic>` de l'outil (le harnais y consigne notamment les limites d'usage ; la correspondance exacte avec les avis de limite reçus n'est pas vérifiée ligne à ligne). Chaque coupure a imposé une reprise du contexte : une partie du coût est de la reconstitution d'état, pas du travail utile. Le contexte a été compacté au moins une fois pendant le pilote.
- Cycles : 1 passe de relecture indépendante sur le pilote, **1 cycle de correction sur 2 utilisé** ; le second reste disponible, sur décision du propriétaire.

## 8. Livrables et état git

Dans `STEP3_LOG/PILOTE/` : ce rapport, `RAPPORT_b1-linux-ch1.md`, `RAPPORT_b1-algo-ch1.md`, `TESTS_AJUSTES.md`, `diff-tests.patch`, `captures/`, `sources/` (copie des sources des deux chapitres), `diff-pilote.patch` (diff réel contre le socle `e56f1b89`) et l'archive `PILOTE_Vague1.zip` (à la racine de `STEP3_LOG/`).

## 9. Décisions écrites attendues du propriétaire (aucune Vague 2 sans elles)

1. **Pilote accepté, accepté avec réserves, ou second cycle de correction ?** (réserves P2 listées dans les deux comptes rendus ; G3 n'est pas à 14/14).
2. **Progression d'`algo-c1-e1..e3`** : assumer le changement d'énoncé, ou nouveaux identifiants avec migration.
3. **Page manuelle b1-algo** : le gabarit V2 s'applique-t-il (A-05), ou la page reste-t-elle une exception documentée ?
4. **Phrase d'introduction « du plus guidé au plus autonome »** : l'adapter dans le générateur ou renuméroter les exercices d'algo. *(Erratum du 21 novembre : l'affirmation « touche ~138 pages » était fausse ; la phrase n'existe que dans la branche des chapitres au gabarit V2, soit 2 pages. Mesuré : 2 pages contiennent la phrase.)*
5. **Terminal simulé** : machine paramétrable par exercice (pour rejouer les exemples), `~` à refuser, extension du linter à `analyse` et `shell-sim` avant la Vague 2.
6. **Branche sécurité** : fusion dans `main` et nettoyage du worktree `/home/rd/Desktop/proba-security`.

## 10. Suites aux décisions du propriétaire (21 novembre 2026)

Statut du pilote (décision 1) : **accepté avec réserves, non définitif** (le propriétaire regarde les captures et fait relire le ZIP). Rien n'a été fusionné (décision 6).

### 10.1 Progression des élèves (décision 2)

* `algo-c1-e1..e3` sont **retirés** et remplacés par `algo-c1-e10..e12`. Alias dans `server/exercises/aliases.js` : les lignes de progression existantes ne sont jamais supprimées ni modifiées ; `e1` est reporté sur `e10` (même tâche, prouvée par 4 cas rejoués contre la solution du remplaçant) ; `e2` et `e3` ne sont pas reportés et ne comptent dans aucun total ; `last_code` n'est jamais reporté ; les essais sont fusionnés par maximum (jamais une somme) ; un identifiant retiré ne peut recevoir aucune nouvelle progression (submit et reveal répondent 400, `/sync` ignore).
* **`lx-c1-e1..e3` (déplacés au Ch.2) : aucun risque d'identifiant.** Comparé au socle `e56f1b89` : seuls `chapter` (1 -> 2) et `idChapter` changent ; énoncés, tests et solutions sont identiques, donc la progression par exercice reste valide. Aucune agrégation de progression d'exercice par chapitre n'existe. **Risque résiduel** : les cases « maîtrise » (`mastery_checked`) cochées sur l'ancien Ch.1 de b1-linux et l'ancien Ch.1 de b1-algo ; le code ne les traite pas (décision à prendre).
* **Je ne peux pas dire si un élève existant a de la progression dessus** : la base accessible ici est locale (`localhost/cours_interactifs`, arrêtée) et n'est pas la production. Fourni : `scripts/audit-progress-aliases.js` (lecture seule, transaction `READ ONLY` annulée, affiche des comptes sans identifiant ni code) ; à lancer contre la base voulue : `DATABASE_URL=... node scripts/audit-progress-aliases.js`. Validé sur une base PostgreSQL jetable avec des élèves synthétiques (report e1 -> e10 correct, e2/e3 écartés, pas de fuite entre cours).
* Effet de bord à connaître : l'ordre d'affichage suit les identifiants triés ; les trois exercices renommés passent donc **après** `e9` (numéros 7, 8, 9 sur la page ; niveaux 1, 1, 1, 2, 1, 3, 2, 2, 2). C'est la raison de la phrase « niveaux variés » (décision 4).

### 10.2 Générateur (décision 4)

Phrase conditionnée aux niveaux réels. Régénération en une fois (`npm run courses`, `generate-code-labs.js`), diff réel lu : **2 pages modifiées** seulement. `b1-algo` Ch.1 : phrase « niveaux variés » + nouveaux identifiants + ordre ; `b1-linux` Ch.1 : séance d'exemple complète (invites). `labs:check`, `courses:check`, `sync-courses --check` : OK.

### 10.3 Exception `b1-algo` Ch.1 (décision 3)

Page écrite à la main au gabarit V2 : exception **temporaire**, à fermer par la migration vers le générateur en Vague 2 (inscrit dans `STEP2_PLAN/04_PLAN_PAR_VAGUES.md` § 5).

### 10.4 Terminal simulé (décision 5)

* **Machine paramétrable par exercice** (`machine` : `user`, `host`, `kernel`, `cwd`, `fs`, `allow`, `tilde`), avec priorité test > exercice > défaut, transmise du catalogue serveur au moteur, validée par le catalogue (champs, noms, plafonds, dossier personnel), émise côté page dans `data-machine` (jamais d'attendu, de test ni de solution). **Une requête publique ne peut pas choisir la machine** (test authentifié, contrôle négatif réalisé). Les exemples « tom » sont maintenant rejoués.
* **`~` refusé tant que non enseigné** (message « syntaxe non prise en charge dans ce cours : ~ ») ; `tilde: true` le développe (`~`, `~/chemin`) ; `~utilisateur` reste refusé ; `"~"` et `a~b` sont littéraux.
* **Linter étendu au terminal simulé : fait** (séance de l'exemple, `state.expectCmds`, `allow` de la machine, des tests et des exemples). **Reste à faire avant la Vague 3 : les grilles `analyse`** (859 exercices non couverts), inscrit au plan.

### 10.5 Revue indépendante de cette passe (sonnet-reviewer, `high`)

Verdict : ACCEPTER, **aucun P0/P1**. Constats traités : R-01 (P2, linter : `allow` des tests/exemples et invites `#`), R-02 (P2, harnais de solutions et `data-machine` non testés), R-03 (tilde avant `;`), R-04 (machine sans dossier personnel acceptée à tort), R-05 (tests d'intégration des routes), R-07 (note incohérente après report). Non traités, à connaître : R-06 (repli serveur de « Exécuter » ne reçoit pas la machine : sortie possible différente de celle du navigateur, la correction n'est pas concernée) ; R-08 (le ZIP non suivi ne doit pas être committé). 1 cycle de correction utilisé pour cette passe.

### 10.6 Vérifications sur l'état final (commandes exécutées)

`npm test` : 10663 tests, 10660 réussis, 0 échec, **3 ignorés (non exécutés)** ; `generate-grading-evidence.js --verify` : 0 suspendu / 1283, 424/424 ; build OK ; **`npm run test:browser` (= `node scripts/smoke-code-lab.js`, Chromium) : sortie 0, 139 pages OK** ; `smoke-lab-widgets.js` : 21/21 ; captures : 24/24 sans anomalie (refaites après le changement d'ordre, § 10.9) ; `labs:check`, `courses:check`, `sync-courses --check` : OK. **Non vérifié** : rendu visuel complet des 24 captures (je n'en ai regardé que 2 : terminal « commande refusée » en clair et QCM répondu en sombre), base PostgreSQL de production, les 3 tests ignorés.

*Erratum.* La version précédente de ce rapport listait `npm run test:browser` comme « non vérifié » alors que `package.json` le définit comme `node scripts/smoke-code-lab.js`, déjà exécuté (139 pages). C'était la même commande ; elle est relancée ici sur l'état final.

### 10.7 D1 (scores d'examen déclarés par le client)

**Corrigé dans le code de `vague-0`** (issu de la branche sécurité, commit `4e59f76f`) : `POST /api/progress/sync` **ignore** les examens envoyés par le navigateur (aucune écriture, il renvoie seulement le nombre ignoré) ; seules les sessions serveur (`qcm_exam_sessions`) font foi. Test `SEC-001` vert. **Pas encore dans `main`, pas déployé** (décision 6 : pas de fusion). Aucune migration SQL n'est nécessaire pour cette correction. Non audité : les lignes déjà écrites dans `user_practice_exams` par l'ancienne route (stockées à part, jamais utilisées pour une attestation d'après le code, mais je n'ai pas accès aux données réelles).

### 10.8 État git

Le travail postérieur à `0d70915d` (alias, ids, générateur, machine, `~`, linter, tests, rapports) est **non commité** ; rien à pousser. À commiter seulement sur demande.

### 10.9 Réponses aux remarques du propriétaire sur le rapport (passe du 2026-11-21, soir)

**a) Un résultat d'examen est-il encore enregistré côté serveur après la correction de `/sync` ? Oui, et c'est maintenant prouvé de bout en bout.** Le chemin existe et n'a jamais dépendu de `/sync` : le navigateur appelle `POST /api/qcm/session/start` puis `POST /api/qcm/submit` (`assets/js/cours.js`) ; le serveur recalcule le score et le stocke dans `qcm_exam_sessions` (`updateExamSession`) ; `GET /api/progress` le relit (`exams`, `stats.examsCount`, `stats.averageScore`). L'événement `rd:exam-completed` envoie encore un `exams` à `/sync`, qui l'ignore désormais : aucune perte, car ce n'était pas la source de vérité. Nouveau test `tests/exam-end-to-end.test.js` : élève authentifié, démarrage, soumission avec un score « 9999 » forgé, score attendu recalculé indépendamment (route de relecture), résultat relu dans `/api/progress` (avec et sans `?course=`), faux examen « parfait » par `/sync` ignoré et sans effet sur le résultat, rejeu de la soumission sans effet, autre élève sans accès. **Contrôle négatif fait** : avec l'enregistrement neutralisé (préchargement hors dépôt), le test échoue (0 réussi / 1 échec) ; sans ce préchargement il passe. **Limite** : base en mémoire ; la persistance SQL contre la base de production n'est pas vérifiée. Reste vrai : les lignes historiques de `user_practice_exams` ne sont plus exposées aux élèves (un historique d'examens « déclaré par le navigateur » n'apparaît donc plus ; ce n'étaient pas des résultats certifiés).

**b) Ordre du Ch.1 de b1-algo.** Appliqué comme demandé : `algo-c1-e10..e12` ouvrent la liste (champ facultatif `position`, validé par le catalogue : entier positif, unique par chapitre ; sans `position`, tri par identifiant comme avant). Ordre affiché : e10, e11, e12, e4, e5, e6, e7, e8, e9. **Attention, constat à arbitrer** : e10, e11, e12 sont de niveau **n2** (et non n1). L'ordre des niveaux devient n2, n2, n2, n1, n1, n1, n2, n1, n3 : la promesse « du plus guidé au plus autonome » n'est donc **pas** tenue non plus, et le générateur affiche à juste titre « niveaux variés ». Si l'objectif est la progression, l'ordre serait : e4, e5, e6, e8 (n1) ; e7, e10, e11, e12 (n2) ; e9 (n3) — un simple changement de `position`. Décision laissée au propriétaire.

**c) Piège évité de justesse.** J'ai d'abord régénéré la page avant les preuves de notation : les trois exercices modifiés (empreinte changée) apparaissaient « suspendus » dans le HTML, et 2 tests ont échoué (`exercises.test.js`, `test-lot2-algo.js`). Ordre correct : preuves de notation, puis régénération des pages. Corrigé, retesté.

**d) Bouton « Exécuter » (repli serveur sans la machine du terminal simulé).** **Non traité.** À régler avant que les exercices terminal simulé se multiplient (Vague 2) ; inscrit comme condition d'entrée de la Vague 2.

**e) Paquet allégé** (le ZIP de 24 Mo a pu être refusé) : `PILOTE_Vague1_leger.zip` = `STEP3_LOG/PILOTE/` sans `captures/`, plus 6 captures (b1-linux Ch.1 : cours, QCM répondu, terminal « commande refusée », en clair et en sombre, 1100 px). Sur les captures pleine page, la barre de navigation et la barre de score collantes se superposent au milieu de l'image : artefact de capture, pas un défaut de la page.
