# Audit du cours : b1-merise — Modélisation (MERISE) (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-merise`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

| Ch. | Titre | Notions clés | Cohérence |
|---:|---|---|---|
| 1 | Le système d'information et l'entreprise | Donnée / information / connaissance, entreprise-système (5 caractères), 3 sous-systèmes, 4 domaines | Bonne introduction. Fautes de langue (« La information », « le membrane »). Rupture d’ergonomie sur `mr-c1-e1` (`[Cas 1]`, apostrophe rejetée) et `mr-c1-e2` Q5. |
| 2 | La méthode MERISE : niveaux et étapes | Double démarche, 3 niveaux, 6 modèles (MCD/MLD/MPD & MCT/MOT/MOpT), séparation données/traitements (TVA) | Cohérent et corrige une coquille du PDF source sur MOT/MOpT. |
| 3 | Dictionnaire de données et dépendances fonctionnelles | Propriétés (élémentaire, composée, calculée), dictionnaire, DF, DF élémentaire/directe, matrice des DF, CIF | Bonne progression ; une phrase de leçon se contredit en direct (`chapitres-1-3.js:365`), et `mr-c3-e3` montre 2 CIF dans la matrice sans expliquer le statut de la première (`CodeFamille`). |
| 4 | Le modèle conceptuel des données (MCD) | Entité, occurrence, identifiant (stable, minimal, univalué), association porteuse/hiérarchique, cardinalités | Progression claire et exercices contextualisés réussis (`mr-c4-e1..e3`), mais **omet toutes les extensions MCD** du support brut (réflexives, identification relative, agrégation). |
| 5 | Le modèle logique des données (MLD relationnel) | Attribut, table, PK, FK (`#`), 3 règles de passage MCD → MLD, 3 intégrités | Clair ; QCM q2 évoque « dans la même table » (réflexive) sans l’avoir enseigné ; `mr-c5-e1` retombe dans l’ancien template `[Cas 1]` sans exemple de sortie visible. |
| 6 | La normalisation du MLD : 1FN, 2FN, 3FN | Anomalies (redondance, MAJ, insertion, suppression), 1FN, 2FN, 3FN | Logique et bien illustré (`mr-c6-e1..e3`), mais ne couvre **rien des traitements (flux, MCT, MOT)** pourtant demandés ensuite dans `exercices/exercices.html`. |

**Rupture majeure de progression** :
- Le cours s’arrête brutalement après la normalisation des données (Ch. 6) sans aborder les **diagrammes de flux** ni le **MCT/MOT** (pourtant annoncés dans le tableau des 6 modèles au Ch. 2 et explicitement évalués sur `exercices/exercices.html:83, 99, 112, 120` !).

---
