# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-devops` (DevOps B3) — Audit de la Progression Pédagogique
> **Navigation Cours `b3-devops`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 2. PROGRESSION_AUDIT

- **Architecture des 6 chapitres** :
  - **Ch. 1** (`free: true`) : *Origines, Culture & Principes Fondamentaux (Lean, Silos Dev/Ops & CALMS)* (Mur de la confusion, Lean TPS/Muda, 3 Voies de Gene Kim, CALMS, VSM et Loi de Little / Kanban).
  - **Ch. 2** (`free: false`, `lockLabel: "Réservé B3 et plus"`) : *Intégration Continue (CI), Stratégies de Branchement & Automatisation des Tests* (règles CI, GitFlow vs Trunk-Based Development, SemVer 2.0.0, pyramide des tests et Flaky Tests).
  - **Ch. 3** (`free: false`, `lockLabel: "Réservé B3 et plus"`) : *Conteneurisation Docker, Multi-Stage Builds & Infrastructure as Code (IaC)* (namespaces/cgroups, OverlayFS et cache de couches Dockerfile, Multi-Stage Builds et utilisateur non-root `USER`, idempotence IaC et drift).
  - **Ch. 4** (`free: false`, `lockLabel: "Réservé B3 et plus"`) : *Déploiement Continu (CD), Stratégies de Release & Feature Flags* (Continuous Delivery vs Deployment, Rolling Update Kubernetes `maxSurge`/`maxUnavailable`, Blue/Green, Canary Release et Feature Flags).
  - **Ch. 5** (`free: false`, `lockLabel: "Réservé B3 et plus"`) : *Métriques DORA, Fiabilité Opérationnelle & Gestion des Incidents* (métriques DORA : DF, LT, CFR, MTTR + 5e métrique fiabilité, MTBF/MTTF/MTTR/MTTD, Blast Radius, post-mortem sans blâme).
  - **Ch. 6** (`free: false`, `lockLabel: "Réservé B3 et plus"`) : *SRE (Site Reliability Engineering), SLI/SLO, Error Budgets & Observabilité* (Toil < 50 %, SLI/SLO/SLA, Error Budget et Burn Rate, 4 Golden Signals et amortissement du flapping Prometheus via `for:`).
- **Cohérence de la progression** : L'enchaînement Culture/Flux (Ch. 1) $\rightarrow$ CI (Ch. 2) $\rightarrow$ Conteneurs/IaC (Ch. 3) $\rightarrow$ CD/Release (Ch. 4) $\rightarrow$ Mesure DORA/Incidents (Ch. 5) $\rightarrow$ Exploitation SRE/Observabilité (Ch. 6) est exemplaire et couvre l'intégralité du cycle de vie DevOps moderne.
- **Point d'attention mineur sur Ch. 3 (`do3-c3-e3`)** : L'exercice `do3-c3-e3` porte sur la résolution du graphe de dépendances `depends_on` d'un fichier `docker-compose.yml` multi-services, alors que les 4 sections du Chapitre 3 (`server/content/b3-devops/chapitre3.js`) traitent `Dockerfile`, `OverlayFS`, Multi-Stage Builds et Terraform/Ansible (IaC) sans détailler la syntaxe `docker-compose.yml` ni `depends_on` (même si l'énoncé de `do3-c3-e3` est auto-portant).

---
