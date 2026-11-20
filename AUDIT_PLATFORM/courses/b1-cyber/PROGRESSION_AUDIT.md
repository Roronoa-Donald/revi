# Audit du cours : b1-cyber — Cybersécurité B1 — protéger, détecter, répondre (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-cyber`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

| # | Chapitre | Thème central | Transition vers le suivant | Rupture / Anomalie constatée |
|---|----------|---------------|----------------------------|------------------------------|
| 1 | `Fondements : risque, menaces, vulnérabilités` (`free: true`) | Cybersécurité vs sécurité info, Risque/Menace/Vulnérabilité, triade CIA, historique incidents | Prépare la taxonomie des menaces et vecteurs du Ch 2. | Flashcard #1 (`chapitres-1-3.js:181`) importe par erreur la situation du Ch5 (SIEM, 300 échecs à 3 h) ; `cy-c1-e1` contredit la formule du risque du chapitre. |
| 2 | `Menaces et attaques : malwares, phishing, réseau` | Familles de malwares, ingénierie sociale & phishing, attaques actives/passives/internes/externes, attaques sans fil | Amène logiquement les contre-mesures d’accès, chiffrement et filtrage du Ch 3. | Progression claire et fidèle aux Modules 2–3 du PDF. |
| 3 | `Authentification, cryptographie, pare-feu` | Mots de passe & 2FA, IAM, crypto symétrique/asymétrique/hachage, pare-feu/VPN | Prépare la sécurité applicative et les permissions système du Ch 4. | **Rupture leçon ↔ exercices** : `cy-c3-e1` fait calculer du chiffre de César (non enseigné) et `cy-c3-e2` exige de calculer des entropies $10^4$ et $26^3$ non expliquées en Ch 3. |
| 4 | `Sécurité des systèmes et des applications` | Utilisateurs/groupes/permissions, modèles DAC/MAC/RBAC/ABAC/ACL, correctifs, dev sécurisé & BDD (SQLi/XSS) | Enchaîne naturellement vers la supervision/SIEM et la réponse aux incidents du Ch 5. | **Rupture interne sur les seuils** : le Ch4 ne cite que `> 90 jours = critique`, mais `cy-c4-e1` évalue `<=30 conforme / 31-90 vulnérable` et `formules.html` indique `45 jours, sinon 90`. |
| 5 | `Détection et réponse aux incidents` | SIEM, analyse de logs, phases ICER (Identifier, Contenir, Éradiquer, Rétablir), PCA/PRA/RTO/RPO | Ouvre sur le cadre légal, la conformité et la sauvegarde 3-2-1 au Ch 6. | Glissement lexical non signalé entre le PDF source (`récupération`) et la leçon/l’exercice (`rétablir`, rejetant `récupération` dans `cy-c5-e2`). |
| 6 | `Conformité et bonnes pratiques` | RGPD, NIS2 / normes sectorielles (PCI-DSS, ISO 27001, HIPAA), sensibilisation, sauvegarde 3-2-1 | Clôture sur l’examen blanc et les exercices supplémentaires. | `exercices/exercices.html` demande entropie, salage `bcrypt`/`Argon2` et Cyber Kill Chain — notions non traitées dans les 6 chapitres. |

---
