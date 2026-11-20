# Audit du cours : b1-cyber — Cybersécurité B1 — protéger, détecter, répondre (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-cyber`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Scripts d’automatisation Bash & `declare -A` | Mentionné en `index` & `formules.html:342` | **Non** | Fragment isolé (`formules`) | **Jamais** | Mentionné (`pages.js:410`) | **Rupture** : Bash annoncé, 0 exercice Bash exécuté (`18/18` en `analyse`) |
| Modèle de risque (`M × V × I`) | Ch 1 (`L67-87`) | Oui | Oui | Contradictoire (`M + V`) | `cy-c1-e1`, exam QCM | **Rupture** : formule multiplicative en leçon vs barème additif 2 indices en exo |
| Triade CIA & historique incidents | Ch 1 | Oui | Oui | `cy-c1-e2`, `cy-c1-e3` | Oui | Texte `analyse` |
| Malwares, phishing, attaques réseau | Ch 2 | Oui | Oui | `cy-c2-e1..e3` | Oui | Texte `analyse` (pertinent) |
| Chiffrement de César | **Non (0 mention en Ch3)** | **Non** | Seulement dans l’exo | `cy-c3-e1` | `cy-c3-e1` | **Rupture totale** : transfuge de `b1-robotique` |
| Combinatoire / entropie mots de passe | Facteurs seulement en Ch 3 | **Non** (calcul absent) | Seulement dans l’exo | `cy-c3-e2` | `cy-c3-e2`, `exercices.html` | **Rupture** : formules $10^4$, $26^3$ exigées sans cours |
| Pare-feu & ports (443, 23, 22) | Ch 3 | Oui | Oui | `cy-c3-e3` | Oui | Texte `analyse` |
| Seuils de correctifs (30 / 45 / 90 j) | Seulement `> 90 j` en Ch 4 | Partiel | Contradiction 45 j (`formules`) | `cy-c4-e1` (`<=30 / 31–90`) | `cy-c4-e1` | **Rupture** : seuils incohérents |
| SQLi, XSS & contrôle d’accès (DAC..ACL) | Ch 4 | Oui | Oui | `cy-c4-e2..e3` | Oui | Texte `analyse` |
| SIEM, ICER vs Récupération, PCA/PRA | Ch 5 | Oui | Oui | `cy-c5-e1..e3` | Oui | Texte `analyse` (conflit lexical `retablir` vs `récupération`) |
| RGPD, NIS2, sauvegarde 3-2-1 | Ch 6 | Oui | Oui | `cy-c6-e1..e3` | Oui | Texte `analyse` |

**Explication des ruptures** : Le cours hésite entre un positionnement « sensibilisation et gouvernance cyber B1 » (où `analyse` est pertinent sur l’analyse d’incidents, de phishing, de pare-feu ou de RGPD) et un habillage artificiel « scripté en Bash » hérité du gabarit d’origine (`b1-cyber.js`, `atelier.html` citant `Entrée du programme`, `formules.html` citant `declare -A`, `pages.js` citant `tableau associatif`). S’y ajoute l’import erroné d’un exercice de `b1-robotique` (`cy-c3-e1` César) et la réécriture divergente de seuils (`cy-c1-e1`, `cy-c4-e1`).

---
