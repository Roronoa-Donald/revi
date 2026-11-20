# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-cloud-azure` — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-cloud-azure`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 3: LESSON_BY_LESSON_AUDIT

### 3.1 Audit Détaillé des 6 Chapitres

#### Chapitre 1 — *Architecture Globale, Régions, Souscriptions & Hiérarchie ARM* (`server/content/b3-cloud-azure/chapitre1.js`, 255 lignes, `free: true`)
- **Contenu** :
  - Boîte `tech` d'ancrage (L28) reliant proprement le module au cours fondamental `/b3-cloud-computing/`.
  - **S1 (L26-50)** : *Organisation Mondiale d'Azure : Datacenters, Régions, Zones de Disponibilité et Paires* (distinction Datacenter vs Availability Zone AZ 1/2/3 vs Région vs Paire régionale ; précision rigoureuse sur le fait que le SLA dépend du service et de sa configuration).
  - **S2 (L52-65)** : *Hiérarchie de Gestion Organisationnelle ARM* (les 4 niveaux : *Root Management Group*, *Management Groups*, *Subscriptions*, *Resource Groups*, *Resources*, et héritage descendant des stratégies et RBAC).
  - **S3 (L67-93)** : *Le Cloud Adoption Framework (CAF) : Conventions de Nommage, Tags & FinOps* (boîte `standard` L70 sur `rg-<app>-<env>-<region>-<instance>`, boîte `standard` L79 sur Pay-As-You-Go vs Reserved Instances 1 an / 3 ans et remise sur le calcul uniquement).
- **Audit QCM Ch.1 (L123-196, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 6/8 (75 %) strict** (`Q1`: 75c vs 53c, `Q2`: 66c vs 55c, `Q3`: 27c vs 19c, `Q6`: 73c vs 54c, `Q7`: 98c vs 92c, `Q8`: 55c vs 38c).
- **Flashcards Ch.1 (L198-252)** : **14 flashcards** (alors que les autres chapitres en ont 6), très complètes.

#### Chapitre 2 — *Identité Microsoft Entra ID (Azure AD), RBAC & Gouvernance* (`server/content/b3-cloud-azure/chapitre2.js`, 244 lignes, `free: false`, `lockLabel: 'Réservé B3 et plus'`)
- **Contenu** :
  - **S1 (L26-49)** : *Identité Moderne avec Microsoft Entra ID & Managed Identities* (tenant Entra ID, authentification OpenID Connect / OAuth 2.0 / SAML, Managed Identities System-assigned vs User-assigned éliminant les secrets dans le code).
  - **S2 (L51-65)** : *Contrôle d'Accès Granulaire Azure RBAC* (triptyque *Security Principal* + *Role Definition* [`Actions`/`NotActions`/`DataActions`] + *Scope* ; rôles fondamentaux *Owner / Propriétaire*, *Contributor / Contributeur*, *Reader / Lecteur*).
  - **S3 (L67-95)** : *Gouvernance avec Azure Policy, Resource Locks & Azure Key Vault* (effets Azure Policy `Deny`, `Audit`, `DeployIfNotExists`, `Modify` ; verrous `CanNotDelete` vs `ReadOnly` ; coffre Key Vault avec dates d'expiration, rôle `Key Vault Secrets User`, *Soft-Delete* et *Purge Protection*).
- **Audit QCM Ch.2 (L125-193, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 4/8 (50 %) strict, 5/8 (62,5 %) ex-aequo**.
- **Flashcards Ch.2 (L195-241)** : 6 cartes.

#### Chapitre 3 — *Calcul & Virtualisation Azure (Azure Compute, VMSS & PaaS)* (`server/content/b3-cloud-azure/chapitre3.js`, 245 lignes, `free: false`, `lockLabel: 'Réservé B3 et plus'`)
- **Contenu** :
  - **S1 (L26-50)** : *Machines Virtuelles Azure IaaS : Familles, Séries et Disques Managés* (séries `B` burstable, `D` usage général ratio RAM/vCPU = 4, `E` mémoire optimisée ratio $\ge 8$, `F` calcul intensif ratio = 2 ; disques Standard HDD, Standard SSD, Premium SSD, Ultra Disk).
  - **S2 (L52-70)** : *Haute Disponibilité : Availability Sets, Zones & Modèle de Disponibilité Composite* (*Fault Domains* FD et *Update Domains* UD ; boîte `standard` L62 expliquant la formule de probabilité composée en série $\prod \text{SLA}_i$ et ses hypothèses d'indépendance).
  - **S3 (L72-101)** : *Évolutivité avec VMSS et Déploiements Contrôlés sur App Service* (règles d'autoscale *Scale-out* / *Scale-in* et *Cooldown* ; App Service *Deployment Slots* staging/production, préchauffage `WEBSITE_SWAP_WARMUP_PING_PATH` et `WEBSITE_SWAP_WARMUP_PING_STATUSES`).
- **Audit QCM Ch.3 (L131-194, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 5/8 (62,5 %) strict, 7/8 (87,5 %) ex-aequo**.
- **Flashcards Ch.3 (L196-242)** : 6 cartes.

#### Chapitre 4 — *Réseau Virtuel Azure (Azure Virtual Network - VNet & Sécurité)* (`server/content/b3-cloud-azure/chapitre4.js`, 258 lignes, `free: false`, `lockLabel: 'Réservé B3 et plus'`)
- **Contenu** :
  - **S1 (L26-51)** : *Fondations SDN : Réseaux Virtuels Azure VNet et Adressage Réservé* (formule d'adresses utilisables $2^{32-\text{préfixe}} - 5$, détail exact des 5 IP réservées par Azure : `+0` Network ID, `+1` Default Gateway, `+2` et `+3` correspondances Azure DNS vers `168.63.129.16`, et dernière adresse Broadcast).
  - **S2 (L53-77)** : *Sécurité Périmétrique : Network Security Groups (NSG) & Azure Bastion* (évaluation par priorité croissante $100 \rightarrow 4096$, règles par défaut `AllowVNetInBound` `65000`, `AllowAzureLoadBalancerInBound` `65001`, `DenyAllInBound` `65500` ; boîte `standard` L65 sur `AzureBastionSubnet` en `/26` minimum pour administrer en RDP/SSH via TLS 443 sans IP publique).
  - **S3 (L79-100)** : *Interconnexion Réseau d'Entreprise : VNet Peering & Topologie Hub-and-Spoke* (absence de chevauchement CIDR obligatoire, double liaison réciproque, non-transitivité native nécessitant un pare-feu/NVA ou passerelle de transit dans le Hub).
- **Audit QCM Ch.4 (L134-207, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 5/8 (62,5 %) strict, 7/8 (87,5 %) ex-aequo**.
- **Flashcards Ch.4 (L209-255)** : 6 cartes.

#### Chapitre 5 — *Stockage Azure (Blob, Files, Disques) et Données Managées* (`server/content/b3-cloud-azure/chapitre5.js`, 234 lignes, `free: false`, `lockLabel: 'Réservé B3 et plus'`)
- **Contenu** :
  - **S1 (L26-48)** : *Comptes de Stockage Azure (Storage Accounts) & Éventail de Services* (StorageV2 : Azure Blobs, Azure Files SMB/NFS, Azure Queues, Azure Tables).
  - **S2 (L50-71)** : *Paliers d'Accès (Access Tiers), Cycle de Vie & Réplication des Données* (Hot, Cool rétention 30j, Cold 90j, Archive 180j hors ligne avec réhydratation ; boîte `standard` L62 sur les règles de *Lifecycle Management* ; redondance LRS, ZRS, GRS, RA-GRS, GZRS).
  - **S3 (L73-96)** : *Sécurité par Jetons SAS & Bases de Données Managées (SQL vs Cosmos DB)* (types de SAS : User Delegation SAS, Service SAS, Account SAS ; paramètres `sv`, `ss`, `srt`, `sp`, `st`, `se`, `spr`, `sig` ; comparatif relationnel Azure SQL vs NoSQL distribué Cosmos DB).
- **Audit QCM Ch.5 (L130-183, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 6/8 (75 %) strict, 7/8 (87,5 %) ex-aequo**.
- **Flashcards Ch.5 (L185-231)** : 6 cartes.

#### Chapitre 6 — *Surveillance, Gestion des Coûts & Automatisation (IaC & KQL)* (`server/content/b3-cloud-azure/chapitre6.js`, 246 lignes, `free: false`, `lockLabel: 'Réservé B3 et plus'`)
- **Contenu** :
  - **S1 (L27-48)** : *Observabilité Globale avec Azure Monitor & Règles d'Alerte* (Métriques numériques temps réel vs Journaux Log Analytics ; règles d'alerte : signal, seuil, fenêtre d'agrégation, fréquence d'évaluation et Action Groups SMS/Email/Webhook/Runbook).
  - **S2 (L50-68)** : *Analyse Avancée des Journaux avec Log Analytics & KQL (Kusto Query Language)* (pipeline `Table | where ... | summarize count() by ... | order by ... desc | take N`, avec boîte d'exemple KQL L63).
  - **S3 (L70-93)** : *Microsoft Defender for Cloud, FinOps Budgets & Infrastructure as Code (Bicep)* (Secure Score, budgets Cost Management avec seuils d'alerte, syntaxe déclarative Bicep `param` / `resource` et idempotence des déploiements ARM).
- **Audit QCM Ch.6 (L127-195, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 5/8 (62,5 %) strict, 6/8 (75 %) ex-aequo**.
- **Flashcards Ch.6 (L197-243)** : 6 cartes.

### 3.2 Pages Transversales (`accueil.js`, `cartes-formules.js`, `examens-exercices.js`)
- **`server/content/b3-cloud-azure/pages/accueil.js` (164 lignes)** :
  - L35 : Bouton `Bac à sable Azure CLI & Python` vers `atelier.html` (`LANG-C16-04`).
  - L126-135 (`atelier.html`) : Titre `<h1>Laboratoire Interactif &amp; Bac à Sable Azure CLI &amp; Études de Cas</h1>`, avec `<div class="lab" data-lab data-language="analyse" data-stdin="az group create --name rg-prod-we --location westeurope\naz vm create --name vm-app-01 --resource-group rg-prod-we --image Ubuntu2204\naz network nsg rule create ...">`. Aucune commande `az` ni aucun script Python ne peut s'exécuter dans ce widget `analyse`.
- **`server/content/b3-cloud-azure/pages/examens-exercices.js` (273 lignes)** : 2 sujets d'examens blancs très solides et réalistes (Épreuve 1 : Contrôle Continu 1h30 sur Gouvernance ARM, RBAC/Policy & Dimensionnement Compute ; Épreuve 2 : Examen Terminal 2h00 sur Architecture Réseau VNet/NSG/Peering, Cycle de vie Blob/SAS & Requête KQL), avec corrigés détaillés exempts de code Python hors sujet.

---
