# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-cloud-aws` — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-cloud-aws`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SECTION 6: SOURCE_DOCUMENT_ALIGNMENT

### 1. Inventaire des supports originaux (`/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/Services Cloud AWS/`)
Le dossier source contient **2 supports PDF officiels** rédigés par **M. AGOUTOCO-POKO Caleb Benaja** (35 pages au total) :
1. **`Support de cours Module 1.pdf`** (`599 053 octets`, 19 pages) :
   - Fondements du Cloud AWS, proposition de valeur et infrastructure mondiale (Régions, Availability Zones, Edge Locations).
   - Modèle de responsabilité partagée AWS, outils d'accès (AWS Management Console, AWS CLI, CloudShell) et piliers du AWS Well-Architected Framework.
   - Gestion des identités et des accès (AWS IAM : utilisateurs, groupes, rôles, politiques JSON, MFA, bonnes pratiques) et gouvernance multi-comptes (AWS Organizations, SCP).
   - Services de calcul et conteneurs (Amazon EC2, types d'instances, options de tarification On-Demand/Reserved/Savings Plans/Spot, volumes EBS et snapshots, Elastic Load Balancing, Auto Scaling, ECS/EKS/Fargate).
2. **`Support de cours Module 2.doc.pdf`** (`466 225 octets`, 16 pages) :
   - Réseau virtuel Amazon VPC (adressage CIDR, sous-réseaux publics et privés, Internet Gateway, NAT Gateway, tables de routage, Security Groups stateful vs Network ACLs stateless, VPC Peering, Transit Gateway, VPC Endpoints).
   - Stockage et bases de données (Amazon S3 et classes de stockage, politiques de cycle de vie, sécurité S3, Amazon EFS, Amazon RDS Multi-AZ et Read Replicas, Amazon Aurora, Amazon DynamoDB).
   - Architectures Serverless, découplage et supervision (AWS Lambda, Amazon SQS, Amazon SNS, Amazon CloudWatch, AWS CloudTrail, Infrastructure as Code avec CloudFormation).

### 2. Fidélité et écarts entre les supports originaux et la plateforme

| Module original (M. Caleb AGOUTOCO-POKO) | Chapitres correspondants sur la plateforme (`b3-cloud-aws`) | Verdict d'alignement |
|---|---|---|
| **Module 1 (19 p.)** : Fondements & Infrastructure Globale, IAM & Organizations, Calcul EC2/EBS/ELB/ASG/Fargate | **Chapitre 1** (Fondements, Infra mondiale, Responsabilité partagée, CLI, Well-Architected) + **Chapitre 2** (IAM, Politiques JSON, Clés AKIA, Organizations & SCP) + **Chapitre 3** (EC2, Modèles d'achat, EBS, ELB, Auto Scaling, ECS/EKS/Fargate). | **Couverture intégrale, structurée et approfondie** |
| **Module 2 (16 p.)** : Réseau VPC (SG/NACL/Routage), Stockage S3/EFS & BDD RDS/Aurora/DynamoDB, Serverless Lambda/SQS/SNS & CloudWatch/CloudTrail/CloudFormation | **Chapitre 4** (VPC, CIDR & 5 IP réservées, IGW/NAT, SG vs NACL, Peering/TGW/Endpoints) + **Chapitre 5** (S3 classes & cycle de vie, EFS, RDS Multi-AZ vs Read Replica, Aurora, DynamoDB RCU/WCU) + **Chapitre 6** (Lambda Go-s, SQS/DLQ/SNS, CloudWatch, CloudTrail, CloudFormation/CDK). | **Couverture intégrale, structurée et approfondie** |
| **Activités pratiques AWS Console / AWS CLI** | Transformées en 18 études de cas d'architecture, d'audit IAM/VPC et de chiffrage FinOps (`language: 'analyse'`). | **Très bonnes études de cas analytiques, mais absence de manipulation CLI/Console réelle** |
