# Audit du cours : `b1-ccna1` — CCNA 1 (`B1`) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-ccna1`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/b1-ccna1.js`)

| ID | Ch | Format / Lang | Titre | Objectif / Préparation | Consigne / Contexte | Entrées / Sortie | Contraintes / Exemple | Correction (`runner.js`) / Feedback | Difficulté | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| `cc-c1-e1` | 1 | `[Question N]` / `analyse` | L'installation du nouveau plateau de bureaux | Clair (`n1`), préparé Ch1 | Récit 6 questions réalistes sur équipements | `q:1..q:6` | Variantes `||` souples | Solution passe ; feedback générique | Facile | **Très bon** |
| `cc-c1-e2` | 1 | `[Cas N]` / `analyse` | Câble droit ou câble croisé | **Rupture (`n1`)** : **prérequis Ch3 absent en Ch1** (`MDI`/`MDI-X`/`Auto-MDIX`) | Grille `liaisontype typeannonce` ; format `conforme` / `a revoir` + `conformes : X/n` | `# Données : 5` (`pc-switch droit`...) | `expected` caché côté client ; **hint 3 faux (`switch-switch` = `MDI à MDI`)** | Solution passe | Hors séquence | **CRITIQUE** (prérequis Ch3 en Ch1 + hint 3 faux + format masqué) |
| `cc-c1-e3` | 1 | `[Cas N]` / `analyse` | Choisir la catégorie du câble | Clair (`n2`), préparé Ch1 | Grille `zone debit` (`100m`, `1g`, `10g`) | `# Données : 2`..`3` ; `cat6a posees : X` | `expected` caché ; notation `cat5`/`cat5e`/`cat6a` stricte sans exemple visible | Solution passe | Facile | **PROBLÉMATIQUE** (format caché + `# Données : n`) |
| `cc-c2-e1` | 2 | `[Question N]` / `analyse` | Le schéma TCP/IP de la stagiaire | Clair (`n1`), préparé Ch2 | 5 questions sur TCP/IP 4 vs 5 couches | `q:1..q:5` ; `internet` en Q2 (décalage vs texte Ch2 `:214` `"réseau"`) | Accents obligatoires sur Q2 (`accès réseau`)? En réalité `runner.js` retire les accents ! | Solution passe | Facile | **Bon** (flou `"réseau"` vs `"internet"` dans Ch2) |
| `cc-c2-e2` | 2 | `[Question N]` / `analyse` | Sept étages pour un message | Clair (`n1`), préparé Ch2 | 6 questions autour d'un tableau OSI | `q:1..q:6` | Variantes `||` adaptées | Solution passe | Facile | **Très bon** |
| `cc-c2-e3` | 2 | `[Cas N]` / `analyse` | Qui fait quoi entre OSI et TCP/IP | Clair (`n2`), contredit Ch2 `:214` sur `internet` vs `reseau` | Grille `tache modele couche` (`tcp5` vs `osi`) | `# Données : 5`..`3` ; `conformes : X/n` | `expected` caché ; sans exemple visible, `conforme` / `a revoir` et `internet` vs `reseau` piégeux | Solution passe | Moyen | **PROBLÉMATIQUE** (format caché + contradiction nom couche 3) |
| `cc-c3-e1` | 3 | `[Question N]` / `analyse` | SOHO ou entreprise : deux réseaux à comparer | Clair (`n1`), préparé Ch3 | 5 questions claires sur SOHO vs entreprise | `q:1..q:5` | `||` variés (`routeur sans fil`, `box`, etc.) | Solution passe | Facile | **Très bon** |
| `cc-c3-e2` | 3 | `[Question N]` / `analyse` | La baie de brassage du cybercafé | Clair (`n2`), préparé Ch3 (`MDI`/`MDI-X` enfin vus!) | 6 questions sur câblage d'un cybercafé | `q:1..q:6` ; `droit`/`croisé` | Redondance totale avec `cc-c1-e2` mal placé en Ch1 | Solution passe | Adapté | **Très bon** (rend `cc-c1-e2` redondant) |
| `cc-c3-e3` | 3 | `[Question N]` / `analyse` | Trame captée et table MAC du 2960 | **Partiellement non préparé (`n2`)** : **domaine de collision non enseigné en Ch1–Ch3** | 7 questions réalistes sur trame 802.3 et table MAC | `q:1..q:7` | Q7 demande les domaines de collision ; `ex[0]` aide un peu mais la leçon n'explique pas le concept | Solution passe | Moyen | **PROBLÉMATIQUE** (Q7 hors leçon Ch3) |
| `cc-c4-e1` | 4 | `[Cas N]` / `analyse` | Comparer des sous-réseaux IPv4 | **Non préparé (`n1`)** : `/25`, `/31`, `/32` et `ET logique bit à bit` absents de Ch4 | Grille `nom ip1 ip2 /p` | `# Données : 2`..`3` ; `meme reseau` / `reseaux differents` + `identiques : X/n` | `expected` caché ; Ch4 ne montre qu'un `/24` sans méthode de calcul | Solution passe | **Excessif** pour Ch4 | **CRITIQUE** (préfixes `/25,/31,/32` + ET binaire non enseignés + format caché) |
| `cc-c4-e2` | 4 | `[Question N]` / `analyse` | Un paquet dans le routeur | Clair (`n2`), préparé Ch4 | 6 questions déroulant le routage interne | `q:1..q:6` | Variantes adaptées | Solution passe | Moyen | **Très bon** |
| `cc-c4-e3` | 4 | `[Question N]` / `analyse` | Trois agences sur un WAN | Clair (`n3`), préparé Ch4 | 6 questions sur HDLC/PPP, EoMPLS, IPv4, routes | `q:1..q:6` | Variantes adaptées | Solution passe | Moyen | **Très bon** |
| `cc-c5-e1` | 5 | `[Cas N]` / `analyse` | Les trois modes de la CLI | Clair (`n1`), préparé Ch5 | Grille `commande mode` (vérifier droits par mode) | `# Données : 3`..`4` ; `commande : OK` / `REFUS` + `valides : X/n` | `expected` caché ; `showversion` écrit sans espace | Solution passe | Facile | **PROBLÉMATIQUE** (format caché + `# Données : n` + `showversion` collé) |
| `cc-c5-e2` | 5 | `[Question N]` / `analyse` | Le diagnostic de l'accès distant | Clair (`n1`), préparé Ch5 | 6 questions sur console, Telnet, SSH, `show` | `q:1..q:6` | Variantes adaptées | Solution passe | Facile | **Très bon** |
| `cc-c5-e3` | 5 | `[Question N]` / `analyse` | Sauvegarder avant l'orage | Clair (`n2`), préparé Ch5 | 6 questions sur RAM/NVRAM/Flash/ROM et `copy` | `q:1..q:6` | Variantes adaptées | Solution passe | Facile | **Très bon** |
| `cc-c6-e1` | 6 | `[Cas N]` / `analyse` | Sécuriser les accès | **Trivial / Dégénéré (`n1`)** | Compare mot à mot **deux chaînes presque identiques déjà données** (`passwordlogin passwordlogin` → `OK`) ! | `# Données : 4` ; `conformes : X/n` | `expected` caché ; **hint 3 cite `« transportinputssh »`** alors que l'entrée/sortie attend `transportinput` ; aucune vraie commande IOS tapée | Solution passe | Trivial / inutile | **CRITIQUE** (exercice vide de sens + mismatch hint 3 + format caché) |
| `cc-c6-e2` | 6 | `[Cas N]` / `analyse` | IPv4 sur le commutateur | **Faible (`n2`)** : appariement artificiel | Grille `etape commande` (`1 svi`, `2 ipaddress`) vérifiant l'ordre | `# Données : 5` ; `etape N : OK` + `justes : X/n` | `expected` caché ; aucune adresse IP ni commande IOS réelle saisie | Solution passe | Artificiel | **PROBLÉMATIQUE** (pas de vraie CLI + format caché) |
| `cc-c6-e3` | 6 | `[Cas N]` / `analyse` | Le confort du laboratoire | **Artificiel (`n3`)** | Grille abstraite de codes lettres (`lab1 std`, `lab2 st`, `lab3 -`) | `# Données : 2`..`3` ; `gene (motif dns)` + `sessions fluides : X/n` | `expected` caché ; libellé `gene (motif ...)` impossible à deviner sans exemple visible | Solution passe | Artificiel | **PROBLÉMATIQUE** (codes abstraits + format caché) |

### Analyse détaillée des exercices problématiques

1. **`cc-c1-e2` (« Câble droit ou câble croisé », `server/exercises/b1-ccna1.js:62-101`) — CRITIQUE** :
   - `brief` : *« Dans cette simulation 10/100 sans Auto-MDIX, les interfaces du PC et du routeur sont MDI, celles du commutateur MDI-X... »*
   - `starter` : `# Données : 5` / `# Données : pc-switch droit` ...
   - `hints[2]` : *« Reliez MDI à MDI (PC-PC, switch-switch) par un câble croisé, et MDI à MDI-X (PC-switch, routeur-switch) par un câble droit (hors Auto-MDIX). »*
   - **Problèmes** : (a) **Rupture de progression** : placé en Ch1 alors que `MDI`, `MDI-X` et `Auto-MDIX` ne sont enseignés qu'au Ch3 (`chapitres-1-3.js:343-355`) ; (b) **Erreur technique dans `hints[2]`** : appelle `switch-switch` une liaison `MDI à MDI`, alors que les commutateurs sont **`MDI-X`** (ce que `brief` et le QCM Ch3 Q4 disent pourtant) ; (c) `expected` masqué côté client.

2. **`cc-c4-e1` (« Comparer des sous-réseaux IPv4 », `server/exercises/b1-ccna1.js:467-506`) — CRITIQUE** :
   - `tests[1]` / `tests[2]` testent des couples d'IP en **`/25`**, **`/31`**, **`/32`**, et `hints[2]` écrit : *« Appliquez le ET logique bit à bit entre chaque IP et le masque (/24 ou autre) »*.
   - **Problème** : Ch4 (`chapitres-4-6.js:65-71`) n'enseigne ni le `ET logique bit à bit`, ni comment calculer un préfixe `/25`, `/31` ou `/32` (il ne montre qu'un exemple `/24`). De plus, `expected` (`nom : meme reseau` + `identiques : X/n`) est caché.

3. **`cc-c6-e1` (« Sécuriser les accès », `server/exercises/b1-ccna1.js:780-819`) — CRITIQUE** :
   - `starter` :
     ```text
     [Cas 1 — Les quatre]
     # Données : 4
     # Données : passwordlogin passwordlogin
     # Données : loginlocal loginlocal
     # Données : enablesecret enablesecret
     # Données : transportinput transportinput
     A_COMPLETER
     ```
   - `tests[0]` : `expected: "passwordlogin : OK\nloginlocal : OK\nenablesecret : OK\ntransportinput : OK\nconformes : 4/4"`.
   - `hints[2]` : *« Comparez mot à mot la commande relevée et la règle de sécurisation attendue (« passwordlogin », « loginlocal », « transportinputssh ») avant le total. »*
   - **Problèmes** : (a) L'exercice demande uniquement à l'élève de vérifier si deux jetons identiques sont égaux (`enablesecret == enablesecret` → `OK`), ce qui n'évalue **rien** de la configuration Cisco IOS ; (b) `hints[2]` évoque `"transportinputssh"` alors que `tests[0]` attend `"transportinput : OK"` ; (c) comme `cc-c6-e2` (`1 svi`) et `cc-c6-e3` (`std`/`st`/`-`), il passe complètement à côté de l'écriture réelle de commandes Cisco (`enable secret ...`, `line vty 0 15`, `interface vlan 1`, `logging synchronous`).

4. **`cc-c3-e3` (« Trame captée et table MAC du 2960 », `server/exercises/b1-ccna1.js:405-466`) — ÉLEVÉE** :
   - Q7 et `hints[2]` / `examples[0]` évaluent le nombre de **domaines de collision** d'un switch 8 ports vs un concentrateur (hub), concept **jamais introduit** dans Ch1, Ch2 ou Ch3.

5. **Les 8 exercices `[Cas N]` (`cc-c1-e2`, `cc-c1-e3`, `cc-c2-e3`, `cc-c4-e1`, `cc-c5-e1`, `cc-c6-e1..e3`)** :
   - Tous conservent `# Données : <compteur>` hérité du `read n` Bash et voient `examples[0].expected` masqué côté client (`index.js:117-119`, `generate-code-labs.js:125`).

---
