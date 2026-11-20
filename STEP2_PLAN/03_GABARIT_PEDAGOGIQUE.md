# 03 — Gabarit pédagogique unique + chapitre exemple (`b1-linux` Ch.1)

> Statut : PROPOSITION soumise au propriétaire. Rien n'est appliqué au produit.
> Source de vérité des faits sur le cours actuel : `server/content/b1-linux/chapitres-1-3.js` (Ch.1 = lignes 15-209).
> Règles de base : Décision 1 (le cours dicte l'exercice), Décision 2 (`b1-algo` = pseudo-code seul).
> Le schéma machine des notions (`notions.json`) et le linter sont décrits dans `01_SOCLE_TECHNIQUE.md` ; ce fichier ne fait que les référencer.

---

## Partie A — Le gabarit obligatoire

### A.1 Principe

Un chapitre n'est « livrable » que s'il passe les **10 critères** ci-dessous. Il n'y a aucun quota de longueur ni de nombre (pas de 12/12/12/12, pas de seuil de caractères) : on vérifie que chaque critère est **démontrable par une preuve**, pas que le chapitre est « assez long ».

Chaque chapitre est livré avec trois éléments (le rendu HTML reste produit par `npm run courses`) :

| Élément | Contenu | Qui le lit |
|---|---|---|
| `server/content/<cours>/…` | leçon, QCM, exercices | élève (rendu) |
| `server/content/<cours>/notions.json` (une entrée par chapitre) | notions introduites, vocabulaire exécutable (commandes/mots-clés/syntaxes) | linter, relecteur |
| `STEP3_LOG/<cours>-chN.md` (hors produit) | ce qui est fait, ce qui reste, preuves exécutées | propriétaire |

### A.2 Les 10 critères et leur vérification

Colonne « Vérif. » : **A** = automatique (linter/test, bloquant), **R** = relecteur indépendant (checklist cochée avec citation de la ligne source), **A+R** = les deux.

| # | Critère | Preuve attendue dans le chapitre | Vérif. | Échec si… |
|---|---|---|---|---|
| 1 | **Prérequis annoncés** | Bloc « Avant de commencer » : renvois explicites (`Ch.2 §3`) ou « aucun ». Chaque renvoi pointe une notion existante du registre. | A+R | un renvoi pointe une notion absente de `notions.json` ; ou un prérequis réellement utilisé n'est pas listé. |
| 2 | **Objectifs : 3 à 5 lignes** | Verbes d'action observables (« lire », « écrire », « distinguer »), chacun relié à ≥ 1 exercice ou QCM. | A+R | <3 ou >5 objectifs ; un objectif n'est évalué par aucun exercice/QCM. |
| 3 | **Notion expliquée avant usage, avec analogie** | Chaque notion de `notions.json[chap].introduces` a une section d'explication **avant** sa première occurrence dans un exemple, un QCM ou un exercice, et une analogie concrète (1 par notion non triviale). | A (ordre) + R (analogie) | une notion est utilisée avant son explication ; analogie absente, ou fausse (elle induit une erreur). |
| 4 | **Exemple résolu pas à pas** (corps de leçon) | Pour chaque notion non triviale : un bloc « Exemple résolu » en étapes numérotées avec l'état avant/après (valeurs, sortie du terminal). Les `examples` des exercices **ne comptent pas**. | R | la démonstration n'existe que dans un exercice ; une étape saute un raisonnement. |
| 5 | **Erreurs fréquentes** | ≥ 1 « Piège » par bloc de notions, formulé comme l'erreur réellement commise par un élève, avec symptôme et correction. Source de l'erreur citée (copie d'élève, enseignant, constat d'audit) ; sinon marquée « hypothèse ». | R | piège générique (« attention à ne pas se tromper ») ; pas de correction. |
| 6 | **Mnémonique/mémo** | Un moyen de retenir par bloc de notions, **réellement utile** : lien causal, repère visuel, phrase, ordre logique. Un acronyme n'est admis que s'il forme un mot ou une phrase prononçable dont les initiales correspondent aux éléments dans l'ordre. Interdit : sigle inventé sans sens. | R | « mnémonique » qui n'est qu'une définition ; acronyme impronongable. |
| 7 | **Récapitulatif** (carte mémo 1 page) | Une fiche tenant sur une page A4 imprimée : notions + 1 ligne chacune + 1 exemple minimal + les pièges. | R + capture | dépasse une page A4 ; introduit une notion non vue. |
| 8 | **QCM de compréhension, distracteurs réfutés** | L'énoncé teste un raisonnement (cas, scénario, prédiction), pas un vocabulaire ; la correction dit **pourquoi la bonne réponse est bonne ET pourquoi chaque mauvaise est fausse**. Aucune option ne contient un terme jamais enseigné. | A (champ `refutations` présent pour chaque distracteur ; termes ∈ registre) + R (la réfutation est juste) | un distracteur sans réfutation ; vocabulaire hors registre ; bonne réponse systématiquement la plus longue (biais de longueur, cf. PED-012). |
| 9 | **Exercices progressifs reliés à la matrice Notion** | Chaque exercice porte `level: guidé \| semi-guidé \| autonome` et `notions: [...]` ; la matrice du chapitre (A.4) montre pour chaque notion Introduite / Expliquée / Illustrée / Pratiquée / Évaluée. | A | une notion « Évaluée » sans « Expliquée » et « Pratiquée » ; un exercice sans notion ; pas de progression guidé → autonome pour une notion pratiquée. |
| 10 | **Consigne lisible seule** | Chaque exercice contient : *contexte* (1-2 phrases), *donnée*, *attendu*, *exemple d'entrée/sortie ou de session*, *critère de réussite*. **Interdit** : un énoncé réduit à « Cas 1, Cas 2, Cas 3 » ou « Question N ». Pas de « lisez l'entrée standard » pour un exercice qui n'est pas un programme. | A (champs obligatoires, motifs interdits) + R | un champ manque ; l'élève doit deviner le format. |

### A.3 Structure fixe d'un chapitre (ordre imposé)

1. **Avant de commencer** — prérequis (critère 1) + situation concrète (le « pourquoi »).
2. **Objectifs** (critère 2).
3. **Blocs de notions** (répétés) : explication + analogie → exemple résolu → piège → mémo (critères 3, 4, 5, 6).
4. **Pratique guidée** : exercices `guidé` du bloc, placés **juste après** le bloc, pas en fin de chapitre.
5. **Carte mémo** (critère 7).
6. **QCM de compréhension** (critère 8).
7. **Exercices `semi-guidé` puis `autonome`** (critères 9, 10).
8. **Matrice Notion du chapitre** (A.4), générée depuis `notions.json` et les métadonnées d'exercices, jamais écrite à la main en production.

### A.4 Matrice Notion

Pour chaque notion `n` du chapitre : `Introduite` (déclarée dans `notions.json`), `Expliquée` (section de leçon), `Illustrée` (exemple résolu), `Pratiquée` (≥ 1 exercice `guidé` ou `semi-guidé`), `Évaluée` (≥ 1 QCM ou exercice `autonome`).
**Règle bloquante** : `Évaluée` ⇒ `Expliquée` ∧ `Pratiquée`.
**Règle Décision 1** : toute occurrence d'une notion `n` dans un énoncé, starter, solution ou indice d'un chapitre `k` exige `chapitre_introduction(n) ≤ k`.

### A.5 Contrat d'un exercice (champs obligatoires)

```yaml
id: lx-c1-e4                  # <prefixe>-c<chap>-e<n>
level: semi-guidé             # guidé | semi-guidé | autonome
notions: [echo]               # ∈ notions.json, chapitre d'introduction <= chap
format: terminal-simule       # un des 6 formats autorisés (02_FORMATS_71_COURS.md)
context: "…"                  # 1-2 phrases
given: "…"                    # état de départ (système de fichiers, valeurs)
expected: "…"                 # ce que l'élève doit produire
example: "…"                  # une session/entrée-sortie COMPLÈTE d'un cas voisin (jamais le cas évalué)
success: "…"                  # critère observable
allowed_vocab: [echo]         # terminal simulé : liste blanche des commandes enseignées
hints: ["…", "…"]             # 2-3 indices gradués, sans la solution
solution: "…"                 # exécutée en CI par le moteur ; jamais envoyée au navigateur
tests: [...]                  # cachés ; jamais envoyés au navigateur
```

### A.6 Checklist du relecteur indépendant (à copier dans chaque compte rendu)

Le relecteur n'est **jamais** l'auteur. Pour chaque ligne : cocher, citer `fichier:ligne`, ou noter l'écart.

```
[ ] 1  Prérequis : chaque renvoi existe (citer 2 renvois vérifiés)
[ ] 2  3 à 5 objectifs ; chacun relié à un exercice/QCM (tableau objectif→item)
[ ] 3a Aucune notion utilisée avant son explication (rapport du linter joint)
[ ] 3b Une analogie par notion non triviale ; aucune n'induit une erreur (citer la plus fragile)
[ ] 4  Un exemple résolu pas à pas par notion non triviale, dans le corps de leçon
[ ] 5  Pièges réels, avec symptôme + correction ; source citée ou « hypothèse »
[ ] 6  Mémos utiles (aucun sigle sans sens)
[ ] 7  Carte mémo ≤ 1 page A4 (capture jointe)
[ ] 8  Chaque distracteur réfuté ; aucun terme hors registre ; test de longueur OK
[ ] 9  Matrice Notion : aucune ligne « Évaluée » sans « Expliquée » et « Pratiquée »
[ ] 10 Chaque consigne lisible seule (relire 3 consignes SANS regarder le reste)
[ ] V1 Linter « le cours dicte l'exercice » = 0 violation (sortie jointe)
[ ] V2 Chaque solution exécutée par le moteur/terminal simulé = réussite (sortie jointe)
[ ] V3 Captures : page de cours, page d'exercice, page de QCM (fichiers joints)
```

### A.7 Ce que le gabarit n'impose pas (volontairement)

Pas de nombre fixe d'exercices ni de QCM, pas de longueur minimale. Le propriétaire veut « beaucoup d'exercices et de QCM » : la cible indicative du plan (`04_PLAN_PAR_VAGUES.md`) est **≥ 8 exercices et ≥ 10 QCM par chapitre**, objectif de volume et non critère de validation : un chapitre à 6 exercices qui satisfait les 10 critères est livrable ; un chapitre à 12 qui en viole un ne l'est pas.

---

## Partie B — Chapitre exemple rédigé en entier : `b1-linux` Chapitre 1

> **Contenu pilote proposé pour la Vague 1.** Il remplace `chapitres-1-3.js:15-209` et les exercices `lx-c1-e1..e3` (`server/exercises/b1-linux.js:23-176`).
> Les faits (dates, licences, couches) sont ceux du cours actuel (`chapitres-1-3.js:62-124`, qui cite FSF, GPL v1, manuel AT&T 1983). Je n'ai ajouté aucune date nouvelle. Les sorties de commandes sont celles du **terminal simulé** (déterministe) : `uname -r` → `6.1.0-18-amd64` est un choix de simulation cohérent avec Debian 12 (Ch.4), **NON VÉRIFIÉ** contre une machine réelle.

### B.0 Décisions de réorganisation (à valider par le propriétaire — `05_RISQUES_ET_QUESTIONS.md`)

| Contenu actuel dans Ch.1 | Problème (preuve) | Décision |
|---|---|---|
| § « Se repérer dans l'arborescence : chemins… » (`chapitres-1-3.js:131-132`) + `lx-c1-e1`, `lx-c1-e2` | chemins absolus/relatifs et répertoires standard sont l'objet du **Ch.2** (`chapitres-1-3.js:234-262`) ; les exercices sont en Bash avec `if`, `case`, `while read`, `for ((`, tableaux (`server/exercises/b1-linux.js:60,105,106,154-173`), jamais enseignés avant le Ch.6 | **déplacé au Ch.2**. Le Ch.1 ne manipule aucun chemin. |
| § « Convention simplifiée… `//etc` » (`chapitres-1-3.js:135-141`) | rustine qui justifie un exercice | **supprimée**. |
| § « structure minimale d'un script Bash » + `<details>` conditions/boucles/tableaux (`chapitres-1-3.js:144-145`) | structures du Ch.6 cachées dans le Ch.1 | **déplacé au Ch.6** ; le Ch.1 n'écrit aucun script. |
| 3 exercices Bash (`lx-c1-e1..e3`) | Décision 1 violée (ci-dessus) | **remplacés** par 9 exercices dont 3 en terminal simulé borné à 5 commandes. |
| QCM 8/8 de récitation, 0/8 réfutation (`chapitres-1-3.js:149-158`) | audit C1 | **réécrits** (B.9). |
| Nouvelle notion : premier contact avec le terminal (`whoami`, `pwd`, `echo`, `uname`, `ls`) | absente du Ch.1 actuel ; nécessaire pour une pratique sans violer la Décision 1 | **ajoutée, expliquée avant usage** (bloc 5). `pwd` et `ls` seront re-développés aux Ch.2-3 (« Introduites » Ch.1, « Pratiquées » plus tard). |

### B.1 Avant de commencer

**Prérequis** : aucun. C'est le premier chapitre ; on suppose seulement que vous savez utiliser un ordinateur (ouvrir un fichier, un navigateur).
**Suite** : le Ch.2 (arborescence) réutilise `pwd` et `ls` vus ici.

**Situation.** Lundi, vous arrivez en stage. On vous donne un ordinateur et on vous dit : « La plupart de nos serveurs tournent sous Linux. » Avant de taper la moindre commande, vous devez comprendre trois choses : *qu'est-ce que Linux exactement*, *pourquoi on peut l'utiliser librement*, et *que se passe-t-il quand on tape une commande*.

### B.2 Objectifs

À la fin du chapitre, vous saurez :

1. **expliquer** le rôle d'un système d'exploitation avec vos propres mots ;
2. **placer** 1969, 1973, 1984, 1991 sur une frise et dire qui a fait quoi ;
3. **distinguer** les quatre libertés du logiciel libre et **choisir** entre GPL et BSD sur un cas concret ;
4. **ordonner** les cinq couches d'un système (matériel → noyau → bibliothèques → shell → applications) ;
5. **taper** cinq commandes de découverte (`whoami`, `pwd`, `echo`, `uname`, `ls`) et lire leur résultat.

### B.3 Bloc 1 — À quoi sert un système d'exploitation

**Explication.** Un ordinateur, c'est du matériel (processeur, mémoire, disque, clavier) et des programmes (navigateur, traitement de texte). Entre les deux, il faut un **système d'exploitation** (OS) : un ensemble de programmes qui **partage** le matériel entre tous les programmes et **protège** chacun des autres. Windows, macOS et Linux sont trois systèmes d'exploitation.

**Analogie — le restaurant.** Les clients (vos programmes) veulent manger. Ils ne vont pas eux-mêmes en cuisine : ils passent par un serveur, qui transmet au chef, qui seul utilise les fourneaux (le matériel). Si chaque client entrait en cuisine, ce serait le chaos : l'un utiliserait un fourneau déjà pris, l'autre goûterait le plat d'un voisin. L'OS joue le rôle de l'organisation du restaurant : il décide **qui** utilise **quoi** et **quand**.

| Ce que fait l'OS | Dans le restaurant | Exemple sur votre machine |
|---|---|---|
| partage la mémoire | chaque client a sa table | deux programmes tournent sans s'écraser |
| gère les périphériques | un seul chef pour les fourneaux | l'imprimante est utilisée à tour de rôle |
| range les données | le garde-manger étiqueté | un fichier a un nom, un emplacement, des droits |
| partage le processeur | le chef prépare plusieurs plats en alternant | vous écoutez de la musique en écrivant |
| protège | le personnel n'entre pas dans la caisse | chaque utilisateur n'accède qu'à ses fichiers |

**Exemple résolu — « j'ouvre un fichier ».**
1. Vous double-cliquez sur `rapport.txt` : l'**application** (l'éditeur) demande « donne-moi le contenu de ce fichier » ;
2. l'application **ne lit pas le disque elle-même** : elle envoie la demande au système ;
3. le système vérifie que **vous** avez le droit de lire ce fichier ;
4. il demande au disque (le matériel) de lire les bonnes cases ;
5. il rend le texte à l'éditeur, qui l'affiche.
Retenez : *une application ne parle jamais directement au matériel.*

**Piège — « Windows, c'est l'ordinateur ».** Symptôme : « j'ai changé d'ordinateur, donc de système ». Correction : l'ordinateur (matériel) et l'OS sont deux choses séparées ; un même PC peut faire tourner Windows **ou** Linux. *(Source : hypothèse du rédacteur, à confronter à des copies d'élèves.)*

**Mémo.** *« L'OS ne cuisine pas, il organise la cuisine. »* Si on vous demande « à quoi sert l'OS ? », répondez : « à partager et protéger le matériel ».

### B.4 Bloc 2 — D'UNIX à Linux : une histoire en quatre dates

**Explication.** Linux ne vient pas de nulle part. On retient **quatre dates** ; les autres servent à situer :

| Date | Événement | À retenir |
|---|---|---|
| **1969** | UNIX naît aux laboratoires Bell (AT&T), écrit par Ken Thompson et Dennis Ritchie, en assembleur | le point de départ |
| **1973** | UNIX est réécrit en langage **C** | écrit dans un langage de haut niveau, il peut être porté sur d'autres machines |
| **1984** | Richard Stallman lance le projet **GNU** (« Gnu is not Unix ») : un système entièrement libre | les **outils** libres |
| **1991** | Linus Torvalds, étudiant finlandais, crée le **noyau Linux** | la **pièce manquante** |

Pour situer : 1974 (branche BSD à Berkeley), 1983 (manuel UNIX System V), 1985 (la FSF), 1989 (première GPL), 1992 (le noyau Linux passe sous GPL) — `chapitres-1-3.js:62-75`.

**Analogie — la voiture.** Le projet GNU a fabriqué **tout sauf le moteur** : carrosserie, volant, tableau de bord (les outils, le compilateur `gcc`, le shell `bash`). Linus Torvalds a fabriqué **le moteur** (le noyau). Mis ensemble : une voiture complète, **GNU/Linux**. Le nom « Linux » seul désigne le moteur.

**Exemple résolu — « qui a fait quoi ? »** Question : « Qui a écrit le noyau Linux ? »
1. Je repère le mot clé : *noyau* = le moteur ;
2. le moteur, c'est 1991 (1984 est GNU, les outils) ;
3. 1991 → Torvalds. Réponse : Linus Torvalds, 1991.
Contre-épreuve : si la réponse était Stallman, ce serait 1984 et le projet GNU (les outils), pas le noyau.

**Piège — « Linux = UNIX ».** Symptôme : « Linux a été créé en 1969 ». Correction : UNIX est de 1969 ; Linux est de 1991 et **s'en inspire** (son nom vient de « Linus » + « UNIX », `chapitres-1-3.js:73-74`).

**Mémo des dates.**
- **1969 → la Lune** (Apollo 11, juillet 1969) : repère de *date*, sans lien causal avec UNIX.
- **1984 → le roman d'Orwell** : « Big Brother surveille tout » ↔ GNU veut des logiciels que **personne ne contrôle**.
- **1991 puis 1992** : *d'abord le moteur, ensuite la licence* — le noyau (1991) existe avant de passer sous GPL (1992).
- **1973 → « C » comme « Changer de machine »** : UNIX peut changer de machine parce qu'il est écrit en C.

### B.5 Bloc 3 — Logiciel libre et licences : GPL contre BSD

**Explication.** Un logiciel est **libre** quand il donne **quatre libertés**, numérotées de 0 à 3 :

| N° | Liberté | Question qu'elle règle |
|---|---|---|
| 0 | **utiliser** le logiciel, pour n'importe quel usage | « ai-je le droit de m'en servir ? » |
| 1 | **étudier** son fonctionnement et l'adapter (donc accéder au code source) | « puis-je voir comment il marche ? » |
| 2 | **redistribuer** des copies | « puis-je le donner à mon voisin ? » |
| 3 | **améliorer** le programme et diffuser ses améliorations | « puis-je le modifier et partager ma version ? » |

La **GPL** ajoute une condition : le **copyleft**. Si vous redistribuez le logiciel, modifié ou non, vous devez le faire **sous les mêmes conditions**. Une licence **BSD** n'impose pas cette condition : on peut en tirer une version propriétaire (dont le code reste fermé).

**Analogie — la recette de famille.** *GPL* : on vous confie la recette de la famille, vous pouvez la modifier, mais **si vous la partagez, vous devez aussi partager vos modifications** (la recette reste ouverte pour tous). *BSD* : on vous confie la recette, vous faites ce que vous voulez, **y compris la garder secrète** dans votre restaurant.

**Exemple résolu — « quelle liberté est violée ? »** Cas : *une société vend un logiciel sans fournir son code source ; on vous interdit d'y regarder.*
1. Ce qui est interdit : **voir le code** ;
2. voir le code = étudier le fonctionnement = **liberté 1** ;
3. Conclusion : la liberté 1 est violée, donc ce logiciel n'est pas libre.
Autre cas : *« la licence m'interdit de donner une copie à un collègue »* → donner une copie = redistribuer = **liberté 2**.

**Piège — « libre = gratuit ».** Symptôme : « c'est payant, donc ce n'est pas libre ». Correction : *libre* se définit par les libertés (comme dans « liberté de parole »), pas par le prix (pas comme dans « bière gratuite »). Un logiciel libre peut se vendre ; un logiciel gratuit peut ne pas être libre (`chapitres-1-3.js:105-108`).

**Mémo des libertés.** Elles se suivent comme un **escalier** : *utiliser → étudier → partager → améliorer*. Et le numéro 0 n'est pas un hasard : **sans pouvoir utiliser (0), les trois autres n'ont pas d'objet**. Pour ne pas les décaler : « la première liberté s'appelle zéro ».

### B.6 Bloc 4 — Distributions et couches d'un système

**Explication.** Le noyau seul ne suffit pas : il faut des outils, des commandes, des applications. Une **distribution** assemble tout cela en un système complet et installable. Exemples : **Debian** (Ubuntu en dérive), **Red Hat Enterprise Linux**, **Slackware**, **openSUSE**. On installera Debian au Ch.4.

Un système UNIX s'organise en **cinq couches**, du bas vers le haut :

```
5  applications et commandes de l'utilisateur
4  shell            lit ce que vous tapez, lance le programme demandé
3  bibliothèques    (glibc…) formulent les demandes pour le noyau
2  noyau (kernel)   gère mémoire, processeur, périphériques, fichiers
1  matériel         processeur, RAM, disques, cartes réseau
```

**Analogie — le restaurant (suite).** Client = **application**, serveur = **shell**, carnet de commandes normalisé = **bibliothèques**, chef = **noyau**, fourneaux = **matériel**. Une demande descend les couches comme une commande passe de la salle à la cuisine, puis la réponse remonte.

**Exemple résolu — « je tape `ls` ».**
1. Vous tapez `ls` + Entrée : c'est le **shell** (couche 4) qui lit la ligne ;
2. le shell trouve le programme `ls` et le lance ;
3. `ls` demande « donne-moi la liste des fichiers » via les **bibliothèques** (couche 3) ;
4. le **noyau** (couche 2) lit le disque ;
5. le **matériel** (couche 1) fournit les données ; la liste remonte et s'affiche.
La demande descend, la réponse remonte.

**Piège — « le shell, c'est le noyau ».** Symptôme : « le shell gère la mémoire ». Correction : le shell **transmet** les demandes ; seul le **noyau** gère mémoire, processeur et périphériques. On peut remplacer `bash` par un autre shell sans changer le noyau.

**Mémo des couches (bas → haut).** **M**atériel, **N**oyau, **B**ibliothèques, **S**hell, **A**pplications → la phrase **« Maman Nourrit Bébé Sans Arrêt »** donne M-N-B-S-A dans l'ordre. *(Phrase prononçable, initiales dans l'ordre : mnémonique valide ; alternative à tester auprès d'élèves adultes.)*

### B.7 Bloc 5 — Premier contact avec le terminal *(notion nouvelle : introduite ici, avant tout usage)*

**Explication.** Le **terminal** est une fenêtre où l'on tape des commandes au **shell**. Voici son aspect :

```
awa@debian:~$ _
```

Lisez-le de gauche à droite : `awa` = **qui vous êtes** (l'utilisateur), `@`, `debian` = **le nom de la machine**, `:~` = **où vous êtes** (le tilde `~` désigne votre dossier personnel, « votre maison » ; le Ch.2 le détaille), `$` = **le shell attend votre commande**. (Pour l'administrateur, le prompt finit par `#`.) On tape, puis on appuie sur **Entrée**.

Cinq commandes de découverte :

| Commande | Ce qu'elle fait | Résultat dans le terminal simulé |
|---|---|---|
| `whoami` | affiche **qui vous êtes** | `awa` |
| `pwd` | affiche **où vous êtes** (« print working directory ») | `/home/awa` |
| `echo texte` | **répète** le texte qui suit | `echo Bonjour Linux` → `Bonjour Linux` |
| `uname` | affiche le nom du **système** | `Linux` |
| `uname -r` | affiche la **version du noyau** (`-r` = « release » : une *option*, qui modifie le comportement de la commande) | `6.1.0-18-amd64` |
| `ls` | **liste** le contenu du dossier où vous êtes | `cours  notes.txt  photos` |

**Analogie — le plan du centre commercial.** `pwd` = le point rouge « **vous êtes ici** » ; `ls` = la liste des boutiques de cet étage ; `whoami` = votre badge à l'entrée.

**Exemple résolu — « où suis-je et qu'y a-t-il ? »**
1. Je tape `pwd` → `/home/awa` : je suis dans mon dossier personnel ;
2. je tape `ls` → `cours  notes.txt  photos` : trois éléments ;
3. `ls` **n'a pas déplacé** ma position : `pwd` donnerait encore `/home/awa`.

**Piège — majuscule ou faute de frappe.** Symptôme : `Pwd` → le shell répond que la commande est introuvable (Linux distingue majuscules et minuscules). Correction : relire lettre par lettre ; les commandes de ce chapitre sont en minuscules. *(Message exact du simulateur : à définir à l'implémentation, NON VÉRIFIÉ.)*

**Piège — l'espace manquant.** Symptôme : `uname-r` → commande introuvable. Correction : un **espace** sépare la commande de son option.

**Mémo.** *« Qui, Où, Quoi : whoami, pwd, ls. »* Trois questions qu'on se pose en arrivant sur une machine inconnue, dans cet ordre.

### B.8 Carte mémo (1 page)

| Notion | En une ligne | Exemple minimal |
|---|---|---|
| Système d'exploitation | partage et protège le matériel | l'éditeur demande au système de lire un fichier |
| 4 dates | 1969 UNIX · 1973 réécrit en C · 1984 GNU · 1991 noyau Linux | Torvalds = noyau, Stallman = GNU |
| 4 libertés | 0 utiliser · 1 étudier · 2 redistribuer · 3 améliorer | pas de code source → liberté 1 violée |
| GPL / BSD | GPL = copyleft ; BSD = versions propriétaires possibles | recette partagée vs recette gardée |
| Distribution | noyau + outils + applications | Debian, RHEL, Slackware, openSUSE |
| 5 couches | M-N-B-S-A : matériel, noyau, bibliothèques, shell, applications | `ls` descend puis remonte |
| Terminal | `whoami` qui · `pwd` où · `ls` quoi · `echo` répète · `uname -r` noyau | `awa@debian:~$` |
| Pièges | Linux ≠ UNIX · libre ≠ gratuit · shell ≠ noyau · majuscules en commande | |

### B.9 QCM de compréhension (10)

Chaque réponse est suivie de la **réfutation de chaque mauvaise option**. **Version rééquilibrée** (correction n°1 du propriétaire) : la version initiale échouait à la porte G8 (bonne réponse seule plus longue dans 9/10 questions, lettre B dans 8/10). La source machine est `STEP2_PLAN/_work/pilot_b1_linux_ch1_qcm.json` ; le contrôle est exécuté par script (`node scripts/check-qcm-quality.js STEP2_PLAN/_work/pilot_b1_linux_ch1_qcm.json`), pas à l'œil. Résultat mesuré par le script : bonne réponse seule plus longue dans 2/10 questions, seule plus courte dans 1/10, répartition A/B/C/D = 3/2/3/2 (porte G8 : OK, code de sortie 0).

**Q1.** Une application a besoin de lire un fichier sur le disque. Que se passe-t-il ?
- A. L'application lit directement les cases du disque, sans intermédiaire.
- B. Le processeur lit le disque puis envoie le contenu directement au clavier.
- C. L'application demande au système, qui contrôle les droits puis lit le disque.
- D. Le shell lit le fichier à la place du noyau puis le rend à l'application.

→ **C.** *A est faux* : une application ne parle jamais directement au matériel (bloc 1, étape 2). *B est faux* : le processeur exécute des instructions ; il n'est pas l'intermédiaire entre le disque et le clavier. *D est faux* : le shell lit les commandes tapées ; c'est le noyau qui lit le disque (bloc 4).

**Q2.** Pourquoi dit-on que l'OS « protège » les utilisateurs ?
- A. Il empêche chaque utilisateur d'ouvrir les fichiers des autres sans permission.
- B. Il détecte et supprime tous les virus présents sur la machine à chaque démarrage.
- C. Il rend l'ordinateur plus rapide en limitant le nombre de programmes lancés.
- D. Il chiffre l'ensemble des données du disque dès l'allumage de l'ordinateur.

→ **A.** *B est faux* : supprimer des virus est le rôle d'un antivirus, un programme parmi d'autres. *C est faux* : la vitesse dépend du matériel et des programmes ; protéger n'est pas accélérer. *D est faux* : le chiffrement est une option, pas le rôle de base de l'OS.

**Q3.** Un journaliste écrit : « Linux a été inventé par Richard Stallman en 1984. » Quelle est la correction exacte ?
- A. Linux a été créé par Linus Torvalds en 1969, à partir du système UNIX.
- B. Linux a été créé par Ken Thompson en 1973, dans le langage C moderne.
- C. Linux a été créé par Richard Stallman en 1991, sous licence GPL.
- D. Le noyau Linux est de Torvalds (1991) ; Stallman a lancé GNU en 1984.

→ **D.** *A est faux* : 1969 est la naissance d'UNIX, pas de Linux. *B est faux* : Thompson a créé UNIX (1969) ; 1973 est sa réécriture en C. *C est faux* : la date 1991 est la bonne, mais l'auteur du noyau est Torvalds ; Stallman a lancé GNU, les outils.

**Q4.** Pourquoi la réécriture d'UNIX en langage C (1973) est-elle importante ?
- A. Elle rend UNIX gratuit pour toutes les universités qui veulent l'utiliser.
- B. Un programme en C s'adapte à d'autres machines : UNIX peut être porté ailleurs.
- C. Elle crée la licence GPL qui protège les logiciels écrits en langage C.
- D. Elle remplace l'assembleur par le shell comme langage d'écriture du système.

→ **B.** *A est faux* : la gratuité n'a rien à voir avec le langage d'écriture. *C est faux* : la GPL date de 1989 (bloc 2). *D est faux* : le shell n'est pas un langage d'écriture du système, c'est la couche qui lit les commandes.

**Q5.** Une société prend un logiciel libre, le modifie et le vend sans donner le code source. Quelle liberté est violée ?
- A. La liberté 1 (étudier et adapter), car l'accès au code source est refusé.
- B. La liberté 0 (utiliser), car l'acheteur ne peut plus lancer le programme.
- C. La liberté 2 (redistribuer), car la société interdit de donner des copies.
- D. Aucune : un logiciel libre ne peut jamais être vendu, le cas est donc impossible.

→ **A.** *B est faux* : l'usage n'est pas empêché dans ce cas ; l'acheteur peut toujours lancer le programme. *C est faux* : ce n'est pas la copie qui est interdite dans ce cas, c'est l'accès au code. *D est faux* : « libre » n'interdit pas de vendre (piège « libre = gratuit »).

**Q6.** Quelle est la différence concrète entre GPL et BSD ?
- A. La GPL est payante alors que la BSD s'obtient gratuitement sur Internet.
- B. La BSD interdit toute modification du code alors que la GPL l'autorise.
- C. La GPL interdit l'usage commercial alors que la BSD l'autorise librement.
- D. La BSD permet une version fermée ; la GPL impose les mêmes conditions.

→ **D.** *A est faux* : le prix n'est pas le critère ; les deux licences s'obtiennent gratuitement. *B est faux* : la BSD autorise la modification, elle est plus permissive que la GPL. *C est faux* : la GPL n'interdit pas le commerce ; elle impose de redistribuer sous les mêmes conditions.

**Q7.** Pourquoi la liberté « utiliser » porte-t-elle le numéro 0 ?
- A. Parce que c'est la moins importante des quatre libertés du logiciel libre.
- B. Parce que la GPL ne garantit que trois libertés, numérotées de 1 à 3.
- C. Parce que sans la liberté d'utiliser, les trois autres n'ont pas d'objet.
- D. Par simple hasard de numérotation, sans signification particulière.

→ **C.** *A est faux* : c'est la condition des trois autres, donc la plus fondamentale. *B est faux* : il y a quatre libertés, de 0 à 3. *D est faux* : le numéro 0 traduit que c'est la base (mémo du bloc 3).

**Q8.** On tape `ls` + Entrée. Dans quel ordre les couches interviennent-elles ?
- A. Noyau, puis shell, puis matériel, puis application.
- B. Shell, bibliothèques, noyau, matériel ; puis le résultat remonte.
- C. Matériel, noyau, shell : la commande part du disque vers l'écran.
- D. Application, matériel, noyau ; le shell n'intervient qu'à la fin.

→ **B.** *A est faux* : le shell lit la commande avant le noyau. *C est faux* : le matériel n'initie jamais une commande, et cet ordre ignore les bibliothèques. *D est faux* : une application ne s'adresse jamais directement au matériel (bloc 1).

**Q9.** Vous voulez savoir dans quel dossier vous vous trouvez. Quelle commande tapez-vous ?
- A. `whoami`, qui affiche le nom de l'utilisateur connecté
- B. `uname -r`, qui affiche la version du noyau installé
- C. `pwd`, qui affiche le dossier où vous vous trouvez
- D. `echo`, qui répète le texte tapé après la commande

→ **C.** *A est faux* : `whoami` dit qui vous êtes, pas où vous êtes. *B est faux* : `uname -r` donne la version du noyau. *D est faux* : `echo` répète du texte ; il ne sait rien de votre position.

**Q10.** Vous tapez `uname-r` (sans espace). Que se passe-t-il, et pourquoi ?
- A. Le shell cherche une commande nommée `uname-r`, ne la trouve pas et signale une erreur.
- B. La version du noyau s'affiche, car l'espace entre la commande et l'option est facultatif.
- C. Le shell affiche `Linux`, comme si l'option `-r` était simplement ignorée par la commande.
- D. Le noyau redémarre pour prendre en compte la commande mal formée que vous avez tapée.

→ **A.** *B est faux* : l'espace sépare la commande de son option ; sans lui, c'est un autre mot. *C est faux* : `Linux` est la sortie de `uname` seul, ce qui n'est pas ce qui a été tapé. *D est faux* : une faute de frappe ne touche pas au noyau ; le shell signale l'erreur.

### B.10 Exercices (9) — du guidé à l'autonome

Les exercices `terminal simulé` utilisent le moteur décrit en `01_SOCLE_TECHNIQUE.md` ; leur liste blanche est **uniquement** `{whoami, pwd, echo, uname, ls}` (+ l'option `-r` de `uname`).
**Machine simulée** : utilisateur `awa`, machine `debian`, dossier personnel `/home/awa` contenant `cours/`, `notes.txt`, `photos/`.

---
**lx-c1-e1 — Remettre la frise en ordre** · *guidé* · **saisie numérique** · notion : dates UNIX/Linux
- **Contexte.** Un stagiaire a noté quatre événements dans le désordre.
- **Donnée.** (a) Linus Torvalds crée le noyau Linux ; (b) UNIX est réécrit en C ; (c) Stallman lance le projet GNU ; (d) UNIX naît aux laboratoires Bell.
- **Attendu.** Saisissez les **quatre années** dans l'ordre chronologique, séparées par des espaces.
- **Exemple.** Pour (a) l'an 2000 et (b) l'an 1990, on saisirait `1990 2000`.
- **Réussite.** `1969 1973 1984 1991`.
- **Indices.** 1) « naît » = le tout début ; 2) le moteur (noyau) vient **après** les outils (GNU).

---
**lx-c1-e2 — Qui a fait quoi ?** · *guidé* · **QCM d'association** · notions : UNIX, GNU, noyau Linux
- **Contexte.** Compléter le tableau d'équipe d'un musée virtuel.
- **Donnée.** Personnes : Thompson et Ritchie · Stallman · Torvalds. Réalisations : projet GNU (outils libres) · noyau Linux · UNIX (1969) · le langage Python *(distracteur volontaire)*.
- **Attendu.** Associer chaque personne à sa réalisation.
- **Exemple.** « Marie Curie ↔ radioactivité » : on relie une personne à *sa* réalisation, une seule.
- **Réussite.** Thompson et Ritchie ↔ UNIX ; Stallman ↔ GNU ; Torvalds ↔ noyau Linux ; Python reste non associé.

---
**lx-c1-e3 — Terminal : qui suis-je, où suis-je ?** · *guidé* · **terminal simulé** · notions : terminal, `whoami`, `pwd`
- **Contexte.** Vous venez d'ouvrir un terminal sur une machine du stage.
- **Donnée.** Le prompt `awa@debian:~$` est affiché.
- **Attendu.** Tapez `whoami`, puis `pwd`. Après chaque commande, une consigne dit quoi faire ensuite.
- **Exemple.** Sur une autre machine, avec l'utilisateur `tom`, `whoami` afficherait `tom`.
- **Réussite.** Les deux commandes sont tapées, sorties `awa` puis `/home/awa`.
- **Vocabulaire autorisé.** `whoami`, `pwd`.

---
**lx-c1-e4 — Terminal : dire bonjour à Linux** · *semi-guidé* · **terminal simulé** · notion : `echo`
- **Contexte.** Le chef d'équipe veut voir un message sur l'écran de test.
- **Donnée.** Terminal vide, prompt `awa@debian:~$`.
- **Attendu.** Affichez exactement `Bonjour Linux` avec une seule commande.
- **Exemple.** `echo Salut` affiche `Salut`.
- **Réussite.** La sortie est `Bonjour Linux`. Une commande hors liste blanche est refusée avec un message d'aide (« commande non vue dans ce cours »).
- **Indices.** 1) La commande qui *répète* ; 2) le texte vient après un espace.

---
**lx-c1-e5 — Quelle liberté est en jeu ?** · *semi-guidé* · **saisie numérique** · notion : libertés 0 à 3
- **Contexte.** Quatre situations tirées de licences réelles ou imaginaires.
- **Donnée.** (a) « Interdit d'installer sur plus d'un ordinateur. » (b) « Le code source est secret. » (c) « Interdit de donner une copie à un ami. » (d) « Interdit d'améliorer le programme et de partager l'amélioration. »
- **Attendu.** Pour chaque situation, saisissez le **numéro** de la liberté violée (0, 1, 2 ou 3), séparés par des espaces.
- **Exemple.** Pour « Interdit de lancer le programme le week-end », la réponse est `0` (utiliser).
- **Réussite.** `0 1 2 3`.
- **Indice.** Pour chaque cas : « quel verbe est interdit — utiliser, étudier, redistribuer, améliorer ? »

---
**lx-c1-e6 — GPL ou BSD ? Choisir** · *semi-guidé* · **texte structuré (champs fermés)** · notions : GPL, BSD, copyleft
- **Contexte.** Une startup veut publier son logiciel : « Tout le monde doit pouvoir l'améliorer, **mais personne ne doit pouvoir en faire une version fermée.** »
- **Donnée.** Deux licences : GPL, BSD.
- **Attendu.** Remplissez deux champs : `licence` (GPL ou BSD) et `copyleft` (oui/non).
- **Exemple.** Pour « n'importe qui, y compris une entreprise concurrente, peut en faire un produit fermé » : `licence=BSD`, `copyleft=non`.
- **Réussite.** `licence=GPL`, `copyleft=oui`.

---
**lx-c1-e7 — Terminal : fiche d'une machine inconnue** · *autonome* · **terminal simulé + saisie** · notions : `whoami`, `pwd`, `uname`, `ls`
- **Contexte.** Vous arrivez sur un serveur inconnu et devez remplir une fiche d'identité avant toute action.
- **Donnée.** Terminal prêt, fiche à 4 champs.
- **Attendu.** Utilisez les commandes de découverte pour renseigner : `utilisateur`, `dossier courant`, `noyau` (version exacte), `contenu` (les éléments, séparés par des espaces).
- **Exemple.** Fiche d'une autre machine : `utilisateur=tom`, `dossier courant=/home/tom`, `noyau=5.10.0-9-amd64`, `contenu=docs film.avi` — les valeurs diffèrent ici.
- **Réussite.** `utilisateur=awa`, `dossier courant=/home/awa`, `noyau=6.1.0-18-amd64`, `contenu=cours notes.txt photos`. Le simulateur vérifie aussi que les commandes ont été tapées : on ne peut pas répondre de mémoire.
- **Vocabulaire autorisé.** `whoami`, `pwd`, `uname`, `ls`.

---
**lx-c1-e8 — Le trajet de la commande** · *autonome* · **saisie numérique (ordre)** · notion : couches
- **Contexte.** Décrire à un collègue ce qui se passe quand on tape `ls`.
- **Donnée.** Cinq étapes désordonnées : (1) le noyau lit le disque ; (2) le shell lit la ligne tapée ; (3) le matériel fournit les données ; (4) les bibliothèques formulent la demande ; (5) la liste remonte et s'affiche.
- **Attendu.** Saisissez l'ordre des numéros, séparés par des espaces.
- **Exemple.** Pour « (1) on décroche (2) on compose (3) on parle », l'ordre est `1 2 3`.
- **Réussite.** `2 4 1 3 5`.
- **Indice.** La demande **descend**, la réponse **remonte** : relisez l'exemple résolu du bloc 4.

---
**lx-c1-e9 — Corriger la note d'un collègue** · *autonome* · **texte structuré (menus fermés)** · notions : Linux ≠ UNIX, libre ≠ gratuit, shell ≠ noyau
- **Contexte.** Un collègue a rédigé pour la documentation : « Linux a été créé par Stallman en 1984 ; c'est gratuit donc c'est libre ; le shell gère la mémoire. »
- **Donnée.** Trois erreurs, une par partie de la phrase.
- **Attendu.** Pour chaque erreur, choisissez la correction exacte dans un menu (4 propositions, dont 3 fausses).
- **Exemple.** Pour « UNIX est de 1991 », la correction est « UNIX date de 1969 ».
- **Réussite.** (1) noyau par Torvalds en 1991 (Stallman = GNU, 1984) ; (2) libre se définit par les libertés, pas par le prix ; (3) la mémoire est gérée par le noyau, pas par le shell.

### B.11 Matrice Notion du chapitre

*(Rédigée à la main pour le pilote ; en production, générée depuis `notions.json` + métadonnées d'exercices.)*

| Notion | Introduite | Expliquée | Illustrée | Pratiquée | Évaluée |
|---|---|---|---|---|---|
| système d'exploitation | Ch.1 | bloc 1 | bloc 1 (ouvrir un fichier) | e8 | Q1, Q2 |
| dates UNIX/Linux | Ch.1 | bloc 2 | bloc 2 (qui a fait quoi) | e1, e2 | Q3, Q4 |
| UNIX / GNU / noyau Linux | Ch.1 | bloc 2 | bloc 2 | e2 | Q3 |
| libertés 0-3 | Ch.1 | bloc 3 | bloc 3 (liberté violée) | e5 | Q5, Q7 |
| GPL / BSD / copyleft | Ch.1 | bloc 3 | bloc 3 (recette) | e6 | Q6 |
| distribution | Ch.1 | bloc 4 | bloc 4 (liste d'exemples) | — | — |
| couches du système | Ch.1 | bloc 4 | bloc 4 (`ls`) | e8 | Q8 |
| terminal / prompt | Ch.1 | bloc 5 | bloc 5 | e3, e7 | — |
| `whoami`, `pwd` | Ch.1 | bloc 5 | bloc 5 | e3, e7 | Q9 |
| `echo` | Ch.1 | bloc 5 | bloc 5 | e4 | — |
| `uname`, `uname -r` | Ch.1 | bloc 5 | bloc 5 | e7 | Q10 |
| `ls` (sans option) | Ch.1 | bloc 5 | bloc 5 | e7 | — |
| pièges Linux≠UNIX, libre≠gratuit, shell≠noyau | Ch.1 | blocs 2-4 | pièges | e9 | Q3, Q5, Q8 |

Vérification de la règle A.4 : aucune ligne n'est « Évaluée » sans « Expliquée » ni « Pratiquée ». `distribution` n'a ni pratique ni évaluation : autorisé (notion de contexte), mais le relecteur doit confirmer qu'elle n'est demandée nulle part ailleurs dans le chapitre.

### B.12 Extrait `notions.json` du cours (schéma retenu en `01_SOCLE_TECHNIQUE.md` §3)

Un fichier par cours ; `chapter` = chapitre d'**introduction** de la notion (source de vérité unique, remplace les champs libres `notions` actuels de `chapitres-1-3.js`). Les entrées du Ch.1 :

```json
{ "course": "b1-linux", "lang": "bash", "version": 1,
  "notions": [
    {"id": "concept.os",         "kind": "concept", "chapter": 1},
    {"id": "concept.dates",      "kind": "concept", "chapter": 1},
    {"id": "concept.libertes",   "kind": "concept", "chapter": 1},
    {"id": "concept.gpl-bsd",    "kind": "concept", "chapter": 1},
    {"id": "concept.couches",    "kind": "concept", "chapter": 1},
    {"id": "concept.terminal",   "kind": "concept", "chapter": 1},
    {"id": "cmd.whoami",         "kind": "command", "match": ["whoami"],        "chapter": 1},
    {"id": "cmd.pwd",            "kind": "command", "match": ["pwd"],           "chapter": 1},
    {"id": "cmd.echo",           "kind": "command", "match": ["echo"],          "chapter": 1},
    {"id": "cmd.uname",          "kind": "command", "match": ["uname", "uname -r"], "chapter": 1},
    {"id": "cmd.ls",             "kind": "command", "match": ["ls"],            "chapter": 1, "note": "sans option ; -l au Ch.6"}
  ],
  "exceptions": []
}
```

La liste blanche du terminal simulé pour un exercice du chapitre `k` est **calculée** : toutes les notions `kind: command` avec `chapter <= k`.

### B.13 Ce que ce chapitre ne dit pas (et où ça passe)

`cd`, chemins absolus/relatifs, `.`/`..` → Ch.2 ; `mkdir`, `touch`, `cp`, `mv`, `rm`, `find`, `ln -s` → Ch.3 ; Debian 12 / `apt` → Ch.4 ; `useradd`, `/etc/passwd` → Ch.5 ; `chmod`, `ls -l`, scripts Bash (`#!/bin/bash`, `read`, `if`, `for`) → Ch.6. Aucun de ces éléments n'apparaît dans un énoncé, un QCM, un indice ou une solution du Ch.1.

### B.14 Contrôles attendus à l'étape 3 pour ce chapitre

| Contrôle | Résultat attendu | Statut aujourd'hui |
|---|---|---|
| Linter « le cours dicte l'exercice » sur Ch.1 | 0 violation | **NON EXÉCUTÉ** (le linter n'existe pas) |
| Solutions e3, e4, e7 exécutées par le terminal simulé | 3/3 réussies | **NON EXÉCUTÉ** (terminal simulé absent) |
| Solutions e1, e5, e8 (saisie) exécutées par le moteur local | 3/3 | **NON EXÉCUTÉ** |
| Test de biais de longueur des 10 QCM | bonne réponse la plus longue ≤ 40 % des cas | **EXÉCUTÉ (Vague 0)** : `node scripts/check-qcm-quality.js STEP2_PLAN/_work/pilot_b1_linux_ch1_qcm.json` → 2/10, exit 0 (version initiale : 9/10, exit 1) |
| Relecteur ≠ auteur applique A.6 | 14/14 cochés | **NON EXÉCUTÉ** |
| Captures cours / exercice / QCM | 3 PNG | **NON EXÉCUTÉ** |

### B.15 Auto-évaluation honnête

Ce texte vise les 10 critères **sur le papier** ; je suis l'auteur, donc **je ne le valide pas** : la validation revient à un relecteur indépendant. Points que je sais fragiles :
1. l'analogie du restaurant sert pour l'OS **et** pour les couches : risque de confusion à tester sur des élèves ;
2. le mnémonique « Maman Nourrit Bébé Sans Arrêt » est discutable pour un public adulte : prévoir une alternative ;
3. la sortie `uname -r` et le message d'erreur du simulateur sont fictifs (**NON VÉRIFIÉ** contre une vraie machine) ;
4. « 1969 → la Lune » est un repère de date, sans lien causal avec UNIX ;
5. le Ch.1 actuel est gratuit (`free: true`, `chapitres-1-3.js:21`) : l'ajout du terminal simulé en Ch.1 a un coût d'infrastructure à valider avec le propriétaire.
