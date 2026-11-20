# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-google-cloud` — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-google-cloud`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SECTION 6: SOURCE_DOCUMENT_ALIGNMENT

### 1. Inventaire des supports originaux (`/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/Google Cloud/`)
Le dossier source contient **4 supports PDF officiels** rédigés par **M. AGOUTOCO-POKO Caleb Benaja** (50 pages au total) :
1. **`Support de cours Module 1 .pdf`** (`456 173 octets`, 12 pages) : Introduction au Cloud Computing et à Google Cloud Platform, architecture mondiale (régions, zones), hiérarchie des ressources (Organisation, Dossiers, Projets, Ressources), gestion des quotas et de la facturation, prise en main de Google Cloud Console, Cloud Shell et SDK `gcloud` CLI.
2. **`Support de cours Module 2.pdf`** (`395 290 octets`, 12 pages) : Gestion des identités et des accès (Cloud IAM : membres, rôles primitifs/prédéfinis/personnalisés, comptes de service, bonnes pratiques de moindre privilège) et services de calcul (Compute Engine, familles de machines, groupes d'instances MIG, GKE, App Engine, Cloud Run, Cloud Functions).
3. **`Support de cours Module 3.pdf`** (`396 182 octets`, 11 pages) : Réseau virtuel VPC (sous-réseaux, adressage IP, règles de pare-feu, Cloud NAT, VPC Peering, Cloud VPN, Cloud Interconnect, Cloud Load Balancing) et services de stockage/bases de données (Cloud Storage et classes d'archivage, Cloud SQL, Cloud Spanner, Firestore, Bigtable, BigQuery, Pub/Sub).
4. **`Support de cours Module 4.pdf`** (`466 537 octets`, 15 pages) : Supervision et observabilité (Cloud Operations : Cloud Monitoring, Cloud Logging, alertes, sinks), optimisation des coûts FinOps (budgets, SUD, CUD), automatisation Infrastructure as Code (Terraform / Deployment Manager) et travaux pratiques de déploiement d'architecture sur GCP.

### 2. Fidélité et écarts entre les supports originaux et la plateforme

| Module original (M. Caleb AGOUTOCO-POKO) | Chapitres correspondants sur la plateforme (`b3-google-cloud`) | Verdict d'alignement |
|---|---|---|
| **Module 1 (12 p.)** : Architecture mondiale, Hiérarchie des ressources, Facturation/Quotas, Console/Cloud Shell/gcloud | **Chapitre 1** (`chapitre1.js`) : Couverture intégrale, enrichie des règles RFC 1035 sur le `Project ID` et de la gestion des configurations nommées `gcloud config configurations`. | **Fidèle et approfondi** |
| **Module 2 (12 p.)** : Cloud IAM & Services de Calcul (GCE, MIG, GKE, Cloud Run, App Engine) | **Chapitre 2** (`chapitre2.js`, IAM/Comptes de service/Workload Identity) + **Chapitre 3** (`chapitre3.js`, GCE/MIG/GKE/Cloud Run/App Engine) : Le dédoublement du Module 2 en deux chapitres distincts est très pertinent pédagogiquement. | **Fidèle et approfondi** |
| **Module 3 (11 p.)** : Réseau VPC, Load Balancing, Stockage GCS & Bases de données (SQL, Spanner, NoSQL, BigQuery, Pub/Sub) | **Chapitre 4** (`chapitre4.js`, VPC/Pare-feu/Interconnexions/Load Balancing) + **Chapitre 5** (`chapitre5.js`, GCS/Cloud SQL/Spanner/Firestore/Bigtable/Pub/Sub/BigQuery) : Le dédoublement du Module 3 en deux chapitres Réseau et Données offre une excellente clarté. | **Fidèle et approfondi** |
| **Module 4 (15 p.)** : Cloud Operations (Monitoring/Logging), FinOps (Budgets/SUD/CUD), Terraform & TP pratiques | **Chapitre 6** (`chapitre6.js`) : Toute la théorie du Module 4 est fidèlement reprise. En revanche, les manipulations pratiques sur la console GCP / Cloud Shell sont remplacées par des exercices textuels `analyse`. Note : `b3-google-cloud.js:44` et `cartes-formules.js:97` mentionnent une date de consultation anachronique (`30 octobre 2026`). | **Théorie fidèle, pratique Cloud Shell remplacée par `analyse`** |
