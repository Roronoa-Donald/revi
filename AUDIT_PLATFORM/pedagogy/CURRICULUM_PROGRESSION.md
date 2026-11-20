# Audit de la Progression Curriculaire et des Prérequis (`pedagogy/CURRICULUM_PROGRESSION.md`)

> [!IMPORTANT]
> **Périmètre audité** : Continuité verticale entre les cycles **Bachelor 1 (24 cours) $\to$ Bachelor 2 (24 cours) $\to$ Bachelor 3 (23 cours)** et progression horizontale intra-cours (du Chapitre 1 au Chapitre 6/10) sur les **71 formations**.
> **Constats consolidés de Niveau 3** : `PED-001`, `PED-002`, `PED-003`, `PED-007`, `EXO-009`, `SRC-001`, `SRC-005`, `SRC-032`.

---

## 1. Ruptures Verticales de Progression entre Bachelor 1, Bachelor 2 et Bachelor 3 (`PED-001`, `PED-002`, `PED-003`)

L'analyse croisée des programmes de B1, B2 et B3 par filière disciplinaire met en évidence cinq ruptures majeures de trajectoire curriculaire :

### 1.1 Filière Algorithmique & Programmation (`b1-algo` $\leftrightarrow$ `b3-algo`, `b1-python` $\to$ `b1-projet`, `b1-c-cpp` $\to$ `csharp`)

```mermaid
flowchart LR
    subgraph B1["Bachelor 1"]
        B1Py["b1-python (8 ch.)<br/>Procédural pur<br/>0 class, 0 tkinter, 0 psycopg2"]
        B1Proj["b1-projet (6 ch.)<br/>Exige POO class + Tkinter (48 occ.)<br/>+ PostgreSQL psycopg2 (43 occ.)"]
        B1Algo["b1-algo (10 ch.)<br/>Ch.1-5 : bases B1<br/>Ch.6-10 : greffe d'ALGO_B3.pdf<br/>(Tris, Récursivité, Pointeurs/Listes)"]
        B1CCpp["b1-c-cpp (8 ch.)<br/>Ch.6 Pointeurs : 0 malloc/free<br/>Ch.8 C++ : saute à class/vector/new"]
    end
    subgraph B2["Bachelor 2"]
        B2CS["csharp (6 ch.)<br/>Ch.1 attaque par CLR/JIT/CIL/boxing<br/>Exos : 16/18 parseurs STDIN sans POO"]
    end
    subgraph B3["Bachelor 3"]
        B3Algo["b3-algo (6 ch.)<br/>Privé de ses Listes/Piles/Files (Ch.6 PDF)<br/>et des 8 TD de M. Ajavon<br/>Remplacé par Dijkstra/Prog. Dynamique"]
    end
    B1Py -.->|"Rupture de prérequis (PED-001)"| B1Proj
    B1Algo -.->|"Inversion B1 ↔ B3 (SRC-005 / SRC-032)"| B3Algo
    B1CCpp -.->|"Chaînon manquant POO / mémoire"| B2CS
```

1. **Inversion de programme entre `b1-algo` et `b3-algo` (`PED-001`, `SRC-005`, `SRC-032` — CRITIQUE, CONFIRMÉ)** :
   - Les 11 PDFs officiels de `cours B1 IT/Algorithmique/` s'arrêtent aux boucles élémentaires (`POUR`, `TANT QUE`, `RÉPÉTER`) en Pascal/pseudo-code. Or les **Chapitres 6 à 10 de `b1-algo`** (Tableaux, Tris par sélection/insertion/bulles, Procédures `Passage par référence`, Récursivité, Pointeurs et Listes chaînées) ont été directement greffés depuis le support de 3e année **`ALGO_B3.pdf`** !
   - Inversement, le cours **`b3-algo`** a été amputé du Chapitre 6 d'`ALGO_B3.pdf` (*Listes chaînées, Piles, Files*), des tris classiques (Ch.4) et des 8 TD de M. Ajavon (`TD1..8.pdf`), remplacés par des algorithmes de graphes (BFS/DFS/Dijkstra) et de programmation dynamique absents des supports de l'école.
2. **Saut brutal de `b1-python` vers `b1-projet` (`PED-001`, `SRC-001` — CRITIQUE, CONFIRMÉ)** :
   - Le cours `b1-python` (8 chapitres) est strictement procédural : il comporte **`0` occurrence** des mots `class`, `tkinter` ou `psycopg2`.
   - Pourtant, le cours `b1-projet` (du même niveau B1) impose dès ses premiers chapitres la programmation orientée objet (`class`), l'interface graphique **`tkinter` (`48` occurrences)** et le connecteur PostgreSQL **`psycopg2` (`43` occurrences)**, parce qu'il a été généré à partir d'un fichier intrus (`b1/tutoriel_projet.pdf`) au lieu du support officiel de monitoring réseau (`Proje/CDP_COURS_PROJET TUTEURE 2 - CONCEP APP MONITORING .pdf`).
3. **Chaînons manquants en C/C++ et C# (`PED-001`, `SRC-010` — ÉLEVÉE, CONFIRMÉ)** :
   - Dans `b1-c-cpp`, le Chapitre 6 sur les pointeurs omet totalement l'allocation dynamique (`malloc`, `calloc`, `realloc`, `free` = `0` occurrence alors qu'elle occupe un chapitre entier de `Cours C.pdf`), puis le Chapitre 8 parachute `class Rectangle`, `std::vector` (16 occ.) et `new` (3 occ.) alors que le support `Chap_1_Notions_de_base C++.pdf` s'arrête à `cout << "BONJOUR"`.
   - En B2, `csharp` démarre son Chapitre 1 par l'architecture interne du runtime `.NET` (CLR, compilation JIT, code intermédiaire CIL, pile vs tas, boxing/unboxing) avant même d'avoir enseigné la syntaxe d'une classe C#.

### 1.2 Filière Systèmes, Virtualisation et Bases de Données (`PED-002`, `PED-003` — ÉLEVÉE / MOYENNE, CONFIRMÉ)

1. **Redondance non articulée entre `b1-linux` et `linux` B2 (`PED-002`)** : Les Chapitres 1 à 4 de `linux` B2 ré-enseignent l'arborescence FHS, `ls`/`cd`/`cp`, `chmod`/`chown`, `/etc/passwd` et les redirections déjà couverts en `b1-linux`, sans s'appuyer sur les acquis de B1.
2. **Discontinuité radicale de la filière Virtualisation (`b1-virtualisation` $\to$ `admin-vm` $\to$ `b3-virtualisation`)** :
   - En B1, `b1-virtualisation` repose sur le conte allégorique *« Le serveur fainéant et les machines ambitieuses »* (fidèle au PDF B1, mais dont `exercices/exercices.html` exige soudain Proxmox/vMotion/iSCSI).
   - En B2, `admin-vm` enseigne théoriquement Linux/KVM/Proxmox VE et VMware vSphere, mais évalue 100 % de ses 18 exercices en **PowerShell (Hyper-V)** (`SRC-003`).
   - En B3, `b3-virtualisation` bascule en mode texte `analyse` pur sans aucune commande exécutable (`SRC-028`).
3. **Incohérence de dialecte SGBD sur la filière SQL (`b1-sql` $\to$ `sql` B2 $\to$ `b3-sql`) (`PED-003`, `SRC-014`, `SRC-026`)** :
   - `b1-sql` enseigne le dialecte **MySQL** (`CREATE USER`, `GRANT`, `REVOKE` au Ch.6) sur un simulateur **SQLite (`sql.js`)** où ces instructions échouent.
   - `b3-sql` enseigne l'administration DBA **PostgreSQL 16** (MVCC `xmin`/`xmax`, `GIN`/`BRIN`, `VACUUM`), mais ses 18 exercices s'exécutent sous **SQLite** (`pragma_index_info`) et omettent les Chapitres 5 (Structures de données en C) et 6 (JPA/Hibernate/PDO/MVC) annoncés au sommaire du support officiel `Part 1.pdf`.

---

## 2. Inversions Chronologiques Intra-Cours : Notions Évaluées Avant le Chapitre qui les Enseigne (`PED-007`, `EXO-009` — CRITIQUE, CONFIRMÉ)

À l'intérieur d'un même cours, l'audit chapitre par chapitre démontre que de nombreux exercices évaluent au Chapitre $k$ une notion qui n'est introduite qu'au Chapitre $k+2$ ou $k+3$ :

| Cours (`slug`) | Chapitre de l'exercice | Exercice(s) | Notion exigée par l'exercice | Chapitre où la notion est réellement enseignée |
|---|---|---|---|---|
| **`b1-linux`** | Chapitre 2 | `lx-c2-e3` | Tableaux associatifs Bash `declare -A` | **Jamais enseigné** dans les 6 chapitres (`0` occ.). |
| **`b1-linux`** | Chapitre 3 | `lx-c3-e3` | Format à 7 champs de `/etc/passwd` (`cut -d: -f1,7`) | **Chapitre 5** (*Utilisateurs et groupes*). |
| **`b1-linux`** | Chapitre 4 | `lx-c4-e1`, `lx-c4-e2`, `lx-c4-e3` | Permissions octales `chmod` (`755`, `644`, `rwx`) | **Chapitre 6** (`server/content/b1-linux/chapitres-4-6.js:409`). |
| **`b1-ccna1`** | Chapitre 1 | `cc-c1-e2` | Câblage droit vs croisé et `Auto-MDI/MDI-X` | **Chapitre 3** (*Couche physique et câblage*). |
| **`b1-algebre`** | Chapitre 4 | `al-c4-e1..e3` | Déterminant $3\times 3$ (`det3`, règle de Sarrus) | **Chapitre 6** (*Déterminants et inversion*). |
| **`b1-prog-web`** | Chapitre 1 à 5 | `web-c1-e1` à `web-c5-e3` | Programmation JavaScript Node.js (`fs.readFileSync(0)`, boucles, tableaux, regex) | **Chapitre 6** (les Ch.1–3 enseignent HTML5 et les Ch.4–5 CSS3 sans une ligne de JS !). |
| **`b3-cryptographie`** | Chapitre 1 | `cr3-c1-e1` | Calcul d'inverse modulaire (algorithme d'Euclide étendu) | **Chapitre 4** (*Arithmétique modulaire et RSA*). |
| **`b3-supervision`** | Chapitre 3 | `sup3-c3-e2` | Seuil d'hystérésis anti-flapping (`clear_threshold`) | **Chapitre 6** (*Alerting avancé et SRE*). |
| **`b3-devops`** | Chapitre 1 | `do3-c1-e2` | Métriques DORA et post-mortem d'incident | **Chapitre 6** (*Observabilité et DORA*). |

---

## 3. Synthèse des Constats Validés (`CURRICULUM_PROGRESSION`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`PED-001`** | `PED-E01` | Ruptures de prérequis B1$\to$B2$\to$B3 (`b1-python` $\to$ `b1-projet` Tkinter/psycopg2, greffe B3 dans `b1-algo` Ch.6–10, `b1-c-cpp` Ch.6 sans `malloc`, `csharp` Ch.1 CLR/JIT) | **CRITIQUE** | **CONFIRMÉ** | `server/content/{b1-projet,csharp}`, `b1-algo/chapitres/chapitre6..10.html` |
| **`PED-007`** | `PED-E07` | Inversions chronologiques intra-cours : notions évaluées 2 à 5 chapitres avant leur introduction (`b1-linux` Ch.4 vs Ch.6, `b1-prog-web` JS dès Ch.1, `b3-cryptographie` Ch.1 vs Ch.4) | **CRITIQUE** | **CONFIRMÉ** | `server/exercises/{b1-linux,b1-prog-web,b3-cryptographie,b3-supervision}` |
| **`EXO-009`** | `EXO-E09` | Désalignement thématique entre les exercices et leur chapitre de rattachement (`b1-ccna1`, `b1-cyber`, `b1-git`, `b3-devops`, `b3-virtualisation`) | **ÉLEVÉE** | **CONFIRMÉ** | `server/exercises/{b1-ccna1,b1-cyber,b1-git,b3-devops}` |
| **`PED-002`** | `PED-E02` | Redondances inter-niveaux non assumées (`b1-linux` $\leftrightarrow$ `linux` B2) et discontinuité de la filière Virtualisation | **ÉLEVÉE** | **CONFIRMÉ** | `server/content/{b1-linux,linux,b1-virtualisation,admin-vm,b3-virtualisation}` |
| **`PED-003`** | `PED-E03` | Hétérogénéité de dialecte SGBD sur la filière SQL (MySQL/PostgreSQL enseignés vs SQLite exécuté) et absence de parcours B1/B3 dans `epreuves/` | **MOYENNE** | **CONFIRMÉ** | `server/content/{b1-sql,sql,b3-sql}`, [epreuves/index.html](file:///home/rd/Desktop/proba/epreuves/index.html) |
