# Audit du cours : `droit` — Droit Informatique (B2)
> **Navigation Cours `droit`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `droit` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **29/48 (60.4 % strict)**, **33/48 (68.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **93** tests (`[Cas N]` : 0, `[Question N]` : 18, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW
- **Identifiant et Niveau** : `droit` (`idPrefix: dr2`, niveau Bachelor 2 / `b2`, Cluster 08 — Gouvernance, SI & Droit).
- **Titre déclaré** : *« Droit informatique B2 — données personnelles, RGPD, sources et sanctions »* (`server/content/droit.js:31`).
- **Architecture de génération** : Module principal `server/content/droit.js` + 13 sous-modules dans `server/content/droit/` (`chapitre1.js` à `chapitre6.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, `pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`, `pages/helpers.js`).
- **Pages HTML servies (`droit/`)** : 25 fichiers au total, dont les 13 pages du kit (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`) **plus 10 fichiers résiduels/orphelins de l'ancienne version statique** (`annexes/rgpd-togo.html`, `annexes/rgpd-ue.html`, `qcm-autonome.html`, `tp-exposes.html`, `assets/css/style.css`, `assets/js/download.js`, `assets/js/exercises.js`, `assets/js/gamification.js`, `assets/js/main.js`, `assets/img/favicon.svg`).
- **Catalogue d'exercices** : `server/exercises/droit.js` agrégeant `server/exercises/droit/chapitre1.js` à `chapitre6.js` (18 exercices, `dr2-c1-e1` à `dr2-c6-e3`, tous en pseudo-langage `analyse` au format `[Question N]`).
- **Supports bruts identifiés** : 5 PDF archivés dans `/home/rd/Desktop/proba_archives_raw/droitb2/droitb2/` (`Droit_Informatique_CDP_B2 IT_MILILA_2026_vf.pdf` de M. Pawilam-Lon MILILA, `QUESTIONS_DROIT INFORMATIQUE.pdf`, `RGPD TOGO.pdf` = Loi n° 2019-014, `RGPD UNION EUROPEENE.pdf`, `TPE_DROIT INFORMATIQUE_B2 IT A.pdf`).
- **Verdict synthétique** : Le cours épouse fidèlement le support de M. MILILA (Collège de Paris Supérieur Togo, 2026) sur les chapitres 2 à 6, mais souffre de **quatre défauts majeurs** :
  1. **Schizophrénie juridictionnelle au Chapitre 1** : alors que le cours cible le Togo (Lomé, Kara, Sokodé, loi n° 2019-014, IPDCP, FCFA), les 3 exercices du Chapitre 1 (`dr2-c1-e1` à `dr2-c1-e3`) basculent en droit français et en euros (commerçant à Lyon, indemnité légale française d'un quart de mois par an au Ch.5 `dr2-c5-e1`, arbitrage SARL/SAS de droit français plutôt qu'OHADA AUSCGIE).
  2. **Contradiction frontale sur le langage d'évaluation** : `server/content/droit.js:32` et `droit/index.html` annoncent encore que *« Chaque notion est mise en œuvre dans un script Bash exécuté dans la page »* (et `AGENTS.md` liste encore *« 18 Bash exercises »*), alors que les 18 exercices ont été migrés vers `language: "analyse"` (`[Question N]`), tandis que `droit/atelier.html` affiche un bandeau IDE de programmation (`Ctrl+Entrée`, `Entrée du programme (stdin)`).
  3. **Biais de longueur massif dans les QCM** : sur les 48 questions de fin de chapitre (`ch.questions`), **29/48 (60,4 % strict, 33/48 soit 68,8 % ex-aequo)** ont pour bonne réponse l'option la plus longue (culminant à 7/8 = 87,5 % aux Chapitres 1 et 3).
  4. **Pollution du dossier servi `droit/`** par 10 fichiers orphelins (`qcm-autonome.html`, `tp-exposes.html`, `annexes/*.html`, anciens scripts JS) non maintenus par le générateur.

---


---

## CONSTATS_PROVISOIRES

### `LANG-C08-DROIT-01` — Mention mensongère de scripts Bash dans `server/content/droit.js` et `droit/index.html`
- **Gravité** : Majeure
- **Preuves** : `server/content/droit.js:32` (*« Chaque notion est mise en œuvre dans un script Bash exécuté dans la page »*), `droit/index.html` (`mention_Bash=true`), `droit/atelier.html` (`Ctrl+Entrée`, `Entrée du programme (stdin)`).
- **Impact** : L'étudiant en droit informatique lit sur la page d'accueil qu'il va programmer des scripts Bash, alors que les 18 exercices sont des questionnaires juridiques en mode `analyse`.
- **Remédiation** : Remplacer dans `server/content/droit.js:32` la mention *« dans un script Bash exécuté dans la page »* par *« dans une étude de cas juridique interactive »* et régénérer les pages (`npm run courses -- droit`).

### `PED-C08-DROIT-01` — Confusion juridictionnelle France / Togo dans les exercices des Chapitres 1, 4 et 5
- **Gravité** : Majeure
- **Preuves** : `server/exercises/droit/chapitre1.js:9-160` (`dr2-c1-e1` à Lyon en €, `dr2-c1-e3` arbitrage SARL/SAS français en €), `server/exercises/droit/chapitre4.js:9-59` (`dr2-c4-e1` appliquant une loi votée par le *« Parlement français »* à une boulangère du marché de Lomé), `server/exercises/droit/chapitre5.js:9-64` (`dr2-c5-e1` calculant une indemnité légale de licenciement française à 1/4 de mois par an au milieu du chapitre sur le RGPD).
- **Impact** : Induit en erreur les étudiants togolais de B2 IT sur le droit réellement applicable dans leur juridiction (droit OHADA et Code pénal/travail togolais vs droit français cité à titre comparatif/historique).
- **Remédiation** : Préciser explicitement dans `dr2-c4-e1` que les textes français (1881, Code civil art. 9, loi 78-17) sont étudiés à titre de sources historiques/comparées du support de cours, et remplacer ou contextualiser les cas français des Ch.1 et Ch.5.

### `PED-C08-DROIT-02` — Biais de longueur massif sur les QCM de chapitres (60,4 % strict, 87,5 % sur Ch.1 et Ch.3)
- **Gravité** : Moyenne
- **Preuves** : `server/content/droit/chapitre1.js` (7/8 = 87,5 %), `chapitre3.js` (7/8 strict, 8/8 ex-aequo = 100 %), `chapitre6.js` (5/8 = 62,5 %) ; total : 29/48 (60,4 % strict) et 33/48 (68,8 % ex-aequo).
- **Impact** : L'étudiant peut réussir près de 70 % des QCM sans lire les questions, simplement en cochant l'option la plus longue.
- **Remédiation** : Équilibrer la longueur des distracteurs dans `server/content/droit/chapitre1.js` à `chapitre6.js`.

### `SRC-C08-DROIT-01` — 10 fichiers HTML/JS/CSS orphelins polluant le dossier servi `droit/`
- **Gravité** : Moyenne
- **Preuves** : `droit/qcm-autonome.html`, `droit/tp-exposes.html`, `droit/annexes/rgpd-togo.html`, `droit/annexes/rgpd-ue.html`, `droit/assets/css/style.css`, `droit/assets/js/download.js`, `droit/assets/js/exercises.js`, `droit/assets/js/gamification.js`, `droit/assets/js/main.js`, `droit/assets/img/favicon.svg`.
- **Impact** : Ces fichiers hérités de l'ancien site statique contournent le gabarit unifié du kit et exposent d'anciennes pages non maintenues.
- **Remédiation** : Archiver hors du dossier servi `droit/` les pages et scripts orphelins (ou intégrer officiellement les deux annexes légales `rgpd-togo` et `rgpd-ue` au kit).
