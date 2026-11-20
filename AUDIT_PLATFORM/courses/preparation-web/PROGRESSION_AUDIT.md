# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `preparation-web` (Preparation Web B2) — Audit de la Progression Pédagogique
> **Navigation Cours `preparation-web`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 2. PROGRESSION_AUDIT
- **Structure du parcours en 12 mini-projets séquentiels** :
  - Le module impose un déblocage linéaire strict (`isProjectUnlocked` dans `server/routes/preparation.js:168-175` : le projet $N$ ne peut être sauvegardé ni validé que si tous les projets $1 \dots N-1$ sont complétés en base de données).
  - **Piste 1 — Fondations HTML (Projets 1 à 5)** : l'apprenant travaille uniquement dans l'onglet `index.html` (`editable`), tandis que `style.css` est fourni en lecture seule (`verrouille`) et `script.js` est désactivé.
    - *Projet 1 (Carte de profil)* $\to$ *Projet 2 (Fiche produit)* $\to$ *Projet 3 (Formulaire)* $\to$ *Projet 4 (Mini CV)* $\to$ *Projet 5 (Mini portfolio)*.
  - **Piste 2 — Interactivité DOM JavaScript (Projets 6 à 11)** : le HTML et le CSS sont pré-remplis, et l'apprenant code la logique événementielle dans `script.js`.
    - *Projet 6 (Message dynamique)* $\to$ *Projet 7 (Carte interactive / toggle de classe)* $\to$ *Projet 8 (Compteur)* $\to$ *Projet 9 (Quiz interactif avec `dataset.correct`)* $\to$ *Projet 10 (Todo list avec `createElement('li')`)* $\to$ *Projet 11 (Calculatrice 4 opérations)*.
  - **Piste 3 — Projet Final Intégré (Projet 12)** : *12. Pierre Papier Ciseaux*, combinant la structuration HTML (`.game-board`, 3 boutons `.choice-btn[data-choice]`, `.score-board`, `.reset-btn`) et la logique complète en JavaScript (`Math.random`, gestion des scores joueur/bot et réinitialisation).
- **Adéquation au niveau B2** :
  - Bien que rattaché au portail Bachelor 2, le contenu enseigné (découverte des balises `<h1>`, `<p>`, `<ul>/<li>`, `<form>`, `<input>`, et manipulation élémentaire du DOM via `getElementById`, `textContent` et `addEventListener('click', ...)`) relève d'une **initiation grand débutant (niveau B1 — Programmation Web 1)**. En tant que module de « remise à niveau / préparation » avant les cours B2 (`react`, `php`), cette progressivité très guidée est pertinente, mais son positionnement comme mise à niveau devrait être explicité.

---
