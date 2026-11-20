# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-cloud-computing` (Cloud Computing B3) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-cloud-computing`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## 6. SOURCE_DOCUMENT_ALIGNMENT

- **Support brut inspecté** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Cloud_computer/COURS CLOUD COMPUTING CDPS ITB3.pdf` (1 022 114 octets, 36 pages).
- **Comparaison chapitre par chapitre avec le PDF original** :
  - **Historique & Ch. I du PDF (*Généralités sur le Cloud Computing*, p. 5–16)** : Couvre l'historique (1999 Salesforce, 2002 AWS, 2006 EC2/S3, 2007 Force.com), la définition NIST, SaaS/PaaS/IaaS (+ DaaS, BPaaS, NaaS, STaaS), Cloud privé/public/hybride, les 5 caractéristiques NIST, **et 4 pages (p. 11–14) sur 6 solutions Open Source de Cloud IaaS : Eucalyptus, OpenNebula, Nimbus, OpenStack, CloudStack, OpenQRM**. $\rightarrow$ Le cours `b3-cloud-computing` couvre bien NIST, IaaS/PaaS/SaaS et les modèles de déploiement au Ch. 1, mais **omet les 6 plateformes Open Source IaaS** ainsi que les variantes BPaaS/DaaS/NaaS/STaaS.
  - **Ch. II du PDF (*Les plateformes du Cloud Computing*, p. 17–21)** : Couvre Salesforce, Amazon AWS, Microsoft Azure, Google App Engine, IBM SmartCloud. $\rightarrow$ Bien couvert et actualisé au Ch. 2 (AWS, Azure, GCP, Régions/AZ, SLA).
  - **Ch. III du PDF (*Les technologies de virtualisation*, p. 22–28)** : Couvre l'isolation, hyperviseurs Type 1 et Type 2, paravirtualisation, VMware, Xen, KVM, Hyper-V. $\rightarrow$ Très bien couvert au Ch. 3.
  - **Ch. IV du PDF (*Cloud Computing et Développement Durable*, p. 29–31)** : Couvre l'empreinte énergétique des datacenters et le Green IT. $\rightarrow$ Très bien couvert et enrichi (PUE, DCiE, tCO2e) au Ch. 4.
  - **Ch. V du PDF (*Les normes du Cloud Computing*, p. 32–34)** : Détaille les organismes et standards d'interopérabilité Cloud : **Open Cloud Consortium (OCC), DMTF et le standard OVF (Open Virtualization Format), SNIA et le standard CDMI (Cloud Data Management Interface), IEEE P2301/P2302, ISO/IEC 27001, SAS 70 / SSAE 16**. $\rightarrow$ **Omis dans le Ch. 5 de la plateforme** (qui traite uniquement Responsabilité partagée, CSPM S3, RGPD/CLOUD Act/SecNumCloud sans mentionner OVF, CDMI, DMTF, SNIA ni IEEE P2301/P2302).
  - **Ch. VI du PDF (*Les avantages du Cloud Computing*, p. 35–36)** : Pourquoi/comment migrer, chemins de migration, avantages économiques CAPEX/OPEX. $\rightarrow$ Très bien couvert et approfondi (6R, TCO 3 ans, FinOps) au Ch. 6.

---
