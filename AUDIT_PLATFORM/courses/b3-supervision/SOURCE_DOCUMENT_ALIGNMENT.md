# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-supervision` — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-supervision`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SECTION 6: SOURCE_DOCUMENT_ALIGNMENT

Source : `/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/Supervision/` — 5 fichiers (déclarés dans `b3-supervision.js:34`/`sources:`).

| Support | Contenu vérifié | Couverture dans le cours |
|---|---|---|
| `CDP_COURS_Supervision système et réseaux.pptx` (14 slides, `zipfile`) | Définition, objectifs, différences supervision/monitoring/métrologie/audit, périmètre (serveurs, réseau, services, applications) | **Couvert et enrichi** (ch.1) |
| `UPDATE_CDP_…pdf` (26 p.) / `CDP_…_UPDATE.pdf` (20 p.) | 5 chapitres : intro, architecture (serveur, agents, DB, alerte, flux, protocoles de collecte, exemple Nagios), outils open source (critères, Nagios, Zabbix, Centreon, Icinga, Prometheus & Grafana, comparaison, **étude de cas Zabbix**), cas pratique, bonnes pratiques ; objectif : « déployer et sécuriser un serveur de supervision réseau » | Ch.2-3 couvrent architecture/Nagios/Zabbix ; **Centreon et Icinga** : Centreon cité 3× en ch.3, Icinga absent ; **cas pratique Zabbix/déploiement non repris**. Deux versions UPDATE divergentes (20 p. vs 26 p.) non réconciliées. |
| `Procédure Installation NAGIOS.pdf` (3 p.) | apt, utilisateur nagios, compilation 4.5.1, htpasswd, plugins 2.4.0, `nagios -v nagios.cfg` | **0 reprise** |
| `Procédure Ajout Machines Nagios.pdf` (9 p.) | NRPE client, `allowed_hosts`, `check_nrpe`, `define host`, services | **0 reprise** (NRPE cité en théorie seulement ; flashcard ch.3 F4) |

**Écarts** : (1) objectif officiel opérationnel (déploiement) → cours théorique et analytique ; (2) ajout de contenus avancés (MTBF/MTTR/SLO/Error Budget, SNMPv3, Prometheus/PromQL, ELK, SIEM, SRE) absents du support : légitime pour un B3 mais l'accueil le présente comme « Supports de cours officiels B3-IT/B3-RSI » ([b3-supervision.js:`sources`](file:///home/rd/Desktop/proba/server/content/b3-supervision.js#L32-L46)) ; (3) examens officiels/TP absents. Le rapport source G2 (`exec_G2_sources_b3.md` L141, L247) écrit que Prometheus/Grafana sont « absents » du support : **imprécis** — ils sont cités au point 3.3.5 du PDF UPDATE.
**Non inspecté** : captures d'écran des 2 PDF de procédures (4 Mo chacun), images du PPTX.
