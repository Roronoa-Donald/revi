# Audit du cours : b1-projet — Projet (B1)
> **Navigation Cours `b1-projet`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-projet` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **33/48 (68.8 % strict)**, **39/48 (81.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **30** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **101** tests (`[Cas N]` : 2, `[Question N]` : 16, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant du cours** : `b1-projet` ([server/courses.js](file:///home/rd/Desktop/proba/server/courses.js), [server/content/b1-projet.js](file:///home/rd/Desktop/proba/server/content/b1-projet.js), [server/exercises/b1-projet.js](file:///home/rd/Desktop/proba/server/exercises/b1-projet.js))
- **Domaine & Niveau** : Conduite d’un projet applicatif en Python (interface graphique Tkinter + base PostgreSQL `psycopg2`, gestion de stock), **Bachelor 1 (B1)** — avec dédoublement de programme par rapport au support B1 « Conception d’application de monitoring réseau » et une page d’exercices dédiée au management de projet classique.
- **Architecture éditoriale** : Cours **généré par `scripts/course-kit.js`** depuis `server/content/b1-projet.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, avec 18 exercices d’analyse (`language: "analyse"`) issus de [server/exercises/b1-projet.js](file:///home/rd/Desktop/proba/server/exercises/b1-projet.js).
- **Statistiques exactes observées** :
  - **6 chapitres** (`chapitre1.html` à `chapitre6.html`) : Ch. 1 en accès libre (`sommaire.html:64`), Ch. 2–6 protégés (`B1 et plus`).
  - **58 QCM interactifs** : **48 QCM de chapitre** (8 questions × 6 chapitres) + **10 QCM sécurisés** sur [simulateur-examen.html](file:///home/rd/Desktop/proba/b1-projet/chapitres/simulateur-examen.html#L125-L215) (`pages.js:461-472`, où toutes les 10 bonnes réponses sont encodées à l’indice `0` en source, mélangées côté client au chargement par `b1-projet/assets/js/cours.js:42-71`).
  - **8 exercices écrits d’examen blanc** sur [simulateur-examen.html](file:///home/rd/Desktop/proba/b1-projet/chapitres/simulateur-examen.html#L71-L121) : Examen 1 (`/5 × 4 = 20/20`) et Examen 2 (`/5 × 4 = 20/20`).
  - **30 flashcards** sur [cartes.html](file:///home/rd/Desktop/proba/b1-projet/chapitres/cartes.html) (5 par module).
  - **18 exercices interactifs `analyse`** (`pr-c1-e1` à `pr-c6-e3`, 3 par chapitre, évalués localement par `localRunner.runAnalyse`) : **18/18** passent `runTests`, mais **2/18** seulement concordent sur `examples[0]` (`ex0Match=2/18` : `pr-c4-e3` et `pr-c5-e1` sont au format hérité `[Cas N]`, dont `examples[0].expected` est masqué dans le HTML généré).
  - **1 atelier d’analyse** ([atelier.html](file:///home/rd/Desktop/proba/b1-projet/atelier.html)) et **1 page d’exercices supplémentaires + projet intégrateur** ([exercices/exercices.html](file:///home/rd/Desktop/proba/b1-projet/exercices/exercices.html)).
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Python 3.7+, notions de POO (`class Database`, `self`), notions de bases de données relationnelles et SQL (`sommaire.html:67`).
  - *Réels* : SQL DDL/DML (`SERIAL`, `DECIMAL`, `INSERT/SELECT/UPDATE/DELETE`), POO Python + gestion d’exceptions (`try/except`), Tkinter (`grid`/`pack`, `Treeview`, callbacks), mais **aucun exercice n’écrit réellement du Python** (`language: "analyse"`).
- **Verdict critique global** : **NON CONFORME / INCOHÉRENCE MULTI-COUCHES (migration inachevée Bash → `analyse`, 3 sujets incompatibles entre pages, erreurs de code Python/SQLite dans les leçons, et divergence grave de support brut)**.
  - **Points solides** : 16 exercices sur 18 (`pr-c1-e1..c4-e2`, `c5-e2..c6-e3`) ont été réécrits en études de cas narratives concrètes (librairie Sésame) avec questions précises et `takeaway` détaillés, et les 6 chapitres suivent fidèlement `tutoriel_projet.pdf`.
  - **Défaillances critiques** :
    1. **Schizophrénie thématique entre 3 sujets incompatibles** : les 6 chapitres + simulateur + cartes portent sur **une appli Python/Tkinter/PostgreSQL de gestion de stock** (`tutoriel_projet.pdf`, archivé à la racine `b1/`), le support mappé officiel dans `cours B1 IT/Proje/` porte sur **le monitoring réseau SNMP/Nagios/Zabbix** (`CDP_COURS_PROJET TUTEURE 2 - CONCEP APP MONITORING .pdf`, 0 % repris !), et `exercices/exercices.html` porte sur **le management de projet classique (Triangle d’or, WBS, RACI, Gantt, Scrum, EVM)** sans aucun rapport avec les 6 chapitres !
    2. **Migration inachevée Bash → `analyse` laissant des mensonges et instructions contradictoires** : `index.html:7,10`, les introductions des 6 chapitres (`chapitres-1-3.js:12`, `chapitres-4-6.js:13`), `chapitre1.html:129` (`version -ge 37`), `chapitre2` (`dans l'ordre, sortie au premier ko`), `chapitre5` (`stock -eq 0`, `-lt seuil`) et `atelier.html` parlent encore explicitement de **scripts Bash réellement exécutés sur serveur distant avec quota** !
    3. **Atelier d’analyse cassé et incohérent (`atelier.html:78-129`)** : le starter `[Cas 1]` contredit la consigne (demande du Python/code alors que l’énoncé parle d’un « script proposé »), le texte mentionne un bouton/champ « Entrée du programme » inexistant en mode `analyse`, avertit de pannes Bash (`Case incomplet`, `Ordre des lectures inversé`), et prétend à tort passer par un serveur distant à quota journalier.
    4. **Contradictions techniques graves dans les chapitres 2 et 3** : `chapitre2.html:85` enseigne un exemple **SQLite** (`Database("stock.db")`) juste après avoir imposé **PostgreSQL (`psycopg2`)** ; `chapitre3.html:155-156` passe la chaîne brute `self.champ_prix.get()` sans `float()` ni `try/except ValueError` et utilise des attributs/méthodes incompatibles (`self.conn`, `self.rafraichir_tableau()`) avec §2 (`self.connection`, `actualiser_tableau()`).
    5. **`pr-c4-e3` et `pr-c5-e1` non migrés (`[Cas N]` / `# Données :`) + exemple résolu absent en HTML** : privés d’exemples de sortie dans le navigateur (`expected` masqué) et truffés d’indices Bash (`-eq 0`, `-lt seuil`).

---


---

## CONSTATS_PROVISOIRES

- **`SRC-C05-03` — Gravité : `CRITIQUE` — Schizophrénie thématique : 3 sujets incompatibles entre support B1 IT (Monitoring réseau), chapitres (`tutoriel_projet.pdf` Stock Python/PG) et `exercices.html` (PM WBS/Gantt/EVM)**
  - **Preuves** : Le dossier source mappé `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Proje/` contient uniquement `CDP_COURS_PROJET TUTEURE 2 - CONCEP APP MONITORING .pdf` (SNMP/Nagios/Zabbix). Les 6 chapitres, le mémo, les cartes et le simulateur suivent exclusivement `/home/rd/Desktop/proba_archives_raw/b1/tutoriel_projet.pdf` (appli de stock Python/Tkinter/PostgreSQL). Enfin [b1-projet/exercices/exercices.html:56-123](file:///home/rd/Desktop/proba/b1-projet/exercices/exercices.html#L56-L123) (`pages.js:516-585`) porte sur WBS, RACI, PERT, Gantt, Agile et EVM (`SPI`/`CPI`) sans aucun lien avec les chapitres.
  - **Impact** : L’étudiant B1 préparant le cours « Projet tutoré 2 — App Monitoring » ne trouve aucune de ses notions ; inversement celui qui suit les chapitres découvre une page `exercices.html` hors sujet par rapport au sommaire (`:126`).
  - **Remédiation** : Arbitrer le programme officiel B1 (`App Monitoring` vs `Gestion de Stock`), aligner `exercices/exercices.html` sur le même projet applicatif (ex. rédaction de cahier des charges, architecture et tests d’intégration de l’appli retenue), et retirer toute contradiction entre `sommaire.html` et `exercices.html`.

- **`LANG-C05-03` — Gravité : `CRITIQUE` — Migration inachevée Bash → `analyse` : l’accueil, les chapitres, les indices et l’atelier mentent sur le langage et le fonctionnement réel**
  - **Preuves** : [b1-projet/index.html:7,10](file:///home/rd/Desktop/proba/b1-projet/index.html#L7) (`server/content/b1-projet.js:12-14,45`) affirme *« Six chapitres qui s'exercent tous en Bash »* ; [chapitre1.html:129](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre1.html#L129) cite `version -ge 37` ; `chapitres-1-3.js:12,268` et `chapitres-4-6.js:13,86,220` annoncent des scripts Bash (`stock -eq 0`, `-lt seuil`) ; [atelier.html:78-129](file:///home/rd/Desktop/proba/b1-projet/atelier.html#L78-L129) mêle `[Cas 1]`, référence inexistante à `« Entrée du programme »`, erreurs Bash (`Case incomplet`) et faux quota serveur ; [chapitre5.html:187](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre5.html#L187) (`pr-c5-e1:676`) donne encore un indice en syntaxe Bash (`-eq 0`, `-lt seuil`).
  - **Impact** : Confusion totale pour l’apprenant qui croit devoir écrire des scripts Bash dans un atelier `analyse` local, et perte totale de crédibilité pédagogique.
  - **Remédiation** : Purger toutes les mentions Bash, `Entrée du programme`, quotas distants et codes `-eq`/`-lt` de `b1-projet.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js` et `pr-c5-e1` ; réécrire `atelier.html` autour d’un vrai cas libre en format `[Question N]` `analyse`.

- **`EXO-C05-03` — Gravité : `ÉLEVÉE` — Deux exercices non migrés (`pr-c4-e3`, `pr-c5-e1`) en format `[Cas N]` sans exemple de sortie visible côté client**
  - **Preuves** : Dans [server/exercises/b1-projet.js:627-705](file:///home/rd/Desktop/proba/server/exercises/b1-projet.js#L627-L705), `pr-c4-e3` et `pr-c5-e1` conservent les anciens starters `[Cas 1]`/`# Données :`, n’ont ni `exampleTitle` ni réponse expliquée dans `stdin`, et `generate-code-labs.js:125` masque leur `examples[0].expected` sur [chapitre4.html:296-302](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre4.html#L296-L302) et [chapitre5.html:177-183](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre5.html#L177-L183). Leurs `takeaway` (`:664,704`) se limitent à une phrase générique.
  - **Impact** : L’étudiant ne voit aucun modèle du format de sortie attendu et échoue à l’aveugle, en rupture complète avec les 16 autres exercices du cours.
  - **Remédiation** : Convertir `pr-c4-e3` et `pr-c5-e1` au format narratif `[Question N]` avec contexte librairie Sésame, exemple résolu visible dans `stdin` et `takeaway` pas-à-pas.

- **`PED-C05-07` — Gravité : `ÉLEVÉE` — Contradiction SQLite vs PostgreSQL en Ch. 2 et code Tkinter bogué (`float()` et `try` manquants, méthodes divergentes) en Ch. 3**
  - **Preuves** : [chapitre2.html:85](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre2.html#L85) (`chapitres-1-3.js:219`) illustre la classe `Database` avec `db = Database("stock.db")` (SQLite) en plein cours PostgreSQL (`psycopg2`). [chapitre3.html:155-156](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre3.html#L155-L156) (`chapitres-1-3.js:442`) écrit `self.db.ajouter(nom, self.champ_cat.get(), int(self.champ_qte.get()), self.champ_prix.get())` (oublie `float()` sur le prix et `try/except ValueError`), `self.conn.commit()` et `self.rafraichir_tableau()`, contredisant `self.connection.commit()` et `actualiser_tableau()` utilisés partout ailleurs dans le cours.
  - **Impact** : En recopiant les exemples du cours, l’étudiant mélange SQLite et PostgreSQL et introduit un crash `ValueError` non attrapé + `AttributeError` sur `self.conn`/`rafraichir_tableau`.
  - **Remédiation** : Aligner l’exemple Ch. 2 sur `Database(host=..., database="gestion_stock", ...)` (`psycopg2`) et corriger l’exemple Ch. 3 avec `try / except ValueError`, `float(self.champ_prix.get())` et `actualiser_tableau()`.

- **`PED-C05-08` — Gravité : `MOYENNE` — Double échappement `&amp;amp;` du titre `exercices.html`, faute `L'améliorations` et réponses d’examen toutes à `correct: 0` en source**
  - **Preuves** : [b1-projet/exercices/exercices.html:6,9](file:///home/rd/Desktop/proba/b1-projet/exercices/exercices.html#L6) (`pages.js:589`) affiche `&amp;amp;` dans `<title>` ; `chapitres-4-6.js:384` contient `L'améliorations` ; `pages.js:461-472` encode toutes les 10 bonnes réponses du simulateur à `correct: 0` (mitigé à l’exécution navigateur par Fisher-Yates dans `b1-projet/assets/js/cours.js:42-71`).
  - **Remédiation** : Corriger `&amp;amp;` → `&amp;` dans `pages.js:589`, corriger la faute d’accord en Ch. 6, et varier les indices `correct` dans `pages.js:461-472`.
