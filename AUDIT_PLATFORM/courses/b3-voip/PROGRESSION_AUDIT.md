# Audit Pédagogique, Exercices, Langage & Sources — `b3-voip` (Téléphonie VoIP B3) — Audit de la Progression Pédagogique
> **Navigation Cours `b3-voip`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 2: PROGRESSION_AUDIT

### Cohérence avec les prérequis (`ccna`, `linux`) et progression B3
- **Prérequis (`scripts/course-kit.js`)** : `b3-voip` déclare `ccna` (routage IP, VLANs, QoS de base) et `linux` (administration Debian/Ubuntu, services, pare-feu `iptables`, journaux `/var/log/`). Cette articulation est **cohérente** : les chapitres 1–2 mobilisent IP/UDP/ports/latence vus en CCNA, et les chapitres 3–6 mobilisent `/etc/asterisk/`, les droits Linux (`/usr/share/asterisk/sounds/`), `iptables` et `fail2ban` vus en Linux B2.
- **Arc de progression interne (Modules 1 → 6)** :
  1. **Module 1 (Couche physique/acoustique & débit)** : RTC → ToIP → Nyquist-Shannon (8 kHz) → G.711 → codecs (G.729, G.722, Opus) → overhead IP/UDP/RTP → modèle E & MOS.
  2. **Module 2 (Protocoles temps réel)** : Signalisation SIP (RFC 3261) → négociation média SDP (RFC 4566) → transport RTP/RTCP et gigue (RFC 3550).
  3. **Module 3 (Mise en œuvre IPBX Asterisk)** : Architecture modulaire (`chan_sip`/`chan_pjsip`/`chan_iax2`), `/etc/asterisk/`, `sip.conf`, `voicemail.conf`, softphones.
  4. **Module 4 (Logique d'appel)** : Dialplan `extensions.conf`, contextes, priorités, pattern matching (`_X`, `_Z`, `_N`), `${EXTEN}`, SVI/IVR (`Background`, `WaitExten`, `s/t/i/h`).
  5. **Module 5 (Ingénierie réseau & trafic)** : Erlang B / GoS, QoS L2/L3 (Voice VLAN 802.1Q, CoS 5, DSCP EF 46 / LLQ), traversée NAT (STUN, TURN, ICE, SIP ALG).
  6. **Module 6 (Production entreprise & sécurité)** : Files ACD (`queues.conf`), interconnexion multi-sites (SIP vs IAX2), LCR, SIP TLS (5061) & SRTP (RFC 3711), Fail2ban.
- **Points de rupture identifiés** :
  - **Rupture théorique/pratique (Ch.3–Ch.6)** : Le cours enseigne pas à pas l'installation et la configuration Linux d'Asterisk (`sip.conf`, `extensions.conf`, `voicemail.conf`, `queues.conf`, `asterisk -rvvv`, `fail2ban`), puis n'offre **aucun shell Linux ni environnement Asterisk** pour manipuler ou vérifier une configuration réelle — tout retombe sur des exercices `analyse` sur table (`[Question N]`) ou des calculateurs en grille (`[Cas N]`).
  - **Dissonance `chan_sip` vs `chan_pjsip`** : Les flashcards de Ch.1 (`chapitre1.js:201-202`) précisent à juste titre que *« `chan_sip` a été retiré à partir d'Asterisk 21 »* et que *« `sip.conf` est historique »* (remplacé par `pjsip.conf` / `PJSIP/`). Pourtant, Ch.3, Ch.4, Ch.6, `formules.html`, `examens.html` et 5 exercices (`vo3-c3-e1`, `vo3-c4-e1`, `vo3-c4-e2`, `vo3-c6-e1`, `vo3-c6-e3`) continuent d'enseigner et d'évaluer exclusivement `sip.conf` et `Dial(SIP/...)` sans jamais montrer la syntaxe `pjsip.conf` ni `Dial(PJSIP/${EXTEN})`.
  - **Rupture de progression Ch.1 (`vo3-c1-e1` vs `e2/e3`) et Ch.5 (`vo3-c5-e3` vs `e1/e2`)** : En Ch.1 (`n1`), `vo3-c1-e1` impose une grille rigide à syntaxe Python (`CODEC:... | PAYLOAD:...`), suivie de deux cas d'étude rédigés en français (`e2`, `e3`). Même bascule brutale en Ch.5 (`n3`, `vo3-c5-e3`) qui passe soudain à une grille `LOCAL:... | OBSERVATION:MAPPAGES_IDENTIQUES | SUITE:VERIFIER_ICE` sans lien avec les 16 autres exercices du cours.

---
