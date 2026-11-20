# Audit Pédagogique, Exercices, Langage & Sources — `b3-voip` (Téléphonie VoIP B3)
> **Navigation Cours `b3-voip`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-voip` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **18/48 (37.5 % strict)**, **31/48 (64.6 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **44** cartes (annoncé accueil : `36`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **93** tests (`[Cas N]` : 2, `[Question N]` : 16, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **4** |

---

## SECTION 1: OVERVIEW

- **Identifiant canonique / Dossier** : `b3-voip` (`server/courses.js`, `server/content/b3-voip.js`, `server/content/b3-voip/`, `server/exercises/b3-voip/b3-voip.js`)
- **Domaine** : Téléphonie sur IP (ToIP / VoIP), numérisation vocale, protocoles SIP/SDP/RTP/RTCP, déploiement et dialplan Asterisk IPBX, QoS, dimensionnement Erlang B, traversée NAT et sécurité ToIP
- **Niveau visé** : **B3** (Bachelor 3 / L3 Ingénierie Systèmes & Réseaux)
- **Prérequis déclarés (`scripts/course-kit.js`)** :
  - `ccna` (*CCNA Réseau & Routage B2*)
  - `linux` (*Administration Linux B2*)
- **Objectifs pédagogiques globaux (`server/content/b3-voip.js:31-42`)** : Maîtriser la numérisation vocale (Nyquist-Shannon, G.711 A-law/µ-law), le calcul de bande passante avec en-têtes IP/UDP/RTP et le modèle E (facteur R, score MOS), les protocoles SIP (RFC 3261), SDP (RFC 4566), RTP/RTCP (RFC 3550), le déploiement d'un IPBX Asterisk (`sip.conf`/`pjsip.conf`, `voicemail.conf`, softphones), la programmation du dialplan (`extensions.conf`, masques `_X`/`_Z`/`_N`, SVI/IVR), le dimensionnement de trunks par Erlang B, la QoS (DSCP EF 46, CoS 5, Voice VLAN), la traversée NAT (STUN/TURN/ICE) et la sécurité/fonctions d'entreprise (files ACD `queues.conf`, LCR, IAX2, SIP TLS, SRTP, Fail2ban).
- **Architecture générée** :
  - **13 fichiers HTML générés** dans `b3-voip/` (+ 2 assets `cours.css`, `cours.js`, soit 15 fichiers) : `index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html` (`pages/examens-exercices.js`), `chapitres/exercices.html` (`pages/examens-exercices.js`). Note : le nom de fichier `chapitres/examens.html` (au lieu de `simulateur-examen.html` ou `examen-blanc.html`) et la liste générique dans `chapitres/exercices.html` reflètent le gabarit propre à ce module ; tous deux sont correctement liés dans la navigation.
  - **6 chapitres** : Module 1 (`free: true`, accès libre) ; Modules 2 à 6 (`free: false`, badge `Réservé B3 et plus` via `lockLabel: 'Réservé B3 et plus'` dans `server/content/b3-voip/pages.js:16`, protégés par `server/middleware/access-control.js:91-104` et `middleware.js`).
  - **48 QCM formatifs** (`8 × 6`, 4 options par question, distribution `[12, 12, 12, 12]` parfaite).
  - **44 flashcards réelles** (`14` en Ch.1 + `6 × 5` en Ch.2–6), en contradiction avec les **36 cartes** annoncées sur `index.html`, `sommaire.html` et `cartes.html`.
  - **18 exercices** (`vo3-c1-e1` à `vo3-c6-e3`, `3` par chapitre), tous en `language: "analyse"`.
  - **2 examens blancs corrigés** (CC 1 h 30 + EF 2 h 00) sur `chapitres/examens.html`.
- **Verdict global** : **`NON CONFORME`**
  - Le cours présente des bases théoriques solides, rigoureuses sur les RFC/ITU-T, sans tutoiement ni rupture de prérequis B2→B3, et `16/18` exercices sont des études de cas contextualisées pertinentes. En revanche, **des promesses mensongères généralisées d'exercices de code Python 3 / exécutables**, **8 flashcards corrompues/hors-sujet injectées en tête du Chapitre 1** (faussant le compteur affiché `36` vs `44`), **une erreur mathématique contradictoire dans le corrigé d'Erlang B de l'Examen Final**, **une hétérogénéité et rigidité de notation `analyse` causant des faux négatifs**, et **l'absence totale de TP Asterisk réel et d'épreuve B3 dans `/epreuves/`** rendent l'ensemble non conforme aux standards de qualité attendus en Bachelor 3.

### Synthèse des constats prioritaires

| ID | Gravité | Catégorie | Constat synthétique & preuve |
|---|---|---|---|
| **LANG-C18-01** | **CRITIQUE** | Alignement langage | **`index.html`, `sommaire.html`, `atelier.html` et `exercices.html` promettent du code exécutable / Python 3** alors que 18/18 exercices et l'atelier sont en `analyse` textuelle (`pages/accueil.js:109,133,190,239,272`, `pages/examens-exercices.js:639-652`). |
| **PED-C18-01** | **CRITIQUE** | Flashcards / Contenu | **8 flashcards hors-chapitre (Ch.2 à Ch.6) et malformées injectées dans Ch.1** (`chapitre1.js:198-206`), portant le total à **44** au lieu des **36** annoncées partout (`accueil.js:139,196`, `cartes-formules.js:308`). |
| **PED-C18-02** | **MAJEUR** | Exactitude mathématique | **Contradiction Erlang B dans le corrigé de l'Examen Final** (`pages/examens-exercices.js:550-553`) : `N = 24` apparaît deux fois avec `1.2%` puis `0.99%`, et les valeurs `0.019`/`0.012`/`0.0099` sont fausses (valeurs réelles pour $A=15$ : $B(23,15)=1.354\%$, $B(24,15)=0.839\%$). |
| **PED-C18-03** | **MAJEUR** | Psychométrie QCM | **Biais de longueur de la bonne réponse = 64,6 % ex-aequo (31/48)** et 37,5 % strict (18/48), culminant à **87,5 % ex-aequo (7/8) en Ch.6** et **75,0 % en Ch.4**. |
| **EX-C18-01** | **MAJEUR** | Notation `analyse` | **Faux négatifs sur réponses humaines légitimes** dans les exercices `[Question N]` et `[Cas N]` dus à `ANALYSE_UNIT_SUFFIX` incomplet (`Hz`, `us`, `octets/s`, `B`) et à l'intolérance aux espaces/libellés naturels (`vo3-c1-e1`, `vo3-c1-e3`, `vo3-c3-e2`, `vo3-c5-e2`, `vo3-c6-e2`). |
| **EX-C18-02** | **MAJEUR** | Format & Catalogue | **Hétérogénéité de format (`2` `[Cas N]` avec syntaxe Python `int(...)` dans le brief vs `16` `[Question N]`)** et **catalogue `chapitres/exercices.html` générique** (`Exercice 1.1..6.3` sans aucun titre réel d'exercice, `pages/examens-exercices.js:617-633`). |
| **SRC-C18-01** | **MAJEUR** | Sources & TP | **Aucun TP pratique Asterisk/Linux réel** malgré l'unique source VoIP dédiée (`Pratique ToIP VoIP.pdf`, 16 p. de TP installation & configuration) ; **2 PDF hors sujet** non nettoyés dans `COURS_B3/Semestre II/Telephonie_voix_IP/` ; **0 épreuve B3** dans `/epreuves/` (`SRC-E55`). |
| **PED-C18-04** | **MINEUR** | Qualité HTML / Données | **Double préfixe de titre et entité `&amp;amp;` doublement échappée** dans `b3-voip/index.html:6,9` ; données personnelles réelles de l'auteur PDF (`706438029`, `assoum1024@gmail.com`) exposées en exemple dans `chapitre3.js` ; coquille `menu-acceuil` (`chapitre4.js`). |

---
