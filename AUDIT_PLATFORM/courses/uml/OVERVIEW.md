# Audit du cours : `uml` — UML B2 — Modélisation Objet, Diagrammes Structurels & Comportementaux (B2)
> **Navigation Cours `uml`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `uml` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **28/48 (58.3 % strict)**, **33/48 (68.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **108** tests (`[Cas N]` : 0, `[Question N]` : 18, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (CONFIRMÉ) : Le rapport initial du Cluster 12 indiquait par erreur `0/48 (0,0 %)` de biais de longueur QCM. La mesure réelle directe sur `server/content/uml/` établit un biais strict de **`28 / 48 (58,3 % JS)` / `29 / 48 (60,4 % HTML)`** et **`33 / 48 (68,8 % JS)` / `34 / 48 (70,8 % HTML)`** ex-æquo inclus.

---

## OVERVIEW
- **Identifiant et niveau** : `uml` (`idPrefix: um2`), Bachelor 2 (`b2`), généré via `scripts/course-kit.js` à partir de [uml.js](file:///home/rd/Desktop/proba/server/content/uml.js) et des 6 modules [chapitre1.js](file:///home/rd/Desktop/proba/server/content/uml/chapitre1.js) à [chapitre6.js](file:///home/rd/Desktop/proba/server/content/uml/chapitre6.js).
- **Volumétrie du contenu** : 6 chapitres (260 à 311 lignes chacun, soit 1 741 lignes de cours), 4 modules de pages transversales ([accueil.js](file:///home/rd/Desktop/proba/server/content/uml/pages/accueil.js), [cartes-formules.js](file:///home/rd/Desktop/proba/server/content/uml/pages/cartes-formules.js), [examens-exercices.js](file:///home/rd/Desktop/proba/server/content/uml/pages/examens-exercices.js), [helpers.js](file:///home/rd/Desktop/proba/server/content/uml/pages/helpers.js)), **48 questions QCM** (8 par chapitre, distribution équilibrée `[2,2,2,2]`, biais de longueur 0/48 = 0,0 %) et **36 flashcards** (6 par chapitre).
- **Catalogue d'exercices** : 18 exercices répartis dans `server/exercises/uml/chapitre1.js` à `chapitre6.js` (`um2-c1-e1` à `um2-c6-e3`), tous en mode `language: "analyse"` au format `[Question N]` (18/18 solutions passent).
- **Verdict synthétique** : **Excellent cours de modélisation UML 2.5 et 18 exercices d'analyse métier très bien conçus (`[Question N]`), mais entaché de promesses mensongères résiduelles d'« ateliers de programmation Python » dans les pages d'accueil et d'exercices, de 7 fichiers résiduels orphelins dans `uml/assets/`, et d'une omission de l'héritage et des méthodes calculées dans les exercices de diagramme de classes par rapport à l'examen officiel.**


---

## CONSTATS_PROVISOIRES
- **`LANG-C11-02` (Majeur)** : **Promesses mensongères d'« ateliers de programmation Python » et d'« exercices de code exécutables » dans les pages d'accueil, d'atelier et d'exercices du cours UML.**
  - *Preuves* : [server/content/uml/pages/accueil.js](file:///home/rd/Desktop/proba/server/content/uml/pages/accueil.js#L26) (*« 18 ateliers de programmation Python »*), [accueil.js](file:///home/rd/Desktop/proba/server/content/uml/pages/accueil.js#L41) (*« Exercices de code exécutables »*), [accueil.js](file:///home/rd/Desktop/proba/server/content/uml/pages/accueil.js#L117-L142) (*« Atelier de code interactif »*), [server/content/uml/pages/examens-exercices.js](file:///home/rd/Desktop/proba/server/content/uml/pages/examens-exercices.js#L149) (*« 18 ateliers de programmation et de simulation exécutables »*), `uml/index.html:60`.
  - *Impact* : Désorientation de l'apprenant à qui l'on annonce de la programmation Python alors que les 18 exercices sont des questionnaires d'analyse UML (`language: "analyse"`), et que `atelier.html` est un brouillon non exécuté.
  - *Remédiation* : Aligner `server/content/uml/pages/accueil.js` et `examens-exercices.js` sur le modèle déjà corrigé d'`uiux` (*« 18 études de cas d'analyse UML »* et *« Brouillon libre non exécuté »*), puis régénérer avec `npm run courses -- uml`.
- **`SRC-C11-01` (Mineur)** : **Absence d'exercice pratique sur la classe d'association et l'héritage de classes au Chapitre 3 par rapport au sujet d'examen officiel B2.**
  - *Preuves* : `epreuves/Recueil_Epreuves_2024_2025.pdf` (L836-856, Exercice 1 : classe d'association `Evaluation`/`Note` entre `Etudiant` et `Matiere`, factorisation `Enseignant`/`Etudiant`) vs `server/exercises/uml/chapitre3.js` (`um2-c3-e1` à `e3`).
  - *Impact* : Les étudiants ne s'entraînent pas en exercice interactif sur la classe d'association ni sur la factorisation par héritage de classes, pourtant évaluées à l'examen.
  - *Remédiation* : Enrichir `um2-c3-e2` ou l'examen blanc avec un cas incluant une classe d'association et une super-classe factorisée.
- **`EXO-C11-02` (Mineur)** : **Balises `<<entity>>` et `<<boundary>>` tronquées dans le `takeaway` de `um2-c1-e3` et divergence symbole/mot dans la solution de `um2-c3-e1`.**
  - *Preuves* : [server/exercises/uml/chapitre1.js](file:///home/rd/Desktop/proba/server/exercises/uml/chapitre1.js#L168) (*« portent le stéréotype > »*), [server/exercises/uml/chapitre3.js](file:///home/rd/Desktop/proba/server/exercises/uml/chapitre3.js#L45-L52) (Q3 `protege` au lieu de `#`).
  - *Impact* : Texte d'explication final amputé du nom des stéréotypes dans `um2-c1-e3`.
  - *Remédiation* : Remplacer `>` par `«entity»` et `«boundary»` dans `server/exercises/uml/chapitre1.js:168` et mettre `#` dans `solution` de `um2-c3-e1`.
- **`PED-C11-03` (Mineur)** : **Double échappement `&amp;amp;` dans les titres HTML et 7 fichiers JS/CSS/SVG obsolètes orphelins dans `uml/assets/`.**
  - *Preuves* : [server/content/uml.js](file:///home/rd/Desktop/proba/server/content/uml.js#L31), `uml/index.html`, `uml/chapitres/simulateur-examen.html`, et les 7 fichiers non-standards dans `uml/assets/` (`style.css`, `favicon.svg`, `download.js`, `exercise-solutions-svg.js`, `exercises.js`, `gamification.js`, `main.js`).
  - *Impact* : Code mort hérité de l'ancien gabarit et `&amp;` visible dans l'onglet du navigateur.
  - *Remédiation* : Remplacer `&amp;` par `&` dans `server/content/uml.js:31` et supprimer les 7 fichiers orphelins dans `uml/assets/`.
