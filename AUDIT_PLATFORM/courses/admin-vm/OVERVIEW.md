# Audit du cours : admin-vm — Administration des Machines Virtuelles (B2)
> **Navigation Cours `admin-vm`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `admin-vm` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **29/48 (60.4 % strict)**, **33/48 (68.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (powershell: 18) totalisant **66** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `powershell` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / dossier** : `admin-vm` (`server/content/admin-vm.js`, `admin-vm/`)
- **Nom affiché** : `Admin VM B2 — virtualisation, stockage, réseau et haute disponibilité` (`server/content/admin-vm.js:36`)
- **Niveau annoncé** : `B2` (Bachelor 2)
- **Prérequis officiels (`scripts/course-kit.js`)** : `b1-virtualisation` (« Introduction à la Virtualisation B1 ») et `b1-linux` (« Linux & Shell B1 »).
- **Structure générée (`scripts/generate-courses.js`)** : 13 pages HTML générées (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`), plus **9 fichiers hérités non nettoyés** dans `admin-vm/` (total 22 fichiers : `admin-vm/qcm-100.html`, `assets/css/style.css`, `assets/js/{download,exercises,gamification,main}.js`).
- **Volumétrie pédagogique** :
  - 6 chapitres (`server/content/admin-vm/chapitre1.js` à `chapitre6.js`).
  - 48 QCM formatifs de chapitre (`8 × 6`, **tous à 3 options uniquement**, 0 à 4 options) + 10 QCM dans `mastery` (`server/content/admin-vm/pages/examens-exercices.js:99-109`, **10/10 en `correct: 0`**, tous à 3 options) = **58 QCM** dans le parcours généré (plus 100 QCM orphelins dans `admin-vm/qcm-100.html`).
  - 36 flashcards (`6 × 6`) dans `chapitres/cartes.html`.
  - **18 exercices interactifs** (`vm2-c1-e1` à `vm2-c6-e3` dans `server/exercises/admin-vm/chapitre1.js` à `chapitre6.js`), 3 par chapitre, tous en langage `powershell`.
- **Dépendances d’exécution / moteur utilisé** :
  - `server/services/execution/local-runner.js` ne gère pas `powershell` (`localRunner.canHandle('powershell') === false`, retourne HTTP 503). `assets/js/execution-router.js` ne l’exécute pas non plus dans le navigateur.
  - Sans `PISTON_URL` / `OANOR_API_KEY` configuré et sans `pwsh` installé localement, **aucun des 18 exercices ni `atelier.html` ne s’exécute ou ne se valide** (HTTP 503). Aucune solution n’a pu être exécutée localement. `grading-policy.js` ne suspend aucun des 18 exercices.
- **Supports originaux** : 16 PDF dans `/home/rd/Desktop/proba_archives_raw/administration machine virtuel/administration machine virtuel/` (auteur : *Elom MENSAH*, Collège de Paris Supérieur — Togo, `B2COM0208`, 24 h : CM 8 h + TP 14 h + TD 2 h). **15 PDF sont lisibles** (`Syllabus`, `MODULE_PREREQUIS_VIRTUALISATION`, Modules 1–6 slides + détaillés, `TP_PBS_ENRICHI_COMPLET_FINAL.pdf`), tandis que **`TP_Module6.pdf` (4,66 Mo) est physiquement corrompu/tronqué** (`pdfinfo`/`pdftotext`/`pdfimages` échouent : `Invalid XRef entry 0 / Missing 'endstream' / Couldn't find trailer dictionary`).
- **Synthèse du verdict** : **Rupture pédagogique et technique totale sur trois plans** : (1) le chapitre 1 annonce explicitement une évaluation **« 100 % théorique — pas de manipulation d’outil »** (`chapitre1.js:38-40`), contredisant directement les 18 exercices de code PowerShell imposés et les 14 h de TP du syllabus ; (2) **aucune syntaxe PowerShell** n’est enseignée dans les 6 chapitres ni dans le mémo, alors que l’environnement réel du cours est Linux/Proxmox/KVM/LVM/pfSense (`b1-linux` en prérequis) et que tous les exercices exigent PowerShell STDIN (`[Console]::In.ReadLine()`, `switch`, `[math]::Floor`) ; (3) l’essentiel des TP et commandes pratiques des supports bruts (`qm`, `pvcreate`, `lvcreate`, `pvecm`, `proxmox-backup-manager`, TP pfSense, Virtualisation imbriquée Module 0) a été évacué pour des généralités conceptuelles, avec insertion d’encarts/liens VMware Broadcom externes et coquille double `sinon` dans `vm2-c5-e3`.

---


---

## CONSTATS_PROVISOIRES

### 1. `[PED-C08-03]` — Contradiction frontale au chapitre 1 : cours annoncé « 100 % théorique — pas de manipulation d’outil » face à 18 exercices de code PowerShell
- **Gravité** : **CRITIQUE**
- **Preuves exactes** :
  - `server/content/admin-vm/chapitre1.js:37-40` : `'L’évaluation de ce module est 100 % théorique : on attend des définitions claires, des comparaisons justes et la capacité à relier les notions — pas de manipulation d’outil.'`
  - `server/exercises/admin-vm.js` + `chapitre1..6.js` : 18 exercices de code notés + `atelier.html` (`server/content/admin-vm/pages/accueil.js:137`).
- **Impact apprenant** : L’étudiant reçoit une consigne officielle mensongère dès la première page de cours avant d’être évalué sur 18 scripts PowerShell.
- **Remédiation** : Supprimer l’encart erroné `Une évaluation théorique` de `chapitre1.js:37-40` et aligner explicitement les modalités d’évaluation sur la pratique attendue.

### 2. `[LANG-C08-02]` — Rupture complète langage/domaine : 18 exercices PowerShell jamais enseignés (ni en Ch1–6 ni dans le mémo) pour un cours Linux/Proxmox/KVM (et 503 sans moteur distant)
- **Gravité** : **CRITIQUE**
- **Preuves exactes** :
  - `scripts/course-kit.js` déclare `b1-linux` en prérequis ; `chapitre2..6.js` enseignent `KVM/QEMU/libvirt`, `Proxmox`, `LVM`, `vmbr`, `pfSense`.
  - `0` ligne d’explication PowerShell dans `server/content/admin-vm/chapitre1..6.js` et `pages/cartes-formules.js`, tandis que tous les 18 exercices (`vm2-c1-e1..vm2-c6-e3`) exigent PowerShell (`[Console]::In.ReadLine()`, `switch`, `[math]::Floor`, `-gt/-ge/-and/-or`).
  - `server/services/execution/local-runner.js` ne supporte pas `powershell` et `pwsh` n’est pas installé localement (HTTP 503 sans Piston/Oanor).
- **Impact apprenant** : Tout apprenant B2 formé sous Linux (`b1-linux`) est bloqué à la fois par l’absence d’enseignement PowerShell, l’inadéquation technologique avec Proxmox/KVM, et l’indisponibilité locale du moteur.
- **Remédiation** : Migrer les travaux pratiques de ce cours vers du **Bash / CLI d’administration Linux/Proxmox/LVM** (cohérent avec `b1-linux` et les sources d’Elom MENSAH) — ou, à défaut, ajouter un vrai module d’introduction PowerShell complet si PowerShell devait être maintenu (ce qui n’est pas pertinent pour Proxmox/KVM).

### 3. `[EXO-C08-03]` — Bogue d’énoncé « Sinon... sinon » dans `vm2-c5-e3`, tests squelettiques (2 tests) et doublons avec `rd_winserver`
- **Gravité** : **ÉLEVÉE**
- **Preuves exactes** :
  - `server/exercises/admin-vm/chapitre5.js:96` (`vm2-c5-e3`) : `'Sinon, affichez <code>flux : filtre</code> ; sinon <code>flux : autorise</code>.'`
  - Tests insuffisants : `vm2-c2-e3`, `vm2-c4-e1`, `vm2-c4-e3` n’ont que **2 tests cachés** (`tests.length = 2`) ; `vm2-c3-e3` ne teste ni ne gère `ramHote < ramSysteme` contrairement à `examens-exercices.js:286`.
  - `vm2-c6-e1` (`Quorum d’un cluster`) a la même solution exacte que `ws2-c3-e1` (`rd_winserver`) ; `vm2-c1-e2` et `vm2-c3-e1` doublonnent `ws2-c5-e1` et `ws2-c5-e3`.
  - `server/content/admin-vm/pages/examens-exercices.js:212,238,241` omettent la branche `default` dans les `switch` des corrigés.
- **Impact apprenant** : Énoncé de `vm2-c5-e3` incompréhensible à la lettre, exercices `switch` triviaux à 2 tests, et redondance artificielle entre les deux cours d’infrastructure B2.
- **Remédiation** : Corriger l’énoncé de `vm2-c5-e3` (« Sinon, affichez `flux : filtre`. »), enrichir les jeux de tests (entrées inconnues, casse, bornes négatives), ajouter `default` aux corrigés de `exercices.html`, et remplacer les exercices triviaux par de vrais scénarios Proxmox/LVM/réseau distincts de `rd_winserver`.

### 4. `[PED-C08-04]` — QCM limités à 3 options avec fort biais d’option longue (`68,75 %`, `87,5 %` en Ch4/Ch6, `90 %` en examen), `10/10` `correct: 0` en examen, et mélange tu/vous
- **Gravité** : **ÉLEVÉE**
- **Preuves exactes** :
  - `48/48` QCM de chapitre (`chapitre1..6.js`) et `10/10` QCM `mastery` (`examens-exercices.js:99-109`) n’ont que **3 options** ; `33/48` (`68,75 %`) des QCM de chapitre (et `7/8 = 87,5 %` en Ch4 et Ch6) ont la bonne réponse comme option la plus longue ; `10/10` en examen ont `correct: 0` et `9/10` sont les plus longues.
  - Tutoiement dans les bandes de maîtrise (`chapitre1.js:144` à `chapitre5.js:145` `passe`, `examens-exercices.js:132-133` `reprends`/`refais`) et les indices (`vm2-c3-e1`, `vm2-c4-e2`, `vm2-c6-e1` `passe`).
- **Impact apprenant** : Validations artificielles au QCM par longueur d’option et incohérence de ton pédagogique.
- **Remédiation** : Ajouter une 4e option plausible à tous les QCM, rééquilibrer la longueur des distracteurs, varier `correct` dans `mastery` et harmoniser au vouvoiement.

### 5. `[SRC-C08-02]` — Perte des 14 h de TP Proxmox/LVM/pfSense/PBS des supports originaux, fichier `TP_Module6.pdf` corrompu, et pollution par `admin-vm/qcm-100.html` (99 % réponse A)
- **Gravité** : **ÉLEVÉE**
- **Preuves exactes** :
  - Comparaison avec `/home/rd/Desktop/proba_archives_raw/administration machine virtuel/administration machine virtuel/` : disparition des TP Proxmox VE (Module 2), création VM Ubuntu/Debian (Module 3), CLI `pvcreate`/`lvcreate`/`pvesm` (Module 4), TP1–TP4 `vmbr`/VLAN/pfSense (Module 5), Corosync/`pvecm`/`proxmox-backup-manager` (`Module-6` et `TP_PBS_ENRICHI_COMPLET_FINAL.pdf`), et omission du Module 0 Prérequis VBS/macOS.
  - `TP_Module6.pdf` (4,66 Mo) illisible/corrompu (`Syntax Error: Invalid XRef entry 0`).
  - `admin-vm/qcm-100.html` toujours servi avec `99/100` réponses en `a: 0` (A), `92/100` option la plus longue, et un lien cassé pour le Chapitre 7 (`chapitres/chapitre6.html`).
- **Impact apprenant** : Le cours B2 perd sa valeur pratique Proxmox/PBS pourtant au cœur du syllabus (14 h de TP sur 24 h), tout en exposant un quiz hérité trivialement biaisé à 99 % A.
- **Remédiation** : Réintégrer les commandes et procédures clés Proxmox VE, LVM, pfSense et PBS dans les chapitres 2–6, ré-exporter un `TP_Module6.pdf` sain dans les archives sources, et archiver/supprimer `admin-vm/qcm-100.html` ainsi que les anciens JS/CSS inutilisés.
