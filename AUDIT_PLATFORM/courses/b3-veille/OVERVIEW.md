# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-veille`
> **Navigation Cours `b3-veille`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-veille` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **30/48 (62.5 % strict)**, **34/48 (70.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **106** tests (`[Cas N]` : 0, `[Question N]` : 18, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **6** |

---

## SECTION 1: OVERVIEW

### 1.1 Identité et Architecture du Cours
- **Slug & Dossier** : `b3-veille` (`/home/rd/Desktop/proba/b3-veille/`)
- **Titre officiel (`server/content/b3-veille.js:31`)** : *Veille Technologique & Innovation B3 — Fondements AFNOR, Sourcing & OSINT, Automatisation RSS/API, Traitement NLP/TF-IDF, Prospective TRL/Gartner, Restitution & Tech Radar*
- **Domaine & Niveau** : Veille technologique, intelligence économique, sourcing OSINT, NLP documentaire et prospective d'innovation — **Bachelor 3 (B3)**.
- **Prérequis implicites et réels** : Compréhension des organisations SI, bases XML/HTTP (RSS 2.0, codes HTTP 200/304/429), algèbre élémentaire et logarithme népérien ($\ln$ pour l'IDF au Ch.4), probabilités conditionnelles de base (Naive Bayes au Ch.4).
- **Objectifs annoncés** : Maîtriser le cadre normatif AFNOR XP Z74-501, le cycle du renseignement en 5 phases, les équations booléennes et Google Dorks, la syndication RSS/Atom et la déduplication par indice de Jaccard, le pipeline NLP/TF-IDF/Naive Bayes, les modèles prospectifs TRL 1–9 et Gartner Hype Cycle, ainsi que la restitution par Tech Radar ThoughtWorks et workflow Kanban.
- **Architecture de génération (`scripts/generate-courses.js` + `scripts/course-kit.js`)** :
  - **13 pages HTML générées** : `index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html`.
  - **6 chapitres** définis dans `server/content/b3-veille/chapitre1.js` à `chapitre6.js` (agrégés via `chapitres-1-3.js` et `chapitres-4-6.js`).
  - **48 questions de QCM** (8 par chapitre, distribution uniforme `[2,2,2,2]`).
  - **36 flashcards** (6 par chapitre).
  - **18 exercices** dans `server/exercises/b3-veille.js` (idPrefix `vt3`, 3 par chapitre : `n1`, `n2`, `n3`), tous en `"language": "analyse"` au format `[Question N]`.
  - **2 examens blancs corrigés** dans `server/content/b3-veille/pages/examens-exercices.js` (Contrôle Continu 1h30 et Examen Terminal 2h00).
- **Anomalie de Gating (`lockLabel`)** : Alors que `AGENTS.md` stipule que les cours B3 doivent afficher « Réservé B3 et plus » via `lockLabel`, aucun des fichiers `server/content/b3-veille/chapitre2.js` à `chapitre6.js` ne définit `lockLabel: 'Réservé B3 et plus'`. Par conséquent, `scripts/course-kit.js` applique la valeur par défaut et les pages `b3-veille/chapitres/chapitre2.html` à `chapitre6.html` affichent **« Réservé B1 et plus »** en badge de verrouillage.

### 1.2 Verdict Global
**Verdict : `PARTIELLEMENT CONFORME`**

Le cours magistral (`chapitre1.js` à `chapitre6.js`) est bien rédigé, structuré et enrichi de cadres méthodologiques solides (AFNOR XP Z74-501, TRL, Gartner, Tech Radar, TF-IDF) qui élèvent nettement le support original de 27 diapositives au niveau Bachelor 3. En outre, les 18 exercices ont été convertis au format guidé `[Question N]` avec des mises en situation concrètes et faisables humainement (sauf un calcul de logarithme népérien au Ch.4). Toutefois, le cours souffre de **promesses mensongères sur l'exécution de code** (`18 ateliers de code interactifs`, `tester vos scripts de parsing RSS`), d'un **biais massif de longueur sur les QCM (62,5 % strict, 100 % sur les Ch.4 et Ch.6)**, d'un **badge de verrouillage erroné (`Réservé B1 et plus`)**, et de l'**omission complète du projet officiel du support source (Forum IA du Collège de Paris, p.27)**.

### 1.3 Top Constats Critiques et Majeurs (`*-C16-*`)

| ID | Axe | Sévérité | Constat synthétique | Preuve principale |
|---|---|---|---|---|
| **LANG-C16-01** | Langage & UI | **CRITIQUE** | Promesses mensongères d'exécution de code (« 18 ateliers de code interactifs », « expérimenter vos scripts de parsing RSS ») alors que 100 % des exercices et l'atelier sont en `language: "analyse"` (comparaison statique de texte). | `server/content/b3-veille.js:42`, `server/content/b3-veille/pages/accueil.js:106,143-155` |
| **PED-C16-01** | Évaluation QCM | **MAJEUR** | Biais de longueur massif sur les 48 QCM : **30/48 (62,5 %) strictement les plus longs** et **33/48 (68,8 %) ex-aequo**, culminant à **8/8 (100 %)** aux Chapitres 4 et 6. | `server/content/b3-veille/chapitre4.js:138-226`, `chapitre6.js:191-279` |
| **SRC-C16-01** | Alignement Source | **MAJEUR** | Omission totale de l'étude de cas / projet d'équipe officiel de la page 27 du support de Yan Nyaku (*Forum sur les innovations IA du Collège de Paris, équipe de 6 personnes, séminaire à 2 ans*) et du tableau croisé Passive/Active × Ponctuelle/Périodique/Permanente (p.10-11). | `COURS_B3/SEMESTRE I/veille technologique/VEILLE TECHNOLOGIQUE.pdf` (p.10-11, p.27) vs `server/content/b3-veille/` |
| **PED-C16-02** | Gating & Métadonnées | **MINEUR** | Absence de `lockLabel: 'Réservé B3 et plus'` dans `chapitre2.js` à `chapitre6.js` (contrairement à `b3-anglais` et `b3-cloud-azure`), affichant « Réservé B1 et plus » sur un cours de 3e année, et double échappement HTML `&amp;amp;` (6 occurrences dans `index.html`). | `b3-veille/chapitres/chapitre2.html`, `server/content/b3-veille.js:31` |
| **EX-C16-01** | Exercices | **MINEUR** | Calcul manuel de logarithme népérien $\ln(4/3) + 1 \approx 1{,}29$ exigé dans `vt3-c4-e2` sans calculatrice intégrée (compensé uniquement par le dévoilement de la valeur dans l'indice 2), et incohérence de registre signalée sur certains hints. | `server/exercises/b3-veille.js:565-620` |

---
