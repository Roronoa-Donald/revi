# Audit du cours : `b1-ccna1` — CCNA 1 (`B1`) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-ccna1`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Chaîne thématique** :
  1. `Chapitre 1` — Généralités et composantes des réseaux (terminaux, routeurs, switches L2/L3, ponts, hubs, pare-feu, IDS/IPS, paires torsadées UTP/STP/FTP et catégories Cat5–Cat6a, fibre optique).
  2. `Chapitre 2` — Les modèles TCP/IP (4 puis 5 couches) et OSI (7 couches).
  3. `Chapitre 3` — Les réseaux locaux Ethernet (SOHO vs entreprise, 802.3 vs 802.11, brochage MDI/MDI-X/Auto-MDIX, trame 802.3, table MAC 2960, full-duplex).
  4. `Chapitre 4` — Fondamentaux des WAN et du routage IP (lignes louées HDLC/PPP, WAN Ethernet/EoMPLS, sous-réseaux, en-tête IPv4, 4 étapes du routage interne, logique de l'hôte, ARP, protocoles de routage).
  5. `Chapitre 5` — L'interface en ligne de commande (console, Telnet, SSH, modes User/Privileged/Global Config, mémoires RAM/NVRAM/Flash/ROM, `copy`/`erase`).
  6. `Chapitre 6` — Configuration de base du commutateur (mots de passe console/vty/`enable secret`/`login local`, SSH + RSA 2048 bits, SVI VLAN 1, passerelle par défaut, `logging synchronous`, `exec-timeout`, `no ip domain-lookup`).

- **Transitions et ruptures identifiées** :
  - **Rupture Ch1 → `cc-c1-e2` (anachronisme interne grave)** : Dès le Chapitre 1, l'exercice `cc-c1-e2` évalue `MDI` vs `MDI-X`, `Auto-MDIX` et le choix câble droit/croisé (`pc-switch`, `switch-switch`, `pc-pc`), alors que ces notions ne sont introduites qu'au **Chapitre 3** (`chapitres-1-3.js:335-355`).
  - **Rupture Ch2 → `cc-c2-e3` (flou terminologique TCP/IP)** : Le Chapitre 2 (`chapitres-1-3.js:214`) nomme la couche 3 du modèle TCP/IP à 5 couches `"réseau"` (comme OSI L3), alors que `cc-c2-e3` (`b1-ccna1.js:251-295`, aligné sur les slides 44 du PPTX et p. 46 du PDF sources) exige `"internet"` et rejette `"routage tcp5 reseau"` !
  - **Rupture Ch3 → `cc-c3-e3` (notion fantôme)** : La question 7 et `ex[0]` de `cc-c3-e3` testent le **« domaine de collision »** (switch = 1 domaine par port vs hub = 1 domaine partagé), notion absente du texte des chapitres 1 à 3.
  - **Rupture Ch4 → `cc-c4-e1` (sous-réseautage non enseigné)** : `chapitres-4-6.js:65-71` survole la notion de sous-réseau avec un seul exemple trivial `/24`, sans jamais enseigner le masque binaire ni l'opération `ET logique bit à bit`, alors que `cc-c4-e1` teste `/25`, `/31` et `/32` et conseille en indice 3 d'appliquer *"le ET logique bit à bit"*.
  - **Rupture Ch5–Ch6 → Exercices Ch6 (`cc-c6-e1..e3`)** : Le cours enseigne de vraies commandes IOS précises (`enable secret`, `crypto key generate rsa`, `interface vlan 1`, `ip default-gateway`, `logging synchronous`), mais aucun exercice n'en fait écrire une seule.
  - **Rupture Ch6 → `exercices/exercices.html`** : Décrochage total vers du contenu hors programme (IPv6 GUA/`fe80::`, `Port Security`, `service password-encryption`, `write memory`, `ping`/`traceroute`, `banner motd`).

---
