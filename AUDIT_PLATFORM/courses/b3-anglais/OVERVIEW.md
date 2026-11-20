# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-anglais`
> **Navigation Cours `b3-anglais`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-anglais` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **32/48 (66.7 % strict)**, **34/48 (70.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **72** tests (`[Cas N]` : 18, `[Question N]` : 0, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

---

## SECTION 1: OVERVIEW

### 1.1 Identité et Architecture du Cours
- **Slug & Dossier** : `b3-anglais` (`/home/rd/Desktop/proba/b3-anglais/`)
- **Titre officiel (`server/content/b3-anglais.js:31`)** : *Anglais Professionnel & Technique B3 — Documentation d'API, Norme RFC 2119, Équipe Agile, SLAs, Support Client, Méthode STAR & Présentations Techniques*
- **Domaine & Niveau** : Anglais professionnel et technique appliqué à l'ingénierie informatique (vocabulaire IT, documentation API/README, e-mails et bug reports, réunions agiles, support client/post-mortems, présentations et entretiens STAR/ATS) — **Bachelor 3 (B3)**.
- **Prérequis implicites et réels** : Niveau d'anglais B1+/B2 CECRL, culture générale génie logiciel / Cloud / API REST, arithmétique (calculs d'indisponibilité SLA en minutes à 2 décimales et pourcentages ATS).
- **Objectifs annoncés** : Maîtriser le vocabulaire IT de précision (bug vs glitch vs vulnerability vs exploit, latency vs bandwidth), développer les acronymes normalisés, lire et rédiger des spécifications d'API REST/OpenAPI et clauses RFC 2119 (`MUST`, `SHOULD`, `MAY`), diagnostiquer et rédiger des e-mails professionnels (méthode A-B-C / BLUF), des tickets de bug et des escalades d'incidents `SEV-1`, participer aux Daily Standups et rétrospectives agiles, calculer des SLAs, communiquer avec empathie au support client, rédiger des post-mortems *blameless* (5 Whys), et structurer un pitch technique (Signposting) ainsi qu'un entretien STAR et un CV compatible ATS.
- **Architecture de génération (`scripts/generate-courses.js` + `scripts/course-kit.js`)** :
  - **13 pages HTML générées** : `index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html`.
  - **6 chapitres** dans `server/content/b3-anglais/chapitre1.js` à `chapitre6.js`.
  - **48 questions de QCM** (8 par chapitre, distribution `[2,2,2,2]`).
  - **36 flashcards** (6 par chapitre).
  - **18 exercices** dans `server/exercises/b3-anglais/chapitre1.js` à `chapitre6.js` (idPrefix `an3`, 3 par chapitre : `n1`, `n2`, `n3`), tous en `"language": "analyse"` au format **`[Cas N]`** (4 cas par exercice).
  - **2 examens blancs corrigés** dans `server/content/b3-anglais/pages/examens-exercices.js`.
  - **Gating (`lockLabel`)** : Correctement configuré à `lockLabel: 'Réservé B3 et plus'` sur les chapitres 2 à 6 (`b3-anglais/chapitres/chapitre2.html`).

### 1.2 Verdict Global
**Verdict : `NON CONFORME`**

Si le cours écrit (`chapitre1.js` à `chapitre6.js`) transpose avec pertinence les deux supports d'anglais de Mme Dorcas Tchogoue (*Session 1* et *Session 2*) en les enrichissant de standards d'ingénierie anglophones (RFC 2119, OpenAPI, Post-Mortems blameless, STAR/ATS), **la couche d'exercices et d'évaluation est gravement défaillante pour un cours de langue vivante**. Les **18 exercices (`an3-c1-e1` à `an3-c6-e3`) n'ont pas été refondus en questions pédagogiques** : ce sont 18 anciens exercices de programmation de parseurs/linters Python déguisés en grilles `[Cas 1..4]` (`language: "analyse"`), truffés de **reliquats de consignes Python dans les indices** (`re.search(r"\\b...\\b", body, re.IGNORECASE)`, `re.sub(r"[^a-z0-9]+", "-", texte.lower()).strip("-")`, `math.ceil`, `sorted()`, `:.2f`, `dictionnaire`), exigeant de l'étudiant non pas de rédiger en anglais mais de **simuler manuellement la sortie texte exacte d'un script Python** (`LINT_RESULT: ORIGINAL="..." | REVISED="..." | FLAGS=2`, `SLA_EVAL: HealthCloud -> STATUS=SLA_BREACHED | ACTUAL=120.00m | ALLOWED=4.32m | PENALTY=2000 USD`). De plus, `b3-anglais.js:42` promet *« 18 ateliers de programmation interactifs »* dans un cours d'anglais, et **66,7 % des QCM (32/48 strict, 70,8 % ex-aequo)** trahissent la bonne réponse par sa longueur.

### 1.3 Top Constats Critiques et Majeurs (`*-C16-*`)

| ID | Axe | Sévérité | Constat synthétique | Preuve principale |
|---|---|---|---|---|
| **EX-C16-02** | Exercices & Pédagogie | **CRITIQUE** | **18/18 exercices au format `[Cas N]` sont d'anciens linters/parseurs Python reconvertis en `analyse`** : au lieu de rédiger un e-mail, un rapport de bug ou une réponse STAR en anglais, l'étudiant doit formater à la main des chaînes de logs machine (`EMAIL_AUDIT: REGISTER=UNPROFESSIONAL | DEFECTS=4 | ISSUES=INFORMAL_GREETING,SLANG_IN_BODY,UNPROFESSIONAL_CLOSING,VAGUE_SUBJECT` triées alphabétiquement !) ou faire des calculs flottants (`ALLOWED=4.32m`). | `server/exercises/b3-anglais/chapitre1.js` à `chapitre6.js` (18 exercices) |
| **EX-C16-03** | Reliquats Python | **CRITIQUE** | **10 exercices sur 18 contiennent des consignes de code Python explicites dans leurs `hints`** alors que le langage est `analyse` : `re.search` (`an3-c2-e1`, `an3-c3-e1`), `re.sub(r"[^a-z0-9]+", "-", texte.lower()).strip("-")` (`an3-c2-e3`), `sorted()` (`an3-c2-e2`), `r"(\w+)=([^\s]+)"` (`an3-c3-e3`), `math.ceil` et `:.2f` (`an3-c4-e2`), `dictionnaire` / `set` (`an3-c1-e1`, `an3-c1-e3`, `an3-c3-e2`, `an3-c5-e3`, `an3-c6-e1`). | `server/exercises/b3-anglais/chapitre2.js:172`, `chapitre3.js:184`, `chapitre4.js:232` |
| **LANG-C16-03** | Alignement Langage | **CRITIQUE** | Promesse absurde et mensongère dans `b3-anglais.js:42` (*« 18 ateliers de programmation interactifs de manière méthodique »*) et dans `chapitres/examens.html` (corrigé de l'examen terminal mentionnant *« En Python, il faut impérativement utiliser le module `re` avec les délimiteurs de mots `\b` »* dans une épreuve d'anglais !). | `server/content/b3-anglais.js:42`, `server/content/b3-anglais/pages/examens-exercices.js:110` |
| **PED-C16-05** | Évaluation QCM | **MAJEUR** | Biais de longueur massif sur les 48 QCM : **32/48 (66,7 %) strictement les plus longs** et **34/48 (70,8 %) ex-aequo** (6/8 aux Ch.1, Ch.3, Ch.4 et Ch.6). De plus, toutes les questions et options des QCM sont rédigées en français plutôt qu'en anglais. | `server/content/b3-anglais/chapitre1.js:131`, `chapitre3.js:132`, `chapitre4.js:126`, `chapitre6.js:130` |
| **SRC-C16-03** | Alignement Source | **MAJEUR** | Perte des exercices d'expression écrite/orale et des **30 sujets officiels d'évaluation finale (1-Minute Technical Pitch)** de Mme Dorcas Tchogoue (`Session 2 - B3 IT.pdf`, p.36–41, barème officiel sur 20 pts). | `COURS_B3/Semestre II/Anglais/Session 1 & 2 - B3 IT.pdf` vs `server/content/b3-anglais/` |

---
