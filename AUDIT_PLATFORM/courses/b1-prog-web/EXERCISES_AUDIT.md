# Audit du cours : b1-prog-web — Programmation Web (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-prog-web`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Évaluation transversale sur les 12 critères ([server/exercises/b1-prog-web.js](file:///home/rd/Desktop/proba/server/exercises/b1-prog-web.js))
1. **Objectif** : Thématiquement rattaché à chaque module (HTTP, HTML, formulaires, CSS, Grid/Flex, DOM), avec un aperçu HTML sandboxé pertinent en Ch. 2–6 (`preview: 'html'`).
2. **Préparation** : **Défaillante pour Ch. 1–5 et `c6-e3`**. Tous les exercices imposent Node.js (`fs.readFileSync(0, 'utf8')`) avant même que JavaScript ne soit enseigné au Ch. 6 ; `web-c4-e1` évalue `--accent` et BEM non enseignés ; `web-c6-e3` impose `var` (banni en Ch. 6) et `getElementById` (absent du Ch. 6).
3. **Consigne** : Souvent sur-spécifiée sur une chaîne HTML/CSS minifiée au caractère près (`web-c3-e2`, `c4-e1`, `c4-e2`, `c5-e1..e3`, `c6-e3`). Résidu d’édition non corrigé dans `web-c3-e1` (`:346`: *« ? Ici entrées simples alphanumériques »*). Consigne incomplète dans `web-c6-e3` (ne décrit pas le texte du `<script>` à émettre).
4. **Contexte** : Bonne articulation entre cas web concrets (cartes, jauge mot de passe, XSS, comparateur `content-box`/`border-box`, widget compteur) et entrées textuelles simulées.
5. **Entrées** : Claires, avec séparateurs `|` ou espace, parfois non préparées pour les débutants avant Ch. 6 (`slice`, `split('|')`).
6. **Sortie** : Le comparateur textuel strict échoue si l’apprenant met un espace ou un retour à la ligne dans `<style>` ou `<script>`.
7. **Contraintes** : Cohérentes, avec tests de lignes surnuméraires bien pensés (`c1-e2`, `c1-e3`, `c2-e2`, `c6-e1..e3`).
8. **Exemple** : Présent et visible (`ex0Match = 18/18`). En `web-c6-e3`, il sert de béquille obligatoire pour copier le `<script>` exact attendu.
9. **Format (`javascript` Node.js CLI)** : **Inadapté en Ch. 1–5** où l’apprenant devrait manipuler d’abord du HTML/CSS pur (comme l’atelier SQL de `b1-sql`) plutôt que du JavaScript `console.log()` pour émettre du HTML/CSS.
10. **Correction (`tests` & `solution`)** : **18/18** passent sous `node` réel, mais les assertions strictes de `web-c6-e3` contredisent `hints[1]` et le cours.
11. **Feedback (`takeaway` + hints)** : Globalement soignés et sans apostrophes cassées ici, **sauf `web-c6-e3` dont `hints[1]` conduit directement à un échec**.
12. **Difficulté** : Progressive sur le plan web, mais **marche d’escalier JS trop haute dès le Ch. 1–2**.

### Tableau exhaustif des 18 exercices (`server/exercises/b1-prog-web.js`)

| ID | Ch | Niv | Titre | Tests | Verdict 12 critères & défauts précis |
| :--- | :-: | :-: | :--- | :-: | :--- |
| `web-c1-e1` | 1 | n1 | Décomposer une URL | 3 | **Prérequis JS manquant** (Ch. 1 : exige `split`, `indexOf`, `slice` en JS avant Ch. 6). |
| `web-c1-e2` | 1 | n2 | Familles de codes HTTP | 5 | **Prérequis JS manquant** (`.slice().map(Number)`, dictionnaire `{1:...}`, `Math.floor`). |
| `web-c1-e3` | 1 | n2 | Méthodes HTTP et idempotence | 4 | **Prérequis JS manquant** (`.includes()`, `.trim().toUpperCase()`, ternaire). |
| `web-c2-e1` | 2 | n1 | Construire une page HTML5 sémantique | 3 | **Prérequis JS manquant** (`.map()`, `.split('|')`, `.join(' ')` en Node.js pour un exo HTML n1). |
| `web-c2-e2` | 2 | n2 | Tableau HTML accessible avec caption et th | 3 | **Prérequis JS manquant** (boucles/tableaux JS en Ch. 2). |
| `web-c2-e3` | 2 | n3 | Plan de titres HTML et validation sémantique | 3 | **Prérequis JS manquant** (`.map()`, destructuration, objet, boucle de comparaison). |
| `web-c3-e1` | 3 | n2 | Formulaire e-mail HTML5 et retour d’état | 4 | **Note de brouillon dans le brief (`:346`)** : `(échappez ", <, > dans value si besoin? Ici entrées simples alphanumériques)` ; prérequis JS manquant. |
| `web-c3-e2` | 3 | n3 | Indicateur HTML/CSS de force de mot de passe | 3 | **Prérequis JS (`RegExp`) non enseigné + CSS minifié exact** (`:396` tolérance zéro d’espacement/retour ligne). |
| `web-c3-e3` | 3 | n3 | Neutraliser une injection XSS dans un composant HTML | 3 | **Leçon Ch. 3 corrompue en miroir (`chapitre3.html:180-184`)** : l’apprenant cherchant la syntaxe `echapper()` dans le cours lit un code cassé ; prérequis JS `.replace(/.../g)` avant Ch. 6. |
| `web-c4-e1` | 4 | n2 | Feuille CSS : variables et spécificité des cartes | 3 | **Notions absentes de Ch. 4** : `:root{--accent:...}`, `var(--accent)` et BEM `.carte--top` jamais enseignés ; CSS minifié exact. |
| `web-c4-e2` | 4 | n3 | Comparateur visuel content-box vs border-box | 3 | Calcul pertinent avec Aperçu Web, mais impose JS + CSS minifié exact sur 1 ligne (`:526`). |
| `web-c4-e3` | 4 | n3 | Échelle typographique CSS en rem et px | 3 | Bonne notion, impose JS (`.toFixed(2)`, destructuration imbriquée) avant Ch. 6. |
| `web-c5-e1` | 5 | n2 | Rangée Flexbox réelle avec display: flex et gap | 3 | Calcul de gouttières utile, mais impose `Array.from` + CSS minifié exact (`:618`). |
| `web-c5-e2` | 5 | n2 | Grille CSS responsive selon la largeur d’écran | 4 | Bonne logique responsive, mais impose `Array.from` + CSS minifié exact (`:657`). |
| `web-c5-e3` | 5 | n3 | Placement explicite grid-row et grid-column | 3 | Formules 1-indexées fournies ; `grid-row`/`grid-column` numériques peu détaillés en Ch. 5 ; CSS minifié exact. |
| `web-c6-e1` | 6 | n2 | Construire une liste HTML réelle depuis des données | 4 | Bon exercice ; utilise `.pop()` + `.join(' ')` non vus en Ch. 6. |
| `web-c6-e2` | 6 | n3 | Tableau d’admis filtré et trié en HTML | 4 | Bon exercice aligné sur Ch. 6 §3 (`filter`, `sort`, `localeCompare`), noms à espaces non précisés au brief. |
| `web-c6-e3` | 6 | n3 | Compteur DOM interactif avec état initial et événements | 3 | **DÉFAUT CRITIQUE (`:833-870`)** : les `tests` imposent mot pour mot une IIFE minifiée en ES5 **`var`** + `getElementById`, contredisant **Ch. 6 §2** (qui bannit `var`), **Ch. 6 §4** (`querySelector`) et **`hints[1]` (`:846`, qui dit d’écrire `let total = TOTAL, val = VAL`)** — suivre l’indice fait échouer les tests ! |

### Audit des pages transversales (`atelier.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`)
- **[b1-prog-web/atelier.html](file:///home/rd/Desktop/proba/b1-prog-web/atelier.html)** (**DÉFAUT CRITIQUE**) :
  - `:85-86` (`pages.js:170`): le starter exécutable contient un saut de ligne littéral au milieu de la chaîne JS :
    `const lignes = fs.readFileSync(0, "utf8").trim().split("` *(retour à la ligne)* `");`
    Cela provoque immédiatement `SyntaxError: Unterminated string literal` si l’apprenant clique sur « Exécuter » !
  - `:77` (`pages.js:154`): `data-stdin=""` est vide alors que `:114` dit *« Quatre lignes attendues... »* (`pages.js:212` tutoie : *« déplie ... et saisis-les »*, et `:110` mêle *« Modifiez ... change »*).
- **[b1-prog-web/chapitres/formules.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/formules.html)** (`:216-217`) : Exactement le même bug `SyntaxError` dans le bloc `<pre><code>` du Mémo (`split("` + retour ligne + `")`).
- **[b1-prog-web/exercices/exercices.html](file:///home/rd/Desktop/proba/b1-prog-web/exercices/exercices.html)** :
  - `:6,9` : `<title>Exercices &amp;amp; projet intégrateur — Prog. Web B1</title>` — **double échappement `&amp;amp;`** visible dans l’onglet du navigateur.
  - `:143-144` : même bug `SyntaxError` dans le corrigé de l’exercice d’approfondissement 4 (`split("` + retour ligne + `")`).
  - `:65-68, 98, 125, 127` : mélange permanent de vouvoiement (`Décomposez`, `Calculez`, `Convertissez`, `Triez`, `Écrivez`) et tutoiement (`Classe`, `Compte`, `Échappe`, `explique`, `Justifie et propose`, `Explique`) dans les mêmes listes `<ol>`.
  - `:156-277` : excellent projet intégrateur cohérent (relevé de notes HTML5 + CSS Grid/Flexbox + DOM JS avec `textContent = ""`).
- **[b1-prog-web/chapitres/simulateur-examen.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/simulateur-examen.html)** : Barèmes justes (`/20` + `/20`), mais Q9 et Q10 du QCM final (`:216,225`) sont des doublons exacts de Ch. 6 Q5 et Q6, et `pages.js:618-620` écrit les paliers de maîtrise en tutoiement (`reprends`, `refais`, `cible`).
- **[b1-prog-web/chapitres/cartes.html](file:///home/rd/Desktop/proba/b1-prog-web/chapitres/cartes.html)** : Propre (30 flashcards), avec un quasi-doublon entre Module 1 carte 5 (`:71` *« À quoi sert l’attribut defer sur un script ? »*) et Module 6 carte 1 (`:112` *« Que fait l’attribut defer ? »*).

---
