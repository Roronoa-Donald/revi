# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-cloud-azure` — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-cloud-azure`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 4: EXERCISES_AUDIT

### 4.1 Évaluation Globale des 18 Exercices (`server/exercises/b3-cloud-azure.js`)
- **Exécution technique** : **18/18 solutions passent (`PASS`)**, **0/18 starter vide ne passe**.
- **Partition en deux familles hétérogènes** :
  - **12 exercices au format `[Question 1..5]`** (`az3-c1-e3`, `az3-c2-e1`, `az3-c2-e2`, `az3-c2-e3`, `az3-c3-e2`, `az3-c4-e2`, `az3-c4-e3`, `az3-c5-e1`, `az3-c5-e3`, `az3-c6-e1`, `az3-c6-e2`, `az3-c6-e3`) : Excellents cas pratiques contextualisés (boutique Norenza, Delcourt Logistique, Brume Diffusion, Fortis Finance, Rideline, Ateliers Norvian, Groupe Palissy, Étude Daubrun, Cabinet Ombrelys, Tic-Tac Web, Mezzaluna, Coopérative Ardoise), parfaitement adaptés à un étudiant B3.
  - **6 exercices au format `[Cas 1..4]`** (`az3-c1-e1`, `az3-c1-e2`, `az3-c3-e1`, `az3-c3-e3`, `az3-c4-e1`, `az3-c5-e2`) : Grilles d'analyse rigides issues d'anciens exercices Python. En particulier, **`az3-c3-e1` (Cas 1)** oblige l'étudiant à calculer manuellement le produit de trois probabilités $0{,}9999 \times 0{,}9999 \times 0{,}9995 = 0{,}999300099995 \rightarrow 99{,}9300\%$ puis le temps d'indisponibilité annuel $(1 - 0{,}999300099995) \times 8760\text{ h} = 6{,}1311\text{ h} \rightarrow 6{,}13\text{h}$, et à l'écrire au format strict `COMPOSITE_SLA: 99.9300% (downtime_year=6.13h)`.

### 4.2 Tableau Exhaustif des 18 Exercices

| ID | Ch. | Niv. | Titre | Langage | Format | Contexte & Clarté | Faisabilité humaine & Pertinence B3 | Test Solution | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| `az3-c1-e1` | 1 | `n1` | Analyse d'une hiérarchie et convention de nommage fictives | `analyse` | `[Cas 1..4]` | Chemins ARM à 4 segments + nommage `rg-...` | Reliquat hint `regex` ; format de sortie rigide `VALID: HIERARCHY depth=4...` | PASS (4/4) | **PARTIEL** (`EX-C16-04`) |
| `az3-c1-e2` | 1 | `n2` | Sélecteur de région, Zones de disponibilité et Paires géographiques | `analyse` | `[Cas 1..4]` | Table de régions, nombres d'AZ et régions paires | Bon exercice de croisement AZ/Paires, mais formatage verbeux `[Cas N]` | PASS (4/4) | **PARTIEL** (`EX-C16-04`) |
| `az3-c1-e3` | 1 | `n3` | Le budget Azure de la boutique Norenza | `analyse` | `[Question 1..5]` | Flotte 2 VMs `D4s_v5`, RI 1 an ($-35\%$), 2 disques P20, 150 Go egress | Calcul FinOps réaliste et très formateur ($280{,}32 - 98{,}11 = 182{,}21\text{ €}$) | PASS (5/5) | **CONFORME** |
| `az3-c2-e1` | 2 | `n1` | Les affectations RBAC de Delcourt Logistique | `analyse` | `[Question 1..5]` | 4 affectations RBAC (Propriétaire, Contributeur, Lecteur) | Très clair sur l'héritage Abonnement $\rightarrow$ RG $\rightarrow$ Ressource | PASS (5/5) | **CONFORME** |
| `az3-c2-e2` | 2 | `n2` | L'audit Azure Policy de Brume Diffusion | `analyse` | `[Question 1..5]` | 2 stratégies (`emplacements autorisés` Refuser, `balise` Audit) | Excellente distinction pratique `Deny` vs `Audit` et étendue Management Group | PASS (5/5) | **CONFORME** |
| `az3-c2-e3` | 2 | `n3` | L'expiration des secrets du coffre Fortis Finance | `analyse` | `[Question 1..5]` | Audit de 4 secrets Key Vault au 1er mai 2025 | Calcul de délais de rotation (45 jours) et rôle RBAC de lecture | PASS (5/5) | **CONFORME** |
| `az3-c3-e1` | 3 | `n1` | Dimensionneur de VM Azure et calcul de SLA combiné | `analyse` | `[Cas 1..3]` | Choix séries B/D/E/F + SLA composé multi-tiers | Calcul flottant manuel pénible au Cas 1 ($99{,}9300\%$ et $6{,}13\text{h}$) | PASS (3/3) | **NON CONFORME** (`EX-C16-04`) |
| `az3-c3-e2` | 3 | `n2` | La règle d'autoscaling du VMSS de Rideline | `analyse` | `[Question 1..5]` | Chronologie CPU de 18h00 à 22h00 (seuils $70\%$ / $30\%$) | Suivi pas à pas très pédagogique ($2 \rightarrow 4 \rightarrow 6 \rightarrow 6 \rightarrow 5$) | PASS (5/5) | **CONFORME** |
| `az3-c3-e3` | 3 | `n3` | Gestionnaire de déploiement Azure App Service & Slot Swap | `analyse` | `[Cas 1..3]` | Simulation de `DEPLOY_STAGE` et `SWAP_SLOTS` | Reliquat hint `variables d'état prod_ver et stage_ver` ; format `[Cas N]` | PASS (3/3) | **PARTIEL** (`EX-C16-04`) |
| `az3-c4-e1` | 4 | `n1` | Calculateur d'adressage Azure VNet & Adresses IP réservées | `analyse` | `[Cas 1..4]` | 4 sous-réseaux CIDR (`/24`, `/26`, `/27`, `/28` décalé `.16/28`) | Calcul réseau très pertinent (5 IP réservées), malgré le format `[Cas N]` | PASS (4/4) | **PARTIEL** (`EX-C16-04`) |
| `az3-c4-e2` | 4 | `n2` | Le filtrage du portail des Ateliers Norvian | `analyse` | `[Question 1..5]` | Table de règles NSG (priorités 100, 110, 200, 1000, 65500) | Évaluation claire des flux TCP 443, 3389 et 22 depuis Bastion | PASS (5/5) | **CONFORME** |
| `az3-c4-e3` | 4 | `n3` | La topologie hub-and-spoke du groupe Palissy | `analyse` | `[Question 1..5]` | 1 Hub (`10.10.0.0/16`) + 3 Spokes (`/16`) | Calcul du nombre de peerings (3) et liaisons (6), non-transitivité et conflit CIDR | PASS (5/5) | **CONFORME** |
| `az3-c5-e1` | 5 | `n1` | Les paliers d'accès des archives de l'étude Daubrun | `analyse` | `[Question 1..5]` | Actes notariés récents (500 Go) vs décennaux (2000 Go) | Choix Chaud vs Archive, calcul de coût ($9\text{ €}$, $2\text{ €}$) et rétention 180 j | PASS (5/5) | **CONFORME** |
| `az3-c5-e2` | 5 | `n2` | Validateur de requêtes avec jetons SAS | `analyse` | `[Cas 1..3]` | Paramètres `sp`, `st`, `se`, `spr` et requêtes HTTP | Logique d'audit SAS pertinente (`PROTOCOL_VIOLATION`, `NOT_YET_VALID`, `EXPIRED`, `INSUFFICIENT_PERMISSIONS`) au format `[Cas N]` | PASS (3/3) | **PARTIEL** (`EX-C16-04`) |
| `az3-c5-e3` | 5 | `n3` | La politique de cycle de vie du cabinet Ombrelys | `analyse` | `[Question 1..5]` | Règles Lifecycle : Froid $>30\text{j}$, Archive $>90\text{j}$, Suppression $>2550\text{j}$ | Classement de 3 factures selon leur ancienneté et calcul de coût | PASS (5/5) | **CONFORME** |
| `az3-c6-e1` | 6 | `n1` | Les premières requêtes KQL du support de Tic-Tac Web | `analyse` | `[Question 1..5]` | Requête KQL à 5 lignes sur `AppRequests` (`resultCode == 500`) | Lecture claire de `where`, `summarize count() by`, `order by desc`, `take 5` | PASS (5/5) | **CONFORME** |
| `az3-c6-e2` | 6 | `n2` | L'alerte CPU et le budget de la plateforme Mezzaluna | `analyse` | `[Question 1..5]` | Alerte CPU $>80\%$ sur 5 min + budget $2000\text{ €}$ à seuil $80\%$ | Calcul du seuil budgétaire ($1600\text{ €}$), déclenchement à $1650\text{ €}$ et Action Group | PASS (5/5) | **CONFORME** |
| `az3-c6-e3` | 6 | `n3` | Le gabarit Bicep de la coopérative Ardoise | `analyse` | `[Question 1..5]` | Extrait Bicep déployant `Microsoft.Storage/storageAccounts` | Analyse de `param`, `resource`, `Standard_LRS` et idempotence IaC | PASS (5/5) | **CONFORME** |

---
