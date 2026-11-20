# Audit de la Lisibilité des Leçons, de la Typographie et du Rendu Mathématique/Visuel (`ux_ui/LESSON_READABILITY.md`)

> [!IMPORTANT]
> **Périmètre audité** : Lisibilité éditoriale, hiérarchie typographique, rendu des formules KaTeX, des listes, des blocs de code et des schémas visuels sur les **524 chapitres** et pages annexes (`formules.html`, `cartes.html`, `examens.html`) des 71 cours.
> **Constats consolidés de Niveau 3** : `UX-007` à `UX-011`, `UX-017`, `UX-022`, `PED-005`, `PED-011`, `PED-015` à `PED-018`, `PED-021` à `PED-023`.

---

## 1. Artefacts de Rendu HTML et Corruptions Typographiques dans les Leçons

L'inspection automatisée du DOM HTML servi à travers les 69 cours révèle six familles d'artefacts visuels directement visibles par l'apprenant en cours de lecture :

### 1.1 Doubles échappements HTML `&amp;amp;` sur `58` cours (`UX-008` / `PED-016` — ÉLEVÉE, CONFIRMÉ)

Dans [scripts/course-kit.js:18-26](file:///home/rd/Desktop/proba/scripts/course-kit.js#L18-L26), la fonction `esc(s)` remplace systématiquement `&` par `&amp;` sans vérifier si la chaîne contient déjà des entités HTML (`&amp;`, `&rarr;`, `&lt;`) ou si `esc()` a déjà été appelée en amont.
- **Impact mesuré** : **58 cours sur 69** (dont **21 pages `index.html`** et des centaines de titres/paragraphes de chapitres) affichent littéralement `&amp;` à l'écran (ex. `ERP &amp; SI`, `Recherche &amp; Développement`, `C &amp; C++`, `if (a &amp;&amp; b)`).

### 1.2 Doubles numérotations `1. 1.`, `2. 2.` dans les listes ordonnées `<ol>` de `30` cours B2 et B3 (`UX-009` / `PED-016` — ÉLEVÉE, CONFIRMÉ)

Dans **9 cours B2** et **21 cours B3** (**30 cours au total**), les tableaux d'étapes passés aux listes ordonnées `<ol>` dans `server/content/<slug>/chapitre*.js` contiennent déjà un numéro codé en dur (`"1. Identifier..."`, `"2. Configurer..."`). Lorsque le navigateur rend la balise `<ol><li>1. Identifier...</li></ol>`, l'apprenant lit :
> `1. 1. Identifier...`
> `2. 2. Configurer...`
> `3. 3. Vérifier...`

### 1.3 Collisions KaTeX `$...$` hors `<code>` sur `14` pages non-math (`31` éléments DOM) et formules LaTeX cassées (`UX-007` / `PED-015` — ÉLEVÉE, PARTIELLEMENT CONFIRMÉ)

Parce que KaTeX `auto-render` est activé avec le délimiteur `$...$` sur des cours de programmation et d'administration système :
1. **31 éléments DOM corrompus sur 14 pages non-mathématiques** : Dès que deux signes `$` apparaissent dans le même paragraphe `<p>`, élément de liste `<li>` ou bouton QCM `<button class="opt">` en dehors d'une balise `<code>`, KaTeX aspire tout le texte français intermédiaire, supprime tous les espaces et l'affiche en italique mathématique collé :
   - [b1-php/chapitres/chapitre1.html](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre1.html), `chapitre4.html`, `chapitre5.html`, `chapitre6.html`, `chapitre7.html` (**18 éléments DOM**, dont les options QCM `$i = n; $i <= 1`).
   - [b1-git/chapitres/chapitre2.html](file:///home/rd/Desktop/proba/b1-git/chapitres/chapitre2.html), `chapitre3.html`, `chapitre5.html`, `chapitre6.html` (**10 éléments `<li class="lab__hints">`** contenant `$1` et `$2`).
   - [docker/chapitres/chapitre5.html](file:///home/rd/Desktop/proba/docker/chapitres/chapitre5.html) (**1 élément `<p>`** contenant `${VAR:-defaut}` et `${VAR:?erreur}`).
   - [b3-voip/chapitres/chapitre4.html](file:///home/rd/Desktop/proba/b3-voip/chapitres/chapitre4.html) (**2 éléments** contenant `${EXTEN}`).
   - *(Arbitrage Niveau 3 : les signalements initiaux sur `b1-linux` Ch.5 et `linux` Ch.5 ont été réfutés car `root:$6$sel$hash` se trouve dans `<pre>`/`data-stdin` ignorés par KaTeX).*
2. **Formules LaTeX cassées dans les cours mathématiques et agiles** :
   - [b1-algebre/chapitres/chapitre5.html:100](file:///home/rd/Desktop/proba/b1-algebre/chapitres/chapitre5.html#L100) et [chapitre6.html:140,143](file:///home/rd/Desktop/proba/b1-algebre/chapitres/chapitre6.html#L140-L143) : délimiteurs `$` bruts non rendus ou caractères Unicode non reconnus dans `<div class="math-block">`.
   - [b3-agile/chapitres/chapitre3.html:165](file:///home/rd/Desktop/proba/b3-agile/chapitres/chapitre3.html#L165) : la formule de la loi de Little `$WIP = Throughput \times Cycle_Time$` contient un underscore `_` non échappé hors d'un groupe, provoquant une erreur de rendu KaTeX.

### 1.4 Corruptions lexicales visibles dans les blocs de code et le texte des leçons (`PED-006` — CRITIQUE, CONFIRMÉ)

Un remplacement automatique par recherche/remplacement a injecté les syntagmes français `l’extraction des champs` (à la place de `line.split()`) et `de manière méthodique` (à la place de `en Python` ou `automatiquement`) **à l'intérieur même des exemples de code des leçons** :
- Dans [b1-robotique/chapitres/chapitre1.html](file:///home/rd/Desktop/proba/b1-robotique/chapitres/chapitre1.html) ([server/content/b1-robotique/chapitres-1-3.js:60-98](file:///home/rd/Desktop/proba/server/content/b1-robotique/chapitres-1-3.js#L60-L98)), l'étudiant découvre un bloc de code Python :
  ```python
  vals = [float(x) for x in l’extraction des champs]
  ```
- Dans [b3-anglais/chapitres/chapitre6.html](file:///home/rd/Desktop/proba/b3-anglais/chapitres/chapitre6.html) ([server/content/b3-anglais/chapitre6.js:110](file:///home/rd/Desktop/proba/server/content/b3-anglais/chapitre6.js#L110)) :
  ```python
  score = int(l’extraction des champs[1])
  ```
- Dans [ingenierie-besoin/chapitres/chapitre5.html](file:///home/rd/Desktop/proba/ingenierie-besoin/chapitres/chapitre5.html) (`chapitre5.js:109`), le framework BDD Python *Behave* est présenté sous le nom : **`Behave (de manière méthodique)`**.

### 1.5 Autres défauts de formatage des pages de synthèse (`PED-011`, `PED-018`, `PED-022`, `PED-023` — MOYENNE / FAIBLE, CONFIRMÉ)

- [b1-linux/chapitres/formules.html:155-156](file:///home/rd/Desktop/proba/b1-linux/chapitres/formules.html#L155-L156) : séquence `\n` littérale coupant un bloc de commandes.
- [masterclass-apprendre/chapitres/examens.html:61](file:///home/rd/Desktop/proba/masterclass-apprendre/chapitres/examens.html#L61) : affiche `Sources : undefined.` en pied d'avertissement.
- [b1-bureautique/chapitres/formules.html:61-215](file:///home/rd/Desktop/proba/b1-bureautique/chapitres/formules.html#L61-L215) (`PED-022`) : 6 blocs `<pre><code>` sans aucun accent français (`"Lecture plein ecran"`, `"images masquees"`) et espacés par des doubles sauts de ligne `\n\n`.
- [b3-document-technique/chapitres/chapitre5.html:503,505](file:///home/rd/Desktop/proba/b3-document-technique/chapitres/chapitre5.html#L503-L505) (`PED-023`) : backticks Markdown bruts (`` `docs/` ``, `` `mkdocs.yml` ``) non convertis en `<code>`.
- **10 cours B3 (60 chapitres)** (`PED-018`) : omission de `methodTitle`, affichant invariablement *« Démarche d’ingénierie pas à pas »* même sur des chapitres non techniques.

---

## 2. Déficit de Densité Éditoriale et Absence de Supports Visuels (`UX-010`, `PED-005` — ÉLEVÉE, CONFIRMÉ)

Alors que toutes les pages d'accueil de cours générés annoncent uniformément une durée de **`≈ 2 h 45`** (soit ~25 à 30 minutes d'étude par chapitre), la mesure exacte du volume textuel (`textChars`) des 524 chapitres montre une disparité de **1 à 4,5** :
1. **Chapitres squelettiques (< 2 600 caractères de texte par chapitre, soit 2 minutes de lecture)** :
   - `rd_java` : **1 843 à 1 865 caractères/chapitre** (`11 114` car. sur l'ensemble des 6 chapitres).
   - `b1-bureautique` : **2 072 à 2 079 caractères/chapitre**.
   - `b1-anglais` : **2 252 caractères/chapitre**.
   - `php` B2 : **2 321 à 2 341 caractères/chapitre**.
   - `admin-vm` B2 : **2 554 caractères/chapitre**.
2. **Absence totale de schémas et d'illustrations dans des disciplines visuelles** :
   - **`infographie` (B2)** : **0 image (`<img>`) et 0 schéma vectoriel (`<svg>`) de contenu** sur l'ensemble des 6 chapitres enseignant la synthèse des couleurs RVB/CMJN, les courbes de Bézier, la typographie et le détourage bitmap.
   - **`b1-architecture` (B1)** : **0 logigramme de portes logiques, 0 table de Karnaugh graphique et 0 schéma de bus von Neumann** sur les 6 chapitres.
   - **`RD-RO` (B2)** : **0 tableau du Simplexe, 0 tableau de transport Nord-Ouest/Ballas-Hammer et 0 matrice hongroise résolus étape par étape** dans les Chapitres 2 à 6.

---

## 3. Synthèse des Constats Validés (`LESSON_READABILITY`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`PED-006`** | `PED-E06` / `EXO-E12` | Corruptions de code et de prose par remplacements regex (`for x in l’extraction des champs`, `Behave (de manière méthodique)`) | **CRITIQUE** | **CONFIRMÉ** | [server/content/b1-robotique/chapitres-1-3.js:60-98](file:///home/rd/Desktop/proba/server/content/b1-robotique/chapitres-1-3.js#L60-L98), [server/content/b3-anglais/chapitre6.js:110](file:///home/rd/Desktop/proba/server/content/b3-anglais/chapitre6.js#L110) |
| **`UX-007`** | `UX-007` / `PED-015` | Collisions KaTeX `$...$` hors `<code>` sur **14 pages / 31 éléments DOM** et formules LaTeX cassées (`b1-algebre` Ch.5–6, `b3-agile` Ch.3) | **ÉLEVÉE** | **PARTIELLEMENT CONFIRMÉ** | `b1-php`, `b1-git`, `docker` Ch.5, `b3-voip` Ch.4, `b1-algebre`, `b3-agile` |
| **`UX-008`** | `UX-008` / `PED-016` | Doubles échappements `&amp;amp;` sur **58 cours** (dont 21 pages `index.html`) | **ÉLEVÉE** | **CONFIRMÉ** | [scripts/course-kit.js:18-26](file:///home/rd/Desktop/proba/scripts/course-kit.js#L18-L26) |
| **`UX-009`** | `UX-009` / `PED-016` | Doubles numérotations `1. 1.`, `2. 2.` dans les listes `<ol>` de **30 cours B2/B3** | **ÉLEVÉE** | **CONFIRMÉ** | `server/content/*` (9 B2 + 21 B3) |
| **`UX-010`** | `UX-010` / `PED-005` | Chapitres squelettiques (`1 843` car./ch. en `rd_java`), `0` schéma en `infographie`/`b1-architecture` et `0` tableau résolu en `RD-RO` | **ÉLEVÉE** | **CONFIRMÉ** | `server/content/{rd_java,infographie,b1-architecture,RD-RO}` |
| **`PED-011`** | `PED-E12` | `Sources : undefined.` (`masterclass-apprendre/chapitres/examens.html:61`) et `\n` littéral (`b1-linux/chapitres/formules.html:155-156`) | **MOYENNE** | **PARTIELLEMENT CONFIRMÉ** | [masterclass-apprendre/chapitres/examens.html:61](file:///home/rd/Desktop/proba/masterclass-apprendre/chapitres/examens.html#L61) |
| **`PED-021`** | `REV-P1-03` | Sauts de ligne littéraux dans `.split("\n")` générant des `SyntaxError` JS dans `b1-prog-web` (3 pages) et `react/atelier.html:79-80` | **ÉLEVÉE** | **PARTIELLEMENT CONFIRMÉ** | [b1-prog-web/atelier.html:85-86](file:///home/rd/Desktop/proba/b1-prog-web/atelier.html#L85-L86), [react/atelier.html:79-80](file:///home/rd/Desktop/proba/react/atelier.html#L79-L80) |
