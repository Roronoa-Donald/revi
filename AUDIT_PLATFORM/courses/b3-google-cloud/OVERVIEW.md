# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-google-cloud`
> **Navigation Cours `b3-google-cloud`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-google-cloud` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **30** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **13/30 (43.3 % strict)**, **16/30 (53.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[8, 8, 7, 7]` |
| **Flashcards** | **47** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **101** tests (`[Cas N]` : 5, `[Question N]` : 13, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (PARTIELLEMENT CONFIRMÉ) : Le déficit de QCM (`30` réels vs `48` annoncés) et de compteur flashcards (`47` réelles vs `36` annoncées) est confirmé ; en revanche, l’explication de Ch. 1 Q3 à `chapitre1.html:405` est **100 % complète** (non tronquée).

---

## SECTION 1: OVERVIEW

- **Identifiant & Titre** : `b3-google-cloud` — *Google Cloud Platform B3 — Architecture Globale, Hiérarchie des Ressources & CLI gcloud, Sécurité des Identités IAM, Calcul Compute Engine, GKE & Cloud Run, Réseau VPC & Cloud Load Balancing, Stockage GCS, Cloud Spanner & Pub/Sub, Observabilité Cloud Operations, FinOps & Terraform* ([server/content/b3-google-cloud.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud.js#L18-L31)).
- **Domaine & Niveau** : Cloud Computing / Ingénierie & Architecture Google Cloud Platform (GCP) — Niveau **Bachelor 3 (B3)**.
- **Prérequis attendus** : Réseaux IP (adressage CIDR, sous-réseaux, routage, DNS, pare-feu TCP/UDP, HTTP/HTTPS), administration système Linux, conteneurisation Docker/Kubernetes et bases des bases de données relationnelles/NoSQL.
- **Objectifs affichés** : Maîtriser l'infrastructure mondiale GCP (régions, zones, réseau edge Anycast), la hiérarchie organisationnelle (Organisation, Dossiers, Projets, Ressources), les quotas/facturation et le SDK `gcloud` CLI ; gouverner les accès Cloud IAM (moindre privilège, rôles primitifs/prédéfinis/personnalisés, conditions CEL, comptes de service sans clé JSON / Workload Identity) ; dimensionner les services de calcul (Compute Engine, MIG auto-scaling/auto-healing, GKE Standard vs Autopilot, Cloud Run, App Engine) ; concevoir un réseau VPC mondial (sous-réseaux régionaux, 4 IP réservées, règles de pare-feu par priorité et tags réseau, Cloud NAT, Peering/VPN/Interconnect, Global Load Balancing Anycast) ; choisir et configurer les services de stockage et données (Cloud Storage et règles de cycle de vie, Cloud SQL, Cloud Spanner, Firestore, Bigtable, BigQuery, Pub/Sub) ; exploiter Cloud Operations (Monitoring, Logging, Log Sinks, Error Reporting), le FinOps (budgets, SUD, CUD 1/3 ans) et Terraform (backend GCS).
- **Architecture du cours** :
  - **15 fichiers HTML servis** dans `b3-google-cloud/` : 13 pages du gabarit kit (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html`) + `cours.css` et `cours.js`.
  - **Gating / Contrôle d'accès** : Chapitre 1 public (`free: true` dans [chapitre1.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/chapitre1.js#L18)), Chapitres 2 à 6 protégés (`free: false`, réservés B3).
  - **QCM** : **30 questions réelles** (`5` par chapitre : `5 × 6 = 30`) contre **48 annoncées** dans [b3-google-cloud.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud.js#L42) et [accueil.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/pages/accueil.js#L42) (`L99`).
  - **Flashcards** : **47 cartes réelles** (`15 + 6 + 6 + 6 + 8 + 6`) contre **36 annoncées** dans [accueil.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/pages/accueil.js#L108).
  - **Exercices** : **18 exercices** (`gcp3-c1-e1` à `gcp3-c6-e3` dans [server/exercises/b3-google-cloud.js](file:///home/rd/Desktop/proba/server/exercises/b3-google-cloud.js#L1-L991)), tous en `"language": "analyse"` (13 au format `[Question N]` et 5 au format `[Cas N]`).

- **Verdict Global** : **`PARTIELLEMENT CONFORME`** (Contenu de cours solide, très bien aligné sur les 4 modules officiels de M. Caleb AGOUTOCO-POKO et le référentiel GCP ACE ; mais pénalisé par un déficit massif de **18 QCM manquants sur 48 (-37,5 %)**, un biais de longueur strict de 43,3 %, des promesses trompeuses d'« Atelier de Code — Bac à Sable Google Cloud » avec de fausses commandes `gcloud` en `stdin` sous `data-language="analyse"`, et 5 exercices `[Cas N]` au format de sortie rigide).

### Top Constats Critiques & Majeurs (`b3-google-cloud`)

| Code | Sévérité | Catégorie | Synthèse du constat | Preuve principale |
|---|---|---|---|---|
| **PED-C17-04** | **CRITIQUE** | Complétude QCM & Métadonnées | Déficit de **37,5 % sur les QCM** : le cours promet **48 QCM** dans `b3-google-cloud.js:42` et `accueil.js:42,99`, mais chaque chapitre n'en contient que **5**, soit **30 QCM au total**. De plus, `accueil.js:108` annonce **36 cartes** alors qu'il y en a **47** (`15` au Ch.1, `8` au Ch.5, `6` ailleurs). | [server/content/b3-google-cloud.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud.js#L42), [accueil.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/pages/accueil.js#L42), [L99](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/pages/accueil.js#L99), [L108](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/pages/accueil.js#L108) |
| **LANG-C17-02** | **MAJEUR** | Alignement langage / Faux bac à sable CLI | Le cours promet `18 exercices interactifs de code` (`b3-google-cloud.js:42`), `18 Exercices de code exécutables` (`accueil.js:41`), un bouton `Bac à sable CLI gcloud` (`accueil.js:35`) et un H1 `Atelier de Code — Bac à Sable Google Cloud` (`accueil.js:149`) avec `data-stdin="gcloud compute instances list..."` (`L158`), alors que l'environnement est 100 % `analyse` (comparaison de texte statique, aucune exécution CLI ni code). | [b3-google-cloud.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud.js#L42), [accueil.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/pages/accueil.js#L35-L41), [L149-L158](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/pages/accueil.js#L149-L158), [examens-exercices.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/pages/examens-exercices.js#L203) |
| **EX-C17-02** | **MAJEUR** | Rigidité & Hétérogénéité des exercices | Coexistence de deux formats incompatibles : 13 exercices narratifs `[Question N]` bien conçus et 5 exercices `[Cas N]` (`gcp3-c1-e2`, `gcp3-c2-e1`, `gcp3-c5-e1`, `gcp3-c5-e2`, `gcp3-c5-e3`) issus d'anciens parseurs Python qui imposent de saisir à la main des sorties multi-lignes ultra-rigides (`DEPLOY: region=us-central1 total=6 allocation=us-central1-a:2,us-central1-b:2,us-central1-c:1,us-central1-f:1 status=MULTI_ZONE_NO_GUARANTEE`). | [server/exercises/b3-google-cloud.js](file:///home/rd/Desktop/proba/server/exercises/b3-google-cloud.js#L57-L116), [L175-L214](file:///home/rd/Desktop/proba/server/exercises/b3-google-cloud.js#L175-L214), [L657-L818](file:///home/rd/Desktop/proba/server/exercises/b3-google-cloud.js#L657-L818) |
| **PED-C17-05** | **MAJEUR** | Qualité QCM (Biais de longueur & troncature) | **13 questions sur 30 (43,3 %)** ont leur bonne réponse strictement la plus longue (16/30 = **53,3 %** avec ex-aequo), avec un pic à **3/5 (60 %)** aux Chapitres 1, 3 et 6. Par ailleurs, l'explication de `Ch.1 Q3` subit une troncature `leadParts` courte (`"Une région comprend au moins 3 zones."`). | [chapitre1.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/chapitre1.js#L162-L202) à [chapitre6.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/chapitre6.js#L173-L212) |
| **SRC-C17-02** | **MINEUR** | Alignement supports originaux & Dates | Les 4 supports PDF de M. Caleb AGOUTOCO-POKO (`Module 1` à `Module 4`, 50 pages au total) sont très bien couverts sur le plan conceptuel, mais les ateliers pratiques guidés du Module 4 (déploiement effectif via Console/Cloud Shell/gcloud) sont remplacés par des grilles `analyse`, et `b3-google-cloud.js:44` cite une date anachronique (`documentation officielle Google Cloud consultée le 30 octobre 2026`). | `/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/Google Cloud/` vs [b3-google-cloud.js](file:///home/rd/Desktop/proba/server/content/b3-google-cloud.js#L44) |

---
