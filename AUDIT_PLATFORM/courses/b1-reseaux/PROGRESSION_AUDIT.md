# Audit du cours : `b1-reseaux` — Architecture des réseaux (`B1`) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-reseaux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Chaîne thématique** :
  1. `Chapitre 1` — Fondamentaux et architectures (pourquoi les réseaux, P2P vs client-serveur, PAN/LAN/WLAN/MAN/WAN, évocation SAN).
  2. `Chapitre 2` — Topologies et supports (bus, anneau, étoile, UTP/STP, fibre, Wi-Fi, CPL).
  3. `Chapitre 3` — Modèle OSI (7 couches, équipements L1–L3, méthode de dépannage ascendante).
  4. `Chapitre 4` — Modèle TCP/IP (4 couches, handshake SYN / SYN-ACK / ACK, TCP vs UDP, full-duplex / CSMA/CD).
  5. `Chapitre 5` — Adressage réseau (MAC 48 bits, OUI/MA-L, IPv4 32 bits vs IPv6 128 bits, ARP, masque, classes A–E).
  6. `Chapitre 6` — Sous-réseautage (emprunt de bits sur `/24`, calcul de sous-réseaux et d'hôtes, VLSM, CIDR, RFC 3021 `/31`).

- **Transitions et ruptures identifiées** :
  - **Rupture Ch1 → Examen blanc 1** : Le Chapitre 1 enseigne explicitement qu'il n'existe pas de seuil universel pour le poste-à-poste (`chapitres-1-3.js:69-70`), mais l'Examen blanc 1 (`pages.js:384`) réintroduit un seuil normatif rigide (*« dès une dizaine de postes la gestion décentralisée devient chaotique et non sécurisée »*).
  - **Rupture Ch5/Ch6 → Arithmétique binaire et masques** : Le Chapitre 5 mentionne les octets et le masque `255.255.255.0` sans décomposition binaire des octets `128, 192, 224, 240, 248, 252`. Le Chapitre 6 passe directement aux emprunts de bits (`2^emprunt`, `2^h - 2`), mais ni Ch5 ni Ch6 n'enseigne comment calculer concrètement l'adresse réseau, l'adresse de broadcast ou la plage d'hôtes d'un sous-réseau.
  - **Rupture Ch6 → Examen blanc 2** : Ch6 enseigne l'exception `/31` (RFC 3021, `chapitres-4-6.js:338-341`), tandis que l'Examen blanc 2 Ex. 4 (`pages.js:426`, `simulateur-examen.html:114`) affirme que `/30` est *« le plus petit bloc »* utilisable sans nuance.
  - **Rupture Ch1–Ch6 → `exercices/exercices.html` (`pages.js:495-573`)** : La page d'exercices supplémentaires décroche totalement du programme réel des 6 chapitres en exigeant des notions absentes du cours (PDU exactes Bit/Trame/Paquet/Segment/Données, RFC 1918, NAT/PAT, adresse réseau/broadcast, Spanning Tree Protocol, modèle hiérarchique 3 tiers Cœur/Distribution/Accès).

---
