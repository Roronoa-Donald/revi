# Audit du cours : `ccna` — CCNA Réseau B2 — Architecture, Adressage IPv4, Commutation & Routage (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `ccna`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT
| Élément | Langage annoncé / configuré | Réalité dans le produit | Statut |
|---|---|---|---|
| Exercices (`server/exercises/ccna/*.js`) | `language: "analyse"` (17 `[Question N]` + 1 `[Cas N]`) | 18 exercices d'analyse réseau (calculs IPv4, lecture CLI Cisco IOS), sans code Python ni Bash | Aligné (hors `na2-c4-e2`) |
| Page d'accueil ([accueil.js](file:///home/rd/Desktop/proba/server/content/ccna/pages/accueil.js#L41)) | Devrait annoncer 18 études de cas réseau | Affiche *« 18 Exercices de code exécutables »* | **Promesse mensongère** |
| Page Atelier ([accueil.js](file:///home/rd/Desktop/proba/server/content/ccna/pages/accueil.js#L117-L124) & `ccna/atelier.html`) | `data-language="analyse"` | Promet : *« Simulez vos trames Ethernet, calculez des sous-réseaux VLSM, testez la convergence Spanning Tree et analysez des tables de routage directement dans l’interpréteur embarqué »* alors qu'il s'agit d'une zone de texte statique non exécutée (et que son starter utilise `[Cas 1]` au lieu de `[Question 1]`) | **Mensonge produit** |
| Page Catalogue ([examens-exercices.js](file:///home/rd/Desktop/proba/server/content/ccna/pages/examens-exercices.js#L205)) | Devrait annoncer 18 études de cas | Meta description : *« Accès aux 18 exercices pratiques de programmation et simulation réseau CCNA B2 »* | **Désaligné** |
| Documentation interne (`AGENTS.md`) | `ccna/` (CCNA Réseau B2) | Décrit à tort dans `AGENTS.md` comme *« `ccna/` (CCNA Réseau B2, idPrefix `na2`, 18 Python exercises) »* | **Désaligné** |
