# Audit Pédagogique, Exercices et Alignement : `b3-pfsense` (pfSense & Routage B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-pfsense`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT

### Chapitre 1 : Architecture pfSense, Moteur BSD Packet Filter & Déploiement Réseau (`server/content/b3-pfsense/chapitre1.js`, `free: true`)
- **Structure & Contenu** : Situation (1 018 car.), 6 objectifs, 5 sections HTML (~9,5 Ko), 6 étapes de méthode, 4 erreurs classiques, 6 points de synthèse, 6 items `checklist`, 9 `notions`, 8 flashcards.
- **Qualité pédagogique** : Excellente précision technique sur la séparation entre la configuration centralisée `/cf/conf/config.xml` et les règles compilées dans `/tmp/rules.debug` chargées via `pfctl`, ainsi que sur le DNS Resolver Unbound (résolution récursive racine + DNSSEC) vs DNS Forwarder. Les cas particuliers CIDR (`/31` RFC 3021 point-à-point avec 2 hôtes et `/32` loopback avec 1 hôte) sont clairement formalisés.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 3/8 (37,5 %) strict, 4/8 (50,0 %) ex-aequo** (`Q4` 167 car., `Q5` 83 car., `Q7` 103 car., `Q2` ex-aequo 19 car.).

### Chapitre 2 : Règles de Pare-Feu, Aliases, États de Connexion (Stateful) & Limiteurs (`server/content/b3-pfsense/chapitre2.js`, `free: false`)
- **Structure & Contenu** : Situation (914 car.), 6 objectifs, 3 sections HTML (~6,4 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Explique très bien pourquoi pfSense fonctionne en *First-Match Wins* (ajout implicite du mot-clé `quick` par la WebGUI, contrairement au comportement *Last-Match Wins* de `pf` natif OpenBSD, sauf pour les *Floating Rules* sans `quick`), et pourquoi les règles s'évaluent en entrée (`Ingress`) sur l'interface d'origine du flux.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 3/8 (37,5 %) strict** (`Q2`, `Q3`, `Q5`).

### Chapitre 3 : Translation d’Adresses (NAT), Redirections & Routage Multi-WAN (`server/content/b3-pfsense/chapitre3.js`, `free: false`)
- **Structure & Contenu** : Situation (952 car.), 6 objectifs, 3 sections HTML (~6,1 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Très clair sur l'ordre de traitement `pf` (DNAT avant filtrage en entrée, SNAT/Outbound NAT en sortie), les 4 modes d'Outbound NAT, le *NAT Reflection* (Split DNS recommandé en production) et la logique des *Tiers* dans les Gateway Groups Multi-WAN (même Tier = Load Balancing ; Tiers distincts = Failover).
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 5/8 (62,5 %) strict, 6/8 (75,0 %) ex-aequo** (`Q2`, `Q3`, `Q5`, `Q7`, `Q8` stricts, `Q6` ex-aequo).

### Chapitre 4 : Segmentation Réseau : VLANs 802.1Q & DMZ Sécurisée (`server/content/b3-pfsense/chapitre4.js`, `free: false`)
- **Structure & Contenu** : Situation (949 car.), 6 objectifs, 3 sections HTML (~6,0 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Bonne explication du nommage FreeBSD des sous-interfaces VLAN (`em0.10`, `igb1.20`), de la matrice de flux asymétrique LAN → DMZ (état stateful permettant le retour sans autoriser la DMZ à initier vers le LAN), et du mécanisme de Double Tagging 802.1Q sur le VLAN natif.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 5/8 (62,5 %) strict** (`Q2`, `Q5`, `Q6`, `Q7`, `Q8`).

### Chapitre 5 : Tunnels VPN Sécurisés : OpenVPN (SSL/TLS) & IPsec Site-à-Site (`server/content/b3-pfsense/chapitre5.js`, `free: false`)
- **Structure & Contenu** : Situation (971 car.), 6 objectifs, 3 sections HTML (~6,4 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Compare avec rigueur OpenVPN (PKI interne X.509, `tls-crypt`, CRL) et IPsec IKEv2 (Phase 1 SA de contrôle / Phase 2 Child SA ESP, chiffrement AEAD `AES-256-GCM`, numérotation non monotone des groupes Diffie-Hellman IANA : Groupe 14 = MODP 2048, Groupe 19 = ECP-256, Groupe 20 = ECP-384, Groupe 22 = MODP 1024 déprécié).
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 3/8 (37,5 %) strict, 5/8 (62,5 %) ex-aequo**.

### Chapitre 6 : Haute Disponibilité (CARP/pfsync) & Détection d’Intrusion (Snort/Suricata) (`server/content/b3-pfsense/chapitre6.js`, `free: false`)
- **Structure & Contenu** : Situation (998 car.), 6 objectifs, 3 sections HTML (~6,3 Ko), 6 étapes de méthode, 4 pitfalls, 6 flashcards.
- **Qualité pédagogique** : Explique précisément la formule de fréquence d'annonce CARP ($\text{intervalle} = \text{advbase} + \text{advskew}/256$), le rôle du lien dédié `pfsync` (réplication de la table d'états) vs `XMLRPC Sync` (réplication de `config.xml`), et le mode de blocage Legacy (`snort2c`) vs Inline IPS Netmap sous Suricata.
- **Audit QCM (8 questions)** : Distribution `[2, 2, 2, 2]`. **Biais de longueur : 4/8 (50,0 %) strict, 5/8 (62,5 %) ex-aequo**.

---
