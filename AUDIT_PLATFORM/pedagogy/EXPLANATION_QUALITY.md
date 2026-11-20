# Audit de la Qualité Explicative, Didactique et Scientifique des Leçons (`pedagogy/EXPLANATION_QUALITY.md`)

> [!IMPORTANT]
> **Périmètre audité** : Profondeur didactique, clarté des explications, progressivité des démonstrations, qualité des exemples de code et des études de cas résolues sur les **524 chapitres** des 71 cours.
> **Constats consolidés de Niveau 3** : `PED-004`, `PED-005`, `PED-006`, `PED-008`, `PED-015`, `PED-016`, `PED-018`, `PED-021`, `PED-022`, `PED-023`.

---

## 1. Analyse de la Structure Didactique du Gabarit `course-kit.js`

Les **65 cours générés** par [scripts/course-kit.js](file:///home/rd/Desktop/proba/scripts/course-kit.js) partagent une structure formelle homogène par chapitre :
1. Bandeau d'introduction (`lead`, objectifs d'apprentissage, temps estimé) ;
2. Trois à quatre sections thématiques (`sections[]`) mêlant paragraphes, tableaux HTML, blocs `<pre><code>` et encadrés (`concept`, `example`, `tip`, `pitfalls`, `savoir`) ;
3. Encadré méthodologique en 4 à 6 étapes (`method[]`, intitulé par défaut *« Démarche d’ingénierie pas à pas »*) ;
4. Quiz d'auto-évaluation de 8 QCM (`qcm[]` / `quiz[]`) ;
5. Trois exercices d'application dans le widget Code Lab (`data-lab`).

Si cette charpente éditoriale est visuellement propre, l'audit du contenu textuel et technique injecté dans ces conteneurs révèle **quatre déficits majeurs de qualité explicative**.

---

## 2. Les Quatre Déficits Majeurs de Qualité Explicative

### 2.1 Chapitres squelettiques et absence de démonstrations pas à pas (`PED-005` — ÉLEVÉE, CONFIRMÉ)

Dans plusieurs cours techniques centraux, chaque section se résume à un court paragraphe déclaratif de 3 à 4 phrases suivi d'un encadré de synthèse, sans jamais détailler le mécanisme sous-jacent ni dérouler un exemple complet :

| Cours (`slug`) | Niveau | Volume moyen par chapitre (`textChars`) | Volume total des 6 chapitres | Conséquence pédagogique pour un débutant |
|---|---|---:|---:|---|
| **`rd_java`** | B2 | **1 852 car.** (`1 843–1 865`) | 11 114 car. | L'héritage, le polymorphisme, les interfaces, les collections génériques et les flux/threads sont survolés en ~250 mots par chapitre. |
| **`b1-bureautique`** | B1 | **2 075 car.** (`2 072–2 079`) | 12 452 car. | Aucune capture d'écran de ruban Word/Excel/PowerPoint ; formules citées sans grille de cellules visuelle. |
| **`b1-anglais`** | B1 | **2 252 car.** (`2 252`) | 13 512 car. | Règles grammaticales énoncées de manière télégraphique sans dialogues professionnels contextualisés. |
| **`php`** | B2 | **2 331 car.** (`2 321–2 341`) | 13 986 car. | POO PHP 8, namespaces PSR-4, PDO et architecture MVC condensés en moins de 300 mots par chapitre. |
| **`admin-vm`** | B2 | **2 554 car.** (`2 554`) | 15 324 car. | Survol abstrait de KVM/Proxmox/VMware sans aucune procédure complète d'installation ou de sauvegarde PBS. |
| **`RD-RO`** | B2 | 4 120 car. | 24 720 car. | **Zéro tableau numérique résolu** pour l'algorithme du Simplexe (Ch.2), le problème de transport Nord-Ouest/Ballas-Hammer/MODI (Ch.4) ou l'algorithme Hongrois (Ch.5) : le cours énonce les règles de pivotage en français sans jamais montrer l'évolution d'une matrice de nombres d'une itération à la suivante ! |
| **`infographie`** & **`b1-architecture`** | B2 / B1 | ~4 500 car. | ~27 000 car. | **Zéro image (`<img>`) et zéro figure SVG (`<svg>`)** pour expliquer les courbes de Bézier, la colorimétrie RVB/CMJN, les portes logiques NAND/NOR/XOR ou les tableaux de Karnaugh. |

### 2.2 Exemples de code cassés ou syntaxiquement invalides au sein même des leçons (`PED-004`, `PED-006`, `PED-021` — CRITIQUE, CONFIRMÉ)

Un apprenant qui copie ou étudie les exemples de code présentés dans les chapitres rencontre des erreurs de syntaxe bloquantes introduites soit par l'auteur, soit par un script de nettoyage automatique :
1. **Identifiants Python remplacés par du texte français avec espaces et apostrophes (`PED-006`)** :
   - [server/content/b1-robotique/chapitres-1-3.js:60-98](file:///home/rd/Desktop/proba/server/content/b1-robotique/chapitres-1-3.js#L60-L98) :
     `vals = [float(x) for x in l’extraction des champs]` (`SyntaxError: invalid character '’'`).
   - [server/content/b3-anglais/chapitre6.js:110](file:///home/rd/Desktop/proba/server/content/b3-anglais/chapitre6.js#L110) :
     `score = int(l’extraction des champs[1])`.
   - [server/content/b3-document-technique/chapitre4.js:97](file:///home/rd/Desktop/proba/server/content/b3-document-technique/chapitre4.js#L97) et `chapitre5.js:100` : remplacement de `stdin` par `donnees_capteur`.
2. **`IndentationError` Python dans `api-rest-flask` (`PED-004`)** :
   - [server/content/api-rest-flask/chapitre1.js:110](file:///home/rd/Desktop/proba/server/content/api-rest-flask/chapitre1.js#L110) et [chapitre4.js:110](file:///home/rd/Desktop/proba/server/content/api-rest-flask/chapitre4.js#L110) : l'indentation du décorateur et du corps de fonction est décalée, levant immédiatement `IndentationError: unexpected indent`.
3. **Fonction anti-XSS `echapper()` détruite dans `b1-prog-web` (`PED-004`)** :
   - Dans [b1-prog-web/chapitres/chapitre3.html:178-185](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/chapitre3.html#L178-L185) (`server/content/b1-prog-web/chapitres-1-3.js:658-664`), les entités `&lt;`, `&gt;`, `&quot;` n'ont pas été doublement échappées dans le source JS et ont été décodées en `<`, `>`, `"` à l'intérieur même de la fonction JavaScript :
     ```javascript
     function echapper(str) {
       return str.replace(/&/g, "&")
                 .replace(/</g, "<")
                 .replace(/>/g, ">")
                 .replace(/"/g, """); // SyntaxError JS + faille XSS totale !
     }
     ```
4. **Sauts de ligne physiques dans `.split("\n")` cassant le JS de 4 pages (`PED-021` / `REV-P1-03`)** :
   - Dans [b1-prog-web/atelier.html:85-86](file:///home/rd/Desktop/proba/b1-prog-web/atelier.html#L85-L86), `formules.html:216-217`, `exercices.html:143-144` et [react/atelier.html:79-80](file:///home/rd/Desktop/proba/react/atelier.html#L79-L80).

### 2.3 Erreurs conceptuelles et contradictions internes dans les explications (`PED-004`, `PED-008` — CRITIQUE / ÉLEVÉE, PARTIELLEMENT CONFIRMÉ)

Au-delà des 11 erreurs factuelles recensées dans `PED-004` (`serai gré` en `b1-fr-pro`, fréquences de somme `0,50` en `b1-stats`, `773 = ug=rx` en `linux`, `Exception` racine et `ERRORMODE_EXCEPTION` en `php`, `InvalidArgumentException` en `rd_java`, trou `80–85 °C` en `rd_winserver`, `${droits:8:1}` en `b1-linux`, Erlang B contradictoire `0.012` vs `0.0099` en `b3-voip`), les cours de Droit souffrent de contradictions internes de régime juridique (`PED-008`) :
- En **`b1-droit`**, le Chapitre 6 ([server/content/b1-droit/chapitres-4-6.js:230-240](file:///home/rd/Desktop/proba/server/content/b1-droit/chapitres-4-6.js#L230-L240)) enseigne les **4 conditions de validité du contrat d'avant l'ordonnance de 2016** (en incluant la *cause licite* et l'*objet certain* de l'ancien art. 1108 C. civ.), tandis que la page `b1-droit/exercices/exercices.html` évalue la réforme post-2016 (nouvel art. 1128 et art. 1217 C. civ.).
- En **`droit` B2**, les 6 chapitres de cours sont ancrés dans le droit positif togolais (Loi n° `2019-014` relative à la protection des données à caractère personnel, IPDCP, ANCy), mais les 3 exercices du Chapitre 1 (`dr2-c1-e1..e3`) interrogent sans préavis sur le droit français des sociétés commerciales (SARL/SAS à 20 000 €) et la clause pénale française.

### 2.4 Rupture de registre énonciatif (tutoiement vs vouvoiement) sur `65` cours (`PED-016` — ÉLEVÉE, CONFIRMÉ)

Dans **65 cours générés**, le corps du texte et les énoncés s'adressent à l'apprenant au **vouvoiement** (*« Vous devez configurer... », « Calculez... »*), tandis que les encadrés `pitfalls` (*Pièges à éviter*) et `tip` (*Conseil pratique*) basculent brusquement au **tutoiement** (*« Ne confonds jamais... », « Vérifie toujours ton masque... »*), trahissant l'assemblage non harmonisé de fragments générés avec des consignes de style différentes.

---

## 3. Synthèse des Constats Validés (`EXPLANATION_QUALITY`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`PED-004`** | `PED-E04` | **11 erreurs factuelles et contre-sens disciplinaires** enseignés comme règles ou corrigés (*RFC 9846 `b3-cryptographie` réfutée*) | **CRITIQUE** | **PARTIELLEMENT CONFIRMÉ** | `b1-fr-pro`, `b1-stats`, `linux`, `php`, `rd_java`, `rd_winserver`, `api-rest-flask`, `b1-prog-web`, `b1-algebre`, `b1-linux`, `b3-voip` |
| **`PED-006`** | `PED-E06` / `EXO-E12` | Remplacements regex destructeurs (`l’extraction des champs`, `de manière méthodique`, `donnees_capteur`) jusque dans le code | **CRITIQUE** | **CONFIRMÉ** | [server/content/b1-robotique/chapitres-1-3.js:60-98](file:///home/rd/Desktop/proba/server/content/b1-robotique/chapitres-1-3.js#L60-L98), [server/content/b3-anglais/chapitre6.js:110](file:///home/rd/Desktop/proba/server/content/b3-anglais/chapitre6.js#L110) |
| **`PED-005`** | `PED-E05` | Chapitres squelettiques (`1 843` car./ch.), `0` visuel (`infographie`, `b1-architecture`) et `0` tableau numérique résolu (`RD-RO`) | **ÉLEVÉE** | **CONFIRMÉ** | `server/content/{rd_java,b1-bureautique,b1-anglais,php,admin-vm,RD-RO,infographie,b1-architecture}` |
| **`PED-008`** | `PED-E09` | Contradictions juridiques (`droit` B2 exos Ch.1 France vs cours Togo, `b1-droit` Ch.6 pré-2016 vs post-2016) et faute `arrrete` | **ÉLEVÉE** | **PARTIELLEMENT CONFIRMÉ** | [server/exercises/droit/chapitre1.js](file:///home/rd/Desktop/proba/server/exercises/droit/chapitre1.js), [server/exercises/b1-droit.js:39](file:///home/rd/Desktop/proba/server/exercises/b1-droit.js#L39) |
| **`PED-016`** | `PED-E18` | Mélange tutoiement/vouvoiement (`65` cours), doubles numérotations `1. 1.` (`30` cours) et `&amp;amp;` (`58` cours) | **ÉLEVÉE** | **CONFIRMÉ** | `server/content/*`, [scripts/course-kit.js:18-26](file:///home/rd/Desktop/proba/scripts/course-kit.js#L18-L26) |
