# Audit du cours : rd_java — Java B2 (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `rd_java`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

- **Recherche effectuée** :
  - `/home/rd/Desktop/proba/rd_java/` : aucun document PDF/DOCX source.
  - `/home/rd/Desktop/proba_archives_raw/` : aucun support de cours Java trouvé (`revi-mu-plateforme/revi-cours/rd_java/` contient seulement une copie HTML générée antérieure).
  - **Seule trace académique officielle B2 disponible** : `epreuves/Recueil_Epreuves_2024_2025.pdf` pp. 17–20 (`PROGRAMMATION ORIENTEE OBJET ET JAVA — B2 IT A,B`, rattrapage 2h) + OCR correspondant dans `proba_archives_raw/old_exam/deepseek_json_20260221_7a0a51.json` (`1 (18).jpeg` à `1 (21).jpeg`).
- **Comparaison directe (Épreuve officielle Java B2 2024/2025 vs Plateforme)** :
  - **Ex 1 (QCM de cours, 4 pts)** évalue :
    1. Surcharge de constructeurs (« plusieurs constructeurs ») → **absent du cours `rd_java`**.
    2. Attributs et méthodes `static` (appel par `MaClasse.maMethode()`) → **non enseigné comme concept objet en Ch4**.
    3. Rôle de la JVM : exécuter du **bytecode `.class`**, non le `.java` → **absent de Ch1 (`chapitre1.js`)**.
    4. Mot-clé **`final`** sur une méthode pour empêcher sa redéfinition → **Ch4 enseigne `final` uniquement sur les attributs (`L84`), jamais sur les méthodes/classes**.
  - **Ex 2 (Tableau statique, 4 pts)** : intérêts composés sur tableau → **couvert** par Ch1–Ch3.
  - **Ex 3 (Projet gestion bancaire `Client` / `Compte` / `CompteCourant` / `CompteEpargne`, 12 pts)** : encapsulation, constructeurs surchargés, `get`/`set`, `toString()`, héritage `extends`, redéfinition `retirer()` → **couvert** par Ch4–Ch5, à l’exception de la surcharge explicite des constructeurs.
  - **Mention `sources` (`rd_java.js:49`)** : invoque `'le cours historique de Java (modules 1 à 12)'`, un support introuvable sur disque dont la condensation en 6 chapitres a sacrifié des notions pourtant exigées à l’examen B2 de l’école.

---
