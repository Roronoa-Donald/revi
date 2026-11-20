# Audit du cours : `b1-architecture` — Circuit logique & architecture des ordinateurs (`B1`) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-architecture`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Généralités : ordinateur, système informatique et unités (`chapitre1.html`, `chapitres-1-3.js:23-189`)
- **A. Intro** : Progression culturelle et historique bien écrite, vocabulaire étymologique exact (*ordinare*, *informatique* 1962, *calculi*).
- **B. Explication** : Couvre système informatique, types d'OS (MS-DOS mono-tâche, préemptif vs collaboratif, RTOS, hyperviseurs), unités SI vs IEC et conversion `÷ 8` (`Mbps` ↔ `Mo/s`). **Coquille répétée** : `"80 Mbps transfert au plus"` au lieu de *"transfère"* dans le corps du chapitre (`chapitres-1-3.js:111`), dans le QCM Q7 (`:129`) ET dans `mastery` M2 (`pages.js:470`) !
- **C. Exemples** : Clairs (calcul temps de téléchargement, générations 1 à 5).
- **D. Mémorisation** : Méthode *"qualifier un élément du système en trois gestes"* et cartes efficaces.
- **E. Vérification / QCM** : 8 QCM justes sur le fond (même coquille `transfert` sur Q7). Mention *"exercices Bash"* en commentaire source (`:12`).

### Chapitre 2 — Systèmes de numération et conversions (`chapitre2.html`, `chapitres-1-3.js:191-327`)
- **A. Intro** : Relie Claude Shannon (interrupteurs 0/1) et le langage machine du processeur.
- **B. Explication** : Bit, quartet, octet, poids binaires, bases 2/8/10/16, conversions entières et fractionnaires (`0,625`), BCD et ASCII (A=65=`0x41`). **Intrusion Bash** : L'encadré `box('tech', 'Vérifier dans l’atelier')` (`chapitres-1-3.js:395-400` approx.) mentionne des instructions d'atelier scripté alors que le cours tourne en `analyse`.
- **C. Exemples** : Conversions pas-à-pas bien décomposées (`43`, `0,625`, `259` en BCD).
- **D. Mémorisation** : Méthode *"convertir sans se tromper"* claire.
- **E. Vérification / QCM** : 8 QCM valides et sans ambiguïté.

### Chapitre 3 — Nombres signés et arithmétique binaire (`chapitre3.html`, `chapitres-1-3.js:329-472`)
- **A. Intro** : Motivation claire (comment coder les nombres négatifs et soustraire par addition).
- **B. Explication** : SVA (+0 / -0), complément à 1, complément à 2 (`[-2^(n-1), 2^(n-1)-1]`), addition posée, débordement (`carry` vs overflow signé), multiplication par décalage gauche. **Manque vs source** : contrairement au PDF pp. 23–24, la soustraction posée, la multiplication binaire et la division euclidienne binaires sont omises (remplacées par le seul principe *« additionner le C2 »*).
- **C. Exemples** : Exemples sur 4 et 8 bits très pédagogiques (`7 + 1` sur 4 bits signés, `-5` = `1011`).
- **D. Mémorisation** : Méthode *"représenter un négatif en trois gestes"* efficace.
- **E. Vérification / QCM** : **9** QCM justes et progressifs.

### Chapitre 4 — Circuits logiques combinatoires (`chapitre4.html`, `chapitres-4-6.js:24-171`)
- **A. Intro** : Transition logique (algèbre de Boole → portes → synthèse).
- **B. Explication** : 8 portes logiques, lois de Boole et De Morgan, mintermes, Karnaugh (code Gray, enroulement cylindrique, tailles 1/2/4/8), additionneur complet, décodeur, multiplexeur. **Intrusion Bash critique** (`chapitres-4-6.js:97`, `chapitre4.html`) : *"Les portes s'écrivent avec les opérateurs du shell : `&&` (ET), `||` (OU), `!=` (différence, XOR)."* **Coquille linguistique** (`chapitres-4-6.js:325` approx. dans récap/résumé) : `"var toujours a 0 -> complements"` (au lieu de *complémentée*). Note : entités `&#772;` vérifiées propres dans le HTML final (0 double-échappement).
- **C. Exemples** : Simplification `ab + ab̄` et Karnaugh clairs, mais **aucun schéma visuel SVG** de portes logiques (uniquement symboles textuels et formules, alors que le support PDF et la `Fiche revision` Q6 insistent sur les symboles normalisés rectangulaires/distincts).
- **D. Mémorisation** : Méthode *"synthétiser un circuit en quatre gestes"* claire.
- **E. Vérification / QCM** : 8 QCM justes et bien construits.

### Chapitre 5 — Circuits séquentiels : bascules, registres et compteurs (`chapitre5.html`, `chapitres-4-6.js:173-315`)
- **A. Intro** : Distinction nette combinatoire (sans mémoire) vs séquentiel (état antérieur).
- **B. Explication** : Bascules RS (avec état interdit `R=S=1`), D synchrone (front montant/descendant), JK (`00, 01, 10, 11` toggle), entrées asynchrones set/reset prioritaires, registre à décalage, compteurs/décompteurs modulo $n$, diviseur de fréquence. **Intrusion shell** : `chapitres-4-6.js:238-244` recommande d'écrire *"un if imbriqué sur 00/10/01/11"* dans l'atelier.
- **C. Exemples** : Chronogrammes textuels front par front lisibles (bien qu'un vrai SVG chronogramme aiderait encore plus).
- **D. Mémorisation** : Méthode *"simuler une bascule en trois gestes"* bien structurée.
- **E. Vérification / QCM** : 8 QCM exacts et nuancés (ex. Q4 *"si son reset asynchrone est inactif"*, Q8 délai de propagation).

### Chapitre 6 — Architecture d'un PC et périphériques (`chapitre6.html`, `chapitres-4-6.js:317-467`)
- **A. Intro** : Passage au matériel concret de la tour PC.
- **B. Explication** : Modèle de von Neumann (UAL, UC, mémoire, E/S, bus), composants (carte mère, chipset, BIOS/UEFI, socket CPU et 4 critères de choix, RAM DIMM, HDD vs SSD/NVMe M.2, PCIe x16, PSU), périphériques (entrée, sortie, stockage, E-S tactile). **Intrusion shell** (`chapitres-4-6.js:394`, `chapitre6.html`) : *"Le classeur de périphériques de l'atelier : un case par famille (entree/sortie/double)"* et référence à *"deux seuils avec -ge"*. **Manque** : aucun transfert des connaissances pratiques de sécurité matérielle du TP officiel (`TP ATO-Démontage UC.pdf` : décharge condensateurs, bracelet ESD, pâte thermique, détrompeurs).
- **C. Exemples** : Qualification de poste multimédia / bureautique bien adaptée.
- **D. Mémorisation** : Méthode *"qualifier un poste en trois gestes"* claire.
- **E. Vérification / QCM** : 8 QCM justes et cohérents.

### Pages transversales (`index.html`, `sommaire.html`, `atelier.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`)
- **`index.html` & `sommaire.html`** : `b1-architecture.js:12-14,45` annonce *"Six chapitres qui s'exercent tous en Bash"* et *"scriptée en Bash et réellement exécutée"* ; `pages.js:54` annonce par erreur **"quatre chapitres"** au lieu de 6 ; `pages.js:117` indique *"Scripts gradués"*.
- **`atelier.html` (`pages.js:147-220`)** : Même bug UX majeur : lab en `analyse` (`runBtn` et `stdinBlock` masqués) avec mode d'emploi Bash (`Ctrl + Entrée`, `Entrée du programme`, `3\n1010...`, *"Case incomplet"*), tutoiement (`déplie`, `saisis`) et une phrase cassée à `pages.js:170` : *"convertit chaque binaire en décimal grâce à la par décomposition en puissances de 2"*.
- **`simulateur-examen.html` (`pages.js:399-512`)** : Sujets 1 et 2 bien construits et alignés sur les chapitres. En revanche, `mastery` M2 (`pages.js:470`) répète la coquille `"Un lien de 40 Mbps transfert au plus…"`.
- **`exercices/exercices.html` (`pages.js:523-597`)** : Hors programme B2/B3 massif (voir `PED-C02-08`).

---
