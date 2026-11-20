# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-devops` (DevOps B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-devops`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT

### Chapitre 1 — *Origines, Culture & Principes Fondamentaux (Lean, Silos Dev/Ops & CALMS)* (`server/content/b3-devops/chapitre1.js`)
- **Structure** : 4 sections (`1 527`, `1 969`, `1 521` et `2 858` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Explique clairement le mur de la confusion, les 7 gaspillages (Muda) du Lean logiciel, les Trois Voies de Gene Kim, le modèle CALMS, l'efficience de flux ($\text{Flow Efficiency} = \text{Process Time} / \text{Lead Time}$) et la loi de Little ($\text{Temps de cycle} = \text{WIP} / \text{Débit}$).
- **QCM Ch. 1** : **Biais de longueur critique : `7/8` (87,5 %) strict et `8/8` (100 %) ex-aequo** !

### Chapitre 2 — *Intégration Continue (CI), Stratégies de Branchement & Automatisation des Tests* (`server/content/b3-devops/chapitre2.js`)
- **Structure** : 4 sections (`1 411`, `2 067`, `1 002` et `2 283` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Très bonne comparaison entre GitFlow (`main`, `develop`, `feature/*`, `release/*`, `hotfix/*`) et Trunk-Based Development, règles SemVer `MAJOR.MINOR.PATCH`, pyramide de Mike Cohn (70/20/10) et impact des tests instables (*flaky tests*).
- **QCM Ch. 2** : 8 questions, distribution `[2,2,2,2]`, biais de longueur `4/8` (50 %) strict, `5/8` (62,5 %) ex-aequo.

### Chapitre 3 — *Conteneurisation Docker, Multi-Stage Builds & Infrastructure as Code (IaC)* (`server/content/b3-devops/chapitre3.js`)
- **Structure** : 4 sections (`1 573`, `1 423`, `1 481` et `1 504` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Explique bien `namespaces` vs `cgroups`, `OverlayFS` (`lowerdir`, `upperdir`, `merged`), l'ordre des instructions `COPY package*.json ./` avant `RUN npm ci`, les Multi-Stage Builds et l'idempotence IaC.
- **Anomalie de rendu (`leadParts`)** : Dans `pitfalls` (`server/content/b3-devops/chapitre3.js`), la phrase `"Placer l’instruction COPY . . avant l’installation des dépendances dans un Dockerfile..."` contient un point suivi d'un espace dans `COPY . .`, ce qui déclenche la regex `leadParts` de `scripts/course-kit.js` et coupe le titre gras à **`"Placer l’instruction COPY ."`** suivi de `: . avant l’installation...` !
- **QCM Ch. 3** : **Biais de longueur critique : `7/8` (87,5 %) strict et `7/8` (87,5 %) ex-aequo**.

### Chapitre 4 — *Déploiement Continu (CD), Stratégies de Release & Feature Flags* (`server/content/b3-devops/chapitre4.js`)
- **Structure** : 3 sections (`1 067`, `2 442` et `2 145` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Distingue clairement Continuous Delivery (validation manuelle de mise en prod) et Continuous Deployment (100 % automatisé), puis compare Rolling Update (`maxSurge`, `maxUnavailable`), Blue/Green et Canary Release, ainsi que les Feature Flags.
- **QCM Ch. 4** : **Biais de longueur de 100 % : `8/8` strict et `8/8` ex-aequo** ! Toutes les bonnes réponses du Chapitre 4 sont les plus longues.

### Chapitre 5 — *Métriques DORA, Fiabilité Opérationnelle & Gestion des Incidents* (`server/content/b3-devops/chapitre5.js`)
- **Structure** : 3 sections (`1 912`, `1 644` et `1 564` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Présente les métriques DORA, les formules exactes de $\text{MTBF}$, $\text{MTTR}$, $\text{MTTD}$ et $\text{Disponibilité} = \text{MTBF} / (\text{MTBF} + \text{MTTR})$, ainsi que la culture du post-mortem sans blâme (*blameless post-mortem*).
- **QCM Ch. 5** : 8 questions, distribution `[2,2,2,2]`, biais de longueur `4/8` (50 %) strict, `5/8` (62,5 %) ex-aequo.

### Chapitre 6 — *SRE (Site Reliability Engineering), SLI/SLO, Error Budgets & Observabilité* (`server/content/b3-devops/chapitre6.js`)
- **Structure** : 4 sections (`1 388`, `1 641`, `1 693` et `2 297` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Excellente explication du Toil, de la hiérarchie $\text{SLI} \rightarrow \text{SLO} \rightarrow \text{SLA}$, du calcul de l'Error Budget en requêtes ou en minutes, du Burn Rate et des 4 Golden Signals (Latence, Trafic, Erreurs, Saturation) avec la clause Prometheus `for: 10m`.
- **QCM Ch. 6** : Biais de longueur de **`5/8` (62,5 %) strict et `5/8` (62,5 %) ex-aequo**.

---
