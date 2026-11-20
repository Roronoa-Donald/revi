# Audit du cours : admin-vm — Administration des Machines Virtuelles (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `admin-vm`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/admin-vm/chapitre1.js` à `chapitre6.js`)

> Remarque globale : **18/18 exercices sont en PowerShell (`[Console]::In.ReadLine()`)**, langage **jamais enseigné dans le cours** et inadapté à un cours basé sur Linux/KVM/Proxmox/LVM/pfSense (`b1-linux` en prérequis). Sans Piston/Oanor distant (et sans `pwsh` en local), **18/18 retournent HTTP 503**. `ex0EqualsAnyTest` vaut `false` sur les 18. Aucun exercice n’est suspendu (`grading-policy`).

| ID | Chap | Niv | Enseigné avant ? | Clarté énoncé | Format attendu explicite | Starter cohérent | Indices sans fuite / registre | Exemple réaliste | Tests pertinents (cas limites) | Alignement B2 | Exécution locale (`pwsh` absent) |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `vm2-c1-e1` | 1 | n1 | **Non** (PowerShell non enseigné) | Oui | Oui (`vms : X`) | Oui | OK | Oui (`4\n5`) | **Faible** (3 tests : `1*12`, `3*4`, `5*0`) | **Non (multiplication triviale)** | **Non testable** (503) |
| `vm2-c1-e2` | 1 | n1 | **Non** (PowerShell non enseigné) | Oui | Oui (`solution : NOM (...)`) | Oui | Doublon quasi exact `ws2-c5-e1` | Oui | **Faible** (3 tests, pas de casse mixte/inconnue) | **Faible** (`1`/`2` trivial) | **Non testable** (503) |
| `vm2-c1-e3` | 1 | n2 | **Non** (`switch` non enseigné) | Oui | Oui (`exemple : ...`) | Oui | OK | Oui | **Faible** (3 tests, ne teste ni `serveur` ni inconnu) | **Faible** (switch 4 chaînes) | **Non testable** (503) |
| `vm2-c2-e1` | 2 | n1 | **Non** (`if/elseif` non enseigné) | Oui | Oui | Oui | OK | Oui | 5 tests (`non`, `4`, `8`, `7`) | **Partiel** (seuil RAM 8 Go) | **Non testable** (503) |
| `vm2-c2-e2` | 2 | n1 | **Non** (`[math]::Floor` non enseigné) | Oui | Oui (`vms possibles : X`) | Oui | OK | Oui | 5 tests (arrondis `10/4`, `11/4`, `4/8 -> 0`) | **Non (division entière B1)** | **Non testable** (503) |
| `vm2-c2-e3` | 2 | n2 | **Non** (`switch` non enseigné) | Oui | Oui (`role : ...`) | Oui | OK | Oui | **Très faible** (**2 tests seulement** : `qemu`, `libvirt`!) | **Faible** (correspondance 3 mots) | **Non testable** (503) |
| `vm2-c3-e1` | 3 | n1 | **Non** (PowerShell non enseigné) | Oui | Oui (`surallocation` + `exces`) | Oui | `passe` (h3) ; quasi-doublon `ws2-c5-e3` | Oui | **Faible** (3 tests : `8/16`, `16/16`, `64/16`) | **Partiel** (vCPU vs cœurs) | **Non testable** (503) |
| `vm2-c3-e2` | 3 | n1 | **Non** (`switch` non enseigné) | Oui | Oui (`tache : ...`) | Oui | OK | Oui | 7 tests (inclut 3 inconnus) | **Faible** (switch 4 chaînes) | **Non testable** (503) |
| `vm2-c3-e3` | 3 | n2 | **Non** (`[math]::Floor` non enseigné) | Oui | Oui (`capacite : X`) | Oui | OK | Oui | **Faible** (3 tests, pas de `ramHote < ramSysteme` testé!) | **Partiel** (soustraction + division) | **Non testable** (503) |
| `vm2-c4-e1` | 4 | n1 | **Non** (`switch` non enseigné) | Oui | Oui (`pv/vg/lv : ...`) | Oui | OK | Oui | **Très faible** (**2 tests seulement** : `pv`, `lv`!) | **Faible** (3 définitions LVM) | **Non testable** (503) |
| `vm2-c4-e2` | 4 | n1 | **Non** (PowerShell non enseigné) | Oui | Oui (`libre : X Go` + alerte) | Oui | `passe` (h3) | Oui | 4 tests (`5 -> alerte`, `10 -> pas alerte`, `0`, `9`) | **Faible** (`cap - util < 10`) | **Non testable** (503) |
| `vm2-c4-e3` | 4 | n2 | **Non** (`switch` non enseigné) | Oui | Oui (`retention : ...`) | Oui | OK | Oui | **Très faible** (**2 tests seulement** : `quotidien`, `mensuel`!) | **Faible** (3 correspondances) | **Non testable** (503) |
| `vm2-c5-e1` | 5 | n1 | **Non** (`switch` non enseigné) | Oui | Oui (`role : ...`) | Oui | OK | Oui | **Faible** (3 tests : `nat`, `vlan`, `firewall`) | **Faible** (4 mots clés) | **Non testable** (503) |
| `vm2-c5-e2` | 5 | n1 | **Non** (`switch` non enseigné) | Oui | Oui (`vlan 10/20/30` / `inconnu`) | Oui | OK | Oui | **Faible** (3 tests : `10`, `30`, `99`) | **Faible** (3 VLAN fixes) | **Non testable** (503) |
| `vm2-c5-e3` | 5 | n2 | **Non** (`-and/-or/-eq` non enseignés) | **NON (bogue « Sinon... sinon »)** | Oui (`flux : autorise/filtre`) | Oui | OK | Oui | 6 tests (`lan/dmz/80`, `dmz/dmz/22`, `lan/autre/443`, `dmz/lan/443`) | **Partiel** (matrice LAN/DMZ 443) | **Non testable** (503) |
| `vm2-c6-e1` | 6 | n1 | **Non** (PowerShell non enseigné) | Oui | Oui (`quorum : atteint/perdu`) | Oui | `passe` (h3) ; **doublon exact `ws2-c3-e1`** | Oui | 4 tests (`3/2`, `2/1`, `5/2`, `5/3`) | **Partiel** (majorité `2*enLigne > total`) | **Non testable** (503) |
| `vm2-c6-e2` | 6 | n1 | **Non** (`-ge` non enseigné) | Oui | Oui (`etat : alerte/normal`) | Oui | OK | Oui | 4 tests (égalité `85=85`, `61>60`) | **Faible** (`valeur >= seuil`) | **Non testable** (503) |
| `vm2-c6-e3` | 6 | n2 | **Non** (`[math]::Floor` non enseigné) | Oui | Oui (`apres dedup : X Go`) | Oui | OK | Oui | 4 tests (`111` à `40 % -> 66`) | **Faible** (pourcentage entier) | **Non testable** (503) |

### Critique détaillée des exercices les plus problématiques
1. **`vm2-c5-e3` (`server/exercises/admin-vm/chapitre5.js:93-96`) — Énoncé incohérent** :
   - Texte exact à la ligne 96 : `'Sinon, affichez <code>flux : filtre</code> ; sinon <code>flux : autorise</code>.'` (répétition contradictoire de `sinon`, rendant la phrase grammaticalement et logiquement défectueuse).
2. **`vm2-c2-e3`, `vm2-c4-e1`, `vm2-c4-e3` — Suite de tests squelettique (2 tests)** :
   - Chaucun de ces exercices n’a que 2 tests cachés (`tests.length = 2`) parce que le domaine entier n’a que 3 valeurs fixes et que la 3e figure déjà dans `examples[0]`. Un étudiant pourrait même tricher par simple branchement sur la première lettre ou sans gérer de cas inconnus.
3. **`vm2-c3-e3` (`server/exercises/admin-vm/chapitre3.js:117-128`) — Cas limite non couvert vs projet intégrateur** :
   - Alors que le projet intégrateur (`examens-exercices.js:260,286`) gère explicitement le cas où `ramSysteme > ramHote` (`if ($utile -lt 0) { $utile = 0 }`), `vm2-c3-e3` ne le mentionne pas dans son énoncé ni dans sa solution (`L124-127`) et ne le teste pas (`tests` : `16/4/4`, `128/8/16`, `8/6/4`).
4. **Hors-sujet systémique et redondance avec `rd_winserver`** :
   - **7 exercices sur 18** (`c1-e3`, `c2-e3`, `c3-e2`, `c4-e1`, `c4-e3`, `c5-e1`, `c5-e2`) se réduisent à un `switch` associant 3 ou 4 mots-clés à une phrase fixe. **Aucun exercice** ne manipule la configuration réelle d’un hyperviseur (`qm`, `pvesh`, `virsh`, `lvcreate`, `iptables`, `pvecm`, `proxmox-backup-client`), ni même du Bash (pourtant prérequis via `b1-linux`). Et `vm2-c6-e1` recopie mot pour mot `ws2-c3-e1` (`Quorum d’un cluster`).

### Audit d’`atelier.html` et `exercices/exercices.html`
- **`atelier.html` (`server/content/admin-vm/pages/accueil.js:118-212`)** : propose la zone libre en PowerShell (`data-language="powershell"`), inopérante sans serveur distant (503) et jamais expliquée dans les leçons.
- **`exercices/exercices.html` (`server/content/admin-vm/pages/examens-exercices.js:154-315`)** :
  - **Omission des branches `default`** dans les `switch` de `Application Q3` (`L212` VLAN), `Raisonnement Q3` (`L238` KVM) et `Raisonnement Q4` (`L241` GFS).
  - **Simulateur d’examen (`examens-exercices.js:99-109,132-133`)** : les 10 questions `mastery` ont **10/10 `correct: 0`** et **9/10 option la plus longue** ; le barème tutoie (`reprends`, `refais`).

---
