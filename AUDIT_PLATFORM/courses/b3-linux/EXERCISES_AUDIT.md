# Audit du cours : `b3-linux` — Linux Avancé B3 (B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/b3-linux/chapitre1.js` à `chapitre6.js`)

| ID | Ch. | Niv. | Langage | Titre | Tests | Exécution `/bin/bash` local | Exécution API sans Piston | Starter vide | Anomalies détectées |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| `lx3-c1-e1` | 1 | `n1` | `shell` | Parseur et auditeur de métriques de processus (/proc/[pid]/stat) | 6 | PASS (6/6) | **FAIL (503)** | Rejeté (0/6) | Test 4 réordonne les champs et ajoute des guillemets `comm="worker x"`, forçant un parseur `awk` complexe en `n1` |
| `lx3-c1-e2` | 1 | `n2` | `shell` | Analyseur de cartographie de mémoire virtuelle (/proc/[pid]/maps) | 6 | PASS (6/6) | **FAIL (503)** | Rejeté (0/6) | **Hint 1 en syntaxe Python** : *« Convertir les adresses hexadécimales en entiers avec `int(val, 16)` »* |
| `lx3-c1-e3` | 1 | `n3` | `shell` | Décodeur et profileur d’appels système (strace tracer) | 4 | PASS (4/4) | **FAIL (503)** | Rejeté (0/4) | RAS sur la logique |
| `lx3-c2-e1` | 2 | `n1` | `shell` | Validateur d’unité de service Systemd ([Unit], [Service], [Install]) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | Parseur de lignes `SERVICE_DEF` avec guillemets et espaces |
| `lx3-c2-e2` | 2 | `n2` | `shell` | Résolveur de dépendances et détection de cycles Systemd | 4 | PASS (4/4) | **FAIL (503)** | Rejeté (0/4) | **Hint 1 en syntaxe Python** : *« Stocker l’association `{nom: requires}` dans un dictionnaire »* |
| `lx3-c2-e3` | 2 | `n3` | `shell` | Parseur et filtreur d’événements Systemd Journald | 4 | PASS (4/4) | **FAIL (503)** | Rejeté (0/4) | RAS sur la logique |
| `lx3-c3-e1` | 3 | `n1` | `shell` | Calculateur d’allocation LVM Physical Extents (PE) et dimensionnement VG | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | **Brief + Hint 2 en syntaxe Python** : utilise l'opérateur `//` (`(total_pv_gb * 1024) // pe_size_mb`, `(A + B - 1) // B`), invalide en Bash/awk ! |
| `lx3-c3-e2` | 3 | `n2` | `shell` | Simulateur d’état et de résilience de grappe RAID mdadm | 6 | PASS (6/6) | **FAIL (503)** | Rejeté (0/6) | RAS sur la logique |
| `lx3-c3-e3` | 3 | `n3` | `shell` | Analyseur de table d’inodes et détection de saturation de système de fichiers | 4 | PASS (4/4) | **FAIL (503)** | Rejeté (0/4) | RAS sur la logique |
| `lx3-c4-e1` | 4 | `n1` | `shell` | Classificateur et auditeur de namespaces Linux par processus | 4 | PASS (4/4) | **FAIL (503)** | Rejeté (0/4) | RAS sur la logique |
| `lx3-c4-e2` | 4 | `n2` | `shell` | Contrôleur de quotas et limites de ressources Cgroups v2 (cpu.max & memory.max) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | **Hint 2 en syntaxe Python** : *« calculer `int(cpu_quota) / int(cpu_period)` »* |
| `lx3-c4-e3` | 4 | `n3` | `shell` | Détecteur de sacrifice OOM Killer et pondération oom_score_adj | 4 | PASS (4/4) | **FAIL (503)** | Rejeté (0/4) | RAS sur la logique |
| `lx3-c5-e1` | 5 | `n1` | `shell` | Validateur de topologie réseau virtuelle (veth pairs & Linux Bridge) | 4 | PASS (4/4) | **FAIL (503)** | Rejeté (0/4) | RAS sur la logique |
| `lx3-c5-e2` | 5 | `n2` | `shell` | Moteur d’évaluation de Policy-Based Routing (ip rule & multi-tables) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | Tri stable par priorité numérique `prio` en Bash/awk |
| `lx3-c5-e3` | 5 | `n3` | `shell` | Parseur et simulateur de résolution NSSwitch (/etc/nsswitch.conf) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | **Hint 1 en syntaxe Python** : *« Découper la chaîne order avec `split(",")` »* |
| `lx3-c6-e1` | 6 | `n1` | `shell` | Auditeur de paramètres de durcissement du noyau (/etc/sysctl.conf) | 5 | PASS (5/5) | **FAIL (503)** | Rejeté (0/5) | RAS sur la logique |
| `lx3-c6-e2` | 6 | `n2` | `shell` | Évaluateur de chaîne de modules d’authentification PAM (required vs sufficient) | 4 | PASS (4/4) | **FAIL (503)** | Rejeté (0/4) | Hint 1 vestige Python : *« Gérer deux variables d’état : `has_failed` (booléen) et `final_granted` (booléen) »* |
| `lx3-c6-e3` | 6 | `n3` | `shell` | Parseur de journaux d’audit Linux auditd et détection d’élévation de privilèges | 4 | PASS (4/4) | **FAIL (503)** | Rejeté (0/4) | RAS sur la logique |

### Zoom sur les vestiges Python dans les exercices Bash et la complexité du parseur `awk`
1. **Indices et formules Python dans des exercices Bash** :
   - Dans `lx3-c1-e2` (`server/exercises/b3-linux/chapitre1.js:103`), l'indice 1 dit : *« Convertir les adresses hexadécimales en entiers avec `int(val, 16)`. »* Or `int(val, 16)` est une fonction Python ! En Bash, un étudiant qui suit cet indice obtient `syntax error near unexpected token 'val,'`. De plus, le Test 4 de `lx3-c1-e2` envoie une adresse 64 bits `ffffffffff700000` qui dépasse la précision flottante 53 bits de `awk` standard et oblige la solution officielle (`chapitre1.js:76-100`) à coder une soustraction hexadécimale chiffre par chiffre en `awk` !
   - Dans `lx3-c3-e1` (`server/exercises/b3-linux/chapitre3.js:14,45`), l'énoncé et l'indice 2 écrivent : `total_pe = (total_pv_gb * 1024) // pe_size_mb` et `(A + B - 1) // B`. L'opérateur `//` est la division entière Python ; en arithmétique Bash `$(( ... ))` ou en `awk`, `/` est déjà la division entière (en Bash) ou flottante (en `awk`), et `//` provoque une erreur de syntaxe !
   - Dans `lx3-c4-e2` (`chapitre4.js:90`) et `lx3-c5-e3` (`chapitre5.js:140`), les indices prescrivent `int(cpu_quota) / int(cpu_period)` et `split(",")`.
2. **Piège du parsing `key="value with spaces"` dans les tests cachés** :
   - Dans les 18 exercices, l'exemple visible montre des champs simples séparés par des espaces dans un ordre fixe (`PROC_STAT pid=101 comm=nginx state=S ppid=1 utime=45 stime=15 rss=256`). Mais les tests cachés (ex: Test 4 de `lx3-c1-e1` : `PROC_STAT rss=1 comm="worker x" stime=2 pid=345 state=R utime=7 ppid=1`) **changent l'ordre des clés et introduisent des valeurs entre guillemets contenant des espaces** ! Un étudiant B3 qui utilise `read` ou `awk '{print $2, $3}'` selon l'exemple visible échoue sur le test caché, raison pour laquelle les 18 solutions officielles embarquent toutes un parseur lexical `read_fields()` de 22 lignes en `awk` caractère par caractère !

---
