# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-cloud-azure`
> **Navigation Cours `b3-cloud-azure`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-cloud-azure` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **31/48 (64.6 % strict)**, **38/48 (79.2 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **44** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **81** tests (`[Cas N]` : 6, `[Question N]` : 12, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## SECTION 1: OVERVIEW

### 1.1 Identité et Architecture du Cours
- **Slug & Dossier** : `b3-cloud-azure` (`/home/rd/Desktop/proba/b3-cloud-azure/`)
- **Titre officiel (`server/content/b3-cloud-azure.js:31`)** : *Cloud Microsoft Azure B3 — Architecture ARM, Microsoft Entra ID, Azure RBAC, Calcul VMSS, Réseau Virtuel VNet, Azure Blob Storage, Observabilité KQL & FinOps*
- **Domaine & Niveau** : Ingénierie et administration Cloud Microsoft Azure (référentiel AZ-104 / B3-ASI : ARM, Entra ID, RBAC, Azure Policy, Key Vault, Compute VMs/VMSS/App Service, VNet/NSG/Bastion/Peering, Blob Storage/Lifecycle/SAS, Azure Monitor/KQL/Defender/FinOps/Bicep) — **Bachelor 3 (B3)**.
- **Prérequis implicites et réels** : Fondamentaux du Cloud Computing (`b3-cloud-computing`), adressage IPv4 CIDR (`/16`, `/24`, `/26`, `/27`, `/28`), notions de base HTTP/REST et de sécurité (TLS, certificats, authentification).
- **Objectifs annoncés** : Maîtriser la topologie mondiale d'Azure (Régions, Availability Zones, Paires régionales), la hiérarchie ARM (Management Groups, Subscriptions, Resource Groups), les conventions CAF et le FinOps (Pay-As-You-Go vs Reserved Instances), Microsoft Entra ID et Managed Identities, Azure RBAC, Azure Policy et Key Vault, le dimensionnement des VMs (séries B, D, E, F) et la disponibilité composite, les VMSS et App Service Deployment Slots, le découpage VNet (les 5 IP réservées par Azure), les NSG, Azure Bastion et le VNet Peering Hub-and-Spoke, les comptes de stockage (paliers Hot/Cool/Cold/Archive, Lifecycle Management, jetons SAS, Azure SQL vs Cosmos DB), ainsi qu'Azure Monitor, KQL (Kusto), Defender for Cloud et Bicep.
- **Architecture de génération (`scripts/generate-courses.js` + `scripts/course-kit.js`)** :
  - **13 pages HTML générées** : `index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html`.
  - **6 chapitres** dans `server/content/b3-cloud-azure/chapitre1.js` à `chapitre6.js`.
  - **48 questions de QCM** (8 par chapitre, distribution `[2,2,2,2]`).
  - **44 flashcards** (14 au Chapitre 1 + 6 aux Chapitres 2 à 6).
  - **18 exercices** dans `server/exercises/b3-cloud-azure.js` (idPrefix `az3`, 3 par chapitre : `n1`, `n2`, `n3`), tous en `"language": "analyse"`, dans un **format hybride non homogène : 12 exercices au format `[Question N]` et 6 exercices au format `[Cas N]`**.
  - **2 examens blancs corrigés** dans `server/content/b3-cloud-azure/pages/examens-exercices.js`.
  - **Gating (`lockLabel`)** : Correctement configuré à `lockLabel: 'Réservé B3 et plus'` sur les chapitres 2 à 6 (`b3-cloud-azure/chapitres/chapitre2.html`).

### 1.2 Verdict Global
**Verdict : `PARTIELLEMENT CONFORME`**

Le contenu théorique des 6 chapitres (`chapitre1.js` à `chapitre6.js`) est d'excellente facture technique, couvrant l'intégralité des 3 modules PDF de M. Caleb AGOUTOCO-POKO tout en les élevant au standard de la certification Microsoft AZ-104 (avec des encadrés de précision remarquables sur les conditions réelles des SLA, le préchauffage App Service `WEBSITE_SWAP_WARMUP_PING_STATUSES`, les 5 IP réservées Azure SDN ou la structure réelle d'un jeton SAS). Cependant, le cours présente quatre faiblesses notables :
1. **Une migration inachevée des exercices** : 12 exercices ont été refondus en études de cas guidées `[Question N]` très claires, mais **6 exercices (`az3-c1-e1`, `az3-c1-e2`, `az3-c3-e1`, `az3-c3-e3`, `az3-c4-e1`, `az3-c5-e2`) sont restés au format rigide `[Cas N]`** hérité d'anciens scripts Python (exigeant même dans `az3-c3-e1` de calculer à la main à 4 décimales $0{,}9999 \times 0{,}9999 \times 0{,}9995 = 99{,}9300\%$ et $\text{downtime\_year} = 6{,}13\text{h}$).
2. **Des promesses mensongères sur l'atelier (`LANG-C16-04`)** : `accueil.js:35` affiche un bouton **« Bac à sable Azure CLI & Python »** et pré-remplit `data-stdin` avec `az group create...` alors que `atelier.html` est en `data-language="analyse"` (ni Azure CLI ni Python n'y sont exécutables).
3. **Un biais de longueur massif sur les QCM (`PED-C16-06`)** : **31/48 (64,6 %) strictement les plus longs** et **38/48 (79,2 %) ex-aequo**.

### 1.3 Top Constats Critiques et Majeurs (`*-C16-*`)

| ID | Axe | Sévérité | Constat synthétique | Preuve principale |
|---|---|---|---|---|
| **LANG-C16-04** | Langage & Atelier | **CRITIQUE** | Faux « Bac à sable Azure CLI & Python » : le bouton d'accueil (`accueil.js:35`), le titre H1 (`accueil.js:126`), le `lead` (`b3-cloud-azure.js:42` : *« 18 exercices interactifs de code »*) et le `data-stdin="az group create..."` (`accueil.js:132`) promettent l'exécution d'Azure CLI et Python, alors que l'atelier et les 18 exercices sont 100 % en `language: "analyse"`. | `server/content/b3-cloud-azure/pages/accueil.js:35,126,130-134`, `server/content/b3-cloud-azure.js:42` |
| **EX-C16-04** | Exercices `[Cas N]` | **MAJEUR** | Hétérogénéité et rigidité de 6 exercices restés au format `[Cas N]` (`az3-c1-e1`, `az3-c1-e2`, `az3-c3-e1`, `az3-c3-e3`, `az3-c4-e1`, `az3-c5-e2`) avec reliquats de consignes Python (`regex`, `variables d'état prod_ver`, `prod(SLA_i / 100) * 100`) et calcul flottant manuel pénible dans `az3-c3-e1` (`COMPOSITE_SLA: 99.9300% (downtime_year=6.13h)`). | `server/exercises/b3-cloud-azure.js:5,51,305,398,439,641` |
| **PED-C16-06** | Évaluation QCM | **MAJEUR** | Biais de longueur massif sur les 48 QCM : **31/48 (64,6 %) strictement les plus longs** et **38/48 (79,2 %) ex-aequo** (dont 6/8 strict au Ch.1 et au Ch.5, et 7/8 ex-aequo aux Ch.3, Ch.4 et Ch.5). | `server/content/b3-cloud-azure/chapitre1.js:123`, `chapitre3.js:131`, `chapitre4.js:134`, `chapitre5.js:130` |
| **SRC-C16-04** | Alignement Source | **MINEUR** | Quelques services et notions présents dans les supports de M. Caleb AGOUTOCO-POKO sont absents ou très secondaires : **Azure Functions (Serverless)**, **AKS (Azure Kubernetes Service)**, **VPN Gateway / ExpressRoute**, **Azure DDoS Protection** et **Conditional Access (Accès conditionnel MFA)**. | `COURS_B3/Semestre II/Cloud Azure/Support de cours Module 1..3.pdf` vs `server/content/b3-cloud-azure/` |

---
