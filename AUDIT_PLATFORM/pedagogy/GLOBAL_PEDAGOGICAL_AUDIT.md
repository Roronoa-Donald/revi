# Audit Pédagogique Global de la Plateforme (`pedagogy/GLOBAL_PEDAGOGICAL_AUDIT.md`)

> [!IMPORTANT]
> **Périmètre audité** : L'intégralité des **71 modules de formation** (**24 Bachelor 1**, **24 Bachelor 2**, **23 Bachelor 3**, soit **524 chapitres de cours**, **1 268 exercices**, **3 199 QCM JS / 3 209 QCM HTML**, **2 597 flashcards** et **272 questions d'examen serveur**), confrontés aux archives de supports officiels de l'école (`/home/rd/Desktop/proba_archives_raw/` : `cours B1 IT/`, `COURS_B3/`, `old_exam/`, `droitb2/`, `cours windows/`, `administration machine virtuel/`).
> **Constats consolidés de Niveau 3** : `PED-001` à `PED-025`, `SRC-001` à `SRC-038`, `LANG-001` à `LANG-008`, `EXO-001` à `EXO-018`.

---

## 1. Vue d'Ensemble Quantitative et Qualitative des 3 Cycles (B1, B2, B3)

| Cycle | Cours | Chapitres | Exercices | Exos `analyse` (%) | Exos exécutables (%) | QCM JS / HTML | Flashcards | Cours sans support source original | Verdict Pédagogique Global |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Bachelor 1 (`B1`)** | **24** | 154 | **456** | 288 (**63,2 %**) | 168 (**36,8 %**) | 1 182 / 1 192 | 925 | **0 / 24** *(24 couverts)* | **Fragile** : 4 cours de code manuels solides (`b1-python`, `b1-c-cpp`, `b1-algo`, `b1-php`) mais greffes B3 (`b1-algo` Ch.6–10), substitution de sujet (`b1-projet`), omissions majeures (`b1-php` XML/AJAX, `b1-fr-pro` figures de style) et **48/272 QCM d'examen tronqués**. |
| **Bachelor 2 (`B2`)** | **24** *(dont 2 spéciaux)* | 132 *(+20 spéciaux)* | **398** *(+20 spéciaux)* | 218 (**54,8 %**) | 180 (**45,2 %**) | 957 / 957 *(+23 `epreuves`)* | 792 | **10 sans aucun fichier** + **3 avec examen seul** (`SRC-008`) | **Défaillant** : trahison des supports Proxmox par du PowerShell (`admin-vm`), contamination WhatsApp (`rd_winserver`), CSS cassé (`Cyber securite B2`), simulacres STDIN (`react`, `csharp`, `api-rest-flask`) et notation truquée `+10/20` dans `epreuves`. |
| **Bachelor 3 (`B3`)** | **23** | 138 | **414** | **342 (82,6 %)** | **72 (17,4 %)** *(4 cours sur 23)* | 1 060 / 1 060 | 880 | **2 sans support dédié** (`b3-github`, `b3-pfsense`) + **2 basés sur des copies d'étudiants** (`SRC-025`) | **Critique** : **82,6 % des exercices réduits à du texte `analyse`** (calculs SHA-256 à la main), PDF Module 2 Firewall à `0x00` (`SRC-024`), omission totale de SPSS/Excel (`b3-etude-quantitative`), 0 sujet B3 dans `epreuves/`. |
| **Total Plateforme** | **71** | **524** *(hors index/annexes)* | **1 268** *(+20 spéciaux)* | **848 (66,9 %)** | **420 (33,1 %)** *(dont 336 en panne 503 sans Piston)* | **3 199 / 3 209** *(+23 `epreuves`)* | **2 597** | **15 cours sans support de cours** | **Non prêt pour une mise en production pédagogique sans remédiation P0/P1** |

---

## 2. Les Sept Pathologies Pédagogiques Systémiques de la Plateforme

### 2.1 L'illusion du « Code Lab » : transformation mécanique de 47 cours en formulaires de texte muets (`LANG-002`, `EXO-004`, `EXO-005` — CRITIQUE, CONFIRMÉ)

Pour atteindre uniformément le standard de *« 18 exercices par cours dans Monaco Editor »* sur des matières théoriques, juridiques, managériales ou d'administration système/cloud (47 cours sur 69), les exercices ont été générés selon deux procédés défaillants :
1. **La rétro-conversion d'exercices Python en `language: "analyse"` (`310` exercices `[Cas N]`)** : D'anciens exercices de programmation Python ont vu leur langage changé en `"analyse"` et leur `starter` remplacé par `[Cas 1]\n...\n[Cas 2]`, mais en **conservant comme réponse attendue la sortie `stdout` exacte du script Python** (`EXO-004`). L'étudiant se voit ainsi demander de calculer **à la main et sans interpréteur** des condensats **SHA-256** (`cs2-c5-e1`, `cr3-c6-e2`), des exponentiations modulaires RSA $2745^{17}\bmod 3233$ (`cs2-c2-e3`), des logarithmes $\log_2$ (`ux2-c3-e1`) ou des exposants gamma $2{,}4$ (`ux2-c6-e1`), tout en ayant l'exemple attendu masqué sur **307 / 310 exercices (`99,0 %`)** (`EXO-005`).
2. **Le maintien des promesses Python/Bash dans les pages de cours (`LANG-002`)** : **41 cours `analyse` sur 47 (`87,2 %`)** continuent d'annoncer des *« ateliers Python 3 »* ou de l'*« exécution de code en direct »*, et un script de purge regex a remplacé les mots `Python` et `split()` par *« de manière méthodique »* et *« l’extraction des champs »* jusque dans les blocs de code des leçons (`PED-006`).

### 2.2 Les `11` erreurs factuelles et contre-sens disciplinaires enseignés comme vérités (`PED-004` — CRITIQUE, PARTIELLEMENT CONFIRMÉ)

L'audit croisé de Niveau 1, Niveau 2 et Niveau 3 a confirmé **11 erreurs factuelles graves** directement enseignées dans les chapitres ou exigées par le moteur de correction :
1. **`b1-fr-pro`** ([server/content/b1-fr-pro/chapitres-4-6.js:77-78](file:///home/rd/Desktop/proba/server/content/b1-fr-pro/chapitres-4-6.js#L77-L78) & [server/exercises/b1-fr-pro.js:567-568](file:///home/rd/Desktop/proba/server/exercises/b1-fr-pro.js#L567-L568)) : enseigne que l'expression académique correcte *« je vous saurai gré »* (verbe *savoir*) est une faute et oblige l'étudiant à écrire le barbarisme ***« je vous serai gré »*** (verbe *être*) dans `fr-c4-e1` et `fr-c4-e2`.
2. **`b1-stats`** ([server/content/b1-stats/chapitres-1-3.js:227-231](file:///home/rd/Desktop/proba/server/content/b1-stats/chapitres-1-3.js#L227-L231)) : tableau de fréquences pour $N=10$ (`2, 1, 3, 4`) affichant `0,10 ; 0,05 ; 0,15 ; 0,20` (somme réelle $= 0{,}50$) avec une ligne récapitulative `Total : 1,00`.
3. **`linux` B2** ([server/content/linux/chapitres-1-3.js:470](file:///home/rd/Desktop/proba/server/content/linux/chapitres-1-3.js#L470)) : affirme que `773` équivaut à `ug=rx` (`773` = `rwxrwx-wx` $\neq$ `550`).
4. **`php` B2** ([server/content/php/chapitre5.js:87](file:///home/rd/Desktop/proba/server/content/php/chapitre5.js#L87) & `chapitre6.js:90`) : enseigne qu'`Exception` est la racine de toutes les erreurs PHP 7/8 (au lieu de l'interface `Throwable`) et écrit la constante inexistante `PDO::ERRORMODE_EXCEPTION` (au lieu de `PDO::ERRMODE_EXCEPTION`).
5. **`rd_java` B2** ([server/content/rd_java/pages/examens-exercices.js:56](file:///home/rd/Desktop/proba/server/content/rd_java/pages/examens-exercices.js#L56) & `chapitre5.js:82`) : enseigne la classe inexistante `InvalidArgumentException` (au lieu d'`IllegalArgumentException`) et valide l'affirmation absurde *« Un thread Java ne s'exécute que seulement à midi »*.
6. **`rd_winserver` B2** ([server/content/rd_winserver/chapitre4.js:65-70](file:///home/rd/Desktop/proba/server/content/rd_winserver/chapitre4.js#L65-L70)) : barème thermique avec un trou non défini entre `80 °C` et `85 °C`, contredisant l'exercice `ws2-c4-e2`.
7. **`api-rest-flask` B2** ([server/content/api-rest-flask/chapitre1.js:110](file:///home/rd/Desktop/proba/server/content/api-rest-flask/chapitre1.js#L110) & `chapitre4.js:110`) : deux exemples Python majeurs lèvent `IndentationError: unexpected indent`.
8. **`b1-prog-web` B1** ([b1-prog-web/chapitres/chapitre3.html:178-185](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre3.html#L178-L185)) : la fonction anti-XSS `echapper()` remplace `<` par `<` (no-op) et `"` par `"""` (`SyntaxError` JS).
9. **`b1-algebre` B1** ([server/content/b1-algebre/pages.js:462](file:///home/rd/Desktop/proba/server/content/b1-algebre/pages.js#L462)) : affirme que toute matrice $2\times 2$ possède deux valeurs propres sans distinguer $\mathbb{R}$ et $\mathbb{C}$.
10. **`b1-linux` B1** ([server/content/b1-linux/pages.js:714,723,765](file:///home/rd/Desktop/proba/server/content/b1-linux/pages.js#L714-L765) & `lx-c6-e3`) : erreur d'indice Bash `${droits:8:1}` au lieu de `${droits:7:1}` (`w`) ou `${droits:9:1}` (`x`).
11. **`b3-voip` B3** ([server/content/b3-voip/pages/examens-exercices.js:115-117](file:///home/rd/Desktop/proba/server/content/b3-voip/pages/examens-exercices.js#L115-L117)) : corrigé officiel d'Erlang B pour $N=24, A=15\text{ E}$ donnant deux valeurs contradictoires en deux lignes (`0,012` puis `0,0099`), toutes deux différentes de la valeur exacte ($B(24,15) = 0{,}008394$).

> [!NOTE]
> **Arbitrage Niveau 3 sur le 12e cas (`b3-cryptographie` RFC 9846 — `CONTESTÉ / RÉFUTÉ`)** : L'accusation de Niveau 1 contre [server/content/b3-cryptographie/chapitre6.js:12,26,28,70,146](file:///home/rd/Desktop/proba/server/content/b3-cryptographie/chapitre6.js#L12-L146) est réfutée : la **RFC 9846** (*TLS 1.3*, E. Rescorla, juillet 2026, `Obsoletes: 8446`) est une véritable RFC officielle de l'IETF dans le référentiel temporel 2026 de la plateforme.

### 2.3 Dérives majeures par rapport aux supports de cours officiels de l'établissement (`SRC-001` à `SRC-036`)

- **Substitutions complètes de programme** : `b1-projet` remplace le cours officiel de Monitoring Réseau (`Proje/`) par un tutoriel Tkinter/PostgreSQL (`SRC-001`) ; `admin-vm` remplace 16 PDFs Linux/Proxmox VE par 18 exercices PowerShell (`SRC-003`) ; `rd_winserver` intègre par erreur 4 photos WhatsApp d'un examen VMware ESXi/Veeam (`SRC-004`) ; `Cyber securite B2` ignore la Loi togolaise `2018-026`, l'ANCy et le lab Cisco Port-Security (`SRC-006`) ; `b3-etude-quantitative` ignore 100 % de **SPSS 29** et du TP officiel **Excel** de M. Tchangai (`SRC-027`).
- **Copies d'étudiants érigées en cours officiels B3 (`SRC-025` — CRITIQUE, CONFIRMÉ)** : `b3-devops` est construit sur la copie de contrôle continu d'une étudiante (`CC_Devops.docx`), et `b3-document-technique` sur le rapport de TP Git d'un groupe d'étudiants (`document_technique.docx`), tandis que le vrai support officiel `Support_Elaboration Document Technique.pdf` était rangé par erreur dans le dossier `COURS_B3/SEMESTRE I/Linux/` (`SRC-031`) !

---

## 3. Synthèse des Rapports Détaillés du Pôle Pédagogie

Pour l'analyse approfondie de chaque axe pédagogique, consulter :
- [CURRICULUM_PROGRESSION.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/pedagogy/CURRICULUM_PROGRESSION.md) : Cohérence verticale B1 $\to$ B2 $\to$ B3, ordre d'introduction des concepts et prérequis.
- [EXPLANATION_QUALITY.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/pedagogy/EXPLANATION_QUALITY.md) : Qualité didactique des explications, exemples résolus, analogies, densité et exactitude scientifique.
- [LEARNING_AND_MEMORY.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/pedagogy/LEARNING_AND_MEMORY.md) : Dispositifs d'ancrage mémoriel (QCM, flashcards, fiches de formules, révisions et examens).
- [PEDAGOGICAL_GAPS.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/pedagogy/PEDAGOGICAL_GAPS.md) : Lacunes par rapport aux syllabi officiels, notions évaluées sans enseignement préalable et dossiers sans corrigé.
- [courses/COURSE_STATUS_MATRIX.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/courses/COURSE_STATUS_MATRIX.md) et les **426 fichiers** `courses/<slug>/*.md` pour l'audit granulaire chapitre par chapitre des 71 cours.
