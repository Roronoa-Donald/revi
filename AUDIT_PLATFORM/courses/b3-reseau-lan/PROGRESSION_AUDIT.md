# Audit Pédagogique, Exercices et Alignement : `b3-reseau-lan` (Réseau LAN Avancé B3) — Audit de la Progression Pédagogique
> **Navigation Cours `b3-reseau-lan`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 2. PROGRESSION_AUDIT
- **Continuité B1 → B2 → B3 (`b1-reseaux` / `b1-ccna1` → `ccna` B2 → `b3-reseau-lan`)** :
  - En B1 (`b1-reseaux`, `b1-ccna1`), l'étudiant apprend les modèles OSI/TCP-IP, l'adressage IPv4/IPv6, le sous-réseautage VLSM, Ethernet et la configuration initiale Cisco IOS.
  - En B2 (`ccna`), il aborde les VLANs 802.1Q, le routage inter-VLAN (Router-on-a-Stick / SVI L3), les bases de STP 802.1D, OSPF mono-aire (Aire 0), le NAT/PAT et les ACLs.
  - En B3 (`b3-reseau-lan`), la montée en compétence vers l'architecture de campus résiliente (niveau CCNP Enterprise) est très bien calibrée :
    - **STP → RSTP/MSTP & Protections** : passe de l'arbre couvrant de base à la synchronisation active *Proposal/Agreement* RSTP 802.1w, aux instances MSTP 802.1s et au durcissement BPDU Guard / Root Guard / Loop Guard (Ch.1).
    - **Liaisons redondantes → EtherChannel** : agrégation L2/L3 LACP 802.3ad vs PAgP et algorithmes de hachage XOR (Ch.2).
    - **Passerelle statique → FHRP** : HSRP v1/v2, VRRP v2/v3 (RFC 5798), Object Tracking IP SLA et GLBP actif/actif (Ch.3).
    - **OSPF mono-aire → OSPF multi-aires avancé** : LSAs de types 1 à 7 et aires spéciales (Stub, Totally Stubby, NSSA) (Ch.4).
    - **Sécurité périmétrique → Sécurité de couche 2 (Access Layer)** : Port Security (`protect`/`restrict`/`shutdown`), DHCP Snooping, Dynamic ARP Inspection (DAI) et IP Source Guard (Ch.5).
    - **Trafic Best-Effort → QoS & Découverte** : CoS 802.1p, DSCP DiffServ (EF, AFxy), Trust Boundary, ordonnancement LLQ/Strict Priority vs WRR, WRED et LLDP 802.1AB / CDP (Ch.6).
- **Manque d'encadré explicite de liaison spiralaire** : Contrairement à `b3-sql` ou `b3-pfsense`, le Chapitre 1 de `b3-reseau-lan` ne comporte pas d'encadré introductif situant explicitement le cours par rapport à `b1-ccna1` et `ccna` (B2).

---
