# Audit du cours : b1-robotique — Club de Robotique — programmer, simuler, contrôler (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-robotique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

**Légende des 12 critères** :
1. **Obj.** (Objectif clair) · 2. **Prép.** (Préparation dans la leçon) · 3. **Cons.** (Consigne univoque) · 4. **Ctx.** (Contexte réaliste) · 5. **Entr.** (Entrées / données fournies) · 6. **Sortie** (Format de sortie spécifié) · 7. **Contr.** (Contraintes précisées) · 8. **Ex.** (Exemple visible et fidèle) · 9. **Format** (Pertinence `analyse` vs Python/Arduino) · 10. **Corr.** (Tolérance / exactitude de `tests`) · 11. **Fdbk** (Feedback utile sans fuite ni blocage) · 12. **Diff.** (Difficulté adaptée B1).

*(Note transversale : en mode `analyse`, `server/exercises/index.js` et `grading-policy.js` masquent `example.expected`, suspendent toute trace dans `grading-evidence.json`, et `publicFeedback` renvoie le message générique `'Réponse incorrecte. Vérifiez vos calculs ou votre raisonnement.'` — le critère **Fdbk** est donc systématiquement `⚠` pour les 18 exercices, et **Format** est systématiquement `KO` pour les exercices algorithmiques qui devraient exécuter du Python/MicroPython ou C Arduino).*

| ID | Titre (Ch / Niv) | Obj. | Prép. | Cons. | Ctx. | Entr. | Sortie | Contr. | Ex. | Format | Corr. | Fdbk | Diff. | Verdict synthétique |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `rb-c1-e1` | La première mise en route de l'aspirateur (C1/n1) | OK | ⚠ | OK | OK | OK | OK | OK | OK | ⚠ | OK | ⚠ | OK | Compréhension conceptuelle acceptable mais `analyse` passif. |
| `rb-c1-e2` | Calculatrice de bord (C1/n1) | OK | KO | KO | ⚠ | KO | KO | KO | KO | KO | KO | ⚠ | ⚠ | **Critique** : format `[Cas]` hérité, `# Données :`, préfixes cachés, `cas:3` négatifs `//`/`%` non enseignés. |
| `rb-c1-e3` | Le rapport de tournée du robot d'inventaire (C1/n2) | OK | KO | ⚠ | OK | OK | KO | KO | OK | KO | KO | ⚠ | OK | **Critique** : Q3 enseigne à tort que `:.2f` affiche `,` ; `"22,50 s"` refusé. |
| `rb-c2-e1` | L'auto-test de la LED de l'aspirateur (C2/n1) | OK | OK | OK | OK | OK | OK | OK | OK | KO | OK | ⚠ | OK | Trace manuelle propre mais devrait être exécutée en boucle réelle. |
| `rb-c2-e2` | La LED témoin du suiveur de ligne (C2/n2) | OK | OK | OK | OK | OK | OK | OK | OK | KO | OK | ⚠ | OK | Bon énoncé de trace, mais bloqué en mode rédactionnel. |
| `rb-c2-e3` | Le feu tricolore du carrefour (C2/n2) | OK | OK | OK | OK | OK | OK | OK | OK | KO | OK | ⚠ | OK | Cohérent avec Ch2, mais aucune simulation temporisée réelle. |
| `rb-c3-e1` | Les allées paires du robot d'inventaire (C3/n1) | OK | OK | OK | OK | OK | OK | OK | OK | KO | OK | ⚠ | OK | `EstPair` devrait être écrit/testé en code. |
| `rb-c3-e2` | Les caisses à numéro premier du bras (C3/n2) | OK | ⚠ | OK | ⚠ | OK | OK | OK | OK | KO | OK | ⚠ | ⚠ | Hors thème robotique/sources (primalité $\sqrt{x}$). |
| `rb-c3-e3` | Le freinage anti-collision de l'aspirateur (C3/n3) | OK | ⚠ | OK | OK | OK | ⚠ | OK | OK | KO | OK | ⚠ | OK | Q5 saute brusquement à la sonde d’humidité `ALERTE SEC`. |
| `rb-c4-e1` | Le tri des mesures du robot d'inventaire (C4/n2) | OK | OK | OK | OK | OK | OK | OK | OK | KO | OK | ⚠ | OK | Tri à bulles déroulé uniquement sur papier. |
| `rb-c4-e2` | Le registre d'entretien des robots du club (C4/n3) | OK | KO | OK | OK | OK | OK | OK | OK | KO | OK | ⚠ | OK | Le Ch4 montre `l’extraction des champs` cassé en préparation. |
| `rb-c4-e3` | La recherche dichotomique de la référence 47 (C4/n3) | OK | ⚠ | OK | OK | OK | OK | OK | OK | KO | OK | ⚠ | ⚠ | Hors sources PDF ; déroulé manuel d’indice médian délicat. |
| `rb-c5-e1` | Le départ sécurisé du suiveur de ligne (C5/n1) | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | ⚠ | OK | Adapté à de la logique booléenne, mais pas de schéma/C/HDL. |
| `rb-c5-e2` | Le compteur binaire du bras robotisé (C5/n2) | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | ⚠ | OK | Cohérent avec la leçon sur l’additionneur complet. |
| `rb-c5-e3` | Le journal de bord chiffré du club (C5/n3) | OK | OK | OK | ⚠ | OK | KO | ⚠ | OK | KO | KO | ⚠ | OK | **Élevée** : Q3 accepte `"c"` minuscule malgré le test de casse, Q6 rejette `"1 position"`. |
| `rb-c6-e1` | L'afficheur de zone du robot d'inventaire (C6/n2) | OK | OK | OK | OK | OK | OK | OK | OK | KO | OK | ⚠ | OK | Pure lecture de table de correspondance ; pas de commande de broches. |
| `rb-c6-e2` | La station météo du club (C6/n3) | OK | OK | OK | OK | OK | OK | OK | OK | KO | OK | ⚠ | OK | Classification par seuils ; syntaxe `:g` uniquement théorique. |
| `rb-c6-e3` | Le régulateur de distance de l'aspirateur (C6/n3) | OK | OK | OK | OK | OK | OK | OK | OK | KO | OK | ⚠ | OK | Calcul d’agrégats à la main, aucune régulation réelle. |

### Analyses détaillées des exercices problématiques

1. **`rb-c1-e2` — Calculatrice de bord (`server/exercises/b1-robotique.js:60-100`) — CRITIQUE**
   - **Citations exactes** :
     - `brief` : `<p>La carte reçoit un entier <strong>A</strong> et un entier <strong>B</strong> positif ou nul sur la même ligne, séparés par un espace. Indiquez cinq résultats sur cinq lignes — somme, différence, produit, quotient entier et reste...`
     - `starter` : `# Grille d'analyse (rb-c1-e2) — Calculatrice de bord / # Complétez la résolution demandée sous chaque cas...` (`[Cas 1 — Reste non nul]`, `[Cas 2 — Division par zéro]`, `[Cas 3 — Négatifs]` avec `# Données : 7 3`, `# Données : 9 0`, `# Données : -6 4`).
     - `tests` : `cas:1 => "somme : 10\ndifference : 4\nproduit : 21\nquotient : 2\nreste : 1"` ; `cas:2 => "somme : 9\ndifference : 9\nproduit : 0\ndivision impossible"` ; `cas:3 => "somme : -2\ndifference : -10\nproduit : -24\nquotient : -2\nreste : 2"`.
   - **Problèmes** :
     - Format hérité `[Cas N]` avec `# Données :` sans exemple de sortie visible (`toClient()` masque `examples[0].expected`, qui contient `"somme : 15\ndifference : 5\n..."`).
     - L’énoncé (`brief`) ne précise jamais les préfixes exacts attendus (`somme : `, `difference : `, `produit : `, `quotient : `, `reste : `) : un apprenant qui écrit `"10\n4\n21\n2\n1"` échoue (`runTests` vérifié : `passed: 0`).
     - `cas:3` (`-6 4`) évalue la division plancher Python des entiers négatifs (`-6 // 4 = -2`, `-6 % 4 = 2`), règle jamais expliquée au Chapitre 1 (où un élève habitué à la troncature C/Arduino écrira `-1` et `-2`).

2. **`rb-c1-e3` — Le rapport de tournée du robot d'inventaire (`server/exercises/b1-robotique.js:101-152`) — CRITIQUE**
   - **Citations exactes** :
     - `tests[2]` (`Question 3`) : `expected: "22,50||22.50"` (consigne Q3 : *« Qu'affiche le format :.2f appliqué à 22.5 (avec la virgule française, sans unité) ? »*).
   - **Problèmes** :
     - **Contre-vérité technique** : Le Chapitre 1 (`f"{moyenne:.2f}" → "13.67"`) et Python utilisent le point décimal `.`, jamais la virgule française `,` par défaut ! Demander explicitement « avec la virgule française » tout en prétendant tester `:.2f` induit une erreur durable.
     - Vérification `runner.js` : si l’apprenant répond `"22,50 s"`, `runTests` retourne `passed: 0` (l’unité `s` n’est pas retirée par `ANALYSE_UNIT_SUFFIX` après une décimale avec préfixe/abréviation non reconnue).

3. **`rb-c5-e3` — Le journal de bord chiffré du club (`server/exercises/b1-robotique.js:770-826`) — ÉLEVÉE**
   - **Citations exactes** :
     - `tests[2]` (`Question 3`) : `expected: "C||c||lettre C||lettre c"` (alors que la question teste la conservation de la majuscule sur `'A'` décalé de 2 !).
     - `tests[5]` (`Question 6`) : `expected: "1"` (alors que la réponse naturelle pour un écart d’un rang dans l’alphabet est `"1 position"` ou `"1 rang"`).
   - **Problèmes** :
     - Q3 valide à tort `"c"` minuscule quand la compétence évaluée est précisément la préservation de la casse majuscule.
     - Vérification `runner.js` sur Q6 : répondre `"1 position"` retourne `passed: 0` (`positions?` est absent de `ANALYSE_UNIT_SUFFIX` dans `server/exercises/runner.js`).

4. **`rb-c4-e2` — Le registre d'entretien des robots du club (`server/exercises/b1-robotique.js:547-598`) & `rb-c3-e2` (`L381`) / `rb-c4-e3` (`L599`) — MOYENNE/ÉLEVÉE**
   - `rb-c4-e2` s’appuie sur un chapitre dont le code de découpage de ligne est corrompu (`l’extraction des champs`, `donnees_actionneur`).
   - `rb-c3-e2` (primalité jusqu’à $\sqrt{x}$) et `rb-c4-e3` (dichotomie) reposent sur des algorithmes sans ancrage dans les supports robotiques originaux, exécutés en Q&A texte au lieu de Python réel.

---
