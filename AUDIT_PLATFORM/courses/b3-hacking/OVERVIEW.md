# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-hacking`
> **Navigation Cours `b3-hacking`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-hacking` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **37/48 (77.1 % strict)**, **37/48 (77.1 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **69** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **92** tests (`[Cas N]` : 4, `[Question N]` : 14, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## SECTION 1: OVERVIEW

- **Identifiant & Titre** : `b3-hacking` — *Hacking Éthique & Pentest B3 — Cadre Légal & Méthodologie PTES, Reconnaissance OSINT & DNS, Balayage Réseau Nmap, OWASP Top 10 & Injections SQL, Exploitation Système & Élévation de Privilèges, Post-Exploitation, Persistance & Rapport de Pentest* ([server/content/b3-hacking.js](file:///home/rd/Desktop/proba/server/content/b3-hacking.js#L18-L31)).
- **Domaine & Niveau** : Cybersécurité offensive / Tests d'intrusion (Pentest) & Certified Ethical Hacker (CEH) — Niveau **Bachelor 3 (B3)**.
- **Prérequis attendus** : Réseaux TCP/IP (poignée de main TCP 3-way, drapeaux SYN/ACK/FIN/RST, DNS, HTTP/HTTPS, SMB, SNMP), administration système Linux (permissions POSIX, bits SUID/SGID, `sudoers`, `cron`, `systemd`) et Windows (services, jetons de privilèges, registre), bases du développement Web (SQL, PHP, JavaScript/DOM).
- **Objectifs affichés** : Maîtriser le cadre légal français (Code pénal art. 323-1 à 323-7, lettre de mission/mandat, Rules of Engagement), les méthodologies (PTES, OSSTMM, OWASP WSTG), les 5 phases du CEH, la Cyber Kill Chain et le calcul du score CVSS v3.1 ; conduire une reconnaissance OSINT passive/active (Whois, theHarvester, Google Dorks, Shodan, DNS AXFR, SPF/DKIM/DMARC, énumération de sous-domaines et filtrage wildcard) ; réaliser un balayage réseau et une énumération (sondes Nmap `-sS`, `-sT`, `-sU`, `-sA`, `-sF`/`-sN`/`-sX`, OS fingerprinting, SMB/SNMP, scripts NSE `--script vuln`) ; identifier et exploiter les vulnérabilités Web OWASP Top 10 (IDOR, injections SQL UNION/booléennes/temporelles, XSS, CSRF, SSRF, Path Traversal/LFI et log poisoning) ; comprendre l'exploitation système (Stack Buffer Overflow EIP/canari/ASLR/NX, Metasploit, escalade de privilèges Linux SUID/GTFOBins/`sudo -l` et Windows Unquoted Service Paths/SeImpersonate, pivoting SSH/Chisel) ; analyser la persistance, les web shells, la détection Blue Team (SIEM/EDR/Sigma/YARA) et structurer un rapport de pentest professionnel.
- **Architecture du cours** :
  - **15 fichiers HTML servis** dans `b3-hacking/` : 13 pages du gabarit kit (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html`) + `cours.css` et `cours.js`.
  - **Gating / Contrôle d'accès** : Chapitre 1 public (`free: true` dans [chapitre1.js](file:///home/rd/Desktop/proba/server/content/b3-hacking/chapitre1.js#L16)), Chapitres 2 à 6 protégés (`free: false`, réservés B3).
  - **QCM** : **48 questions** (`8` par chapitre : `8 × 6 = 48`), conforme au chiffre annoncé.
  - **Flashcards** : **69 cartes réelles** (`11 + 9 + 14 + 12 + 13 + 10`) contre **36 annoncées** dans [accueil.js](file:///home/rd/Desktop/proba/server/content/b3-hacking/pages/accueil.js#L111).
  - **Exercices** : **18 exercices** (`hk3-c1-e1` à `hk3-c6-e3` dans [server/exercises/b3-hacking.js](file:///home/rd/Desktop/proba/server/exercises/b3-hacking.js#L1-L947)), tous en `"language": "analyse"` (14 au format `[Question N]` et 4 au format `[Cas N]`).

- **Verdict Global** : **`PARTIELLEMENT CONFORME`** (Cours théorique riche, éthiquement bien encadré et fidèle à la progression CEH du support original `Cours CEH.pdf` de M. ESSOTINA L. Gédéon ; mais fortement dégradé par un **biais de longueur QCM critique de 77,1 %** [37/48 bonnes réponses strictement les plus longues, dont 8/8 au Ch.6], par des **promesses trompeuses d'« Atelier de Code Interactif » et de « Console interactive Python 3 »** alors que les 18 exercices sont de simples grilles textuelles `analyse`, et par l'absence d'attribution nominative de l'enseignant auteur du support dans `sources`).

### Top Constats Critiques & Majeurs (`b3-hacking`)

| Code | Sévérité | Catégorie | Synthèse du constat | Preuve principale |
|---|---|---|---|---|
| **PED-C17-06** | **CRITIQUE** | Qualité QCM (Biais de longueur massif) | **37 questions sur 48 (77,1 %)** ont leur bonne réponse **strictement la plus longue** des 4 propositions (Ch.1 : 6/8, Ch.2 : 5/8, Ch.3 : 6/8, Ch.4 : 6/8, Ch.5 : 6/8, **Ch.6 : 8/8 = 100 %**). Un étudiant qui choisit systématiquement l'option la plus longue obtient **15,4 / 20** sans lire aucun énoncé. | [chapitre1.js](file:///home/rd/Desktop/proba/server/content/b3-hacking/chapitre1.js#L156-L202) à [chapitre6.js](file:///home/rd/Desktop/proba/server/content/b3-hacking/chapitre6.js#L140-L185) |
| **LANG-C17-03** | **CRITIQUE** | Alignement langage / Promesse Python 3 mensongère | La page `atelier.html` déclare dans sa meta-description **`Console interactive Python 3 pour concevoir et tester des scripts de sécurité offensive, audit de vulnérabilités et parsing réseau`** (`accueil.js:181`), affiche un H1 **`Atelier de Code Interactif — Hacking Éthique & Pentest B3`** (`L161`), et `accueil.js:41` promet **`18 Exercices de code exécutables`**, alors que l'atelier et les 18 exercices sont 100 % en `"language": "analyse"` (aucune exécution Python ni Bash). | [b3-hacking.js](file:///home/rd/Desktop/proba/server/content/b3-hacking.js#L42), [accueil.js](file:///home/rd/Desktop/proba/server/content/b3-hacking/pages/accueil.js#L41), [L161-L181](file:///home/rd/Desktop/proba/server/content/b3-hacking/pages/accueil.js#L161-L181), [examens-exercices.js](file:///home/rd/Desktop/proba/server/content/b3-hacking/pages/examens-exercices.js#L219) |
| **EX-C17-03** | **MAJEUR** | Hétérogénéité & Rigidité des exercices `[Cas N]` | Si 14 exercices `[Question N]` sont des études de cas d'audit très bien construites, 4 exercices `[Cas N]` (`hk3-c2-e3`, `hk3-c3-e3`, `hk3-c6-e1`, `hk3-c6-e2`) sont des vestiges d'anciens exercices de programmation Python transformés en grilles textuelles exigeant une sortie clé-valeur stricte (`SUBDOMAIN_GROUP: domain=corp.org total=2 meme_ip=0 noms_meme=NONE autre_ip=2 noms_autres=api.corp.org,vpn.corp.org`). | [server/exercises/b3-hacking.js](file:///home/rd/Desktop/proba/server/exercises/b3-hacking.js#L275-L314), [L430-L469](file:///home/rd/Desktop/proba/server/exercises/b3-hacking.js#L430-L469), [L808-L888](file:///home/rd/Desktop/proba/server/exercises/b3-hacking.js#L808-L888) |
| **SRC-C17-03** | **MINEUR** | Attribution du support original & Métadonnées | Le support officiel `/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/hacking/Cours CEH.pdf` (94 pages, rédigé par **M. ESSOTINA L. Gédéon**) n'est pas cité nominativement dans `b3-hacking.js:44` (qui ne cite que les référentiels génériques CEH v12, PTES, OWASP WSTG). Par ailleurs, `accueil.js:111` annonce `36 flashcards` alors que le cours en contient **69**. | [b3-hacking.js](file:///home/rd/Desktop/proba/server/content/b3-hacking.js#L44), [accueil.js](file:///home/rd/Desktop/proba/server/content/b3-hacking/pages/accueil.js#L111) |

---
