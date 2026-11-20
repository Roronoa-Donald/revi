# Audit du cours : `b1-ccna1` — CCNA 1 (`B1`) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-ccna1`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Composantes, câbles UTP/STP/FTP, fibre | Ch1 (`chapitres-1-3.js:45-135`) | Oui | Oui | `cc-c1-e1`, `cc-c1-e3` (`[Cas N]`) | Ch1 QCM + Mastery M1–M3 | `cc-c1-e2` anticipe à tort sur Ch3 (`MDI`/`MDI-X`) |
| Modèles TCP/IP (4/5) et OSI (7) | Ch2 (`chapitres-1-3.js:208-263`) | Oui (mais L3 = `"réseau"` vs `"internet"`) | Oui | `cc-c2-e1`, `cc-c2-e2`, `cc-c2-e3` (`[Cas N]`) | Ch2 QCM + Mastery M4–M5 | Contradiction Ch2 `"réseau"` vs `cc-c2-e3` `"internet"` |
| Ethernet 802.3, MDI/MDI-X, trame, switch MAC | Ch3 (`chapitres-1-3.js:335-399`) | Oui (sauf domaines de collision) | Oui | `cc-c3-e1..e3` (`[Question N]`) | Ch3 QCM + Mastery M6–M7 | Q7 de `cc-c3-e3` teste un concept absent de Ch3 |
| WAN (HDLC/PPP, EoMPLS), IPv4, routage, ARP | Ch4 (`chapitres-4-6.js:46-113`) | Oui sauf sous-réseaux `/25.. /32` & ET logique | Oui | `cc-c4-e1` (`[Cas N]`), `cc-c4-e2..e3` | Ch4 QCM + Mastery M8 | Rupture forte dans `cc-c4-e1` (`ET binaire`, `/31`, `/32`) |
| CLI Cisco (accès, modes, mémoires, sauvegarde) | Ch5 (`chapitres-4-6.js:185-246`) | Oui | Oui | `cc-c5-e1` (`[Cas N]`), `cc-c5-e2..e3` | Ch5 QCM + Mastery M9 | `cc-c5-e1` reste grille Bash (`showversion` collé) |
| Config de base switch (sécurité, SSH, SVI, confort) | Ch6 (`chapitres-4-6.js:318-384`) | Oui (vraies commandes IOS) | Oui | `cc-c6-e1..e3` (`[Cas N]` factices) | Ch6 QCM + Mastery M10 | **Rupture majeure** : le cours enseigne de vraies commandes IOS, les exos testent des mots collés ou drapeaux `std` |

---
