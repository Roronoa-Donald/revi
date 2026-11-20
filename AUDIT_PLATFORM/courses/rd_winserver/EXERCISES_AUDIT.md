# Audit du cours : rd_winserver — Windows Server B2 (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `rd_winserver`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/rd_winserver/chapitre1.js` à `chapitre6.js`)

> Remarque globale : **aucun des 18 exercices n’exécute une vraie commande Windows Server ou PowerShell système** (`Get-HotFix`, `wbadmin`, `Get-GPO`, `New-VM`...). Tous sont des scripts arithmétiques/chaînes sur `[Console]::In.ReadLine()`. **Sans `PISTON_URL` / `OANOR_API_KEY` (et sans `pwsh` en local), 18/18 retournent HTTP 503** ; aucune solution n’a pu être exécutée localement. `ex0EqualsAnyTest` vaut `false` sur 18/18 (bon : pas de fuite directe du jeu d’essai visible dans les tests cachés).

| ID | Chap | Niv | Enseigné avant ? | Clarté énoncé | Format attendu explicite | Starter cohérent | Indices sans fuite / registre | Exemple réaliste | Tests pertinents (cas limites) | Alignement B2 | Exécution locale (`pwsh` absent) |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `ws2-c1-e1` | 1 | n1 | **Non** (`for`/`+=` absents de Ch1) | Oui | Oui (`total : X Go`) | Oui (`$n = ...`) | Fuite partielle (`$total += $taille`) ; sing. (`boucle` h1) | Oui (`3\n10\n20\n30`) | 5 tests (`n=1`, `0`, somme) | **Non (algo B1)** | **Non testable** (`pwsh` absent, 503) |
| `ws2-c1-e2` | 1 | n1 | **Non** (`-ge`/`-and`/`-eq` absents) | Oui | Oui (`3-2-1 : conforme/non conforme`) | Oui | OK | Oui | 5 tests (bornes 3/2/oui, échec sur chaque critère) | **Partiel** (règle 3-2-1) | **Non testable** (503) |
| `ws2-c1-e3` | 1 | n2 | **Non** (`if/else`/`-gt` absents) | Oui | Oui | Oui | Infinitif / `passe` (h3) ; typo takeaway `d lancer` | Oui | 5 tests (égalité `1000/1000`, dépassement) | **Non (algo B1)** | **Non testable** (503) |
| `ws2-c2-e1` | 2 | n1 | **Non** (`-gt`/`if/else` absents) | Oui | Oui (`actifs : X` + `service : ...`) | Oui | OK | Oui | 5 tests (`0` actif -> `interrompu`, `1` actif) | **Faible** (soustraction triviale) | **Non testable** (503) |
| `ws2-c2-e2` | 2 | n1 | **Non** (`[math]::Floor` absent) | Oui | Oui (`charge : X req/s`) | Oui | OK | Oui | 6 tests (`1201/3`, `0` req, `<` serveurs) | **Non (division B1)** | **Non testable** (503) |
| `ws2-c2-e3` | 2 | n2 | **Non** (`for`/`-eq`/`++` absents) | Oui | Oui (`critiques : X` + `etat : ...`) | Oui | OK | Oui | 5 tests (`0` critique -> `normal`, mixte) | **Faible** (comptage `critique`) | **Non testable** (503) |
| `ws2-c3-e1` | 3 | n1 | **Non** (`-gt` absent) | Oui | Oui (`quorum : atteint/perdu`) | Oui | `passe` (h3) ; doublon de `vm2-c6-e1` | Oui | 5 tests (cas pair `6/3 -> perdu`, `4/3`) | **Partiel** (quorum N/2) | **Non testable** (503) |
| `ws2-c3-e2` | 3 | n1 | **Non** (`for`/`-eq` absents) | Oui | Oui (`actifs : X` + `type : ...`) | Oui | OK | Oui | 5 tests (`0` actif, tous actifs, mixte) | **Partiel** (active-active/passive) | **Non testable** (503) |
| `ws2-c3-e3` | 3 | n2 | **Non** (`[math]::Floor` et `%` absents) | Oui | Oui | Oui | OK | Oui | 5 tests (exact, reste, `2/5`) | **Non (algo divmod B1)** | **Non testable** (503) |
| `ws2-c4-e1` | 4 | n1 | **Non** (`for`/`-eq` absents) | Oui | Oui (`echecs : X` + `maintenance : ...`) | Oui | OK | Oui | 5 tests (`0` échec -> `a jour`, `1..2`) | **Faible** (comptage `echec`) | **Non testable** (503) |
| `ws2-c4-e2` | 4 | n1 | **Contradiction Ch4** (`80-85` vs `60-84/85-94`) | Oui dans brief, **faux vs leçon** | Oui (`etat : ...`) | Oui | OK | Oui (`45`) | 5 tests (`060`, `085`, `97`) | **Partiel** (seuils contredits) | **Non testable** (503) |
| `ws2-c4-e3` | 4 | n2 | **Non** (`switch` jamais enseigné) | Oui (casse ignorée précisée) | Oui (`action : ...` / `inconnue`) | Oui | OK | Oui | 7 tests (`MENSUELLE`, `' '`, `semestrielle`, `hebdomadaire-plus`) | **Faible** (table de correspondance) | **Non testable** (503) |
| `ws2-c5-e1` | 5 | n1 | **Non** (`if/else` absent) | Oui | Oui (`produit : NOM (...)`) | Oui | OK ; quasi-doublon `vm2-c1-e2` | Oui | 5 tests (Type 1/2 : ESXi, Hyper-V, Xen, VirtualBox) | **Faible** (`Type 1/2` basique) | **Non testable** (503) |
| `ws2-c5-e2` | 5 | n1 | **Non** (`switch` jamais enseigné) | Oui | Oui (`internet : ...` + `lan : ...`) | Oui | OK | Oui | 3 tests (`bridge`, `host-only`, `inconnu`) | **Partiel** (modes réseau VM) | **Non testable** (503) |
| `ws2-c5-e3` | 5 | n2 | **Non** (`-gt`/`if/else` absents) | Oui | Oui (`surallocation : ...` + `vcpu en exces : ...`) | Oui | `passe` (h3) ; quasi-doublon `vm2-c3-e1` | Oui | 5 tests (égalité `16/16`, excès `32`) | **Partiel** (vCPU vs pCPU) | **Non testable** (503) |
| `ws2-c6-e1` | 6 | n1 | **Non** (`if/else`/`-gt` absents) | Oui | Oui (`snapshot : conserve/a purger`) | Oui | OK | Oui | 5 tests (borne exacte `7` vs `008`) | **Faible** (`age > 7`) | **Non testable** (503) |
| `ws2-c6-e2` | 6 | n1 | **Non** (`-eq`/`-ne`/`-or` absents) | Oui | Oui (`clone : fonctionne/hors service`) | Oui | OK | Oui | 3 tests (`complet/oui`, `lie/oui`, `complet/non`) | **Partiel** (autonomie clone) | **Non testable** (503) |
| `ws2-c6-e3` | 6 | n2 | **Non** (`for`/`-le` absents) | Oui | Oui (`total : X Go` + `sauvegarde : ...`) | Oui | OK | Oui | 5 tests (égalité `50=50`, dépassement, `0`) | **Faible** (somme vs seuil) | **Non testable** (503) |

### Critique détaillée des exercices les plus problématiques
1. **Rupture langage/compétence sur 18/18 exercices (`server/content/rd_winserver/chapitre1.js:31` vs `server/exercises/rd_winserver/chapitre1..6.js`)** :
   - Le cours enseigne de la théorie Windows Server/VMware et cite `gpresult`, `repadmin`, `netdom`, `wbadmin`, `New-FsrmQuota`, `Get-WinEvent`, alors que les exercices demandent du PowerShell algorithmique sur `STDIN` (`for`, `if/elseif`, `switch`, `[math]::Floor`, `%`, `-ge/-gt/-and/-or`) **sans jamais enseigner ces opérateurs ou structures de contrôle**, et tout en présentant `[Console]::ReadLine()` au Ch1 (`L31`) contre `[Console]::In.ReadLine()` dans les 18 starters.
2. **Contradiction frontale Ch4 ↔ `ws2-c4-e2` (`chapitre4.js:65-70,129,154` vs `server/exercises/rd_winserver/chapitre4.js:67-97`)** :
   - La leçon affirme `Normal: 30–60 °C`, `Chaud: 60–80 °C`, `Danger: > 85 °C`, `Critique: > 95 °C` (laissant 81–84 °C sans état et 60 °C ambigu), tandis que `ws2-c4-e2` exige `normal < 60`, `chaud 60 à 84`, `danger 85 à 94`, `critique >= 95`.
3. **Absence totale d’exercices sur les compétences B2 clés des Ch5–6** :
   - GPO (LSDOU, Enforced, WMI), réplication KCC, 5 rôles FSMO, Hyper-V Gen1/2/`vSwitch`, `wbadmin`/VSS/BMR, FSRM, WSUS et Event Viewer ont **0/18 exercice**. En outre, `ws2-c3-e1` est un doublon exact (jusqu’à la solution) de `vm2-c6-e1` (`admin-vm`), et `ws2-c5-e1`/`e3` quasi-doublons de `vm2-c1-e2`/`c3-e1`.

### Audit d’`atelier.html` et `exercices/exercices.html`
- **`atelier.html` (`server/content/rd_winserver/pages/accueil.js:118-207`)** : `data-language="powershell"` (503 sans moteur distant) ; boucle `for` présentée en zone libre sans jamais avoir été expliquée dans le cours.
- **`exercices/exercices.html` (`server/content/rd_winserver/pages/examens-exercices.js:150-328`)** :
  - **Défaut bloquant Échauffement Q3 (`L171` vs `L181-182`)** : demande de classer `normal / chaud / danger / critique`, mais la solution (`L182`) ne teste que `>= 85` (`danger`), `>= 60` (`chaud`), sinon `normal` — **la branche `critique` manque dans le corrigé officiel !**
  - **Défaut bloquant Projet intégrateur (`L260, L267` vs `L294-296`)** : le cahier des charges exige de lire `"une ligne nom vcpu coeurs"` (`n lignes « nom vcpu coeurs »`), c’est-à-dire 3 valeurs séparées par des espaces sur **une seule ligne** par VM ; or la solution officielle (`L294-296`) exécute **trois appels `[Console]::In.ReadLine()` successifs** (3 lignes par VM) ! De plus, `L274` impose comme contrainte `switch ou if` sans utilité de `switch`.
  - **Raisonnement Q4 (`L248-254`)** : `switch ($freq)` omet la branche `default` pourtant testée dans `ws2-c4-e3`.

---
