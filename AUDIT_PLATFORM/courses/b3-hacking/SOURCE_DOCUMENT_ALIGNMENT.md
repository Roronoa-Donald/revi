# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-hacking` — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-hacking`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SECTION 6: SOURCE_DOCUMENT_ALIGNMENT

### 1. Inventaire du support original (`/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/hacking/`)
Le dossier source contient **1 support PDF officiel** :
- **`Cours CEH.pdf`** (`1 219 186 octets`, **94 pages** — **Enseignant : M. ESSOTINA L. Gédéon**, *Cours Certified Ethical Hacker (CEH)*) :
  - Introduction au Hacking Éthique (terminologie menace/vulnérabilité/exploit, profils White/Black/Grey Hat, cadre légal et règles d'engagement, les 5 phases du piratage éthique : Reconnaissance, Scanning, Gaining Access, Maintaining Access, Clearing Tracks).
  - Phase 1 : *Footprinting & Reconnaissance* (collecte passive/active, Whois, DNS, Google Hacking / Dorks, Shodan, ingénierie sociale).
  - Phase 2 : *Scanning Networks & Enumeration* (découverte d'hôtes, balayage de ports TCP/UDP avec Nmap, drapeaux TCP, OS fingerprinting, énumération NetBIOS/SMB, SNMP, LDAP, SMTP).
  - Phase 3 : *System Hacking & Web Application Hacking* (craquage de mots de passe, élévation de privilèges, débordement de tampon, malwares/chevaux de Troie, vulnérabilités Web OWASP : injections SQL, XSS, CSRF, LFI/RFI, détournement de session).
  - Phases 4 & 5 : *Maintaining Access, Post-Exploitation & Reporting* (backdoors, web shells, persistance, effacement de traces/journaux, structure du rapport de test d'intrusion).

### 2. Fidélité et écarts entre le support original et la plateforme

| Élément du support original (`Cours CEH.pdf`, 94 p., M. ESSOTINA L. Gédéon) | Traitement sur la plateforme (`b3-hacking`) | Verdict d'alignement |
|---|---|---|
| **Plan et couverture théorique des 5 phases du CEH** | Les 6 chapitres de `b3-hacking` couvrent l'intégralité du programme de `Cours CEH.pdf` avec une structuration moderne et rigoureuse (ajout bienvenu de CVSS v3.1, SPF/DKIM/DMARC, GTFOBins, pivoting SSH/Chisel et détection Blue Team Sigma/YARA). | **Excellente fidélité et modernisation théorique** |
| **Attribution de l'auteur du support (`M. ESSOTINA L. Gédéon`)** | **Omise** dans [server/content/b3-hacking.js:44](file:///home/rd/Desktop/proba/server/content/b3-hacking.js#L44) (`sources: 'Programme officiel Certified Ethical Hacker (CEH v12), Référentiels PTES...'`), contrairement aux cours de MM. OGA, AGOUTOCO-POKO ou NYAKU où l'enseignant est crédité. | **Attribution manquante (`SRC-C17-03`)** |
| **Manipulations d'outils offensifs (Nmap, Metasploit, sqlmap, Burp)** | Les outils et leurs options sont très bien expliqués dans les leçons et les corrigés d'examen blanc (`examens.html`), mais les exercices se limitent à des questions-réponses textuelles (`analyse`) sur des sorties pré-imprimées dans l'énoncé. | **Transformation des TP en études de cas textuelles** |
