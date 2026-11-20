# 02 - Formats imposés par le cours, 71 cours

Sources : **D** = `AUDIT_PLATFORM/addendum/D_FORMAT_CIBLE_71_COURS.md`, **E** = `AUDIT_PLATFORM/addendum/E_VERIFICATION_INDEPENDANTE.md` (§3.2/§4.2, DISC-D01..D13 corrigent D). Notation `D:n` / `E:n` = numéro de ligne dans ces fichiers. Registre : `server/courses.js` (71 clés, recomptées par script : 24 B1, 24 B2, 23 B3). Aucun fichier du produit modifié.

## 1. Règles

1. **Arbre de décision** (que fait l'élève dans le cours réel ? premier oui gagne) :
   (a) tape des commandes d'un outil simulable localement (Linux, Git, Docker, Cisco IOS, PowerShell) -> **Terminal simulé** ;
   (b) écrit du pseudo-code -> **Éditeur pseudo-code** ;
   (c) écrit, dans les chapitres, du code d'un langage de programmation ou de balisage exécuté/rendu (Python, C/C++, PHP, Java, C#, JS/HTML/CSS, SQL, VBA, assembleur) -> **Éditeur du langage enseigné** ;
   (d) calcule à la main (numération, IPv4, statistiques, probabilités, SLA, coûts) -> **Saisie numérique** ;
   (e) rédige, analyse, audite, écrit un fichier de configuration déclaratif (Dockerfile, YAML, JSON IAM, Terraform, `pf.conf`, Dialplan) ou une CLI de service distant non simulable (`aws`, `az`, `gcloud`) -> **Texte structuré** ;
   (f) **QCM** : banque de chapitre déjà présente (`assets/js/cours.js:23`), transversale aux 71 cours, jamais format principal (E:125).
2. **Cours mixte** : le principal est la compétence-signature du titre du cours (pas le nombre de chapitres) ; le reste devient secondaire, chapitre par chapitre.
3. **Décision 1** : l'exercice n'utilise que ce qui est enseigné au chapitre courant ou avant. Si un cours annonce un langage qu'il n'enseigne pas, le cas va au propriétaire (§3), aucune bascule silencieuse.
4. **Monaco** uniquement pour (b) et (c). Pour (d), (e), (f) : champ dédié, pas d'éditeur de code (`code-lab.js:297` mappe aujourd'hui `analyse` sur `plaintext`).
5. **Terminal simulé** : liste blanche = commandes enseignées au chapitre <= courant, sorties déterministes, aucun accès réseau/serveur.
6. **Décision 2** : `b1-algo` = pseudo-code seul, notation du cours (`←`, indices à partir de 1, `Échanger`, `Selon`, `Procédure`, `Sinon Si`, `Écrire`) ; le moteur et Monaco s'adaptent (D:211-242).
7. **E §4.2, QCM** : retiré comme format principal de `b1-anglais`, `b1-cyber`, `masterclass-apprendre`, `Cyber securite B2`, `uiux` (-> Texte structuré ; doublon avec les 48 QCM de chapitre, E:103).
8. **E §4.2, 3 contradictions de D:26-31 corrigées** : `b3-pfsense` = Texte structuré, `b3-voip` = Texte structuré (pas Saisie numérique), `epreuves` = Éditeur langage (pas QCM).
9. **Harmonisation des filières** (1 ligne de justification chacune) :
   - *Windows Server* (`b1-admin-windows`, `rd_winserver`, `b3-windows-server`) : Texte structuré + terminal PowerShell secondaire ; rôles/GPO/AD en interface, cmdlets ponctuelles (`rd_winserver/chapitres/chapitre6.html:85`, `b3-windows-server/chapitres/chapitre6.html:102`).
   - *Pare-feu* (`b3-firewall`, `b3-pfsense`) : Texte structuré + terminal secondaire ; règles = configuration, `iptables` seulement au Ch.6 (D:308).
   - *Cisco* (`b1-ccna1`, `ccna`, `b3-reseau-lan`) : Terminal simulé ; IOS est simulable (`enable` : 76 occurrences dans `b1-ccna1/chapitres`).
   - *Cloud* (`b3-cloud-aws/azure/google-cloud`) : Texte structuré ; CLI distante non simulable (E:104).
   - *Virtualisation* : `admin-vm` Texte structuré (0 commande LVM/Proxmox enseignée, voir §5) ; `b3-virtualisation` Saisie numérique (dimensionnement) ; `b1-virtualisation` Texte structuré (récit + questions).
   - *Bureautique* (`b1-bureautique`) : Texte structuré (formules `=SOMME`, `=SI`, `=NB.SI` saisies) + Saisie numérique.
10. **`b3-algo`** : bug moteur (MON-001 : `heapq`, `sys.stdin` sous Skulpt) séparé de la violation Déc.1 (0 bloc de code Python dans les 6 chapitres, 18 solutions sur DSL maison `re.search`) (E:100, E:122).
11. **Grilles `[Cas N]` à protocole machine** (`KEY=VAL`) = dette de formatage comptée à part, pas en violation Déc.1, identique en B1/B2/B3 (E:92, E:120). Les « résidus Python » et calculs impossibles à la main restent des violations.

## 2. Tableau des 71 cours

Légende exécution : **LOC** = locale navigateur (`assets/js/execution-router.js:45-84` : python/Skulpt, javascript, pseudo-code, sql/SQLite WASM seulement) ; **SRV** = serveur Piston/Oanor (tout autre langage de `server/services/execution/languages.js:21-42`) ; **TERM** = à construire, terminal simulé ; **NUM** = à construire, composant de saisie numérique (tolérance déjà dans `server/exercises/runner.js:217`) ; **ANA** = mode `analyse` existant (`runner.js:249`), sans exécution, interface texte structuré à adapter.
Légende exercices : « Déc.1 n/18 » = violations (D corrigé par E, règle stricte homogène) ; « [Cas] k » = grilles à protocole machine à migrer (E:92, D:421-438).

### Bachelor 1 (24)

| cours | niv. | ce que le cours enseigne réellement | principal | secondaires | règle (format imposé par le cours) | exercices actuels à réécrire | exécution |
|---|---|---|---|---|---|---|---|
| b1-admin-windows | B1 | Windows Server 2012 R2, rôles, AD DS, OU, comptes (sans script) (D:80) | Texte structuré | QCM | L'élève décrit/justifie des configurations en interface, aucune commande à taper. | conforme (Déc.1 0/18) | ANA |
| b1-algebre | B1 | Vecteurs, matrices, Gauss, déterminants, valeurs propres (D:81) | Saisie numérique | QCM | Calcul à la main. | partiel 3/18 (`al-c3-e3` Cramer ; `al-c4-e3`, `al-c6-e1` résidu STDIN, E:98) | NUM |
| b1-algo | B1 | Pseudo-code du cours (`←`, `1..n`, `Échanger`, `Selon`, `Procédure`) (D:82) | Éditeur pseudo-code | QCM | Le cours enseigne le pseudo-code seul ; Python/Pascal exclus. | total 30/30 + `atelier.html` Python (D:152, D:229-242) | LOC (moteur à adapter : `←`, base 1, `Échanger`, `Sinon Si`, `Selon`, `Procédure`) |
| b1-anglais | B1 | Business English : vocabulaire, e-mails, registres, grammaire (D:83) | Texte structuré | QCM | L'élève rédige/corrige du texte ; le QCM reste transversal. | conforme (0/18) ; [Cas] 1 (`en-c6-e3`) | ANA |
| b1-reseaux | B1 | LAN/WAN, OSI, TCP/IP, IPv4, sous-réseaux/VLSM (D:84) | Saisie numérique | QCM, Texte structuré | Adressage et découpage = calculs. | conforme (0/18) ; [Cas] 15 | NUM |
| b1-bureautique | B1 | Word, Excel (`SOMME`, `MOYENNE`, `SI`, `NB.SI`, `SOMME.SI`), PowerPoint (D:85) | Texte structuré | Saisie numérique, QCM | L'élève saisit une formule ou rédige une consigne ; le résultat chiffré est secondaire. | conforme (0/18) ; [Cas] 1 | ANA (+ NUM) |
| b1-ccna1 | B1 | OSI/TCP-IP, Ethernet, IPv4, CLI Cisco IOS Ch.5-6 (D:86) | Terminal simulé | Saisie numérique, QCM | Cisco = CLI simulable (règle 9). | partiel >=1/18 (`cc-c1-e2` câble droit/croisé, E:95) ; [Cas] 8 ; Ch.5-6 à convertir | TERM (IOS) + NUM |
| b1-architecture | B1 | Numération, complément à 2, portes/Karnaugh, bascules, architecture PC (D:87) | Saisie numérique | QCM, Texte structuré | Conversions et tables de vérité = calcul à la main. | conforme (0/18) ; [Cas] 4 | NUM |
| b1-robotique | B1 | Python de base (`print`, boucles, fonctions) pour piloter cartes/capteurs (D:88 ; `b1-robotique/chapitres/chapitre2.html:86-88`) | Éditeur langage (Python) | Saisie numérique | Le cours montre du Python : l'élève l'écrit. | partiel 8/18 (résidus Python en `analyse`, D:201) ; conversion en éditeur à faire | LOC (Skulpt) |
| b1-cyber | B1 | Risques, malwares, 2FA/AES/hachage/pare-feu, RGPD/ISO 27001 (D:89) | Texte structuré | QCM | L'élève analyse/justifie ; pas de QCM principal (E:125). | partiel 2/18 (`cy-c3-e1` César, `cy-c3-e2` entropie : non enseignés, D:174) ; [Cas] 2 | ANA |
| b1-droit | B1 | Droit togolais : règles, sources, juridictions, contrats pré-2016 (D:90) | Texte structuré | QCM | Cas et qualifications rédigés. | partiel 9/18 (+ `exercices.html` droit français, D:172) ; [Cas] 1 | ANA |
| b1-fr-pro | B1 | Communication pro, registres, fautes, lettre de motivation (D:91) | Texte structuré | QCM | Production et correction de texte. | conforme (0/18) ; [Cas] 2 | ANA |
| b1-git | B1 | Git CLI : `init`, `add`, `commit`, `log`, `branch`, `merge`, `push`, `stash` (D:92 ; `b1-git/chapitres` : `git add` 58, `git commit` 40) | Terminal simulé | QCM | L'élève tape des commandes `git`. | total 18/18 (Bash `mktemp`/`trap`/`declare -A` étranger, D:148) | TERM (git) |
| b1-c-cpp | B1 | C (Ch.1-7) et C++ (Ch.8) (D:93) | Éditeur langage (C/C++) | QCM | L'élève écrit du C/C++. | partiel 2/24 (`c-c4-e2` `%127s`, `c-c5-e2` ternaire, D:176) | SRV |
| b1-linux | B1 | Linux : FS, commandes, `apt`, comptes, `chmod`, scripts Bash Ch.6 (D:94) | Terminal simulé | Éditeur langage (Bash Ch.6), QCM | Commandes d'abord ; Bash scripté seulement au Ch.6. | partiel 15/18 (Ch.1-5 hors chronologie, `declare -A` ; Ch.6 conservable, D:161-165) | TERM (Ch.1-5) + SRV (Bash Ch.6) |
| b1-merise | B1 | MERISE : SI, MCD, MLD, 1FN-3FN (D:95) | Texte structuré | QCM | Modèles et dépendances rédigés. | conforme (0/18) ; [Cas] 2 | ANA |
| b1-php | B1 | PHP procédural Ch.1-7 ; formulaires/sessions/PDO Ch.8 (D:96) | Éditeur langage (PHP) | QCM | L'élève écrit du PHP. | partiel 2/24 (`php-c8-e2/e3` sans `PDO`, D:177) | SRV (PDO MySQL : NON VÉRIFIÉ) |
| b1-prog-web | B1 | HTTP, HTML5, CSS3/Flexbox/Grid (Ch.1-5), JS DOM navigateur (Ch.6) (D:97) | Éditeur langage (HTML/CSS/JS) | QCM | HTML/CSS/JS rendu dans la page, pas Node CLI. | total 18/18 (Node `readFileSync` dès Ch.1, D:146) | éditeur dédié déjà existant côté `preparation-web` (`server/preparation-content.js:1`), à étendre ; exécution client NON VÉRIFIÉ |
| b1-projet | B1 | Projet stock : Python + PostgreSQL (`psycopg2`) + Tkinter + CSV (D:98) | Texte structuré | Éditeur langage (Python, parties non GUI/DB) | Tkinter et PostgreSQL ne s'exécutent dans aucun moteur ; l'élève conçoit/analyse (voir §3). | conforme Déc.1 (`pr-c4-e1` faux positif, E:97) ; [Cas] 2 (`pr-c4-e3`, `pr-c5-e1`) | ANA |
| b1-python | B1 | Python B1 : types, contrôle, fonctions, listes/dicts, fichiers, exceptions (D:99) | Éditeur langage (Python) | QCM | L'élève écrit du Python. | partiel 7/18 (D:167-170 : `def`/listes/`try`/ternaire/`.split`/`json` avant ou hors cours) | LOC (Skulpt) |
| b1-sql | B1 | SELECT, DDL, WHERE, JOIN, GROUP BY/HAVING, UPDATE/DELETE (D:100) | Éditeur langage (SQL) | QCM | L'élève écrit du SQL. | partiel 1/18 (`sq-c6-e3` `IN (SELECT...)`, D:179) | LOC (SQLite WASM, simulateur `b1-sql` existant) |
| b1-stats | B1 | Statistique descriptive : moyenne, variance, régression (D:101) | Saisie numérique | QCM | Calcul à la main. | partiel 2/18 (`st-c2-e2`, `st-c3-e2` résidus Python, D:202) | NUM |
| b1-vb-excel | B1 | VBA Excel : `Sub`, `Range`, `If`, `For`, `MsgBox`, `UserForm` (D:102 ; `b1-vb-excel/chapitres` : `Sub` 68, `Range(` 123) | Éditeur langage (VBA) | Texte structuré | L'élève écrit des macros. | total 18/18 (0 macro, 18 Questions `analyse`, D:150) | à construire : aucun id VBA (`languages.js:21-42`) ; arbitrage §3 |
| b1-virtualisation | B1 | Récit « Le serveur fainéant », partage de ressources, dimensionnement, argumentaire (D:103, `AGENTS.md`) | Texte structuré | Saisie numérique | Questions de compréhension/réflexion rédigées ; calculs ponctuels. | conforme (0/18) | ANA (+ NUM) |

### Bachelor 2 (24)

| cours | niv. | ce que le cours enseigne réellement | principal | secondaires | règle (format imposé par le cours) | exercices actuels à réécrire | exécution |
|---|---|---|---|---|---|---|---|
| linux | B2 | Admin Linux : commandes, droits, réseau, SSH (Ch.1-4), scripts Bash (Ch.5), services/cron (Ch.6) (D:109) | Terminal simulé | Éditeur langage (Bash Ch.5), QCM | Commandes d'abord, scripts au Ch.5 seulement. | partiel 15/18 (scripts dès Ch.1, `cut`/`awk` non enseignés, Ch.6 simulé, D:166) | TERM + SRV (Bash Ch.5) |
| php | B2 | PHP POO : classes, héritage, traits, exceptions, PDO SQLite (D:110) | Éditeur langage (PHP) | QCM | L'élève écrit du PHP objet. | partiel 2/18 (`php2-c2-e2`, `php2-c4-e3` ; `php2-c5-e1` faux positif, E:93) | SRV |
| probabilites | B2 | Axiomes, dénombrement, VA, lois usuelles (D:111) | Saisie numérique | QCM | Calcul à la main. | partiel >=2/18 (`pb2-c1-e2`, `pb2-c3-e2`, E:94) ; [Cas] 2 | NUM |
| rd_java | B2 | Java : bases, tableaux, classes, collections, héritage, exceptions (D:112) | Éditeur langage (Java) | QCM | L'élève écrit du Java. | conforme (0/18, confirmé E:84) | SRV |
| rd_winserver | B2 | Sauvegarde (`wbadmin`), HA, clustering, GPO/AD/FSMO, Hyper-V, FSRM/WSUS (D:113) | Texte structuré | Terminal simulé (PowerShell/`wbadmin`), Saisie numérique | Gestion en interface, commandes ponctuelles (règle 9). | total 18/18 (scripts PowerShell algorithmiques sans cmdlet, D:147) | ANA + TERM (secondaire) |
| admin-vm | B2 | Virtualisation : Proxmox/KVM, cycle de vie, LVM (concept), VLAN/bridge, cluster (D:114) | Texte structuré | Saisie numérique | Cours conceptuel : aucune commande LVM/Proxmox enseignée (§5) ; dimensionnement chiffré. | total 18/18 (PowerShell étranger au cours, D:142) | ANA (+ NUM) |
| droit | B2 | Droit du numérique, RGPD, cadre togolais (D:115) | Texte structuré | QCM | Cas et qualifications rédigés. | partiel 3/18 (`dr2-c1-e1..e3` droit civil/sociétés français, D:173) | ANA |
| react | B2 | React : JSX/Vite, composants, `useState`, `useEffect`, Router, `useReducer` (D:116) | Éditeur langage (JSX/React) | QCM | L'élève écrit du JSX et des hooks. | total 18/18 (Node CLI sans JSX, D:144) | à construire : JSX/React navigateur ; `javascript-worker` n'en fait pas (`execution-router.js:57-60`) ; arbitrage §3 |
| api-rest-flask | B2 | HTTP, REST, Flask `@app.route`, `jsonify`, validation (D:117) | Éditeur langage (Python/Flask) | QCM | L'élève écrit des routes Flask. | total 18/18 (Python CLI sans Flask, D:145) | à construire ; Skulpt exclut Flask ; Flask sur Piston/Oanor NON VÉRIFIÉ ; arbitrage §3 |
| erp-si | B2 | SI/PGI, EAI/ETL, processus métiers, modules ERP (D:118) | Texte structuré | QCM | Analyse et justification rédigées. | partiel 2/18 (`erp2-c3-e2/e3` code Python + JSON à la main, D:195) ; [Cas] 4 | ANA |
| ingenierie-besoin | B2 | Besoin vs exigence, élicitation, MoSCoW, Gherkin (D:119) | Texte structuré | QCM | Exigences et scénarios rédigés. | partiel 2/18 (`ib2-c4-e2`, `ib2-c5-e3`, D:196) ; [Cas] 3 | ANA |
| masterclass-apprendre | B2 | Mémoire, rappel actif, répétition espacée, métacognition (D:120) | Texte structuré | Saisie numérique (Ebbinghaus, ratios), QCM | Plans d'étude rédigés ; pas de QCM principal (E:125). | partiel 2/18 (`mc2-c2-e3`, `mc2-c3-e1` `round`/`exp`, D:197) ; [Cas] 18 | ANA (+ NUM) |
| RD-RO | B2 | Modélisation linéaire, simplexe, dualité, transport, PERT/CPM (D:121) | Saisie numérique | Texte structuré | Calcul à la main. | partiel >=9/20 (Bland non enseigné, 9 énoncés STDIN mutilés, E:96) ; [Cas] 20 | NUM |
| assembleur | B2 | x86/AVR : registres, `MOV`/`LEA`/`ADD`, pile, cdecl, NASM (D:122) | Éditeur langage (assembleur x86/NASM) | Saisie numérique (binaire/hexa) | L'élève écrit de l'assembleur. | total 18/18 (aucun code assembleur, + 2 résidus Python, D:151, D:199) ; [Cas] 18 | à construire : aucun id asm (`languages.js:21-42`) ; arbitrage §3 |
| Cyber securite B2 | B2 | CIA/risques, hachage/RSA, filtrage, OWASP, IAM/JWT, SIEM (D:123) | Texte structuré | Terminal simulé (pare-feu/logs), Saisie numérique | Analyse/audit rédigés ; pas de QCM principal (E:125). | partiel 3/18 (`cs2-c2-e2` SHA-256, `cs2-c2-e3` RSA, `cs2-c5-e1` SHA-256 itératif à la main, D:188-190) ; [Cas] 18 | ANA (+ TERM) |
| sql | B2 | SQL avancé : CHECK/FK, jointures, fenêtrage/CTE, ACID, vues/triggers (D:124) | Éditeur langage (SQL) | QCM | L'élève écrit du SQL (triggers SQLite enseignés, `server/content/sql/chapitre6.js:90-96`, E:84). | conforme (0/18) | LOC (SQLite WASM) |
| csharp | B2 | C#/.NET POO : records, interfaces, génériques, LINQ, `async`, `IDisposable` (D:125) | Éditeur langage (C#) | QCM | L'élève écrit des classes C#. | partiel 16/18 (parseurs STDIN sans POO, D:149) | SRV |
| ccna | B2 | CCNA 2 : IPv4/VLSM, STP, IOS Ch.4, routage statique, VLAN/ROAS (D:126) | Terminal simulé | Saisie numérique (Ch.1-3), QCM | Cisco = CLI simulable (règle 9). | conforme Déc.1 (0/18) ; [Cas] 1 (`na2-c4-e2`) ; Ch.4-6 à convertir | TERM (IOS) + NUM |
| uml | B2 | UML 2.5 : cas d'usage, classes, séquence, activités, états (D:127) | Texte structuré | QCM | Diagrammes décrits/analysés. | conforme (0/18) | ANA |
| uiux | B2 | Double Diamant, personas, Fitts/Hick, atomic design, WCAG (D:128) | Texte structuré | Saisie numérique (Fitts, contraste), QCM | Audits et justifications rédigés ; pas de QCM principal (E:125). | partiel 6/18 (`math.log2`, `round`, gamma `** 2.4` à la main, D:191-194) ; [Cas] 18 | ANA (+ NUM) |
| docker | B2 | Docker : images, Dockerfile, cycle de vie, Compose, sécurité (D:129 ; `docker/chapitres` : `docker run` 22, `docker compose` 18) | Terminal simulé | Texte structuré (Dockerfile/Compose), QCM | Commandes `docker` tapées ; Dockerfile = configuration. | total 18/18 (`awk`, 0 commande `docker`, D:143) | TERM (docker) |
| infographie | B2 | Colorimétrie, calques/gamma, UV/normales, PBR, GPU/mipmaps (D:130) | Saisie numérique | QCM, Texte structuré | Calculs de couleur, vecteurs, mémoire. | partiel 1/18 (`ig2-c4-e1` `:.3f`, D:200) | NUM |
| preparation-web | B2 | 12 projets HTML5/CSS3/JS navigateur (D:131) | Éditeur langage (HTML/CSS/JS) | - | L'élève écrit HTML/CSS/JS. | conforme (0/12) | éditeur dédié existant (`server/preparation-content.js:1`, validation structurelle) |
| epreuves | B2 | Annales B2 : 8 labs inline + 6 PDF (D:132) | Éditeur langage (C#/PHP/Java) | Saisie numérique, Texte structuré, Terminal simulé | Chaque épreuve prend le format de son cours source ; plus fréquent = éditeur (3/8). | partiel 5/8 labs (4 Python étrangers Probabilités/RO/CCNA 2/UML + 1 Bash Admin VM, D:153) | SRV (C#/PHP/Java) ; TERM, NUM, ANA selon épreuve |

### Bachelor 3 (23)

| cours | niv. | ce que le cours enseigne réellement | principal | secondaires | règle (format imposé par le cours) | exercices actuels à réécrire | exécution |
|---|---|---|---|---|---|---|---|
| b3-algo | B3 | Complexité, ABR, tas, graphes, Dijkstra, DP ; pseudo-code Ch.5 ; Python annoncé mais 0 bloc de code (D:303, E:100) | Éditeur langage (Python 3) | Saisie numérique | Provisoire : Python tant que le cours l'annonce ; ambigu (§3). | total 18/18 (Déc.1 : `re`/DSL non enseignés) ; bug moteur MON-001 séparé | SRV Python complet (Skulpt exclu : `heapq`, `sys.stdin`) |
| b3-cloud-computing | B3 | NIST, IaaS/PaaS/SaaS, SLA, PUE, 6R, TCO/FinOps (D:304) | Texte structuré | Saisie numérique (SLA/PUE/TCO), QCM | Analyse chiffrée et argumentée. | partiel 10/18 (résidus Python, D:426) ; [Cas] 18 | ANA (+ NUM) |
| b3-devops | B3 | CALMS, CI/SemVer, Dockerfile, Blue-Green, DORA, SRE/SLO (D:305) | Texte structuré | Saisie numérique (DORA, error budget) | Dockerfile/YAML = configuration (règle 1e). | partiel 3/18 (`do3-c1-e2` DORA avant Ch.5, `do3-c2-e2` GitHub Actions, `do3-c3-e3` Compose, D:398-400) ; [Cas] 1 | ANA (+ NUM) |
| b3-document-technique | B3 | Typologies, 5W1H, DAT/DEX, OpenAPI YAML, Markdown/Mermaid (D:306) | Texte structuré | QCM | OpenAPI/Mermaid/Markdown = fichiers déclaratifs. | partiel 4/18 (`dt3-c4-e3`, `dt3-c1-e2`, `dt3-c1-e3`, `dt3-c6-e1`, D:402, D:427) ; [Cas] 18 | ANA |
| b3-etude-quantitative | B3 | Échantillonnage, Likert, Kappa, Chi², codage Bardin (D:307) | Saisie numérique | Texte structuré | Statistiques à la main, cadrage rédigé. | partiel 3/18 (`:.1f`, D:430) ; [Cas] 3 | NUM |
| b3-firewall | B3 | Stateless/stateful, ACL/NAT, DMZ, NGFW, `iptables`/`nftables` (Ch.6) (D:308) | Texte structuré | Terminal simulé (iptables/nftables), Saisie numérique | Règles de filtrage rédigées, `iptables` seulement au Ch.6 (règle 9). | partiel 4/18 (`fw3-c1-e2`, `fw3-c1-e1`, `fw3-c2-e3`, `fw3-c6-e2`, D:409, D:429) ; [Cas] 18 | ANA (+ TERM) |
| b3-github | B3 | Plomberie Git, `rebase -i`, `bisect`, `reflog`, `stash`, Actions YAML, LFS (D:309) | Terminal simulé | Texte structuré (YAML Actions) | L'élève tape des commandes `git`. | total 18/18 (Bash/DSL, 0 commande `git`, D:344-350) | TERM (git) |
| b3-linux | B3 | Linux avancé : `/proc`, `strace`, `systemctl`, LVM/`mdadm`, cgroups, `sysctl` (D:310) | Terminal simulé | Texte structuré (unités `systemd`) | Commandes d'administration tapées. | total 18/18 (`awk` sur DSL, 0 commande enseignée, D:352-359) | TERM (Linux) |
| b3-agile | B3 | Cascade, Scrum, Kanban, User Stories/Gherkin, vélocité, SAFe (D:311) | Texte structuré | Saisie numérique (PERT, Little), QCM | Artefacts agiles rédigés. | partiel 2/18 (`ag3-c1-e3`, `ag3-c2-e2`, D:403-404) | ANA (+ NUM) |
| b3-pfsense | B3 | pfSense, `pf.conf`/`pfctl`, NAT/Multi-WAN, VLAN, VPN, CARP (D:312) | Texte structuré | Terminal simulé (pfctl), Saisie numérique | Règles = configuration (règle 9). | partiel 5/18 (`pf3-c2-e1`, `pf3-c3-e1`, `pf3-c4-e2`, `pf3-c6-e1`, `pf3-c6-e2`, D:428) ; [Cas] 18 | ANA (+ TERM) |
| b3-reseau-lan | B3 | STP, EtherChannel, HSRP, OSPF, Port Security, QoS, CLI Cisco IOS (D:313) | Terminal simulé | Saisie numérique, Texte structuré | Cisco = CLI simulable (règle 9). | partiel 2/18 (`lan3-c1-e3`, `lan3-c4-e1`, D:407, D:433) ; [Cas] 4 | TERM (IOS) + NUM |
| b3-sql | B3 | PostgreSQL 16 : WAL/MVCC, index GIN/`INCLUDE`, PL/pgSQL, RLS, partitionnement (D:314) | Éditeur langage (SQL PostgreSQL) | QCM | L'élève écrit du SQL PostgreSQL. | partiel 6/18 directs (`sql3-c2-e2`, `c3-e3`, `c5-e1..e3`, `c6-e1`, D:374-381) ; moteur SQLite impropre aux 18/18 | à construire : PostgreSQL (PGlite ou sandbox, D:314) ; SQLite actuel `execution-router.js:78-82` ; arbitrage §3 |
| b3-veille | B3 | Veille, requêtes booléennes/dorks, RSS, TF-IDF, Hype Cycle, Tech Radar (D:315) | Texte structuré | Saisie numérique (ROI, Jaccard) | Analyses et classifications rédigées. | conforme (0/18) ; `atelier.html` pollué (D:447) | ANA |
| b3-windows-server | B3 | DHCP/DNS, AD DS/AGDLP, GPO, Hyper-V, PowerShell Ch.6 (D:316) | Texte structuré | Terminal simulé (PowerShell Ch.6), Saisie numérique | Règle 9 (filière Windows Server). | conforme (0/18) ; `atelier.html` pollué (D:446) | ANA + TERM (Ch.6) |
| b3-anglais | B3 | Anglais IT : acronymes, RFC 2119, e-mails, post-mortem, pitch/CV (D:317) | Texte structuré | QCM | Rédaction/correction en anglais. | partiel 11/18 (résidus Python, D:425) ; [Cas] 18 | ANA |
| b3-cloud-azure | B3 | ARM/CAF, Entra ID/RBAC, VNet/NSG, Blob, KQL, Bicep (D:318) | Texte structuré | Saisie numérique (CIDR, SLA), Terminal simulé (`az`, non retenu) | CLI et Bicep distants/déclaratifs (règle 9). | partiel 2/18 (`az3-c1-e1`, `az3-c3-e1`, D:431) ; [Cas] 6 | ANA |
| b3-cryptographie | B3 | César/Vigenère/OTP, AES, hachage/HMAC, RSA/ECC, PKI, TLS 1.3 (D:319) | Saisie numérique | Texte structuré, QCM | Calcul modulaire à la main ; SHA-256 à la main à retirer. | partiel 7/18 (`cr3-c1-e1`, `c1-e3`, `c2-e1`, `c2-e2`, `c3-e3`, `c5-e1`, `c6-e2`, D:391-394, D:423) ; [Cas] 8 | NUM |
| b3-google-cloud | B3 | Hiérarchie GCP, `gcloud`, IAM YAML, GKE, VPC, Terraform HCL (D:320) | Texte structuré | Saisie numérique | Règle 9 (cloud). | partiel 1/18 (`gcp3-c1-e3`, D:408) ; [Cas] 5 | ANA |
| b3-hacking | B3 | Cadre légal/CVSS, OSINT `dig`, `nmap`, OWASP, priv-esc, Sigma/YARA (D:321) | Terminal simulé | Texte structuré (CVSS, Sigma, rapport) | Scénarios scriptés `dig`/`nmap`/`find`/`ssh`. | partiel 1/18 (`hk3-c4-e3` web shell avant Ch.6, D:405) ; [Cas] 4 | TERM (scénarios figés) |
| b3-cloud-aws | B3 | AWS, `aws` CLI, IAM JSON, EC2/ALB, VPC, S3/RDS, Lambda (D:322) | Texte structuré | Saisie numérique (CIDR, RCU) | Règle 9 (cloud). | conforme Déc.1 strict (0/18, E:120) ; [Cas] 1 | ANA |
| b3-supervision | B3 | SLA/MTBF, SNMP, Syslog, Nagios/Zabbix, PromQL, ELK (D:323) | Texte structuré | Saisie numérique, Terminal simulé (`snmpget`) | Configurations et diagnostics rédigés. | partiel 5/18 (`sup3-c2-e3`, `c3-e2`, `c3-e3`, `c1-e1`, `c1-e3`, D:395-397, D:432) ; [Cas] 2 | ANA (+ NUM) |
| b3-voip | B3 | Nyquist/codecs/MOS, SIP/SDP/RTP, Asterisk (`extensions.conf`), Erlang B (D:324) | Texte structuré | Saisie numérique (Erlang B, bande passante) | Dialplan/configs Asterisk = fichiers déclaratifs (règle 8). | partiel 2/18 (`vo3-c1-e2`, `vo3-c1-e1`, D:406, D:434) ; [Cas] 2 | ANA (+ NUM) |
| b3-virtualisation | B3 | Hyperviseurs, vCenter, vSAN/MPIO, vSwitch/VDS, HA/DRS/vMotion, CBT (D:325) | Saisie numérique | Texte structuré | Dimensionnement et ratios (overcommit, vMotion) ; diagnostics en secondaire. | partiel 15/18 (13 `:.1f/.2f` + `vrt3-c6-e1` + `vrt3-c6-e2`, D:424) ; [Cas] 18 | NUM |

## 3. Décomptes et décisions du propriétaire

| format principal | B1 | B2 | B3 | total |
|---|---:|---:|---:|---:|
| Texte structuré | 9 | 9 | 14 | **32** |
| Éditeur du langage enseigné | 7 | 9 | 2 | **18** |
| Saisie numérique | 4 | 3 | 3 | **10** |
| Terminal simulé | 3 | 3 | 4 | **10** |
| Éditeur pseudo-code | 1 | 0 | 0 | **1** |
| QCM (jamais principal) | 0 | 0 | 0 | **0** |
| **Total** | 24 | 24 | 23 | **71** |

Cours dont la décision revient au propriétaire (ambiguïté réelle) :
1. `b3-algo` : Python annoncé mais 0 bloc de code ; alternatives pseudo-code ou saisie numérique.
2. `b1-projet` : Texte structuré retenu ; Tkinter/PostgreSQL non exécutables, éditeur Python possible pour les parties pures.
3. `b1-vb-excel`, `assembleur` : éditeur d'un langage sans moteur (VBA, x86) ; sinon Texte structuré.
4. `react`, `api-rest-flask` : éditeur retenu, mais exécution React/Flask à construire (ou Texte structuré).
5. `b3-sql` : moteur PostgreSQL (PGlite/sandbox) ou retour du cours à SQLite.
6. Cisco IOS (`b1-ccna1`, `ccna`, `b3-reseau-lan`) : terminal retenu ; texte structuré si IOS jugé non simulable.
7. Fichiers déclaratifs (Dockerfile, YAML, Terraform, `pf.conf`, Dialplan) : Texte structuré retenu, éditeur coloré possible (`b3-devops`, `b3-document-technique`, `b3-voip`, `b3-pfsense`, clouds).
8. `epreuves` : principal mixte (éditeur retenu, 3/8) ; `b3-hacking` : scénarios `nmap` figés acceptables ?

## 4. Écarts avec D

| cours | D | ce plan | raison |
|---|---|---|---|
| rd_winserver | Terminal simulé | Texte structuré | Filière Windows Server harmonisée avec `b3-windows-server` (E:104) ; cours centré concepts/GPO, `wbadmin` ponctuel. |
| admin-vm | Terminal simulé | Texte structuré | 0 commande LVM/Proxmox enseignée (§5) ; le cours reste conceptuel et chiffré. |
| b3-firewall | Terminal simulé | Texte structuré | Aligné sur `b3-pfsense` ; `iptables` seulement au Ch.6. |
| b1-anglais | QCM | Texte structuré | E:125 : QCM jamais principal. |
| b1-cyber | QCM | Texte structuré | E:125. |
| masterclass-apprendre | QCM | Texte structuré | E:125. |
| Cyber securite B2 | QCM | Texte structuré | E:125. |
| uiux | QCM | Texte structuré | E:125. |
| b1-bureautique | Saisie numérique | Texte structuré | Formules saisies (`=SOMME`, `=SI`, `=NB.SI`) ; E:104 point 4. |
| b1-virtualisation | Saisie numérique | Texte structuré | Récit + questions de compréhension/réflexion (`AGENTS.md`, D:103). |
| b1-projet | Éditeur langage (Python/SQL) | Texte structuré | Tkinter/PostgreSQL non exécutables ; incohérence soulevée en E:97. |
| epreuves | Saisie numérique (1er format de D:132) | Éditeur langage | Plus fréquent des formats cibles (C#/PHP/Java = 3/8) ; D:31 le rangeait sous QCM (contradiction E:102). |

Écarts secondaires : Dockerfile/YAML/Terraform/Dialplan classés Texte structuré et non éditeur (`b3-devops`, `b3-document-technique`, `b3-github`, `b3-voip`, `docker`, clouds). Écarts de statut Déc.1 repris de E : `php` 2/18, `b1-projet` faux positif, `probabilites` >=2/18, `b1-ccna1` >=1/18, `RD-RO` >=9/20, `b1-algebre` 3/18, B3 recomptés en règle stricte (`[Cas N]` sans résidu = dette de format, E:92).

## 5. Vérifications ciblées (hors D et E)

| point | commande/lecture | résultat |
|---|---|---|
| `server/courses.js` | `Object.keys(COURSES)` | 71 clés (24 B1, 24 B2, 23 B3), toutes présentes ci-dessus. |
| exécution locale | `assets/js/execution-router.js:45-84` | seuls python, javascript, pseudo-code, sql en local ; le reste va au serveur. |
| VBA / assembleur | `server/services/execution/languages.js:21-42` | aucun id `vba` ni `asm`/`nasm`. |
| `admin-vm` | `grep lvcreate|pvcreate|vgcreate|qm |pct |virsh` dans `admin-vm/chapitres` et `server/content/admin-vm*` | 0 occurrence ; `server/content/admin-vm.js:41` annonce néanmoins des scripts PowerShell. |
| Windows Server | `rd_winserver/chapitres/chapitre6.html:85`, `b3-windows-server/chapitres/chapitre6.html:102` | cmdlets/`wbadmin` présents, ponctuels. |
| notation tolérante | `server/exercises/runner.js:164-217` | tolérance virgule/point/numérique déjà gérée côté serveur (mode `analyse`). |
| Terminal simulé | recherche dans `assets/js` | aucun composant ; il reste à construire (brique n°1). |
| NON VÉRIFIÉ | exécution client de l'éditeur `preparation-web` ; Flask sur Piston/Oanor ; PDO MySQL (`b1-php` Ch.8) ; nombre exact d'exercices à convertir vers le terminal pour `b1-ccna1`, `ccna`, `b1-linux` hors Déc.1 | non contrôlés. |
