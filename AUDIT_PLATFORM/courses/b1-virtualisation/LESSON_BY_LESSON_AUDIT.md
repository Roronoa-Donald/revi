# Audit du cours : b1-virtualisation — Virtualisation des serveurs : le serveur fainéant et les machines ambitieuses (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-virtualisation`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Le serveur fainéant : le constat (`server/content/b1-virtualisation/chapitres-1-3.js:16-174`)
- **Contenu** : Syndrome du serveur mono-service, calcul de 80 % d'une heure (`48 min`), puissance (W) vs énergie (kWh) et facture d'électricité, ouverture vers la consolidation. Non enrichi par `enrichissements.js`.
- **Lacunes / défauts** :
  - L'encart final (`101-104`) annonce explicitement : *« vous allez coder trois algorithmes d’audit : convertir l’inactivité en minutes, agréger un parc complet et chiffrer une facture énergétique »*, alors que `vt-c1-e1..e3` ne demandent aucun algorithme ni code.
  - Une règle purement fictive (*« heure perdue dès 48 min d'inactivité »*) prend valeur de grille d'audit dans tout le cours.

### Chapitre 2 — La virtualisation et le partage des ressources (`chapitres-1-3.js:175-327` + `enrichissements.js:23-80`)
- **Contenu** : Idée de l'ingénieur, **Type 1 vs Type 2** (enrichi), partage RAM/CPU/disque, **VT-x et AMD-V** (enrichi), règle d'allocation sans dépasser le reste, conversation du récit.
- **Points positifs** : Tableau comparatif Type 1 / Type 2 très pédagogique (`enrichissements.js:40-47`), diagnostic concret sous Linux (`vmx`/`svm`) et Windows (`59-68`).
- **Lacunes / défauts** :
  - La section finale (`257-258`) parle encore de *« Trois scripts qui transforment la fable en règles programmables »*.
  - Aucun exercice du chapitre (`vt-c2-e1..e3`) ne vérifie la détection ou le dépannage `VT-x / AMD-V` pourtant au cœur des objectifs ajoutés (`enrichissements.js:27`).

### Chapitre 3 — Les services virtualisés de l’histoire (`chapitres-1-3.js:328-479` + `enrichissements.js:82-158`)
- **Contenu** : Quatre services (base de données, site web, pare-feu, serveur de test), inventaire, **anatomie VM** (vCPU, RAM, disque, vNIC — enrichi), charge par service + seuil `70 %`, **surallocation / overcommit** (enrichi), **formats de disques VDI/VMDK/VHDX/QCOW2** + `thin`/`thick` + `qemu-img` (enrichi).
- **Lacunes / défauts** :
  - Les exercices du chapitre (`vt-c3-e1..e3`) n'évaluent ni la différence `thin` vs `thick`, ni les formats `VDI`/`VMDK`/`VHDX`/`QCOW2`, ni `qemu-img` ; à la place, `vt-c3-e2` et `vt-c3-e3` comptent des lignes de tableau dans l'ordre d'apparition et testent le « maximum strict » à `70 %`.
  - L'encart `enrichissements.js:123` enseigne les ratios de surallocation sous forme `2:1`, `4:1`, notation rejetée ensuite en `vt-c5-e3` Q2 (`1.5:1` échoue contre `"1,5"`).

### Chapitre 4 — Rentabilisation et dimensionnement (`chapitres-4-6.js:16-158` + `enrichissements.js:160-198`)
- **Contenu** : Taux avant/après et seuil arbitraire de « réveil » (`< 30 %` → `>= 80 %`), plafond de division de coût `ceil(cout_parc / cout_vm)`, algorithme *first-fit* de placement sur hôtes, tableau de bord, **modes réseau virtuels (NAT, pont, interne, privé hôte)** avec IPs VirtualBox et redirection SSH `--natpf1` (enrichi).
- **Lacunes / défauts** :
  - **Aucun des 3 exercices du chapitre (`vt-c4-e1..e3`) ni aucun examen blanc ne porte sur les modes réseau virtuels**, qui constituent pourtant la seule compétence réseau B1 de tout le module !
  - QCM Ch.4 Q8 (`chapitres-4-6.js:110`) affirme encore : *« Le dossier de consolidation se lit… en une page chiffrée, reproductible par script »*.
  - La règle de dimensionnement `ceil(cout_total / cout_vm)` (`vt-c4-e2`) donne une formule arithmétique absurde en ingénierie réelle (dimensionner un nombre de VM en divisant le coût mensuel du parc physique par le prix d'une VM).

### Chapitre 5 — Les risques de la surcharge (`chapitres-4-6.js:159-310` + `enrichissements.js:200-241`)
- **Contenu** : Trois questions techniques de l'histoire, seuil de saturation (contrôler avant d'ajouter), grille arbitraire `90 / 90 / 500`, déplacement de VM, **snapshots, clones (complet/lié) et export OVA** (enrichi).
- **Lacunes / défauts** :
  - Aucun exercice du chapitre (`vt-c5-e1..e3`) n'évalue les clones (complet vs lié), les chaînes de disques différentiels ou le format OVF/OVA (seule une question de `vt-c3-e2` mentionnait le mot *snapshot* par anticipation).

### Chapitre 6 — Convaincre le responsable informatique (`chapitres-4-6.js:311-480` + `enrichissements.js:243-296`)
- **Contenu** : Pitch en 4 étapes (`constat`, `idée`, `preuve`, `verdict`), bilan avant/après, plan de réveil en 3 lettres `v/e/s` (`virtualisable`, `économe`, `sûr`), **atelier pratique guidé `VBoxManage` sur Debian** (enrichi).
- **Défauts relevés** :
  - **Clé parasite dans QCM Ch.6 Q3 (`chapitres-4-6.js:418`)** : `{ q: 'Les trois lignes du bilan ?', a: 'Réveillés, moyenne avant, moyenne après.', opts: [...] }` contient un champ `a:` issu d'une flashcard (sans casser le HTML généré mais révélant un copier-coller hâtif).
  - L'encart final (`407-410`) déclare *« Le cours entier tient dans ces quatre scripts »*.
  - L'atelier guidé `VBoxManage` (`enrichissements.js:254-285`) n'est relié à aucun des 3 exercices du chapitre (`vt-c6-e1..e3`).

### Pages transversales (`server/content/b1-virtualisation/pages.js`)
- **`atelier.html` (`140-218`)** : **incohérence totale** :
  - `<div class="lab">` (`154-158`) est en `data-language="analyse"` + `data-languages="1"` (sans `data-exercise`).
  - L'interface promet `Valider`, `Données du cas`, `Ctrl + Entrée exécute le script` (`145-148`), un bloc `lab__sample` montrant `3\n08h 55\n09h 40\n10h 12` → `08h : perdue...` (`177-185`), la note *« déplie « Entrée du programme » et saisis-les avant d’exécuter »* (`187`), une section *Du script à la vraie console* (`191`), les 3 erreurs typiques de boucle/stdin (`Case incomplet`, `Compteur dans la boucle`, `Ordre des lectures inversé`, `199-201`) et une boîte technique sur l'envoi du script à un *service d'exécution isolé* (`206`). Or rien de tout cela n'existe en `analyse` zone libre (ni console, ni `STDIN`, ni `Exécuter`, ni `Valider`, et `data-languages="1"` affiche un `<select>` de langage inutile).
- **`cartes.html`** : 40 flashcards (30 de la fable + 10 techniques d'`enrichissements.js`), cohérentes et exactes.
- **`formules.html` (`270-366`)** : récapitule uniquement les règles ludiques de la fable (`48 min`, `70 %`, `v/e/s`, `90/90/500`), **0 ligne sur Type 1/2, VT-x, formats de disques, modes réseau, snapshots/OVA ou `VBoxManage`**.
- **`simulateur-examen.html` (`383-460`)** : les 2 examens blancs (2 h, `/20`) et les 10 questions du QCM final (`data-secure="1"`) portent **à 100 % sur la fable et ses seuils fictifs**, jamais sur les apports techniques de `enrichissements.js`.
- **`exercices/exercices.html` (`521-579`)** :
  - **Saut hors-programme vers B2/B3** (`526-563`) : `Proxmox VE`, `SAN iSCSI / NFS`, `vMotion`, `HA` + `heartbeat` + `N+1`, `Docker / LXC`, `RPO / RTO`, `sauvegardes dédupliquées`, `VLANs`.
  - **Dossier de synthèse vide (`565-576`)** : cahier des charges sur 30 serveurs physiques + 4 objectifs de niveau administrateur senior, sans parc d'entrée, sans question et sans corrigé.

---
