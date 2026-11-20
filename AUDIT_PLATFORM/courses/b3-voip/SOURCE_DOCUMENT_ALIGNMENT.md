# Audit Pédagogique, Exercices, Langage & Sources — `b3-voip` (Téléphonie VoIP B3) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-voip`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SECTION 6: SOURCE_DOCUMENT_ALIGNMENT

### Inventaire brut `/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/Telephonie_voix_IP/`
Le dossier source brut contient **3 fichiers PDF** :
1. **`Pratique ToIP VoIP.pdf`** (1 927 499 octets, 16 pages) — *« Mise en place de la Téléphonie IP avec Asterisk »*, par **M. Pape Moussa SONKO** (Élève Ingénieur en Systèmes et Réseaux). Plan réel :
   - I. Introduction (Asterisk, SIP, softphones 3CXPhone/Ekiga/X-lite)
   - II. Installation (`apt-get install asterisk`, compilation des sources)
   - III. Configuration (`/etc/asterisk/` : sauvegardes `.bkp`, `sip.conf` avec `[706438029]`, `type=friend`, `host=dynamic`, `dtmfmode=rfc2833`, `disallow=all`, `allow=ulaw`, `fullname`, `username`, `secret=8190`, `context=work` ; `extensions.conf` avec `[work]`, `exten => _7XXXXXXXX,1,Dial(SIP/${EXTEN},10)`, `voiceMail`, `voicemail.conf`, `language=fr`, `/usr/share/asterisk/sounds/fr/`, `rasterisk` / `asterisk -r`)
   - IV. Configuration des clients SIP (`3CXPhone`, statut *On Hook*, composition du `600`)
   - V. Tests d'appel (`706438029` ↔ `785446979`).
2. **`Reseaux Locaux.pdf`** (1 456 102 octets, 44 pages, PDF image-only sans texte) — Support général Master 1 Université de Tiaret 2022/2023 (Abdelkader ALEM) sur Ethernet et commutateurs. **Hors sujet VoIP / mal classé (`SRC-E58`).**
3. **`Topologie réseaux.pdf`** (617 833 octets, 15 pages, PDF image-only sans texte) — Support général de LIHAN LI NDJOM Hans sur les topologies réseau de base. **Hors sujet VoIP / mal classé (`SRC-E58`).**

### Analyse d'alignement Sources → Plateforme
- **Points positifs** :
  - La plateforme filtre intelligemment les deux PDF généralistes hors-sujet (`Reseaux Locaux.pdf`, `Topologie réseaux.pdf`) sans les injecter dans `b3-voip`.
  - Le TP de M. Pape Moussa SONKO (`Pratique ToIP VoIP.pdf`) est intégralement et fidèlement intégré aux Modules 3 et 4 (commandes `apt-get`, sauvegardes `.bkp`, paramètres exacts `type=friend`, `host=dynamic`, `dtmfmode=rfc2833`, `_7XXXXXXXX`, `voicemail.conf`, `/usr/share/asterisk/sounds/fr/`, `asterisk -r`, `3CXPhone`, *On Hook*), puis complété de manière très pertinente pour le niveau B3 par les couches théoriques absentes du TP brut (Nyquist, G.711/G.729/Opus, modèle E/MOS, RFC 3261/4566/3550, Erlang B, QoS DSCP EF, NAT/STUN/TURN/ICE, ACD, IAX2, LCR, TLS/SRTP, Fail2ban).
- **Écarts majeurs** :
  - **Perte totale du TP pratique Linux / Asterisk (`SRC-E54`, `SRC-E60`)** : Le support unique d'origine est à 100 % un **guide de travaux pratiques de déploiement réel** sur Debian/Ubuntu avec softphones. Sur la plateforme, aucune étape de TP pratique n'est exécutable (ni VM/conteneur, ni validation de fichiers `.conf`, ni script de diagnostic Bash), tout étant réduit à des QCM, des flashcards et des questions `analyse`.
  - **Données personnelles non anonymisées** : Les identifiants réels du PDF de M. Sonko (`706438029`, `assoum1024@gmail.com`) sont recopiés sans anonymisation dans `chapitre3.js` et `atelier.html`.
  - **Absence d'annales B3 dans `/epreuves/` (`SRC-E55`)** : Le lien `/epreuves/index.html` présent dans la barre de navigation de `b3-voip` renvoie exclusivement vers 8 épreuves de Bachelor 2 (zéro épreuve B3 VoIP).
