# Audit du cours : rd_winserver — Windows Server B2 (B2)
> **Navigation Cours `rd_winserver`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `rd_winserver` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **52** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **30/52 (57.7 % strict)**, **36/52 (69.2 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[18, 18, 16, 0]` |
| **Flashcards** | **40** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (powershell: 18) totalisant **89** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `powershell` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / dossier** : `rd_winserver` (`server/content/rd_winserver.js`, `rd_winserver/`)
- **Nom affiché** : `Windows Server B2 — administration, haute disponibilité et virtualisation` (`server/content/rd_winserver.js:37`)
- **Niveau annoncé** : `B2` (Bachelor 2)
- **Structure générée (`scripts/generate-courses.js`)** : 13 pages HTML générées (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`), accompagnées de **24 fichiers hérités ou bruts non nettoyés** dans `rd_winserver/` (soit 37 fichiers servis statiquement : `chapitres/qcm-100.html`, 8 `.pptx` dont 4 doublons exacts par MD5, 2 `.pdf`, 4 `WhatsApp Image *.jpeg`, `extract_pptx.py`, et 5 anciens scripts/CSS non utilisés `assets/css/style.css`, `assets/js/{download,exercises,gamification,main}.js`).
- **Volumétrie pédagogique** :
  - 6 chapitres (`server/content/rd_winserver/chapitre1.js` à `chapitre6.js`).
  - 52 QCM formatifs de chapitre (`8+8+8+8+10+10`, **tous à 3 options uniquement**, 0 à 4 options) + 10 QCM dans `mastery` (`server/content/rd_winserver/pages/examens-exercices.js:95-106`, **10/10 en `correct: 0`** et tous à 3 options) = **62 QCM** dans le parcours généré (plus 100 QCM orphelins dans `rd_winserver/chapitres/qcm-100.html`).
  - 40 flashcards (`6+6+6+6+8+8`) dans `chapitres/cartes.html`.
  - **18 exercices interactifs** (`ws2-c1-e1` à `ws2-c6-e3` dans `server/exercises/rd_winserver/chapitre1.js` à `chapitre6.js`), 3 par chapitre, tous en langage `powershell`.
- **Dépendances d’exécution / moteur utilisé** :
  - `server/services/execution/local-runner.js` ne gère pas `powershell` (`localRunner.canHandle('powershell') === false`, retourne HTTP 503). `assets/js/execution-router.js` n’exécute pas PowerShell côté navigateur.
  - Le langage `powershell` dépend exclusivement du moteur distant (`PISTON_URL` ou `OANOR_API_KEY`). **Sans fournisseur distant configuré et sans `pwsh` installé sur la machine locale (`which pwsh` négatif), aucun des 18 exercices ni `atelier.html` ne s’exécute ou ne se valide** (HTTP 503). L’exécution des solutions de référence n’a donc pas pu être testée localement.
  - Aucun exercice n’est suspendu dans `grading-policy.js` (`suspended: false` pour les 18).
- **Supports originaux** : 4 PPTX (avec 4 copies exactes en double dans `rd_winserver/` + 3 transcriptions `.txt` dans `/home/rd/Desktop/proba_archives_raw/cours windows/`) et 2 PDF (`EVALUATION DE CONNAISSANCE.pdf`, `Histoire HAUTE DISPONIBILITE.pdf`). Aucun des supports B2 originaux ne couvre GPO, FSMO, KCC, `wbadmin`, VSS, FSRM ou WSUS ajoutés aux chapitres 5 et 6 (et le dossier B3 `COURS_B3/SEMESTRE I/Windows_server/` ne contient pas non plus ces ajouts précis dans ses modules 1–3).
- **Synthèse du verdict** : Cours très déséquilibré et techniquement en rupture avec ses exercices : (1) **tous les 18 exercices sont des puzzles arithmétiques/chaînes PowerShell sur `STDIN`/`STDOUT`** alors que PowerShell n’est présenté que dans **un seul encart minimal en Ch1 (`chapitre1.js:31`)** qui omet boucles `for`, `if/elseif`, `switch`, `-eq/-gt/-ge/-and/-or`, `[math]::Floor` et `%`, et utilise même `[Console]::ReadLine()` là où tous les exercices exigent `[Console]::In.ReadLine()` ; (2) **contradiction numérique frontale** sur les seuils de température CPU entre le chapitre 4 (`30–60 °C`, `60–80 °C`, `> 85 °C`, trou de `80` à `85`) et `ws2-c4-e2` (`< 60`, `60–84`, `85–94`, `>= 95`) ; (3) **contradiction d’entrée dans le projet intégrateur** (`une ligne nom vcpu coeurs` vs solution lisant 3 lignes séparées) ; (4) ajouts massifs Ch5–6 (GPO, FSMO, `wbadmin`, FSRM, WSUS) **jamais pratiqués** dans les 18 exercices ; (5) QCM systématiquement à 3 options avec **100 % de biais d’option longue au chapitre 6 (`10/10`)** et `69,2 %` au global ; (6) pollution grave du répertoire servi (`WhatsApp Image *.jpeg`, `extract_pptx.py`, PPTX doublons, `qcm-100.html`).

---


---

## CONSTATS_PROVISOIRES

### 1. `[LANG-C08-01]` — Rupture complète PowerShell : syntaxe non enseignée, contradiction `ReadLine` et moteur indisponible (503)
- **Gravité** : **CRITIQUE**
- **Preuves exactes** :
  - `server/content/rd_winserver/chapitre1.js:31` n’enseigne que `Verbe-Nom`, `$seuil = [int][Console]::ReadLine()` et `Write-Output`, alors que tous les 18 exercices (`ws2-c1-e1..ws2-c6-e3`) et `server/content/rd_winserver/pages/examens-exercices.js:174-309` utilisent `[Console]::In.ReadLine()`, `for`, `if/elseif`, `switch`, `[math]::Floor`, `%`, `-eq/-ne/-gt/-ge/-le/-and/-or`.
  - `server/services/execution/local-runner.js` ne supporte pas `powershell` et `which pwsh` échoue localement : tout test plateforme sans Piston/Oanor renvoie HTTP 503.
- **Impact apprenant** : L’étudiant bloqué sur un exercice dès le chapitre 1 n’a reçu dans le cours aucun enseignement sur les structures de contrôle ni sur les opérateurs PowerShell requis, et ne peut ni exécuter ni valider localement.
- **Remédiation** : Ajouter une fiche/section dédiée aux structures PowerShell (`[Console]::In.ReadLine()`, `if/elseif`, `for`, `switch`, opérateurs `-gt/-eq/-and`, `[math]::Floor`, `%`) dans `chapitre1.js` et `formules.html`, harmoniser `[Console]::In.ReadLine()` dans `chapitre1.js:31`, et soit déployer Piston avec PowerShell, soit basculer les exercices non dépendants d’un serveur Windows vers du véritable scripting d’administration testable.

### 2. `[EXO-C08-01]` — Contradiction directe des seuils de température CPU entre le chapitre 4 et `ws2-c4-e2`, plus solution incomplète en `exercices.html`
- **Gravité** : **CRITIQUE**
- **Preuves exactes** :
  - `server/content/rd_winserver/chapitre4.js:66-69,129,154` : `Normal 30–60 °C`, `Chaud 60–80 °C`, `Danger > 85 °C`, `Critique > 95 °C` (plage `80–85 °C` absente ; `60 °C` ambigu).
  - `server/exercises/rd_winserver/chapitre4.js:67-97` (`ws2-c4-e2`) : `normal < 60`, `chaud 60 à 84`, `danger 85 à 94`, `critique >= 95` (teste `060 -> chaud`, `085 -> danger`).
  - `server/content/rd_winserver/pages/examens-exercices.js:171` vs `L182` : énonce `normal / chaud / danger / critique`, mais la solution `L182` omet complètement `critique` (`>= 95`).
- **Impact apprenant** : Un étudiant qui applique fidèlement le tableau du cours (`60–80`, `> 85`, `> 95`) échoue à l’exercice ou se demande que retourner entre 80 et 85 °C ; et celui qui lit le corrigé d’Échauffement Q3 apprend un code bogué sans `critique`.
- **Remédiation** : Unifier partout sur des intervalles contigus et non ambigus (`< 60` normal, `60–84` chaud, `85–94` danger, `>= 95` critique) dans `chapitre4.js:66-69,129,154`, `formules.html` et `examens-exercices.js:182`.

### 3. `[EXO-C08-02]` — Contradiction d’entrée du Projet intégrateur (`nom vcpu coeurs` sur 1 ligne vs 3 `ReadLine()` en solution)
- **Gravité** : **ÉLEVÉE**
- **Preuves exactes** :
  - `server/content/rd_winserver/pages/examens-exercices.js:260,267` : `"Pour chaque VM, une ligne nom vcpu coeurs"` / `"n lignes « nom vcpu coeurs »"`.
  - `server/content/rd_winserver/pages/examens-exercices.js:294-296` : `$nom = [Console]::In.ReadLine()`, `$vcpu = [int][Console]::In.ReadLine()`, `$coeurs = [int][Console]::In.ReadLine()`.
- **Impact apprenant** : Tout apprenant suivant le cahier des charges utilise `.Split(' ')` sur une ligne unique, en contradiction avec la solution de référence qui lit 3 lignes distinctes.
- **Remédiation** : Aligner soit le cahier des charges (`3 lignes par VM : nom, vcpu, coeurs`), soit la solution (`-split ' '`).

### 4. `[PED-C08-01]` — Ajouts Ch5–6 (GPO, FSMO, KCC, `wbadmin`, VSS, FSRM, WSUS) déconnectés des exercices et QCM à 3 options avec biais d’option longue (100 % en Ch6)
- **Gravité** : **ÉLEVÉE**
- **Preuves exactes** :
  - `0/18` exercices évaluent GPO, FSMO, réplication AD, `wbadmin`, VSS, FSRM ou WSUS (`server/exercises/rd_winserver/chapitre5.js` et `chapitre6.js` portent à 100 % sur hyperviseur/NAT/vCPU/snapshot/clone/Veeam).
  - `52/52` QCM de chapitre et `10/10` QCM d’examen n’ont que **3 options** ; `10/10` (`100 %`) des QCM de `chapitre6.js:134-143` ont la bonne réponse comme option la plus longue (`36/52 = 69,2 %` sur l’ensemble des chapitres) ; `10/10` des QCM `mastery` (`examens-exercices.js:96-105`) ont `correct: 0`.
  - Doublons inter-cours : `ws2-c3-e1` a la même solution et quasi le même énoncé que `vm2-c6-e1` (`admin-vm`), et `ws2-c5-e1`/`e3` répliquent `vm2-c1-e2`/`c3-e1`.
- **Impact apprenant** : L’étudiant peut valider tout l’atelier pratique et le QCM du Ch6 par simple heuristique de longueur sans jamais avoir pratiqué l’administration Active Directory ou Windows Server Backup.
- **Remédiation** : Ajouter une 4e option plausible à tous les QCM, équilibrer les longueurs (en particulier au Ch6), varier `correct` dans `mastery`, créer de vrais exercices ciblant GPO/FSMO/`wbadmin`/FSRM, et différencier `rd_winserver` de `admin-vm`.

### 5. `[PED-C08-02]` — Coquilles grammaticales, accents manquants et mélange tu/vous
- **Gravité** : **MOYENNE**
- **Preuves exactes** :
  - `'Je distinguez'` (`chapitre1.js:149`, `chapitre3.js:137`), `'incrementalielle'` (`chapitre1.js:114`), `'d lancer'` (`server/exercises/rd_winserver/chapitre1.js:135`).
  - Mélange `tu`/`vous` dans les bandes de maîtrise (`chapitre1.js:160` `passe`, `chapitre2.js:140,143` `Revois`/`enchaîne`, `chapitre3.js:147` `enchaîne`, `chapitre4.js:146` `enchaîne`, `examens-exercices.js:128-129` `reprends`/`refais`) et dans les indices (`ws2-c1-e1, e3`, `ws2-c2-e2`, `ws2-c3-e1..e3`, `ws2-c5-e3`).
- **Impact apprenant** : Nuit à la crédibilité éditoriale d’un cours B2.
- **Remédiation** : Corriger toutes les fautes d’orthographe/accord et généraliser le vouvoiement sur l’ensemble des pages, bandeaux et indices.

### 6. `[SRC-C08-01]` — Pollution du dossier servi `rd_winserver/` (24 fichiers non nettoyés dont PPTX doublons, WhatsApp JPEG et `qcm-100.html` biaisé)
- **Gravité** : **ÉLEVÉE**
- **Preuves exactes** :
  - `rd_winserver/` contient 8 `.pptx` (4 paires à MD5 identiques), 2 `.pdf`, 4 `WhatsApp Image 2026-03-01 *.jpeg`, `extract_pptx.py`, d’anciens assets inutilisés (`assets/js/exercises.js`, etc.) et `rd_winserver/chapitres/qcm-100.html` (100 QCM avec `72 %` en B et `81 %` d’option longue, réponses en clair).
- **Impact apprenant** : Ressources brutes et WhatsApp exposées sur le serveur web, et existence d’un quiz hérité incohérent à 5 modules.
- **Remédiation** : Archiver/supprimer les fichiers bruts, photos WhatsApp, `extract_pptx.py`, `qcm-100.html` et anciens JS hors du dossier servi `rd_winserver/`.
