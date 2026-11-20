# Audit du cours : `uml` — UML B2 — Modélisation Objet, Diagrammes Structurels & Comportementaux (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `uml`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/uml/chapitre1.js` à `chapitre6.js`)
| ID | Ch. | Niv. | Lang. | Format | Titre | Tests | Pass | Observations pédagogiques et techniques |
|---|---|---|---|---|---|---|---|---|
| `um2-c1-e1` | 1 | `n1` | `analyse` | `[Question N]` | Le choix des diagrammes pour la médiathèque de Brivelle | 6 | PASS (6/6) | Très bon cas d'identification des 14 diagrammes et des familles structurelle/comportementale. |
| `um2-c1-e2` | 1 | `n2` | `analyse` | `[Question N]` | Les contraintes OCL de la banque en ligne du Crédit Lumière | 6 | PASS (6/6) | Évaluation concrète de `context Compte inv: self.solde >= -200` sur 5 comptes. |
| `um2-c1-e3` | 1 | `n3` | `analyse` | `[Question N]` | L'architecture Entity-Control-Boundary de la boutique Pêche & Mer | 6 | PASS (6/6) | Audit pertinent des couplages interdits `«boundary»` ↔ `«entity»`. `takeaway` tronqué sur `«entity»`/`«boundary»` (balises `< >` mangées : `porte le stéréotype >`). |
| `um2-c2-e1` | 2 | `n1` | `analyse` | `[Question N]` | La réservation de trains sur le réseau Vertigo | 6 | PASS (6/6) | Excellente mise en situation sur `«include»` vs `«extend»` et le sens de la flèche. |
| `um2-c2-e2` | 2 | `n2` | `analyse` | `[Question N]` | Les acteurs du carnet de notes du lycée Ampère | 6 | PASS (6/6) | Propagation de l'héritage d'acteurs (`Personnel` ← `Enseignant` / `Censeur` ← `Proviseur`). |
| `um2-c2-e3` | 2 | `n3` | `analyse` | `[Question N]` | L'audit des cas d'utilisation de la billetterie du stade Éclat | 6 | PASS (6/6) | Détection d'un acteur interne erroné (`BaseBillets`) et d'un cas d'utilisation orphelin. |
| `um2-c3-e1` | 3 | `n1` | `analyse` | `[Question N]` | La classe Adhérent de la médiathèque de Clavières | 6 | PASS (6/6) | Lecture des visibilités `+`, `-`, `#`, `~`. Légère incohérence dans `solution` Q3 : le starter demande *« le seul symbole (+, -, # ou ~) »*, mais `solution` met `protege` (les deux sont acceptés par `#\|\|protege\|\|protégé`). |
| `um2-c3-e2` | 3 | `n2` | `analyse` | `[Question N]` | Les multiplicités de l'agence immobilière Toit & Clef | 6 | PASS (6/6) | Lecture rigoureuse des cardinalités `0..*`, `1`, `1..*` entre `Client`, `Bien`, `Visite`, `Agent`, `Mandat`. |
| `um2-c3-e3` | 3 | `n3` | `analyse` | `[Question N]` | Composition et agrégation dans la plateforme Melodix | 6 | PASS (6/6) | Distinction cycle de vie partagé (`Album`—`Piste` : composition) vs partageable (`Playlist`—`Piste` : agrégation). |
| `um2-c4-e1` | 4 | `n1` | `analyse` | `[Question N]` | Le diagramme de séquence du badgage de bus à Héricourt | 6 | PASS (6/6) | Lecture chronologique de lignes de vie, messages synchrones et messages de retour. |
| `um2-c4-e2` | 4 | `n2` | `analyse` | `[Question N]` | Les fragments combinés du distributeur de la banque Aurore | 6 | PASS (6/6) | Déroulement concret d'un scénario avec `loop [1..3]`, `alt` et `opt`. |
| `um2-c4-e3` | 4 | `n3` | `analyse` | `[Question N]` | L'équilibrage des appels de la commande de Fleurs d'Avril | 6 | PASS (6/6) | Vérification de la pile d'activation synchrone et de la profondeur d'imbrication. |
| `um2-c5-e1` | 5 | `n1` | `analyse` | `[Question N]` | Le tri des dossiers du péri-scolaire de Vellecomte | 6 | PASS (6/6) | Suivi de jetons à travers un nœud de décision avec gardes. |
| `um2-c5-e2` | 5 | `n2` | `analyse` | `[Question N]` | Le service en parallèle du restaurant Le Bocage d'Argent | 6 | PASS (6/6) | Calcul du chemin critique et synchronisation sur barres `fork`/`join`. |
| `um2-c5-e3` | 5 | `n3` | `analyse` | `[Question N]` | Les couloirs de traitement des sinistres de l'assureur Sécuria | 6 | PASS (6/6) | Lecture de *swimlanes* et distinction entre nœuds d'action et nœud de décision. |
| `um2-c6-e1` | 6 | `n1` | `analyse` | `[Question N]` | La machine à états de la barrière du parking Silo 4 | 6 | PASS (6/6) | Simulation d'automate à états finis sur une séquence d'événements. |
| `um2-c6-e2` | 6 | `n2` | `analyse` | `[Question N]` | Les interfaces des composants du poste de péage du Soleil | 6 | PASS (6/6) | Appariement *lollipop* / *socket* et compatibilité des versions d'interfaces. |
| `um2-c6-e3` | 6 | `n3` | `analyse` | `[Question N]` | Le déploiement de la plateforme de visioconférence Claravox | 6 | PASS (6/6) | Identification des nœuds, artefacts (`.war`, `.jar`, `.apk`) et protocoles. |

### Analyse de la qualité des exercices
- Contrairement aux cours souffrant de grilles `[Cas N]` mécaniques, les **18 exercices d'`uml` ont été intégralement refondus au format pédagogique `[Question N]`** avec des mises en situation françaises réalistes (médiathèque, SNCF/Vertigo, lycée, billetterie, agence immobilière, régie de bus), des questions claires, des indices méthodologiques progressifs (vouvoiement respecté partout — le flag `TUTOIEMENT_HINTS` sur `um2-c3-e1` et `um2-c4-e2` est un faux positif dû au mot `statut` dans `example[0]` et au mot `alt` dans `hints[0]`) et des solutions commentées point par point dans `takeaway`.
- **Deux défauts mineurs dans les exercices** :
  1. Dans `um2-c1-e3` ([server/exercises/uml/chapitre1.js](file:///home/rd/Desktop/proba/server/exercises/uml/chapitre1.js#L168)), le `takeaway` contient `<<entity>>` et `<<boundary>>` non échappés en HTML ou nettoyés, ce qui produit dans le rendu : *« portent le stéréotype > : ici, la classe Commande. 2) EcranPaiement est affichée au client : elle porte le stéréotype >. »*.
  2. Dans `um2-c3-e1` ([server/exercises/uml/chapitre3.js](file:///home/rd/Desktop/proba/server/exercises/uml/chapitre3.js#L45-L52)), le commentaire du `starter` indique : *« Pour les questions 3 et 6, répondez par le seul symbole (+, -, # ou ~). »*, tandis que la `solution` officielle met `protege` pour la question 3 au lieu de `#`.
