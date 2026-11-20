# Audit du cours : `b1-ccna1` — CCNA 1 (`B1`)
> **Navigation Cours `b1-ccna1`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-ccna1` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **19/48 (39.6 % strict)**, **27/48 (56.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **31** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **85** tests (`[Cas N]` : 8, `[Question N]` : 10, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / Parcours** : `b1-ccna1` (`CCNA 1 — réseaux, Ethernet, routage et CLI Cisco`), niveau **Bachelor 1**, mode **généré** (`scripts/generate-courses.js` + `scripts/generate-code-labs.js`).
- **Périmètre inspecté** :
  - Contenu JS : `server/content/b1-ccna1.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`.
  - Pages HTML générées (13 fichiers) : `index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`.
  - Catalogue d'exercices : `server/exercises/b1-ccna1.js` (18 exercices, `cc-c1-e1` à `cc-c6-e3`), moteur `runner.js`, `routes/qcm.js`, `routes/exercises.js`.
  - Supports bruts (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/CCNA1/`, **2 fichiers**) : `COURS CCNA1_CDP_PROF AHOULOUMI.pdf` (144 pages lues intégralement via `pdftotext`) et `CHAPITRE 1_2_3_COURS CCNA1_CDP_PROF AHOULOUMI.pptx` (65 slides lues intégralement via Python `zipfile` + XML).
- **Prérequis déclarés vs réels** : Introduction aux réseaux Cisco B1. En réalité, **deux exercices critiques supposent des prérequis non fournis** au moment où l'élève les rencontre : `cc-c1-e2` (Ch1) exige `MDI / MDI-X / Auto-MDIX` qui ne sont enseignés qu'au Ch3, et `cc-c4-e1` (Ch4) exige un `ET logique bit à bit` sur des préfixes `/25`, `/31`, `/32` jamais expliqués dans `b1-ccna1`. De plus, `exercices/exercices.html` suppose des notions avancées (IPv6, Port Security, `ping`/`traceroute`, `service password-encryption`) totalement absentes des chapitres.
- **Objectifs annoncés** : Maîtriser les composantes réseau et câblages (cuivre/fibre), les modèles TCP/IP et OSI, Ethernet 802.3, les WAN/routage IPv4, la navigation CLI Cisco IOS et la sécurisation de base d'un commutateur Catalyst.
- **Statistiques exactes observées** :
  - Chapitres : **6** (`Chapitre 1` à `Chapitre 6`)
  - QCM de chapitres : **48** questions (`8 × 6`, 0 défaut structurel)
  - Banque `mastery` (`pages.js:466`) : **10** questions (0 troncature au regex `qcm.js:124-128`, malgré 2 lignes à apostrophes échappées `\'` dans les `stem`)
  - Flashcards (`cartes.html`) : **31** cartes
  - Examens blancs (`simulateur-examen.html`) : **2** sujets + 10 QCM finaux
  - Exercices (`server/exercises/b1-ccna1.js`) : **18** (`3 × 6` chapitres), tous en `language: "analyse"` (`Étude de cas`). Exécution automatisée des `solution` via `runner.js` + `execService.execute` : **18/18 passent**.
- **Appréciation structurée** : Les 6 chapitres forment un condensé fidèle et techniquement actualisé du cours Odom CCNA 200-301 (le rédacteur a même corrigé des erreurs du PDF source sur la silice à 1550 nm et mis à jour RSA 2048 bits IOS XE 17.10). Toutefois, le cours présente des **défauts pédagogiques et pratiques majeurs** : (1) même mensonge **Bash** et même **`atelier.html` cassé** que les autres cours `analyse` ; (2) **lot hybride 10 `[Question N]` / 8 `[Cas N]`** où les 8 `[Cas N]` masquent leur format attendu et réduisent Ch6 (configuration CLI Cisco !) à de simples comparaisons de chaînes fictives (`passwordlogin passwordlogin` → `OK`, drapeaux `std`/`st`/`-`) sans faire taper une seule commande IOS ; (3) **rupture de progression grave en Ch1 (`cc-c1-e2`)** et notion de **domaine de collision** testée dans `cc-c3-e3` sans jamais avoir été définie dans la leçon ; (4) **`exercices/exercices.html`** hors programme (`IPv6`, `Port Security`, `ping`, `CSMA/CD`).

---


---

## CONSTATS_PROVISOIRES

- **`LANG-C02-03` — Gravité : CRITIQUE** — **Fausse promesse Bash et tutoriel `atelier.html` incompatible avec l'UI `analyse`**
  - *Preuves exactes* : `server/content/b1-ccna1.js:11-12,46`, `chapitres-1-3.js:12`, `chapitres-4-6.js:14`, `pages.js:116,146-215` (*« s'exercent tous en Bash »*, *« Ctrl + Entrée exécute le script »*, *« Trois lignes attendues : déplie Entrée du programme et saisis-les »*). En `analyse`, `code-lab.js` masque `runBtn` et `stdinBlock`.
  - *Impact* : Désoriente l'apprenant qui ne trouve aucun bouton d'exécution ni zone `stdin`.
  - *Remédiation* : Supprimer toute mention Bash/exécution/stdin dans le cours et réécrire `atelier.html` au vouvoiement pour l'interface réelle d'étude de cas.

- **`EXO-C02-09` — Gravité : CRITIQUE** — **`cc-c1-e2` placé au Chapitre 1 avec prérequis du Chapitre 3 et indice 3 erroné**
  - *Preuves exactes* : `server/exercises/b1-ccna1.js:62-101` (Ch1) évalue `MDI`, `MDI-X`, `Auto-MDIX` et le brochage droit/croisé qui ne sont enseignés qu'au Ch3 (`chapitres-1-3.js:335-355`), faisant doublon avec `cc-c3-e2`. De plus, `hints[2]` (`:73`) écrit *« MDI à MDI (PC-PC, switch-switch) »* alors que deux commutateurs forment une liaison **`MDI-X à MDI-X`**.
  - *Impact* : Met l'étudiant en échec dès le Chapitre 1 sur des notions encore inconnues et lui enseigne une propriété matérielle fausse.
  - *Remédiation* : Remplacer `cc-c1-e2` par un exercice portant exclusivement sur les composantes réseau du Ch1 (pare-feu, IDS/IPS, L2/L3, pont/hub), et corriger *"MDI-X à MDI-X"* si réutilisé en Ch3.

- **`EXO-C02-10` — Gravité : CRITIQUE** — **`cc-c4-e1` exige `/25`, `/31`, `/32` et un `ET logique bit à bit` non enseignés en Ch4**
  - *Preuves exactes* : `server/exercises/b1-ccna1.js:467-506` (tests `/25`, `/31`, `/32`, `hints[2]` *"ET logique bit à bit"*) vs `chapitres-4-6.js:65-71` (un seul exemple trivial `/24` sans arithmétique de masque).
  - *Impact* : L'élève B1 est bloqué sans outil méthodologique ni exemple de format de sortie (`expected` masqué).
  - *Remédiation* : Enseigner le calcul d'adresse réseau par `ET logique` et le passage `/24.. /32` dans le Ch4 avant de le tester, ou limiter `cc-c4-e1` aux cas enseignés et passer l'exercice en `[Question N]`.

- **`EXO-C02-11` — Gravité : CRITIQUE** — **Exercices du Chapitre 6 (`cc-c6-e1..e3`) factices sans aucune commande Cisco IOS réelle + bug d'indice `transportinputssh`**
  - *Preuves exactes* : `server/exercises/b1-ccna1.js:780-899` (`cc-c6-e1` compare deux chaînes égales `passwordlogin passwordlogin` → `OK`, `hints[2]` cite `transportinputssh` contre `transportinput` attendu ; `cc-c6-e2` appaire `1 svi` ; `cc-c6-e3` décode `std`/`st`/`-`) + les 8 exercices `[Cas N]` (`cc-c1-e2`, `e3`, `cc-c2-e3`, `cc-c4-e1`, `cc-c5-e1`, `cc-c6-e1..e3`) souffrent du masquage client de `examples[0].expected` (`index.js:117-119`, `generate-code-labs.js:125`).
  - *Impact* : L'apprenant valide le module « Configuration du commutateur » sans avoir jamais saisi une seule vraie commande IOS (`enable secret`, `crypto key generate rsa`, `interface vlan 1`, `logging synchronous`).
  - *Remédiation* : Convertir les 8 `[Cas N]` au format `[Question N]` et réécrire `cc-c6-e1..e3` autour de vraies séquences de commandes IOS à rédiger ou corriger.

- **`PED-C02-05` — Gravité : CRITIQUE** — **Page `exercices/exercices.html` hors programme CCNA 1 B1**
  - *Preuves exactes* : `server/content/b1-ccna1/pages.js:521-590`, `b1-ccna1/exercices/exercices.html` : évalue `service password-encryption`, `write memory`, `VLSM /30 /31` + broadcast, `CSMA/CD` détaillé, `ping`, `traceroute`, champs IPv4 `6`/`17`, **IPv6 GUA et `fe80::`**, **Port Security** (`mac-address sticky`, `violation shutdown`), `show ip interface brief`, `show arp`, `banner motd` — aucun enseigné dans Ch1–Ch6.
  - *Impact* : Rupture totale d'alignement entre le cours et son dossier de synthèse/entraînement.
  - *Remédiation* : Réécrire `exercices/exercices.html` sur les seules compétences des chapitres 1 à 6.

- **`EXO-C02-12` — Gravité : ÉLEVÉE** — **Notion « domaine de collision » testée dans `cc-c3-e3` sans être définie dans les chapitres 1–3**
  - *Preuves exactes* : `server/exercises/b1-ccna1.js:405-466` (Q7, `hints[2]`, `examples[0]`) vs `chapitres-1-3.js:1-448` (zéro définition de *domaine de collision*).
  - *Impact* : L'élève découvre une notion d'examen au détour d'un indice d'exercice.
  - *Remédiation* : Ajouter un paragraphe explicite sur les domaines de collision (hub partagé vs micro-segmentation du commutateur L2) dans le Ch3 (`chapitres-1-3.js:359-399`).

- **`PED-C02-06` — Gravité : MOYENNE** — **Contradiction TCP/IP couche 3 (`réseau` vs `internet`) et coquilles rédactionnelles Ch4/Ch6**
  - *Preuves exactes* : `chapitres-1-3.js:214` (L3 = `"réseau"`) vs `cc-c2-e3` (`b1-ccna1.js:251-295`, `PPTX` slide 44, `PDF` p. 46 = `"internet"`) ; `chapitres-4-6.js:109` (`chapitre4.html` : *"le vieux **cabeau** de liaison"*) ; `chapitres-4-6.js:429` (`"exec-timeout minutes seconds"`).
  - *Impact* : Risque d'erreur sur `cc-c2-e3` si l'étudiant reprend le terme du Ch2 (`reseau`) et manque de relecture.
  - *Remédiation* : Rétablir `"internet"` dans `chapitres-1-3.js:214` (en notant l'équivalence OSI couche réseau) et corriger `"cabeau"` et `"seconds"`.

- **`SRC-C02-02` — Gravité : MOYENNE** — **Omissions pratiques et sans-fil par rapport au support source du Prof. Ahoulioumi**
  - *Preuves exactes* : `COURS CCNA1_CDP_PROF AHOULOUMI.pdf` pp. 22–23 (AP autonome/léger/WLC), pp. 36–38 & 72 (multimode/monomode), pp. 108–119 (PuTTY 9600-8N1, aide `?`, `hostname`) et p. 124 (TACACS+/RADIUS) absents des chapitres 1–6 (tandis que les corrections scientifiques `1550 nm` et `2048 bits` RSA IOS XE 17.10 sont excellentes).
  - *Impact* : Moins de guidage pratique sur la connexion console réelle et le Wi-Fi d'entreprise.
  - *Remédiation* : Ajouter un encart `PuTTY 9600-8N1 + ?` au Ch5 et une brève comparaison AP autonome/WLC au Ch1 ou Ch3.
