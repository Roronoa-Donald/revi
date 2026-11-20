# Audit du cours : `ccna` — CCNA Réseau B2 — Architecture, Adressage IPv4, Commutation & Routage (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `ccna`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/ccna/chapitre1.js` à `chapitre6.js`)
| ID | Ch. | Niv. | Lang. | Format | Titre | Tests | Pass | Observations pédagogiques et techniques |
|---|---|---|---|---|---|---|---|---|
| `na2-c1-e1` | 1 | `n1` | `analyse` | `[Question N]` | La capture Wireshark du poste de comptabilité | 5 | PASS (5/5) | Excellent cas pratique de lecture de trame Ethernet II (broadcast/unicast/multicast, EtherType, taille). |
| `na2-c1-e2` | 1 | `n2` | `analyse` | `[Question N]` | L'encapsulation de la session SSH du technicien | 6 | PASS (6/6) | Suivi de bout en bout d'une session SSH (TCP, port 22, port éphémère 51234, segment/paquet/trame). |
| `na2-c1-e3` | 1 | `n3` | `analyse` | `[Question N]` | Le diagnostic ARP du lundi matin chez BatiPlus | 6 | PASS (6/6) | Analyse chronologique d'échanges ARP et de la durée de vie du cache (300 s). |
| `na2-c2-e1` | 2 | `n1` | `analyse` | `[Question N]` | Le plan d'adressage de l'imprimerie QuadriColor | 6 | PASS (6/6) | Calcul de masques décimaux (`/26`, `/30`, `/24`), hôtes utiles ($2^h - 2$) et wildcard. |
| `na2-c2-e2` | 2 | `n2` | `analyse` | `[Question N]` | L'analyse du sous-réseau commercial d'AutoVermeil | 6 | PASS (6/6) | Détermination complète du bloc `172.20.8.130/26` (réseau `.128`, diffusion `.191`, plage `.129`–`.190`). |
| `na2-c2-e3` | 2 | `n3` | `analyse` | `[Question N]` | Le découpage VLSM du siège de TransGaz | 6 | PASS (6/6) | Plan d'adressage VLSM complet sur `192.168.60.0/24` (100, 50, 25, 12 hôtes + trois `/30`). |
| `na2-c3-e1` | 3 | `n1` | `analyse` | `[Question N]` | La table CAM du commutateur de la mairie de Bonneval | 5 | PASS (5/5) | Simulation de l'apprentissage MAC source, inondation, commutation directe et expiration. |
| `na2-c3-e2` | 3 | `n2` | `analyse` | `[Question N]` | L'élection du root bridge du lycée Victor-Hugo | 6 | PASS (6/6) | Comparaison de Bridge ID (priorité 4096 vs 32768 + départage par MAC) et coûts STP. |
| `na2-c3-e3` | 3 | `n3` | `analyse` | `[Question N]` | La liaison redondante de la radio OndeNord | 5 | PASS (5/5) | Analyse d'une boucle L2, absence de TTL Ethernet et mise en état bloquant d'un port STP. |
| `na2-c4-e1` | 4 | `n1` | `analyse` | `[Question N]` | La première session console du routeur de l'agence Crédilienne | 5 | PASS (5/5) | Lecture d'une transcription CLI (`enable`, `R1(config)#`, `R1(config-if)#`, `end`, `copy run start`). |
| `na2-c4-e2` | 4 | `n2` | `analyse` | **`[Cas N]`** | **Audit et durcissement de configuration Cisco IOS** | 4 | PASS (4/4) | **Anomalie majeure** : seul exercice du cours resté à l'ancien format `[Cas N]` ! `hints[2]` demande de vérifier `ip ssh version 2` alors que le test vérifie `LOGIN_LOCAL` (`login local`) ! |
| `na2-c4-e3` | 4 | `n3` | `analyse` | `[Question N]` | Le diagnostic des interfaces de la succursale du Crédilienne | 6 | PASS (6/6) | Interprétation opérationnelle de `show ip interface brief` (`up/up`, `up/down`, `administratively down`, `down/down`). |
| `na2-c5-e1` | 5 | `n1` | `analyse` | `[Question N]` | La table de routage du routeur du siège de Verger&Co | 5 | PASS (5/5) | Lecture de `show ip route` (distinction entre `C` réseau connecté et `L` route hôte `/32`, `S`, `S*`). |
| `na2-c5-e2` | 5 | `n2` | `analyse` | `[Question N]` | L'aiguillage des paquets par plus long préfixe chez BreizhNet | 5 | PASS (5/5) | Application de LPM (`/24` OSPF AD 110 préféré à `/16` statique AD 1 car préfixe plus long). |
| `na2-c5-e3` | 5 | `n3` | `analyse` | `[Question N]` | Les routes statiques entre le siège et la succursale de MeublesDomus | 6 | PASS (6/6) | Écriture de commandes `ip route`, agrégation en `/23` et principe de la route flottante 4G. |
| `na2-c6-e1` | 6 | `n1` | `analyse` | `[Question N]` | Le plan VLAN du bâtiment administratif de Val-de-Loire | 5 | PASS (5/5) | Attribution de ports aux VLANs, domaines de diffusion et taille de la balise 802.1Q (4 octets). |
| `na2-c6-e2` | 6 | `n2` | `analyse` | `[Question N]` | Le router-on-a-stick de la PME Novatek | 5 | PASS (5/5) | Lecture d'une configuration ROAS complète (`Gi0/0.10`, `encapsulation dot1Q 20`, passerelles). |
| `na2-c6-e3` | 6 | `n3` | `analyse` | `[Question N]` | Le trunk dysfonctionnel de l'hôtel BeauRivage | 5 | PASS (5/5) | Diagnostic d'une liste `allowed vlan` asymétrique (`10,20,30` vs `10,20,40`) et *native vlan mismatch*. |

### Analyse détaillée de l'exercice problématique `na2-c4-e2`
- Alors que les 17 autres exercices de `ccna` ont été soigneusement réécrits sous forme d'études de cas réalistes au format `[Question N]`, **`na2-c4-e2` ([server/exercises/ccna/chapitre4.js](file:///home/rd/Desktop/proba/server/exercises/ccna/chapitre4.js#L57-L101)) a été oublié lors de la refonte** :
  1. Il utilise encore le gabarit robotique `[Cas 1 — Configuration non sécurisée...]` / `# Données :` et exige de recopier 6 lignes formatées au caractère près par cas (`[VALIDE] PASSWORD_ENCRYPTION : Commande presente` ... `SCORE DE PRESENCE: 5/5 -> CRITERES_REUNIS`), soit 24 lignes de saisie mécanique.
  2. Son 3e indice ([chapitre4.js](file:///home/rd/Desktop/proba/server/exercises/ccna/chapitre4.js#L90)) contredit l'énoncé : il demande de vérifier *« la présence exacte de service password-encryption, enable secret, banner motd, transport input ssh et **ip ssh version 2** »*, alors que le 5e critère évalué par les tests est **`LOGIN_LOCAL` (`login local`)** !
  3. Son `takeaway` ([chapitre4.js](file:///home/rd/Desktop/proba/server/exercises/ccna/chapitre4.js#L95)) est un texte générique : *« À retenir : Relever la présence de cinq commandes dans un modèle simplifié de configuration Cisco. »*
