# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-supervision` — Audit de la Progression Pédagogique
> **Navigation Cours `b3-supervision`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 2: PROGRESSION_AUDIT

| Étape | Contenu (source : `chapitreN.js` sections) | Rupture/Risque |
|---|---|---|
| Ch.1 Fondements (public) | Définitions supervision/monitoring/métrologie/audit ; périmètres (4 couches) ; SLA/MTBF/MTTR/Error Budget | Bonne entrée, alignée sur le PPTX (slides 6-14). **Mais** calculs MTBF/MTTR/Error Budget = hors support, et flashcards des ch.2-6 injectées. |
| Ch.2 Architecture & protocoles | Composants/topologies ; SNMP (MIB, OID, v1/v2c/v3) ; Syslog RFC 5424 (PRI) | Exercice `c2-e2` exige Counter32/ifOutOctets non enseignés ; `c2-e3` utilise RFC 3164 (cours = 5424). |
| Ch.3 Nagios & Zabbix | Nagios (plugins, perfdata), Zabbix (agents passif/actif, templates), triggers & escalade | **Rupture** : `c3-e2` (hystérésis) et `c3-e3` (post-mortem) reposent sur des notions absentes de ch.3. |
| Ch.4 Prometheus & Grafana | Architecture TSDB, 4 types de métriques, PromQL/Alertmanager/Grafana | Cohérent avec les 3 exercices (types, `rate()`, silences/routage). |
| Ch.5 Logs / SIEM | Filebeat→Logstash→Elasticsearch ; grok ; EPS & corrélation | `c5-e1` suppose connus POST/403 ; `c5-e3` suppose « force brute », « reverse shell » (hints suffisent à répondre). |
| Ch.6 Alerting/SRE | Fatigue d'alerte, hystérésis, flapping ; capacity planning ; runbooks | `c6-e1` attend « temporisation / debounce » (non enseigné). `c6-e2/e3` bien outillés. |

**Cohérence globale** : l'ordre est logique pour un B3 mais l'hystérésis/flapping (enseignés ch.6) sont mobilisés dès ch.3, et l'apprenant n'a aucun exemple résolu dans le cours avant les exercices (voir Section 3). Les 3 niveaux n1/n2/n3 respectent la progression à l'intérieur d'un chapitre (e1 lecture → e2 calcul → e3 raisonnement).

---
