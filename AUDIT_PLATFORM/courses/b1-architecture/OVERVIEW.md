# Audit du cours : `b1-architecture` — Circuit logique & architecture des ordinateurs (`B1`)
> **Navigation Cours `b1-architecture`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-architecture` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **49** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **18/49 (36.7 % strict)**, **31/49 (63.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[17, 16, 16, 0]` |
| **Flashcards** | **31** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **84** tests (`[Cas N]` : 4, `[Question N]` : 14, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / Parcours** : `b1-architecture` (`Circuit logique & architecture des ordinateurs`), niveau **Bachelor 1**, mode **généré** (`scripts/generate-courses.js` + `scripts/generate-code-labs.js`).
- **Périmètre inspecté** :
  - Contenu JS : `server/content/b1-architecture.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`.
  - Pages HTML générées (13 fichiers) : `index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`.
  - Catalogue d'exercices : `server/exercises/b1-architecture.js` (18 exercices, `ar-c1-e1` à `ar-c6-e3`), moteur `runner.js`, `routes/qcm.js`, `routes/exercises.js`.
  - Supports bruts (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/Circuit logique et architecture des ordinateurs/`, **57 fichiers au total**) : les **9 documents PDF/DOCX** ont été extraits et lus intégralement (`pdftotext` et Python `zipfile`/XML), les **48 images `.jpg`** ont toutes été inventoriées avec dimensions et **5 échantillons représentatifs** ont été inspectés visuellement via `read_file`. Note : dans `Fiche revision Architecture.pdf`, deux figures/équations scannées en image (`B/3` et `B/4`) ne contiennent pas de calque texte extractible par `pdftotext`.
- **Prérequis déclarés vs réels** : Introduction B1 à l'architecture des ordinateurs et à la logique numérique. En pratique, les chapitres 1–6 sont très progressifs et accessibles, **sauf** deux fractures majeures : (1) la page `exercices/exercices.html` bascule vers une architecture des ordinateurs niveau B2/B3 (AMAT/cache L1, IEEE 754, PCIe, aléas pipeline RAW/WAR/WAW, MESI, loi d'Amdahl, NUMA, RAID 10, TDP) jamais enseignée dans les chapitres ; (2) plusieurs encadrés des chapitres 2, 4, 5 et 6 injectent de la syntaxe **shell Bash** (`&&`, `||`, `!=`, `-ge`, `case`, `if imbriqué`) étrangère au sujet.
- **Objectifs annoncés** : Maîtriser les définitions et unités informatiques, les systèmes de numération (binaire, octal, hexadécimal, BCD, ASCII), les nombres signés et l'arithmétique binaire, les circuits combinatoires (portes, Boole, Karnaugh, additionneur/décodeur/multiplexeur), les circuits séquentiels (bascules RS/D/JK, registres, compteurs) et l'architecture matérielle d'un PC (von Neumann, composants, périphériques).
- **Statistiques exactes observées** :
  - Chapitres : **6** (`Chapitre 1` à `Chapitre 6`, bien que `pages.js:54` annonce par erreur *"quatre chapitres"*!)
  - QCM de chapitres : **49** questions (`8 + 8 + 9 + 8 + 8 + 8`, 0 défaut structurel)
  - Banque `mastery` (`pages.js:468`) : **10** questions (0 troncature au regex `qcm.js:124-128`, car 0 apostrophe échappée `\'`)
  - Flashcards (`cartes.html`) : **31** cartes
  - Examens blancs (`simulateur-examen.html`) : **2** sujets + 10 QCM finaux
  - Exercices (`server/exercises/b1-architecture.js`) : **18** (`3 × 6` chapitres), tous en `language: "analyse"` (`Étude de cas`). Exécution automatisée des `solution` via `runner.js` + `execService.execute` : **18/18 passent**.
- **Appréciation structurée** : Le cœur du cours (Ch1–Ch6) et les **14 exercices refondus en `[Question N]`** comptent parmi les plus solides de Cluster 02 sur le plan strictement disciplinaire (arithmétique binaire, C2, portes, Karnaugh, bascules D/JK, von Neumann). En revanche, quatre anomalies lourdes entachent l'expérience réelle de l'apprenant : (1) la promesse **Bash** omniprésente dans les métadonnées, `atelier.html` (avec faute *"grâce à la par décomposition"*) **et directement dans le corps des chapitres 2, 4, 5 et 6** ; (2) **4 exercices `[Cas N]` non refondus** (`ar-c1-e2`, `ar-c2-e1`, `ar-c4-e3`, `ar-c5-e2`) dont le format attendu est masqué côté client, avec notamment **`ar-c1-e2`** qui contredit Ch1 sur les unités IEC et impose une division exacte à **10 décimales** (`0.0009765625 mo`) ; (3) **`exercices/exercices.html`** complètement hors programme (B2/B3) ; (4) un dossier brut très désordonné contenant un **PDF de statistiques descriptives** hors sujet (`SERIES D'EXERCICES COLLEGE DE PARIS.pdf`) et **48 photos WhatsApp** de TP matériel.

---


---

## CONSTATS_PROVISOIRES

- **`LANG-C02-04` — Gravité : CRITIQUE** — **Annonces Bash, tutoriel `atelier.html` cassé et intrusions syntaxiques shell dans 4 chapitres**
  - *Preuves exactes* : `server/content/b1-architecture.js:12-14,45`, `pages.js:117,147-216` (`Ctrl + Entrée`, `Entrée du programme`, tutoiement `déplie... saisis-les`, faute grammaticale `:170` *"grâce à la par décomposition"*), **et** intrusions dans les chapitres : `chapitres-1-3.js:395-400` (`((16 - v) mod 16)`), `chapitres-4-6.js:97` (*« opérateurs du shell : `&&` (ET), `||` (OU), `!=` »*), `chapitres-4-6.js:238-244` (*« if imbriqué 00/10/01/11 »*), `chapitres-4-6.js:394` (*« un case par famille »*, `"-ge"`).
  - *Impact* : L'apprenant en électronique numérique se voit enseigner que l'algèbre de Boole s'écrit en shell Bash (`&&`, `-ge`, `case`) et suit un tutoriel d'atelier inapplicable à l'interface `analyse`.
  - *Remédiation* : Purger toutes les mentions Bash/shell de `b1-architecture.js`, `chapitres-1-3.js`, `chapitres-4-6.js` et `pages.js`, corriger la phrase à `pages.js:170` et réécrire `atelier.html` au vouvoiement pour `analyse`.

- **`PED-C02-08` — Gravité : CRITIQUE** — **Page `exercices/exercices.html` hors programme niveau B2/B3**
  - *Preuves exactes* : `server/content/b1-architecture/pages.js:523-597`, `b1-architecture/exercices/exercices.html` — évalue espace d'adressage 32/64 bits, registres (`PC, IR, MAR, MBR, Accumulateur`), cycle `Fetch-Decode-Execute`, **AMAT / hit rate 95 %**, **RISC vs CISC**, **IEEE 754**, **PCIe lanes**, **aléas pipeline (RAW/WAR/WAW)**, **MESI**, **Loi d'Amdahl**, **NUMA**, **ECC / RAID 10**, **TDP** — absents des 6 chapitres.
  - *Impact* : Bloque totalement un étudiant B1 qui termine le Ch6 sur les composants PC et périphériques.
  - *Remédiation* : Réécrire `exercices/exercices.html` sur les acquis réels de Ch1–Ch6 (ex. situation-problème *« Équiper un cybercafé »* du `TD_1` officiel, conversions base 2/8/10/16, C2, Karnaugh, bascules JK et dimensionnement de poste).

- **`EXO-C02-13` — Gravité : CRITIQUE** — **`ar-c1-e2` contredit la norme IEC du Ch1 et exige 10 décimales exactes (`0.0009765625 mo`)**
  - *Preuves exactes* : `server/exercises/b1-architecture.js:60-99` impose `1 mo = 1024 ko` juste après un Ch1 qui proscrit cet usage au profit du `Kio`/`Mio`, masque `examples[0].expected` côté client (`index.js:117-119`), et `tests[1]` exige `1 ko : 0.0009765625 mo` au chiffre près.
  - *Impact* : Crée une confusion immédiate entre `ko`/`Kio` et provoque des échecs mécaniques sur un calcul à 10 décimales sans tolérance d'arrondi.
  - *Remédiation* : Refondre `ar-c1-e2` en `[Question N]` utilisant les unités IEC explicites (`Kio`/`Mio`/`Gio`) tout en expliquant l'usage historique binaire de `Fiche revision` Q2, et éviter les inverses à 10 décimales.

- **`EXO-C02-14` — Gravité : ÉLEVÉE** — **3 autres exercices `[Cas N]` non refondus (`ar-c2-e1`, `ar-c4-e3`, `ar-c5-e2`) avec format caché et reste Bash**
  - *Preuves exactes* : `server/exercises/b1-architecture.js:152-191` (`ar-c2-e1`, `decimal=`), `566-605` (`ar-c4-e3`, inversion non standard `a b` → `ba` + hint Bash `if imbrique ou un case`), `658-697` (`ar-c5-e2`, `# Données : 5` / `# Données : 0` non libellés). Tous ont `examples[0].expected` supprimé côté client (`index.js:117-119`, `generate-code-labs.js:125`) et pas de `test.hint` envoyé (`routes/exercises.js:266-267`).
  - *Impact* : Rompt la qualité homogène des 14 exercices `[Question N]` et piège l'étudiant sur la syntaxe exacte des réponses.
  - *Remédiation* : Passer `ar-c2-e1`, `ar-c4-e3` et `ar-c5-e2` au format `[Question N]` (sans `# Données : <compteur>` ni `case`), en respectant l'ordre naturel MSB→LSB dans le décodeur.

- **`PED-C02-09` — Gravité : MOYENNE** — **Incohérences textuelles (« quatre chapitres » au lieu de 6, « 80 Mbps transfert », « complements »)**
  - *Preuves exactes* : `pages.js:54` (*« déroule quatre chapitres »* pour 6 réels) ; `"transfert"` employé comme verbe dans `chapitres-1-3.js:111`, QCM Ch1 Q7 et `pages.js:470` (`mastery` M2 : *"Un lien de 40 Mbps transfert au plus…"*) ; `chapitres-4-6.js:325` (*« complements »* au lieu de *complémentée*).
  - *Impact* : Nuit à la crédibilité éditoriale du cours.
  - *Remédiation* : Corriger *"six chapitres"*, *"transfère"* (3 occurrences) et *"complémentée"*.

- **`SRC-C02-03` — Gravité : MOYENNE** — **Absence de schémas de portes/chronogrammes et omission de sections clés du support PDF et du TP/TD1**
  - *Preuves exactes* : `Support cours...pdf` pp. 32–55 (symboles distincts/rectangulaires et chronogrammes), pp. 23–24 (opérations binaires posées), pp. 56–58 (`74HC04` analogique→logique), pp. 97–108 (registres `PC`/`IR`/`Flags`, bus, boot), `TP ATO-Démontage UC.pdf` (sécurité ESD/démontage) et `TD_1` (situation-problème cybercafé) absents ; les chapitres n'ont aucun SVG pour les portes logiques ni les chronogrammes.
  - *Impact* : Rend l'étude des portes, bascules et du matériel PC plus abstraite que le cours original du Prof. Ayivi-Togbassa.
  - *Remédiation* : Ajouter des schémas SVG propres (portes logiques et chronogrammes D/JK), un résumé du cycle pré-boot/boot/sécurité ESD, et intégrer le cas *« Équiper un cybercafé »*.

- **`SRC-C02-04` — Gravité : FAIBLE** — **Dossier d'archive brute pollué par un PDF hors sujet et 48 photos WhatsApp redondantes**
  - *Preuves exactes* : `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Circuit logique et architecture des ordinateurs/EXO CIRCUIT LOGIQUE/PHOTO/SERIES D'EXERCICES COLLEGE DE PARIS.pdf` est un polycopié de **statistiques descriptives** (BOUWE Abalo, 11/11/2025) ; le même dossier contient 48 `.jpg` WhatsApp du TP démontage PC HP Pro dont plusieurs doublons binaires et copies.
  - *Impact* : Peut induire en erreur un auteur ou outil automatisé qui mapperait ce PDF de statistiques vers `b1-architecture`.
  - *Remédiation* : Signaler dans le manifeste d'archives que `SERIES D'EXERCICES COLLEGE DE PARIS.pdf` relève de `b1-stats` et non de `b1-architecture`.
