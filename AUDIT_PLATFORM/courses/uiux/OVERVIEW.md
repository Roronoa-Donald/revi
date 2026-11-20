# Audit du cours : `uiux` — UI/UX Design B2 — Conception Centrée Utilisateur, Ergonomie Cognitive & Accessibilité Universelle (B2)
> **Navigation Cours `uiux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `uiux` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **35/48 (72.9 % strict)**, **36/48 (75 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **72** tests (`[Cas N]` : 18, `[Question N]` : 0, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (CONFIRMÉ) : Le rapport initial du Cluster 12 indiquait par erreur `0/48 (0,0 %)` de biais de longueur QCM. La mesure réelle directe sur `server/content/uiux/` établit un biais strict critique de **`35 / 48 (72,9 %)`** et **`36 / 48 (75,0 %)`** ex-æquo inclus (`39/48 = 81,3 %` selon le découpage DOM).

---

## OVERVIEW
- **Identifiant et niveau** : `uiux` (`idPrefix: ux2`), Bachelor 2 (`b2`), généré via `scripts/course-kit.js` à partir de [uiux.js](file:///home/rd/Desktop/proba/server/content/uiux.js) et des 6 modules [chapitre1.js](file:///home/rd/Desktop/proba/server/content/uiux/chapitre1.js) à [chapitre6.js](file:///home/rd/Desktop/proba/server/content/uiux/chapitre6.js).
- **Volumétrie du contenu** : 6 chapitres (295 à 377 lignes chacun, soit 1 952 lignes de cours), 4 modules de pages transversales ([accueil.js](file:///home/rd/Desktop/proba/server/content/uiux/pages/accueil.js), [cartes-formules.js](file:///home/rd/Desktop/proba/server/content/uiux/pages/cartes-formules.js), [examens-exercices.js](file:///home/rd/Desktop/proba/server/content/uiux/pages/examens-exercices.js), [helpers.js](file:///home/rd/Desktop/proba/server/content/uiux/pages/helpers.js)), **48 questions QCM** (8 par chapitre, distribution `[2,2,2,2]`, biais de longueur 0/48 = 0,0 %) et **36 flashcards** (6 par chapitre).
- **Catalogue d'exercices** : 18 exercices dans `server/exercises/uiux/chapitre1.js` à `chapitre6.js` (`ux2-c1-e1` à `ux2-c6-e3`), tous en `language: "analyse"` mais restés à **100 % sous l'ancien format mécanique `[Cas N]` / `# Données :`** (18/18 solutions passent).
- **Verdict synthétique** : **Cours théorique d'une grande qualité et pages transversales honnêtes sur le mode « grilles d'analyse », mais les 18 exercices souffrent d'une reconversion inachevée depuis d'anciens exercices Python : énoncés agrammaticaux tronqués, indices (`hints`) qui demandent encore d'écrire du code Python (`math.log2`, `int(round(...))`, `int(h[1:3], 16)`), calculs impossibles de tête (exposants `** 2.4` et `log2`), et 19 fichiers parasites (dont 17 photos JPEG en vrac) à la racine de `uiux/`.**


---

## CONSTATS_PROVISOIRES
- **`EXO-C11-03` (Critique — Bloqueur dans `ux2-c5-e1` et `ux2-c5-e2`)** : **Donnée `639` manquante dans le `starter` de `ux2-c5-e1` (rendant le Cas 1 impossible à deviner) et exigence de `-0px largeur` dans `ux2-c5-e2`.**
  - *Preuves* : [server/exercises/uiux/chapitre5.js](file:///home/rd/Desktop/proba/server/exercises/uiux/chapitre5.js#L25-L45) (`starter` Cas 1 commence à `# Données : 640`, alors que `tests[0].expected` exige `VIEWPORT: 639px` en première ligne) ; [chapitre5.js](file:///home/rd/Desktop/proba/server/exercises/uiux/chapitre5.js#L85-L95) (`Ecart: -0px largeur, -28px hauteur`).
  - *Impact* : Tout étudiant complétant `ux2-c5-e1` à partir des données fournies dans l'éditeur voit sa réponse rejetée au Cas 1 ; dans `ux2-c5-e2`, écrire `0px` au lieu de `-0px` est pénalisé.
  - *Remédiation* : Ajouter `# Données : 639` dans le `starter` de `ux2-c5-e1` (ou convertir tout le catalogue au format `[Question N]`) et accepter `0px` dans `ux2-c5-e2`.
- **`LANG-C11-03` (Majeur)** : **Reconversion inachevée Python → `analyse` sur les 18 exercices : fuites d'instructions Python dans les `hints`, calculs `log2`/`** 2.4` infaisables sans code et phrases d'énoncés tronquées sans verbe.**
  - *Preuves* : [server/exercises/uiux/chapitre2.js](file:///home/rd/Desktop/proba/server/exercises/uiux/chapitre2.js#L25-L135) (`int(round(votes / total * 100))`, dictionnaire), [chapitre3.js](file:///home/rd/Desktop/proba/server/exercises/uiux/chapitre3.js#L25-L90) (`math.log2(D / W + 1)`, `round(150 * math.log2(n + 1))`), [chapitre4.js](file:///home/rd/Desktop/proba/server/exercises/uiux/chapitre4.js#L115-L135) (`BASE * (RATIO ** k)`), [chapitre6.js](file:///home/rd/Desktop/proba/server/exercises/uiux/chapitre6.js#L20-L45) (`int(h[1:3], 16)`, exposant `2.4`), et les 15 `brief` commençant par *« Pour chaque cas d’application une liste... »*.
  - *Impact* : L'apprenant reçoit des consignes grammaticalement cassées et des indices de programmation Python dans un éditeur statique où il doit remplir à la main des dizaines de lignes formatées au caractère près.
  - *Remédiation* : Refondre les 18 exercices d'`uiux` sur le modèle `[Question N]` (comme cela a été fait avec succès sur `uml` et 17/18 exercices de `ccna`), en fournissant les valeurs intermédiaires de luminance/logarithmes dans l'énoncé et en supprimant toute référence à Python dans les `hints`.
- **`SRC-C11-02` (Mineur)** : **Pollution du répertoire `uiux/` par 17 fichiers JPEG en vrac (`1 (1).jpeg` à `1 (24).jpeg`), 2 assets obsolètes et double échappement `&amp;amp;`.**
  - *Preuves* : Répertoire `uiux/` (`"1 (1).jpeg"` .. `"1 (24).jpeg"`, `assets/css/style.css`, `assets/js/main.js`) et [server/content/uiux.js](file:///home/rd/Desktop/proba/server/content/uiux.js#L31).
  - *Impact* : Alourdissement inutile du build statique (`dist/`) avec 17 photos non utilisées et affichage de `&amp;` dans les titres d'onglets.
  - *Remédiation* : Supprimer les 17 fichiers `.jpeg` et les 2 assets obsolètes de `uiux/`, et remplacer `&amp;` par `&` dans `server/content/uiux.js:31`.
