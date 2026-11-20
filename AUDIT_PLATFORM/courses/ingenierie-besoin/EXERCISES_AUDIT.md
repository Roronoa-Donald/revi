# Audit du cours : `ingenierie-besoin` — Ingénierie du besoin (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `ingenierie-besoin`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/ingenierie-besoin.js`)

| ID | Ch. | Niv. | Lang. | Format | Titre | Sol. passe | Verdict pédagogique |
| :--- | :-: | :-: | :-: | :---: | :--- | :-: | :--- |
| `ib2-c1-e1` | 1 | `n1` | `analyse` | `[Question N]` (5) | Besoin ou solution ? Les verbatims du comité EcoRide | 5/5 | **Excellent** (distinction problème/solution sur 5 verbatims) |
| `ib2-c1-e2` | 1 | `n2` | `analyse` | `[Question N]` (5) | La matrice Pouvoir/Intérêt de l'état civil de Sokodé | 5/5 | **Excellent** (application de Mendelow avec seuil 7) |
| `ib2-c1-e3` | 1 | `n3` | `analyse` | `[Cas N]` (3) | Complétude d'une fiche d'exigence | 3/3 | **Défectueux** (vestige Python en grille `[Cas N]`, indice 3 contradictoire citant `critère d acceptation`) |
| `ib2-c2-e1` | 2 | `n1` | `analyse` | `[Question N]` (5) | Fonctionnelle ou non fonctionnelle ? Le dossier patient de la clinique Sainte-Marie | 5/5 | **Excellent** (FR vs NFR et qualification FURPS+) |
| `ib2-c2-e2` | 2 | `n2` | `analyse` | `[Question N]` (5) | Mots vagues : la relecture du cahier des charges de LoméBus | 5/5 | **Très bon** (repérage des adjectifs non mesurables ISO 29148) |
| `ib2-c2-e3` | 2 | `n3` | `analyse` | `[Question N]` (5) | SMART : l'audit des exigences de performance de TogoCapital | 5/5 | **Excellent** (audit valeur / unité / condition de charge) |
| `ib2-c3-e1` | 3 | `n1` | `analyse` | `[Question N]` (5) | Choisir la technique d'élicitation : trois missions du cabinet Agritec | 5/5 | **Excellent** (questionnaire, shadowing, workshop JAD, entretien, prototypage) |
| `ib2-c3-e2` | 3 | `n2` | `analyse` | `[Question N]` (5) | Dépouiller le questionnaire des salariés de Novaterra | 5/5 | **Très bon** (calcul d'effectifs et moyennes d'enquête) |
| `ib2-c3-e3` | 3 | `n3` | `analyse` | `[Question N]` (5) | Personas : Abla la comptable et Marc le commercial | 5/5 | **Excellent** (audit de complétude de personas) |
| `ib2-c4-e1` | 4 | `n1` | `analyse` | `[Question N]` (5) | User stories : le canevas Connextra d'EcoRide | 5/5 | **Excellent** (identification rôle / action / bénéfice et story incomplète) |
| `ib2-c4-e2` | 4 | `n2` | `analyse` | `[Cas N]` (3) | Priorisation MoSCoW d'un Backlog | 3/3 | **Critique** (énoncé et indices Python `json.dumps(res)` sur grille `[Cas N]`, format `# Données` différent de l'énoncé) |
| `ib2-c4-e3` | 4 | `n3` | `analyse` | `[Question N]` (6) | WSJF : chiffrer le coût du retard des fonctionnalités d'EcoRide | 6/6 | **Excellent** (calcul CoD, WSJF et ordonnancement) |
| `ib2-c5-e1` | 5 | `n1` | `analyse` | `[Question N]` (5) | Codifier les exigences du SRS de TogoCapital | 5/5 | **Très bon** (normalisation `DOMAINE-TYPE-Numéro` sur 3 chiffres) |
| `ib2-c5-e2` | 5 | `n2` | `analyse` | `[Question N]` (5) | L'audit de la matrice de traçabilité du dossier patient | 5/5 | **Excellent** (détection des exigences non testées et orphelines dans la RTM) |
| `ib2-c5-e3` | 5 | `n3` | `analyse` | `[Cas N]` (3) | Parseur de critère d'acceptation Gherkin | 3/3 | **Critique** (indice `json.dumps(obj, ensure_ascii=False)` sur grille `[Cas N]`) |
| `ib2-c6-e1` | 6 | `n1` | `analyse` | `[Question N]` (5) | INVEST : deux user stories d'EcoRide passées au crible | 5/5 | **Excellent** (évaluation sur 6 de deux US avec la grille INVEST) |
| `ib2-c6-e2` | 6 | `n2` | `analyse` | `[Question N]` (5) | Analyse d'impact : la demande de changement d'EcoRide | 5/5 | **Excellent** (propagation orientée sur le graphe des dépendances et CCB) |
| `ib2-c6-e3` | 6 | `n3` | `analyse` | `[Question N]` (6) | Baseline V1.1 : le comparatif des référentiels d'EcoRide | 6/6 | **Excellent** (différentiel d'empreintes entre deux baselines) |

### Analyse détaillée des 3 exercices problématiques (`ib2-c1-e3`, `ib2-c4-e2`, `ib2-c5-e3`)
1. **`ib2-c4-e2` (`server/exercises/ingenierie-besoin.js:517-557`)** :
   - L'énoncé indique : *« À partir des données du cas : - Première ligne : le nombre N d’exigences. - Les N lignes suivantes : ID;Titre;MoSCoW;Points »*. Or dans le `starter` (`[Cas 1]`, `[Cas 2]`, `[Cas 3]`), la première ligne `N` a disparu des commentaires `# Données :` !
   - Les indices (`L542-546`) donnent des instructions de programmation Python : *« `Initialisez un dictionnaire avec {"Must": 0, "Should": 0, "Could": 0, "Wont": 0}.` »*, *« `Utilisez json.dumps(res) pour afficher le JSON sur une seule ligne.` »*, alors que le runner est configuré en `lang: "analyse"` et attend que l'étudiant écrive le JSON manuellement sous chaque bloc `[Cas N]`.
2. **`ib2-c5-e3` (`server/exercises/ingenierie-besoin.js:719-759`)** :
   - Même problème : l'exercice s'intitule *« Parseur de critère d’acceptation Gherkin »*, demande de formater un objet JSON et donne en indice 3 (`L749`) : *« `Affichez le résultat avec json.dumps(obj, ensure_ascii=False).` »* alors qu'aucun interpréteur Python n'est exécuté.
3. **`ib2-c1-e3` (`server/exercises/ingenierie-besoin.js:112-152`)** :
   - L'énoncé fixe 5 attributs obligatoires (`id`, `titre`, `description`, `source`, `priorite`), l'indice 2 demande de vérifier la liste Python `["id", "titre", "description", "source", "priorite"]`, mais l'indice 3 contredit l'énoncé en demandant de contrôler `(ID, titre, priorité, critère d acceptation)`.

---
