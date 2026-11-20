# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-algo` (Algorithmique B3) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## 6. SOURCE_DOCUMENT_ALIGNMENT

- **Supports bruts inspectés dans `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Algorithmique/`** :
  1. `ALGO_B3.pdf` (3 716 030 octets, 76 304 car., syllabus + cours de **M. AJAVON A. ELOM**, code `B3COM0101`, *« Algorithmique Décisionnels : listes, tris et arbres »*, 28h) :
     - **Ch. 01** : *Les bases de l'analyse* (algorithme, variables, constantes, affectation, lecture/écriture, calcul PTTC).
     - **Ch. 02** : *Stratégies de résolution des problèmes* (algorithme vs programme).
     - **Ch. 03** : *Calcul de Complexité d'un algorithme* (correction, efficacité, comptage d'instructions, Grand O).
     - **Ch. 04** : *Analyse de l'algorithme de tri* (tri par sélection, tri à bulles, tri par insertion, tri fusion en $N \log_2 N$, tri rapide).
     - **Ch. 05** : *Algorithmique des arbres* (arbres binaires, parcours préfixe/infixe/postfixe, ABR).
     - **Ch. 06** : *Algorithmique des Listes* (tableaux vs listes chaînées simples, création/affichage/recherche/suppression avec pointeurs, listes doublement chaînées, listes circulaires, piles et files).
  2. **8 petits PDF d'exercices élémentaires (niveau B1)** égarés dans le dossier B3 :
     - `Algorithme pour calculer le prix TTC du client.pdf` (remise 25 % si > 500 €, tranches d'âge Bébé/Enfant/Adulte, boucle 10..20) ;
     - `EXERCICE_si.pdf` et `EXERCICE_ssi.pdf` (état de l'eau Glace/Liquide/Vapeur selon température, calcul de $x^n$) ;
     - `Exo_Répéter.pdf` (table de multiplication par 2 avec `Répéter Jusqu'à`) ;
     - `TP.pdf` (tableau 2D des notes de 50 étudiants $\times$ 12 matières) ;
     - `exo_FUN_proc.pdf`, `proc_funct.pdf`, `tablo_proced.pdf` (procédure `SomCar`, passage par valeur/adresse, tableaux et procédures).
- **Verdict d'alignement** : Seuls les Chapitres 03 et 05 de `ALGO_B3.pdf` (Complexité et Arbres/ABR) sont couverts dans `b3-algo` (Ch. 1 et Ch. 2). **Tout le Chapitre 06 de `ALGO_B3.pdf` sur les listes chaînées (simples, doubles, circulaires, piles/files) et tout le Chapitre 04 sur les tris classiques ont disparu**, remplacés par un programme universitaire CLRS (Heapsort, Graphes/Kruskal, Dijkstra/Bellman-Ford, Programmation Dynamique) absent du support de M. Ajavon.

---
