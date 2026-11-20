# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-supervision` — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-supervision`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 5: LANGUAGE_ALIGNMENT

| Dimension | Valeur | Preuve |
|---|---|---|
| Langage **enseigné** | Aucun langage de programmation : concepts de supervision, formules, requêtes PromQL/commandes (affichés pour lecture) | chapitres 1-6 |
| Langage **évalué** | `analyse` (comparaison de chaînes normalisées) pour 18/18 | `server/exercises/b3-supervision/chapitre*.js` (`"language":"analyse"`) |
| Monaco / lab | Éditeur présent (`data-lab`), `data-language="analyse"` | `atelier.html:70-78` |
| Runtime réel | Aucun (pas d'exécution, comparaison locale) | `runner.js` |
| Python 3 | **Mentionné** dans meta de `atelier.html`, `exercices.html`, `examens-exercices.js:206` alors qu'aucun exercice n'est en Python | grep |

**Promesses trompeuses recensées** : `accueil.js:35` (Bac à sable), `accueil.js:41` (code exécutables), `accueil.js:123,173` (Atelier de Code Interactif), `examens-exercices.js:163,193-194,206`, `atelier.html:7,10,58-60` (« Expérimentez librement vos algorithmes de calcul SLA/SLO, de décodage SNMP, de requêtage PromQL »). **Aucune rupture langage/compétence côté exercice** (le B3 répond en texte), mais rupture **promesse/réalité** : un apprenant s'attend à écrire un script de sonde Nagios ou une requête PromQL et ne fait que de la lecture/arithmétique. L'atelier libre est un placebo (starter `ANALYSE: CONFORME`).

**Correction recommandée** : renommer « Atelier d'analyse (études de cas) », retirer « code exécutable », « Python 3 », « Monaco », corriger `&amp;amp;`.

---
