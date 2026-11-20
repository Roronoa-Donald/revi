# Audit du cours : `Cyber securite B2` — Cybersécurité B2 (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `Cyber securite B2`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Fondements de la Sécurité, Modèle CIA & Gestion des Risques (`server/content/cyber-securite-b2/chapitre1.js`, 264 lignes)
- **Structure** : 5 objectifs, 4 sections, 5 pièges, 12 flashcards, 5 questions QCM.
- **Qualité pédagogique** : Intègre avec rigueur les nuances de NIST SP 800-63B-4 (longueur minimale 8 en MFA / 15 en facteur unique, liste de mots de passe compromis, abandon des règles arbitraires de complexité et d'expiration périodique).
- **Audit QCM Ch.1** : Seulement 5 questions (`dist=[2, 1, 1, 1]`), biais strict 2/5 (40,0 %).

### Chapitre 2 — Cryptographie Appliquée, Hachage & Signatures Numériques (`server/content/cyber-securite-b2/chapitre2.js`, 268 lignes)
- **Structure** : 5 objectifs, 4 sections, 5 pièges, 13 flashcards, 5 questions QCM.
- **Qualité pédagogique** : Excellente précision sur le fait qu'une empreinte SHA-256 seule ne protège pas contre un attaquant capable de modifier à la fois le message et l'empreinte (nécessité d'un canal authentifié, d'un HMAC ou d'une signature RSA-PSS/ECDSA).
- **Audit QCM Ch.2** : 5 questions (`dist=[1, 2, 1, 1]`), biais strict **3/5 (60,0 %)**.

### Chapitre 3 — Sécurité des Réseaux, Filtrage & Architecture Périmétrique (`server/content/cyber-securite-b2/chapitre3.js`, 255 lignes)
- **Structure** : 5 objectifs, 4 sections, 5 pièges, 14 flashcards, 4 questions QCM.
- **Qualité pédagogique** : Couvre directement la matière des supports `LAB firewall.pdf`, `Expose_Nmap.pdf` et `different type d'attaque.pdf`.
- **Audit QCM Ch.3** : **Seulement 4 questions** (`dist=[1, 1, 1, 1]`), biais strict 1/4 (25,0 %).

### Chapitre 4 — Vulnérabilités Applicatives & Top 10 OWASP (`server/content/cyber-securite-b2/chapitre4.js`, 247 lignes)
- **Structure** : 5 objectifs, 4 sections, 5 pièges, 12 flashcards, 4 questions QCM.
- **Qualité pédagogique** : Distingue proprement l'encodage HTML de sortie (contre XSS dans un nœud texte), l'assainissement (sanitization) et les requêtes paramétrées (contre SQLi).
- **Audit QCM Ch.4** : **Seulement 4 questions** (`dist=[1, 1, 1, 1]`), biais strict 2/4 (50,0 %), ex-aequo 3/4 (75,0 %).

### Chapitre 5 — Authentification, Gestion des Identités & Contrôle d'Accès (`server/content/cyber-securite-b2/chapitre5.js`, 254 lignes)
- **Structure** : 5 objectifs, 4 sections, 5 pièges, 14 flashcards, 4 questions QCM.
- **Audit QCM Ch.5** : **Seulement 4 questions**, distribution déséquilibrée **`dist=[0, 0, 2, 2]` (aucune bonne réponse en A ni B)** et **biais de longueur de 4/4 (100 % strict)** !

### Chapitre 6 — Détection d'Intrusions (NIDS/SIEM), Analyse de Traces & Réponse aux Incidents (`server/content/cyber-securite-b2/chapitre6.js`, 265 lignes)
- **Structure** : 5 objectifs, 3 sections, 5 pièges, 13 flashcards, 5 questions QCM.
- **Qualité pédagogique** : Couvre la syntaxe des règles Snort (`TP_Snort.pdf`), l'analyse de `Wanna Cry.pdf` et le cycle de réponse à incident NIST SP 800-61.
- **Audit QCM Ch.6** : 5 questions (`dist=[2, 1, 1, 1]`), **biais de longueur de 4/5 (80,0 % strict)**.

---
