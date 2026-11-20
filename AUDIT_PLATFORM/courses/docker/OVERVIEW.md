# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `docker` (Docker B2)
> **Navigation Cours `docker`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `docker` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **37/48 (77.1 % strict)**, **39/48 (81.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (shell: 18) totalisant **107** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `shell` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

---

## 1. OVERVIEW
- **Identifiant & Niveau** : `docker` — *Docker B2 — Conteneurisation Linux, Dockerfile, Réseau & Orchestration Compose* (Bachelor 2, `idPrefix: dk2`).
- **Architecture de génération** : Cours généré via `scripts/generate-courses.js` et `scripts/course-kit.js` à partir de `server/content/docker.js` (58 lignes), `server/content/docker/chapitres-1-3.js`, `server/content/docker/chapitres-4-6.js` (doublés par les modules unitaires `server/content/docker/chapitre1.js` à `chapitre6.js`) et `server/content/docker/pages/*.js`.
- **Fichiers servis dans `docker/`** : 17 fichiers au total, dont 13 pages HTML générées (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`), `cours.css`, `cours.js`, ainsi que **2 fichiers orphelins hérités** non utilisés par le gabarit actuel : `docker/assets/css/style.css` et `docker/assets/js/main.js`.
- **Volume & Contenu** :
  - **6 chapitres** totalisant 25 sections de cours, 36 objectifs pédagogiques (6/chapitre), 36 étapes méthodologiques (6/chapitre), 27 erreurs fréquentes (`pitfalls`), **36 flashcards** (6/chapitre) et **48 questions QCM** (8/chapitre).
  - **18 exercices de code** (`dk2-c1-e1` à `dk2-c6-e3`, 3 par chapitre : niveaux `n1`, `n2`, `n3`) dans `server/exercises/docker/chapitre1.js` à `chapitre6.js`, déclarés en langage `shell` (Bash).
- **Verdict global** : **CONTENU THÉORIQUE SOLIDE MAIS RUPTURE DOCUMENTAIRE PYTHON/BASH, SOLUTIONS 100 % AWK AVEC PIÈGE STARTER `$(cat)`, ET BIAIS DE LONGUEUR QCM CRITIQUE (77,1 %)**. Le cours explique avec rigueur les mécanismes internes de Docker (Namespaces, Cgroups, Overlay2, OCI, Multi-Stage, Compose, CIS Benchmark), mais souffre d'une migration inachevée de Python vers Bash : les pages d'accueil et d'examen annoncent toujours « 18 ateliers de programmation Python », les starters Bash piègent l'étudiant en vidant `stdin` dans `input_data="$(cat)"`, les solutions sont écrites intégralement en `awk` (dont un calcul d'entiers de taille arbitraire $> 2^{53}$ hors-sujet en Ch.1), et 37 questions QCM sur 48 sont devinables à la longueur.

---


---

## 7. CONSTATS_PROVISOIRES

| ID | Sévérité | Catégorie | Localisation (`fichier:ligne`) | Description factuelle & Preuve |
|---|---|---|---|---|
| `PED-C12-01` | **HAUTE** | Biais QCM | `server/content/docker/chapitre1.js` à `chapitre6.js` | **37/48 questions QCM (77,1 %)** ont la bonne réponse strictement la plus longue (39/48 = 81,3 % ex-aequo), atteignant **7/8 (87,5 %)** aux Chapitres 2, 4 et 6. L'étudiant peut valider les QCM sans lire les questions. |
| `LANG-C12-01` | **HAUTE** | Rupture Langage | `server/content/docker.js:47`, `server/content/docker/pages/accueil.js`, `server/content/docker/pages/examens-exercices.js` | Les pages d'accueil (`docker/index.html`), d'exercices (`docker/exercices/exercices.html`) et le simulateur d'examen annoncent **« 18 ateliers de programmation Python »**, alors que les 18 exercices (`dk2-*`) sont configurés en **`shell` (Bash)**. |
| `EX-C12-01` | **HAUTE** | Piège Starter Bash | `server/exercises/docker/chapitre1.js:34,95,152` (et Ch.2 à Ch.6, 18 exercices) | Les 18 starters Bash contiennent `input_data="$(cat)"` qui vide `stdin`, tandis que les 18 solutions officielles invoquent `awk '...'` directement sur `stdin` en supprimant cette ligne. Un étudiant qui écrit une commande lisant `stdin` sous la ligne du starter obtient une sortie vide. |
| `EX-C12-02` | **HAUTE** | Vestige Python / Hors-sujet AWK | `server/exercises/docker/chapitre1.js:96,104-123` (`dk2-c1-e2`) | Le test 4 `"Entiers décimaux au-delà de 2^53"` (`stdin: "1 9007199254740995 9\n11 5"`) impose une implémentation de 45 lignes de multiplication BigInt par tranches décimales en AWK (`add_decimal`, `multiply_decimal`) dans un exercice de niveau Ch.1 sur Docker. |
| `EX-C12-03` | **MOYENNE** | Difficulté disproportionnée & Indices Python | `server/exercises/docker/chapitre5.js:61-120` (`dk2-c5-e2`), `chapitre1.js:51`, `chapitre2.js:51`, `chapitre4.js:94` | `dk2-c5-e2` exige de coder un tri topologique de Kahn avec détection de cycle en Bash/AWK. De plus, les indices de `dk2-c1-e1`, `dk2-c2-e1` et `dk2-c4-e2` parlent encore de « dictionnaire » et de tuple `(ip, port)` hérités de Python. |
| `TECH-C12-01` | **BASSE** | Double échappement HTML & Fichiers orphelins | `server/content/docker.js:31`, `server/content/docker/chapitre1.js:10` (Ch.1-4,6), `docker/assets/css/style.css`, `docker/assets/js/main.js` | Présence de `&amp;` dans les titres JS générant `&amp;amp;` dans le HTML compilé (`index.html`, `formules.html`, `simulateur-examen.html`), et présence de 2 fichiers assets orphelins (`assets/css/style.css`, `assets/js/main.js`) dans `docker/`. |
