# Audit du cours : b1-linux — Linux B1 — arborescence, droits, comptes et scripts (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/b1-linux.js`)

| ID | Ch. | Niv. | Lang. | Titre | Ex. / Tests | Solution passe | Anomalies majeures (12 critères) |
|---|---:|:---:|:---:|---|---:|:---:|---|
| `lx-c1-e1` | 1 | `n1` | `shell` | Chemins absolus ou relatifs | 1 / 3 | Oui | **Brief incomplet** : omet la règle `/` + `bin` → `//bin` (donnée uniquement dans `hints[2]` et `tests[1]`). **Rendu cassé** : `hints[1]` contient des backticks Markdown `` `"$cwd/$chemin"` `` et `hints[0..1]` déclenchent KaTeX `$ ... $` |
| `lx-c1-e2` | 1 | `n1` | `shell` | Fonctions d'une arborescence | 1 / 3 | Oui | Conforme (Q&A FHS simulé) |
| `lx-c1-e3` | 1 | `n2` | `shell` | Arborescence artificielle | 1 / 3 | Oui | **Prérequis** : requiert tableaux Bash (`reps+=`, `fics+=`) dès Ch. 1 (`ls` affiche tous les répertoires puis tous les fichiers, pas l’ordre chronologique global comme `brief` le laisse entendre) |
| `lx-c2-e1` | 2 | `n1` | `shell` | Lire une ligne ls -l | 1 / 3 | Oui | **Rupture programme** : évalue `rwx` / `u/g/o` au Ch. 2 avant Ch. 6. `hints` avec backticks `` `...` `` bruts + collision KaTeX `$ ... $` |
| `lx-c2-e2` | 2 | `n2` | `shell` | Compter les permissions | 1 / 3 | Oui | **Rupture programme** : exige conversion symbolique → octale (`chmod`) 4 chapitres avant Ch. 6 |
| `lx-c2-e3` | 2 | `n3` | `shell` | Liens symboliques simulés | 2 / 6 | Oui | **Prérequis** : impose `declare -A` (jamais enseigné) et chaîne de 101 liens (`tests[4..5]`), nom de fichier `-n` piégeant `echo` (`hints[2]` suggère `printf`). `hints` avec backticks bruts |
| `lx-c3-e1` | 3 | `n1` | `shell` | find -name simulé | 1 / 4 | Oui | `hints` avec backticks `` `${var##*/}` `` bruts et collision KaTeX `$ ... $` |
| `lx-c3-e2` | 3 | `n2` | `shell` | find par taille | 1 / 7 | Oui | **Difficulté excessive** (`n2`) : algorithme de tri + gestion entiers 64-bit (`9223372036854775807`) + préfixes Kio/Mio + zéros initiaux `08K` (`10#$n`) |
| `lx-c3-e3` | 3 | `n3` | `shell` | Squelette de /etc/passwd | 1 / 3 | Oui | **Rupture progression** : `/etc/passwd` est le thème du **Ch. 5**, injecté au Ch. 3 |
| `lx-c4-e1` | 4 | `n2` | `shell` | chmod octal → symbolique | 1 / 3 | Oui | **HS Ch. 4** : évalue `chmod` dans le chapitre *Installer Debian 12* ! `hints[1]` contient backticks bruts + KaTeX `$ ... $` |
| `lx-c4-e2` | 4 | `n2` | `shell` | chmod symbolique simple | 1 / 4 | Oui | **HS Ch. 4** : évalue `chmod` symbolique (`ug+x`, `ou+w`, `uu+r`) dans le chapitre *Installer Debian 12* |
| `lx-c4-e3` | 4 | `n3` | `shell` | Droits et accès : qui peut quoi | 1 / 3 | Oui | **HS Ch. 4** : évalue matrice d’accès Unix `u/g/o` dans le chapitre *Installer Debian 12* |
| `lx-c5-e1` | 5 | `n2` | `shell` | useradd et /etc/passwd simulés | 1 / 3 | Oui | Logique algorithmique Bash lourde (allocation du plus petit UID ≥ 1000 libre) avant Ch. 6 |
| `lx-c5-e2` | 5 | `n3` | `shell` | groupadd et appartenance | 1 / 4 | Oui | Algorithme Bash avancé (listes CSV de membres, tri/ordre) |
| `lx-c5-e3` | 5 | `n4` | `shell` | Audit des comptes | 1 / 6 | Oui | `hints[0]` avec backticks bruts + KaTeX `$ ... $` (`$6$` aussi en `examples`) ; `n4` sur un chapitre sans cours Bash complet |
| `lx-c6-e1` | 6 | `n1` | `shell` | Le shebang et la syntaxe | 1 / 5 | Oui | Très basique (imprime littéralement `$0`), nécessite `printf` pour `stdin: "-n"` (`tests[3]`) |
| `lx-c6-e2` | 6 | `n2` | `shell` | Compteurs dans une boucle de surveillance | 1 / 4 | Oui | **Takeaway faux** : parle de `while IFS= read -r ligne` alors que starter/solution utilisent `for ((i=0; i<n; i++)); do read -r niveau` |
| `lx-c6-e3` | 6 | `n3` | `shell` | Rapport de parc | 1 / 4 | Oui | **Hors-sujet complet** (`TOYOTA HYBRIDE`, `MB DIESEL`, budget auto) ; **starter typo** `# À complémenter` ; **takeaway faux** (`IFS=";" read -r` alors que l’entrée est séparée par des espaces) |

*(Vérification exécutée en session : les 18 solutions `b1-linux` passent 100 % de leurs exemples et tests cachés sous `/bin/bash`.)*

### Analyse détaillée des exercices problématiques (12 critères)

1. **`lx-c4-e1`, `lx-c4-e2`, `lx-c4-e3` — Décalage complet avec le Chapitre 4 (`server/exercises/b1-linux.js:576-780`)**
   - Le chapitre 4 porte sur **Installer Debian 12** (`netinst`, partitionnement, `/etc/apt/sources.list`, `apt update`, `Bookworm`), tandis que ses 3 exercices traitent exclusivement de **`chmod` octal**, **`chmod` symbolique** et du **contrôle d’accès `u/g/o`**, notions enseignées deux chapitres plus tard au **Chapitre 6 §1–2**. Aucun exercice du Ch. 4 ne vérifie les dépôts `apt` ou les partitions.

2. **`lx-c1-e1` — Chemins absolus ou relatifs (`server/exercises/b1-linux.js:24-75`)**
   - **Brief** : `...relatif suivi, après « → », de sa résolution depuis le répertoire courant : /home/user/docs + cours/linux donnent relatif → /home/user/docs/cours/linux.`
   - **Tests (`tests[1]`)** : `stdin: "/\n2\nbin\ndoc.txt\n"` → `expected: "relatif → //bin\nrelatif → //doc.txt"`.
   - **Hints** : `"Un chemin relatif se résout en le collant au répertoire courant : \`\"$cwd/$chemin\"\`."`
   - **Problèmes (Consigne, Format rendu)** : Un élève qui normalise proprement `/ + bin` en `/bin` (comme sous POSIX réel) échoue au test 2 (`//bin`) parce que la règle de concaténation brute (`"$cwd/$chemin"`) est cachée en `hints[2]` et dans une sous-section annexe de Ch. 1 (`L135`), non dans le `brief`. De plus, `hints[1]` contient des backticks Markdown littéraux non interprétés en HTML et deux `$` déclenchant KaTeX.

3. **`lx-c1-e3` — Arborescence artificielle (`server/exercises/b1-linux.js:122-175`)**
   - **Brief** : `À chaque ls il affiche les chemins créés, dans l'ordre de création, sous la forme repertoire: chemin ou fichier: chemin selon le type.`
   - **Problèmes (Ambiguïté de consigne, Préparation)** : La formulation « dans l’ordre de création » est ambiguë dès que des `mkdir` et `touch` s’intercalent : `hints[2]` révèle qu’il faut afficher *tous* les répertoires dans l’ordre, puis *tous* les fichiers dans l’ordre, ce qui impose deux tableaux séparés non enseignés en Ch. 1.

4. **`lx-c2-e3` — Liens symboliques simulés (`server/exercises/b1-linux.js:269-340`)**
   - **Starter** : `declare -A liens ... declare -A fichiers ...`
   - **Problèmes (Préparation, Piège `-n`, Rendu)** : Exige dès le Ch. 2 (`n3`) les tableaux associatifs `declare -A` (jamais expliqués dans le cours), une détection de cycles sur une chaîne de 101 liens (`tests[4..5]`), et l’usage de `printf '%s\n'` car `tests[0]` passe un fichier nommé `-n` (piégeant `echo "$cur"`). `hints[0]` affiche `` liens[${entree}] `` avec backticks bruts.

5. **`lx-c3-e2` — find par taille (`server/exercises/b1-linux.js:419-500`)**
   - **Brief** : `...après conversion, les tailles et le seuil ne dépassent pas 9223372036854775807 octets...`
   - **Tests** : `tests[4..6]` testent `08K`, `0008`, `9007199254740991K` (`2^63 - 1024`).
   - **Problèmes (Difficulté excessive `n2`)** : Demande en milieu de semestre (avant même le chapitre Bash !) un tri décroissant stable à la main, la conversion `10#$n` contre l’octal Bash (`08`/`09`), et la gestion de bornes 64 bits exactes.

6. **`lx-c6-e2` & `lx-c6-e3` — Hors-sujet, coquille et `takeaway` incohérents (`server/exercises/b1-linux.js:1030-1151`)**
   - `lx-c6-e3` (*Rapport de parc*) porte sur un parc automobile (`TOYOTA HYBRIDE 20000000`, `MB DIESEL 6000000`, `BMW ESSENCE 50000000`), sans aucun lien thématique avec Linux ou l’administration système.
   - Son starter comporte la coquille `# À complémenter : afficher le rapport.` (`L1095`).
   - Les `takeaway` de `lx-c6-e2` (`while IFS= read -r ligne`) et `lx-c6-e3` (`IFS=";" read -r`) décrivent un format CSV/boucle `while` inexistant dans ces deux exercices (tous deux utilisent `read -r n` + `for ((i=0; i<n; i++))` et des séparateurs espaces).

---
