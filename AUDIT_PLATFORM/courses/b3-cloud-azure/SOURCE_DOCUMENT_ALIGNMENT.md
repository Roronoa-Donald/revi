# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-cloud-azure` — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-cloud-azure`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SECTION 6: SOURCE_DOCUMENT_ALIGNMENT

### 6.1 Supports Originaux Inspectés
Le dossier `/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/Cloud Azure/` contient **3 supports PDF** rédigés par **M. AGOUTOCO-POKO Caleb Benaja** pour la classe **B3-ASI** (*Services Cloud AZURE*) :
1. **`Support de cours Module 1 .pdf` (351 017 octets, 9 pages)** — *MODULE 1 : Introduction à Microsoft Azure* :
   - **Théorie (p.1–8)** : Définition d'Azure, modèles IaaS / PaaS / SaaS, 3 outils de gestion (**Portail Web**, **Azure CLI**, **Azure PowerShell**), services clés (VM, App Service, Azure Functions, Blob Storage, Disk Storage, VNet, Load Balancer, Azure SQL Database, Cosmos DB), hiérarchie organisationnelle (**Groupes de gestion, Abonnements, Groupes de ressources, Ressources**), régions et zones de disponibilité, création d'une VM Ubuntu LTS et connexion SSH, synthèse et astuces FinOps (*« Surveillez toujours votre crédit / coût dans Cost Management + Billing ; supprimez les ressources inutilisées après les TP »*).
   - **Travaux Pratiques (p.9 — 2 TP)** :
     - *TP 1* : Créer un compte de stockage Blob (`LRS`), un conteneur `documents` et téléverser un PDF/image.
     - *TP 2* : Déployer une application Web statique avec Azure App Service (plan Free F1).
2. **`Support de cours Module 2.pdf` (337 870 octets, 9 pages)** — *MODULE 2 : Services principaux Azure* :
   - **Théorie (p.1–5)** :
     - *1. Azure Compute* : Azure VMs, App Services, **Azure Functions (Serverless)**, **AKS (Azure Kubernetes Service)**.
     - *2. Azure Storage* : Blob Storage, Azure Files, Queue Storage, Table Storage, Disk Storage.
     - *3. Azure Networking* : VNet, **NSG (Network Security Group)**, Azure Load Balancer, **VPN Gateway / ExpressRoute**, Azure DNS.
     - *4. Databases* : Azure SQL Database, Cosmos DB, Azure Database for MySQL/PostgreSQL.
     - *5. Identité & Sécurité* : **Azure Active Directory (Microsoft Entra ID)**, SSO, **MFA**, **RBAC**, Conditional Access.
   - **Travaux Pratiques (p.6–9 — TP intégrateur en 7 étapes + 4 questions)** :
     - *TP – Mise en place d'une application Web dans Azure avec sécurité et base de données* : (1) Groupe de ressources `TP-CloudL3` en `France Central`, (2) `TP-VNet` `10.0.0.0/16` + sous-réseau `Frontend` `10.0.1.0/24`, (3) VM `VM-Admin` Ubuntu LTS `B1s`, (4) Web App `tp-web-l3` en plan Free, (5) Compte de stockage `tpl3storage` LRS + conteneur `images`, (6) Base `tpl3db` Azure SQL Basic + règle de pare-feu IP, (7) Utilisateur Azure AD `admin-club` avec rôle **Lecteur** sur `TP-CloudL3` + **MFA**, suivi de **4 questions de réflexion** (Web App vs VM, SQL Azure vs Cosmos DB, fonctionnement RBAC avec Azure AD, 2 cas d'usage Blob).
3. **`Support de cours Module 3.pdf` (391 003 octets, 14 pages)** — *MODULE 3 : Sécurité, Gestion des coûts et Surveillance* :
   - **Théorie (p.1–11)** :
     - *1–3. Sécurité* : **Microsoft Defender for Cloud (Azure Security Center)**, Secure Score, RBAC (Portée : abonnement, groupe de ressources, ressource ; rôles Propriétaire, Contributeur, Lecteur), **Azure Policy** (ex. autoriser uniquement l'Europe de l'Ouest, imposer un tag).
     - *4–5. Surveillance & Coûts* : **Azure Monitor** & **Log Analytics** (requêtes KQL), **Cost Management + Billing** (budgets, alertes à 80 %, Azure Advisor, Tags `Projet`, `Département`, `Environnement`).
     - *6–8. Sécurité avancée* : **Azure Key Vault** (secrets, clés, certificats), NSG, **Azure Firewall**, **Azure DDoS Protection**, **Conditional Access**.
   - **Travaux Pratiques (p.12–14 — TP en 6 parties)** :
     - *Partie 1* : Defender for Cloud (Secure Score + 2 recommandations).
     - *Partie 2* : RBAC (`superviseur-tp` en rôle `Lecteur` sur la VM).
     - *Partie 3* : Azure Policy interdisant les déploiements hors Europe de l'Ouest (test d'échec sur `East US`).
     - *Partie 4* : Alerte Azure Monitor si `CPU > 80%` pendant 5 minutes.
     - *Partie 5* : Log Analytics Workspace + exécution d'une requête KQL (`Perf | where ObjectName == "Processor" and CounterName == "% Processor Time" | summarize avg(CounterValue) by bin(TimeGenerated, 5m)`).
     - *Partie 6* : Cost Management (budget + alerte e-mail à 80 % du budget).

### 6.2 Fidélité et Écarts (`SRC-C16-04`)
1. **Très forte fidélité aux scénarios des TP de M. Caleb AGOUTOCO-POKO** : Contrairement à d'autres cours B3 où les exercices n'ont aucun lien avec les supports, ici les exercices du cours `b3-cloud-azure` reprennent directement les scénarios précis du Module 2 et du Module 3 de l'enseignant :
   - `az3-c2-e1` reprend la Partie 2 du TP Module 3 et l'étape 7 du TP Module 2 (affectation RBAC `Lecteur` / `Contributeur` / `Propriétaire`).
   - `az3-c2-e2` reprend exactement la Partie 3 du TP Module 3 (Azure Policy « emplacements autorisés » en Europe rejetant un déploiement hors région + politique d'audit de tag obligatoire).
   - `az3-c6-e1` et `az3-c6-e2` reprennent exactement les Parties 4, 5 et 6 du TP Module 3 (requête KQL dans Log Analytics, alerte Azure Monitor `CPU > 80%` sur 5 minutes, et budget FinOps avec alerte à `80%` du budget).
2. **Notions des supports omises ou peu traitées (`SRC-C16-04`)** : Les services **Azure Functions (Serverless)** et **AKS (Kubernetes)** cités au Module 2 (p.3), **VPN Gateway / ExpressRoute** (Module 2 p.4), **Azure DDoS Protection** et **Conditional Access (Accès conditionnel MFA)** (Module 3 p.8 & p.11) sont absents ou à peine mentionnés dans les 6 chapitres et absents des QCM/exercices.
