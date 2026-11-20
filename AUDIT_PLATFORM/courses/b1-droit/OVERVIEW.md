# Audit du cours : b1-droit — Droit B1 — règles, sources, juridictions, contrats (B1)
> **Navigation Cours `b1-droit`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-droit` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **24/48 (50 % strict)**, **28/48 (58.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **30** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **99** tests (`[Cas N]` : 1, `[Question N]` : 17, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant & titre exact** : `b1-droit` — « Droit B1 — règles, sources, juridictions, contrats » (`server/content/b1-droit.js:1-60`).
- **Domaine & niveau visé** : Introduction générale au droit (contexte togolais : droit objectif/subjectif, sources, organisation judiciaire togolaise, personnalité juridique, application de la loi dans le temps, contrats et obligations), niveau **B1** (`1re année`).
- **Mode de publication** : Cours généré (`scripts/generate-courses.js`) — 12 pages HTML principales (`index.html`, `atelier.html`, `chapitres/chapitre1..6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`) + `sommaire.html`.
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Aucun prérequis disciplinaire préalable (`server/content/b1-droit.js`), introduction générale au droit niveau B1.
  - *Réels* : Compréhension écrite juridique (droit positif togolais — `loi N°2019-015`, `TPI de Lomé`, `Cour Suprême`, `Ve République 2024`, état civil) ; mais sur la page `exercices/exercices.html` (`pages.js:517-568`), l’apprenant est brusquement confronté au **droit français post-réforme 2016** et **droit du numérique B2** (`art. 1217 C. civ.`, `art. L. 113-9 CPI`, `Chronopost`/`Faurecia`, `RGPD art. 28`, `SaaS`/`SLA`).
- **Objectifs annoncés** : Distinguer droit objectif et droits subjectifs, caractériser la règle de droit et ses sanctions, maîtriser les sources et la hiérarchie des normes, comprendre l’organisation judiciaire togolaise, la personnalité juridique, l’application de la loi dans le temps, puis les contrats et la responsabilité civile.
- **Statistiques exactes vérifiées** :
  - Chapitres : **6** (Chapitre 1 gratuit `free: true`, Chapitres 2–6 protégés).
  - QCM : **48** questions de chapitres (8 par chapitre ; clés `q`/`opts`/`correct`/`exp` ; biais « réponse la plus longue est correcte » : **24/48 [50 %]** strictement la plus longue et **28/48 [58 %]** la plus longue ou ex-æquo, atteignant **6/8 [75 %]** strict / **7/8 [88 %]** ex-æquo en Ch2 et **5/8 [63 %]** strict / **6/8 [75 %]** ex-æquo en Ch5) + **10** questions dans `simulateur-examen.html` = **58 QCM**.
  - Flashcards : **30** cartes mémoire (5 par chapitre).
  - Exercices interactifs : **18** (`dr-c1-e1` à `dr-c6-e3`, 3 par chapitre ; difficulté : 6 `n1`, 6 `n2`, 6 `n3`), **100 % en `language: "analyse"`** (17 au format `[Question N]` et 1 au format hérité `[Cas N]` : `dr-c1-e1` ; **0 exercice dans `grading-evidence.json`**).
  - Langages affichés vs exécutés : La description proclame *« Chaque mécanisme est scripté en Bash et réellement exécuté dans la page »* (`b1-droit.js`), et `pages.js:181, 191, 203` renvoie à `read`, `Entrée du programme`, `rang 0`, `Bilan dans la boucle`, alors que **0 exercice n’est en Bash** et tous sont évalués textuellement en `analyse`.
- **Appréciation structurée justifiée** :
  **Qualité contrastée — Bonne écriture pédagogique sur Ch1–Ch5, mais ruptures graves d’intégrité juridique et technique**. Les chapitres 1 à 5 présentent un cours structuré, concret et bien contextualisé au Togo (Lomé, Sokodé, Aného, Kara, Atakpamé, Tsévié) à partir du support de M. MILILA. Cependant, quatre défauts majeurs compromettent la fiabilité de l’ensemble :
  1. **Bug bloquant dès le tout premier exercice (`dr-c1-e1`)** : faute d’orthographe `arrrete` (3 `r` !) dans les données d’entrée et dans la solution attendue, format `[Cas]` hérité opaque, et `bilan : 0 regles / 1 prerogatives` imposant un `s` fautif après `1` (rejetant le singulier normal `0 regle / 1 prerogative`).
  2. **Chapitre 6 intégralement hors support + conflit de systèmes juridiques** : le Chapitre 6 (*Contrats et obligations*, `capacité, consentement, objet, cause` — théorie classique pré-2016) est absent des deux supports bruts du cours, et entre en contradiction directe avec `exercices/exercices.html` (`pages.js:531-568`), qui bascule sans prévenir en **droit français post-2016 (`contenu licite et certain`) et droit du numérique B2 (`CPI`, `RGPD`, `Chronopost`, `Faurecia`)**.
  3. **Glissement juridique contestable dans `dr-c5-e2`** (application de la loi dans le temps sur un loyer déjà échu le 5 décembre sous une loi entrée en vigueur le 8 décembre, traitant le contrat en cours sous loi nouvelle contre le principe de survie de la loi ancienne en matière contractuelle non d’ordre public impératif).
  4. **Traces Bash résiduelles incohérentes** (`scripté en Bash`, `Entrée du programme`, `Bilan dans la boucle`) et biais QCM de 50 %–58 % (75 %–88 % en Ch2).

---


---

## CONSTATS_PROVISOIRES

- **`EXO-C03-07` — Gravité : CRITIQUE** — `dr-c1-e1` (1er exercice du chapitre gratuit) bloqué par la faute `arrrete` (3 `r`), un pluriel forcé `1 prerogatives` et un format `[Cas]` caché.
  - *Preuves exactes* : `server/exercises/b1-droit.js:9-48` (`# Données : arrrete`, `expected: "...arrrete : regle\nbilan : 3 regles / 2 prerogatives"` et `cas:1` `"bilan : 0 regles / 1 prerogatives"` ; `examples[0].expected` masqué en `analyse`). Vérifications `runner.js` : `"arrete : regle"` -> `passed: 0` ; `"0 regle / 1 prerogative"` -> `passed: 0`.
  - *Impact* : Bloque tout étudiant dès le premier exercice du cours public s’il écrit correctement le français (`arrete` sans triple `r`, `1 prerogative` au singulier).
  - *Remédiation* : Corriger `arrrete` en `arrete`, tolérer singulier/pluriel (`regles?`, `prerogatives?`), et convertir `dr-c1-e1` au format `[Question N]` explicite.

- **`PED-C03-07` — Gravité : CRITIQUE** — Contradiction juridique majeure entre le Chapitre 6 (`objet + cause`, B1 Togo) et `exercices/exercices.html` (`contenu licite et certain`, `art. 1217`, `CPI`, `RGPD`, `Chronopost`, B2 France).
  - *Preuves exactes* : `server/content/b1-droit/chapitres-4-6.js:309` (`capacité, consentement, objet, cause`) vs `server/content/b1-droit/pages.js:531` (`contenu licite et certain`), `pages.js:552` (`Chronopost / Faurecia`), et références `art. L. 113-9 CPI`, `RGPD art. 28`, `art. 1217 C. civ.` sur `pages.js:517-568`.
  - *Impact* : Enseigne deux états incompatibles du droit des contrats sur le même cours et évalue du droit du numérique français B2/B3 sans aucun rapport avec le cours.
  - *Remédiation* : Réécrire `exercices/exercices.html` pour l’aligner exclusivement sur l’Introduction au Droit B1 togolais (Ch 1–5 ou Ch 1–6 harmonisé).

- **`SRC-C03-03` — Gravité : ÉLEVÉE** — Chapitre 6 entier (`Contrats et obligations`) non sourcé dans les supports bruts + omissions importantes de Ch 1–3 (`OHADA`, `projet/proposition`, `art. 4 C. civ.`, juridictions spécialisées).
  - *Preuves exactes* : `DROIT/Introduction au Droit_B1 IT_cdp_MILILA_2026_VF.pdf` (52 diapos s’arrêtant aux personnes juridiques / thèmes TPE) et `DROIT/TPE INTRODUCTION AU DROIT_B1 IT A.pdf` ne contiennent aucune leçon sur la théorie générale des contrats ; diapos P20, P25, P33–34, P43 et TPE Groupe 4 omises dans Ch 1–3.
  - *Impact* : Dérive par rapport au syllabus officiel de l’enseignant togolais (M. MILILA) tout en négligeant l’OHADA et les juridictions spécialisées.
  - *Remédiation* : Compléter Ch 1–3 avec les éléments omis du polycopié (dont OHADA, ministère public, projet/proposition, art. 4) et valider avec l’équipe pédagogique s’il faut conserver Ch 6 comme ouverture ou le remplacer par un Ch 6 dédié à l’OHADA / méthodologie du TPE.

- **`EXO-C03-08` — Gravité : ÉLEVÉE** — Erreur de qualification temporelle dans `dr-c5-e2` (effet rétroactif déguisé sur loyer déjà exigible + survie de la loi ancienne en matière contractuelle).
  - *Preuves exactes* : `server/exercises/b1-droit.js:708-764` (`brief` : bail de 2022, loyer exigible le `5 décembre`, loi entrée en vigueur le `8 décembre` -> `q:3 => en cours`, `q:4 => 300000`) vs PDF MILILA P30 (*« situations juridiques créées postérieurement »*).
  - *Impact* : Induit une confusion grave entre non-rétroactivité (un loyer exigible le 5 décembre est une créance déjà née sous l’empire de la loi ancienne), effet immédiat et survie de la loi ancienne des contrats.
  - *Remédiation* : Corriger les dates/énoncés de `dr-c5-e2` (ex. situation légale ou extra-contractuelle née/courant postérieurement, ou loi d’ordre public impérative expressément applicable aux loyers à échoir à compter du mois suivant).

- **`EXO-C03-09` — Gravité : ÉLEVÉE** — Rejet strict de `"extériorité"` dans `dr-c6-e3 Q3` alors que c’est le terme même du `takeaway`.
  - *Preuves exactes* : `server/exercises/b1-droit.js:966` (`expected: "exterieur"`, `takeaway`: `l'extériorité`). Vérification `runner.js` : `"extériorité"` -> `passed: 0`.
  - *Impact* : Bloque l’apprenant sur une variante grammaticale exacte reprise du corrigé lui-même.
  - *Remédiation* : Ajouter `extériorité||exteriorite||exterieure||extérieur` aux variantes acceptées.

- **`LANG-C03-03` — Gravité : ÉLEVÉE** — Mentions résiduelles mensongères de `Bash`, `read`, `Entrée du programme`, `rang 0` et `Bilan dans la boucle` dans `b1-droit`.
  - *Preuves exactes* : `server/content/b1-droit.js` (`Chaque mécanisme est scripté en Bash et réellement exécuté`), `server/content/b1-droit/pages.js:144, 181, 191, 203-205` face à `18/18` exercices en `language: "analyse"` sans `stdin`.
  - *Impact* : Consignes d’interface impossibles à exécuter (`déplie « Entrée du programme »`) et présentation absurde d’un cours de droit comme cours de scripting Bash.
  - *Remédiation* : Purger toute mention de `Bash`, `read`, `Entrée du programme` et `rang 0` des descriptions et de `atelier.html`.

- **`PED-C03-08` — Gravité : MOYENNE** — Fort biais de longueur dans les QCM de chapitres (notamment Ch2 à 87,5 % et Ch5 à 75 %).
  - *Preuves exactes* : **24/48 (50 %)** QCM strictement les plus longs et **28/48 (58 %)** ex-æquo ; Ch2 : 6/8 strict (7/8 ex-æquo) ; Ch5 : 5/8 strict (6/8 ex-æquo).
  - *Impact* : Permet d’obtenir la moyenne aux QCM sans maîtrise juridique réelle.
  - *Remédiation* : Rallonger et détailler les distracteurs sur les QCM des Ch2, Ch4 et Ch5.
