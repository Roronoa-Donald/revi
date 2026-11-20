# Audit du cours : `b1-reseaux` — Architecture des réseaux (`B1`)
> **Navigation Cours `b1-reseaux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-reseaux` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **19/48 (39.6 % strict)**, **32/48 (66.7 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **31** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **61** tests (`[Cas N]` : 15, `[Question N]` : 3, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / Parcours** : `b1-reseaux` (`Architecture des réseaux B1 — OSI, TCP/IP, adressage, sous-réseaux`), niveau **Bachelor 1**, mode **généré** (`scripts/generate-courses.js` + `scripts/generate-code-labs.js`).
- **Périmètre inspecté** :
  - Contenu JS : `server/content/b1-reseaux.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`.
  - Pages HTML générées (13 fichiers) : `index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`.
  - Catalogue d'exercices : `server/exercises/b1-reseaux.js` (18 exercices, `re-c1-e1` à `re-c6-e3`), moteur `runner.js`, `local-runner.js`, `routes/exercises.js`, `routes/qcm.js`, `assets/js/code-lab.js`.
  - Supports bruts (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/Architecture réseau/`, 12 fichiers) : `ARCHITECTURE DES RESEAUX - COLLEGE DE PARIS -1.pdf`, `-2.pdf`, `-3.pdf` (inspectés via `pdftotext` et déduplication), `projet1.fls` (archive ZIP/XML Filius 2.9.4 inspectée), `video du cours/Media01.mp4` à `Media08.mp4` (listés, non transcrits car fichiers vidéo binaires).
- **Prérequis déclarés vs réels** : Aucun prérequis réseau préalable n'est exigé à l'entrée (niveau débutant B1). En pratique, les chapitres 5–6 exigent des bases d'arithmétique binaire (puissances de 2, conversion octet ↔ binaire) brièvement rappelées sans réelle progression d'entraînement, et la page `exercices/exercices.html` suppose des notions avancées hors programme (RFC 1918, NAT/PAT, STP, architecture 3 tiers, calcul complet réseau/broadcast).
- **Objectifs annoncés** : Maîtriser les échelles/architectures réseau, topologies/supports, modèles OSI et TCP/IP, adressage MAC/IP/ARP et sous-réseautage (VLSM/CIDR).
- **Statistiques exactes observées** :
  - Chapitres : **6** (`Chapitre 1` à `Chapitre 6`)
  - QCM de chapitres : **48** questions (`8 × 6`, 0 défaut structurel dans les HTML générés)
  - Banque `mastery` (`pages.js:440`) : **10** questions (dont **1 corrompue** au parsing côté `server/routes/qcm.js:128`)
  - Flashcards (`cartes.html`) : **31** cartes
  - Examens blancs (`simulateur-examen.html`) : **2** sujets complets avec corrigés + 10 QCM finaux
  - Exercices (`server/exercises/b1-reseaux.js`) : **18** (`3 × 6` chapitres), tous en `language: "analyse"` (`Étude de cas`). Exécution automatisée des `solution` via `runner.js` + `execService.execute` : **18/18 passent**.
- **Appréciation structurée** : Le socle rédactionnel des 6 chapitres est clair, bien structuré par encadrés (`mémo`, `piège`, `méthode en 3 gestes`) et corrige même des erreurs des PDF sources (définitions `PAN`/`CAN`). En revanche, la qualité globale du produit pour un vrai apprenant B1 est **fortement dégradée** par quatre failles majeures : (1) la migration inachevée de **Bash vers `analyse`** laisse des instructions mensongères dans les métadonnées, `atelier.html` et les indices d'exercices ; (2) **15/18 exercices** sont restés d'anciennes grilles Bash sèches `[Cas N]` dont le format de sortie attendu est masqué côté client par `index.js:117-119` et `generate-code-labs.js:125` ; (3) **`re-c3-e1`** contient une erreur factuelle grave (`trame` classée en `1-physique`) et **`re-c5-e3`** un indice qui contredit son propre énoncé ; (4) **`exercices/exercices.html`** (`pages.js:495-573`) est un gabarit hors programme testant PDU, RFC 1918, NAT/PAT et STP jamais enseignés dans le cours.

---


---

## CONSTATS_PROVISOIRES

- **`LANG-C02-01` — Gravité : CRITIQUE** — **Annonces Bash mensongères et instructions cassées dans `atelier.html` (`analyse`)**
  - *Preuves exactes* : `server/content/b1-reseaux.js:11-12,43` (*« s'exercent tous en Bash »*, *« scriptée en Bash et réellement exécutée »*), `pages.js:116,146-212`, `b1-reseaux/atelier.html:66-142` (*« Ctrl + Entrée exécute le script »*, *« déplie Entrée du programme et saisis-les »*, tutoiement). Or `code-lab` est configuré en `data-language="analyse"` qui masque `runBtn` et `stdinBlock`.
  - *Impact* : L'apprenant cherche des boutons et panneaux (`Exécuter`, `Entrée du programme`) qui n'existent pas à l'écran et perd confiance dès l'atelier introductif.
  - *Remédiation* : Supprimer toute mention de Bash/exécution/stdin dans `b1-reseaux.js`, `chapitres-*.js` et réécrire intégralement `atelier.html` (`pages.js:140-215`) en vouvoiement pour expliquer l'interface réelle d'étude de cas (`analyse`).

- **`EXO-C02-01` — Gravité : CRITIQUE** — **Formats de sortie `[Cas N]` masqués côté client sur 15/18 exercices**
  - *Preuves exactes* : `server/exercises/index.js:117-119` efface `examples[].expected` dès que `language === 'analyse'`, `scripts/generate-code-labs.js:125` omet le bloc HTML `Sortie attendue`, et `server/routes/exercises.js:266-267` remplace `test.hint` par un message générique unique. Cela touche 15 exercices de `b1-reseaux.js` (`re-c1-e1..e3`, `re-c2-e1..e3`, `re-c3-e1`, `re-c3-e3`, `re-c4-e1`, `re-c4-e3`, `re-c5-e1`, `re-c5-e3`, `re-c6-e1..e3`), dont les `starter` gardent des lignes `# Données : 1`..`5` (héritées de `read n` Bash).
  - *Impact* : Un apprenant qui a pourtant la bonne réponse échoue sur la syntaxe exacte des compteurs (`lan : 0`, `speciales : 1/1`, `acces-reseau`, `255.255.255.128 (/25)`) sans jamais voir d'exemple complet ni de feedback ciblé.
  - *Remédiation* : Convertir les 15 exercices `[Cas N]` au format narratif `[Question N]` (comme `re-c3-e2`, `re-c4-e2`, `re-c5-e2`) OU afficher explicitement un gabarit complet de sortie attendue dans `brief`/`starter` et supprimer `# Données : <compteur n>`.

- **`EXO-C02-02` — Gravité : CRITIQUE** — **Erreur factuelle dans `re-c3-e1` (`trame : 1-physique`) et réponses divulguées dans l'entrée**
  - *Preuves exactes* : `server/exercises/b1-reseaux.js:248-287`, `chapitres/chapitre3.html:135` : `starter` donne `# Données : trame c1`, `paquet c3`, `mac c2`, `a c7` (donc le code de couche `c1..c7` est donné dans la question !), et `tests[1]` exige `trame : 1-physique`.
  - *Impact* : Enseigne et valide une erreur conceptuelle fondamentale (une trame appartient à la couche 2 Liaison de données, jamais à la couche 1 Physique).
  - *Remédiation* : Remplacer `re-c3-e1` par une classification sans code couche dans l'énoncé et classer `trame` exclusivement en `2-liaison`.

- **`EXO-C02-03` — Gravité : CRITIQUE** — **Indice 3 de `re-c5-e3` contredit frontalement l'énoncé et les tests**
  - *Preuves exactes* : `server/exercises/b1-reseaux.js:609-648` — `brief` et `tests` classent `127 -> boucle locale`, `224 -> classe D`, `240 -> classe E`, `0/255 -> reservee`, mais `hints[2]` indique : *« >=224 ou 127 -> reservee »*.
  - *Impact* : L'élève qui suit l'indice d'aide officiel obtient systématiquement faux aux cas de test `boucle locale` et `classe D/E`.
  - *Remédiation* : Corriger `hints[2]` (et remplacer `hints[0]` qui cite `if/elif` avec `-le` et `-ge`).

- **`PED-C02-01` — Gravité : CRITIQUE** — **Page `exercices/exercices.html` hors programme**
  - *Preuves exactes* : `server/content/b1-reseaux/pages.js:495-573`, `b1-reseaux/exercices/exercices.html` — les 12 mini-exercices et le dossier de synthèse évaluent les PDU (`Bit/Trame/Paquet/Segment/Données`), les plages privées `RFC 1918`, le `NAT/PAT`, le calcul complet d'adresse réseau/broadcast, le `Spanning Tree (STP)` et l'architecture hiérarchique 3 tiers, notions absentes des chapitres 1 à 6.
  - *Impact* : Rupture pédagogique brutale pour un étudiant B1 qui termine le Ch6 et se voit testé sur du CCNA 2.
  - *Remédiation* : Réécrire `pages.js:495-573` pour ne mobiliser que les compétences réellement enseignées dans Ch1–Ch6 (ou ajouter dans Ch3/Ch5/Ch6 les sections manquantes si elles font partie du référentiel B1 visé).

- **`EXO-C02-04` — Gravité : ÉLEVÉE** — **Corruption de `mastery` M8 par le parseur regex de `server/routes/qcm.js`**
  - *Preuves exactes* : `server/content/b1-reseaux/pages.js:440-465` (M8 : `opts: ['sur Internet', 'jamais au-delà d\'un routeur', 'dans toute l\'entreprise']`) + test exécuté contre `server/routes/qcm.js:124,128` : la regex produit `["sur Internet", "jamais au-delà d\\", ", ", "entreprise"]`.
  - *Impact* : En session API `/api/qcm/*`, l'option correcte (`correct: 1`) servie à l'apprenant est tronquée en `"jamais au-delà d\\"`.
  - *Remédiation* : Remplacer le parseur regex artisanal de `qcm.js:124-135` par une lecture JS/JSON structurée (ou échapper/remplacer les apostrophes droites échappées par `’` typographiques dans `pages.js`).

- **`EXO-C02-05` — Gravité : ÉLEVÉE** — **6 exercices contiennent des indices Bash dans un cours sans code exécutable**
  - *Preuves exactes* : `server/exercises/b1-reseaux.js` : `re-c2-e3` (`if`, `case`), `re-c3-e1` (`case`), `re-c3-e3` (`case`), `re-c5-e1` (`[0-9a-fA-F]`), `re-c5-e3` (`if/elif avec -le et -ge`), `re-c6-e2` (`1 << (8 - emprunt)`), `re-c6-e3` (`boucle while`).
  - *Impact* : Désoriente des étudiants B1 qui rédigent une étude de cas textuelle et reçoivent des consignes de syntaxe shell.
  - *Remédiation* : Réécrire tous ces `hints` en raisonnements métier réseau purs.

- **`PED-C02-02` — Gravité : MOYENNE** — **Contradictions internes (seuil P2P, `/31` en examen) et coquilles rédactionnelles**
  - *Preuves exactes* : Ch1 (`chapitres-1-3.js:69-70`) nie tout seuil P2P vs Examen blanc 1 (`pages.js:384` : *"dès une dizaine de postes"*) ; Ch6 (`chapitres-4-6.js:338-341`) enseigne `/31` RFC 3021 vs Examen blanc 2 (`pages.js:426`, `/30` = *"le plus petit bloc"*) ; Ch6 mélange `2^emprunt` et `$2^h - 2$` (`chapitres-4-6.js:313-315`) ; coquilles `"baies de disques dur"` (`chapitres-1-3.js:113`), `"Un information qui circule"` (`chapitres-1-3.js:329`), `"cities : conseille"` dans `re-c2-e2` solution (`b1-reseaux.js:204`), coaxial `10Base2` rejeté dans `re-c2-e2` alors qu'il est enseigné au Ch2.
  - *Impact* : Confusion sur les valeurs d'examen et manque de finition éditoriale.
  - *Remédiation* : Aligner les examens blancs sur les chapitres, uniformiser KaTeX au Ch6, corriger les 3 coquilles et distinguer `UTP`/`STP`/`Fibre`/`Coax` dans `re-c2-e2`.

- **`SRC-C02-01` — Gravité : MOYENNE** — **Omission des volets Télécoms/WAN, Cloud/DC et de la pratique simulateur (`projet1.fls` / Packet Tracer)**
  - *Preuves exactes* : `PDF1` pp. 72–82, `PDF2` pp. 5–27, `PDF3` pp. 5–15 et `projet1.fls` absents des 6 chapitres générés ; 8 vidéos `Media01-08.mp4` non exploitées ni transcrites (audit limité aux noms de fichiers pour les MP4).
  - *Impact* : Décalage entre l'intitulé/les supports réels du cours B1 (orientés aussi simulation Filius/Packet Tracer et WAN opérateur) et le périmètre purement théorique + grilles texte publié.
  - *Remédiation* : Documenter explicitement le périmètre couvert (ou intégrer un chapitre/TP guidé Filius/Packet Tracer avec captures et cas résolus).
