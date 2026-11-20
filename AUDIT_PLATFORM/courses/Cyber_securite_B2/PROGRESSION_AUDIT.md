# Audit du cours : `Cyber securite B2` — Cybersécurité B2 (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `Cyber securite B2`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT
- **Continuité B1 (`b1-cyber`) → B2 (`Cyber securite B2`)** :
  - En B1 (`b1-cyber`), l'étudiant acquiert l'hygiène numérique, les bases des menaces (phishing, malwares) et la sensibilisation aux mots de passe.
  - Le cours B2 `Cyber securite B2` franchit un vrai cap d'ingénierie défensive et opérationnelle à travers 6 chapitres très bien articulés :
    - Ch.1 : Triade CIA, cadre AAA, analyse de risques quantitative ($R = M \times V \times I$, scénario inspiré du TP *AmaZEN*) et politique de mots de passe selon NIST SP 800-63B-4 & calcul d'entropie.
    - Ch.2 : Cryptographie symétrique (masque jetable XOR de Vernam, AES-GCM), asymétrique (RSA, Diffie-Hellman), hachage (SHA-256, HMAC) et PKI / certificats X.509 / TLS 1.3.
    - Ch.3 : Pare-feu Stateless vs Stateful (SPI), filtrage Linux `iptables` (`INPUT`, `OUTPUT`, `FORWARD`), DMZ/VLAN/VPN, reconnaissance Nmap (`-sS`, `-sV`) et attaques couche 2 (ARP Poisoning / MitM).
    - Ch.4 : Top 10 OWASP, Injections SQL (et requêtes préparées), XSS (Reflected, Stored, DOM-based, encodage contextuel et CSP), CSRF et failles d'autorisation IDOR (Broken Object Level Authorization).
    - Ch.5 : Stockage de mots de passe (salage, key stretching PBKDF2/Argon2id), MFA et algorithme TOTP (RFC 6238), architecture et failles des jetons JWT (`alg: "none"`), modèles DAC/MAC/RBAC/ABAC.
    - Ch.6 : Détection d'intrusions NIDS avec règles Snort (`alert proto src -> dst (msg; content; sid;)`), corrélation SIEM, atténuation DDoS (SYN Cookies), anatomie d'un ransomware (étude *WannaCry* / *EternalBlue* MS17-010) et réponse aux incidents selon NIST SP 800-61 r3.
- **Contrôle d'accès (`free`)** : `free: true` sur Ch.1, `free: false` explicite sur Ch.2 à Ch.6.

---
