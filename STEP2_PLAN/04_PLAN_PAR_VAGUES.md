# 04 — Plan par vagues (exécution à l'étape 3, après validation du propriétaire)

> Aucune vague ne démarre sans l'accord écrit du propriétaire. **La Vague 1 (pilote) s'arrête pour validation avant toute suite.**
> Références : socle `01_SOCLE_TECHNIQUE.md` ; gabarit et chapitre exemple `03_GABARIT_PEDAGOGIQUE.md` ; formats `02_FORMATS_71_COURS.md` ; données `00_DONNEES_ASSAINIES.md` ; décisions en attente `05_RISQUES_ET_QUESTIONS.md`.
> **Estimations** : les volumes (chapitres, exercices) sont **mesurés** sur le dépôt. Les efforts (temps, nombre de cycles) ne le sont pas : le pilote mesurera le coût réel d'un chapitre, et c'est **lui** qui calibrera le reste. Je ne donne donc aucun chiffre de durée pour les Vagues 2-4.

## 0. Rôles et règles d'exécution (applicables à toutes les vagues)

| Rôle | Qui | Ce qu'il fait / ne fait pas |
|---|---|---|
| Orchestrateur | session principale | conçoit, écrit les contrats, arbitre, valide ; **décide** les points critiques (moteurs, sécurité, schéma de données) |
| Auteur de contenu | agent d'écriture (un chapitre à la fois) | rédige selon `03` ; **ne valide jamais son propre travail** |
| Exécutant technique | `haiku-implementer` sur contrat | implémente un correctif borné (ex. M1, M2) ; contrat ligne à ligne pour tout ce qui touche au moteur de correction |
| Exécutant de vérifications | `haiku-test-runner` | lance lint/tests/build, rapporte les **codes de sortie réels** |
| Relecteur indépendant | `sonnet-reviewer` (effort `high` pour moteurs et premiers chapitres) | applique la checklist A.6 de `03` ; agent **différent** de l'auteur |
| Propriétaire | vous | valide le pilote, tranche `05`, accepte chaque vague |

Règles du dépôt reprises de `AGENTS.md` : jamais de modification manuelle d'une page générée (`npm run courses`) ; `dist/` non édité à la main ; aucune opération `git` destructive ; **aucun commit/push sans demande explicite** ; un seul agent modificateur à la fois par espace de travail ; `server/db.js` : migrations avec extra prudence (migration `010_*.sql` seulement si nécessaire).
Cycle de correction : **maximum 2 cycles automatiques**, puis l'orchestrateur reprend la main (règle du workflow hybride).

## 1. Vérification permanente (« portes qualité » G1 à G8)

Chaque chapitre livré **doit** franchir toutes les portes, preuves à l'appui dans son compte rendu (`STEP3_LOG/<cours>-chN.md`). Aucune affirmation sans **commande exécutée et sortie citée**.

| Porte | Contrôle | Commande / preuve | Bloquant si |
|---|---|---|---|
| **G1** | Linter « le cours dicte l'exercice » = **100 %** | `node scripts/lint-course-dictates-exercise.js --strict <cours> <chapitre>` : 0 violation, 0 exception expirée (`01` §4) | une seule violation sur un chapitre `migrated` |
| **G2** | **Chaque solution de chaque exercice est exécutée** et réussit | `node --test tests/exercise-solutions.test.js` étendu aux moteurs `algo`, `shell-sim`, formulaires ; Python/C/C++/PHP/JavaScript/Bash : toolchain locale (déjà prévue par `AGENTS.md`) ; PowerShell, Java, C# : **« non vérifié »** tant qu'un exécutant local manque, et le chapitre ne peut pas être déclaré « vérifié » pour ces exercices | une solution échoue ou n'est pas exécutée sans mention « non vérifié » |
| **G3** | Relecteur **indépendant** applique la checklist A.6 (`03`) | fichier de checklist coché avec `fichier:ligne` ; relecteur ≠ auteur | un critère 1-10 non coché ou non justifié |
| **G4** | Captures de **chaque page type** : cours, exercice, QCM — clair, sombre, mobile 390 px | PNG dans `STEP3_LOG/captures/` (chrome-devtools) ; contrôle visuel du propriétaire sur le pilote | page illisible, coloration absente, contraste < 4,5:1 |
| **G5** | Compte rendu par chapitre | modèle : *fait / reste / preuves (commande + sortie) / risques / écarts au contrat* | affirmation sans preuve |
| **G6** | Non-régression | `npm test` · `npm run labs:check` · `npm run courses:check` · `node scripts/smoke-code-lab.js` · `node scripts/sync-courses.js --check` · `npm run build` (recrée `dist/` : à lancer en connaissance de cause) ; `node STEP2_PLAN/_work/run_pseudo_fixtures.js` = 17/17 dès la Vague 0 | tout rouge |
| **G7** | Règles produit | pas d'emoji, icônes `/assets/img/ui-icons.svg`, protection des contenus (`middleware.js` et `access-control.js` synchronisés), aucune fuite de `tests`/`solution` (`leak_check.js`) | violation |
| **G8** | Tests QCM | biais de longueur (la bonne réponse n'est la plus longue que dans ≤ 40 % des cas), champ `refutations` pour chaque distracteur, vocabulaire ∈ registre | seuil dépassé |

**Ce qui est interdit** : écrire « tests passés » sans code de sortie ; déclarer un chapitre « validé » sur la foi du rapport d'un agent (le rapport de l'auteur n'est pas une preuve : on relit le **diff réel**, `git diff`/`git status`).

## 2. Vue d'ensemble

| Vague | Contenu | Cours | Chapitres | Exercices actuels | Condition d'entrée |
|---|---|---:|---:|---:|---|
| **0** | Socle technique | — | — | — | accord sur ce plan |
| **1** | **PILOTE** : `b1-linux` Ch.1 + `b1-algo` Ch.1, reconstruits | 2 | 2 | 6 (3 + 3) | Vague 0 verte |
| *(arrêt)* | **validation du propriétaire** | | | | |
| **2** | `b1-linux` (Ch.2-6), `b1-algo` (Ch.2-10), `b1-python`, `b1-droit`, `docker`, `b3-linux` | 6 | **38** | 114 | accord du propriétaire après pilote |
| **3** | autres cours, par famille (3a à 3f) | **63** + 2 modules | **382** | **1 148** (3a à 3e, catalogue) + 20 activités hors catalogue (3f) | Vague 2 acceptée |
| **4** | migration des 251 grilles `[Cas N]`, polissage UX | transversal | — | 251 grilles | Vague 3 acceptée |

Contrôle de somme : 40 chapitres (Vagues 1-2) + 382 (Vague 3) = **422** chapitres du catalogue (`server/exercises/course-config.js`) ; 120 + 1 148 = **1 268** exercices ; 6 + 63 = 69 cours du catalogue, plus `preparation-web` et `epreuves` (modules spéciaux). Les 40 chapitres des Vagues 1-2 sont exactement ceux déjà analysés en profondeur par C1-C6 (40 chapitres, 120 exercices, 322 QCM).

**Réconciliation des totaux (correction n°2 et n°3 du propriétaire, mesurée à la Vague 0).**
* **1 148 = 3a (270) + 3b (626) + 3c (36) + 3d (90) + 3e (126)**. La sous-vague 3f (`epreuves` : 8 labs ; `preparation-web` : 12 projets = **20 activités**) est **hors catalogue** (`server/exercises/` ne les contient pas) : elle s'**ajoute** et ne fait pas partie des 1 148 ni des 1 268. Total de travail réel de la Vague 3 : 1 148 exercices du catalogue + 20 activités = 1 168 unités. Avant correction, la ligne 3f portait « 20 » dans la colonne Exercices et la ligne Total affichait 1 148 sans l'expliquer : l'ambiguïté venait de là. `preparation-web` (0/12) est traité en **3f**, pas en 3a (la mention « (+1) » de 3a désigne ce même module, listé à titre de rappel).
* **422 chapitres, pas 524.** Mesuré : `node -e` sur `server/courses.js` (71 entrées) → **422** fichiers `chapitre*.html` = somme de `chapters` dans `server/exercises/course-config.js` (69 cours) ; `preparation-web` et `epreuves` n'ont aucun `chapitre*.html`. Le tableau `AUDIT_PLATFORM/courses/COURSES_INVENTORY.md` somme à **442** = 422 + 20 activités spéciales. Le « **524** » de l'étape 1 (`AUDIT_PLATFORM/01_METHODOLOGY_AND_SCOPE.md:68`, `00_EXECUTIVE_SUMMARY.md:14`) **n'est reproductible ni depuis le dépôt ni depuis l'inventaire de l'audit** : l'écart de 82 avec 442 n'est **pas expliqué** (aucun comptage du dépôt ne le produit). Le plan se fonde sur **422**.

## 3. Vague 0 — Socle

**But** : rendre la Décision 1 *exécutable* (registre + linter + terminal simulé) et permettre au pseudo-code de s'écrire comme le cours.

| Lot | Contenu (réf. `01`) | Dépend de | Acceptation |
|---|---|---|---|
| W0.1 Hygiène | `${droits:8:1}`→`:7:1` (2 fichiers) ; chaîne de progression (3 ruptures) ; `generate-code-labs.js:157` ; `languages.js` ; test `examples[0].expected ≠ test caché` ; `validateCatalogue` : starter→0 test validé | — | tests d'acceptation de `01` §7-§8 verts |
| W0.2 Moteur pseudo-code | M1-M14 (D-SI, D-ECRIRE, D-BASE) | — | `run_pseudo_fixtures.js` **17/17** ; `tests/execution-engines.test.js` et `b1-algo-lot1/2` sans régression |
| W0.3 Monaco / coloration | C1-C5 + coloriseur statique `.pseudo` + règle « jamais d'éditeur en lecture seule » | W0.2 (`pseudo-grammar.js`) | test Monarch 24/24 ; 0 `.monaco-editor` hors labs ; captures claires/sombres |
| W0.4 Registre des notions | schéma `notions.json`, intégration au générateur, champs `notions` dérivés | — | `npm run courses:check` vert |
| W0.5 Linter | extracteurs par langage, mode strict par chapitre `migrated`, exceptions datées | W0.4 | échoue sur les cas connus, 0 sur un chapitre `migrated` |
| W0.6 Terminal simulé v1 | `shell-sim` (5 commandes), test par état, liste blanche calculée | W0.4 | `lx-c1-e3/e4/e7` réussis par le moteur ; déterminisme ; refus hors liste |
| W0.7 Formats d'exercice sans code | **association, ordre, champs fermés, menus fermés** (utilisés par `lx-c1-e1/e2/e5/e6/e8/e9`) : composants + correction | W0.4 | **NON VÉRIFIÉ** que le mode `analyse` existant puisse les héberger (`code-lab.js` rend des champs texte) ; à concevoir |
| W0.8 Gabarit outillé | `scripts/course-kit.js` (gabarit de chapitre `:1045-1157`) : bloc « Avant de commencer », boîte « Exemple résolu », champ `refutations` des QCM, génération de la matrice Notion, générateur de checklist A.6 | W0.4 | rendu d'un chapitre de test conforme aux 10 critères |
| W0.9 Outillage de preuve | extension de `exercise-solutions.test.js`, `smoke-code-lab.js` (labs pseudo/shell-sim), banc de captures | W0.2, W0.6 | G2 et G4 opérationnels |

**Risques Vague 0** : (i) W0.7 est le lot le moins connu (nouveaux composants d'interface) ; (ii) M4/M5 (tableaux `[lo..hi]`, `T[i,j]`) touchent le parseur et peuvent régresser le catalogue → toutes les fixtures et tests existants sont rejoués à chaque lot ; (iii) le correctif `data-stdin` régénère beaucoup de pages (`npm run courses`) : relire le diff réel ; (iv) la migration de schéma n'est pas requise en Vague 0 (progression : **pas de table nouvelle**).
**Sortie de Vague 0** : rapport G1-G8 sur un chapitre de test + accord du propriétaire pour lancer le pilote.

## 4. Vague 1 — Pilote (arrêt obligatoire à la fin)

| Chapitre | Contenu à produire | Volume visé | Statut |
|---|---|---|---|
| **`b1-linux` Ch.1** | chapitre complet, déjà rédigé en entier dans `03` Partie B : 5 blocs de notions, carte mémo, 10 QCM réfutés, 9 exercices (3 terminal simulé, 3 saisie, 1 association, 2 texte structuré) | 1 chapitre ; 9 exercices (au lieu de 3) ; 10 QCM (au lieu de 8) | texte rédigé ; à **relire par un relecteur indépendant** puis à intégrer |
| **`b1-algo` Ch.1** | chapitre « Introduction à l'algorithmique » reconstruit en **pseudo-code seul** (notation du cours : `Écrire`, structure `Algorithme/Variable/Début/Fin`, table de trace). Actuel (`b1-algo/chapitres/chapitre1.html`) : §1 Qu'est-ce qu'un algorithme · §2 variables, identificateurs, trois structures · §3 structure séquentielle **et traduction Pascal & Python** · §4 table de trace · exercices `algo-c1-e1..e3` | 1 chapitre ; ≥ 8 exercices ; ≥ 10 QCM | **à rédiger en Vague 1** selon `03` ; cahier des charges ci-dessous |

Cahier des charges `b1-algo` Ch.1 (à confirmer avec le propriétaire, voir `05`) :
* **Retirer** la section « traduction Pascal & Python » (`chapitre1.html:124,138,169`) et la colonne « Pascal (examen écrit) » : Décision 2. Les QCM Ch.1 Q3 (Pascal/Python) sont réécrits en pseudo-code (DISC-C06).
* Ordre d'enseignement : algorithme = recette → `Écrire` seul → variable = boîte étiquetée (analogie) → `←` → table de trace. Aucune notation introduite après son usage ; **`←` et `Écrire` s'écrivent dans le chapitre comme dans le cours** (`←`, pas `<-`).
* Exercices : tous en éditeur pseudo-code (moteur après W0.2) ou saisie de trace (table de trace à compléter) ; **zéro** Python, zéro Pascal. Les 3 exercices actuels (`algo-c1-e1..e3`, `server/exercises/b1-algo.js:34,73,111`) sont réécrits dans la notation du cours.
* Particularité : `b1-algo` est un cours **écrit à la main** (HTML), pas généré (`AGENTS.md`). Le pilote l'édite à la main en suivant la structure de `03` A.3 ; sa **migration vers le générateur** est une décision du propriétaire (`05` Q5, recommandée en Vague 2).

**Critères d'acceptation du pilote** : G1-G8 verts pour les deux chapitres ; checklist A.6 14/14 par un relecteur ≠ auteur ; **captures** des deux chapitres (cours, exercice, QCM) ; compte rendu par chapitre ; mesure du **coût réel** (nombre de cycles auteur→relecteur, retouches, durée) pour calibrer les Vagues 2-3.
**Risques** : le terminal simulé du Ch.1 est une nouveauté d'infrastructure sur un chapitre **gratuit** (`free: true`, `chapitres-1-3.js:21`) ; le pseudo-code `b1-algo` repose sur 14 correctifs moteur ; l'analogie du restaurant (`03` B.15) peut être jugée trop dense : le propriétaire peut demander une variante.
**ARRÊT** : le propriétaire examine les captures et les comptes rendus et répond. **Aucune Vague 2 sans son accord.**

## 5. Vague 2 — Cours déjà analysés en profondeur (C1-C6)

> **À reprendre depuis le pilote (Vague 1, 2026-11-20), à inscrire dans les chapitres concernés :**
> - **`b1-algo` Ch.2 (division entière et reste, `DIV`/`MOD`)** : l'ancien `algo-c1-e3` « Découper une durée » (`H h M min S s`, quotient plancher, 4 tests dont les bornes 59/60/3600) a été retiré du Ch.1 (division entière non enseignée au Ch.1). Il doit être réintroduit au Ch.2 avec un **nouvel identifiant** et l'encadré « quotient plancher (`-7 DIV 4`) » ; l'ancien contrôle `-7 // 4` de `tests/chapitres1-lot3d.test.js` a été remplacé, pas déplacé.
> - **`b1-algo` Ch.2 (pourcentages)** : l'ancien `algo-c1-e2` « Repas et commandes » avec **remise en pourcentage** (total plein, remise `DIV 100`, convention « on arrondit la remise vers le bas avant de la soustraire », 3 tests : 0 %, 1 unité, 50 %) a été remplacé au Ch.1 par un total + frais fixes. La version remise est à reprendre au Ch.2 (nouvel identifiant).
> - **`b1-linux` Ch.2** : `lx-c1-e1..e3` y sont déplacés (identifiants conservés, `idChapter: 1`) ; la « convention simplifiée de l'atelier sur les chemins » est déjà insérée en section du Ch.2 ; à réécrire au gabarit V2 avec leur contrat.
> - **`b1-linux` Ch.6** : le « pas à pas `read -r` / `echo` » de l'ancien Ch.1 (test F34) est à ré-enseigner avec la lecture d'entrée.
> - **`b1-linux` — scripts Bash non enseignés (décision du propriétaire, 2026-11-22)** : les 18 ateliers historiques (`lx-c1..c6-e1..e3`) emploient des constructions (`read`, `if`, `case`, `for`, tableaux associatifs) non enseignées par les Ch.1 à 6 reconstruits (exemptés du linter par la liste bornée `legacy` dans `notions.json`, avec étiquette visible sur la page). **À faire en fin de Vague 2 (pas maintenant)** : ajouter ~2 chapitres de scripts Bash à `b1-linux` couvrant ces constructions, retirer l'exemption `legacy` et poser les alias d'identifiants dans `server/exercises/aliases.js` pour préserver la progression existante.
> - **Terminal simulé — mode « état seul » (décision du propriétaire, 2026-11-22)** : mode `stateOnly: true` (paramètre par exercice `shell-sim` dans le catalogue et `runner.js`) accepté pour les exercices d'action sur l'état du système ; la comparaison complète de console reste par défaut pour les exercices d'affichage.
> - **`b1-linux` — `lx-c2-e3` (décision du propriétaire, 2026-11-22)** : déplacé au Ch.3 (`chapter: 3`, `idChapter: 2`, identifiant inchangé pour préserver la progression, affiché en fin de chapitre après les exercices V2 avec l'étiquette d'atelier historique).
> - **Progression existante (décision du propriétaire, 2026-11-21)** : `algo-c1-e1..e3` sont **retirés** et remplacés par `algo-c1-e10..e12` ; l'ancienne progression reste en base, jamais supprimée (`server/exercises/aliases.js`) : `e1 -> e10` reportée (même tâche, preuve exécutable), `e2` et `e3` non reportées (ils reviennent au Ch.2, voir ci-dessus). Les `lx-c1-e1..e3` déplacés au Ch.2 gardent leurs identifiants (énoncés, tests et solutions identiques : seul le chapitre change) ; leur réécriture au gabarit V2 au Ch.2 recevra de **nouveaux** identifiants avec alias, par le même mécanisme, avant publication.
> - **Exception temporaire `b1-algo` Ch.1 (décision du propriétaire 3)** : page écrite à la main au gabarit V2. **Migration vers le générateur en Vague 2** (premier chantier de `b1-algo`), pour que les pages et les labs ne dérivent plus ; l'exception prend fin à cette migration.
> - **Terminal simulé (décision 5)** : machine paramétrable par exercice (`machine` : utilisateur, hôte, noyau, dossier, fichiers, `allow`, `tilde`) livrée au pilote ; `~` refusé tant que le cours ne l'a pas enseigné (`tilde: true` à poser avec la notion). **Linter étendu au terminal simulé : fait** (séance de l'exemple, `state.expectCmds`, `machine.allow`). **Reste à faire avant la Vague 3 : extension aux grilles `analyse`** (859 exercices non couverts).
> - **Générateur (décision 4)** : phrase d'introduction des exercices conditionnée au niveau réel ; régénération faite en une fois.
> - **Ordre d'affichage (propriétaire, 2026-11-21)** : `algo-c1-e10..e12` ouvrent le Ch.1 de `b1-algo` (champ facultatif `position`). À arbitrer : ces trois exercices sont de niveau n2, la progression « du plus guidé au plus autonome » n'est donc pas tenue (voir `PILOTE_RAPPORT.md` § 10.9 b).
> - **Condition d'entrée de la Vague 2 (restante)** : le bouton « Exécuter » du terminal simulé, dans son repli serveur, n'a pas la machine de l'exercice (sa sortie peut différer de celle du navigateur ; la note n'est pas touchée). À régler avant que les exercices terminal simulé se multiplient.

| Cours | Format principal (`02`) | Chapitres restants | Exercices actuels | État Décision 1 (`00` §3.3) | Chantiers spécifiques |
|---|---|---:|---:|---|---|
| `b1-linux` | Terminal simulé | 5 (Ch.2-6) | 15 | 15/18 violations | `shell-sim` étendu (`cd cp mv rm mkdir rmdir touch cat head tail ln -s find chmod chown chgrp useradd groupadd usermod`) ; chemins déplacés au Ch.2 ; scripts Bash (`read if case for`) au Ch.6 ; bug `droits:7:1` ; `pages.js:643,690` (`printf`, `declare -A`) |
| `b1-algo` | Éditeur pseudo-code | 9 (Ch.2-10) | 27 | 30/30 (notation) | base 1 unifiée (D-BASE) ; atelier Python → pseudo-code ; phrase `Si` en ligne au Ch.3 ; 31 blocs `.pseudo` colorés ; QCM Pascal/Python (12-15/61) réécrits |
| `b1-python` | Éditeur Python (Skulpt) | 6 | 18 | 7/18 | `py-c5-e3` (JSON non enseigné) ; `**kwargs`, `UnboundLocalError` promis et jamais traités (`chapitre3.html:61-62`) ; QCM 10/10 en Ch.1 gratuit contre 2/51 réfutés en Ch.2-6 payants |
| `b1-droit` | Texte structuré | 6 | 18 | 9/18 | coquille `arrrete` (`b1-droit.js:42`) ; `abrogation` absente du Ch.2 ; `pages.js:518-566` droit français post-2016 vs support ; 0/6 analogies |
| `docker` | Terminal simulé (docker) | 6 | 18 | 18/18 (`awk`, 0 commande `docker`) | **simulateur Docker** (nouveau) ; `-p`, `:ro`, `docker restart`, politiques `restart`, `USER` à enseigner avant usage (`chapitre3.js:193`, `chapitre4.js`) |
| `b3-linux` | Terminal simulé (Linux) | 6 | 18 | 18/18 | Ch.1-2 : `/sys`, états `R/S/D/Z/T`, unités `.service`, `systemctl enable`, `mdadm` à enseigner ; 3 contradictions `lx3-c5-e1/e2`, `lx3-c6-e2` ; promesse « Python 3 » du cours (`b3-linux.js:42`) à corriger |
| **Total** | | **38** | **114** | | |

**Critères d'acceptation** : pour chaque chapitre, G1-G8 ; pour le cours, matrice Notion complète sans trou (aucune notion « Évaluée » sans « Expliquée » et « Pratiquée ») ; compte rendu de cours (somme des chapitres) ; validation par le propriétaire après **chaque cours** (pas seulement en fin de vague) tant que le coût par chapitre n'est pas stabilisé.
**Risques** : (i) **simulateur Docker** = chantier neuf, non estimé (voir `01` §5) ; (ii) `b1-python`, `b1-algo` sont écrits à la main (migration vers le générateur à décider) ; (iii) cours payants : l'ajout d'exercices modifie les parcours/quotas existants ; (iv) la reconstruction de `b3-linux` suppose de ré-enseigner des notions (≥ 1 chapitre allongé) : relire les prérequis `b1-linux` → `linux` → `b3-linux` pour éviter les redites (PED-002).

## 6. Vague 3 — Autres cours, par famille

Ordre imposé par le propriétaire : **d'abord les cours classés « Non (0/18) »** (aucune violation de la Décision 1 : seul le gabarit pédagogique est à appliquer, sans nouveau moteur). Cela valide le gabarit à l'échelle avant de toucher aux cours lourdement non conformes. *(Lecture littérale de « Non (0/18) » = colonne « Violation Décision 1 ? » de `D_FORMAT_CIBLE_71_COURS.md:80` ; voir `05` Q2 si vous entendiez l'inverse.)*

| Sous-vague | Cours | Nb | Chapitres | Exercices | Nouveau moteur ? | Notes |
|---|---|---:|---:|---:|---|---|
| **3a** conformes | `b1-admin-windows`, `b1-anglais`, `b1-reseaux`, `b1-bureautique`, `b1-architecture`, `b1-fr-pro`, `b1-merise`, `b1-projet`, `b1-virtualisation`, `rd_java`, `sql`, `uml`, `b3-veille`, `b3-windows-server`, `b3-cloud-aws` (+ `preparation-web`, 0/12) | 15 (+1) | 90 | 270 | non | formats : Texte structuré / Saisie numérique / éditeur (`rd_java`, `sql`) ; `atelier.html` pollués (`b3-veille`, `b3-windows-server`) ; `[Cas N]` laissés à la Vague 4 |
| **3b** partiels, sans nouveau moteur | `b1-algebre`, `b1-stats`, `b1-cyber`, `b1-robotique`, `b1-c-cpp`, `b1-php`, `b1-sql`, `php`, `probabilites`, `droit`, `erp-si`, `ingenierie-besoin`, `masterclass-apprendre`, `RD-RO`, `Cyber securite B2`, `csharp`, `uiux`, `infographie`, `rd_winserver`, `admin-vm`, et B3 : `cloud-computing`, `devops`, `document-technique`, `etude-quantitative`, `firewall`, `agile`, `pfsense`, `anglais`, `cloud-azure`, `cryptographie`, `google-cloud`, `supervision`, `voip`, `virtualisation` | 34 | 208 | 626 | non | classés « Non (0/18) » en tête **dans** cette sous-vague : aucun ; ordre interne : du plus faible nombre de violations au plus fort (`b1-sql` 1/18 … `csharp` 16/18) ; `admin-vm` 18/18 et `rd_winserver` 18/18 : cours + exercices réécrits (SRC-003/004) |
| **3c** terminal Linux | `linux` (B2), `b3-hacking` | 2 | 12 | 36 | `shell-sim` déjà étendu (Vague 2) | `linux/pages.js:728` (`droits:8:1`) |
| **3d** simulateurs Git / IOS | `b1-git`, `b3-github` (Git) ; `b1-ccna1`, `ccna`, `b3-reseau-lan` (Cisco IOS) | 5 | 30 | 90 | **oui** : simulateur Git, simulateur IOS | `b1-git`, `b3-github` : 18/18 violations ; `ccna` conforme mais Ch.4-6 à convertir ; si IOS jugé non simulable, repli Texte structuré (`05`) |
| **3e** moteurs à construire ou à trancher | `react`, `api-rest-flask`, `b1-vb-excel`, `assembleur`, `b3-sql`, `b1-prog-web`, `b3-algo` | 7 | 42 | 126 | **décision requise** | `react` (JSX/hooks navigateur), `api-rest-flask` (Flask), `b1-vb-excel` (VBA), `assembleur` (x86/NASM), `b3-sql` (PostgreSQL vs SQLite), `b1-prog-web` (JS/HTML), `b3-algo` (Python 3 vs pseudo-code, MON-001) : **aucun** n'est engagé sans la décision du propriétaire sur le moteur (`05`) |
| **3f** modules spéciaux | `epreuves` (8 labs), `preparation-web` (12 projets) | 2 | — | 20 activités **hors catalogue** (non comptées dans les 1 148) | non | `epreuves/index.html` : 8 solutions dans le starter, notation `+10/20` en dur (EXO-010), CDN réfuté ; protection `b2` |
| **Total** | **63 cours du catalogue + 2 modules** | | **382** | **1 148** (3a à 3e) + 20 (3f, hors catalogue) | | |

**Critères d'acceptation** (par sous-vague) : G1-G8 par chapitre ; revue indépendante **par cours** ; aucun cours « Éditeur du langage » sans solution exécutée par une toolchain locale (sinon mention « non vérifié » visible dans le compte rendu) ; `npm test` vert à chaque fin de cours.
**Risques** : (i) **3d** et **3e** portent l'essentiel de l'incertitude technique ; (ii) la dépendance à Piston/Oanor persiste pour 138 exercices de code (`php`, `c`, `cpp`, `java`, `csharp`, `powershell`) : un chapitre dont les solutions ne peuvent pas être exécutées localement reste « non vérifié » ; (iii) volume : **382 chapitres** ; le coût par chapitre mesuré en Vague 1-2 conditionnera la faisabilité (voir `05` Q8) ; (iv) cohérence de filière : `b1-linux`→`linux`→`b3-linux`, `b1-sql`→`sql`→`b3-sql`, `b1-reseaux`→`ccna`, `b3-reseau-lan` (éviter doublons et trous de prérequis, PED-001/002).

## 7. Vague 4 — Dette de formatage et polissage

| Chantier | Volume | Acceptation |
|---|---|---|
| Migration des grilles `[Cas N]` à protocole machine vers des consignes lisibles seules (critère 10 du gabarit) | **251 grilles** (166 B1/B2 + 85 B3) | 0 énoncé « Cas 1, Cas 2, Cas 3 » sans contexte ; linter de consigne vert |
| `data-stdin` pollué des `atelier.html` | 25 (définition stricte) à 30 (large) | `stdin_scan2.js` → 0 |
| Polissage UX | UX-002 (contrastes AA sombre), UX-004 (`.sr-only` non défini), UX-006/007 (classes absentes de `cours.css`), UX-009 (widgets fixes superposés), UX-010/PED-015 (KaTeX `$…$` sur 14 pages non-math), UX-017 (skip-link absent sur ≥ 60 pages), `preparation-web` (UX-005) | audit axe/Lighthouse avant/après ; contrastes ≥ 4,5:1 ; captures |
| Sécurité et données (hors reconstruction de contenu) | SEC-001/002/010 (progression, FedaPay, quota IP), DATA-001 (parseur QCM 33 à 48/272), EVAL-001 (score QCM falsifiable) | décisions de sécurité par l'orchestrateur ; **niveau 4** du workflow (spécification ligne à ligne, revue `high`) |

**Note** : les constats de sécurité et d'intégrité des données (SEC-*, DATA-001, EVAL-001..003) sont **hors du périmètre « reconstruction du contenu »** mais restent actifs (`00` §3-§4) ; je les place en Vague 4 par défaut. **Si le propriétaire souhaite les traiter plus tôt, c'est une décision à prendre (`05` Q9)** : ils ne bloquent pas le pilote.

## 8. Ordre des dépendances (résumé)

`W0.4 registre` → `W0.5 linter` / `W0.6 shell-sim` / `W0.8 gabarit` → **pilote (V1)** → *validation* → `V2` (Linux étendu, Docker) → `V3a-b` (sans moteur) → `V3c-d` (terminal/Git/IOS) → `V3e` (après décisions) → `V4`.
`W0.2 moteur pseudo-code` → `W0.3 Monaco` → `b1-algo` (V1) ; `W0.7 formats sans code` → pilote et tous les cours en Texte structuré/Saisie (32 + 10 cours principaux).

## 9. Suivi d'avancement (modèle de compte rendu à utiliser en Vague 1)

```
Chapitre : <cours> Ch.<n>      Auteur : <agent>      Relecteur : <agent ≠ auteur>
Fait     : …                   Reste : …
Preuves  : G1 <commande> → <sortie>   G2 <commande> → <sortie>   G6 …   (captures : STEP3_LOG/captures/…)
Écarts au contrat : …          Risques : …          Cycles de correction : n/2
Décision du propriétaire attendue : oui/non
```
