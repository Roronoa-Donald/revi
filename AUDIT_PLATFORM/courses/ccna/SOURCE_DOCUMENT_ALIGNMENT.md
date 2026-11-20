# Audit du cours : `ccna` — CCNA Réseau B2 — Architecture, Adressage IPv4, Commutation & Routage (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `ccna`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
- **Aucun support de cours brut dans `proba_archives_raw/`** : Le cours cite les guides officiels Cisco Press CCNA 200-301 (Wendell Odom), les RFC 791/1918/3021 et les standards IEEE 802.1D/802.1w/802.1Q.
- **Comparaison avec l'épreuve officielle B2 (`epreuves/Recueil_Epreuves_2024_2025.pdf`, p. 6-7, L291-425)** :
  - L'examen officiel **RESEAU INFORMATIQUE (CCNA 2)** (Collège de Paris Supérieur, Mardi 11 Février 2025, filières B2-A-IT et B2-B-IT, durée 2h) comporte :
    - **10 questions QCM (10 pts)** : (1) 7 couches du modèle OSI, (2) rôle principal des VLANs (isolation du trafic pour sécurité/performance), (3) couche réseau responsable du routage, (4) protocole d'attribution dynamique d'adresses IP (**DHCP**), (5) acronyme VLAN, (6) 254 hôtes en classe C, (7) protocole ARP (IP → MAC), (8) routage statique et dynamique (à noter que dans le sujet original, les options A et D sont identiques), (9) IPv6 sur 128 bits, (10) adresse privée.
    - **4 questions ouvertes (10 pts)** : (1) classes d'adresses IPv4 et ce qui les distingue (2 pts) ; (2) particularité des adresses IPv4 privées et leurs intervalles RFC 1918 (2 pts) ; (3) nombre maximal d'hôtes et adresse de diffusion pour `192.168.10.0 / 255.255.255.0` (2 pts) ; (4) subdivision du réseau `192.168.10.0/24` en **4 sous-réseaux** avec calculs détaillés, nombre maximal d'hôtes et nouveau masque (4 pts).
  - **Constat d'alignement** : Le cours `ccna` et ses exercices du Chapitre 1, 2 et 6 préparent parfaitement à 19 points sur 20 de cet examen officiel. Seule la question QCM 4 sur **DHCP** (et la mention d'**IPv6** en QCM 9) ne fait l'objet d'aucune section dédiée dans le cours `ccna` B2.
