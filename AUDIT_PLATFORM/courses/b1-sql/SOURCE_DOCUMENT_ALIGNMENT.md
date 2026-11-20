# Audit du cours : b1-sql — Bases de données & SQL — interroger une base (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-sql`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

Les supports archivés dans `/home/rd/Desktop/proba_archives_raw/cours B1 IT/SQL/` comprennent :
1. `SUPPORT_BDD_SQL_IT-B1_LITE.pdf` (Simon Pierre EDOH, IT-B1 2025–2026, 2 391 lignes non vides) : cours principal sur généralités BDD/SGBD, modèle relationnel, types MySQL, LDD/LMD (`CREATE`, `INSERT`, `SELECT`, `WHERE`, `JOIN`, `GROUP BY`, `HAVING`, `UPDATE`, `DELETE`) et administration MySQL (`CREATE USER`, jokers 8.4, `GRANT`/`REVOKE`, `GRANT OPTION`).
2. `COURS.FBDcomplet 1.pdf` (Ing. KPELOU Manzamasso, 3 158 lignes non vides) : cours « Fondamentaux des bases de données » avec rappel MCD/Université `GESETUDE`, passage Merise MCD→MLD, algèbre relationnelle complète ($\sigma, \pi$, produit cartésien, jointure, division), puis introduction au SQL (LDD, LMD, LCD).
3. `EXO-SQL.docx` (60 paragraphes) : exercices sur une base festival de musique et `Départements`/`Employés` mêlant **requêtes algébriques** et requêtes SQL.
4. `SQL/TUTO-AnalyseSI.pdf` (253 lignes) : tutoriel de modélisation et génération Access/MySQL sous *AnalyseSI*.
5. `SQL/data_marques.sql`, `SQL/data_voitures.sql` (96 lignes), `SQL/MAJ_Code_marques_Voiture.sql` : scripts réels du parc automobile togolais (`TG-...`).

**Comparaison de fidélité et écarts constatés** :
- **Fidélité au support Edoh (`SUPPORT_BDD_SQL_IT-B1_LITE.pdf`)** : très élevée sur la structure des 6 chapitres et sur les exemples/QCM d'administration MySQL (`delegueITB1`, `profside`, `yeslows`, `youssoufa@%.camer.net`, `GRANT OPTION`). Le jeu de données `parc_auto` provient directement de `data_marques.sql` et `data_voitures.sql`.
- **Assainissement légitime des données brutes** : le script brut `data_voitures.sql` contenait des anomalies (`immat = NULL` sur la 3e ligne, fautes `SUZIKI`, `TOYOYA`, `ELECTRIC`, absence initiale de `codemarque` corrigée par `MAJ_Code_marques_Voiture.sql`). `PARC_SQL` les a proprement corrigées (`23` voitures valides, orthographe normalisée, dates ISO `AAAA-MM-JJ`, ajout de `Equipement` et `VoitureEquipement` pour les jointures N–N).
- **Coupes non compensées** : toute la partie **MCD/MLD** (`TUTO-AnalyseSI.pdf`, `COURS.FBDcomplet 1.pdf` Ch.1–2) et **algèbre relationnelle** (`COURS.FBDcomplet 1.pdf` Ch.2, `EXO-SQL.docx`) a été évacuée du cours (redirigée sans doute vers `b1-merise`, mais aucun pont explicite n'est posé, et pourtant le *Dossier de synthèse* affiche « Modélisation DDL »).
- **Inventions hors sources non préparées** : les transactions, vues, index, `EXPLAIN QUERY PLAN` (`exercices/exercices.html:615-633`) et la sous-requête `sq-c6-e3` ne découlent pas d'une progression issue des chapitres ; le *Dossier de synthèse* e-commerce (`pages.js:635-646`) est un gabarit générique resté à l'état d'intention.

---
