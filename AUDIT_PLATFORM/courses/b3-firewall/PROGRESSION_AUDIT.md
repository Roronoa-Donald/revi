# Audit du cours : `b3-firewall` — Firewall & Sécurité Réseau B3 (B3) — Audit de la Progression Pédagogique
> **Navigation Cours `b3-firewall`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT
- **Continuité B1 (`b1-reseaux`, `b1-ccna1`, `b1-cyber`) → B2 (`ccna`, `linux`, `Cyber securite B2`) → B3 (`b3-firewall` & `b3-pfsense`)** :
  - En B1/B2, l'étudiant a étudié l'adressage IPv4, le modèle OSI/TCP-IP, les ACL Cisco de base et une première introduction au filtrage `iptables` (Ch.3 de `Cyber securite B2`).
  - En B3, le cours `b3-firewall` approfondit l'ingénierie des pare-feux sur 6 chapitres progressifs et évite tout doublon avec `b3-pfsense` :
    - Ch.1 : Positionnement `b3-firewall` vs `b3-pfsense`, cartographie des zones de confiance (WAN, DMZ, LAN, MGMT), évolution à travers les 4 générations de pare-feux (Stateless L3/L4, Stateful RFC 793, UTM L7, NGFW App-ID/User-ID) et vulnérabilité du filtrage stateless aux balayages ACK.
    - Ch.2 : Inspection dynamique à état (*Stateful Packet Inspection*), table `nf_conntrack` du noyau Linux, transitions entre les états `NEW`, `ESTABLISHED`, `RELATED` et `INVALID`, dimensionnement mémoire/timeouts pour prévenir l'épuisement de table lors de SYN floods, et détection des scans furtifs (Xmas `FIN,PSH,URG`, Null, FIN, anomalie `SYN+FIN`).
    - Ch.3 : Ordonnancement séquentiel *First-Match-Wins* et politique implicite *Default DROP*, formalisation mathématique des anomalies de règles (*Rule Shadowing* et redondance), et translation d'adresses (`SNAT`/`MASQUERADE` sortant, `DNAT` Port Forwarding entrant vers la DMZ, PAT).
    - Ch.4 : Topologies d'isolation périmétrique (*Dual-Homed*, *Triple-Homed / Screened Subnet*, *Back-to-Back* homogène et hétérogène multi-constructeurs), règle d'or d'étanchéité de la DMZ (interdiction absolue d'initiation `DMZ -> LAN`), et architecture de Bastion SSH (*Jump Host*) avec MFA.
    - Ch.5 : Filtrage applicatif L7 et NGFW, inspection non-intrusive du champ `SNI` (*Server Name Indication*) du TLS `Client Hello`, limitation de débit (*Rate Limiting*) par fenêtre glissante anti-DoS, et *Deep Packet Inspection* (DPI) contre les charges SQLi, XSS et *Path Traversal*.
    - Ch.6 : Architecture des hooks noyau Linux Netfilter (`PREROUTING`, `INPUT`, `FORWARD`, `OUTPUT`, `POSTROUTING`), traduction comparée `iptables` vs `nftables` moderne, agrégation statistique des journaux Syslog et bannissement dynamique automatisé (`Fail2ban` / `nft add element` / SIEM).
- **Contrôle d'accès (`free`)** : `free: true` sur Ch.1 (`chapitre1.js:14`), `free: false` explicite sur Ch.2 à Ch.6.

---
