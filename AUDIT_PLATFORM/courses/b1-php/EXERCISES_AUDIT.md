# Audit du cours : b1-php — PHP (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Évaluation transversale sur les 12 critères ([server/exercises/b1-php.js](file:///home/rd/Desktop/proba/server/exercises/b1-php.js))
1. **Objectif** : Clair et adapté dans les 24 exercices.
2. **Préparation** : Bonne sur Ch. 1–7 (les leçons préparent les fonctions et structures exactes) ; décalage sur `php-c4-e2` (interdit `array_sum()` avant le Ch. 5) et Ch. 8 (les exercices CLI ne testent ni `$_POST`, ni `$_SESSION`, ni PDO).
3. **Consigne** : Précise sur le format attendu ligne par ligne ; à noter que `php-c6-e1..e3`, `c7-e1..e3`, `c8-e2` ont un saut de ligne non échappé (`echo "...\n"` littéral dans la template JS de `starter`, visible dans l’HTML généré par ex. `chapitre6.html:276-277`, `chapitre8.html:219-220`).
4. **Contexte** : Réaliste (commande, notes, tramway, livraison, inventaire, fréquence de mots, validation formulaire).
5. **Entrées** : Uniformes en CLI (`fgets(STDIN)`, 1 valeur ou couple par ligne) et clairement illustrées.
6. **Sortie** : Format exact spécifié (`2 décimales`, `absent`, espaces) et visible via `examples[0]`.
7. **Contraintes** : Interdictions explicites pertinentes (`sort()` en `c5-e3`, `array_sum()`/`max()` en `c6-e3`), mais `c4-e2` interdit `array_sum()` non encore vu et `c4-e3` interdit `pow()`/`**` dont seule `**` était vue en Ch. 2.
8. **Exemple** : Tous les 24 exercices ont un `examples[0]` visible et cohérent (`ex0Match = 24/24`).
9. **Format (`php`)** : Pertinent pour Ch. 1–7 ; insuffisant pour Ch. 8 où PDO/Formulaires/Sessions sont seulement simulés en CLI.
10. **Correction (`tests` & `solution`)** : **24/24** passent sous `php` réel via `runTests`. Point de fragilité : dans `php-c7-e2:879`, si deux lignes partagent le même nom, la solution écrase (`=`) au lieu d’additionner (`+=`) (les jeux de tests évitent les doublons mais l’énoncé parle d’« inventaire »).
11. **Feedback (`takeaway` + hints)** : **Très dégradé sur le plan éditorial** — quasi-totalité des `takeaway` dépourvus d’apostrophes (`d affichage`, `l opérateur`, `l indice`, `d entrée`, `l insertion`, `N appliquez`), et **7 `takeaway` contredisent l’exercice ou introduisent des notions absentes du cours**.
12. **Difficulté** : Graduation fluide de `n1` (Ch. 1) à `n5` (Ch. 6–8).

### Tableau exhaustif des 24 exercices (`server/exercises/b1-php.js`)

| ID | Ch | Niv | Titre | Tests | Verdict 12 critères & défauts précis |
| :--- | :-: | :-: | :--- | :-: | :--- |
| `php-c1-e1` | 1 | n1 | Bonjour la promotion | 3 | Bon (`n1`), `takeaway:52` apostrophe manquante (`qu il`). |
| `php-c1-e2` | 1 | n2 | Fiche produit | 3 | Bon, `takeaway:88` apostrophe manquante (`l opérateur`). |
| `php-c1-e3` | 1 | n2 | Total de commande | 3 | Bon, `takeaway:124` apostrophe manquante (`d additionner`). |
| `php-c2-e1` | 2 | n2 | Moyenne de trois notes | 3 | Bon (`number_format` bien préparé en §3). |
| `php-c2-e2` | 2 | n2 | Inspecter une chaîne | 3 | Bon (`strlen` + `strtoupper`). |
| `php-c2-e3` | 2 | n3 | Remplir la cabine | 3 | Bon (`intdiv` + `%`). |
| `php-c3-e1` | 3 | n2 | Mention du semestre | 3 | **`takeaway` hors sujet (`:286`)** : vante `===` alors que l’exercice n’utilise que `>=` sur entiers ! |
| `php-c3-e2` | 3 | n3 | Frais de livraison | 3 | Bon ; `takeaway:326` apostrophe manquante (`N appliquez`, `qu une`) et parle de HT/TTC absent. |
| `php-c3-e3` | 3 | n3 | Tarif du tramway | 3 | Bon ; `takeaway:365` apostrophe manquante (`d éligibilité`) et mentionne `&&` alors que la solution n’utilise que `||`. |
| `php-c4-e1` | 4 | n2 | Compte à rebours | 3 | **`takeaway` faux (off-by-one, `:405`)** : écrit `$i >= 0` alors que l’énoncé et le corrigé exigent de s’arrêter à **`1`** (`$i >= 1`) ! Apostrophe manquante (`l indice`, `jusqu à`). |
| `php-c4-e2` | 4 | n3 | Somme des entiers de 1 à n | 3 | **Prérequis anticipé + `takeaway` décalé (`:414,442`)** : interdit `array_sum()` (vu au Ch. 5) et le `takeaway` cite `foreach` (vu au Ch. 5). |
| `php-c4-e3` | 4 | n4 | Puissances de deux | 3 | Bon (couvre `n=1..20`) ; interdit `pow()` non vu dans le cours. |
| `php-c5-e1` | 5 | n3 | Somme et moyenne des notes | 3 | **`takeaway` faux (`:528`)** : parle d’`explode()` sur une ligne alors que l’entrée est 1 note par ligne et que la solution ne l’utilise pas ! Apostrophe manquante (`d entrée`, `d agréger`). |
| `php-c5-e2` | 5 | n3 | Recherche dans un tableau | 3 | **`takeaway` contradictoire (`:577`)** : dit de renvoyer **`-1`** si absent alors que la consigne et les tests exigent **`"absent"`** (et position 1-based vs indice) ! |
| `php-c5-e3` | 5 | n4 | Trier sans sort() | 5 | Bon algorithme et bons tests (`Doublons`, ordre inverse) ; `takeaway:632` apostrophe manquante (`d utiliser`). |
| `php-c6-e1` | 6 | n3 | Une fonction de bienvenue | 3 | **`starter`/`solution` saut de ligne littéral (`:653,675`)** ; **`takeaway:677` hors programme** (conseille le typage strict/déclaration de types non enseigné en Ch. 6). |
| `php-c6-e2` | 6 | n4 | Fonction tarif | 3 | **`starter`/`solution` saut de ligne littéral (`:695,723`)** ; logique de retour précoce pertinente. |
| `php-c6-e3` | 6 | n5 | `stats()` — moyenne et maximum | 4 | **`starter`/`solution` saut de ligne littéral (`:749,786`)** ; `takeaway:788` apostrophe manquante (`l appelant`) et parle de tableau « associatif » alors que le corrigé renvoie un indexé `[moyenne, max]`. |
| `php-c7-e1` | 7 | n3 | Mentions par correspondance | 4 | **`starter`/`solution` saut de ligne littéral (`:807,838`)** ; note : aucune garde `isset` si une note `< 1` ou `> 10` arrivait, malgré le réflexe enseigné en Ch. 7 §1. |
| `php-c7-e2` | 7 | n4 | Inventaire du magasin | 4 | **`starter` saut de ligne littéral (`:858`)** ; `takeaway:888` cite `foreach ($stock as $produit => $qte)` alors que le corrigé n’utilise pas la clé (`foreach ($stock as $quantite)`). |
| `php-c7-e3` | 7 | n5 | Le mot le plus fréquent | 4 | **`starter` saut de ligne littéral (`:906`)** ; `takeaway:943` mentionne `??` avant Ch. 8 et manque d’apostrophe (`d extraire`). |
| `php-c8-e1` | 8 | n3 | Valider un formulaire | 3 | **Simulation CLI sans `$_POST`** ; **`takeaway:986` hors cours** (cite `!empty` et `filter_var` jamais enseignés dans les chapitres !) + apostrophes manquantes. |
| `php-c8-e2` | 8 | n4 | Parcourir des résultats comme PDO | 4 | **`starter` saut de ligne littéral (`:1005`)** ; simulation CLI sans PDO ni `PDO::FETCH_ASSOC` réel (`takeaway:1039`). |
| `php-c8-e3` | 8 | n5 | Contrôler les données avant l’INSERT | 4 | Simulation CLI pure sans requête `INSERT` ni `prepare()` ; `takeaway:1089` apostrophes manquantes (`l insertion`, `l intégrité`). |

### Audit des pages transversales (`index.html`, `sommaire.html`, `atelier.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`)
- **[b1-php/index.html](file:///home/rd/Desktop/proba/b1-php/index.html)** (`:72`) : Faute d’orthographe visible en page d’accueil : *« interpollation »* (avec deux `l`).
- **[b1-php/chapitres/cartes.html](file:///home/rd/Desktop/proba/b1-php/chapitres/cartes.html)** (**DÉFAUT CRITIQUE**) :
  - **11 flashcards corrompues** par suppression des identifiants PHP `$variable` dans les réponses :
    - Module 1 (`:54`) : `Avec  = valeur;` et `"Bonjour "` (au lieu de `"Bonjour $nom"`).
    - Module 2 (`:61`) : ` =  . " " . ;`, `explode(, )`, `implode(, )`.
    - Module 3 (`:68`) : ` = ( >= 10) ? "Admis" : "Ajourné";`.
    - Module 5 (`:82`) : `[] = ;`.
    - Module 6 (`:89`) : `return [, ];`, `[, ] = f();`.
    - Module 7 (`:96`) : `Pour chaque valeur <code></code> : [] = ([] ?? 0) + 1;` et `array_merge(, )` et `[..., ...]`.
    - Module 8 (`:103`) : `Quel est le rôle de la superglobale <code></code> en PHP ?` (carte illisible — manque `$_POST` !), `accéder aux données persistantes de <code></code>` (manque `$_SESSION`), `En appelant ->fetchAll(PDO::FETCH_ASSOC)` (manque `$stmt`, et `fetchAll` n’est même pas enseigné en Ch. 8 !).
  - Tutoiement isolé à `:65` (`ordonne`).
- **[b1-php/chapitres/simulateur-examen.html](file:///home/rd/Desktop/proba/b1-php/chapitres/simulateur-examen.html)** :
  - Barèmes exacts (`/20` et `/20`), mais **Examen 1 Ex. 3 (`:105`)** initialise `$max = 0;` (incorrect si quantités négatives ou nulles, contraire à Ch. 5), **Ex. 1 (`:65`)** tutoie (`Trace l'exécution`) puis **Examen 2 Ex. 4 (`:219`)** mêle vouvoiement et tutoiement dans la même phrase (*« Identifiez-les et corrige-les »*).
  - **6 doublons exacts sur 10** dans le QCM final (`:240` = Ch. 1 Q2 ; `:264` = Ch. 3 Q2 ; `:271` = Ch. 5 Q3 ; `:297` = Ch. 7 Q2 + **collision KaTeX** sur `foreach ($tab as $cle => $valeur)` ! ; `:318` = Ch. 8 Q5) ; de plus les questions `simulateur-examen` Q3, Q6, Q8, Q10 sont quasi identiques aux QCM de chapitre.
- **[b1-php/exercices/exercices.html](file:///home/rd/Desktop/proba/b1-php/exercices/exercices.html)** :
  - `:50` : tutoiement/vouvoiement mêlé (*« Lisez un mot et affiche sa longueur... »*).
  - `:119` vs `:149-152` : l’énoncé demande explicitement *« Décomposer un montant en billets (50, 20, 10) **et afficher le reste** »*, mais le corrigé (`:149-152`) calcule `$montant %= $billet;` sans jamais afficher `echo $montant` à la fin !
  - `:159` : note de brouillon/autocorrection éditoriale laissée en clair dans l’énoncé du projet intégrateur : *« (format `article quantite prixBillet` — en fait `article quantite prix`, une ligne par référence...) »* !
- **[b1-php/atelier.html](file:///home/rd/Desktop/proba/b1-php/atelier.html)** (`:81`) : Le starter de la zone libre initialise `$max = 0;` contrairement à la règle du Ch. 5.
- **[b1-php/chapitres/formules.html](file:///home/rd/Desktop/proba/b1-php/chapitres/formules.html)** : Propre dans ses `<pre><code>` (KaTeX ignoré dans `<pre>`/`<code>`), couvre bien Ch. 1–8.

---
