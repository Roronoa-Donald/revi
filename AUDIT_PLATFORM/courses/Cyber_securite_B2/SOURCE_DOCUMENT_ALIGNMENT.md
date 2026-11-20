# Audit du cours : `Cyber securite B2` — Cybersécurité B2 (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `Cyber securite B2`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
L'inspection des 17 fichiers bruts présents dans `/home/rd/Desktop/proba/Cyber securite B2/` montre que :
1. **Couverture des supports pédagogiques originaux** :
   - `cybersécurité DAY1.pdf` (177 lignes), `Compréhension du cours.pdf` (62 lignes), `La Cryptographie.pdf` (4 Mo), `LAB firewall.pdf` (44 lignes), `Expose_Nmap.pdf`, `TP_Snort.pdf` (68 lignes), `TravailPratique.pdf` (58 lignes, étude de risque *AmaZEN*), `Wanna Cry.pdf`, `different type d'attaque.pdf`, `Note ntp.pdf` et `État des lieux de la cybercriminalité au Togo.pptx` sont tous synthétisés dans les 6 chapitres du cours.
2. **Anomalies graves dans le dossier servi `Cyber securite B2/`** :
   - `Cyber securite B2/sujet cybersecurite principale (2).pdf` est un **fichier vide de 0 octet** !
   - `Cyber securite B2/QUESTIONS_DROIT INFORMATIQUE.pdf` (95 599 octets) est le **questionnaire du cours de Droit Informatique de M. MILILA**, copié par erreur dans le dossier de Cybersécurité !
   - `Cyber securite B2/WhatsApp Image 2026-04-02 at 14.08.06.jpeg` et `checksum.txt` côtoient les 15 PDF et les anciennes pages `chapitres/examens.html`, `chapitres/exercices.html` et `qcm-100.js` directement dans le répertoire public servi par `server.js` et copié dans `dist/`.

---
