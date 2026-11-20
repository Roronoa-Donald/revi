# Plan de Refonte Pédagogique et Curriculaire (`recommendations/PEDAGOGICAL_REDESIGN.md`)

> [!IMPORTANT]
> **Objectif** : Spécifier les transformations pédagogiques, scientifiques et éditoriales concrètes à appliquer en Phase 2 sur les **71 cours** (24 B1, 24 B2, 23 B3) afin de corriger les **23 constats confirmés/partiels du domaine `PED`** et les **38 constats du domaine `SRC`**.

---

## 1. Corrections Immédiates des `11` Erreurs Factuelles Confirmées (`PED-004`)

Chaque erreur factuelle ci-dessous doit être rectifiée à la ligne exacte indiquée avant régénération par `npm run courses` :

| # | Cours (`slug`) | Fichier source exact (`fichier:ligne`) | Contenu erroné actuel | Correction exacte à appliquer en Phase 2 |
|---:|---|---|---|---|
| 1 | **`b1-fr-pro`** | [server/content/b1-fr-pro/chapitres-4-6.js:77-78](file:///home/rd/Desktop/proba/server/content/b1-fr-pro/chapitres-4-6.js#L77-L78) & [server/exercises/b1-fr-pro.js:567-568](file:///home/rd/Desktop/proba/server/exercises/b1-fr-pro.js#L567-L568) (`fr-c4-e1`, `fr-c4-e2`) | Enseigne et impose *« je vous serai gré »* en qualifiant *« saurai gré »* de faute. | Inverser la règle : enseigner que seule la forme ***« je vous saurai gré »*** (verbe *savoir gré* au futur/conditionnel) est correcte, et que *« serai gré »* (verbe *être*) est un barbarisme ; mettre à jour `expected` dans `fr-c4-e1` et `fr-c4-e2`. |
| 2 | **`b1-stats`** | [server/content/b1-stats/chapitres-1-3.js:227-231](file:///home/rd/Desktop/proba/server/content/b1-stats/chapitres-1-3.js#L227-L231) | Effectifs `2, 1, 3, 4` ($N=10$) avec fréquences `0,10 ; 0,05 ; 0,15 ; 0,20` (somme $= 0{,}50$) et `Total : 1,00`. | Corriger les fréquences en **`0,20 ; 0,10 ; 0,30 ; 0,40`** (soit $2/10, 1/10, 3/10, 4/10$, dont la somme vaut effectivement `1,00`). |
| 3 | **`b1-linux`** | [server/content/b1-linux/pages.js:714,723,765](file:///home/rd/Desktop/proba/server/content/b1-linux/pages.js#L714-L765) & [server/exercises/b1-linux.js:702](file:///home/rd/Desktop/proba/server/exercises/b1-linux.js#L702) (`lx-c6-e3`) | Utilise `${droits:8:1}` pour tester le bit `w` (dans `pages.js`) ou le bit `x` des autres (dans `lx-c6-e3`). | Sur une chaîne `-rwxr-xr-x` (indices `0..9`), utiliser **`${droits:8:1}`** pour le bit `w` des autres et **`${droits:9:1}`** pour le bit `x` des autres (et `${droits:5:1}` pour le bit `w` du groupe). |
| 4 | **`linux` (B2)** | [server/content/linux/chapitres-1-3.js:470](file:///home/rd/Desktop/proba/server/content/linux/chapitres-1-3.js#L470) | Écrit `(773 ou ug=rx)`. | Remplacer par **`(550 ou ug=rx,o=)`** (ou `(773 soit u=rwx,g=rwx,o=wx)` selon l'intention du paragraphe). |
| 5 | **`php` (B2)** | [server/content/php/chapitre5.js:87](file:///home/rd/Desktop/proba/server/content/php/chapitre5.js#L87) & [chapitre6.js:90](file:///home/rd/Desktop/proba/server/content/php/chapitre6.js#L90) | Affirme qu'`Exception` est la classe racine unique et écrit `PDO::ERRORMODE_EXCEPTION`. | Enseigner l'interface racine **`Throwable`** (implémentée par `Exception` et `Error` depuis PHP 7) et corriger la constante en **`PDO::ERRMODE_EXCEPTION`**. |
| 6 | **`rd_java` (B2)** | [server/content/rd_java/pages/examens-exercices.js:56](file:///home/rd/Desktop/proba/server/content/rd_java/pages/examens-exercices.js#L56) & [chapitre5.js:82](file:///home/rd/Desktop/proba/server/content/rd_java/chapitre5.js#L82) | Cite `InvalidArgumentException` et contient l'item absurde *« Seulement à midi »*. | Remplacer par la classe standard **`IllegalArgumentException`** (`java.lang`) et corriger la formulation de `chapitre5.js:82`. |
| 7 | **`rd_winserver`** | [server/content/rd_winserver/chapitre4.js:65-70](file:///home/rd/Desktop/proba/server/content/rd_winserver/chapitre4.js#L65-L70) | Seuils thermiques : `< 80 °C` Normal, `> 85 °C` Critique (trou `[80, 85]`). | Aligner les intervalles du cours sur l'exercice `ws2-c4-e2` : `< 70 °C` Normal, `70–85 °C` Avertissement (`WARN`), `> 85 °C` Critique (`CRIT`). |
| 8 | **`api-rest-flask`** | [server/content/api-rest-flask/chapitre1.js:110](file:///home/rd/Desktop/proba/server/content/api-rest-flask/chapitre1.js#L110) & [chapitre4.js:110](file:///home/rd/Desktop/proba/server/content/api-rest-flask/chapitre4.js#L110) | Indentation Python invalide (`IndentationError`). | Réaligner les décorateurs `@app.route` à la colonne 0 et le corps des fonctions à 4 espaces. |
| 9 | **`b1-prog-web`** | [server/content/b1-prog-web/chapitres-1-3.js:658-664](file:///home/rd/Desktop/proba/server/content/b1-prog-web/chapitres-1-3.js#L658-L664) | `.replace(/</g, "<").replace(/"/g, """)`. | Échapper les entités dans le source JS (`&amp;lt;`, `&amp;gt;`, `&amp;quot;`) pour que le HTML servi affiche `.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")`. |
| 10 | **`b1-algebre`** | [server/content/b1-algebre/pages.js:462](file:///home/rd/Desktop/proba/server/content/b1-algebre/pages.js#L462) | QCM d'examen n° 8 affirmant l'existence systématique de 2 valeurs propres. | Préciser explicitement **« dans $\mathbb{C}$ (comptées avec leur multiplicité algébrique), mais 0, 1 ou 2 valeurs propres réelles dans $\mathbb{R}$ selon le signe du discriminant $\Delta$ »**. |
| 11 | **`b3-voip`** | [server/content/b3-voip/pages/examens-exercices.js:115-117](file:///home/rd/Desktop/proba/server/content/b3-voip/pages/examens-exercices.js#L115-L117) | Écrit `B(24, 15) ≈ 0.012` ligne 116 puis `0.0099` ligne 117. | Unifier sur la valeur exacte de la formule d'Erlang B : **$B(24, 15) = 0{,}008394 \approx 0{,}84\,\%$ (< 1 %)**. |

---

## 2. Réarchitecture Curriculaire des Filières B1 $\to$ B2 $\to$ B3 (`PED-001`, `PED-002`, `PED-003`, `PED-007`)

### 2.1 Filière Algorithmique & Programmation (`b1-algo` $\leftrightarrow$ `b3-algo`, `b1-python` $\to$ `b1-projet`, `b1-c-cpp` $\to$ `csharp`)
1. **Répartition claire entre `b1-algo` (B1) et `b3-algo` (B3)** :
   - **`b1-algo` (Bachelor 1)** : Conserver les Chapitres 1 à 6 (Variables, Structures conditionnelles, Boucles, Tableaux 1D/2D et parcours de base) en unifiant l'indexation des tableaux sur **`0..n-1`** dans le texte des chapitres ([b1-algo/chapitres/chapitre6.html:85](file:///home/rd/Desktop/proba/b1-algo/chapitres/chapitre6.html#L85)) pour correspondre à `pseudo-code-engine.js:31` et aux langages C/Python/JS du cursus.
   - **`b3-algo` (Bachelor 3)** : Réintégrer les chapitres officiels d'`ALGO_B3.pdf` et les 8 TD de M. Ajavon (`SRC-032`) : Complexité asymptotique, Algorithmes de tri et de recherche avancés, Récursivité et Diviser pour régner, **Pointeurs, Listes chaînées (simples, doubles, circulaires), Piles (LIFO) et Files (FIFO)**, Arbres et Graphes.
2. **Reconstruction de `b1-projet` sur son support officiel (`SRC-001`)** :
   - Scinder `b1-projet` en deux parcours cohérents avec les acquis de B1 :
     - **Modules 1 à 4** : Conception et maquettage d'une application de monitoring réseau conformément au PDF officiel `CDP_COURS_PROJET TUTEURE 2 - CONCEP APP MONITORING .pdf` ;
     - **Modules 5 à 6** : Projet d'intégration Python CLI + SQLite (`sqlite3` standard, sans dépendance `tkinter` ni serveur `psycopg2` non enseignés en B1).
3. **Comblement des chaînons manquants en `b1-c-cpp` et `csharp`** :
   - En `b1-c-cpp` Ch.6, ajouter une section complète sur l'allocation dynamique sur le tas (`malloc`, `calloc`, `realloc`, `free`, prévention des fuites mémoire et pointeurs pendants) issue de `Cours C.pdf` (`SRC-010`).
   - En `csharp`, placer la syntaxe des classes, propriétés et constructeurs dès le Chapitre 1 et reporter l'architecture interne CLR/JIT/CIL/Garbage Collector en annexe ou au Chapitre 6.

### 2.2 Réalignement des Cours Trahissant leurs Supports Officiels (`SRC-002` à `SRC-033`)
1. **`b1-php` (`SRC-002`)** : Ajouter deux chapitres (ou refondre les Ch.7–8) dédiés à **XML** (structure, DTD/XSD, parsing PHP avec `SimpleXML` et `DOMDocument`, requêtes `XPath` d'après `xml.pdf`) et à **AJAX** (`fetch` / `XMLHttpRequest` dialoguant avec un endpoint PHP JSON/XML, plus une section comparative `PDO` vs `MySQLi`).
2. **`admin-vm` (B2) (`SRC-003`, `LANG-006`)** : Refondre les 6 chapitres et les 18 exercices autour des 16 PDFs officiels de M. Elom Mensah (**Debian Linux / KVM / Proxmox VE `qm`/`pct`/`pvesm` / Proxmox Backup Server `proxmox-backup-client`**) en basculant le catalogue d'exercices de `powershell` vers **`shell` (Bash)**.
3. **`rd_winserver` (B2) (`SRC-004`)** : Purger des Chapitres 5 et 6 toute la contamination VMware ESXi/vMotion/Veeam provenant des 4 photos WhatsApp intruses, et la remplacer par l'administration Windows Server native ( Sauvegarde Windows Server `wbadmin`, Basculement de cluster Hyper-V/Failover Clustering, GPO avancées et WSUS).
4. **`Cyber securite B2` (`SRC-006`)** : Intégrer un chapitre dédié au **cadre légal et institutionnel togolais de la cybersécurité** (**Loi n° `2018-026` du 07 décembre 2018**, rôle de l'**ANCy** et de la **CRC**, obligations de notification d'incident), l'étude de cas fil rouge ***AmaZEN***, l'analyse forensique de ***WannaCry*** (`Wanna Cry.pdf`) et le TP Cisco ***Port-Security*** (`switchport port-security`).
5. **`b3-etude-quantitative` (B3) (`SRC-027`)** : Intégrer la prise en main de **SPSS 29** (vue des données, vue des variables, recodage, tableaux croisés, test du $\chi^2$, ANOVA) et l'exploitation pas à pas du classeur officiel **`EXERCICE 2 - UTILISATION DE EXCEL.xlsx`** (100 salariés, 21 onglets TCD de M. Tchangai).
6. **`b3-document-technique` & `b3-devops` (B3) (`SRC-025`, `SRC-031`)** : Reconstruire `b3-document-technique` à partir du vrai support professoral `Support_Elaboration Document Technique.pdf` (présent dans `COURS_B3/SEMESTRE I/Linux/`), et enrichir `b3-devops` avec un référentiel professoral complet (CI/CD GitLab/GitHub Actions, Docker, Kubernetes, Terraform, Ansible, observabilité) en ne conservant `CC_Devops.docx` que comme annale d'examen corrigée.

---

## 3. Standard de Qualité Éditoriale et Psychométrique pour `course-kit.js`

1. **Garde-fou psychométrique sur les QCM (`PED-012`, `PED-013`, `PED-014`)** :
   - Chaque chapitre généré doit comporter exactement **8 QCM à 4 options** (`48` par cours de 6 chapitres).
   - **Règle d'équilibre de longueur** : dans chaque QCM, l'écart de longueur entre la bonne réponse et la moyenne des 3 distracteurs ne doit pas dépasser $\pm 20\,\%$, et sur un cours de 48 QCM, la bonne réponse ne doit être la plus longue que dans **10 à 16 questions maximum (20 % à 33 %)**.
   - **Équilibre des positions `[A, B, C, D]`** : exactement **12 réponses A, 12 B, 12 C et 12 D** par cours de 48 QCM (et 25 de chaque dans les banques `qcm-100.html`).
2. **Densité minimale et richesse multimodale (`PED-005`)** :
   - Fixer un plancher éditorial de **$\ge 6\,000$ caractères de prose explicative par chapitre** (hors QCM et labs).
   - Imposer au moins **2 schémas vectoriels `<svg>` explicatifs par chapitre** dans les cours visuels ou architecturaux (`infographie`, `b1-architecture`, `b1-reseaux`, `b1-ccna1`, `ccna`, `uml`, `b1-merise`, `b3-reseau-lan`, `b3-firewall`, `b3-pfsense`).
   - Imposer au moins **1 exemple numérique intégralement résolu étape par étape** (avec tableaux intermédiaires) par algorithme dans `RD-RO`, `probabilites`, `b1-stats`, `b1-algebre` et `b3-etude-quantitative`.
3. **Correction des filtres de rendu dans [scripts/course-kit.js](file:///home/rd/Desktop/proba/scripts/course-kit.js) (`PED-015`, `PED-016`, `PED-019`, `PED-023`)** :
   - Sanitiser le préfixe CSS : `const cssSlug = course.slug.toLowerCase().replace(/[^a-z0-9_-]/g, '-');` ;
   - Rendre `esc()` idempotent sur les entités HTML déjà échappées (`&(?!amp;|lt;|gt;|quot;|#39;|rarr;|larr;|harr;|le;|ge;|ne;|times;|minus;)` $\to$ `&amp;`) ;
   - Supprimer le préfixe `^\s*\d+[\.\)]\s+` sur les éléments injectés dans `<ol><li>` ;
   - Convertir les paires de backticks `` `code` `` en `<code>code</code>` dans `inlineHtml()` ;
   - Désactiver KaTeX `auto-render` sur les cours non-mathématiques (ou exclure les délimiteurs simples `$...$` au profit de `\(...\)` dans les cours de code PHP/Bash/Git/Docker/VoIP).
