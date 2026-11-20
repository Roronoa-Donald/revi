# Audit du cours : b1-php — PHP (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

### Inventaire complet des supports bruts (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/php/`) — 6 fichiers
1. `SYLLABUS_Développement Web  PHP ,XML et AJAX.pdf` (126 lignes extraites) : Syllabus officiel **B1COM0306 — DÉVELOPPEMENT WEB : PHP, XML ET AJAX** (Bachelor 1 IT, S2, 32h, 3 crédits). Objectifs explicites : (1) rôle de PHP côté serveur, (2) scripts PHP avec formulaires et bases de données, (3) **créer, lire et manipuler des documents XML**, (4) **utiliser AJAX pour la communication asynchrone client-serveur**, (5) **intégrer PHP, XML et AJAX dans une application web simple**.
2. `CoursPHP.pdf` (2468 lignes extraites, support Jérôme Cutrona 2012–2013) : Architecture web PHP, types, variables, opérateurs, structures de contrôle, fonctions, tableaux, formulaires GET/POST, bases MySQL (sans sessions ni POO/XML/AJAX).
3. `Cours-PHP-PDO.pdf` (937 lignes extraites, 2013–2014) : Extension PDO, pilotes (`PDO_MYSQL`, `PDO_SQLITE`...), `ERRMODE_EXCEPTION`, `query`, `prepare`, `bindParam`/`bindValue`, `PDO::FETCH_ASSOC`.
4. `connexion_php_mysql.docx` (4731 caractères, document 2025–2026) : Comparatif `mysql_*` (obsolète) / `MySQLi` / `PDO` (recommandée), DSN, `try/catch (PDOException)`, `SELECT` (`query/fetch`), `INSERT` (`prepare/execute`).
5. `xml.pdf` (2709 lignes extraites, LO17 Stéphane Crozat, 2016) : Cours complet sur XML — exemples, document bien formé, balises/attributs, DTD, schémas, manipulations.
6. `TP1.pdf` (418 lignes extraites, Licence Informatique/Miage S6 — XML - TP n°1) : Exercices XML (`exo1.xml`, `exo2.xml`, validation `xmllint`, balises mal fermées, `&` non échappé).

### Comparaison Sources brutes vs Cours publié
- **Couverture PHP + MySQL/PDO (très fidèle et modernisée)** : Le cours publié adapte proprement `CoursPHP.pdf`, `Cours-PHP-PDO.pdf` et `connexion_php_mysql.docx` pour PHP 8 (`str_contains`, `intdiv`, `??`, `ERRMODE_EXCEPTION`, requêtes préparées), en retirant les vieilleries de 2012 (`PHP4`/`PHP5` slide 2, `mysql_*`) et en ajoutant la dimension CLI pour l’exécution automatisée ainsi que `$_SESSION` et la sécurité XSS (`htmlspecialchars`).
- **Écart critique — Citation mensongère de `TP1` et omission de 2/3 du syllabus B1** : Les pieds de page de tous les chapitres (`chapitre2.html:396`, `chapitre3.html:398`, `chapitre5.html:431`, `chapitre6.html:437`, `chapitre8.html:421`) déclarent : *« Sources : supports B1 (Cours-PHP-PDO, CoursPHP, TP1)... »*. Or **`TP1.pdf` porte exclusivement sur XML et `xmllint`**, pas sur PHP ! Aucune page du cours `b1-php` ne mentionne XML (ni `xml.pdf`, ni `TP1.pdf`) ni AJAX, laissant les étudiants sans préparation sur 2 des 3 axes officiels de l’UE `B1COM0306`.

---
