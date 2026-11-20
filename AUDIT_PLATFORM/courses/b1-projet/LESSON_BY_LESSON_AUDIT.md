# Audit du cours : b1-projet — Projet (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-projet`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Cadrage du projet ([chapitre1.html](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre1.html))
- **A. Intro** : Pose clairement le contexte de l’application de gestion de stock (`main.py`, `database.py`).
- **B. Explication** : Clair sur les 5 objectifs, prérequis et séparation en couches. *Contradictions graves* : l’introduction de section exercices (`chapitres-1-3.js:12`) annonce encore « trois exercices Bash par chapitre », et la boîte technique/règle à `chapitre1.html:129` impose la syntaxe Bash **`version -ge 37`** pour simuler Python 3.7+ !
- **C. Exemples** : Arborescence des 4 fichiers et commandes Ubuntu (`apt`/`pip`) fidèles à `tutoriel_projet.pdf`.
- **D. Mémorisation** : Cohérente.
- **E. Vérification / QCM** : 8 QCM justes et ciblés sur le cadrage (`main.py` vs `database.py`, `psycopg2-binary`, `python3-tk`).

### Chapitre 2 — La base de données ([chapitre2.html](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre2.html))
- **A. Intro & B. Explication** : Bonne explication du schéma `produits`, `SERIAL`, `DECIMAL(10,2)` vs `FLOAT`, `commit()`, `%s` anti-injection SQL, et ordre de fermeture (`cursor` puis `connection`).
  - *Erreur technique grave (`chapitre2.html:85` / `chapitres-1-3.js:219`)* : Le code d’illustration de la classe `Database` écrit `db = Database("stock.db")` (convention SQLite mono-fichier) alors que tout le reste du chapitre explique `psycopg2.connect(host, database, user, password)` sur PostgreSQL !
  - *Résidu Bash (`chapitres-1-3.js:268`)* : annonce l’évaluation en Bash (*« dans l’ordre, sortie au premier ko »*).
- **C–E** : Requêtes CRUD bien montrées ; 8 QCM pertinents et sans erreur de corrigé.

### Chapitre 3 — L’interface Tkinter ([chapitre3.html](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre3.html))
- **A. Intro & B. Explication** : Claire sur les 2 écrans, `pack` vs `grid` (interdiction du mélange), `command=fn` sans parenthèses, les 4 `messagebox`.
  - *Code exemple bogué et contradictoire (`chapitre3.html:155-156` / `chapitres-1-3.js:442`)* : L’exemple de méthode `ajouter()` écrit `self.db.ajouter(nom, self.champ_cat.get(), int(self.champ_qte.get()), self.champ_prix.get())` : (1) oublie `float(...)` sur le prix (`champ_prix.get()` passe une `str` à PostgreSQL `DECIMAL` !), (2) omet le bloc `try / except ValueError` pourtant enseigné comme règle absolue juste au-dessus et testé dans `pr-c3-e3`, (3) utilise `self.conn.commit()` et `self.rafraichir_tableau()` alors que le Ch. 2, Ch. 4, `cartes.html:88` et `tutoriel_projet.pdf` utilisent `self.connection.commit()` et `actualiser_tableau()`.
- **C–E** : Exemples visuels compréhensibles par ailleurs ; 8 QCM justes.

### Chapitre 4 — Cycle de vie d’un produit ([chapitre4.html](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre4.html))
- **A. Intro & B. Explication** : Le triptyque Valider → Appeler → Rafraîchir, `UPDATE`/`DELETE` avec `WHERE id`, confirmation `askyesno`, et règle du stock jamais négatif sont bien posés. *Résidu Bash* en Ch. 4 (`chapitres-4-6.js:13`: « trois exercices Bash par chapitre »).
- **C–E** : 8 QCM justes. En fin de chapitre (`chapitre4.html:296-302`), l’exercice 3 (`pr-c4-e3`) casse brutalement le format des exercices précédents (retour au format `[Cas N]` / `# Données :` sans exemple de sortie).

### Chapitre 5 — Logique métier du stock ([chapitre5.html](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre5.html))
- **A. Intro & B. Explication** : Cascade rupture/alerte/ok très claire, accumulation de valeur de ligne (`quantite × prix`), boucle de maximum avec test strict (`>`). *Résidu Bash* (`chapitres-4-6.js:86,220` : mentionne « un tableau associatif par produit » et **`stock -eq 0 → rupture, -lt seuil → alerte`** en plein chapitre Python !).
- **C–E** : 8 QCM justes. L’exercice 1 (`chapitre5.html:177-187`, `pr-c5-e1`) garde lui aussi le vieux format `[Cas N]` sans sortie attendue visible et avec l’indice Bash `-eq 0` / `-lt seuil` !

### Chapitre 6 — Fiabiliser et livrer ([chapitre6.html](file:///home/rd/Desktop/proba/b1-projet/chapitres/chapitre6.html))
- **A–E** : Bonne synthèse des 4 pannes de déploiement, de l’export CSV (`;` francophone, en-tête avant boucle), et du tableau de bord final. Coquille grammaticale mineure à Q8 (`chapitres-4-6.js:384` : *« L'améliorations »*). 8 QCM corrects.

---
