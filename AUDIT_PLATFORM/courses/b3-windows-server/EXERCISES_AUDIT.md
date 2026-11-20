# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-windows-server` — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-windows-server`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 4: EXERCISES_AUDIT

### 4.1 Évaluation Globale des 18 Exercices (`server/exercises/b3-windows-server/chapitre1..6.js`)
- **Exécution technique** : **18/18 solutions passent (`PASS`)**, **0/18 starter vide ne passe**.
- **Format** : **18/18 au format `[Question N]`** (6 questions par exercice), tous en `language: "analyse"`.
- **Qualité pédagogique** : Les 18 exercices reposent sur des études de cas d'entreprises cohérentes (Verdier SA à Lyon, Fonderie Marnier, Société d'assurance Novaris, Cabinet Alpha Conseil) et font pratiquer de vrais diagnostics d'administration système (calcul d'étendue DHCP, détection d'alias DNS CNAME orphelin, arbitrage financier Standard vs Datacenter, chaîne AGDLP, panne de contrôleur FSMO DC-01, analyse d'Event IDs 4720/4726/4728, conflit LSDOU et `Enforced` vs `Block Inheritance`, croisement SMB/NTFS et hiérarchie DACL, dimensionnement Storage Spaces, isolation vSwitch Hyper-V, allocation Dynamic Memory, fusion de `.avhdx`, lecture de script AD PowerShell, calcul de quorum WSFC, volumétrie de sauvegarde VSS).

### 4.2 Tableau Exhaustif des 18 Exercices

| ID | Ch. | Niv. | Titre | Langage | Format | Contexte & Clarté | Faisabilité humaine & Pertinence B3 | Test Solution | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| `ws3-c1-e1` | 1 | `n1` | L'étendue DHCP du nouveau siège de Verdier SA | `analyse` | `[Question 1..6]` | Plage `.60` à `.180`, exclusion `.60`–`.79`, 2 réservations | Calculs clairs ($121 - 20 - 2 = 99$, 1re IP `.80`) | PASS (6/6) | **CONFORME** |
| `ws3-c1-e2` | 1 | `n2` | La zone DNS du domaine verdier.local | `analyse` | `[Question 1..6]` | Table d'enregistrements A, CNAME, MX | Résolution CNAME et détection d'alias orphelin `ftp` | PASS (6/6) | **CONFORME** |
| `ws3-c1-e3` | 1 | `n3` | Le dimensionnement des licences de l'hôte HYP-01 | `analyse` | `[Question 1..6]` | Hôte 2 sockets × 10 cœurs, 8 VM vs 16 VM | Arbitrage financier Standard ($4800\text{ €}$) vs Datacenter ($7500\text{ €}$) | PASS (6/6) | **CONFORME** |
| `ws3-c2-e1` | 2 | `n1` | Le partage Compta$ du groupe Marnier | `analyse` | `[Question 1..6]` | Chaîne `léa.martin → GG_Compta → DL_Compta_Modif` | Excellente vérification de la méthode AGDLP | PASS (6/6) | **CONFORME** |
| `ws3-c2-e2` | 2 | `n2` | La panne du contrôleur DC-01 chez Marnier | `analyse` | `[Question 1..6]` | DC-01 (PDC, RID) hors service plusieurs jours | Diagnostic d'impact FSMO et saisie de rôle (*seize*) | PASS (6/6) | **CONFORME** |
| `ws3-c2-e3` | 2 | `n3` | L'audit du journal de sécurité après l'alerte svc-backup | `analyse` | `[Question 1..6]` | Extrait d'Event Viewer (4720, 4726, 4728) | Détection d'escalade `Domain Admins` et suppression orpheline | PASS (6/6) | **CONFORME** |
| `ws3-c3-e1` | 3 | `n1` | L'ordre d'application des stratégies sur PC-COMPTA-12 | `analyse` | `[Question 1..6]` | Conflit sur le délai de veille (30, 20, 15, 10 min) | Application directe de la règle LSDOU | PASS (6/6) | **CONFORME** |
| `ws3-c3-e2` | 3 | `n2` | La stratégie de mot de passe du domaine novaris.local | `analyse` | `[Question 1..6]` | Complexité 3/4, longueur 10, historique 12 | Vérification de `novaris2024` (refusé) et `Saison!2024` | PASS (6/6) | **CONFORME** |
| `ws3-c3-e3` | 3 | `n3` | Le blocage d'héritage de la filiale Sud chez Novaris | `analyse` | `[Question 1..6]` | OU avec `Block Inheritance` vs GPO `Enforced` | Arbitrage précis paramètre par paramètre (12 car. et `filiale.png`) | PASS (6/6) | **CONFORME** |
| `ws3-c4-e1` | 4 | `n1` | Le partage Projets du cabinet Alpha Conseil | `analyse` | `[Question 1..6]` | 4 profils croisant permissions Partage SMB et NTFS | Règle du plus restrictif appliquée sur 4 cas | PASS (6/6) | **CONFORME** |
| `ws3-c4-e2` | 4 | `n2` | Les droits sur le dossier Cadres de la direction | `analyse` | `[Question 1..6]` | Table d'ACE explicites et héritées (Autoriser/Refuser) | Résolution rigoureuse de la hiérarchie DACL | PASS (6/6) | **CONFORME** |
| `ws3-c4-e3` | 4 | `n3` | Le choix du layout du pool de stockage de SRV-FICHIER | `analyse` | `[Question 1..6]` | Pool de 6 disques de 4 To ($24\,000\text{ Go}$), besoin 14 To | Calcul Simple/Miroir 2x/Miroir 3x/Parité ($20\,000\text{ Go}$) | PASS (6/6) | **CONFORME** |
| `ws3-c5-e1` | 5 | `n1` | Les commutateurs virtuels de l'hôte HYP-01 | `analyse` | `[Question 1..6]` | 3 vSwitches (Externe, Interne, Privé) et 5 VMs | Matrice de connectivité VMs / Hôte / Réseau physique | PASS (6/6) | **CONFORME** |
| `ws3-c5-e2` | 5 | `n2` | La mémoire dynamique des VM de l'hôte HYP-01 | `analyse` | `[Question 1..6]` | 3 VMs avec Min, Max, Tampon % et Demande | Calcul de cible et écrêtage aux bornes Min/Max | PASS (6/6) | **CONFORME** |
| `ws3-c5-e3` | 5 | `n3` | La chaîne de disques de la VM de formation | `analyse` | `[Question 1..6]` | `Base.vhdx` ($40\,000$) $\leftarrow$ `Snap1.avhdx` ($6000$) $\leftarrow$ `Snap2.avhdx` ($2500$) | Fusion de `Snap1` dans `Base.vhdx` ($46\,000\text{ Mo}$) | PASS (6/6) | **CONFORME** |
| `ws3-c6-e1` | 6 | `n1` | Le script d'approvisionnement du nouvel arrivant | `analyse` | `[Question 1..6]` | Script de 3 lignes PowerShell AD fourni dans l'énoncé | Repérage passif des noms de cmdlets/paramètres (aucune écriture de commande) | PASS (6/6) | **PARTIEL** (`SRC-C16-02`) |
| `ws3-c6-e2` | 6 | `n2` | Le quorum du cluster CLU-BDD pendant la maintenance | `analyse` | `[Question 1..6]` | 3 nœuds + 1 témoin cloud = 4 voix, arrêt de 2 nœuds | Calcul de majorité absolue ($3$ voix) et perte de quorum ($2 < 3$) | PASS (6/6) | **CONFORME** |
| `ws3-c6-e3` | 6 | `n3` | Le plan de sauvegarde de SRV-FICHIER | `analyse` | `[Question 1..6]` | Volume $2000\text{ Go}$ + $6 \times 50\text{ Go/j}$ sur 2 sem. + $15\%$ VSS | Calcul de capacité cible ($4600 \times 1{,}15 = 5290\text{ Go}$) | PASS (6/6) | **CONFORME** |

---
