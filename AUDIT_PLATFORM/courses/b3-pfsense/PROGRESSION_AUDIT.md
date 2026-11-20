# Audit Pédagogique, Exercices et Alignement : `b3-pfsense` (pfSense & Routage B3) — Audit de la Progression Pédagogique
> **Navigation Cours `b3-pfsense`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 2. PROGRESSION_AUDIT
- **Continuité B1 → B2 → B3 et articulation avec `b3-firewall`** :
  - En B1 (`b1-reseaux`, `b1-ccna1`, `b1-cyber`), l'apprenant acquiert l'adressage IPv4/CIDR, le routage statique, les ACL standards/étendues et les bases de la segmentation VLAN.
  - En B2 (`ccna`, `linux`, `Cyber securite B2`), il étudie le routage inter-VLAN, le NAT/PAT Cisco et le filtrage Linux (`iptables`/`nftables`).
  - En B3, la plateforme propose deux cours complémentaires : `b3-firewall` (Architecture de sécurité multi-zones, doctrines Zero Trust, DMZ, WAF, IDS/IPS) et `b3-pfsense`.
  - **Point fort** : Dès l'ouverture du Chapitre 1 (`server/content/b3-pfsense/chapitre1.js:27-35`), un encadré technique explicite l'articulation entre `b3-pfsense` (implémentation concrète sur appliance FreeBSD/pfSense : interfaces WAN/LAN/OPT, Unbound, syntaxe `pf.conf`, Gateway Groups Multi-WAN, CARP/pfsync) et `b3-firewall` (gouvernance et architecture périmétrique multi-zones).
- **Progressivité intra-cours** :
  - La progression des 6 chapitres suit exactement le cycle de déploiement réel d'un cluster pfSense en production :
    1. Architecture FreeBSD `pf`, interfaces WAN/LAN/OPT, adressage CIDR, DHCP & DNS Unbound.
    2. Filtrage stateful (`First-Match Wins` via `quick` implicite), Aliases, tables Radix `pf` et limiteurs Dummynet.
    3. Translation d'adresses (Port Forwarding DNAT, 1:1 NAT, Outbound NAT automatique/hybride/VIP) et routage Multi-WAN (Gateway Groups, Tiers, Failover/Load Balancing).
    4. Segmentation VLAN 802.1Q (`parent.tag`), isolation DMZ et prévention du VLAN Hopping (Double Tagging).
    5. Tunnels VPN : OpenVPN (PKI X.509, CRL) et IPsec IKEv2 Site-à-Site (suites AEAD AES-GCM, groupes DH IANA, Split vs Full Tunneling).
    6. Haute disponibilité CARP (`VHID`, calcul `advbase + advskew/256`), réplication d'états `pfsync`, synchronisation `XMLRPC` et IDS/IPS Snort/Suricata (`snort2c`).

---
