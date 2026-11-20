# 05 — Risques et décisions du propriétaire

> Ce document liste ce que **je ne peux pas trancher à votre place** et ce qui reste **non vérifié**. Les numéros Q1-Q12 sont ceux cités dans `04_PLAN_PAR_VAGUES.md`. Pour chaque question : ma recommandation, ce qu'elle bloque, et ce qui se passe par défaut si vous ne répondez pas.
> Aucune modification du produit n'a été faite à l'étape 2 (seul `STEP2_PLAN/` a été écrit).

## 1. Décisions à prendre (par ordre d'urgence)

### Bloquent la Vague 0 / le pilote

| N° | Question | Recommandation | Bloque | Défaut si pas de réponse |
|---|---|---|---|---|
| **Q1** | Validez-vous les 5 décisions de socle de `01_SOCLE_TECHNIQUE.md` : **D-SI** (le moteur accepte `Si … Alors … Sinon …` en ligne, car 5 blocs du cours l'utilisent ; une phrase définitoire est ajoutée au Ch.3 de `b1-algo`), **D-ECRIRE** (`Écrire` est la sortie canonique ; `Afficher` reste accepté en alias), **D-BASE** (tableaux **base 1**, jamais base 0), **D-TERM** (terminal simulé développé en interne, déterministe, liste blanche calculée depuis le registre), **D-LINT** (linter strict sur chapitres `migrated`, rapport seul ailleurs) ? | oui aux cinq | Vague 0 | rien ne démarre |
| **Q2** | Dans `D_FORMAT_CIBLE_71_COURS.md`, « **Non (0/18)** » = *aucune violation* de la Décision 1 (lecture littérale). Vous avez demandé de commencer la Vague 3 « par les cours classés Non (0/18) ». Entendiez-vous bien les cours **conformes** (15 cours, sous-vague 3a), pour valider le gabarit à moindre risque ? | oui : 3a d'abord | ordre de la Vague 3 | lecture littérale (3a en premier) |
| **Q3** | Le Ch.1 de `b1-linux` est **gratuit** (`free: true`). Le pilote y introduit un **terminal simulé** et réorganise le chapitre (chemins déplacés au Ch.2, boîtes Bash au Ch.6). Acceptez-vous ce remaniement du chapitre d'appel, et la version `03` Partie B comme point de départ (l'analogie du restaurant, la mnémonique des 5 couches « Maman Nourrit Bébé Sans Arrêt ») ? | oui, à juger sur captures | pilote | pilote réalisé tel que rédigé ; vous jugez au point d'arrêt |

### Bloquent la Vague 2

| N° | Question | Recommandation | Bloque | Défaut |
|---|---|---|---|---|
| **Q5** | `b1-algo`, `b1-python`, `b1-c-cpp`, `b1-php` sont **écrits à la main** (HTML), les autres cours sont **générés** (`server/content/<cours>.js` + `npm run courses`). Faut-il **migrer** ces quatre cours vers le générateur (pages reconstruites une fois, plus de dérive possible) ou continuer l'édition à la main ? | migrer `b1-algo` et `b1-python` en Vague 2 ; `b1-c-cpp`/`b1-php` en 3b | coût de chaque chapitre de ces cours | `b1-algo` édité à la main au pilote, décision reprise après |
| **Q7** | **Simulateurs** à construire : Docker (6 chapitres, Vague 2), Git (`b1-git`, `b3-github`), Cisco IOS (`b1-ccna1`, `ccna`, `b3-reseau-lan`). Chacun est un chantier neuf **non estimé** (le pilote ne mesure que le terminal Linux). Acceptez-vous de les construire, ou d'avoir en repli un format **Texte structuré / Saisie** (commande attendue tapée dans un champ, comparaison à une liste) pour ces cours ? | Docker : construire (réutilise `shell-sim`) ; Git et IOS : décider après mesure du coût Docker | Vague 2 (docker), 3d | repli Texte structuré partout |
| **Q11** | **138 exercices** de code restent dépendants d'un fournisseur distant même après le terminal simulé (php 42, c 21, cpp 3, java 18, csharp 18, powershell 36 ; `python` 54 et `javascript` 36 s'exécutent dans le navigateur mais leur **correction** passe par le serveur, comportement hors-ligne **NON VÉRIFIÉ**). La toolchain locale existe pour Python/C/C++/PHP/JS/Bash, **pas** pour PowerShell, Java, C# (36 PowerShell ignorés silencieusement par les tests). Acceptez-vous que ces chapitres soient livrés avec la mention **« non vérifié »** (solutions non exécutées) tant qu'aucun exécutant local n'existe, ou souhaitez-vous qu'on installe les toolchains avant la Vague 3 ? | installer `pwsh`, JDK, .NET avant 3b si possible ; sinon livrer en « non vérifié » visible | G2 sur `rd_java`, `csharp`, `rd_winserver`, `admin-vm`, `b1-admin-windows` | mention « non vérifié » |

### Bloquent la Vague 3

| N° | Question | Recommandation | Bloque | Défaut |
|---|---|---|---|---|
| **Q4** | **8 cours au format ambigu** (`02_FORMATS_71_COURS.md` §3) : `b3-algo` (Python 3 vs pseudo-code ; MON-001), `b1-projet`, `b1-vb-excel` / `assembleur` (VBA, x86 : moteur ?), `react` / `api-rest-flask` (JSX, Flask : exécutables ?), `b3-sql` (PostgreSQL vs SQLite du navigateur), terminal Cisco IOS, fichiers déclaratifs (Docker Compose, YAML), `epreuves` / `b3-hacking`. Pour chacun : quel moteur, ou quel repli ? | trancher cours par cours à partir des propositions de `02` ; ne rien engager sans réponse | sous-vague 3e | aucun de ces cours n'est touché |
| **Q10** | `b3-sql` : l'exécution actuelle est **PostgreSQL via fournisseur** ; sql.js (`b1-sql`) est SQLite. Un cours B3 enseignant PostgreSQL doit-il avoir un simulateur SQLite (dialecte différent, notions perdues) ou rester sur un exécutant PostgreSQL (non local, non vérifiable hors ligne) ? Idem pour `b3-algo` : pseudo-code du moteur ou Python ? | `b3-sql` : le cours **dicte** le dialecte → exécutant PostgreSQL, « non vérifié » en local ; `b3-algo` : suivre la décision 2 (pseudo-code) *si* le cours l'enseigne ainsi, sinon rester Python | 3e | gelés |
| **Q8** | **Volume** : 382 chapitres en Vague 3 (+ 38 en Vague 2). Je ne chiffre **aucune durée** ; elle sera mesurée au pilote. Quelle règle fixe l'arrêt si le coût par chapitre dépasse vos attentes : (a) réduire la portée aux cours payants B1 ? (b) autoriser des chapitres « conformes mais non reconstruits » (linter seul, sans reprise pédagogique) ? (c) étaler sur plusieurs mois ? | décider **après** le pilote avec les mesures (cycles, retouches, durée) | début Vague 3 | pas de Vague 3 sans décision |

### Hors reconstruction mais actifs

| N° | Question | Recommandation | Défaut |
|---|---|---|---|
| **Q6** | **Définition de `data-stdin` « pollué »** : T2 (strict : valeur ≠ vide ≠ sélecteur `cas:N`) trouve **25** (7 B2 + 18 B3) ; E (large) trouve 10/24 B2 et 20/23 B3 + `b1-algo`, `b1-droit`, 5/8 labs `epreuves`. Quelle définition fait foi ? Le correctif `generate-code-labs.js:157` est le même dans les deux cas ; seul le **compte à clôturer** diffère. | définition stricte pour la porte G1, large pour l'audit Vague 4 | stricte |
| **Q9** | **Sécurité et intégrité** (SEC-001 progression falsifiable, SEC-002/010 FedaPay et quota IP, DATA-001 parseur QCM 33-48/272, EVAL-001 score QCM falsifiable, EVAL-002/003 normalisation des réponses) : ils sont **confirmés** (`00` §4) et **hors reconstruction du contenu**. Je les ai placés en Vague 4. Souhaitez-vous les traiter **avant** le pilote (en parallèle, niveau 4 du workflow, spécification ligne à ligne, revue `high`), notamment SEC-001 si des clés payantes sont déjà vendues ? | traiter **SEC-001, EVAL-001, EVAL-002/003** en parallèle de la Vague 0 (ils ne touchent pas le contenu) ; le reste en Vague 4 | Vague 4 |
| **Q12** | **Progression** : le backend existe (migrations 006/007, `/api/progress*`) ; la chaîne client est cassée en 3 endroits (`01` §8). Je recommande **aucune nouvelle table** et au plus une migration `010_*.sql` pour `first_solved_at`. `server/db.js` migre au démarrage et la production Vercel est déjà passée par deux correctifs de migration (`4524e397`, `6d7115a9`) : acceptez-vous que toute migration soit testée sur une copie de base avant fusion, avec votre feu vert explicite ? | oui | aucune migration |

> Q1 à Q3 doivent être tranchées **avant** la Vague 0 ; Q5/Q7/Q11 avant la Vague 2 ; Q4/Q8/Q10 avant la Vague 3.

## 2. Risques techniques et de méthode

| # | Risque | Gravité | Probabilité | Parade prévue | Ce qui n'est PAS couvert |
|---|---|---|---|---|---|
| R1 | Les correctifs moteur (M4 `[lo..hi]`, M5 `T[i,j]`, `Si` en ligne) régressent les 30 exercices existants de `b1-algo` | élevée | moyenne | 17 fixtures + tests `execution-engines` / `b1-algo-lot1/2` rejoués à chaque lot ; haiku sur contrat ligne à ligne, revue `high` | comportement navigateur réel (analyse statique seulement jusqu'ici) |
| R2 | Le **terminal simulé** s'écarte du vrai shell (sorties, erreurs, `uname -r`) et enseigne un faux comportement | élevée | moyenne | v1 limité à 5 commandes déterministes, sorties figées documentées ; toute commande hors liste est **refusée** (jamais devinée) ; valeur `6.1.0-18-amd64` à valider (NON VÉRIFIÉ) | écart sur options rares ; fidélité quand on dépasse 5 commandes |
| R3 | **W0.7** (formats sans code : association, ordre, champs fermés) est un **composant d'interface neuf**, le plus incertain de la Vague 0 ; il est NON VÉRIFIÉ que le mode `analyse` puisse l'héberger | élevée | moyenne | concevoir en premier lot, prototype testé avant le pilote | accessibilité clavier/lecteur d'écran des nouveaux composants |
| R4 | **Auteur et relecteur sont des modèles de la même famille** : biais communs possibles (un point faux partagé passe les deux filtres) | moyenne | moyenne | relecteur ≠ auteur ; checklist A.6 objectivée ; **relecture humaine** du pilote ; sondages de chapitres par vous | erreurs de fond propres au domaine (droit togolais, programme B1 officiel) : **seul un expert humain peut les trancher** |
| R5 | Le contenu pédagogique réécrit **contredit les supports d'origine** (PDF du formateur) ou le syllabus (`B1COM0306` hors dépôt) | moyenne | moyenne | prise en compte des sources de `cours B1 IT/` (archivées) ; écart signalé « à valider formateur » | syllabus : NON VÉRIFIABLE ; scans `old_exam/` illisibles (SRC-034) |
| R6 | Cours **payants** : ajouter ou supprimer des exercices modifie quotas, progression et clés déjà vendues | élevée | moyenne | changement d'identifiants d'exercices **interdit sans alias** ; progression existante préservée ; vérifier `user_exercise_attempts` avant de renuméroter | nombre d'utilisateurs actuels : inconnu |
| R7 | Régénération massive (`npm run courses`, `data-stdin`) = **gros diffs** difficiles à relire | moyenne | élevée | une régénération par lot, `git diff --stat` contrôlé, `courses:check` | — |
| R8 | **Dépendance Piston/Oanor** : indisponibilité, quotas, 429 ; état des clés de production inconnu | moyenne | moyenne | terminal simulé (108), exécution locale 848 + 84 ; les autres restent distants | configuration prod : NON VÉRIFIÉ |
| R9 | **Doublons de filière** : `b1-linux` → `linux` → `b3-linux`, `b1-sql` → `sql` → `b3-sql`, `b1-reseaux` → `ccna` → `b3-reseau-lan` | moyenne | élevée | registre des notions **par cours** + vue transversale ; revue de prérequis à chaque début de cours | — |
| R10 | Registre des notions : `chapter` = première introduction ; une notion introduite au mauvais chapitre rend le linter **faussement vert** | élevée | moyenne | relecture humaine du registre du pilote ; exceptions datées (expiration) | qualité du registre des 69 cours : à construire |
| R11 | **Fragilité des mnémoniques et analogies** (restaurant, « Maman Nourrit Bébé… ») : peuvent être jugées enfantines ou culturellement décalées | faible | moyenne | variante fournie sur demande ; décision au point d'arrêt | — |
| R12 | **Fuite des tests/solutions** lors de l'ajout de tests « par état » du terminal simulé | élevée | faible | `leak_check.js` en porte G7 ; `toClient()` reste la seule projection | — |
| R13 | Mise à jour du **générateur** (`course-kit.js`) : dérive possible sur 60+ cours | élevée | moyenne | `courses:check` systématique ; changements du gabarit derrière un drapeau par cours | — |

## 3. Écarts connus et chiffres non réconciliés

| Sujet | État | Où |
|---|---|---|
| Violations directes | **≈ 444 / 1 268, exact seulement hors `epreuves`** (5/8 labs de `epreuves` s'y ajoutent : ils sont hors catalogue) ; plancher (RD-RO, `b1-ccna1`, `probabilites` sont des « ≥ ») ; E annonçait 55-56 cours touchés, le recomptage donne 53 + `epreuves` ; l'écart de 2-3 cours n'est **pas** réconcilié | `00` §3.3 |
| `data-stdin` pollué | 25 (strict) contre ≈ 55 (large) : **NON TRANCHÉ** (Q6) | `00` §3.4 |
| Corruption des QCM | 33/272 (énoncé, options, bonne réponse) contre 48/272 (avec `exp`) : deux comptages valides, méthodes différentes | `00` §4.2 PED-013 |
| Masquage des exemples `[Cas N]` | ≈ 309/310 | `00` §4.1 EXO-005 |
| 46 MOYENNE + 12 FAIBLE | **non revérifiées** | `00` §1 |
| Comportement navigateur (UX, Monaco, hydratation) | **non observé** ; analyse statique | `00` §5 |
| Solutions de code (python, shell, c, php, java, csharp, powershell) | **aucune exécutée dans cette étape** ; le chiffre 9 301/9 301 vient de l'addendum A | `00` §5 |
| Effet de `vercel.json:includeFiles` sur le bundle (MON-003) | NON VÉRIFIÉ (aucun build lancé) | `00` §4.2 |
| Coût réel par chapitre | **inconnu** ; mesuré au pilote | `04` §4 |
| Efforts des simulateurs Git/Docker/IOS | **non estimés** | Q7 |

## 4. Ce que cette étape n'a pas fait (volontairement)

* aucune modification de `assets/`, `server/`, `scripts/`, `tests/`, des cours ou de `dist/` ;
* aucun commit, push, reset, clean ; aucun build ni `npm test` relancés ;
* aucun chapitre « reconstruit » en dehors du texte d'exemple de `03` Partie B, **non intégré** au produit et **non validé** (autoévaluation B.15 : l'auteur ne valide pas son propre travail) ;
* aucun agent d'écriture lancé pour la Vague 1 : elle commence seulement après votre accord.
