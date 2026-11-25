# Traitement `A_FAIRE` et diagnostic du coût de `b3-windows-server`

Branche locale : `vague-0` (aucun push, aucune fusion dans `main`, aucune modification de `server/exercises/runner.js`, aucun cours suivant démarré).

---

## 1. Point 1 — `npm run test:browser` à `exit 0` et intégration à la chaîne de fin de cours

Six entrées obsolètes de `scripts/smoke-code-lab.js` ont été actualisées (avec motif écrit en commentaire, sans relâcher ni la vérification de montage ni les assertions d’interaction) :
1. `/b1-linux/chapitres/chapitre3.html` : `labs: 13 → 12` (l’atelier Bash historique `lx-c2-e3` a été archivé dans `6bedb4cb` ; `marker: 'Les trois éléments de la ligne'` inchangé).
2. `/b1-linux/chapitres/chapitre6.html` : `labs: 27 → 10` (17 ateliers Bash historiques archivés dans `6bedb4cb` ; `marker: 'Trois éléments de la ligne'` inchangé).
3. `/b1-droit/atelier.html` : `marker: 'données : loi relative aux libertés publiques'` → `'données : conflit entre un décret et une loi votée par le parlement'` (nouveau starter V2).
4. `/b1-droit/chapitres/chapitre1.html` : `labs: 3 → 6` et `marker: 'données : droit de vote'` → `'associer chaque exemple à sa catégorie'` (6 grilles `analyse` V2).
5. `/b3-linux/chapitres/chapitre1.html` : `labs: 7` conservé, `marker: 'grille de saisie (lx3-c1-e4)'` → `'reliez chaque principe à son mécanisme concret'` (`.lab__cases` rend les cas et non l’en-tête commentaire du starter).
6. `/b3-veille/chapitres/chapitre1.html` : `labs: 6` conservé, `marker: 'grille d’analyse (vt3-c1-e4)'` → `'associer chaque profil à sa catégorie d’acteurs (p. 7)'` (même cause).

La chaîne unifiée de fin de cours **`scripts/verify-course-end.js`** (`npm run verify:course`) a été créée en mode fail-fast : elle enchaîne `generate-grading-evidence.js --verify`, `check-v2-chapter.js` et `check-test-leaks.js` (en mode cours), `lint-course-dictates-exercise.js --strict`, `courses:check`, `labs:check`, `check-courses-sync.js`, `check-html-rendered.js`, `capture-pages.js`, `npm run build`, `npm test` et `npm run test:browser`.

**Sortie obtenue** : `npm run test:browser` → `155/155 [ok]`, `[ok] atelier chargé dans un vrai navigateur : Monaco monté, console et boutons en place` (**exit 0**).

---

## 2. Point 2 — Fuite `undefined` / `NaN` / `[object Object]` dans les pages HTML générées

### Constat avant correction
Sur les **923 pages HTML** de cours présentes dans `COURSE_DIRS` (866 pages générées + 57 pages autonomes), le scan brut a relevé 16 pages matchant `\bundefined\b`, `\bNaN\b` ou `\[object Object\]` :
- **8 pages touchées par de vrais défauts de rendu** :
  - `b3-veille/chapitres/exercices.html` : **18** `undefined` visibles dans `<h3 class="card__title">...</h3>` (+ descriptions vides).
  - `masterclass-apprendre/chapitres/examens.html` : **1** `undefined` visible (`Sources : undefined.`).
  - `b3-virtualisation/chapitres/chapitre1.html` à `chapitre6.html` (**6 pages**) : **4** `<li>[object Object]</li>` par page (**24** au total).
- **8 pages contenant des mentions techniques légitimes** (hors anomalie) :
  - `assembleur/chapitres/chapitre4.html` : 2× `undefined` (`undefined reference to main`) ;
  - `b1-prog-web/chapitres/chapitre6.html` : 1× `undefined` (option QCM sur `document.querySelector()`) ;
  - `react/chapitres/cartes.html` : 1× `undefined` (`forEach() ne renvoie rien (undefined)`) ;
  - `react/chapitres/chapitre5.html` : 1× `undefined` (`fonction de nettoyage ou undefined`) ;
  - `sql/chapitres/cartes.html`, `chapitre1.html`, `formules.html` : 1× `NaN` chacun (`NaN et Infinity`) ;
  - `b3-sql/chapitres/chapitre5.html` : 3× `NaN` (`'NaN'::numeric`).

### Causes racines corrigées
1. **`server/content/lib/exercise-contract.js` (`entry()`)** : l’objet `contract` ne propageait pas `title` ni `takeaway` (`Object.assign({ id: spec.id }, c)`). `b3-veille/chapitre{1,2,3}.js` exposait `exercises.map((e) => e.contract)`, rendant `ex.title === undefined` dans `server/content/b3-veille/pages/examens-exercices.js`. Corrigé en `Object.assign({ id: spec.id, title: spec.title, takeaway: spec.takeaway }, c)`.
2. **`server/content/b3-veille/pages/examens-exercices.js`** : sécurisation `title: ex.title || ex.id` et repli `desc: ex.context || (ex.contract && ex.contract.context) || ex.takeaway || ''` (sans quoi les descriptions restaient vides).
3. **`server/content/masterclass-apprendre/pages/examens-exercices.js`** : appel fautif `disclaimer('Ces sujets synthétisent...')` (chaîne passée comme premier paramètre `course`) corrigé en `disclaimer(course, 'Ces sujets synthétisent... ')`.
4. **`scripts/course-kit.js` (`chapter()`)** : `ch.pitfalls` était concaténé brut (`'<li>' + item + '</li>'`), alors que `b3-virtualisation` stocke des objets `{ mistake, why, fix }`. Ajout de `formatPitfallItem(item)` gérant chaînes et objets structurés.

### Scanner automatisé
- Création de **`scripts/check-html-rendered.js`** (`npm run html:check`, intégré à `scripts/verify-course-end.js`) et de **`tests/html-rendered.test.js`** (3 tests).
- `[object Object]` est toujours bloquant (**0 tolérance**) ; `undefined` et `NaN` sont bloquants hors des 8 mentions techniques ci-dessus bornées au fichier, au motif exact et au compteur maximal.
- **Sortie après régénération (`generate-grading-evidence.js` puis `npm run courses`)** : `[ok] check-html-rendered : 0 fuite visible (undefined / NaN / [object Object]) sur 923 page(s) HTML.` (**exit 0**). Captures ajoutées et vérifiées (`0` débordement à 390 px, `0` erreur JS) pour `b3-veille-exercices`, `masterclass-apprendre-examens` et `b3-virtualisation-ch1`.

---

## 3. Point 3 — Audit et restriction de `DEFAULT_IGNORE_PROPER` (`scripts/lib/v2-quality-checks.js`)

### Contenu antérieur (309 termes) et retrait
L’ancienne liste contenait **309 termes** hétérogènes :
- **Articles, prépositions et mots-outils français (65)** : `Le`, `La`, `Les`, `Un`, `Une`, `Des`, `Du`, `De`, `Ce`, `Cet`, `Cette`, `Ces`, `Pour`, `Dans`, `Sur`, `Avec`, `Sans`, `Par`, `Mais`, `Donc`, `Or`, `Ni`, `Car`, `Oui`, `Non`, `Il`, `Elle`, `On`, `Nous`, `Vous`, `Ils`, `Elles`, `Qui`, `Que`, `Quel`, `Quelle`, `Quels`, `Quelles`, `En`, `Au`, `Aux`, `Si`, `Son`, `Sa`, `Ses`, `Tout`, `Toute`, `Tous`, `Toutes`, `Chaque`, `Aucun`, `Aucune`, `Selon`, `Avant`, `Après`, `Entre`, `Sous`, `Chez`, `Vers`, `Plus`, `Moins`, `Très`, `Bien`, `Faux`, `Vrai`.
- **Libellés structurels (17)** : `Étape`, `Question`, `Cas`, `Exemple`, `Dossier`, `Litige`, `Article`, `Chapitre`, `Bloc`, `Partie`, `Section`, `Niveau`, `Option`, `Commande`, `Sortie`, `Entrée`, `Résultat`.
- **Mois et jours (19)** : `Janvier`..`Décembre`, `Lundi`..`Dimanche`.
- **Lieux, institutions et termes juridiques (35)** : `Togo`, `Togolais`, `Togolaise`, `République`, `Constitution`, `Parlement`, `Assemblée`, `Sénat`, `Président`, `État`, `Cour`, `Tribunal`, `Tribunaux`, `Suprême`, `Appel`, `Conseil`, `Supérieur`, `Magistrature`, `Code`, `Journal`, `Officiel`, `Première`, `Instance`, `Travail`, `Police`, `Ministère`, `Public`, `Droit`, `Loi`, `Décret`, `Arrêté`, `FCFA`, `OHADA`, `CIMA`, `HAAC`, `CSM`, `TPI`.
- **Mots-clés algorithmiques (22)** : `Algorithme`, `Début`, `Fin`, `Variables`, `Constantes`, `Lire`, `Écrire`, `Afficher`, `Sinon`, `FinSi`, `FinPour`, `TantQue`, `FinTantQue`, `Répéter`, `Jusqu`, `Fonction`, `Procédure`, `Retourner`, `Tableau`, `Entier`, `Réel`, `Chaîne`, `Booléen`.
- **7 noms propres de personnes** (qui ne doivent **jamais** être ignorés) : `Montesquieu`, `Carbonnier`, `Cornu`, `Torvalds`, `Stallman`, `Thompson`, `Ritchie`.
- **~125 mots anglais / concepts techniques génériques et libellés d’interface** : `Red`, `Hat`, `Shell`, `SQL`, `Kernel`, `Space`, `User`, `Ring`, `Virtual`, `File`, `System`, `Physical`, `Volume`, `Group`, `Logical`, `Extents`, `Copy`, `Write`, `Read`, `Execute`, `Private`, `Cgroups`, `Namespaces`, `Policy`, `Routing`, `Bridge`, `Killer`, `Audit`, `Pluggable`, `Authentication`, `Modules`, `Client`, `Server`, `Manager`, `Core`, `Desktop`, `Experience`, `Standard`, `Datacenter`, `Essentials`, `Storage`, `Spaces`, `Direct`, `Active`, `Directory`, `Domain`, `Controller`, `Controllers`, `Print`, `Spooler`, `Update`, `Framework`, `Service`, `Services`, `Local`, `Site`, `Global`, `Universal`, `Catalog`, `Security`, `Distribution`, `Control`, `Full`, `Modify`, `List`, `Delegate`, `Wizard`, `Account`, `Accounts`, `Attribute`, `Editor`, `Environment`, `Override`, `Block`, `Inheritance`, `Enforced`, `Computer`, `Configuration`, `Roaming`, `Profile`, `Folder`, `Redirection`, `Logon`, `Event`, `Viewer`, `Log`, `Hyper`, `Switch`, `External`, `Internal`, `Dynamic`, `Memory`, `Fixed`, `Differencing`, `Checkpoint`, `Checkpoints`, `Snapshot`, `Snapshots`, `Export`, `Import`, `Register`, `Live`, `Migration`, `Nothing`, `Backup`, `Failover`, `Clustering`, `Hardware`, `Data`, `Execution`, `Prevention`, `Second`, `Level`, `Address`, `Translation`, `Firmware`, `Requirements`, `Yes`, `Enabled`, `Host`, `Network`, `Ethernet`, `Remote`.

**Correction mécanique associée dans `extractProperNouns`** : `midRe` et `titleRe` acceptaient `\s` (donc `\n`), ce qui classait à tort le premier mot d’une ligne suivante (`Cas`, `Pour`, `Étape`) comme un nom propre en milieu de phrase, et `midRe` coupait `Hyper-V` en `Hyper`. Le passage à l’espace horizontal `[ \t\u00a0]` et au suffixe `(?:-[\p{Lu}][\p{Ll}\p{Lu}]*)?` supprime ces faux positifs à la source.

### Nouveau `DEFAULT_IGNORE_PROPER` (19 termes, produits et technologies uniquement)
| Terme | Justification (produit ou technologie enseignée) |
|---|---|
| `Linux` | Noyau / système d’exploitation enseigné (`b1-linux`, `b3-linux`) |
| `Unix` | Famille de systèmes d’exploitation historiques (`b1-linux`) |
| `Debian` | Distribution Linux (`b1-linux`, `b3-linux`) |
| `Ubuntu` | Distribution Linux dérivée (`b1-linux`, `b3-linux`) |
| `Python` | Langage de programmation (`b1-python`) |
| `Bash` | Interpréteur shell GNU (`b1-linux`, `b3-linux`) |
| `Systemd` | Gestionnaire de services Linux (`b1-linux`, `b3-linux`) |
| `Journald` | Service de journalisation de `systemd` (`b1-linux`, `b3-linux`) |
| `Docker` | Plateforme de conteneurisation (`docker`) |
| `Windows` | Système d’exploitation Microsoft (`b3-windows-server`) |
| `PowerShell` | Shell et langage d’administration Microsoft (`b3-windows-server`) |
| `Hyper-V` | Hyperviseur de type 1 Microsoft (`b3-windows-server`) |
| `BitLocker` | Technologie de chiffrement de volume Windows (`b3-windows-server`) |
| `Defender` | Solution de protection Microsoft Defender (`b3-windows-server`) |
| `Telnet` | Protocole et outil client réseau historique (`b3-windows-server`) |
| `Java` | Langage et plateforme d’exécution (`rd_java`) |
| `React` | Bibliothèque d’interfaces web (`react`) |
| `PostgreSQL` | SGBD relationnel objet (`sql`, `b3-sql`) |
| `Internet` | Réseau mondial TCP/IP (nom propre technique générique) |

### Preuve avec / sans liste sur les 7 cours à registre
- **Avant restriction (309 termes vs 0)** : `10 → 112` noms propres (`+102` masqués), masquant **2 chevauchements réels** :
  1. `b3-windows-server` Ch. 2 (`ws3-c2-e7`, Cas 2) : le bloc 4 `worked` traitait exactement `Partage = Read` + `NTFS = Modify`, identique au Cas 2 de `ws3-c2-e7` (masqué par `Read` et `Modify` dans l’ancienne liste). **Corrigé** : le bloc 4 `worked` traite désormais un cas distinct du support (`contrôle total` en partage + `lister le contenu du dossier` en NTFS), et les libellés d’interface en doublon des blocs `worked` de `b3-windows-server` Ch. 1–3 ont été formulés en français fidèle au support (`check-v2-chapter.js` = `3/3 [OK]`).
  2. `b1-linux` Ch. 1 (`lx-c1-e4`, `lx-c1-e5`) : le nom propre `Torvalds` était masqué à tort par l’ancienne liste ; il remonte désormais normalement sans liste d’exclusion de personnes.
- **Après restriction (19 termes vs 0)** : `total avec = 215` (`44` noms propres + `171` nombres) vs `total sans = 251` (`80` noms propres + `171` nombres). **Écart = 36 occurrences**, exclusivement 6 noms de produits/technologies (`0` chevauchement réel masqué) :

| Cours à registre | Noms propres AVEC (19 termes) | Noms propres SANS (0 terme) | Différence (masqués) | Termes masqués |
|---|---:|---:|---:|---|
| `b1-algo` | 17 (`Abs`, `Pour`, `Selon`, `Sinon`, `Écrire`) | 17 | 0 | aucun |
| `b1-droit` | 18 (`Appel`, `Constitution`, `Journal`, `Kara`, `Suprême`, `État`) | 18 | 0 | aucun |
| `b1-linux` | 2 (`Torvalds`) | 11 | 9 | `Debian`, `Linux` |
| `b1-python` | 7 (`Admis`, `False`, `None`, `True`) | 8 | 1 | `Python` |
| `b3-linux` | 0 | 0 | 0 | aucun |
| `b3-veille` | 0 | 0 | 0 | aucun |
| `b3-windows-server` | 0 | 26 | 26 | `Hyper-V`, `Internet`, `Windows` |
| **Total (7 cours)** | **44** | **80** | **36** | **6 produits/technologies uniquement** |

---

## 4. Point 4 — Diagnostic du coût de `b3-windows-server` (508 133 tokens de sortie)

### Répartition exacte des 508 133 tokens de sortie (vs 234 632 sur `b3-veille`)
Périmètre exact du rapport `RAPPORT_b3-windows-server.md` : session `a5056e02-...` steps `180–631` (**341 756** sortie) + 3 relecteurs indépendants A.6 (**166 377** sortie : Ch. 1 `9fba5a8f` = `55 059`, Ch. 2 `610481de` = `49 724`, Ch. 3 `7b4c5a24` = `61 594`) = **508 133** sortie (**169 378 / chapitre**, contre **78 211 / chapitre** sur `b3-veille` : `176 780` main + `57 852` relecteurs = `234 632`). *(Note : la rédaction finale du rapport et le commit `S632–S650` ont ajouté `11 448` tokens après le relevé `S631`.)*

| Poste | Détail des étapes (`a5056e02` / subagents) | Sortie (`output_tokens`) | Part | Comparatif `b3-veille` |
|---|---|---:|---:|---|
| 1. Premier jet (préparation + Ch. 1–3 + exercices + pages transverses) | `S180–189` (`10 518` archive/SOURCES/notions/config) + `S190–219` (`77 754` 1er jet Ch. 1–3 dont `plan_mode` S204–213) + `S257–264` (`13 147` pages transverses) | **101 419** | **20,0 %** | `~66 000` (sans `plan_mode` intermédiaire) |
| 2. Boucles de contrôle et réécriture avant relecture | `S220–256` (`43 919` boucle `check-v2-chapter` #1) + `S265` (`8 236` compaction #1) + `S266–388` (`64 824` enquête `validateChapterContract` + `plan_mode` S338–356 + réécriture pré-relecture des 3 chapitres) | **116 979** | **23,0 %** | `~32 600` (pas de réécriture complète après `courses`) |
| 3. Relecteurs indépendants A.6 (+ pilotage) | 3 relecteurs (`55 059` + `49 724` + `61 594` = `166 377` en 11–18 tours et 25–51 lectures chacun) + pilotage main `S389–438` (`8 367`) | **174 744** | **34,4 %** | `57 852` (3–4 tours et 5–8 lectures chacun) |
| 4. Corrections après relecture + boucle contrôle #2 + journaux | `S439–476` (`50 209` corrections Ch. 1–3) + `S477–500` (`8 550` boucle #2 incl. `[plan review due]` `S483–488`) + `S501–504` (`4 293` journaux `ch1..3.md`) | **63 052** | **12,4 %** | `~42 000` |
| 5. Outillage (tests, CSS 390 px, `smoke-code-lab`, captures, vérifs) | `S505–515` (`5 755` tests/scripts + chaîne #1) + `S517–542` (`9 446` debug CSS 5 sondes + `plan_mode` + fix) + `S543–556` (`1 557` chaîne #2 + 3 PNG) + `S557` (`8 747` compaction #2) + `S558–606` (`14 927` recomptage rétroactif + `task-585`) + `S607–631` (`11 507` `test:browser` + `plan_mode` + fix `smoke-code-lab`) | **51 939** | **10,2 %** | `~36 000` |
| **TOTAL (`b3-windows-server`, jusqu’à `S631`)** | **142 steps main (`S180–631`) + 45 tours relecteurs** | **508 133** | **100 %** | **234 632** (`-53,8 %`) |

### Décompte des boucles et lancements
- **`check-v2-chapter.js` — 7 exécutions au total, dont 3 échecs directs + 2 blocages `npm run courses` (`chapter-template.js`)** :
  1. `S220` (**échec #1**) : 20+ erreurs sur Ch. 1–3 (biais de longueur G8, amorces QCM, chevauchements `exemple-distinct`).
  2. `S243` (**échec #2**) : biais de longueur QCM résiduel en Ch. 1.
  3. `S255` (**PASS #1**) — mais sans avoir lancé `npm run courses` !
  4. `S266` (`task-267`, **échec `chapter-template.js` #1**) : `npm run courses` échoue avec **42 erreurs** `validateChapterContract` (`exercises` ne propageait ni `title`/`takeaway`, ni `level` en clair, ni `notions`), déclenchant une **réécriture complète pré-relecture** (`64 824` tokens).
  5. `S385` (**PASS #2** après réécriture, avant relecture).
  6. `S477` (**échec `chapter-template.js` #2** sur `ws3-c2-e8`), puis `S479` (**échec #3 `check-v2-chapter`** : nombre `10` Ch. 2 et `Systeminfo` Ch. 3).
  7. `S499` (**PASS #3** après corrections et `[plan review due]`).
- **Lancements de la chaîne complète et vérifications lourdes** : **2 lancements complets** (`task-514` interrompu par l’anomalie 10 px à 390 px ; `task-544` complet avec `164/164` captures + `11 513` tests) + **1 sous-chaîne de vérif rapide** (`task-585`) + **1 lancement complet `npm run test:browser`** (`task-608`) + **2 régénérations de preuves `generate-grading-evidence.js`** (`S266` puis `S513`).

### Trois causes majeures et trois économies concrètes
1. **Relecteurs A.6 non bornés (`166 377` vs `57 852`, soit `+108 525` tokens)** : les relecteurs de `b3-windows-server` ont lu chacun **25 à 51 fichiers** du socle (`course-kit.js`, `code-lab.js`, `runner.js`, `chapter-template.css`…) sur **11 à 18 tours**, là où ceux de `b3-veille` se sont limités à **5–8 lectures en 3–4 tours**.
   - **Économie 1 (`-100 000 à -110 000` tokens)** : interdire explicitement dans le prompt relecteur toute lecture hors des **4 fichiers cibles** (extrait du support, `chapitreN.js`, `chapitreN-exercices.js`, `03_GABARIT_PEDAGOGIQUE.md` § A.6) et exiger la synthèse en **≤ 2 tours** sans inspecter le moteur ni le HTML généré.
2. **Dérive du premier jet et double écriture avant relecture (`+90 000 à +110 000` tokens)** : `chapitre1..3.js` ont été écrits en parallèle avant de valider la forme exacte de `exercises` dans `validateChapterContract`, ce qui a provoqué 2 échecs G8/amorces puis 42 erreurs `chapter-template.js` et la réécriture complète `S266–388` après compaction.
   - **Économie 2 (`-85 000 à -100 000` tokens)** : copier `chapitre1.js` et `chapitre1-exercices.js` d’un cours V2 déjà livré (`b3-veille`), puis **générer et valider complètement le Ch. 1 seul** (`npm run courses -- <cours> && node scripts/check-v2-chapter.js <cours> 1`) avant d’écrire Ch. 2–3.
3. **Allers-retours d’outillage et recomptages post-chaîne (`+35 000` tokens)** : 2 compactions (`16 983`), 5 sondes Playwright ad hoc pour le débordement 390 px avant d’ouvrir `chapter-template.css`, 2 lancements complets (`task-514` + `task-544`), puis recomptage rétroactif via `git show` (`14 927`).
   - **Économie 3 (`-30 000 à -40 000` tokens)** : relever le nombre de tests de référence directement dans le rapport précédent, exécuter un pré-contrôle ciblé (`smoke-code-lab.js <cours>` + check mobile 390 px sur le cours seul), puis lancer **une seule fois** `node scripts/verify-course-end.js <cours>` en fin de session.

**Gain combiné estimé** : `-215 000 à -250 000` tokens sur un cours de 3 chapitres, soit **~80 000 tokens de sortie / chapitre** (ramené sous la cible des `100 000` / chapitre).

---

## 5. Vérifications exécutées (dernière passe après toutes modifications) et coût `A_FAIRE`

| Commande | Sortie exacte | Code |
|---|---|---:|
| `node scripts/generate-grading-evidence.js --verify` | `VÉRIFIÉ : 0 suspendu / 1415 exercices actifs, 458/458 empreintes et preuves runtime à jour.` | 0 |
| `node scripts/check-v2-chapter.js b3-windows-server all --all-errors` | `3/3 [OK]` (Ch. 1 : 5 blocs, Ch. 2 : 6 blocs, Ch. 3 : 4 blocs ; 12 QCM, 6 ex./ch.) | 0 |
| `node scripts/check-v2-chapter.js b3-linux all --all-errors` | `3/3 [OK]` | 0 |
| `node scripts/check-v2-chapter.js b3-veille all --all-errors` | `3/3 [OK]` | 0 |
| `node scripts/lint-course-dictates-exercise.js --strict` | `Constats : 0 ; exercices contrôlés : 285` | 0 |
| `npm run courses:check` / `npm run labs:check` / `check-courses-sync.js` | `866 pages, 67 cours` / `1415 exercices, 69 cours` / `[ok]` | 0 |
| `node scripts/check-html-rendered.js` | `0 fuite visible (undefined / NaN / [object Object]) sur 923 page(s) HTML.` | 0 |
| `node scripts/capture-pages.js` | `176/176 captures sans anomalie ; dossier : /home/rd/Desktop/proba/STEP3_LOG/captures` | 0 |
| `npm run build` | `1469 fichiers copiés, 928 HTML avec auth injectée` | 0 |
| `npm test` (avant : `11 513` — `11 510 pass, 0 fail, 3 skipped`) | **`tests 11517, suites 37, pass 11514, fail 0, skipped 3`** (`+3` `html-rendered.test.js`, `+1` `v2-quality-checks.test.js`, 0 exigence relâchée) | 0 |
| `npm run test:browser` | `155/155 [ok]`, `[ok] atelier chargé dans un vrai navigateur : Monaco monté, console et boutons en place` | 0 |

### Coût mesuré séparément pour ces étapes `A_FAIRE`
- Session Antigravity `f114e69a-...` (steps `0..224`, 59 étapes avec usage, relevé juste avant rédaction finale et commit) :
  - **`output_tokens` : `112 789`**
  - **`input_tokens` : `1 482 650`**
  - **`cache_read_tokens` : `13 710 826`**
