# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-google-cloud` — Audit de la Progression Pédagogique
> **Navigation Cours `b3-google-cloud`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 2: PROGRESSION_AUDIT

### 1. Cohérence de la progression sur les 6 chapitres
La découpe en 6 chapitres déploie de façon logique et progressive les 4 modules du cours original de M. Caleb AGOUTOCO-POKO :
1. **Chapitre 1** : Infrastructure physique (Régions, Zones, PoP Edge), hiérarchie logique (Organisation niveau 0 → Dossiers niveau 1 → Projets niveau 2 → Ressources niveau 3), identifiants de projet (Project Name, Project ID RFC 1035, Project Number), quotas/facturation et SDK `gcloud` / Cloud Shell.
2. **Chapitre 2** : Gouvernance des accès Cloud IAM (principe du moindre privilège, membres, rôles primitifs/de base vs prédéfinis vs personnalisés, liaisons `Policy/Bindings` et conditions CEL, comptes de service et remplacement des clés JSON par des comptes attachés ou Workload Identity Federation).
3. **Chapitre 3** : Services de calcul du IaaS au Serverless (Compute Engine E2/N2/C2/M2 et VM Spot, Managed Instance Groups avec formule d'auto-scaling CPU et auto-healing, GKE Standard vs Autopilot, Cloud Run avec dimensionnement de la `concurrency` vs App Engine/Cloud Functions).
4. **Chapitre 4** : Réseau VPC mondial (VPC global et sous-réseaux régionaux, les 4 adresses IP réservées par sous-réseau `.0`, `.1`, `.2`, `.255`, règles de pare-feu stateful évaluées par priorité de `0` à `65535` et Network Tags, VPC Peering non transitif, Cloud VPN HA vs Dedicated/Partner Interconnect, Global External HTTP(S) Load Balancer Anycast et Cloud Armor).
5. **Chapitre 5** : Stockage et données (Cloud Storage : classes Standard, Rapid zonale, Nearline 30j, Coldline 90j, Archive 365j et règles d'Object Lifecycle Management ; Cloud SQL Enterprise/Enterprise Plus vs Cloud Spanner régional/multi-régional ; Firestore vs Bigtable ; BigQuery et Cloud Pub/Sub avec `ack_deadline`).
6. **Chapitre 6** : Exploitation, FinOps et IaC (Cloud Monitoring et Cloud Logging avec échelle des sévérités `DEBUG` → `EMERGENCY`, Log Sinks et Error Reporting ; budgets, alertes 50 %/90 %/100 %, SUD automatiques et CUD 1 an [-37 %] / 3 ans [-55 %] ; Terraform : cycle `init`/`plan`/`apply`, backend distant `gcs` et proscription de `credentials = file(...)` et `force_destroy = true`).

### 2. Articulation Théorie → Exercices
- **Excellente correspondance** entre le texte des chapitres et les 13 exercices `[Question N]` : chaque formule ou règle demandée en exercice est explicitement enseignée dans la leçon correspondante :
  - Formule d'auto-scaling MIG : $\lceil \text{capacité actuelle} \times \text{CPU observée} / \text{CPU cible} \rceil$ bornée par `[min, max]` ([chapitre3.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/chapitre3.js#L67-L84) → `gcp3-c3-e2`).
  - Formule de simultanéité Cloud Run : $\lceil \text{RPS} / \text{concurrency} \rceil$ avec plancher `min-instances` ([chapitre3.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/chapitre3.js#L115-L134) → `gcp3-c3-e3`).
  - Les 4 adresses réservées d'un sous-réseau VPC GCP (`.0`, `.1`, `.2`, broadcast) donnant $2^{32-n} - 4$ adresses utilisables ([chapitre4.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/chapitre4.js#L45-L60) → `gcp3-c4-e1`).
  - Les remises CUD 1 an (-37 %) et 3 ans (-55 %) ([chapitre6.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/chapitre6.js#L105-L125) → `gcp3-c6-e2`).
- **Saut de forme sur les 5 exercices `[Cas N]`** (`gcp3-c1-e2`, `gcp3-c2-e1`, `gcp3-c5-e1`, `gcp3-c5-e2`, `gcp3-c5-e3`) : contrairement à `b3-cryptographie`, ces 5 exercices ne demandent aucun calcul mathématique impossible à la main (le plus calculatoire est `gcp3-c1-e2` qui répartit 6 instances sur 4 zones en `2, 2, 1, 1`), mais ils imposent une syntaxe de sortie machine (`RECOMMENDATION: service=Cloud_SQL type=RDBMS edition=ENTERPRISE availability=HA slo_mensuel=99.95%`) qui pénalise l'apprenant à la moindre faute de frappe sur une clé ou un underscore.

---
