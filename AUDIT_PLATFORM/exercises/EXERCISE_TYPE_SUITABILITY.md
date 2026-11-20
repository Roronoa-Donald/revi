# Audit de la Pertinence des Types d'Exercices et de l'Alignement Langage/Compétence (`exercises/EXERCISE_TYPE_SUITABILITY.md`)

> [!IMPORTANT]
> **Périmètre audité** : Adéquation entre la compétence visée par chaque cours, le type d'exercice choisi (`analyse`, script STDIN/STDOUT, requête SQL, script Shell/PowerShell) et le langage configuré dans [server/exercises/course-config.js](file:///home/rd/Desktop/proba/server/exercises/course-config.js) sur les **69 catalogues**.
> **Constats consolidés de Niveau 3** : `LANG-001` à `LANG-007`, `MON-001`, `SRC-003`, `SRC-028`.

---

## 1. Les Simulacres STDIN/STDOUT : Quand l'Exercice de Code Dénature la Compétence Enseignée (`LANG-001` — CRITIQUE, CONFIRMÉ)

Même dans les cours où les exercices exécutent réellement du code (`javascript`, `python`, `csharp`, `powershell`), l'architecture actuelle du runner ([server/exercises/runner.js](file:///home/rd/Desktop/proba/server/exercises/runner.js)), qui ne sait évaluer un programme qu'en lui injectant du texte sur **`stdin`** et en comparant sa sortie **`stdout`**, a conduit à dénaturer complètement l'objet pédagogique de cinq cours majeurs :

| Cours (`slug`) | Compétence enseignée dans les 6 chapitres | Ce que les 18 exercices demandent réellement à l'étudiant | Incohérence pédagogique majeure |
|---|---|---|---|
| **`react` (B2)** | Composants fonctionnels React 18, syntaxe **JSX** (`className=`), props, état local **`useState`**, effets **`useEffect`**, routage et hooks personnalisés. | **18 scripts Node.js en ligne de commande** commençant par `const fs = require('fs'); const input = fs.readFileSync(0, 'utf8')`, sans **aucun import de React**, **aucun JSX**, **aucun hook `useState`/`useEffect`**, et imposant même l'attribut HTML brut **`class=` au lieu de `className=`** dans `rx2-c2-e2` et `rx2-c4-e3` ! | Un étudiant peut valider 100 % des 18 exercices du cours React sans jamais écrire un seul composant React ni une seule ligne de JSX. |
| **`api-rest-flask` (B2)** | Framework Web **Flask** (`@app.route`, `request.get_json()`, `jsonify`, Blueprints, SQLAlchemy, JWT, codes HTTP). | **18 scripts Python CLI (`sys.stdin.read()`)** qui parsent des chaînes de caractères `GET /users` avec `.split()` et affichent du texte sur `stdout`, avec **`0` occurrence de `import flask`** sur les 18 exercices ! | L'étudiant n'écrit aucune route Flask, n'instancie jamais `Flask(__name__)` et ne manipule aucun objet HTTP. |
| **`csharp` (B2)** | Programmation Orientée Objet en **C# / .NET** (classes, propriétés auto-implémentées, encapsulation, héritage, polymorphisme, interfaces, `LINQ`, `async/await`). | **16 exercices sur 18** sont des parseurs procéduraux monolithiques dans `static void Main()` lisant `Console.In.ReadToEnd()` (culminant avec `csb2-c1-e2` dont la solution fait **144 lignes / 5 511 caractères** de `switch/case` procédural sans une seule classe métier !). | L'étudiant fait du parsing de chaînes type concours d'algorithmique au lieu de concevoir des classes et interfaces C#. |
| **`b1-prog-web` (B1)** | **Chapitres 1 à 3 : HTML5** sémantique, formulaires, tableaux. **Chapitres 4 à 5 : CSS3**, Flexbox, Grid, Media Queries. **Chapitre 6 : Initiation JS DOM**. | Dès le **Chapitre 1 (HTML5)** et jusqu'au Chapitre 5 (CSS3), les **15 premiers exercices** imposent d'écrire des programmes **JavaScript Node.js (`fs.readFileSync(0, 'utf8')`)** qui génèrent ou parsent des chaînes HTML/CSS en console ! | Un débutant B1 qui apprend sa première balise `<p>` au Chapitre 1 doit programmer un script Node.js utilisant `fs.readFileSync(0)`, `.split('\n')` et des expressions régulières alors que JavaScript n'est introduit qu'au Chapitre 6 (`PED-007`). |
| **`rd_winserver` (B2)** | Administration Windows Server 2016/2022 (AD DS, GPO, DNS, DHCP, FSRM, WSUS). | Les 18 exercices PowerShell utilisent `[Console]::In.ReadLine()` pour parser du texte, alors que le Chapitre 1 enseigne `[Console]::ReadLine()` (incompatible avec la redirection de flux du runner). | L'étudiant débogue des subtilités de flux `.NET` (`[Console]::In`) au lieu d'écrire de vraies cmdlets Active Directory (`New-ADUser`, `New-GPO`). |

---

## 2. La Double Rupture Langage / Domaine de `admin-vm` et `b3-linux` (`LANG-006`, `SRC-003` — CRITIQUE, CONFIRMÉ)

1. **`admin-vm` (Administration des Machines Virtuelles B2)** :
   - Les 16 supports PDF officiels de M. Elom Mensah (`administration machine virtuel/`) et le corps des chapitres enseignent la virtualisation sous **Linux Debian / KVM / Proxmox VE (`qm`, `pct`, `pvesm`, `vzdump`, Proxmox Backup Server)**.
   - Or, les **18 exercices du catalogue [server/exercises/admin-vm.js](file:///home/rd/Desktop/proba/server/exercises/admin-vm.js)** sont intégralement programmés et évalués en **PowerShell (`language: "powershell"`)** !
2. **`b3-linux` (Administration Linux Avancée B3)** :
   - La page d'accueil ([server/content/b3-linux.js:42](file:///home/rd/Desktop/proba/server/content/b3-linux.js#L42)) promet à l'apprenant des exercices en **Python 3** ;
   - Le catalogue [server/exercises/b3-linux/](file:///home/rd/Desktop/proba/server/exercises/b3-linux/) exécute en réalité les 18 exercices en **Bash (`language: "shell"`)** (avec le piège `input_data="$(cat)"` dans les 18 starters) ;
   - Et les indices (`hints`) du Chapitre 3 ([server/exercises/b3-linux/chapitre3.js:11-15](file:///home/rd/Desktop/proba/server/exercises/b3-linux/chapitre3.js#L11-L15)) donnent des instructions en **Python (`//` et `int(val, 16)`)** !

---

## 3. Le Déséquilibre d'Allocation des Moteurs en Bachelor 3 : `82,6 %` en Mode Textuel `analyse` (`LANG-007`, `SRC-028` — ÉLEVÉE / CRITIQUE, CONFIRMÉ)

La proportion d'exercices dépourvus de toute exécution technique atteint son maximum en **3e année de Bachelor (B3)** :

| Niveau | Nombre de cours avec exercices | Cours en mode `analyse` (texte inerte) | Cours avec exécution de code (`sql`, `algo`, `python`, `shell`, etc.) | % d'exercices en mode `analyse` |
|---|---:|---:|---:|---:|
| **Bachelor 1 (`B1`)** | 24 | 16 (66,7 %) | **8** (`b1-python`, `b1-c-cpp`, `b1-algo`, `b1-php`, `b1-prog-web`, `b1-linux`, `b1-git`, `b1-sql`) | **63,2 %** (`288 / 456`) |
| **Bachelor 2 (`B2`)** | 22 | 12 (54,5 %) | **10** (`linux`, `php`, `rd_java`, `rd_winserver`, `admin-vm`, `react`, `api-rest-flask`, `sql`, `csharp`, `docker`) | **54,8 %** (`218 / 398`) |
| **Bachelor 3 (`B3`)** | 23 | **19 (82,6 %)** | **Seulement 4 / 23** (`b3-algo`, `b3-linux`, `b3-github`, `b3-sql`) | **82,6 %** (`342 / 414`) |

En Bachelor 3, des cours hautement techniques comme **`b3-devops`**, **`b3-cloud-aws`**, **`b3-cloud-azure`**, **`b3-google-cloud`**, **`b3-cryptographie`**, **`b3-hacking`**, **`b3-firewall`**, **`b3-pfsense`**, **`b3-supervision`**, **`b3-windows-server`**, **`b3-virtualisation`**, **`b3-reseau-lan`** et **`b3-voip`** sont intégralement réduits à du remplissage de texte `analyse`, alors même que leurs supports officiels dans `COURS_B3/` reposent sur des TP pratiques (OpenSSL CLI, Nagios/Prometheus, pfSense, Active Directory, SPSS/Excel).

---

## 4. Synthèse des Constats Validés (`EXERCISE_TYPE_SUITABILITY`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`LANG-001`** | `PED-E08` | Simulacres STDIN dénaturant la compétence en `react` (Node CLI sans JSX, `class=`), `api-rest-flask` (sans Flask), `csharp` (sans POO), `b1-prog-web` (Node dès Ch.1 HTML) | **CRITIQUE** | **CONFIRMÉ** | `server/exercises/{react,api-rest-flask,csharp,b1-prog-web}` |
| **`LANG-002`** | `PED-E16` / `EXO-E11` / `REV-P2-03` | Promesses mensongères de code exécutable/Python sur **41/47 cours `analyse`** (`24` `index.html`, `18` `atelier.html`), **3 cours `shell`** et **1 cours `algo`** | **CRITIQUE** | **CONFIRMÉ** | `server/content/*` |
| **`LANG-005`** | `EXO-E16` | **336 exercices de code serveur (`80,0 %` des 420 labs de code)** en échec **HTTP 503** sans Piston/Oanor | **CRITIQUE** | **CONFIRMÉ** | [server/services/execution/index.js:100-108](file:///home/rd/Desktop/proba/server/services/execution/index.js#L100-L108) |
| **`LANG-006`** | `EXO-E18` | Double rupture langage/domaine dans `admin-vm` (cours Proxmox/Linux $\to$ 18 exos PowerShell) et `b3-linux` (promesse Python $\to$ exos Bash $\to$ hints Python) | **CRITIQUE** | **CONFIRMÉ** | [server/exercises/admin-vm.js](file:///home/rd/Desktop/proba/server/exercises/admin-vm.js), [server/exercises/b3-linux/chapitre3.js:11-15](file:///home/rd/Desktop/proba/server/exercises/b3-linux/chapitre3.js#L11-L15) |
| **`SRC-028`** | `SRC-E54` | Substitution des TP outils/Cloud/Sécurité de B3 par 342 exercices textuels `analyse` et fausses commandes CLI dans `data-stdin` | **CRITIQUE** | **CONFIRMÉ** | `server/exercises/b3-*`, `b3-*/atelier.html` |
| **`LANG-007`** | `EXO-E20` | Déséquilibre d'allocation en Bachelor 3 : **19 cours sur 23 (82,6 %)** cantonnés au mode textuel `analyse` | **ÉLEVÉE** | **CONFIRMÉ** | [server/exercises/course-config.js](file:///home/rd/Desktop/proba/server/exercises/course-config.js) |
