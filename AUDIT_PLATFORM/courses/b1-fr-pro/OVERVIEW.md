# Audit du cours : b1-fr-pro — Français professionnel B1 — communication, registres, lettre de motivation (B1)
> **Navigation Cours `b1-fr-pro`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-fr-pro` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **22/48 (45.8 % strict)**, **30/48 (62.5 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **33** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **100** tests (`[Cas N]` : 2, `[Question N]` : 16, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant & titre exact** : `b1-fr-pro` — « Français professionnel B1 — communication, registres, lettre de motivation » (`server/content/b1-fr-pro.js:1-67`).
- **Domaine & niveau visé** : Communication professionnelle et maîtrise du français écrit/oral en entreprise (théories de la communication, registres de langue, fautes d’usage au bureau, pléonasmes/barbarismes/solécismes, lettre de motivation, grammaire du passé composé), niveau **B1** (`1re année`).
- **Mode de publication** : Cours généré (`scripts/generate-courses.js`) — 12 pages HTML principales (`index.html`, `atelier.html`, `chapitres/chapitre1..6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`) + `sommaire.html`.
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Aucun prérequis bloquant dans `server/content/b1-fr-pro.js` (remise à niveau B1 en expression professionnelle).
  - *Réels* : Maîtrise déjà solide de l’orthographe, des classes grammaticales (COD, pronom relatif, participe passé, subjonctif vs indicatif) ; de plus, `fr-c6-e2` (Q5–Q6) évalue l’accord du **participe passé avec `avoir` et COD antéposé** alors que cette règle n’est pas enseignée au Chapitre 6, et `exercices/exercices.html` (`pages.js:550-599`) exige `QQOQCP`, `pyramide inversée`, `note d’opportunité` et `commit / pull request`.
- **Objectifs annoncés** : Maîtriser les canaux de communication (Mehrabian, Aristote, Jakobson), adapter son registre de langue et bannir les verbes passe-partout, éviter les fautes de bureau (dates, `etc.`, `ci-joint`), corriger pléonasmes/barbarismes/solécismes, rédiger une lettre de motivation en 9 blocs, et choisir correctement l’auxiliaire et l’accord du participe passé.
- **Statistiques exactes vérifiées** :
  - Chapitres : **6** (Chapitre 1 gratuit `free: true`, Chapitres 2–6 protégés).
  - QCM : **48** questions de chapitres (8 par chapitre ; clés `q`/`opts`/`correct`/`exp` ; biais « réponse la plus longue est correcte » : **22/48 [46 %]** strictement la plus longue et **30/48 [63 %]** la plus longue ou ex-æquo, atteignant **6/8 [75 %]** en Ch1 et **7/8 [87,5 %]** strict & ex-æquo en Ch5 !) + **10** questions dans `simulateur-examen.html` = **58 QCM**.
  - Flashcards : **33** cartes mémoire (8 en Ch1 — dont **3 hors-chapitre** — et 5 par chapitre en Ch2–Ch6).
  - Exercices interactifs : **18** (`fr-c1-e1` à `fr-c6-e3`, 3 par chapitre ; difficulté : 6 `n1`, 6 `n2`, 6 `n3`), **100 % en `language: "analyse"`** (16 au format `[Question N]` et 2 au format hérité `[Cas N]` : `fr-c3-e3`, `fr-c6-e1` ; **0 exercice dans `grading-evidence.json`**).
  - Langages affichés vs exécutés : Le cours évalue du français rédactionnel en `analyse`, mais conserve dans `pages.js:145, 183, 194` des instructions techniques héritées du gabarit Bash (`read`, `Entrée du programme`, `Cinq lignes attendues : déplie « Entrée du programme »`) sur un atelier sans champ `stdin`.
- **Appréciation structurée justifiée** :
  **Qualité insuffisante / Critique malgré un style alerte et concret**. Le cours s’appuie sur un corpus réel riche de deux séances (CDPS, Dr SOLÉ), mais sa conversion éditoriale souffre de quatre défauts majeurs inadmissibles dans un cours de Français :
  1. **Erreur grammaticale factuelle grave enseignée comme règle** : le Chapitre 4 (`chapitres-4-6.js:77`) ET l’exemple résolu visible de `fr-c4-e2` (`b1-fr-pro.js:567-568`) écrivent littéralement **`je vous saurai gré → je vous serai gré (savoir gré)`**, inversant la bonne forme et la faute par recopie d’un tableau PDF lu en colonnes mélangées — en contradiction directe avec la grammaire française ET avec un autre PDF du dossier brut (`©Cours_0001_05_10 fautes...pdf`, p. 4) !
  2. **Rupture cours ↔ exercice sur le programme de grammaire et défauts d’énoncés** : `fr-c6-e2` Q5–Q6 évalue l’accord avec `avoir` + COD antéposé en affirmant *« comme le veut la règle du chapitre »* alors que le Chapitre 6 ne l’enseigne pas ; `fr-c2-e2` pose en Q6 une question dont la réponse (`la gadoue`) est déjà donnée dans le tableau alors que `la vase` (`?`) n’est pas demandée ; Ch 2 enseigne `être mort de froid` en registre soutenu.
  3. **Incohérences éditoriales et de format** : 3 flashcards des chapitres 4–6 égarées en Chapitre 1 ; alternance non maîtrisée de vouvoiement et tutoiement ; formats `[Cas]` hérités rigides (`fr-c3-e3`, `fr-c6-e1`) ; traces Bash (`read`, `Entrée du programme`) dans `atelier.html`.
  4. **Omissions lourdes du corpus brut (`FR pro/`)** : la totalité du cours sur **Les figures de style** (11 pages + 2 PDF d’exercices + 5/20 points du Contrôle Continu), ainsi que plusieurs polycopiés (`10 erreurs à éviter`, `10 fautes dans un mail`, `10 erreurs fréquentes`, `Participe passé 1`, connecteurs administratifs et `SPRI` du CC) sont totalement absents des chapitres.

---


---

## CONSTATS_PROVISOIRES

- **`PED-C03-09` — Gravité : CRITIQUE** — Faute grammaticale factuelle grave enseignée comme norme dans le Chapitre 4 et l’exemple visible de `fr-c4-e2` (`je vous saurai gré → je vous serai gré`).
  - *Preuves exactes* : `server/content/b1-fr-pro/chapitres-4-6.js:77` (`je vous saurai gré → je vous serai gré (savoir gré)`), `server/exercises/b1-fr-pro.js:567-568` (`4) « je vous saurai gré de confirmer » → je vous serai gré (savoir gré, mais être gré)`), en opposition directe avec `FR pro/CDPS, 2026 (1)_Séance 1/©Cours_0001_05_10 fautes de français à éviter dans un mail.pdf` (p. 4).
  - *Impact* : Enseigne officiellement un barbarisme (« être gré ») à des étudiants de B1 en prétendant corriger la forme légitime (« savoir gré »), ruinant la crédibilité du cours de Français.
  - *Remédiation* : Inverser immédiatement dans `chapitres-4-6.js:77` et `b1-fr-pro.js:567-568` (`je vous serai gré → je vous saurai gré`), et vérifier toutes les paires issues de tableaux PDF extraits en deux colonnes.

- **`EXO-C03-10` — Gravité : CRITIQUE** — `fr-c6-e2` Q5–Q6 évalue l’accord du participe passé avec `avoir` et COD antéposé absent du Chapitre 6 (avec indice trompeur).
  - *Preuves exactes* : `server/exercises/b1-fr-pro.js:876-932` (`q:5 => envoyés`, `q:6 => écrite`, `hints[2]` : *« comme le veut la règle du chapitre »*) vs `server/content/b1-fr-pro/chapitres-4-6.js:338-384` (uniquement auxiliaires et accord avec `être`).
  - *Impact* : L’étudiant est sanctionné sur une règle difficile (COD antéposé avec `avoir`) que la leçon du Chapitre 6 a omise malgré sa présence dans `©Participe_passé_1.pdf`.
  - *Remédiation* : Ajouter une section claire sur l’accord avec `avoir` + COD antéposé dans le Chapitre 6 à partir de `©Participe_passé_1.pdf` (et mettre à jour `goal` de `fr-c6-e2`).

- **`EXO-C03-11` — Gravité : CRITIQUE** — `fr-c2-e2` Q6 demande une réponse déjà écrite dans le tableau (`la gadoue`) et ignore la case `?` (`la vase`) ; Q1 propage `être mort de froid` en soutenu.
  - *Preuves exactes* : `server/exercises/b1-fr-pro.js:226-282` (`<tr><td>la boue</td><td>la gadoue</td><td>la boue</td><td>?</td></tr>`, `q:6` demande le mot familier `la gadoue` alors que `hints[2]` dit *« qu'aucun de vos six mots ne figure déjà dans une autre case »* ; `runTests` avec `"la vase"` -> `passed: 0`).
  - *Impact* : Piège insoluble pour un apprenant attentif qui cherche à compléter le tableau sans recopier une case remplie.
  - *Remédiation* : Corriger Q6 de `fr-c2-e2` pour demander le mot soutenu (`la vase`) correspondant au `?` du tableau, et remplacer `être mort de froid` dans Ch 2 et `fr-c2-e2` Q1 par un véritable registre soutenu (`transi de froid` / `glacé`).

- **`EXO-C03-12` — Gravité : CRITIQUE** — `fr-c3-e3` (format `[Cas]` opaque) force une erreur grammaticale sur `"Il reste un technicien dans ce service."` et rejette le pluriel `majuscules`.
  - *Preuves exactes* : `server/exercises/b1-fr-pro.js:454-493` (Cas 3 exige `p1 : a contextualiser` sur `« Il reste un technicien dans ce service. »`, `expected` impose `majuscule : 2` au singulier et masque `examples[0].expected` côté client). Vérification `runner.js` : `majuscules : 1` -> `passed: 0`.
  - *Impact* : Sanctionne une phrase française irréprochable où `un` est un déterminant numéral légitime, et bloque sur le pluriel d’un libellé.
  - *Remédiation* : Remplacer `« Il reste un technicien... »` par un véritable cas ambigu sans contexte (ex. `« Elle est une ingénieure »`), et basculer `fr-c3-e3` (ainsi que `fr-c6-e1`) au format `[Question N]` explicite.

- **`SRC-C03-04` — Gravité : ÉLEVÉE** — Omission complète de 11 pages sur *Les figures de style*, de 3 fiches fautes (Séance 1), de `Vocabulaire carrière` et du corpus d’évaluation `CC_B1`/`EXAMEN_B1`.
  - *Preuves exactes* : `FR pro/CDPS, 2026 (1)_Séance 2/©Cours_0002_06_Les figures de styles.pdf` (11 pp), `©Cours_0002_01_Exercice (1)/(2).pdf`, `©Cours_0001_04`/`05`/`06`, `CC_B1_ IT (C).pdf` (figures de style 5/20, `SPRI`, connecteurs, paronymes) absents de `chapitres-1-3.js` et `chapitres-4-6.js`.
  - *Impact* : Un apprenant préparant le Contrôle Continu ou l’Examen de rattrapage CDPS manque un quart à un tiers du programme officiel du cours.
  - *Remédiation* : Intégrer un chapitre (ou fusionner Ch3/Ch4 pour libérer un chapitre) sur les **figures de style + paronymes/connecteurs + méthode SPRI**, en alignant le cours sur les sujets réels de `CC_B1` et `EXAMEN_B1`.

- **`PED-C03-10` — Gravité : ÉLEVÉE** — 3 flashcards des chapitres 4, 5 et 6 injectées par erreur en Chapitre 1 + ajouts hors-programme dans `exercices.html`.
  - *Preuves exactes* : `server/content/b1-fr-pro/chapitres-1-3.js:158-160` (`Si d'hypothèse`, `L'esprit de`, `Maison d'être`) ; `server/content/b1-fr-pro/pages.js:550-599` (`QQOQCP`, `pyramide inversée`, `commit / pull request`).
  - *Impact* : Les révisions du chapitre gratuit Ch1 exposent des règles inexpliquées des chapitres 4 à 6, et `exercices.html` évalue des méthodes de gestion de projet non enseignées.
  - *Remédiation* : Déplacer les 3 flashcards vers leurs chapitres respectifs (Ch 4, 5, 6), les remplacer en Ch 1 par des cartes sur Aristote/Jakobson/explicite-implicite, et recadrer `exercices.html` sur le programme réel (`SPRI`, lettre, figures de style, grammaire).

- **`LANG-C03-04` — Gravité : ÉLEVÉE** — Traces résiduelles de `Bash`, `read`, `Entrée du programme` dans `atelier.html` + mélanges de registre `tu`/`vous`.
  - *Preuves exactes* : `server/content/b1-fr-pro/pages.js:145, 183, 194, 208` (`Entrée du programme: 4`, `read`, *« déplie « Entrée du programme » »*) face à `18/18` exercices `analyse` ; `pages.js:287` (`Tu veux bien...`) / `chapitres-4-6.js:354` (`Vérifie`) vs `chapitres-1-3.js:91, 153` (`vous voulez`, `entraînez-vous`).
  - *Impact* : Consignes techniques impossibles à suivre et manque d’exemplarité dans un cours centré précisément sur les registres de langue.
  - *Remédiation* : Supprimer toute trace d’`Entrée du programme` / `read` / `rang 0` dans `pages.js`, et unifier le ton pédagogique en vouvoiement ou tutoiement cohérent.

- **`EXO-C03-13` — Gravité : MOYENNE** — Rejets syntaxiques trop rigides dans `fr-c1-e1`, `fr-c4-e1` et `fr-c4-e3`.
  - *Preuves exactes* : Rejets vérifiés sous `runner.js` : `fr-c1-e1 Q2` (`"para verbal"` -> `passed: 0`, seuls `para-verbal||paraverbal` admis), `fr-c4-e1 Q4` (`"la première"` -> `passed: 0`, seul `première` admis), `fr-c4-e3 Q6` (`"a commencé"` -> `passed: 0`, seul `commencé` admis).
  - *Impact* : Frustration de l’apprenant sanctionné sur des réponses linguistiquement exactes à un espace, déterminant ou auxiliaire près.
  - *Remédiation* : Élargir les variantes `||` acceptées sur ces trois questions dans `server/exercises/b1-fr-pro.js`.

- **`PED-C03-11` — Gravité : MOYENNE** — Biais QCM extrême sur les chapitres (63 % ex-æquo, culminant à 87,5 % en Ch5).
  - *Preuves exactes* : **22/48 (46 %)** QCM ont la bonne réponse strictement la plus longue et **30/48 (63 %)** la plus longue ou ex-æquo (**6/8 [75 %]** en Ch1 et **7/8 [87,5 %]** strict & ex-æquo en Ch5).
  - *Impact* : Un apprenant peut réussir la majorité des QCM par simple heuristique de longueur sans maîtriser les règles d’expression écrite.
  - *Remédiation* : Rééquilibrer la longueur des distracteurs sur les QCM des Chapitres 1, 4, 5 et 6.
