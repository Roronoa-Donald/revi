# Audit du cours : b1-projet — Projet (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-projet`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

### Chaîne pédagogique chapitre par chapitre (6 chapitres)
1. **Ch. 1 — Cadrage du projet** *(Accès libre)* : Présentation et 5 objectifs du tutoriel stock, prérequis Python 3.7+/Tkinter/PostgreSQL, installation `apt`/`pip`, structure 4 fichiers (`main.py`, `database.py`, `requirements.txt`, `README.md`).
2. **Ch. 2 — La base de données** : Table `produits` (5 colonnes dont `SERIAL` et `DECIMAL(10,2)`), classe `Database`, connexion `psycopg2` avec `try/except`, `commit()`/`fetchall()`/fermeture `cursor` puis `connection`, 4 requêtes CRUD paramétrées `%s`.
3. **Ch. 3 — L’interface Tkinter** : Enchaînement 2 écrans (connexion puis fenêtre principale), widgets (`Label`, `Entry`, `Button`, `Frame`, `ttk.Treeview`), placement `pack` vs `grid`, 4 `messagebox` (`showinfo`, `showwarning`, `showerror`, `askyesno`), validation champs et `ValueError`.
4. **Ch. 4 — Cycle de vie d’un produit** : Workflow Valider → Appeler → Rafraîchir (`effacer_champs`, `actualiser_tableau`), ajout (`INSERT`), modification (`UPDATE WHERE id`), suppression confirmée (`askyesno` + `DELETE WHERE id`), entrées/sorties de stock avec refus des sorties excessives.
5. **Ch. 5 — Logique métier du stock** : Cascade d’alertes (`0` rupture, `< seuil` alerte, `>= seuil` ok), valeur totale (`quantite × prix` accumulée), recherche par catégorie, boucle de maximum strict (premier gagne à égalité), recherche vide valide.
6. **Ch. 6 — Fiabiliser et livrer** : 4 pannes classiques (`service postgresql`, `pip`, `apt python3-tk`, `# -*- coding: utf-8 -*-`), export CSV (`;` francophone, en-tête avant la boucle), pistes d’amélioration (graphiques matplotlib, authentification), tableau de bord de soutenance.

### Ruptures de progression relevées
- **Rupture transversale « Méthode d’exécution »** : L’apprenant lit en `index.html:7,10` que « six chapitres s’exercent tous en Bash » (`chapitre1.html:129`: `version -ge 37`, etc.), puis découvre en bas de page des grilles `[Question N]` en texte libre (`analyse`), puis deux grilles `[Cas N]` à format CLI cryptique (`pr-c4-e3`, `pr-c5-e1`), et enfin une zone `exercices.html` consacrée au WBS/RACI/Gantt/EVM !
- **Rupture Ch. 2 → `Database("stock.db")`** : `chapitre2.html:85` introduit un exemple SQLite (`stock.db` en fichier local) en plein chapitre consacré au serveur PostgreSQL (`CREATE DATABASE gestion_stock`, `host`, `user`, `password`, `psycopg2`).
- **Rupture Ch. 3 → Code Tkinter défectueux** : `chapitre3.html:155-156` présente comme modèle de validation un code sans `float()` ni `try/except` qui appelle des méthodes inexistantes par rapport au reste du chapitre.

---
