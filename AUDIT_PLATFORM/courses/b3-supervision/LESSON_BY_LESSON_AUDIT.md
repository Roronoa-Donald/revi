# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-supervision` — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-supervision`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 3: LESSON_BY_LESSON_AUDIT

Fichiers : `server/content/b3-supervision/chapitreN.js` (`sections:` L27-30, `questions:` L156-213, `flashcards:` L197-213). Chaque chapitre contient : situation, 4 objectifs, 3 sections, méthode, résumé, checklist (5), notions (6), pièges (4), maîtrise (5), QCM, flashcards. Aucune « troncature `leadParts` » visible côté leçon ; une seule explication QCM courte (< 70 car.) : ch.5 Q5 « Kibana est accessible sur le port 5601/TCP par défaut. » (reformulation de la question, sans valeur pédagogique).

| Ch. | Titre / lignes | Sections (car.) | Flash | QCM (total / biais strict / ex-aequo / répartition bonnes réponses) | Constats pédagogiques |
|---|---|---|---|---|---|
| 1 (public) | Fondements… (`chapitre1.js`, `questions:161`, `flashcards:212`) | Définitions (1 659) ; Périmètre (2 624) ; SLA/MTBF/MTTR/Error Budget (2 321) | **13** (dont **7 hors chapitre**) | 8 / 3 (37,5 %) / 2 / [2,2,2,2] | Section la plus claire (tableaux comparatifs). Prérequis non déclarés. Flashcards F1-F7 hors chapitre + F6 malformée. |
| 2 | Architecture & protocoles (`:156`, `:213`) | Composants (2 050) ; SNMP (2 258) ; Syslog (1 977) | 6 | **9** / 5 (55,6 %) / 1 / [2,3,2,2] | **9 questions : écart à la norme 8**. Cartes bien ciblées (ports 161/162, USM, PRI, OID ifOperStatus). |
| 3 | Nagios & Zabbix (`:162`, `:213`) | Nagios (1 686) ; Zabbix (1 782) ; Triggers & escalade (1 593) | 6 | 8 / 3 (37,5 %) / 2 / [2,1,3,2] | Section triggers courte (1,6 k) alors qu'elle porte 2 exercices (hystérésis, escalade) ; « hystérésis » et « post-mortem » absents. |
| 4 | Prometheus & Grafana (`:146`, `:197`) | TSDB (1 534) ; types de métriques (1 695) ; PromQL/Alertmanager/Grafana (1 289) | 6 | 8 / 5 (62,5 %) / 2 / [2,2,1,3] | Section PromQL/Alertmanager/Grafana = 1,3 k caractères pour 3 outils ; exercices pourtant exigeants (silences, routage). |
| 5 | Logs/SIEM (`:156`, `:207`) | Architecture (1 492) ; grok (1 496) ; EPS/SIEM (1 463) | 6 | 8 / 5 (62,5 %) / 2 / [3,2,2,1] | Format Combined Nginx bien posé (L66). Explication Q5 tronquée. |
| 6 | Alerting/SRE (`:149`, `:200`) | Fatigue d'alerte (1 683) ; flapping (1 304) ; capacity/runbooks (1 422) | 6 | 8 / **7 (87,5 %)** / 0 / [2,2,2,2] | Meilleur contenu technique mais biais de longueur quasi systématique (7/8). |
| **Total** | | 24 635 car. de corps | **43** | **49** / **28 (57,1 %)** / 9 / – | |

**Pages transversales**
- `index.html` / `sommaire.html` : « 48 Questions de QCM corrigées » faux (49) ; « 18 Exercices de code exécutables » (`accueil.js:41`) faux.
- `chapitres/cartes.html` : 43 cartes, aucune annonce de nombre.
- `chapitres/formules.html` : tableaux de synthèse (SLA, Syslog PRI, PromQL…) – utile, contient 0 occurrence parasite.
- `chapitres/examens.html` : Contrôle continu + Examen final (scénarios de conception). **Non exposés par une correction** dans les pages ; c'est un sujet sans barème ni corrigé visible (à confirmer dans `examens-exercices.js`).
- `chapitres/exercices.html` : titre « Catalogue des 18 Ateliers de Code Interactifs », meta Python 3, lead « programmation pratique de manière méthodique… éditeur Monaco, tests automatisés cachés » ([examens-exercices.js:193-206](file:///home/rd/Desktop/proba/server/content/b3-supervision/pages/examens-exercices.js#L193-L206)).

**Test « vrai apprenant B3 »** : comprend les ch.1, 2, 4 ; décroche aux ch.3 (triggers) et 5-6 faute d'exemples résolus ; ne trouve jamais « post-mortem » ni « temporisation » avant de devoir les écrire.

---
