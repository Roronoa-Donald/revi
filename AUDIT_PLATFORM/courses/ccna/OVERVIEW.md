# Audit du cours : `ccna` — CCNA Réseau B2 — Architecture, Adressage IPv4, Commutation & Routage (B2)
> **Navigation Cours `ccna`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `ccna` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **22/48 (45.8 % strict)**, **33/48 (68.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **97** tests (`[Cas N]` : 1, `[Question N]` : 17, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (CONFIRMÉ) : Le rapport initial du Cluster 12 indiquait par erreur `0/48 (0,0 %)` de biais de longueur QCM (`build_briefings.js` cherchait `correct` au lieu de `answer`/`quiz`). La mesure réelle directe sur `server/content/ccna/` établit un biais strict de **`22 / 48 (45,8 % JS)` / `23 / 48 (47,9 % HTML)`** et **`33 / 48 (68,8 % JS)` / `34 / 48 (70,8 % HTML)`** ex-æquo inclus (contre 25 % théorique).

---

## OVERVIEW
- **Identifiant et niveau** : `ccna` (`idPrefix: na2`), Bachelor 2 (`b2`), généré via `scripts/course-kit.js` à partir de [ccna.js](file:///home/rd/Desktop/proba/server/content/ccna.js) et des 6 modules [chapitre1.js](file:///home/rd/Desktop/proba/server/content/ccna/chapitre1.js) à [chapitre6.js](file:///home/rd/Desktop/proba/server/content/ccna/chapitre6.js).
- **Volumétrie du contenu** : 6 chapitres (271 à 338 lignes chacun, soit 1 771 lignes de cours), 4 modules de pages transversales ([accueil.js](file:///home/rd/Desktop/proba/server/content/ccna/pages/accueil.js), [cartes-formules.js](file:///home/rd/Desktop/proba/server/content/ccna/pages/cartes-formules.js), [examens-exercices.js](file:///home/rd/Desktop/proba/server/content/ccna/pages/examens-exercices.js), [helpers.js](file:///home/rd/Desktop/proba/server/content/ccna/pages/helpers.js)), **48 questions QCM** (8 par chapitre, distribution `[2,2,2,2]`, biais de longueur 0/48 = 0,0 %) et **36 flashcards** (6 par chapitre).
- **Catalogue d'exercices** : 18 exercices dans `server/exercises/ccna/chapitre1.js` à `chapitre6.js` (`na2-c1-e1` à `na2-c6-e3`), tous en `language: "analyse"` (18/18 solutions passent), mais avec une **rupture de format isolée sur `na2-c4-e2`** (seul exercice resté sous l'ancien format mécanique `[Cas N]` alors que les 17 autres sont au format pédagogique `[Question N]`).
- **Verdict synthétique** : **Excellent cours d'ingénierie réseau Cisco CCNA et 17 exercices de mise en situation professionnelle très réussis, mais affecté par un exercice anachronique (`na2-c4-e2`) resté au format `[Cas N]` avec un indice erroné (`ip ssh version 2` au lieu de `login local`), des promesses trompeuses d'« interpréteur embarqué » et d'« exercices de code exécutables » dans `accueil.js`, et un recouvrement fort avec `b1-ccna1` sur les chapitres 1 et 2 au détriment des protocoles dynamiques CCNA 2 (DHCP, OSPF, FHRP, EtherChannel).**


---

## CONSTATS_PROVISOIRES
- **`EXO-C11-04` (Majeur)** : **L'exercice `na2-c4-e2` est resté isolément sous l'ancien format mécanique `[Cas N]` et comporte un indice erroné (`ip ssh version 2` au lieu de `login local`).**
  - *Preuves* : [server/exercises/ccna/chapitre4.js](file:///home/rd/Desktop/proba/server/exercises/ccna/chapitre4.js#L57-L101) (`[Cas 1 — Configuration non sécurisée...]`, `hints[2]` à la ligne 90 mentionnant `ip ssh version 2` alors que le critère 5 est `LOGIN_LOCAL`).
  - *Impact* : Rupture brutale d'expérience utilisateur au milieu du Chapitre 4 (24 lignes rigides à saisir au lieu de 5-6 réponses courtes `[Question N]`) et indice trompeur.
  - *Remédiation* : Convertir `na2-c4-e2` au format `[Question N]` comme les 17 autres exercices de `ccna` et corriger l'indice sur `login local`.
- **`LANG-C11-04` (Majeur)** : **Promesses mensongères d'« interpréteur embarqué » de simulation réseau et d'« exercices de code exécutables » dans `accueil.js`, `atelier.html` et `examens-exercices.js`.**
  - *Preuves* : [server/content/ccna/pages/accueil.js](file:///home/rd/Desktop/proba/server/content/ccna/pages/accueil.js#L41) (*« 18 Exercices de code exécutables »*), [accueil.js](file:///home/rd/Desktop/proba/server/content/ccna/pages/accueil.js#L117-L124) (*« Simulez vos trames Ethernet... directement dans l’interpréteur embarqué »* + starter en `[Cas 1]`), [server/content/ccna/pages/examens-exercices.js](file:///home/rd/Desktop/proba/server/content/ccna/pages/examens-exercices.js#L205) (*« exercices pratiques de programmation »*).
  - *Impact* : L'étudiant croit disposer d'un simulateur réseau ou d'un interpréteur dans `atelier.html` alors que ce n'est qu'une zone de brouillon statique non évaluée.
  - *Remédiation* : Aligner le texte d'`accueil.js` et `examens-exercices.js` sur la réalité (`18 études de cas réseau` et `Brouillon libre non exécuté`, avec starter en `[Question 1]`), puis exécuter `npm run courses -- ccna`.
- **`PED-C11-04` (Mineur)** : **Absence de rappel sur DHCPv4 et IPv6 (présents dans le QCM d'examen CCNA 2 du Collège de Paris), double échappement `&amp;amp;` et 7 fichiers orphelins dans `ccna/assets/`.**
  - *Preuves* : `epreuves/Recueil_Epreuves_2024_2025.pdf` (L358-368 QCM 4 DHCP, L400-415 QCM 9 IPv6 128 bits), [server/content/ccna.js](file:///home/rd/Desktop/proba/server/content/ccna.js#L31) (`&amp;`), et les 7 fichiers non-standards dans `ccna/assets/` (`style.css`, `favicon.svg`, `chapter-exercises.js`, `download.js`, `exercises.js`, `gamification.js`, `main.js`).
  - *Impact* : Deux questions du QCM officiel CCNA 2 (DHCP et taille d'adresse IPv6) ne sont couvertes qu'incidemment ; code mort dans `ccna/assets/`.
  - *Remédiation* : Ajouter un encadré récapitulatif DHCPv4 (DORA) / IPv6 (128 bits) au Chapitre 2, corriger `&amp;` dans `ccna.js:31` et supprimer les 7 fichiers obsolètes de `ccna/assets/`.
