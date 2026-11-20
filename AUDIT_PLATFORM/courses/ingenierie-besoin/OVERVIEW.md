# Audit du cours : `ingenierie-besoin` — Ingénierie du besoin (B2)
> **Navigation Cours `ingenierie-besoin`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `ingenierie-besoin` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **38/48 (79.2 % strict)**, **38/48 (79.2 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **86** tests (`[Cas N]` : 3, `[Question N]` : 15, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Intitulé officiel** : *Ingénierie du besoin B2 — Spécification d’Exigences, ISO 29148, Traçabilité RTM et BDD* (`server/content/ingenierie-besoin.js:31`).
- **Niveau cible** : Bachelor 2 (`b2`), identifiant d'exercices `ib2`.
- **Architecture du contenu** : Cours généré via `scripts/generate-courses.js` à partir de `server/content/ingenierie-besoin.js` et de 13 sous-modules dans `server/content/ingenierie-besoin/`.
- **Volume** : 6 chapitres, 48 questions QCM (8 par chapitre), 36 flashcards (6 par chapitre), 18 exercices (`server/exercises/ingenierie-besoin.js`) configurés en `lang: "analyse"` (15 au format `[Question N]` et 3 au format `[Cas N]`), 1 atelier (`atelier.html`), 1 fiche mémo (`chapitres/formules.html`), 1 page d'examens blancs (`chapitres/simulateur-examen.html`) et 1 page d'exercices/projet (`exercices/exercices.html`).
- **Verdict synthétique** : Le cours théorique et les 15 études de cas contextualisées au format `[Question N]` (EcoRide/Novaterra, mairie de Sokodé, clinique Sainte-Marie, LoméBus, TogoCapital, Agritec, TransSahel) sont riches, concrets et très formateurs pour des étudiants de B2. Néanmoins, quatre problèmes majeurs entachent le module :
  1. **Biais de longueur massif sur les QCM : 38/48 (79,2 %)** des bonnes réponses sont strictement les plus longues (culminant à 7/8 aux chapitres 3 et 6).
  2. **3 exercices (`ib2-c1-e3`, `ib2-c4-e2`, `ib2-c5-e3`) sont d'anciens exercices Python convertis mécaniquement en grilles `[Cas N]`** dont les indices demandent encore d'utiliser `json.dumps(res)` ou `json.dumps(obj, ensure_ascii=False)` alors que l'éditeur est en mode `analyse` !
  3. **Remplacement automatique aveugle de `"en Python"` par `"de manière méthodique"`**, produisant des phrases absurdes jusque dans le QCM du chapitre 5 : *« Cucumber (en JS/Java) ou Behave (de manière méthodique) »* (`chapitre5.js:109`).
  4. **Incohérence frontale sur `atelier.html`, `exercices.html` et `pages.js`**, qui annoncent un moteur d'exécution Python et 18 ateliers de programmation Python alors que le cours tourne sous `analyse`.

---


---

## CONSTATS_PROVISOIRES

- **`PED-C09-06`** | **Gravité : Majeure** | **Biais de longueur massif sur l'ensemble des QCM de `ingenierie-besoin` (38/48 = 79,2 %)**
  - *Preuves* : `server/content/ingenierie-besoin/chapitre3.js:101-110` (7/8), `chapitre6.js:101-110` (7/8), `chapitre1.js:102-111` (6/8), `chapitre2.js:102-111` (6/8), `chapitre4.js:101-110` (6/8), `chapitre5.js:101-110` (6/8).
  - *Impact* : Près de 4 questions sur 5 se devinent sans lire le cours en choisissant l'option la plus longue.
  - *Remédiation* : Rééquilibrer la longueur des distracteurs sur les 48 questions.

- **`EXO-C09-03`** | **Gravité : Critique** | **Trois exercices (`ib2-c1-e3`, `ib2-c4-e2`, `ib2-c5-e3`) sont des vestiges Python convertis en grilles `[Cas N]` avec indices `json.dumps`**
  - *Preuves* : `server/exercises/ingenierie-besoin.js:112-152`, `517-557` (`json.dumps(res)`), `719-759` (`json.dumps(obj, ensure_ascii=False)`).
  - *Impact* : Incohérence totale entre la consigne/les indices (orientés code Python) et le validateur `analyse` qui attend des blocs `[Cas N]` remplis à la main.
  - *Remédiation* : Convertir `ib2-c1-e3`, `ib2-c4-e2` et `ib2-c5-e3` en études de cas guidées au format `[Question N]` comme les 15 autres exercices du cours.

- **`LANG-C09-03`** | **Gravité : Majeure** | **Promesses mensongères d'exécution Python sur `atelier.html` / `exercices.html` et remplacements textuels corrompus (*« Behave (de manière méthodique) »*)**
  - *Preuves* : `server/content/ingenierie-besoin/chapitre5.js:109` (*« Behave (de manière méthodique) »*), `pages/accueil.js:40,90,110,122-162`, `pages/examens-exercices.js:148-161`, `pages.js:27`.
  - *Impact* : Perte de crédibilité pédagogique (un outil Python rebaptisé *« de manière méthodique »*), atelier libre incohérent et liste d'exercices obsolète dans `exercices.html`.
  - *Remédiation* : Rétablir *« Behave (en Python) »* dans `chapitre5.js:109`, corriger les textes de `accueil.js`, `pages.js` et `examens-exercices.js` pour refléter les 18 études de cas d'analyse métier.

- **`SRC-C09-03`** | **Gravité : Mineure** | **Fichiers résiduels orphelins dans `ingenierie-besoin/`**
  - *Preuves* : `ingenierie-besoin/qcm-100.js`, `ingenierie-besoin/assets/css/style.css`, `ingenierie-besoin/assets/js/main.js`, `ingenierie-besoin/assets/js/qcm-page.js`.
  - *Impact* : Pollution du répertoire du cours par d'anciens assets inutilisés.
  - *Remédiation* : Supprimer ces 4 fichiers orphelins.
