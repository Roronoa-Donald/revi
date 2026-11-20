# Audit du cours : `b1-reseaux` — Architecture des réseaux (`B1`) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-reseaux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Fondamentaux et architectures (`chapitre1.html`, `chapitres-1-3.js:22-196`)
- **A. Intro** : Mise en situation claire reliant plusieurs postes, une imprimante et des serveurs. Objectifs lisibles.
- **B. Explication** : Bonne distinction poste-à-poste / client-serveur et des 5 échelles (PAN, LAN, WLAN, MAN, WAN), avec mention SAN. **Coquille linguistique** : `chapitres-1-3.js:113` (`chapitre1.html:121`) écrit *"baies de disques dur"* (manque le `s` à `durs`). **Coquille cartes** : `chapitres-1-3.js:329` (`cartes.html:78`) écrit *"Un information qui circule"*.
- **C. Exemples** : Cas concrets (écouteurs Bluetooth, campus, dorsale urbaine).
- **D. Mémorisation** : Méthode *"classer un réseau en trois gestes"* et 4 pièges/points de vigilance efficaces.
- **E. Vérification / QCM** : 8 QCM cohérents, 1 seule bonne réponse par item, explications justes. Mention commentée *"exercices Bash"* dans l'en-tête JS (`chapitres-1-3.js:11`).

### Chapitre 2 — Topologies et supports (`chapitre2.html`, `chapitres-1-3.js:198-337`)
- **A. Intro** : Progression logique après les échelles (comment relier physiquement les machines).
- **B. Explication** : Bus (`10Base2` coaxial), anneau (`Token Ring` + double anneau redondant), étoile ; paires torsadées UTP/STP (max 100 m), fibre monomode/multimode, Wi-Fi, CPL. Explications précises sur l'absence de garantie universelle du double anneau.
- **C. Exemples** : Comparaison coupure de câble sur bus vs étoile, perturbation EM en atelier (STP).
- **D. Mémorisation** : Méthode en 3 gestes claire ; flashcards alignées.
- **E. Vérification / QCM** : 8 QCM valides et fidèles au texte du chapitre.

### Chapitre 3 — Le modèle OSI (`chapitre3.html`, `chapitres-1-3.js:339-463`)
- **A. Intro** : Bonne justification de la séparation en couches (interopérabilité et dépannage).
- **B. Explication** : Les 7 couches présentées avec équipements (répéteur/câble L1, switch L2, routeur L3) et méthode de dépannage de bas en haut (couche 1 → couche 7). Bon point critique sur le chiffrement (IPsec L3 vs présentation L6). **Manque notable** : les PDU officielles (`Bits`, `Trame`, `Paquet`, `Segment`, `Données`) ne sont pas systématisées comme en CCNA1, alors qu'`exercices/exercices.html` les réclame.
- **C. Exemples** : Exemples concrets par couche, scénario de panne physique avant routage.
- **D. Mémorisation** : Méthode *"dépanner par couches en trois gestes"* claire.
- **E. Vérification / QCM** : 8 QCM valides sans ambiguïté. En revanche, l'exercice associé `re-c3-e1` introduit une erreur factuelle grave (`trame` = couche 1).

### Chapitre 4 — Le modèle TCP/IP (`chapitre4.html`, `chapitres-4-6.js:21-149`)
- **A. Intro** : Passage pertinent du modèle théorique (OSI) au modèle d'Internet (TCP/IP à 4 couches : accès réseau, internet, transport, application).
- **B. Explication** : Correspondance OSI ↔ TCP/IP claire, handshake 3 temps (SYN, SYN-ACK, ACK avec A+1 et B), contraste TCP (fiable, full-duplex) vs UDP (rapide, VoIP, DNS simple), mention juste de CSMA/CD désactivé en full-duplex.
- **C. Exemples** : Numérotation A / A+1 / B bien illustrée.
- **D. Mémorisation** : Acronyme mnémotechnique `AITA` et grille de choix TCP vs UDP efficaces.
- **E. Vérification / QCM** : 8 QCM justes et alignés.

### Chapitre 5 — L'adressage réseau (`chapitre5.html`, `chapitres-4-6.js:151-287`)
- **A. Intro** : Motivation claire : distinguer identifiant matériel local (MAC) et identifiant routable (IP).
- **B. Explication** : MAC 48 bits / 12 hexa, OUI / MA-L (avec nuance organisation attributaire vs fabricant), ARP (IP → MAC locale), IPv4 32 bits vs IPv6 128 bits, masque `255.255.255.0`, classes A (`1–126`), B (`128–191`), C (`192–223`), D (`224–239`), E (`240–255`), boucle locale `127`. **Manque** : aucune mention des plages privées RFC 1918 (pourtant testées dans `exercices/exercices.html`).
- **C. Exemples** : Lecture d'un couple IP/masque `192.168.1.0/24` bien décomposée.
- **D. Mémorisation** : Méthode *"lire une adresse en trois gestes"* et cartes claires.
- **E. Vérification / QCM** : 8 QCM valides dans le chapitre, mais la question `M8` de la banque `mastery` (`pages.js:440`) est **cassée au parsing dans `server/routes/qcm.js:128`**.

### Chapitre 6 — Le sous-réseautage (`chapitre6.html`, `chapitres-4-6.js:289-418`)
- **A. Intro** : Motivation pertinente (éviter le gaspillage d'un `/24`).
- **B. Explication** : Formules d'emprunt ($2^{\text{emprunt}}$ sous-réseaux, $2^h - 2$ hôtes), masques décimaux associés, principe du VLSM et du CIDR, mention rigoureuse du `/31` RFC 3021. **Défaut de forme mathématique** (`chapitres-4-6.js:313-315`, `chapitre6.html:84`) : mélange incohérent dans un même paragraphe de texte brut (`2^emprunt`), LaTeX/KaTeX (`$2^h - 2$`) et notation ASCII (`2^(bits restants) - 2`). **Manque pédagogique** : pas d'exemple détaillé de calcul d'adresse réseau / broadcast / plage d'hôtes par pas de bloc.
- **C. Exemples** : Exemples `/25` à `/30` numériques bien posés, mais insuffisants pour maîtriser l'allocation d'adresses IP réelles.
- **D. Mémorisation** : Tableau d'emprunts clair dans `formules.html`.
- **E. Vérification / QCM** : 8 QCM corrects.

### Pages transversales (`index.html`, `sommaire.html`, `atelier.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`)
- **`index.html` & `sommaire.html`** : `server/content/b1-reseaux.js:11-12,43` promet *"Six chapitres qui s'exercent tous en Bash"* et *"Chaque règle est scriptée en Bash et réellement exécutée dans la page"* ; `pages.js:116` affiche *"Scripts gradués et projet final"* alors que les 18 exercices sont de simples grilles texte (`analyse`).
- **`atelier.html` (`pages.js:146-212`, `b1-reseaux/atelier.html:66-142`)** : **Rupture UI totale**. Le lab est configuré en `data-language="analyse"` avec un starter `# Zone libre`, mais la page explique : *"Le raccourci **Ctrl + Entrée** exécute le script"*, *"Quatre lignes attendues : déplie « Entrée du programme » et saisis-les avant d'exécuter"*, décrit un script Bash `${adresse%%.*}` et *"service d'exécution isolé"*. Or `code-lab.js` en mode `analyse` masque `stdinBlock` et `runBtn` et utilise le vouvoiement dans les chapitres mais le tutoiement ici (`déplie`, `saisis`).
- **`simulateur-examen.html` (`pages.js:377-484`)** : Sujet 1 et Sujet 2 clairs dans l'ensemble, mais contradiction avec Ch1 (seuil P2P *"dizaine de postes"*) et Ch6 (`/30` comme *"plus petit bloc"*), et corruption de `mastery` M8 par `qcm.js:128`.
- **`exercices/exercices.html` (`pages.js:495-573`)** : **Hors programme caractérisé** (PDU, RFC 1918, NAT/PAT, adresse de réseau/broadcast, STP, 3 tiers Cœur/Distribution/Accès).

---
