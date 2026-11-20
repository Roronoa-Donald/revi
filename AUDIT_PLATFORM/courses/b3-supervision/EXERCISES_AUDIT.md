# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-supervision` — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-supervision`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 4: EXERCISES_AUDIT

### 1. Évaluation sur les 12 critères

1. **Clarté des énoncés** : bonne sur les 16 Q&R (contexte nommé, données complètes, format par question dans le starter : « Questions 1 et 3 : un mot… »).
2. **Contextualisation B3** : très bonne (ValRomane, Portval, FortVille, Aquaparc, NovaGrid, StudioSon, LivrExpress…).
3. **Prérequis** : **4 ruptures** (SUP-01) + RFC 3164.
4. **Faisabilité humaine** : 18/18 faisables sans outil ; arithmétique vérifiée à la main sur `c1-e1`, `c2-e1` (264), `c4-e2` (10,67 ; 4 ; 14,67), `c5-e3` (8 min), `c6-e3` (55/45/47 min).
5. **Format de réponse** : explicite pour les Q&R ; `[Cas N]` : format de sortie complet dans l'énoncé (`SLA: … availability=…%`).
6. **Starter** : 0/18 valide à vide (briefing).
7. **Exemple visible** : 18/18 présent (note : l'exemple d'un autre scénario résout complètement la question type, ex. `c2-e1` Saint-Roch).
8. **Hints** : 3 par exercice, progressifs ; le 3e hint **donne quasi la solution** (ex. `c3-e3` « 1. Niveau 2 théorique = 02 h 10 + 15 min… 5. Le document sans blâme du SRE »). Le flag « TUTOIEMENT_HINTS » du briefing sur `c2-e1`, `c2-e2`, `c4-e1`, `c4-e2` **n'est pas confirmé** (recherche de tu/ton/ta/tes sur les hints : aucune forme de tutoiement, impératifs au vouvoiement) → faux positif de l'heuristique.
9. **Tests** : tolérants (variantes `1||le code 1`, `02:25||02h25||02 h 25`, `37||37 minutes||37 min`) ; comparaison `analyse` normalisée (accents, casse, virgule/point) dans `runner.js`.
10. **Exactitude des solutions** : 18/18 PASS.
11. **Fuite de solution** : non (`toClient()`), mais hints très révélateurs (cf. 8).
12. **Homogénéité** : 16 Q&R / 2 `[Cas N]` → `EX-C18-SUP-01`.

### 2. Tableau exhaustif des 18 exercices (`server/exercises/b3-supervision/chapitre1.js` à `chapitre6.js`)

| ID | Ch | Titre | Langage | Format | Clarté | Faisabilité humaine / prérequis | Solution | Verdict |
|---|---|---|---|---|---|---|---|---|
| `sup3-c1-e1` | 1 | Calculateur de Disponibilité SLA, MTBF et MTTR | analyse | `[Cas N]` ×3 | formules + format de sortie dans l'énoncé | Oui (3 cas, 1-3 pannes) ; « non_calculable » défini dans l'énoncé | PASS 3/3 | PARTIELLEMENT CONFORME (format rigide hétérogène) |
| `sup3-c1-e2` | 1 | MTBF et MTTR du service de paiement PayFlux | analyse | `[Question N]` ×5 | très claire (journal d'incidents) | Oui ; 4 pannes, 129 450 min, MTTR 37,5 | PASS 5/5 | CONFORME |
| `sup3-c1-e3` | 1 | Auditeur de Respect SLO et Budget d'Erreur | analyse | `[Cas N]` ×3 | formules numérotées 1-6 | Oui ; 14,4 min vérifié ; Error Budget n'est pas dans le support | PASS 3/3 | PARTIELLEMENT CONFORME (format rigide) |
| `sup3-c2-e1` | 2 | Protocoles de collecte du campus ValRomane | analyse | `[Question N]` ×5 | claire | Oui (264 équipements) | PASS 5/5 | CONFORME |
| `sup3-c2-e2` | 2 | Décoder les OIDs MIB-2 (Portval) | analyse | `[Question N]` ×5 | claire | Oui sauf Q4 `Counter32` / Q5 `ifOutOctets` non enseignés (hint 4-5 aident) | PASS 5/5 | PARTIELLEMENT CONFORME (prérequis) |
| `sup3-c2-e3` | 2 | Facility et sévérité : trames syslog FortVille | analyse | `[Question N]` ×5 | claire | Oui ; RFC 3164 vs cours RFC 5424 ; facilities données | PASS 5/5 | PARTIELLEMENT CONFORME (incohérence de RFC) |
| `sup3-c3-e1` | 3 | Plugins Nagios d'Aquaparc | analyse | `[Question N]` ×5 | claire | Oui (codes 0-3 enseignés) | PASS 5/5 | CONFORME |
| `sup3-c3-e2` | 3 | Trigger Zabbix à hystérésis NovaGrid | analyse | `[Question N]` ×5 | claire, règles dans l'énoncé | Oui **mais hystérésis/flapping enseignés en ch.6** | PASS 5/5 | PARTIELLEMENT CONFORME (rupture chronologique) |
| `sup3-c3-e3` | 3 | Escalade et acquittement : NAS StudioSon | analyse | `[Question N]` ×5 | claire (politique donnée) | Oui ; Q5 « post-mortem » jamais enseigné (0 occ.) | PASS 5/5 | PARTIELLEMENT CONFORME (prérequis) |
| `sup3-c4-e1` | 4 | Les 4 types de métriques StreamVOD | analyse | `[Question N]` ×5 | claire | Oui | PASS 5/5 | CONFORME |
| `sup3-c4-e2` | 4 | Le rate() LivraisonPlus | analyse | `[Question N]` ×5 | claire | Oui ; 300 s, 10,67 | PASS 5/5 | CONFORME |
| `sup3-c4-e3` | 4 | Alertmanager : silences et routage ShopExpress | analyse | `[Question N]` ×5 | claire | Oui (silence/groupement/routage enseignés) | PASS 5/5 | CONFORME |
| `sup3-c5-e1` | 5 | Journaux d'accès Nginx LivrExpress | analyse | `[Question N]` ×5 | claire | Oui ; POST/403 supposés connus (B1/B2) | PASS 5/5 | CONFORME |
| `sup3-c5-e2` | 5 | Débit de journaux PrimStyle (EPS) | analyse | `[Question N]` ×5 | claire (+200 % = ×3 piège pédagogique voulu) | Oui ; seuil 750 | PASS 5/5 | CONFORME |
| `sup3-c5-e3` | 5 | Corréler trois sources : ComptaPlus | analyse | `[Question N]` ×5 | claire | Oui ; « reverse shell » non enseigné, port 4444 deviné via hint | PASS 5/5 | CONFORME (avec réserve hint) |
| `sup3-c6-e1` | 6 | Flapping du capteur Datalium | analyse | `[Question N]` ×5 | claire | Oui sauf Q4 « temporisation/debounce » non enseigné | PASS 5/5 | PARTIELLEMENT CONFORME (prérequis) |
| `sup3-c6-e2` | 6 | Saturation du disque SerenData | analyse | `[Question N]` ×5 | claire | Oui ; 45 Go/sem., 16 sem., 6,43 Go/j | PASS 5/5 | CONFORME |
| `sup3-c6-e3` | 6 | Panne détectée trop tard : Redis MediaPlace | analyse | `[Question N]` ×5 | claire | Oui ; 55 min, 45 min, 47 min | PASS 5/5 | CONFORME |

Bilan : **10 CONFORME, 8 PARTIELLEMENT CONFORME, 0 NON CONFORME**.

---
