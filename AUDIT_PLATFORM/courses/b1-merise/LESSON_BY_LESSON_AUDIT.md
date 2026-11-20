# Audit du cours : b1-merise — Modélisation (MERISE) (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-merise`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Le système d'information et l'entreprise (`server/content/b1-merise/chapitres-1-3.js`, `b1-merise/chapitres/chapitre1.html`)
- **A–B** : Clair et bien illustré (exemple de la pizzeria). **Coquilles françaises** dans `chapitre1.html:84` (`"La information"` au lieu de `"L'information"`) et `chapitre1.html:119` (`"le membrane"` au lieu de `"la membrane"`).
- **C–E** : 8 QCM exacts (`chapitre1.html`).

### Chapitre 2 — La méthode MERISE : niveaux et étapes (`chapitres-1-3.js`)
- **A–E** : Très bonne structuration des 3 niveaux, des 6 modèles et de l’exemple du taux de TVA. **Amélioration notable vs PDF source** : corrige la coquille du PDF (`SUPPORT_CONCEPTION_MEDELISATION_SI.pdf:778-779` qui écrivait `MOT : Modèle Organisationnel des Données` et `MOpT : Modèle Opérationnel des Données`) en attribuant bien `MCT / MOT / MOpT` aux **traitements** et en unifiant la terminologie (`logique/organisationnel` vs `MLT/MPT` contradictoire en page 58 du PDF). 8 QCM exacts.

### Chapitre 3 — Dictionnaire de données et dépendances fonctionnelles (`chapitres-1-3.js`)
- **A–E** : Clair sur la typologie des propriétés (élémentaire, composée, calculée écartée du MCD) et la matrice des DF. **Défaut rédactionnel** (`chapitres-1-3.js:365`) : phrase familière et auto-contradictoire laissée au propre (`"NumClt → VilleClt est suspecte si deux clients d'une même ville… si, ça marche — mais VilleClt → NumClt est fausse."`). 8 QCM exacts.

### Chapitre 4 — Le modèle conceptuel des données (MCD) (`server/content/b1-merise/chapitres-4-6.js`)
- **A–E** : Pédagogie efficace sur entité, occurrence, identifiant et lecture des cardinalités « depuis l’entité ornée ». **Manque** : aucune mention des associations réflexives, de l’identification relative ni de la pseudo-entité (présentes dans le support brut p. 50–54). 8 QCM exacts.

### Chapitre 5 — Le modèle logique des données (MLD relationnel) (`chapitres-4-6.js`, `b1-merise/chapitres/chapitre5.html`)
- **A–E** : Règles de passage bien présentées ; nuance rigoureuse sur l’intégrité référentielle (`clé primaire ou unique existante, sous réserve des règles NULL`, `L380`). **Décalage interne** : QCM q2 (`L338`) indique `"dans la même table ou une autre"`, référence implicite aux associations réflexives pourtant absentes du cours. 8 QCM exacts.

### Chapitre 6 — La normalisation du MLD : 1FN, 2FN, 3FN (`chapitres-4-6.js`)
- **A–E** : Très clair sur les 4 anomalies et les 3 premières formes normales (« la clé, toute la clé, rien que la clé »). 8 QCM exacts.

### Pages transversales (`pages.js`, `exercices/exercices.html`, `simulateur-examen.html`, `atelier.html`)
1. **Évaluation hors programme dans `exercices/exercices.html` (`pages.js:521-551`)** :
   - Application #3 demande : `"Représenter un Modèle Conceptuel de Traitements (MCT) avec événements déclencheurs, opérations et synchronisations."`
   - Application #4 demande : `"Gérer les associations réflexives (ex: salarié managé par un autre salarié)..."`
   - Raisonnement #3 demande : `"Traduire le Modèle Organisationnel des Traitements (MOT) en précisant les postes de travail, la nature des tâches (manuelle/automatisée) et la périodicité."`
   - Le **Dossier de synthèse** (`L112, L120`) impose de livrer un **MCT** et une cohérence **MCT/MOT**.
   - **Aucune de ces 4 notions** (règles d’émission/synchronisation ET/OU du MCT, postes/périodicité du MOT, associations réflexives) n’est enseignée dans les 6 chapitres !
2. **Double échappement HTML dans `<title>` (`b1-merise/exercices/exercices.html:6, 9`, `pages.js:561`)** : `<title>Exercices &amp;amp; dossier de synthèse` car `pages.js:561` contient déjà `&amp;` avant l’échappement du kit.
3. **Imprécisions dans `simulateur-examen.html`** :
   - Exam 1 Ex 4 (`pages.js` / `simulateur-examen.html:90-92`) : le corrigé déduit la CIF `NumFacture → NumClt` alors que l’énoncé ne formule aucune règle liant une facture à un client unique (il ne donne que l’unicité du `NumClt`, la date de la facture, et la catégorie du client).
   - Exam 2 Ex 2 (`L107-108`) : place la propriété `QteCdee` sur l’association `Commander` (entre `CLIENT` 0,n et `COMMANDE` 1,1) — exemple métier maladroit (une quantité commandée dépend du couple `(Commande, Produit)`, jamais de `Client × Commande`).
4. **Commentaire mensonger dans `server/content/b1-merise.js:10-12`** : prétend que le cours s’exerce « en Bash ».
5. **Tutoiement résiduel** dans les `bandrow` (`pages.js:466-467`) vs vouvoiement du reste des pages.

---
