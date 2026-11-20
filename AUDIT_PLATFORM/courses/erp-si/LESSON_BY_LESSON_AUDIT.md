# Audit du cours : `erp-si` — ERP & Systèmes d'Information (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `erp-si`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Système d'Information & PGI (`server/content/erp-si/chapitre1.js`)
- **Contenu** : 4 sections claires et nuancées (L30-105), 5 pièges (L118-124), méthode en 5 étapes (L126-133), 6 flashcards (L160-167).
- **Défaut dans les explications du QCM (`chapitre1.js:108-110`)** :
  - **Q1 (L108)** : Les options sont `[0: "Ventes, Achats...", 1: "CPU, RAM...", 2: "Matériel, Logiciel..."]`, mais l'explication `exp` dit : *« La deuxième liste ne décrit que du matériel ; la troisième rassemble des activités et données »* — l'explication inverse l'ordre des options 0 et 2.
  - **Q2 (L109)** : L'explication `exp` affirme : *« Un ERP relie des fonctions métier et des données ; **ni la 3D ni l’absence de mot de passe ne sont nécessaires** »*, faisant référence à d'anciens distracteurs fantaisistes qui ne figurent plus dans `opts` !
  - **Q3 (L110)** : L'explication `exp` affirme : *« **une salle de serveurs et un entrepôt physique** ne désignent pas cet isolement »*, alors que les distracteurs actuels parlent de *data warehouse* décisionnel et de serveur isolé du réseau.
- **QCM (8 questions, L107-116)** : Distribution `[3, 3, 2]`, biais de longueur de **4/8 (50 %)** strict.
- **Incohérence de registre** : Dans `mastery` (`chapitre1.js:154-157`), mélange tutoiement/vouvoiement (*« Révise... »*, *« Entraînez-vous... »*, *« passe à... »*), reproduit à l'identique dans les chapitres 2 à 6.

### Chapitre 2 — Automatisation des processus & RPA (`server/content/erp-si/chapitre2.js`)
- **Contenu** : 4 sections solides sur BPMN 2.0, les workflows hiérarchiques et la RPA Attended/Unattended (L30-110).
- **QCM (8 questions, L112-121)** : Distribution `[2, 2, 4]`. **Biais de longueur** : **5/8 (62,5 %)** des bonnes réponses sont strictement les plus longues (Q1, Q2, Q3, Q5, Q6).

### Chapitre 3 — Intégration du SI & Architectures (`server/content/erp-si/chapitre3.js`)
- **Contenu** : 4 sections claires sur Point-à-Point vs ESB/iPaaS, les 4 fonctions du middleware, EDI/XML/JSON et ETL vs ELT (L30-90).
- **QCM (8 questions, L92-101)** : Distribution `[3, 3, 2]`, biais de longueur de **4/8 (50 %)** strict.

### Chapitre 4 — Processus métiers & Cycles ERP (`server/content/erp-si/chapitre4.js`)
- **Contenu** : 4 sections très pédagogiques sur Porter, P2P + *Three-Way Matching*, O2C (avec écritures comptables associées) et MRP I/II (L30-101).
- **Bug mathématique bloquant dans le QCM (Q7, `chapitre4.js:110`)** :
  - Question : *« Quelle formule définit le Besoin Net en gestion de production ? »*
  - Option 0 (`correct: 0`) : `max(0, Besoin Brut - Stock Initial - Réceptions Prévues + Stock Sécurité)`
  - Option 1 (comptée fausse !) : `max(0, Besoin Brut + Stock Sécurité - Stock Initial - Réceptions Prévues)`
  - Par commutativité de l'addition, **les options 0 et 1 sont strictement égales** ! De plus, l'indice 1 de l'exercice `erp2-c4-e3` (`server/exercises/erp-si.js:612`) enseigne justement la forme de l'option 1 (*« besoins bruts augmentés du stock de sécurité »* moins les ressources). Un étudiant qui coche l'option 1 a 100 % raison mathématiquement et pédagogiquement mais est sanctionné comme faux.
- **QCM (8 questions, L103-112)** : Distribution `[3, 3, 2]`, biais de longueur de **4/8 (50 %)** strict (5/8 ex-aequo).

### Chapitre 5 — Modules fonctionnels de l'ERP (`server/content/erp-si/chapitre5.js`)
- **Contenu** : 4 sections complètes et bien illustrées sur la comptabilité en partie double, la valorisation des stocks (CMUP, FIFO, LIFO, formule de Wilson), le CRM et le SIRH (L30-100).
- **QCM (8 questions, L102-111)** : Distribution `[2, 3, 3]`. **Biais de longueur** : **5/8 (62,5 %)** strictement les plus longues (6/8 = 75 % ex-aequo).

### Chapitre 6 — Déploiement, Urbanisation & Avenir des ERP (`server/content/erp-si/chapitre6.js`)
- **Contenu** : 4 sections sur On-Premise vs SaaS, les 6 phases du projet ERP (*Big Bang* vs *Phasing*), l'urbanisation du SI et l'ERP composable / MACH (L30-93).
- **Coquille typographique** : À la ligne `chapitre6.js:85`, répétition du mot *« monolithique »* : *« Le modèle historique de l’ERP **monolithique monolithique** ultra-lourd »*.
- **QCM (8 questions, L95-104)** : Distribution `[3, 2, 3]`. **Biais de longueur** : **5/8 (62,5 %)** strictement les plus longues.

---
