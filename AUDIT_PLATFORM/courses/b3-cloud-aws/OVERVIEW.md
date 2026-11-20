# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-cloud-aws`
> **Navigation Cours `b3-cloud-aws`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-cloud-aws` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **23/48 (47.9 % strict)**, **28/48 (58.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **104** tests (`[Cas N]` : 1, `[Question N]` : 17, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## SECTION 1: OVERVIEW

- **Identifiant & Titre** : `b3-cloud-aws` — *Services Cloud AWS B3 — Infrastructure Globale & Well-Architected Framework, Sécurité IAM & Gouvernance Multi-Comptes, Calcul EC2 & EBS, Réseau Amazon VPC, Stockage S3 & Bases RDS/DynamoDB, et Serverless Lambda & Observabilité CloudWatch* ([server/content/b3-cloud-aws.js](file:///home/rd/Desktop/proba/server/content/b3-cloud-aws.js#L18-L31)).
- **Domaine & Niveau** : Cloud Computing / Ingénierie & Architecture Amazon Web Services (AWS) — Niveau **Bachelor 3 (B3)**.
- **Prérequis attendus** : Socle Cloud Computing B3 (`/b3-cloud-computing/` : définitions NIST, IaaS/PaaS/SaaS, virtualisation — explicitement rappelé en tête du Chapitre 1 dans [chapitre1.js:31](file:///home/rd/Desktop/proba/server/content/b3-cloud-aws/chapitre1.js#L31)), réseaux TCP/IP (adressage CIDR IPv4, routage, NAT, DNS, ports TCP/UDP), administration Linux/Windows et bases de données SQL/NoSQL.
- **Objectifs affichés** : Maîtriser l'infrastructure mondiale AWS (Régions, Availability Zones, Edge Locations CloudFront), le modèle de responsabilité partagée, AWS CLI v2 / CloudShell et les 6 piliers du Well-Architected Framework ; concevoir la sécurité IAM (utilisateurs, groupes, rôles temporaires STS / Instance Profiles, politiques JSON, règle d'or de l'Explicit Deny, rotation des clés AKIA à 90 jours, AWS Organizations et SCP) ; dimensionner et chiffrer le calcul (familles EC2, On-Demand vs Reserved vs Savings Plans vs Spot, volumes EBS `gp3`/`io2` et snapshots, ALB/NLB, Auto Scaling multi-AZ, ECS/EKS Fargate) ; architecturer un réseau Amazon VPC (CIDR `/16` à `/28`, les 5 adresses IPv4 réservées par sous-réseau, tables de routage IGW/NAT Gateway, Security Groups stateful vs Network ACLs stateless avec ports éphémères, Peering/Transit Gateway/VPC Endpoints Gateway & Interface) ; gérer le stockage et les bases de données (Amazon S3 classes Standard/IA/Glacier, cycle de vie et Block Public Access, EFS, RDS Multi-AZ vs Read Replicas, Aurora, DynamoDB RCU/WCU) ; déployer des architectures serverless et observables (AWS Lambda et facturation Go-secondes, découplage SQS + DLQ + `VisibilityTimeout` et SNS Fan-out, CloudWatch, CloudTrail, CloudFormation/CDK).
- **Architecture du cours** :
  - **15 fichiers HTML servis** dans `b3-cloud-aws/` : 13 pages du gabarit kit (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html`) + `cours.css` et `cours.js`.
  - **Gating / Contrôle d'accès** : Chapitre 1 public (`free: true` dans [chapitre1.js](file:///home/rd/Desktop/proba/server/content/b3-cloud-aws/chapitre1.js#L11)), Chapitres 2 à 6 protégés (`free: false`, réservés B3).
  - **QCM** : **48 questions** (`8` par chapitre : `8 × 6 = 48`), conforme aux métadonnées.
  - **Flashcards** : **36 cartes** (`6` par chapitre : `6 × 6 = 36`), conforme aux métadonnées.
  - **Exercices** : **18 exercices** (`aws3-c1-e1` à `aws3-c6-e3` répartis dans `server/exercises/b3-cloud-aws/chapitre1.js` à `chapitre6.js`), tous en `"language": "analyse"` (17 au format `[Question N]` et 1 seul au format `[Cas N]` : `aws3-c4-e1`).

- **Verdict Global** : **`PARTIELLEMENT CONFORME`** (C'est le cours le plus homogène et le mieux fini du Cluster 17 : 48/48 QCM, 36/36 flashcards, 17/18 exercices harmonisés au format étude de cas `[Question N]` tous faisables à la main, et couverture exemplaire des 2 supports de M. Caleb AGOUTOCO-POKO. Il reste toutefois pénalisé par un **biais de longueur QCM de 47,9 % strict [58,3 % avec ex-aequo]**, par **1 exercice résiduel au format rigide `[Cas N]`** [`aws3-c4-e1`], et par des **promesses résiduelles de code exécutable et de Python 3** dans `accueil.js:35,41` et `examens-exercices.js:190,203`).

### Top Constats Critiques & Majeurs (`b3-cloud-aws`)

| Code | Sévérité | Catégorie | Synthèse du constat | Preuve principale |
|---|---|---|---|---|
| **LANG-C17-04** | **MAJEUR** | Alignement langage / Mentions résiduelles Python 3 & Code | Bien que `b3-cloud-aws.js:42` et `atelier.html` (`accueil.js:163`) aient été corrigés pour parler d'« études de cas pratiques » et d'« Atelier d'analyse », plusieurs pages promettent encore du code exécutable : `accueil.js:35` (`Bac à sable AWS CLI & Études de Cas`), `accueil.js:41` (`18 Exercices de code exécutables`), `examens-exercices.js:190` (`Catalogue des 18 Ateliers de Code Interactifs`) et surtout `examens-exercices.js:203` (**`Inventaire des 18 ateliers de code interactifs Python 3 du cours Services Cloud AWS B3`**). | [accueil.js](file:///home/rd/Desktop/proba/server/content/b3-cloud-aws/pages/accueil.js#L35-L41), [examens-exercices.js](file:///home/rd/Desktop/proba/server/content/b3-cloud-aws/pages/examens-exercices.js#L160-L203) |
| **PED-C17-07** | **MAJEUR** | Qualité QCM (Biais de longueur & troncatures) | **23 questions sur 48 (47,9 %)** ont leur bonne réponse strictement la plus longue (**28/48 = 58,3 %** ex-aequo inclus), avec un pic aux Chapitres 5 (**5/8 = 62,5 %**) et 6 (**6/8 = 75,0 %**). De plus, 3 explications de QCM subissent une troncature `leadParts` courte (`Ch.1 Q7`, `Ch.2 Q5`, `Ch.4 Q6`). | [chapitre1.js](file:///home/rd/Desktop/proba/server/content/b3-cloud-aws/chapitre1.js#L221-L267) à [chapitre6.js](file:///home/rd/Desktop/proba/server/content/b3-cloud-aws/chapitre6.js#L187-L233) |
| **EX-C17-04** | **MINEUR** | Hétérogénéité d'un exercice (`aws3-c4-e1`) | Sur 18 exercices, 17 ont été harmonisés au format pédagogique `[Question N]`, mais **`aws3-c4-e1`** (*Calculateur de Sous-réseaux CIDR & Adresses Réservées AWS*) est resté sous l'ancien format `[Cas N]` exigeant une ligne clé-valeur stricte (`SUBNET_CALC: total_ips=16 usable_ips=11 net_ip=172.16.0.16 router_ip=172.16.0.17 reserved2_ip=172.16.0.18 last_ip=172.16.0.31`) et présentant une coquille dans son premier indice (`"Analysez scrupuleusement le format d'entrée les données d’entrée."`). | [server/exercises/b3-cloud-aws/chapitre4.js](file:///home/rd/Desktop/proba/server/exercises/b3-cloud-aws/chapitre4.js#L5-L44) |
| **SRC-C17-04** | **MINEUR** | Alignement supports originaux | Les 2 modules PDF de M. Caleb AGOUTOCO-POKO (`Module 1.pdf` 19 p. et `Module 2.doc.pdf` 16 p.) sont intégralement couverts et enrichis, mais les travaux pratiques de déploiement Console/CLI du support sont remplacés par des études de cas textuelles (`analyse`). | `/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/Services Cloud AWS/` |

---
