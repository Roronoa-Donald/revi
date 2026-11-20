# Audit du cours : b1-cyber — Cybersécurité B1 — protéger, détecter, répondre (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-cyber`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

Support brut inspecté : `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Cyber Sécurité/Introduction à la Cyber Sécurité B1 IT 2024 - 2025 (1).pdf` (204 diapositives, Modules 1 à 7, par Alex Nadjak Kan’Sam).

| Comparaison | Éléments précis constatés |
|---|---|
| **Fidélité générale** | Bonne couverture structurelle des 7 modules du PDF condensés en 6 chapitres (fondements/CIA/histoire ; malwares/ingénierie sociale/attaques réseau ; authentification/IAM/crypto/pare-feu ; systèmes/IAM modèles/correctifs/dev sécurisé ; SIEM/logs/réponse incident/PCA-PRA ; RGPD/NIS2/3-2-1). |
| **Manquants notables** | • **Module 2 (P49–52)** : tendances émergentes (Cloud, IoT, IA).<br>• **Module 4 (P124–130)** : typologie détaillée des pare-feux (filtrage de paquets, stateful, NGFW, WAF) et protocoles VPN (`IPSec`, `OpenVPN`, `WireGuard`).<br>• **Module 5 (P148–151, P158)** : cycle de développement sécurisé (SDL), outils d’analyse de vulnérabilités, chiffrement de base de données (TDE, chiffrement au niveau colonne).<br>• **Module 7 (P190–192)** : structure complète du cadre **NIST CSF** (5 fonctions et 4 niveaux/tiers). |
| **Ajouts non sourcés** | • **`cy-c3-e1` (Chiffre de César)** : **totalement absent des 204 slides du PDF**.<br>• **`cy-c1-e1`** : barème additif à 2 indices (`<=3`, `<=5`, `6`).<br>• **`cy-c4-e1`** & **`formules.html:331`** : seuils précis `30 jours / 45 jours / 90 jours`, non chiffrés dans le PDF.<br>• Ch 1 : `Log4Shell` et année `2013` pour CryptoLocker ; Ch 4 : exemple d’injection `Robert');--` ; Ch 5 : seuil `3 échecs` ; `exercices.html` : calcul d’entropie, `bcrypt`/`Argon2`, Cyber Kill Chain. |
| **Déformations** | • **P169 du PDF** : *« identification, confinement, éradication, récupération »* déformé en **ICER (`Rétablir`)**, conduisant au rejet de `"récupération"` dans `cy-c5-e2 Q4`.<br>• **Calcul du risque** : déformé en addition 2-critères dans `cy-c1-e1` tout en restant multiplicatif à 3 critères dans Ch1 et l’examen blanc. |

---
