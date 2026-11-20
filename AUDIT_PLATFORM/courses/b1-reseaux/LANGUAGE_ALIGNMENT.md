# Audit du cours : `b1-reseaux` — Architecture des réseaux (`B1`) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-reseaux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Échelles réseau (PAN/LAN/WLAN/MAN/WAN) | Ch1 (`chapitres-1-3.js:89`) | Oui | Oui | `re-c1-e1`, `re-c1-e3` (format Bash déguisé) | Ch1 QCM + Mastery M1 | Cours FR / Exos `analyse` `[Cas N]` (sortie cachée) |
| P2P vs Client-serveur | Ch1 (`chapitres-1-3.js:61`) | Oui | Oui | `re-c1-e2` | Ch1 QCM + Exam 1 (seuil contradictoire) | Cours FR / Exos `analyse` (`workgroup`) |
| Topologies & Supports (Bus/Anneau/Étoile, UTP/STP/Fibre/Coax) | Ch2 (`chapitres-1-3.js:217`) | Oui | Oui | `re-c2-e1..e3` | Ch2 QCM + Mastery M2–M3 | `re-c2-e3` indice Bash (`if`/`case`) ; `re-c2-e2` contredit coax |
| Modèle OSI (7 couches + dépannage) | Ch3 (`chapitres-1-3.js:358`) | Oui | Oui | `re-c3-e1` (**faux**), `re-c3-e2`, `re-c3-e3` | Ch3 QCM + Mastery M4–M5 | `re-c3-e1`/`e3` indices Bash (`case`) ; PDU non enseignées mais testées dans `exercices.html` |
| Modèle TCP/IP, Handshake, TCP/UDP | Ch4 (`chapitres-4-6.js:40,58`) | Oui | Oui | `re-c4-e1..e3` | Ch4 QCM + Mastery M6–M7 | `re-c4-e1`/`e3` grilles rigides ; `re-c4-e2` récit clair |
| MAC, IPv4/IPv6, ARP, Classes A–E | Ch5 (`chapitres-4-6.js:170,196`) | Oui (sans RFC 1918) | Oui | `re-c5-e1..e3` | Ch5 QCM + Mastery M8–M9 (M8 cassé regex) | `re-c5-e1`/`e3` indices Bash (`[0-9a-fA-F]`, `-le/-ge`, faux hint 3) ; RFC 1918 hors cours testé en `exercices.html` |
| Sous-réseautage, VLSM, CIDR, `/31` | Ch6 (`chapitres-4-6.js:309,325`) | Partiellement (comptes oui, adresses réseau/broadcast non) | Partiellement (notation maths mixte) | `re-c6-e1..e3` | Ch6 QCM + Mastery M10 + Exam 2 (contredit `/31`) | `re-c6-e2`/`e3` indices Bash (`1 <<`, `while`) ; calcul adresse réseau/broadcast testé en `exercices.html` mais non enseigné |

- **Synthèse des ruptures langage/compétence** :
  1. Le cours se vend en page d'accueil, sommaire, atelier et commentaires comme un cours de scripting **Bash** alors que **100 % des exercices** tournent en **`analyse`** (`plaintext`) dans le client.
  2. Le tutoriel d'`atelier.html` demande à l'étudiant de déplier *"Entrée du programme"* et taper *Ctrl + Entrée* pour exécuter un script — composants inexistants dans l'interface `analyse` de `code-lab.js`.
  3. **`exercices/exercices.html`** décroche linguistiquement et conceptuellement en injectant un socle générique L2/CCNA2 (PDU, RFC 1918, NAT/PAT, STP, architecture hiérarchique 3 tiers).

---
