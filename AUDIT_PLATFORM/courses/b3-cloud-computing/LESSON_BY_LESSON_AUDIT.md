# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-cloud-computing` (Cloud Computing B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-cloud-computing`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT

### Chapitre 1 — *Modèles NIST, Typologies de Services & Caractéristiques Fondamentales* (`server/content/b3-cloud-computing/chapitre1.js`)
- **Structure** : 4 sections (`1 673`, `1 983`, `1 567` et `1 401` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Très bonne présentation des 5 caractéristiques NIST SP 800-145, des 3 modèles de service (IaaS, PaaS, SaaS) et des 4 modèles de déploiement. En revanche, les **solutions Open Source de Cloud privé/IaaS** présentes dans le Chapitre I du support PDF (OpenStack, CloudStack, OpenNebula, Eucalyptus) ne sont pas étudiées dans le corps du chapitre (OpenStack n'apparaît que furtivement comme nom de variable dans l'exercice `cc3-c1-e2`).
- **QCM Ch. 1** : 8 questions, distribution `[2,2,2,2]`, biais de longueur `3/8` (37,5 %) strict, `4/8` (50 %) ex-aequo.

### Chapitre 2 — *Plateformes Cloud, Hyperscalers & Architectures Haute Disponibilité* (`server/content/b3-cloud-computing/chapitre2.js`)
- **Structure** : 3 sections (`1 436`, `966` et `1 747` car.), 6 objectifs, 4 pièges, 5 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Le tableau d'équivalence fonctionnelle AWS / Azure / GCP et la modélisation mathématique des SLA en série ($\prod p_i$) et en parallèle ($1 - \prod(1-p_i)$) avec conversion en minutes d'indisponibilité annuelle (base $525\,600\text{ min/an}$) sont très formateurs.
- **QCM Ch. 2** : **Biais de longueur très élevé : `6/8` (75 %) strict et `7/8` (87,5 %) ex-aequo**.

### Chapitre 3 — *Technologies de Virtualisation, Hyperviseurs & Dimensionnement* (`server/content/b3-cloud-computing/chapitre3.js`)
- **Structure** : 3 sections (`1 316`, `1 162` et `1 109` car.), 6 objectifs, 4 pièges, 5 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Distingue clairement hyperviseurs Type 1 (Bare-Metal : ESXi, KVM, Hyper-V) et Type 2 (Hosted : VirtualBox, Workstation), HVM (VT-x/AMD-V) vs paravirtualisation (Xen PV), et ratios d'overcommitment vCPU/pCPU vs RAM.
- **QCM Ch. 3** : 8 questions, distribution `[2,2,2,2]`, biais de longueur `3/8` (37,5 %) strict, `4/8` (50 %) ex-aequo.

### Chapitre 4 — *Green IT, Efficacité Énergétique & Métriques Environnementales* (`server/content/b3-cloud-computing/chapitre4.js`)
- **Structure** : 3 sections (`1 269`, `1 270` et `1 576` car.), 6 objectifs, 4 pièges, 5 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Les formules de $\text{PUE} = E_{\text{totale}} / E_{\text{IT}}$ et $\text{DCiE} = (E_{\text{IT}} / E_{\text{totale}}) \times 100$, l'ingénierie thermique (allées chaudes/froides, free-cooling) et le bilan carbone Scopes 1-2-3 sont bien détaillés.
- **QCM Ch. 4** : Biais de longueur de **`5/8` (62,5 %) strict et `6/8` (75 %) ex-aequo**.

### Chapitre 5 — *Responsabilité Partagée, Sécurité & Conformité Réglementaire* (`server/content/b3-cloud-computing/chapitre5.js`)
- **Structure** : 3 sections (`1 184`, `1 296` et `1 310` car.), 6 objectifs, 4 pièges, 5 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Bonne analyse de la matrice de responsabilité partagée, du durcissement S3 (SSE-KMS, Object Lock, Block Public Access) et du conflit RGPD / CLOUD Act / SecNumCloud. En revanche, **toutes les normes techniques d'interopérabilité du Chapitre V du PDF original** (format OVF du DMTF, interface CDMI de la SNIA, Open Cloud Consortium, IEEE P2301/P2302) ont été écartées.
- **QCM Ch. 5** : Biais de longueur de **`5/8` (62,5 %) strict et `6/8` (75 %) ex-aequo**.

### Chapitre 6 — *Stratégies de Migration 6R, FinOps & Optimisation Économique* (`server/content/b3-cloud-computing/chapitre6.js`)
- **Structure** : 3 sections (`2 189`, `1 150` et `1 422` car.), 6 objectifs, 4 pièges, 5 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Excellente synthèse des 6 R (Rehost, Replatform, Repurchase, Refactor, Retire, Retain), du calcul de TCO sur 3 ans et de l'arbitrage On-Demand / Reserved / Spot.
- **QCM Ch. 6** : 8 questions, distribution `[2,2,2,2]`, biais de longueur `2/8` (25 %) strict, `3/8` (37,5 %) ex-aequo.

---
