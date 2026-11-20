# Audit du cours : `erp-si` — ERP & Systèmes d'Information (B2)
> **Navigation Cours `erp-si`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `erp-si` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **27/48 (56.3 % strict)**, **29/48 (60.4 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **96** tests (`[Cas N]` : 4, `[Question N]` : 14, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Intitulé officiel** : *ERP & Systèmes d’Information B2 — Architecture SI, Processus Métiers, Intégration et Déploiement* (`server/content/erp-si.js:31`).
- **Niveau cible** : Bachelor 2 (`b2`), identifiant d'exercices `erp2`.
- **Architecture du contenu** : Cours généré via `scripts/generate-courses.js` à partir de `server/content/erp-si.js` et de 13 sous-modules dans `server/content/erp-si/`.
- **Volume** : 6 chapitres, 48 questions QCM (8 par chapitre), 36 flashcards (6 par chapitre), 18 exercices (`server/exercises/erp-si.js`) tous configurés en `lang: "analyse"` (14 au format `[Question N]` et 4 au format `[Cas N]`), 1 atelier (`atelier.html`), 1 fiche mémo (`chapitres/formules.html`), 1 page d'examens blancs (`chapitres/simulateur-examen.html`) et 1 page d'exercices/projet (`exercices/exercices.html`).
- **Verdict synthétique** : Le contenu théorique des 6 chapitres et les 14 études de cas chiffrées au format `[Question N]` (MécaPrécis, Navalis, Solivac, Marin et Fils, Clinique Saint-Paul, Aquaterre, SportOuest, Boisvert, Brumaire, Composites Nautiques, Delmas, Textura, Ferrovia, Verlaine) sont d'excellente facture pédagogique pour un niveau B2. En revanche, le cours souffre d'une **migration inachevée de Python vers `analyse`** qui laisse des incohérences majeures :
  1. **4 exercices (`erp2-c1-e2`, `erp2-c1-e3`, `erp2-c3-e2`, `erp2-c3-e3`) sont d'anciens exercices Python convertis mécaniquement en grilles `[Cas N]`** dont l'énoncé et les indices demandent encore d'utiliser `json.dumps(..., sort_keys=True)`, `.upper()`, `.lower()` et `sorted(..., key=lambda c: c["email"])` alors que l'étudiant remplit une grille texte statique !
  2. **La page `atelier.html` et la page `exercices/exercices.html` sont schizophrènes** : `atelier.html` annonce un « Atelier pratique Python » avec un starter `# Grille d'analyse libre` (`data-language="analyse"`) qui ne correspond pas à l'exemple affiché ; `exercices/exercices.html` annonce « 18 ateliers de programmation Python » et liste 18 intitulés d'exercices qui ne correspondent plus du tout aux 18 exercices réels du cours.
  3. **Le QCM du chapitre 4 contient une question mathématiquement cassée (`chapitre4.js:110`, Q7)** où l'option 0 et l'option 1 sont algébriquement identiques, et le QCM du chapitre 1 (`chapitre1.js:108-110`) contient des explications (`exp`) qui commentent d'anciens distracteurs supprimés.
  4. **Biais de longueur élevé sur les QCM** : **27/48 (56,3 %)** des bonnes réponses sont strictement les plus longues (29/48 = 60,4 % ex-aequo).

---


---

## CONSTATS_PROVISOIRES

- **`EXO-C09-02`** | **Gravité : Critique** | **Quatre exercices (`erp2-c1-e2`, `erp2-c1-e3`, `erp2-c3-e2`, `erp2-c3-e3`) sont des vestiges Python convertis en grilles `[Cas N]` avec consignes et indices Python**
  - *Preuves* : `server/exercises/erp-si.js:65-146` et `375-456` (mentions de `json.dumps(..., sort_keys=True)`, `.upper()`, `.lower()`, `message.get("lignes", [])`, `sorted(..., key=lambda c: c["email"])` alors que `lang: "analyse"`).
  - *Impact* : L'apprenant à qui l'énoncé et les indices demandent d'écrire du code Python se voit refuser son code par l'évaluateur de grille `[Cas N]`.
  - *Remédiation* : Réécrire ces 4 exercices sous forme d'études de cas métier au format `[Question N]`, à l'image des 14 autres exercices du cours.

- **`LANG-C09-02`** | **Gravité : Majeure** | **Contradiction frontale entre `atelier.html` / `exercices.html` (qui annoncent Python et un faux catalogue) et le moteur réel (`analyse`)**
  - *Preuves* : `server/content/erp-si/pages/accueil.js:40,89,109,121-160`, `server/content/erp-si/pages.js:27`, `server/content/erp-si/pages/examens-exercices.js:122-135`.
  - *Impact* : L'atelier libre est inutilisable tel que décrit (le starter `[Cas 1] ANALYSE: CONFORME` n'a aucun rapport avec l'entrée `ART-501;Clavier Ergonomique...` ni avec Python) et la page `exercices.html` décrit 18 exercices fantômes.
  - *Remédiation* : Aligner `atelier.html`, `exercices.html` et `pages.js` sur les 18 études de cas réelles et corriger le remplacement mécanique *« de manière méthodique »*.

- **`PED-C09-04`** | **Gravité : Majeure** | **Question QCM mathématiquement invalide au Ch. 4 (deux options identiques) et explications désynchronisées au Ch. 1**
  - *Preuves* : `server/content/erp-si/chapitre4.js:110` (Q7 : option 0 `Besoin Brut - Stock Initial - Réceptions Prévues + Stock Sécurité` vs option 1 `Besoin Brut + Stock Sécurité - Stock Initial - Réceptions Prévues`) ; `server/content/erp-si/chapitre1.js:108-110` (Q1, Q2, Q3 dont les `exp` réfèrent à *« la 3D »*, *« l'absence de mot de passe »* et *« une salle de serveurs »* absents des options).
  - *Impact* : Sanction arbitraire d'une réponse exacte au chapitre 4 et explications incompréhensibles au chapitre 1.
  - *Remédiation* : Remplacer l'option 1 de Q7 (`chapitre4.js:110`) par un vrai distracteur (ex. `+ Stock Initial + Réceptions Prévues - Stock Sécurité`) et réécrire les `exp` de Q1–Q3 dans `chapitre1.js`.

- **`PED-C09-05`** | **Gravité : Majeure** | **Biais de longueur élevé dans les QCM de `erp-si` (56,3 % strict, 60,4 % ex-aequo)**
  - *Preuves* : `chapitre2.js:112-121` (5/8), `chapitre5.js:102-111` (5/8 strict, 6/8 ex-aequo), `chapitre6.js:95-104` (5/8), `chapitre1.js`, `chapitre3.js`, `chapitre4.js` (4/8 chacun).
  - *Impact* : Plus de la moitié des questions QCM peuvent être devinées à la longueur.
  - *Remédiation* : Raccourcir les bonnes réponses ou étoffer les distracteurs dans les 6 chapitres.

- **`SRC-C09-02`** | **Gravité : Mineure** | **Fichiers résiduels orphelins dans `erp-si/` et coquille dans `chapitre6.js`**
  - *Preuves* : `erp-si/qcm-100.js`, `erp-si/assets/css/style.css`, `erp-si/assets/js/main.js`, `erp-si/assets/js/qcm-page.js` ; `server/content/erp-si/chapitre6.js:85` (*« monolithique monolithique »*).
  - *Impact* : Fichiers morts dans le dossier du cours et coquille visible.
  - *Remédiation* : Supprimer les 4 fichiers orphelins et corriger le doublon dans `chapitre6.js:85`.
