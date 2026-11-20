# Audit Pédagogique, Exercices et Alignement : `b3-reseau-lan` (Réseau LAN Avancé B3) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-reseau-lan`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## 6. SOURCE_DOCUMENT_ALIGNMENT
- **Support brut inspecté dans `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Reseau_Lan/`** :
  - `CDP_COURS Réseaux Informatiques  Réseaux LAN-WAN et Interconnexion.pptx` (23 831 245 octets, **86 diapositives**, auteur : **Essowaba AHOU**, *Collège de Paris — IT Licence Semestre 5 et 6*).
- **Analyse détaillée des 86 diapositives du support original** :
  - **Diapo 5 (`PLAN DE PRESENTATION DU COURS : CCNA1`)** :
    - **Chapitre I (Diapos 6 à 49) : Généralités sur les réseaux informatiques & Modèles TCP/IP et OSI** — historique (Télégraphe de Claude Chappe, Télégraphe de Morse, Téléphone de Bell, ARPANET), définition d'un réseau, équipements (périphérique terminal, routeur, switch L2, switch L3, ponts, répéteurs, pare-feu, IDS/IPS), modèles TCP/IP (4 couches) et OSI (7 couches).
    - **Chapitre II (Diapos 50 à 71) : Réseaux Locaux (LAN)** — définition et rôle d'un LAN, panorama des protocoles LAN en 1 diapo chacun : Ethernet (IEEE 802.3, diapo 55), Wi-Fi (IEEE 802.11, diapo 56), ARP (diapo 57), Spanning Tree Protocol STP (IEEE 802.1D, diapo 58), DHCP (diapo 59), VLAN (IEEE 802.1Q, diapo 60), SNMP (diapo 61), IPv4/IPv6 (diapo 62), FTP (diapo 63), NTP (diapo 64), puis **Architectures LAN : SOHO (diapos 66-68), 2-Tier (diapos 69-70) et 3-Tier (diapo 71)**.
    - **Chapitre III (Diapos 72 à 86) : Réseaux Étendus (WAN) — Metro Ethernet** — concept d'**Ethernet Métropolitain (Metro Ethernet)** du client jusqu'au fournisseur de services, conception physique et topologie (routeurs clients raccordés au réseau du fournisseur), normes optiques des liens d'accès (**`100BASE-LX10` : 100 Mbps / 10 km ; `1000BASE-LX` : 1 Gbps / 5 km ; `1000BASE-ZX` : 1 Gbps / 70 km ; `10GBASE-LR` / `10GBASE-ER`**, diapo 77), et les **3 services MEF Metro Ethernet et leurs topologies** (diapos 78-86) :
      1. **Service de ligne Ethernet (Point-à-Point) / `E-Line`** (diapos 79-82).
      2. **Service LAN Ethernet (Maillage complet / Multipoint-à-Multipoint) / `E-LAN`** (diapos 83-84).
      3. **Service d'arborescence Ethernet (Hub and Spoke / Point-à-Multipoint) / `E-Tree`** (diapos 85-86).
- **Verdict d'alignement avec le support source** :
  - **Rehaussement massif du niveau technique** : Les chapitres I et II du PPTX d'origine étaient en réalité un rappel de niveau B1/CCNA1 (télégraphe de Chappe, modèle OSI, définition d'un switch). La plateforme a eu raison d'élever le cours au niveau B3 (STP avancé, EtherChannel, FHRP, OSPF multi-aires, sécurité L2, QoS).
  - **Omission critique du Chapitre III du support enseignant (WAN Metro Ethernet)** : Toute la partie véritablement spécifique du support d'Essowaba AHOU (diapos 72 à 86 sur le **Metro Ethernet WAN : normes fibres `100BASE-LX10`/`1000BASE-LX`, services `E-Line`, `E-LAN` et `E-Tree` Hub-and-Spoke**, ainsi que la distinction des architectures **SOHO / 2-Tier / 3-Tier** des diapos 65-71) est **totalement absente** des 6 chapitres de `b3-reseau-lan`. Un étudiant interrogé à l'examen du Collège de Paris sur `E-Line` vs `E-LAN` vs `E-Tree` ou sur `100BASE-LX10` ne trouvera aucune mention de ces notions dans le cours en ligne.

---
