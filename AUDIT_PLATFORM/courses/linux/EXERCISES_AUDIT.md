# Audit du cours : linux — Administration Linux B2 (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/linux.js`)

> Remarque globale : **aucun** des 18 exercices n’exécute une commande système Linux réelle (`ls`, `find`, `chmod`, `useradd`, `ip`, `ssh`, `systemctl`, `ps`, `crontab`) ni n’interroge un environnement système simulé : **tous les 18 sont des filtres de texte Bash sur `STDIN`/`STDOUT`** simulant des données système. De plus, **sans `PISTON_URL` / `OANOR_API_KEY`, aucun ne s’exécute sur la plateforme** (erreur 503).

| ID | Chap | Niv | Enseigné avant ? | Clarté énoncé | Format attendu explicite | Starter cohérent | Indices sans fuite / registre | Exemple réaliste | Tests pertinents (cas limites) | Alignement B2 | Exécution locale (`bash`) |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `lx2-c1-e1` | 1 | n1 | **Partiel** (`read`/`for` pas vus en Ch1) | Oui | Oui (`chemin : absolu/relatif` + `absolus : k`) | Oui | Contient impératif sing. (`boucle`) | Oui (`2\n/etc/hosts\nnotes.txt`) | 3 tests (abs/rel, sans `n=0`) | **Non (B1)** | OK (3/3) |
| `lx2-c1-e2` | 1 | n1 | **Partiel** (`read`/`for`/`case` non vus en Ch1) | Oui | Oui (3 lignes `fichiers/repertoires/liens : k`) | Oui | OK (`affiche` implicite) | Oui | 3 tests (`n=3,4`, 0 lien) | **Non (B1)** | OK (3/3) |
| `lx2-c1-e3` | 1 | n1 | **Partiel** (`case` `*/)`) non vu en Ch1 | Oui | Oui (un chemin joint par ligne) | Oui | OK | Oui | 3 tests (avec/sans `/` final) | **Non (B1)** | OK (3/3) |
| `lx2-c2-e1` | 2 | n2 | **Partiel** (`for`/`case` pas encore vus) | Oui | Oui | Oui | OK | Oui | 3 tests (cp seul et mixte) | **Non (B1)** | OK (3/3) |
| `lx2-c2-e2` | 2 | n2 | **Partiel** (`case *.sh` non vu avant Ch5) | Oui | Oui | Oui | Impératif sing. (`affiche`, `boucle`) | Oui | 4 tests (0 script, 1 seul) | **Non (B1)** | OK (4/4) |
| `lx2-c2-e3` | 2 | n2 | **Partiel** (boucle non vue avant Ch5) | Oui | Oui (`erreurs : k`) | Oui | OK | Oui | 3 tests (0 erreur, multiple) | **Non (B1)** | OK (3/3) |
| `lx2-c3-e1` | 3 | n2 | **Non** (`cut -c`, `printf '%s'` jamais enseignés) | Oui | Oui (`permission : XXX`) | Oui | **Tutoiement** (`ajoute` x3) | Oui | 3 tests (644, 700, 640, 777, 400, 664, 750) | **Non (B1/algo)** | OK (3/3) |
| `lx2-c3-e2` | 3 | n3 | **Non** (`cut -c`, `printf '%s'` jamais enseignés) | Oui | Oui (`droit : oui/non`) | Oui | OK | Oui | 3 tests (lire/écrire/exécuter) | **Non (B1/algo)** | OK (3/3) |
| `lx2-c3-e3` | 3 | n3 | **Partiel** (`case "$u:$g"` non enseigné) | **Non** (annuaire codé en dur non fourni dans l’entrée) | Oui (`u : membre/non membre`) | Oui | OK | Oui | **Faible** : teste uniquement 3 comptes hardcodés (`rd`, `sam`, `ada`) | **Non (artificiel)** | OK (3/3) |
| `lx2-c4-e1` | 4 | n2 | **Non** (`awk -F'.'`, regex, `printf` jamais enseignés) | Oui | Oui (`ip : valide/invalide`) | Oui | OK | Oui | 3 tests (300, 3 octets, 5 octets, trailing `.`) | **Partiel** (validation IP utile mais outil `awk` absent du cours) | OK (3/3) |
| `lx2-c4-e2` | 4 | n2 | **Partiel** (globs `172.1[6-9].*` jamais enseignés) | Oui | Oui (`ip : privee/publique`) | Oui | OK | Oui | 4 tests (bornes `172.15`, `172.16`, `172.31`, `172.32`) | **Partiel** (notion réseau B1/B2, pas de `nmcli`/`ip`) | OK (4/4) |
| `lx2-c4-e3` | 4 | n3 | **Non** (`cut -d@ -f2` jamais enseigné) | Oui | Oui (`utilisateur@hote : valide/invalide`) | Oui | OK | Oui | 3 tests (manque `@`, vide avant/après `@`, port) | **Non** (parsing trivial de `@`) | OK (3/3) |
| `lx2-c5-e1` | 5 | n2 | Oui (`read -r`, `for`, `$(( ))`) | Oui | Oui (`somme : X`) | Oui | Impératif sing. (`affiche`, `boucle`) | Oui | 3 tests (positifs et négatifs) | **Non (algo B1)** | OK (3/3) |
| `lx2-c5-e2` | 5 | n2 | Oui (`for`, `if`, `-gt`) | Oui | Oui (`max : X`) | Oui | Impératif sing. (`affiche`, `remplace`) | Oui | 5 tests (dont négatifs `-7`, `-9 -2 -5`) | **Non (algo B1)** | OK (5/5) |
| `lx2-c5-e3` | 5 | n2 | Oui (`if`, `-ge`) | Oui | Oui (`nom : gros/petit` + `gros : k`) | Oui | OK | Oui | 3 tests (bornes `1023`, `1024`, `1025`) | **Non (algo B1)** | OK (3/3) |
| `lx2-c6-e1` | 6 | n2 | Oui (`case`, états systemd) | Oui | Oui | Oui | OK | Oui | 3 tests (active/inactive/failed) | **Faible** (simule `systemctl` par `case`) | OK (3/3) |
| `lx2-c6-e2` | 6 | n2 | Oui (`case`, états processus) | Oui | Oui | Oui | OK | Oui | 3 tests (running/sleeping/zombie) | **Faible** (simule `ps` par `case`) | OK (3/3) |
| `lx2-c6-e3` | 6 | n3 | Oui (`if`, `-lt`, `cron` matin/aprem) | Oui | Oui | Oui | OK | Oui | 3 tests (bornes `11 59`, `12 0`) | **Faible** (comparaison `< 12` triviale) | OK (3/3) |

### Critique détaillée des exercices les plus problématiques
1. **`lx2-c3-e1` (`server/exercises/linux.js:304-350`) et `lx2-c3-e2` (`L351-395`)** :
   - `brief` (`lx2-c3-e1`) : demande de convertir des permissions `rw-r--r--` en octal. Or la solution officielle (`L338`) écrit `trio=$(printf '%s' "$perm" | cut -c"$pos-$((pos + 2))")`, utilisant **`printf` et `cut -c`** — deux commandes **totalement absentes** du cours (`chapitres-1-3.js`, `chapitres-4-6.js`) et de `formules.html` ! En outre, `hints` (`L314-316`) tutoient l’étudiant (`ajoute` x3).
2. **`lx2-c3-e3` (`server/exercises/linux.js:396-447`)** :
   - Demande de vérifier si `utilisateur groupe` appartient à l’annuaire (`rd` → `it`, `sam` → `dev`, `ada` → `admin`), mais les couples de référence sont **codés en dur dans l’énoncé** et la solution est un `case "$u:$g" in rd:it|sam:dev|ada:admin)` — aucun lien avec `id`, `groups`, `/etc/group` ou un annuaire lu en entrée.
3. **`lx2-c4-e1` (`server/exercises/linux.js:448-485`)** :
   - Demande de valider une adresse IPv4. La solution (`L479`) emploie un one-liner **`awk -F'.'`** avec expression régulière `!/^[0-9]+$/`. **`awk` n’est enseigné nulle part dans le cours.** Un étudiant qui n’a lu que ce cours ne dispose pas de l’outil attendu pour résoudre l’exercice proprement en Bash (sauf à réinventer avec `IFS='.' read -r -a`, également non enseigné !).
4. **`lx2-c4-e2` (`server/exercises/linux.js:486-528`) & `lx2-c4-e3` (`L529-576`)** :
   - `lx2-c4-e2` s’appuie sur un motif `172.1[6-9].*|172.2[0-9].*|172.3[01].*` (classes de caractères glob jamais montrées dans le cours). `lx2-c4-e3` utilise `cut -d@ -f2` (`L560`), non enseigné.
5. **`lx2-c5-e1`, `lx2-c5-e2`, `lx2-c5-e3` (`server/exercises/linux.js:577-711`)** :
   - Purs exercices de niveau **B1 algorithmique** (calculer la somme de $n$ entiers, trouver le max d’une série, compter des entiers $\ge 1024$). Aucun lien réel avec l’administration système B2.

### Audit de `atelier.html` et `exercices/exercices.html` (`server/content/linux/pages.js`)
- **`atelier.html` (`pages.js:158-246`)** :
  - **Incohérence factuelle manifeste à `pages.js:205`** : `<p class="lab__note">Sept lignes attendues : déplie « Entrée du programme » et saisis-les avant d’exécuter.</p>` alors que l’échantillon juste au-dessus (`L196-199`) contient **4 lignes** (`3`, `ssh active`, `nginx failed`, `mysql inactive`) ! De plus, tutoiement (`déplie`, `saisis-les`, et `ajoute un décompte` à `L190`).
  - L’encart technique (`L221-226`) signale honnêtement l’exécution distante et son quota, mais sans Piston/Oanor tout clic retourne 503.
- **`exercices/exercices.html` (`pages.js:520-758`)** :
  - **Échauffement item 1 (`pages.js:539` vs `L546`)** : l’énoncé demande `Affichez « Administration Linux » puis la valeur lue sur l’entrée`, tandis que le corrigé écrit `echo "Salut, $nom"` (chaîne `"Salut, "` non demandée dans l’énoncé) ; et le registre oscille entre `Affichez` (vouvoiement) et `Lit` (3e personne) aux lignes 539–542.
  - **Application item 4 (`L572` & `L604`)** : réutilise `printf` + `awk -F.` non enseignés.
  - **Raisonnement item 1–3 (`L611-663`)** : les corrigés utilisent `declare -A liens`, `declare -A effectifs`, `logins=()`, `${!logins[@]}` (tableaux indexés et associatifs Bash) et `elif` (`L642`) — **tous absents des 6 chapitres et du mémo**.
  - **Raisonnement item 4 (`L614` & `L664-670`) — Énoncé/corrigé incohérent** : demande `Convertit une chaîne complète de dix caractères (type + droits) en ligne « nom : -drwxr-x--- ».` (note : `-drwxr-x---` fait **11** caractères !), et le corrigé se borne à couper le 1er caractère et le reste (`type="${droits:0:1}"`, `reste="${droits:1}"`) puis réimprimer `"$nom : $type$reste"`, **sans effectuer aucune conversion**.
  - **Projet intégrateur (`L686` & `L728`)** : indique `le caractère 8 (autres, écriture) vaut w` — confusion entre indice 0-based Bash `${droits:8:1}` et 9e position humaine d’une chaîne de 9 caractères `rwxrwxrwx`.
  - **Contradiction méthodologique** : `L690` exige `pas de tableaux associatifs pour les effectifs`, alors que `L709` utilise un tableau indexé `rep_noms=()` (également jamais enseigné dans le cours).

---
