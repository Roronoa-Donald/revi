# Audit du cours : b1-php — PHP (B1)
> **Navigation Cours `b1-php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-php` (Niveau **B1**, type : `manual`) |
| **Chapitres & Accès** | **8** chapitres (1 gratuit / 7 protégés — badge Ch. 2 : `N/A`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **22/48 (45.8 % strict)**, **29/48 (60.4 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **58** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **24** exercices (php: 24) totalisant **80** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `php` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant du cours** : `b1-php` ([server/courses.js](file:///home/rd/Desktop/proba/server/courses.js), [server/exercises/b1-php.js](file:///home/rd/Desktop/proba/server/exercises/b1-php.js))
- **Domaine & Niveau** : Développement Web côté serveur en PHP procédural et accès MySQL avec PDO (entrée/sortie CLI, types, opérateurs, chaînes, conditions, boucles, tableaux indexés, fonctions, tableaux associatifs, formulaires `$_POST`, sessions `$_SESSION`, requêtes préparées PDO), **Bachelor 1 (B1)** — tronc commun S2.
- **Architecture éditoriale** : Cours **rédigé manuellement en HTML** (`b1-php/index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html`..`chapitre8.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`), avec injection des labs de code depuis [server/exercises/b1-php.js](file:///home/rd/Desktop/proba/server/exercises/b1-php.js) via `scripts/generate-code-labs.js`.
- **Statistiques exactes observées** :
  - **8 chapitres** (`chapitre1.html` à `chapitre8.html`) : Ch. 1 en accès libre (`sommaire.html:48`), Ch. 2–8 protégés (`B1 et plus`).
  - **58 QCM interactifs** : **48 QCM de chapitre** (6 questions par chapitre × 8 chapitres, options mélangées côté client par Fisher-Yates dans `b1-php/assets/js/cours.js:42-71` malgré un placement statique cyclique exact `correct_indices = [0, 1, 2, 0, 1, 2]` dans le HTML de tous les chapitres) + **10 QCM sécurisés dans le simulateur d’examen** (`simulateur-examen.html:238`, réponses en `server/exercises/handwritten-exam-qcm.js:209-310`).
  - **9 exercices écrits d’examen blanc** sur [simulateur-examen.html](file:///home/rd/Desktop/proba/b1-php/chapitres/simulateur-examen.html) : Examen 1 (`/4 + /5 + /4 + /3 + /4 = 20/20`) et Examen 2 (`/5 + /5 + /5 + /5 = 20/20`).
  - **58 flashcards** sur [cartes.html](file:///home/rd/Desktop/proba/b1-php/chapitres/cartes.html) (`<div class="fc">`).
  - **24 exercices interactifs exécutables** (`php-c1-e1` à `php-c8-e3`, 3 par chapitre, tous en `language: "php"` CLI via `fgets(STDIN)`), dont **24/24 solutions de référence passent `runTests` et concordent avec `examples[0]`** sous `php` réel.
  - **1 atelier bac à sable PHP** ([atelier.html](file:///home/rd/Desktop/proba/b1-php/atelier.html)) et **1 page d’exercices supplémentaires + projet intégrateur « Mini-boutique en ligne de commande »** ([exercices/exercices.html](file:///home/rd/Desktop/proba/b1-php/exercices/exercices.html)).
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Le syllabus officiel `B1COM0306` indique `Prérequis : N/A` (`SYLLABUS_Développement Web  PHP ,XML et AJAX.pdf`), et le Ch. 1 part de zéro sur PHP tout en renvoyant parfois au cours d’algorithmique (`chapitre4.html:148`).
  - *Réels* : Notions de base de terminal/ligne de commande (`STDIN`, `\n`), algorithmique élémentaire (variables, boucles, recherche, tri par sélection), notions SQL (`SELECT`, `INSERT`, `WHERE`) et architecture client/serveur HTML (`form`, `POST`, HTML vs texte brut).
- **Objectifs annoncés vs couverts** :
  - *Syllabus officiel B1* (`SYLLABUS_Développement Web  PHP ,XML et AJAX.pdf`) : **PHP + XML + AJAX** sur 32 heures.
  - *Cours publié* ([sommaire.html](file:///home/rd/Desktop/proba/b1-php/sommaire.html)) : couvre uniquement la brique **PHP procédural + PDO**, en omettant **100 % de XML et d’AJAX** pourtant prévus au syllabus et présents dans les supports bruts (`xml.pdf`, `TP1.pdf`, pourtant cités en source de chaque chapitre !).
- **Verdict critique global** : **PARTIELLEMENT NON CONFORME (socle PHP solide et exécutable, mais graves défauts de rendu KaTeX/flashcards, 9 `takeaway` décalés/erronés, incohérences ponctuelles et omission totale de XML & AJAX du syllabus officiel B1COM0306)**.
  - **Points solides** : Progression PHP très claire du premier script CLI jusqu’à PDO préparé, exercices gradués et 24/24 testables sur vrai interpréteur PHP, insistance constante sur l’égalité stricte `===`, `isset()`, les requêtes préparées et `htmlspecialchars`.
  - **Défaillances critiques et élevées** :
    1. **Omission totale des modules XML et AJAX** du syllabus officiel `B1COM0306` alors même que `TP1` (`TP1.pdf`, un TP XML/`xmllint`) est cité dans le pied de page de tous les chapitres comme source !
    2. **Destruction d’identifiants PHP sur 11 flashcards** de [cartes.html](file:///home/rd/Desktop/proba/b1-php/chapitres/cartes.html#L54-L103) (variables `$nom`, `$tab`, `$_POST`, `$_SESSION`, `$stmt`, etc. effacées lors d’un passage antérieur, laissant ` = valeur;`, `<code></code>`, ` = ( >= 10) ? ...`).
    3. **Collisions KaTeX `$ ... $` actives** sur les pages PHP (`chapitre1.html`, `chapitre4.html`, `chapitre5.html`, `chapitre6.html`, `chapitre7.html`, `simulateur-examen.html`) : le script `renderMathInElement(document.body, ...)` avec `{left: "$", right: "$", display: false}` n’ignore que `pre, code, script, style, textarea`, transformant en formules LaTeX italiques les paires de variables PHP situées dans les `<button class="opt">`, `<td>`, `<p>` et `<li>` — aggravé en `chapitre4.html:288-290` par une faute de syntaxe (`$i = n` sans `$` devant `n`) !
    4. **9 `takeaway` faux, hors sujet ou en contradiction avec l’énoncé/solution** dans [server/exercises/b1-php.js](file:///home/rd/Desktop/proba/server/exercises/b1-php.js) (`php-c3-e1`, `c4-e1`, `c4-e2`, `c5-e1`, `c5-e2`, `c6-e1`, `c8-e1`, etc.) + apostrophes supprimées systématiquement + sauts de ligne littéraux dans les starters C6–C8.

---


---

## CONSTATS_PROVISOIRES

- **`SRC-C05-01` — Gravité : `CRITIQUE` — Omission complète de XML et AJAX du syllabus officiel `B1COM0306`, malgré la citation trompeuse de `TP1` en pied de page**
  - **Preuves** : `SYLLABUS_Développement Web  PHP ,XML et AJAX.pdf` définit l’UE `B1COM0306` autour de **PHP, XML et AJAX** (appuyée par `xml.pdf` et `TP1.pdf` dans `/home/rd/Desktop/proba_archives_raw/cours B1 IT/php/`). Le cours publié [b1-php/sommaire.html:48-55](file:///home/rd/Desktop/proba/b1-php/sommaire.html#L48-L55) ne contient aucun chapitre sur XML ni sur AJAX, tout en citant `TP1` comme source à [chapitre2.html:396](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre2.html#L396) et [chapitre8.html:421](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre8.html#L421).
  - **Impact** : Impasse sur 2 des 3 composantes du syllabus officiel B1 ; un étudiant se préparant uniquement sur la plateforme échoue sur toute question XML (`well-formed` vs valide, `xmllint`, `SimpleXML`) ou AJAX (`fetch` vers script PHP).
  - **Remédiation** : Ajouter a minima 2 chapitres dédiés (Ch. 9 : XML bien formé/valide & manipulation en PHP ; Ch. 10 : AJAX client `fetch` + endpoint PHP JSON/XML) ou préciser explicitement en page d’accueil que le module couvre uniquement le volet PHP/PDO de `B1COM0306` et retirer la fausse attribution `TP1` des chapitres PHP.

- **`PED-C05-01` — Gravité : `CRITIQUE` — 11 flashcards de `cartes.html` amputées de leurs noms de variables `$var` (cartes illisibles)**
  - **Preuves** : [b1-php/chapitres/cartes.html:54,61,68,82,89,96,103](file:///home/rd/Desktop/proba/b1-php/chapitres/cartes.html#L54) contient notamment `Avec  = valeur;`, `"Bonjour "`, ` =  . " " . ;`, `explode(, )`, ` = ( >= 10) ? ...`, `[] = ;`, `return [, ];`, `<code></code>` pour `$_POST` et `$_SESSION`, et `->fetchAll(PDO::FETCH_ASSOC)`.
  - **Impact** : Des syntaxes fausses et des questions sans sujet (*« Quel est le rôle de la superglobale en PHP ? »*) désorientent l’apprenant en révision espacée.
  - **Remédiation** : Restaurer tous les identifiants `$nom`, `$a`, `$b`, `$tab`, `$_POST`, `$_SESSION`, `$stmt` échappés proprement dans des balises `<code>` (hors interprétation de regex JS/shell `$var`).

- **`PED-C05-02` — Gravité : `CRITIQUE` — Collisions KaTeX `$ ... $` généralisées sur les expressions PHP hors `<code>` et erreur de syntaxe `$i = n` dans le QCM du Ch. 4**
  - **Preuves** : `renderMathInElement(document.body, ...)` avec `{left: "$", right: "$", display: false}` n’ignore que `pre, code, script, style, textarea`, provoquant le rendu LaTeX involontaire de dizaines de variables PHP dans les tableaux, paragraphes et boutons QCM : [chapitre1.html:122,148-150,294,351](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre1.html#L148-L150), [chapitre4.html:80,288-290,361](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre4.html#L288-L290), [chapitre5.html:318-320](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre5.html#L318-L320), [chapitre6.html:316,342](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre6.html#L316), [chapitre7.html:109,302-303,318,376](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre7.html#L109), [simulateur-examen.html:297](file:///home/rd/Desktop/proba/b1-php/chapitres/simulateur-examen.html#L297). De plus, [chapitre4.html:288-290](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre4.html#L288-L290) écrit `for ($i = n; ...)` sans `$` devant `n`.
  - **Impact** : Les expressions PHP apparaissent tronquées ou transformées en italiques mathématiques collées sans espaces (`i=n; i`), exactement sur des QCM clés de syntaxe PHP.
  - **Remédiation** : Supprimer le délimiteur `$...$` de l’auto-rendu KaTeX sur tout le cours `b1-php` (qui n’utilise pas de formules LaTeX en `$...$`) ou encapsuler toute expression PHP dans `<code>...</code>` ; corriger `n` → `$n` dans `chapitre4.html:288-290`.

- **`EXO-C05-01` — Gravité : `ÉLEVÉE` — 7 `takeaway` faux, contradictoires ou hors programme + apostrophes supprimées dans `server/exercises/b1-php.js`**
  - **Preuves** : [server/exercises/b1-php.js](file:///home/rd/Desktop/proba/server/exercises/b1-php.js) : `php-c3-e1:286` (parle de `===` sur un exo `>=`), `php-c4-e1:405` (`$i >= 0` faux, off-by-one vs `$i >= 1`), `php-c4-e2:442` (`foreach` avant Ch. 5), `php-c5-e1:528` (`explode()` absent de l’exo), **`php-c5-e2:577`** (dit `-1` au lieu de `"absent"`), `php-c6-e1:677` (typage strict non enseigné), `php-c6-e3:788` (« associatif » au lieu d’indexé), `php-c8-e1:986` (`!empty` et `filter_var` jamais enseignés), ainsi que des apostrophes manquantes sur la quasi-totalité des takeaways (`l opérateur`, `d entrée`, `l indice`, etc.) et des sauts de ligne littéraux non échappés dans les starters `php-c6-e1..c8-e2` (`:653,695,749,807,858,906,1005`).
  - **Impact** : Le récapitulatif affiché après validation enseigne des règles fausses ou hors chapitre ; les starters générés contiennent des sauts de ligne au milieu de `"..."`.
  - **Remédiation** : Réécrire et corriger tous les `takeaway` pour qu’ils reflètent strictement l’énoncé, la solution et les notions vues au chapitre, rétablir les apostrophes françaises, et remplacer `\n` par `\\n` dans les littéraux JS de C6–C8.

- **`LANG-C05-01` — Gravité : `ÉLEVÉE` — Rupture pratique sur le Ch. 8 : `$_POST`, `$_SESSION` et `PDO` jamais testés en exercice réel**
  - **Preuves** : [chapitre8.html:67-157](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre8.html#L67-L157) enseigne `$_POST`, `htmlspecialchars()`, `session_start()`, `new PDO()` et `prepare()`/`execute()`, mais `php-c8-e1`, `php-c8-e2` et `php-c8-e3` ([server/exercises/b1-php.js:950-1090](file:///home/rd/Desktop/proba/server/exercises/b1-php.js#L950-L1090)) restent du PHP CLI sur tableaux associatifs. De plus `PDO::FETCH_ASSOC` est absent du Ch. 8 bien qu’évoqué en `cartes.html:103` et `php-c8-e2:1039`.
  - **Impact** : L’étudiant n’écrit jamais une seule requête préparée PDO ou lecture `$_POST` dans l’atelier de code avant l’examen écrit.
  - **Remédiation** : Expliquer `PDO::FETCH_ASSOC` et `fetchAll()`/`fetch()` en Ch. 8 §4, et ajouter au Ch. 8 des exercices CLI utilisant SQLite (`new PDO('sqlite::memory:')` supporté nativement par PHP CLI !) ou simulant `$_POST` / `htmlspecialchars()` réellement exécutés en PHP.

- **`PED-C05-03` — Gravité : `MOYENNE` — Erreurs dans `exercices/exercices.html`, doublons au simulateur, et incohérence sur `$max = 0` + défauts rédactionnels**
  - **Preuves** : [b1-php/exercices/exercices.html:119,149-152,159](file:///home/rd/Desktop/proba/b1-php/exercices/exercices.html#L119) (corrigé oublie d’afficher le reste de `$montant` ; note de brouillon `prixBillet — en fait article quantite prix` publiée) ; [b1-php/index.html:72](file:///home/rd/Desktop/proba/b1-php/index.html#L72) (`interpollation`) ; [chapitre6.html:78](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre6.html#L78) (`La déclaration exécute rien`) ; [chapitre8.html:315,342](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre8.html#L315) (faute de syntaxe + doublon Q6 de `chapitre7.html:336`) ; [simulateur-examen.html:65,105,219,240-318](file:///home/rd/Desktop/proba/b1-php/chapitres/simulateur-examen.html#L105) et [chapitre7.html:123](file:///home/rd/Desktop/proba/b1-php/chapitres/chapitre7.html#L123) (`$max = 0;` contredisant Ch. 5 ; 6/10 QCM copiés des chapitres ; mélange tu/vous).
  - **Remédiation** : Corriger ces fautes, afficher `echo "Reste : $montant\n";` dans le corrigé de rendu de monnaie, initialiser `$max` au premier élément ou `PHP_INT_MIN` / sentinelle de premier tour, et renouveler les 10 QCM de l’examen blanc.
