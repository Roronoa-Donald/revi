# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-document-technique` (Élaboration de Document Technique B3)
> **Navigation Cours `b3-document-technique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-document-technique` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **39/48 (81.3 % strict)**, **40/48 (83.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **54** tests (`[Cas N]` : 18, `[Question N]` : 0, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (PARTIELLEMENT CONFIRMÉ) : L’allégation de troncature `leadParts` en Ch. 2 et Ch. 5 est **réfutée** (artefact `.slice(0, 120)` du briefing) ; en revanche, `b3-document-technique/chapitres/chapitre5.html:503-505` affiche bien des backticks Markdown bruts non convertis en `<code>` (`REV-P2-06`).

---

## 1. OVERVIEW

| Champ | Valeur vérifiée | Preuve / Fichier |
|---|---|---|
| **Slug / Niveau** | `b3-document-technique` / Bachelor 3 (`b3`) | `server/courses.js`, `server/content/b3-document-technique.js:18-19` |
| **Titre affiché** | *Élaboration de Document Technique B3 — Typologie, Spécifications, Exploitation, OpenAPI & Docs-as-Code* | `server/content/b3-document-technique.js:31` |
| **Gabarit / Pages HTML** | Kit généré (`scripts/course-kit.js`), 13 pages HTML générées (`index`, `sommaire`, `atelier`, 6 chapitres, `cartes`, `formules`, `examens`, `exercices`) | `b3-document-technique/*.html`, `b3-document-technique/chapitres/*.html` |
| **Volume de cours** | 6 chapitres, 22 sections (`4+3+3+3+5+4`), 36 objectifs (6/ch), 24 pièges (4/ch), 36 items checklist (6/ch), 18 bandes `mastery` (3/ch) | `server/content/b3-document-technique/chapitre1.js` à `chapitre6.js` |
| **Évaluations intégrées** | 48 questions QCM (8/chapitre, distribution `[2,2,2,2]`), 36 flashcards (6/chapitre), 4 sujets d'examen | `server/content/b3-document-technique/chapitre*.js`, `pages/examens-exercices.js` |
| **Biais de longueur QCM** | **39/48 (81,3 %)** strictement les plus longues ; **40/48 (83,3 %)** avec ex-aequo (`7/8 = 87,5 %` aux Ch. 1, 2, 5 et 6) | `server/content/b3-document-technique/chapitre1.js` à `chapitre6.js` |
| **Catalogue d'exercices** | 18 exercices (`dt3-c1-e1` à `dt3-c6-e3`), langage déclaré `analyse` (format `[Cas N]` + `# Données :`) | `server/exercises/b3-document-technique/chapitre1.js` à `chapitre6.js` |
| **Exécution des solutions** | **18/18 PASS** via le runner `analyse` (`0/18` starter vide passe) | `server/exercises/b3-document-technique/*.js` |
| **Supports bruts mappés** | 1. `COURS_B3/SEMESTRE I/Document_technique/document_technique.docx` (902 Ko, **devoir d'étudiants sur Git Windows**) ;<br>2. `COURS_B3/SEMESTRE I/Linux/Support_Elaboration Document Technique.pdf` (45 slides, **Yan NYAKU**, nov. 2025, classé par erreur dans `Linux/`) | `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/` |

**Verdict synthétique** : Le cours `b3-document-technique` développe très bien le programme du support magistral de **Yan NYAKU** (*Support_Elaboration Document Technique.pdf*, novembre 2025) en structurant avec rigueur la rédaction de SFD/STD, DAT/DEX, OpenAPI 3.0 et Docs-as-Code (Markdown, Mermaid, MkDocs/Docusaurus). En revanche, il cumule **quatre défauts critiques ou majeurs** :
1. **Biais de longueur QCM extrême (`81,3 %` strict, `83,3 %` ex-aequo)** : dans **39 questions sur 48** (et 40 avec ex-aequo), l'option la plus longue est la bonne réponse (`7/8` aux Chapitres 1, 2, 5 et 6). L'évaluation par QCM est intégralement contournable sans lire les énoncés.
2. **Détournement pédagogique des 18 exercices (`dt3-c1-e1` à `dt3-c6-e3`) en simulations manuelles de linters/parseurs** : au lieu de faire rédiger ou structurer de la documentation technique (en-tête QQOQCP, cas d'utilisation, extrait OpenAPI, diagramme Mermaid, runbook), les 18 exercices sont d'anciens scripts Python reconvertis en grilles `[Cas N]` où l'étudiant doit **compter manuellement le nombre de mots et de termes de jargon dans une phrase** (`JARGON=5/13 (38.5%)`, `MOTS=43 PHRASES=1 -> ASL=43.0 mots/phrase`) et recopier des constantes machine (`LEXICAL_DIAGNOSTIC: CIBLE=GRAND_PUBLIC -> JARGON=5/13 (38.5%) | VERDICT=INADAPTE_TROP_TECHNIQUE (VULGARISATION_REQUISE)`).
3. **Citation d'un devoir d'étudiants (`document_technique.docx`) comme source officielle du cours** : `document_technique.docx` est un mini-guide de 4 pages (*« Guide Utilisateur – Logiciel Git pour Windows »*) rédigé par 5 étudiants de B3 (*WILSON-BAHUN, DEGNO, KABORE, KANAZA, KODAH*), mais `server/content/b3-document-technique.js:35` le cite comme source officielle aux côtés du cours de Yan NYAKU.
4. **Intitulés résiduels *« Atelier de code libre »* dans `accueil.js` / `atelier.html`** et troncatures `leadParts` sur 4 items (`chapitre2.js`, `chapitre5.js`).

---


---

## 7. CONSTATS_PROVISOIRES

- **`PED-C13-09` (Critique — QCM Biais de longueur extrême à 81,3 %)** : Dans `b3-document-technique`, **39 questions sur 48 (81,3 % strict)** et **40/48 (83,3 % ex-aequo)** ont pour bonne réponse l'option la plus longue (`7/8` aux Chapitres 1, 2, 5 et 6 ; `6/8` au Chapitre 3 ; `5/8` au Chapitre 4).
- **`EX-C13-05` (Majeur — Exercices simulant à la main des linters Python)** : Les 18 exercices (`dt3-c1-e1` à `dt3-c6-e3`) obligent l'apprenant à compter manuellement les mots d'une phrase (`MOTS=43 PHRASES=1 -> ASL=43.0 mots/phrase`, `JARGON=5/13 (38.5%)`) et à saisir des chaînes de diagnostic machine au lieu de rédiger ou compléter de véritables livrables documentaires (QQOQCP, Use Case, OpenAPI, Markdown, Runbook).
- **`SRC-C13-02` (Moyen — Devoir d'étudiants cité comme source officielle)** : Le fichier `document_technique.docx` est un devoir de 5 étudiants B3 (*Guide Utilisateur – Logiciel Git pour Windows*), mais est cité comme source de référence officielle dans `server/content/b3-document-technique.js:35` et `pages/accueil.js`.
- **`LANG-C13-03` (Mineur — Intitulés *« Atelier de code libre »* et `data-stdin` orphelin)** : `server/content/b3-document-technique/pages/accueil.js:150,155,161,184` affiche encore *« Atelier de code libre »* / *« Atelier de Code & Bac à Sable Document Technique »* et injecte un `data-stdin` inutile en mode `analyse`.
- **`PED-C13-10` (Mineur — Troncatures `leadParts` et `&amp;amp;`)** : La regex `leadParts` de `scripts/course-kit.js` coupe en plein milieu les parenthèses `(ex. ANY -> ANY)` dans `chapitre2.js` (`pitfalls`) et `(ex. : \`docs/\`)` dans `chapitre5.js` (`checklist`) ; double échappement `&amp;amp;` dans `index.html`, `formules.html` et `examens.html`.
