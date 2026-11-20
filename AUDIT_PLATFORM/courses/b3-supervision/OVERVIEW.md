# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-supervision`
> **Navigation Cours `b3-supervision`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-supervision` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **49** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **28/49 (57.1 % strict)**, **37/49 (75.5 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[13, 12, 12, 12]` |
| **Flashcards** | **43** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **86** tests (`[Cas N]` : 2, `[Question N]` : 16, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **4** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (PARTIELLEMENT CONFIRMÉ) : Prometheus, Grafana et Elastic Stack (ELK) sont bien mentionnés dans `UPDATE_CDP_COURS_Supervision système et réseaux.pdf` (pp. 1, 3, 4, 9 et 24–25 §3.3.5), mais uniquement en ouverture descriptive (les développements PromQL/Logstash/SRE Ch. 4–6 sont extrapolés tandis que les 2 procédures TP Nagios officielles sont ignorées).

---

## SECTION 1: OVERVIEW

- **Cours** : `b3-supervision` — « Supervision & Observabilité B3 » ([server/content/b3-supervision.js](file:///home/rd/Desktop/proba/server/content/b3-supervision.js#L31-L46)).
- **Domaine / niveau** : Exploitation SI — supervision, métrologie, observabilité, SRE — **B3**.
- **Prérequis réels (non déclarés dans le cours)** : réseaux IP/UDP/TCP, administration Linux, notion de journal/HTTP (codes 403, méthode POST supposés connus), notion de SLA ; aucun prérequis explicite n'est affiché sur `index.html`.
- **Objectifs affichés** : distinguer supervision/monitoring/métrologie/audit ; calculer SLA/MTBF/MTTR/Error Budget ; SNMP (MIB-2, v3 USM) et Syslog ; Nagios/Zabbix ; Prometheus/PromQL/Alertmanager/Grafana ; ELK/SIEM ; alerting/flapping/capacity planning/auto-remédiation.
- **Architecture** : 15 fichiers servis dans `b3-supervision/` = 13 pages kit (`index`, `sommaire`, `atelier`, `chapitres/chapitre1..6`, `cartes`, `formules`, `examens`, `exercices`) + `cours.css`, `cours.js`. 6 chapitres × 3 sections (≈ 3,5 à 5,4 k caractères de texte par chapitre, 24 635 caractères au total pour les 6 sections-corps). Gating : **ch.1 public (`free:true`, [chapitre1.js:13](file:///home/rd/Desktop/proba/server/content/b3-supervision/chapitre1.js#L13)), ch.2-6 `free:false`** avec libellé « Réservé B3 et plus » ([pages.js:16](file:///home/rd/Desktop/proba/server/content/b3-supervision/pages.js#L16)) — conforme.
- **QCM** : **49 questions réelles** (`[8,9,8,8,8,8]`) alors que l'accueil affiche « 48 » ([accueil.js:42](file:///home/rd/Desktop/proba/server/content/b3-supervision/pages/accueil.js#L42), `b3-supervision.js` lead « 48 QCM »). **Flashcards : 43 réelles** (13 en ch.1, 6 par chapitre ensuite) — `cartes.html` en affiche bien 43 (`class="fc"` ×43) mais aucune page ne le déclare.
- **Exercices** : 18 (`sup3-c1-e1` … `sup3-c6-e3`), **tous `language:"analyse"`**, 16 au format `[Question N]` (5 questions) et **2 au format `[Cas N]`** rigide (`sup3-c1-e1`, `sup3-c1-e3`). Solutions 18/18 PASS, starters 0/18 passent à vide (briefing).
- **Verdict global : `PARTIELLEMENT CONFORME`** — les 16 exercices Q&R sont de bonne facture et faisables à la main, mais (a) le cours est mince au regard des 2 h 45 annoncées par chapitre, (b) 4 exercices exigent des notions jamais ou tardivement enseignées, (c) les pages d'accueil/atelier/exercices promettent du « code exécutable / Python 3 / Monaco » pour un contenu 100 % analyse, (d) les 3 derniers chapitres (Prometheus, ELK, SRE) et les calculs MTBF/MTTR sortent du support officiel, qui contient en revanche des procédures Nagios ignorées.

### Top constats

| Code | Sév. | Constat | Preuve |
|---|---|---|---|
| **PED-C18-SUP-01** | MAJEUR | **Rupture prérequis** : 4 exercices testent une notion absente ou enseignée plus tard. `sup3-c3-e2` (hystérésis Zabbix, ch.3) : « hystérésis » = **0 occurrence dans chapitre3.js**, enseignée en ch.6 (10 occ., `chapitre6.js`). `sup3-c3-e3` Q5 attend « le post-mortem » : **0 occurrence dans les 6 chapitres** (grep). `sup3-c2-e2` Q4/Q5 : `Counter32`/`ifOutOctets` absents de chapitre2.js (1 seule mention `ifInOctets`). `sup3-c6-e1` Q4 attend « temporisation / debounce » : 0 occurrence en ch.6 (1 « temporis » en ch.3). | grep sur `server/content/b3-supervision/chapitre*.js` ; réponses attendues dans `server/exercises/b3-supervision/chapitre3.js:109`, `chapitre2.js:57`, `chapitre6.js:5` |
| **PED-C18-SUP-02** | MAJEUR | **Compteurs faux sur l'accueil** : 49 QCM réels vs « 48 » affichés ; 43 flashcards réelles jamais annoncées. | [accueil.js:42](file:///home/rd/Desktop/proba/server/content/b3-supervision/pages/accueil.js#L42) ; `chapitre2.js:156-213` (9 questions) ; `chapitre1.js:212` (13 cartes) |
| **PED-C18-SUP-03** | MAJEUR | **Flashcards du ch.1 contaminées** : 7 des 13 cartes du ch.1 (SNMP, Nagios, ELK, Filebeat, fatigue d'alerte, hystérésis) portent sur des notions des ch.2-6, donc non enseignées au moment où l'apprenant les voit ; la carte F6 est un « Qu'est-ce que « La fatigue d'alerte est l'ennemi n°1 de l'astreinte » ? » (question auto-générée absurde dont la réponse recopie la question). | [chapitre1.js:212-246](file:///home/rd/Desktop/proba/server/content/b3-supervision/chapitre1.js#L212-L246) |
| **PED-C18-SUP-04** | MAJEUR | **Biais de longueur QCM** : 28/49 = **57,1 % strict** (37/49 = 75,5 % avec ex-aequo) ; pic ch.6 = 7/8 (87,5 %) ; hasard attendu 25 %. | recalcul `stats_c18.txt` L49-70 |
| **PED-C18-SUP-05** | MAJEUR | **Volume pédagogique inférieur à la promesse** : chaque chapitre annonce « ≈ 2 h 45 » (`time:` identique ×6) pour 3 sections de 1,3 à 2,6 k caractères (≈ 600-900 mots hors tableaux) ; ch.4-6 (Prometheus, ELK, SRE) ≈ 3,5 k caractères chacun pour 3 outils entiers. | `chapitre1.js:12` ; longueurs de sections `stats_c18.txt` |
| **LANG-C18-SUP-01** | MAJEUR | **Promesse trompeuse « code exécutable / Monaco / Python 3 »** pour un cours 100 % `analyse` : `accueil.js:41` « 18 Exercices de code exécutables », `accueil.js:35` « Bac à sable… », `accueil.js:123/173` « Atelier de Code Interactif », `examens-exercices.js:193-194` « Catalogue des 18 Ateliers de Code Interactifs… éditeur Monaco, tests automatisés cachés », `examens-exercices.js:206` meta « ateliers de code interactifs **Python 3** » ; `atelier.html:7,10` « Console interactive **Python 3** pour concevoir et tester des algorithmes de supervision ». | fichiers cités ; HTML `b3-supervision/atelier.html:7,58` et `chapitres/exercices.html:7,56` |
| **LANG-C18-SUP-02** | MAJEUR | **Atelier libre factice** : `atelier.html:72-78` `data-language="analyse"` avec `data-stdin="CHECK_SERVICE srv-web01:80 / SNMPGET 192.168.1.1 … / PROMQL rate(http_requests_total[5m])"` (commandes d'un outil inexistant) et starter `ANALYSE: CONFORME` / `NOTE: Validation des prérequis…` : aucune expérimentation « libre d'algorithmes » n'est possible. | `b3-supervision/atelier.html:60-90` |
| **EX-C18-SUP-01** | MINEUR | 2 exercices au format `[Cas N]` pseudo-programme (`SLA_CALC TOTAL_HOURS=720 OUTAGES=…`, `ERROR_BUDGET SLO=…`) et sortie rigide `SLA: uptime_hours=… availability=…%`, hétérogènes avec les 16 autres (étude de cas Q&R). Calculs corrects et manuels (vérifié : Cas 2 = 360 min = 6 h ; Cas 3 = 14,4 min). | `server/exercises/b3-supervision/chapitre1.js:5` et `:98` |
| **EX-C18-SUP-02** | MINEUR | `sup3-c2-e3` impose le format **RFC 3164** (« Au format RFC 3164, chaque trame commence par une valeur PRI ») alors que le cours enseigne **RFC 5424** (`3164` : 0 occurrence dans les 6 chapitres) et `local4` absent du cours (fourni dans l'énoncé, donc non bloquant). | `chapitre2.js:109` |
| **LANG-C18-SUP-03** | MINEUR | **Double échappement HTML** `&amp;amp;` dans le titre d'onglet : `<title>Atelier d’analyse interactif — Supervision &amp;amp; Observabilité B3</title>` (4 occurrences dans `index.html`, au moins une dans `atelier.html:6`, `exercices.html:6`) — le navigateur affiche littéralement « &amp; ». | `b3-supervision/atelier.html:6`, `chapitres/exercices.html:6` |
| **SRC-C18-SUP-01** | MAJEUR | **Procédures Nagios officielles ignorées** (installation Debian/compilation `nagios-4.5.1`, `htpasswd`, ajout machine NRPE `allowed_hosts`, `check_nrpe`, `define host {…}`) : **0 occurrence** de `apt install`, `nagios.cfg`, `define host`, `check_nrpe`, `htpasswd` dans le cours. Aucune procédure déployable ; remplacée par des questions. | `Procédure Installation NAGIOS.pdf` (3 p.), `Procédure Ajout Machines Nagios.pdf` (9 p.) |
| **SRC-C18-SUP-02** | MAJEUR | **Contenus hors support** : le support (UPDATE PDF 26 p. / 20 p. / PPTX 14 slides) contient 0 occurrence de MTBF, MTTR, SNMPv3, Logstash, Elasticsearch, PromQL (comptage `pdftotext`, SLA ×2 seulement) ; il ne mentionne Prometheus/Grafana/Centreon/Icinga qu'au point 3.3.5 de présentation. Les chapitres 4, 5, 6 et les 3 exercices « MTBF/MTTR/Error Budget » de ch.1 sont donc hors support officiel (extension légitime mais non signalée comme telle). | UPDATE PDF table des matières ; PPTX `slide14.xml` |

---
