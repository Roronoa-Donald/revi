# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-cloud-computing` (Cloud Computing B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-cloud-computing`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT

- **18 exercices en format `analyse` (`[Cas N]`)** :
  - Tous les 18 exercices (`cc3-c1-e1` à `cc3-c6-e3`) passent le runner `analyse` (`18/18 PASS`).
- **Défaut majeur n°1 — Reliquats de spécifications de code Python dans des grilles d'analyse manuelles** :
  - Ces exercices sont d'anciens problèmes de programmation Python convertis mécaniquement en grilles `[Cas N]`. On y trouve encore des instructions de programmation :
    - `cc3-c2-e1` (`server/exercises/b3-cloud-computing/chapitre2.js:29`, `hints[0-1]`) : *"Stocker le tableau sous forme d'un dictionnaire indexé par catégorie"*, *"Comparer les noms de manière exacte (sensible à la casse)"* !
    - `cc3-c2-e3` (`server/exercises/b3-cloud-computing/chapitre2.js:93`, `brief` & `hints[0]`) : *"Le script enregistre d'abord une série d'endpoints, puis évalue les ordres de routage"*, *"Garder la liste ordonnée des déclarations d'endpoints"* !
    - `cc3-c1-e2` (`chapitre1.js:70`, `hints[0]`) : *"Garder la liste ordonnée des 5 caractéristiques officielles pour générer les manques dans l'ordre"*.
- **Défaut majeur n°2 — Calculs flottants à 4 décimales et syntaxe machine punitive** :
  - L'étudiant doit calculer à la main $0,9995 \times 0,999 \times 0,9999 = 0,9984010495 \rightarrow 99.8401\%$ et $525600 \times (1 - 0,9984010495) = 840.41\text{ ou }840.62\text{ min/an}$ (`cc3-c2-e2`), puis saisir exactement :
    `SLA: MODE=SERIE -> DISPONIBILITE=99.8401% | INDISPONIBILITE=840.62 min/an` !
    (Notez d'ailleurs l'écart d'arrondi : avec $P = 0,99840105$, $525600 \times (1 - P) = 840,41$, alors que la solution attendue `840.62` arrondit d'abord $P$ ou applique la formule exacte différemment — un piège d'arrondi fatal pour un humain sans l'algorithme Python sous les yeux !).
- **Défaut n°3 — Disclaimers méta-juridiques dénaturant 3 exercices (`cc3-c1-e3`, `cc3-c3-e3`, `cc3-c5-e3`)** :
  - Dans `cc3-c1-e3` : `goal: "Appliquer une classification fictive sans inférer une isolation réelle"`.
  - Dans `cc3-c5-e3` : `goal: "Repérer les informations à vérifier sans prononcer un verdict de conformité ou d’immunité juridique"`, obligeant l'apprenant à écrire `CONFORMITE=NON_EVALUEE` pour les 3 cas !

---
