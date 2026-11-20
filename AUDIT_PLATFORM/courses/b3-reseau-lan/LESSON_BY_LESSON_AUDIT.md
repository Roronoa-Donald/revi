# Audit Pédagogique, Exercices et Alignement : `b3-reseau-lan` (Réseau LAN Avancé B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-reseau-lan`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT

### Chapitre 1 : Spanning Tree Protocol Avancé (STP / RSTP / MSTP) & Mécanismes de Protection (`server/content/b3-reseau-lan/chapitre1.js`, `free: true`)
- **Structure & Contenu** : Situation (1 031 car.), 6 objectifs, 3 sections HTML (~6,9 Ko), 6 étapes de méthode (sans `methodTitle`), 4 pitfalls, 6 points de synthèse, 6 items `checklist`, 8 `notions`, 6 flashcards.
- **Qualité pédagogique** : Exposé très précis de la structure du Bridge ID 64 bits (4 bits Priority multiple de 4096 + 12 bits Extended System ID VLAN + 48 bits MAC), de la séquence de départage STP (Root Path Cost → Sender BID → Sender Port ID → Receiver Port ID), de la poignée de main RSTP Proposal/Agreement sur liens point-à-point Full-Duplex et de la boîte à outils de protection (BPDU Guard → `err-disabled` ; Root Guard → `root-inconsistent` auto-réversible ; Loop Guard → `loop-inconsistent`).
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 5/8 (62,5 %) strict** (`Q1`, `Q2`, `Q3`, `Q6`, `Q7`).

### Chapitre 2 : Agrégation de Liaisons EtherChannel (LACP & PAgP) & Répartition de Charge (`server/content/b3-reseau-lan/chapitre2.js`, `free: false`)
- **Structure & Contenu** : Situation (1 006 car.), 6 objectifs, 3 sections HTML (~6,3 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Tableaux comparatifs LACP (`active`/`passive`) vs PAgP (`desirable`/`auto`) vs statique (`on`) très clairs, ainsi que les 5 critères de compatibilité stricte des ports membres (vitesse, duplex, mode access/trunk, VLAN natif, liste des VLANs autorisés) et l'explication du hachage déterministe par flux (évitant le réordonnancement TCP et expliquant pourquoi un flux unique ne dépasse jamais la bande passante d'un seul lien physique).
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 5/8 (62,5 %) strict** (`Q1`, `Q2`, `Q5`, `Q6`, `Q8`).

### Chapitre 3 : Protocoles de Redondance de Passerelle FHRP (HSRP, VRRP & GLBP) (`server/content/b3-reseau-lan/chapitre3.js`, `free: false`)
- **Structure & Contenu** : Situation (1 034 car.), 6 objectifs, 3 sections HTML (~6,3 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Excellente comparaison technique HSRP (Cisco, Active/Standby, MAC `0000.0c07.acXX` en v1 / `0000.0c9f.fXXX` en v2, multicast `224.0.0.2`/`224.0.0.102`, préemption désactivée par défaut) vs VRRP (IETF RFC 5798, Master/Backup, MAC `0000.5e00.01XX`, multicast `224.0.0.18`, préemption activée par défaut) vs GLBP (AVG + jusqu'à 4 AVF actifs simultanément avec pondération `weight`).
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 5/8 (62,5 %) strict, 6/8 (75,0 %) ex-aequo** (`Q1`, `Q4`, `Q5`, `Q6`, `Q8` stricts, `Q3` ex-aequo).

### Chapitre 4 : Routage Intra-Domaine OSPFv2 Avancé, Aires Spéciales & Analyse des LSAs (`server/content/b3-reseau-lan/chapitre4.js`, `free: false`)
- **Structure & Contenu** : Situation (1 046 car.), 6 objectifs, 3 sections HTML (~6,8 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Couvre clairement l'ajustement indispensable de `auto-cost reference-bandwidth` pour différencier 100 Mbps, 1 Gbps, 10 Gbps et 100 Gbps, l'élection DR/BDR non préemptive sur segments Broadcast (`224.0.0.5` / `224.0.0.6`), les LSAs de types 1, 2, 3, 4, 5 et 7, et le filtrage des aires Stub, Totally Stubby et NSSA.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 3/8 (37,5 %) strict, 4/8 (50,0 %) ex-aequo**.

### Chapitre 5 : Sécurité de la Couche d’Accès (Port Security, DHCP Snooping & DAI) (`server/content/b3-reseau-lan/chapitre5.js`, `free: false`)
- **Structure & Contenu** : Situation (1 025 car.), 6 objectifs, 3 sections HTML (~6,6 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Explique parfaitement la chaîne de dépendance de sécurité L2 : *DHCP Snooping* construit la *Binding Database* `(MAC, IP, VLAN, Port)` en bloquant les `DHCPOFFER`/`DHCPACK` sur les ports `untrusted`, puis *Dynamic ARP Inspection (DAI)* et *IP Source Guard (IPSG)* s'appuient sur cette base pour rejeter l'ARP Spoofing et l'IP Spoofing.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 5/8 (62,5 %) strict, 6/8 (75,0 %) ex-aequo**.

### Chapitre 6 : Qualité de Service LAN (QoS 802.1p / DSCP) & Protocoles de Découverte (LLDP/CDP) (`server/content/b3-reseau-lan/chapitre6.js`, `free: false`)
- **Structure & Contenu** : Situation (1 064 car.), 6 objectifs, 3 sections HTML (~5,7 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Bonne présentation des seuils temps réel VoIP (latence One-Way $< 150\text{ ms}$, gigue $< 30\text{ ms}$, perte $< 1\%$), de la formule décimale des classes Assured Forwarding ($\text{DSCP}(\text{AF}xy) = 8x + 2y$, ex. $\text{AF41} = 34$, $\text{AF31} = 26$, $\text{EF} = 46$), du *Trust Boundary* sur le commutateur d'accès, de l'ordonnancement LLQ (Strict Priority avec policer anti-famine) vs WRR, et de LLDP (IEEE 802.1AB, LLDP-MED) vs Cisco CDP.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 4/8 (50,0 %) strict, 8/8 (100,0 %) ex-aequo** (`Q2`, `Q4`, `Q5`, `Q6` stricts ; `Q1`, `Q3`, `Q7`, `Q8` ex-aequo en longueur maximale).

---
