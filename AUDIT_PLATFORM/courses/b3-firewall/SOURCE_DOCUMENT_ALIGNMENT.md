# Audit du cours : `b3-firewall` — Firewall & Sécurité Réseau B3 (B3) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-firewall`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
Trois fichiers PDF figurent dans `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/firwall/` (Enseignant : **AGOUTOCO-POKO Caleb Benaja**, classe L3-ASI, année 2025/2026) :
1. **`Support de cours Module 1 .pdf` (331 739 octets, 154 lignes non vides)** :
   - Couvre : 1. Définition et rôle des Firewalls (5 fonctions), 2. Historique et évolution en 4 générations (1ère gén. filtrage de paquets Cisco ACL/iptables ; 2ème gén. Stateful Cisco PIX/CheckPoint ; 3ème gén. Applicatifs & UTM ; 4ème gén. NGFW Palo Alto/Firepower/FortiGate), 3. Pourquoi utiliser un Firewall, 4. Différences entre Firewalls et IDS/IPS/Antivirus/Proxy/VPN, TP 1 (Déploiement pfSense : WAN/LAN, blocage Facebook/YouTube, portail captif) et TP 2 (Configuration Linux `iptables` : politique `DROP` par défaut, autorisation SSH 22 et HTTP 80, trafic `ESTABLISHED,RELATED`, sauvegarde).
   - **Alignement** : Intégralement couvert et approfondi aux Chapitres 1, 2 et 6 (le TP 1 pfSense étant intelligemment articulé avec le cours dédié `/b3-pfsense/`).
2. **`Support de cours Module 2 .pdf` (4 065 380 octets)** :
   - **FICHIER ARCHIVE 100 % CORROMPU** : L'analyse binaire révèle que les **4 065 380 octets du fichier sont exclusivement des octets nuls (`0x00`)** (`non_zero_bytes = 0`, `file -b` retourne `data`, `pdftotext` échoue avec `Syntax Error: Couldn't find trailer dictionary`).
   - L'auteur du cours en ligne a pallié cette corruption en reconstruisant les chapitres d'architecture périmétrique, de suivi d'état Conntrack et de DMZ (Ch.2 et Ch.4) à partir des standards RFC 793 / RFC 1918 et du TP 2 du Module 3.
3. **`Support de cours Module 3 .pdf` (4 010 463 octets, 8 pages, 127 lignes non vides)** :
   - Couvre : Module 3 « Règles et Stratégies de Filtrage des Firewalls » : 1. ACLs (exemple Cisco `access-list 100 permit tcp any host 192.168.1.10 eq 80`) et Policy-Based Filtering, 2. Filtrage IP/Ports (`iptables`), 3. Filtrage applicatif L7 et HTTPS/SSL Inspection, 4. Deep Packet Inspection (DPI), 5. Gestion des logs (`iptables -j LOG`), TP 1 (Sécurisation réseau d'entreprise : SSH/HTTP/HTTPS, blocage `203.0.113.50`, blocage réseaux sociaux, logs SSH), TP 2 (Mise en place d'une DMZ sécurisée : Web/FTP en DMZ, interdiction `DMZ -> LAN`), TP 3 (Protection DoS/DDoS : limite de connexions sur port 80, blocage à plus de 10 requêtes en 5 s).
   - **Alignement** : Tous les concepts et les 3 TP du Module 3 (y compris l'adresse IP `203.0.113.50` dans `fw3-c6-e3`, la règle `DMZ -> LAN` dans `fw3-c1-e2`/`fw3-c4-e1`, le filtrage réseaux sociaux dans `fw3-c5-e1` et la fenêtre glissante de 5 secondes dans `fw3-c5-e2`) sont fidèlement transposés dans les chapitres 3 à 6 et les exercices !

---
