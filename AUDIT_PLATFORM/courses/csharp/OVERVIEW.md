# Audit du cours : `csharp` — C# B2 — POO Moderne, LINQ & Programmation Asynchrone .NET (B2)
> **Navigation Cours `csharp`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `csharp` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **24** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **21/24 (87.5 % strict)**, **21/24 (87.5 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[6, 6, 6, 6]` |
| **Flashcards** | **24** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (csharp: 18) totalisant **112** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `csharp` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

---

## OVERVIEW
- **Identifiant et niveau** : `csharp` (`idPrefix: csb2`), Bachelor 2 (`b2`), généré via `scripts/course-kit.js` à partir de [csharp.js](file:///home/rd/Desktop/proba/server/content/csharp.js) et des 6 modules [chapitre1.js](file:///home/rd/Desktop/proba/server/content/csharp/chapitre1.js) à [chapitre6.js](file:///home/rd/Desktop/proba/server/content/csharp/chapitre6.js).
- **Volumétrie du contenu** : 6 chapitres (220 à 264 lignes chacun, soit 1 429 lignes de contenu théorique), 4 modules de pages transversales ([accueil.js](file:///home/rd/Desktop/proba/server/content/csharp/pages/accueil.js), [cartes-formules.js](file:///home/rd/Desktop/proba/server/content/csharp/pages/cartes-formules.js), [examens-exercices.js](file:///home/rd/Desktop/proba/server/content/csharp/pages/examens-exercices.js), [helpers.js](file:///home/rd/Desktop/proba/server/content/csharp/pages/helpers.js)), **24 questions QCM** (4 par chapitre, moitié moins que le standard B2 de 48 questions) et **24 flashcards** (4 par chapitre, bien que la page cartes en annonce 36).
- **Catalogue d'exercices** : 18 exercices dans [server/exercises/csharp.js](file:///home/rd/Desktop/proba/server/exercises/csharp.js) (`csb2-c1-e1` à `csb2-c6-e3`), tous déclarés en langage `csharp`.
- **Verdict synthétique** : **Cours théoriquement dense mais pédagogiquement désaligné avec le niveau réel des étudiants B2 et l'épreuve officielle C# du Collège de Paris, aggravé par 18 exercices de « fausse POO » (parsing de chaînes STDIN) totalement inexécutables hors-ligne (0/18 en local, HTTP 503 sans Piston/Oanor).**


---

## CONSTATS_PROVISOIRES
- **`EXO-C11-01` (Critique — Bloqueur pédagogique)** : **16 des 18 exercices C# sont des parseurs de chaînes STDIN qui n'utilisent même pas les fonctionnalités C# enseignées.**
  - *Preuves* : [server/exercises/csharp.js](file:///home/rd/Desktop/proba/server/exercises/csharp.js#L38-L263) (`csb2-c1-e2` : interpréteur arithmétique de 225 lignes au lieu d'utiliser `ref`/`out`), [csharp.js](file:///home/rd/Desktop/proba/server/exercises/csharp.js#L308-L450) (`csb2-c2-e1` à `csb2-c3-e3` : aucune classe, aucun `record`, aucun `: this()`, aucun `virtual`/`override`, aucune interface, aucune classe `abstract` dans les solutions), [csharp.js](file:///home/rd/Desktop/proba/server/exercises/csharp.js#L492-L695) (`csb2-c4-e2`, `csb2-c5-e3`, `csb2-c6-e1` à `e3` : aucun `catch when`, `event`, `async`/`await`, `Task.WhenAll` ni `IDisposable`).
  - *Impact* : L'apprenant B2 ne pratique jamais l'écriture de vraies classes/méthodes C# et se heurte à des problèmes de parsing textuel hors sujet et d'une difficulté absurde.
  - *Remédiation* : Réécrire les 18 exercices pour que l'étudiant code réellement les classes, interfaces, méthodes `ref`/`out`, `record` et requêtes LINQ C#, testés par un harnais `Main` ou des entrées simples (notamment un exercice calqué sur `Appareil`/`Ordinateur`/`Imprimante`).
- **`LANG-C11-01` (Majeur)** : **Absence d'exécution C# locale (0/18 testés par la suite de tests) et promesse trompeuse d'« interpréteur embarqué » soumise aux pannes HTTP 503.**
  - *Preuves* : [server/content/csharp/pages/accueil.js](file:///home/rd/Desktop/proba/server/content/csharp/pages/accueil.js#L116-L122) (*« directement dans l’interpréteur embarqué »*), `tests/exercise-solutions.test.js` (n'exécute pas `csharp`), `AGENTS.md` (mentionne à tort *« 18 Python exercises »* pour `csharp/`).
  - *Impact* : Sans `PISTON_URL` ou `OANOR_API_KEY` actifs, les 18 exercices et l'atelier échouent en HTTP 503 ; aucune vérification CI locale ne garantit la compilabilité des solutions C#.
  - *Remédiation* : Corriger le libellé d'`atelier.html` et `AGENTS.md`, et vérifier la disponibilité du compilateur C# sur le moteur d'exécution distant.
- **`PED-C11-01` (Majeur)** : **Saut brutal de niveau en Chapitre 1 sans prérequis C# en B1 et décalage avec l'épreuve officielle de Mme AGBEGNAN.**
  - *Preuves* : [server/content/csharp/chapitre1.js](file:///home/rd/Desktop/proba/server/content/csharp/chapitre1.js#L18-L65) vs `epreuves/Recueil_Epreuves_2024_2025.pdf` (p. 12-13, L724-820).
  - *Impact* : Un étudiant sortant de B1 (sans cours C#) découvre CIL/MSIL et le boxing avant même d'avoir appris à écrire `Main()`, lire la console et instancier une classe simple.
  - *Remédiation* : Introduire au début du Chapitre 1 une section sur la structure d'un programme C#, les entrées/sorties console et la syntaxe de base, et intégrer le cas pratique `Appareil`/`Ordinateur`/`Imprimante` au Chapitre 3.
- **`PED-C11-02` (Mineur)** : **Volume de QCM/Flashcards réduit de moitié (24 au lieu de 48/36), annonce erronée de 36 flashcards, double échappement `&amp;amp;`, coquilles d'énoncés/tutoiement et fichier `chapitres/exercices.html` orphelin.**
  - *Preuves* : [cartes-formules.js](file:///home/rd/Desktop/proba/server/content/csharp/pages/cartes-formules.js#L26) (*« 36 fiches »* pour 24 réelles), [server/content/csharp.js](file:///home/rd/Desktop/proba/server/content/csharp.js#L31) (`&amp;`), [server/exercises/csharp.js](file:///home/rd/Desktop/proba/server/exercises/csharp.js#L457) (*« et Indiquez la nouvelle taille »*), tutoiement dans `hints` (`csb2-c2-e1`, `c2-e2`, `c3-e3`, `c4-e2`, `c4-e3`, `c5-e2`, `c5-e3`, `c6-e2`, `c6-e3`), `csharp/chapitres/exercices.html`.
  - *Impact* : Incohérences visuelles (`&amp;amp;`), promesse chiffrée inexacte et rupture du vouvoiement.
  - *Remédiation* : Remplacer `&amp;` par `&` dans `csharp.js:31`, aligner le compteur de flashcards (ou ajouter 2 flashcards et 4 QCM par chapitre), supprimer `csharp/chapitres/exercices.html` et uniformiser le vouvoiement dans `server/exercises/csharp.js`.
