# Audit du cours : `b1-ccna1` — CCNA 1 (`B1`) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-ccna1`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Généralités et composantes des réseaux (`chapitre1.html`, `chapitres-1-3.js:23-186`)
- **A. Intro** : Présentation claire du besoin de relier des équipements.
- **B. Explication** : Couverture nette des équipements (switch L2/L3, routeur, pont, concentrateur, pare-feu, IDS vs IPS), câbles cuivre UTP/STP/FTP et catégories (5, 5e, 6 jusqu'à `55 m` en 10GBASE-T, 6a `100 m`), et fibre (cycle électrique → laser → cellule photoélectrique, atténuation minimale à `1550 nm`). **Manque vs source** : omet l'architecture Wi-Fi (AP autonome vs léger / WLC) et les sous-types multimode/monomode du PDF.
- **C. Exemples** : Pertinents pour le choix de catégorie et IDS/IPS.
- **D. Mémorisation** : Méthode *"identifier un équipement en trois gestes"* et cartes cohérentes.
- **E. Vérification / QCM** : 8 QCM justes et clairs. Note : Ch1 est suivi d'un exercice (`cc-c1-e2`) qui anticipe sur Ch3 (`MDI`/`MDI-X`).

### Chapitre 2 — Les modèles TCP/IP et OSI (`chapitre2.html`, `chapitres-1-3.js:188-313`)
- **A. Intro** : Justification pertinente des modèles en couches.
- **B. Explication** : Évolution TCP/IP 4 → 5 couches et correspondance avec les 7 couches OSI et les PDU (bits, trame, paquet, segment, données). **Contradiction terminologique** : `chapitres-1-3.js:214` appelle la L3 du TCP/IP 5 couches `"réseau"` alors que le cours source (`PDF` p. 46, `PPTX` slide 44), `cc-c2-e1` (`Q2`) et `cc-c2-e3` utilisent `"internet"`.
- **C. Exemples** : Tableau/immeuble des couches lisible.
- **D. Mémorisation** : Mnémo et flashcards claires.
- **E. Vérification / QCM** : 8 QCM exacts.

### Chapitre 3 — Les réseaux locaux Ethernet (`chapitre3.html`, `chapitres-1-3.js:315-447`)
- **A. Intro** : Distinction SOHO (boîtier tout-en-un) vs LAN d'entreprise.
- **B. Explication** : Normes 802.3 vs 802.11, brochage 10/100BASE-TX (`1-2` / `3-6`), MDI vs MDI-X, Auto-MDIX, 1000BASE-T sur 4 paires, format complet de la trame 802.3 (préambule 7, SFD 1, MAC dest/src 6+6, Type 2, données 46–1500, FCS 4), apprentissage dynamique Catalyst 2960 et full-duplex. **Omission** : le terme **« domaine de collision »** n'est pas expliqué ici alors qu'il est évalué dans `cc-c3-e3`.
- **C. Exemples** : Table MAC 2960 et champs de la trame très clairs.
- **D. Mémorisation** : Méthode *"dérouler une trame en trois gestes"* bien construite.
- **E. Vérification / QCM** : 8 QCM justes (y compris Q4 qui précise explicitement *"entre deux interfaces de commutateur MDI-X"*).

### Chapitre 4 — Fondamentaux des WAN et du routage IP (`chapitre4.html`, `chapitres-4-6.js:25-163`)
- **A. Intro** : Passage du LAN local à l'interconnexion WAN et au niveau réseau.
- **B. Explication** : Lignes louées HDLC/PPP, WAN Ethernet (EoMPLS), en-tête IPv4 (20 à 60 octets, TTL, checksum), 4 étapes du routage interne (FCS → table de routage → nouvel en-tête/TTL → réencapsulation), logique de l'hôte (local vs passerelle par défaut), ARP, métrique. **Manque pédagogique** : survole les sous-réseaux avec un simple `/24` sans enseigner le calcul binaire ni les préfixes `/25.. /32`, mettant l'élève en échec sur `cc-c4-e1`. **Coquille grave dans le texte du chapitre** (`chapitres-4-6.js:109`, `chapitre4.html`) : *"le vieux **cabeau** de liaison doit partir"* (faute de frappe pour *en-tête* ou *câble* / *cadeau*).
- **C. Exemples** : Routage étape par étape bien décomposé.
- **D. Mémorisation** : Méthode *"suivre un paquet en trois gestes"* claire.
- **E. Vérification / QCM** : 8 QCM justes.

### Chapitre 5 — L'interface en ligne de commande (`chapitre5.html`, `chapitres-4-6.js:165-296`)
- **A. Intro** : Découverte de Cisco IOS.
- **B. Explication** : Modes d'accès (console, Telnet en clair, SSH), hiérarchie User `>` / Privileged `#` / Global Config `(config)#`, mémoires (RAM `running-config`, NVRAM `startup-config`, Flash IOS, ROM bootstrap), commandes `show`, `copy running-config startup-config`, `erase startup-config` + `reload`. **Manque vs source** : ne montre pas les paramètres série PuTTY (`9600-8N1`) ni l'aide interactive `?` / complétion Tab / `hostname` du PDF pp. 108–119.
- **C. Exemples** : Exemples concrets `reload` refusé en User EXEC.
- **D. Mémorisation** : Méthode *"prendre la main sur un commutateur en trois gestes"* claire.
- **E. Vérification / QCM** : 8 QCM justes.

### Chapitre 6 — Configuration de base du commutateur (`chapitre6.html`, `chapitres-4-6.js:298-432`)
- **A. Intro** : Mise en sécurité et administration distante d'un Catalyst neuf.
- **B. Explication** : Mot de passe console, `enable secret`, `line vty 0 15`, `username ... secret` + `login local`, génération SSH (`hostname`, `ip domain-name`, `crypto key generate rsa` ≥ 2048 bits), SVI (`interface vlan 1`, `ip address`, `no shutdown`), `ip default-gateway`, `logging synchronous`, `exec-timeout`, `no ip domain-lookup`. **Coquille mixte fr/en** (`chapitres-4-6.js:429`) : `"exec-timeout minutes seconds"`.
- **C. Exemples** : Blocs CLI IOS propres et conformes IOS XE 17.10.
- **D. Mémorisation** : Méthode *"sécuriser et connecter un switch en trois gestes"* bien ordonnée.
- **E. Vérification / QCM** : 8 QCM justes. **En revanche**, les 3 exercices (`cc-c6-e1..e3`) ne font pratiquer aucune commande réelle !

### Pages transversales (`index.html`, `sommaire.html`, `atelier.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`)
- **`index.html` & `sommaire.html`** : `b1-ccna1.js:11-12,46` annonce *"Six chapitres qui s'exercent tous en Bash"* et *"scriptée en Bash et réellement exécutée"*, `pages.js:116` *"Scripts gradués"*.
- **`atelier.html` (`pages.js:146-215`, `b1-ccna1/atelier.html`)** : Même défaut que `b1-reseaux` : configure `analyse` mais demande `Ctrl + Entrée`, *"Trois lignes attendues : déplie Entrée du programme et saisis-les"*, `3\npc-switch droit...`, *"Case incomplet"* et *"service d'exécution isolé"*.
- **`simulateur-examen.html` (`pages.js:397-510`)** : 2 examens blancs cohérents avec les chapitres + 10 QCM `mastery` sans bug de parsing `qcm.js` (0 option cassée).
- **`exercices/exercices.html` (`pages.js:521-590`)** : Hors programme étendu (voir `PED-C02-05`).

---
