# Audit du cours : `uml` — UML B2 — Modélisation Objet, Diagrammes Structurels & Comportementaux (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `uml`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT
| Élément | Langage annoncé / configuré | Réalité dans le produit | Statut |
|---|---|---|---|
| Exercices (`server/exercises/uml/*.js`) | `language: "analyse"` (format `[Question N]`) | 18/18 exercices d'analyse UML sans code Python, évalués localement et côté serveur par correspondance de réponses | Aligné et pertinent |
| Page d'accueil ([accueil.js](file:///home/rd/Desktop/proba/server/content/uml/pages/accueil.js#L26) & `uml/index.html:60`) | Devrait annoncer 18 études de cas d'analyse UML | Annonce mensongèrement : *« 18 ateliers de programmation Python »* et *« 18 Exercices de code exécutables »* (L41) | **Rupture / Mensonge produit** |
| Page catalogue ([examens-exercices.js](file:///home/rd/Desktop/proba/server/content/uml/pages/examens-exercices.js#L149)) | Devrait annoncer 18 études de cas UML | Annonce : *« Accédez aux 18 ateliers de programmation et de simulation exécutables directement dans le navigateur »* | **Rupture / Mensonge produit** |
| Page Atelier ([accueil.js](file:///home/rd/Desktop/proba/server/content/uml/pages/accueil.js#L117-L142) & `uml/atelier.html`) | `data-language="analyse"` | Fil d'Ariane et `<title>` intitulés *« Atelier de code interactif »* alors qu'aucun code n'est exécuté ni corrigé dans cette zone libre | **Contradictoire** |
| Documentation interne (`AGENTS.md`) | `uml/` (UML B2) | Décrit à tort dans `AGENTS.md` comme *« `uml/` (UML B2, idPrefix `um2`, 18 Python exercises) »* | **Désaligné** |
