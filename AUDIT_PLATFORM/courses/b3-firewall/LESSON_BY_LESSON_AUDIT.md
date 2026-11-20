# Audit du cours : `b3-firewall` — Firewall & Sécurité Réseau B3 (B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-firewall`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Fondements, Évolution des Pare-feux & Filtrage Sans État (Stateless) (`server/content/b3-firewall/chapitre1.js`, 279 lignes)
- **Structure** : 6 objectifs, 4 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Clarifie d'emblée la complémentarité avec `b3-pfsense`, formalise la matrice de flux inter-zones et montre pourquoi un filtre stateless autorisant les paquets retour `TCP/1024-65535` ouvre une brèche béante aux paquets `ACK` forgés.
- **Audit QCM Ch.1** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)** strict et ex-aequo.
- **Audit KaTeX / Mastery** : 0 collision `$ ... $` ; 0 corruption regex `mastery`.

### Chapitre 2 — Filtrage Dynamique avec Suivi d’État (Stateful Inspection) & Table Conntrack (`server/content/b3-firewall/chapitre2.js`, 251 lignes)
- **Structure** : 6 objectifs, 3 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Analyse détaillée d'une entrée réelle `/proc/net/nf_conntrack`, calcul de l'empreinte RAM de la table d'états et justification de l'ordre canonique des règles (`ESTABLISHED,RELATED` en tête, suivi de `INVALID -> DROP`, puis ouverture sélective des `NEW`).
- **Audit QCM Ch.2** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

### Chapitre 3 — Politiques de Sécurité, Listes de Contrôle d’Accès (ACL) & NAT (`server/content/b3-firewall/chapitre3.js`, 247 lignes)
- **Structure** : 6 objectifs, 3 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Formalise très clairement l'inclusion d'ensembles menant au masquage de règle ($R_1$ englobe $R_2$ avec action contradictoire) ou à la redondance ($R_1$ englobe $R_2$ avec même action), ainsi que l'enchaînement `DNAT` (`PREROUTING`) + `FORWARD` et `SNAT` (`POSTROUTING`).
- **Audit QCM Ch.3** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.
- **Audit KaTeX / Mastery** : 13 formules `$R_1$`, `$R_2$` propres ; 0 corruption regex `mastery`.

### Chapitre 4 — Architectures Réseau Sécurisées, Zone Démilitarisée (DMZ) & Bastions (`server/content/b3-firewall/chapitre4.js`, 255 lignes)
- **Structure** : 6 objectifs, 3 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Compare avec précision les architectures *Dual-Homed*, *Triple-Homed* (SPOF sur le pare-feu unique à 3 pattes) et *Back-to-Back* hétérogène (2 constructeurs distincts pour éliminer toute vulnérabilité 0-day commune).
- **Audit QCM Ch.4** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

### Chapitre 5 — Filtrage Applicatif L7, UTM & Pare-feux Nouvelle Génération (NGFW) (`server/content/b3-firewall/chapitre5.js`, 254 lignes)
- **Structure** : 6 objectifs, 3 sections, 6 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Explique finement la différence entre le filtrage par extension `SNI` en clair dans le `Client Hello` TLS (sans déchiffrement) et l'inspection SSL/TLS complète (*SSL/TLS Decryption* par proxy AC d'entreprise), tout en abordant l'évolution ECH (*Encrypted Client Hello*).
- **Audit QCM Ch.5** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

### Chapitre 6 — Déploiement Linux Netfilter (iptables / nftables), Logs & Intégration SIEM (`server/content/b3-firewall/chapitre6.js`, 253 lignes)
- **Structure** : 6 objectifs, 3 sections, 7 étapes méthodologiques, 4 pièges, 6 flashcards, 8 questions QCM, 3 paliers `mastery`.
- **Qualité pédagogique** : Tableau comparatif rigoureux entre la syntaxe historique `iptables` et la syntaxe moderne unifiée `nftables` (famille `inet` IPv4/IPv6, ensembles dynamiques `@blocklist`), décodage des champs de journaux Netfilter (`IN=`, `OUT=`, `SRC=`, `DST=`, `PROTO=`, `SPT=`, `DPT=`) et intégration `Fail2ban` (`findtime`, `maxretry`, `bantime`).
- **Audit QCM Ch.6** : 8 questions (`dist=[2, 2, 2, 2]`), biais de longueur **0/8 (0,0 %)**.

---
