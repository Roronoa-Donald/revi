# Audit du cours : `droit` — Droit Informatique (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `droit`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/droit/chapitre1.js` à `chapitre6.js`)

| ID | Ch. | Niv. | Langage | Titre | Format | Tests | Exécution Solution | Starter vide | Anomalies détectées |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| `dr2-c1-e1` | 1 | `n1` | `analyse` | La livraison en retard de la société TechImport | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | Droit français (Lyon, €), hors support MILILA |
| `dr2-c1-e2` | 1 | `n1` | `analyse` | La licence de gestion annulée de l'association LireEnLigne | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | Dol civiliste en €, hors support MILILA |
| `dr2-c1-e3` | 1 | `n2` | `analyse` | Le choix du statut de la startup Filament | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | Droit des sociétés français (€) au lieu d'OHADA |
| `dr2-c2-e1` | 2 | `n1` | `analyse` | Le formulaire d'inscription du site Kiféco | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | RAS (ancré à Lomé, pertinent) |
| `dr2-c2-e2` | 2 | `n1` | `analyse` | La fiche d'adhésion du club Athlé Santé | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | RAS (ancré à Lomé, données sensibles) |
| `dr2-c2-e3` | 2 | `n2` | `analyse` | Le fichier clients de l'imprimeure Mosaïque | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | RAS (ancré à Kara, opérations de traitement) |
| `dr2-c3-e1` | 3 | `n2` | `analyse` | Les enseignements de l'affaire Cambridge Analytica | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | RAS (fidèle au support MILILA) |
| `dr2-c3-e2` | 3 | `n1` | `analyse` | La page d'information de la ville de Sokodé | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | RAS (qualification haine / fake news / diffamation) |
| `dr2-c3-e3` | 3 | `n2` | `analyse` | Le bilan de l'agence Vibration | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS (nomophobie, FOMO, vibrations fantômes, selfitisme) |
| `dr2-c4-e1` | 4 | `n1` | `analyse` | La diffamation du compte « VeriteLome » | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | Invoque la loi française à Lomé (`Hints[2]` : *« Parlement français »*) |
| `dr2-c4-e2` | 4 | `n2` | `analyse` | La frise chronologique du dossier de Me Adjovi | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | RAS (frise 1950–2019) |
| `dr2-c4-e3` | 4 | `n2` | `analyse` | Le photographe plagié et les traités de l'OMPI | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | Photographe à Lomé réclamant des euros (€) |
| `dr2-c5-e1` | 5 | `n2` | `analyse` | Le licenciement de M. Kodjo chez NovaData | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | Droit du travail français (1/4 mois/an, €) dans le chapitre RGPD |
| `dr2-c5-e2` | 5 | `n2` | `analyse` | L'amende de la société VegaData | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | RAS (calcul du plafond RGPD 20 M€ / 4 % CA) |
| `dr2-c5-e3` | 5 | `n1` | `analyse` | Les demandes de Mme Tchandana | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | RAS (droits d'accès, rectification, effacement, délai 1 mois) |
| `dr2-c6-e1` | 6 | `n1` | `analyse` | Le contrôle de l'IPDCP chez Fluxo Togo | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | RAS (art. 55, 68, 93 loi 2019-014) |
| `dr2-c6-e2` | 6 | `n2` | `analyse` | Le traitement clandestin du laboratoire Biolyo | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | RAS (art. 79 et 86, FCFA, négligence vs intentionnel) |
| `dr2-c6-e3` | 6 | `n2` | `analyse` | Trois dossiers sur le bureau de l'Instance | `[Question N]` | 5 | PASS (5/5) | Rejeté (0/5) | RAS (art. 86, 87, 93 loi 2019-014) |

### Zoom sur les exercices défectueux ou désalignés
1. **`dr2-c1-e1`, `dr2-c1-e2`, `dr2-c1-e3` (`server/exercises/droit/chapitre1.js:9-160`) et `dr2-c5-e1` (`server/exercises/droit/chapitre5.js:9-64`)** : Ces 4 exercices sont des vestiges d'un référentiel de BTS/Bachelor français (contrat à Lyon en euros, arbitrage SARL/SAS français, calcul d'indemnité légale de licenciement française à 1/4 de mois de salaire par année d'ancienneté en euros). Ils sont en décalage avec le cours de M. MILILA dispensé au Collège de Paris Supérieur Togo.
2. **`dr2-c4-e1` (`server/exercises/droit/chapitre4.js:9-59`)** : Met en scène Mme Ayélé, boulangère *« établie au marché de Lomé »* victime de diffamation par le compte `VeriteLome`, mais exige d'invoquer l'article 29 de la loi française de 1881 et l'article 9 du Code civil en affirmant dans l'indice 3 (`L46`) : *« Ce texte est voté par le Parlement français »*. Un commerçant à Lomé relève de la juridiction togolaise, pas du Parlement français.

---
