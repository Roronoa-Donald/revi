# Audit du cours : b1-robotique — Club de Robotique — programmer, simuler, contrôler (B1)
> **Navigation Cours `b1-robotique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-robotique` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **36** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **16/36 (44.4 % strict)**, **22/36 (61.1 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 0]` |
| **Flashcards** | **24** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **101** tests (`[Cas N]` : 1, `[Question N]` : 17, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant & titre exact** : `b1-robotique` — « Club de Robotique — programmer, simuler, contrôler » (`server/content/b1-robotique.js:18`).
- **Domaine & niveau visé** : Initiation à l’algorithmique embarquée et à la robotique (Arduino / MicroPython / logique combinatoire), niveau **B1** (`1re année`).
- **Mode de publication** : Cours généré (`scripts/generate-courses.js`) — 12 pages HTML principales (`index.html`, `atelier.html`, `chapitres/chapitre1..6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`) + `sommaire.html`.
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Aucun prérequis formel listé dans le module de configuration (`server/content/b1-robotique.js`), qui présente un cours accessible dès le démarrage en B1 (« Premier contact : un programme, une carte »).
  - *Réels* : Capacité à lire du pseudo-Python (`for _ in range(...)`, `f"{t:g}"`, `ord()`/`chr()`, `min(..., key=lambda)`, `//`, `%`), arithmétique entière y compris division euclidienne de négatifs (`rb-c1-e2` Cas 3 : `-6 4 -> -2, 2`), recherche dichotomique et primalité jusqu’à $\sqrt{x}$ (`rb-c3-e2`, `rb-c4-e3`). En outre, `pages.js` (pages annexes `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`) exige soudain des prérequis de mécanique/automatique B2–B3 (cinématique directe de manipulateur $L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2)$, couple mécanique $P = C\omega$, PWM servo, erreur statique $K_p/K_i$, critère de Ziegler-Nichols, AMDEC).
- **Objectifs annoncés** : Simuler méthodiquement la structure d’un programme, les boucles et temporisations, les conditions et fonctions, les tableaux et algorithmes (tri à bulles, dichotomie), les portes logiques et le chiffrement de César, et enfin les capteurs, seuils et régulation (`server/content/b1-robotique.js:39-42`).
- **Statistiques exactes vérifiées** :
  - Chapitres : **6** (Chapitre 1 gratuit `free: true`, Chapitres 2–6 protégés).
  - QCM : **36** questions de chapitres (6 par chapitre ; clés `stem`/`opts`/`correct`/`exp` ; biais « réponse la plus longue est correcte » : **17/36 [47 %]** strictement la plus longue, **22/36 [61 %]** la plus longue ou ex-æquo, culminant à 4/6 en Ch1 et 5/6 ex-æquo en Ch4) + **10** questions dans `simulateur-examen.html` = **46 QCM**.
  - Flashcards : **24** cartes mémoire (4 par chapitre).
  - Exercices interactifs : **18** (`rb-c1-e1` à `rb-c6-e3`, 3 par chapitre ; difficulté : 4 `n1`, 8 `n2`, 6 `n3`), **100 % en `language: "analyse"`** (17 au format `[Question N]` et 1 au format hérité `[Cas N]` : `rb-c1-e2` ; **0 exercice dans `grading-evidence.json`**).
  - Langages affichés vs exécutés : Le cours montre du **Python/MicroPython** (corrompu par des remplacements de texte) et mentionne **Arduino C++** (`setup()`/`loop()` en Ch1), mais **0 exercice n’exécute de code** ; tout est évalué par comparaison textuelle dans `local-runner.js` (`analyse`).
- **Appréciation structurée justifiée** :
  **Qualité insuffisante / Critique (non publiable en l’état)**. Le cours souffre de trois défaillances structurelles graves :
  1. **Corruption lexicale systématique par rechercher-remplacer** : des expressions françaises ont remplacé les mots-clés Python au milieu même du code (`l’extraction des champs`, `donnees_capteur`, `donnees_actionneur`, `de manière méthodique`, `l’étude de cas comporte`), rendant des extraits de code syntaxiquement invalides et des intitulés incohérents jusque dans les QCM et flashcards (`Que vaut 2 ^ 3 de manière méthodique ?`).
  2. **Rupture complète entre contenu et pages annexes (`pages.js`)** : `formules.html`, `simulateur-examen.html` et `exercices/exercices.html` introduisent de la mécatronique avancée (MGD 2-DOF, couple moteur, PID Ziegler-Nichols, AMDEC) sans aucun lien avec les 6 chapitres, tout en conservant dans `atelier.html` un mode d’emploi de stdin (`Entrée du programme`) qui n’existe pas en mode `analyse`.
  3. **Écart majeur par rapport aux 3 supports bruts** : ni le câblage Arduino réel (`ARDUINO_Exercices d'Applications.pdf`), ni les propriétés algébriques de Boole / tableaux de Karnaugh (`logique.pdf`), ni les montages matériels et la RAM/multiplexeur (`seance_tp_club_robotique_v2.pdf`) ne sont réellement enseignés ou pratiqués, alors que des notions absentes des supports (primalité à $\sqrt{x}$, dichotomie) et une règle Python fausse (`:.2f` avec virgule française dans `rb-c1-e3 Q3`) ont été introduites.

---


---

## CONSTATS_PROVISOIRES

- **`PED-C03-01` — Gravité : CRITIQUE** — Corruption lexicale massive par rechercher-remplacer dans les leçons, encadrés, QCM et flashcards.
  - *Preuves exactes* : `server/content/b1-robotique.js:11, 41, 46` (`de manière méthodique`), `chapitres-1-3.js:45` (`l’étude de cas comporte`), `60-61, 125, 150, 173` (`donnees_capteur`), `92-98` (`a, b = (int(x) for x in l’extraction des champs)`), `chapitres-4-6.js:83, 92, 124, 132, 139, 149` (`donnees_actionneur`, `l’extraction des champs`), `chapitres-4-6.js:201, 212, 228, 237, 275, 322` (`Les cinq portes de manière méthodique`, `Que vaut 2 ^ 3 de manière méthodique ?`), `pages.js:55, 106, 196, 435`.
  - *Impact* : L’apprenant lit du pseudo-code cassé et des phrases grammaticalement absurdes jusqu’aux questions d’examen ; impossibilité totale d’utiliser ces extraits dans un interpréteur réel.
  - *Remédiation* : Restaurer intégralement les termes Python exacts (`en Python`, `input()`, `.split()`, `le programme lit`) dans `chapitres-1-3.js`, `chapitres-4-6.js`, `b1-robotique.js` et `pages.js`, puis ajouter un test automatique anti-régression lexicale.

- **`PED-C03-02` — Gravité : CRITIQUE** — Pages transverses (`formules.html`, `simulateur-examen.html`, `exercices/exercices.html`) injectées avec de la robotique/mécatronique B2–B3 totalement hors programme.
  - *Preuves exactes* : `server/content/b1-robotique/pages.js:276, 291` (*« Analyse cinématique et modélisation géométrique des degrés de liberté du manipulateur »*), `pages.js:353-371` ($P = C \cdot \omega$, $120\text{ tr/min} \to 25{,}13\text{ W}$, hacheur), `pages.js:498-555` (codeur 1024 impulsions, MGD 2-DOF, PID Ziegler-Nichols, STO, AMDEC).
  - *Impact* : Un étudiant B1 ayant parfaitement assimilé les 6 chapitres échoue immédiatement devant les exercices supplémentaires et l’examen blanc.
  - *Remédiation* : Réécrire `formules.html`, `simulateur-examen.html` et `exercices/exercices.html` de `b1-robotique` pour n’évaluer strictement que les notions du programme B1 (logique combinatoire, boucles/seuils, bases Arduino/MicroPython).

- **`EXO-C03-01` — Gravité : CRITIQUE** — Exercice `rb-c1-e2` hérité au format `[Cas N]` avec format de sortie masqué et règle Python non enseignée sur les négatifs.
  - *Preuves exactes* : `server/exercises/b1-robotique.js:60-100` (`starter` avec `# Données : 7 3`, `examples[0].expected` masqué côté client en `analyse`, `tests` exigeant les préfixes non annoncés `somme :`, `difference :`, `produit :`, `quotient :`, `reste :`, et `cas:3` `-6 4 -> quotient : -2 / reste : 2`). Vérification `runner.js` : réponse sans préfixe `"10\n4\n21\n2\n1"` -> `passed: 0`.
  - *Impact* : Bloque l’apprenant dès le 2e exercice du chapitre gratuit (`free: true`) sur un problème purement cosmétique de formatage.
  - *Remédiation* : Convertir `rb-c1-e2` en format `[Question N]` explicite ou l’exécuter en vrai Python exécutable, et enseigner la division plancher des négatifs avant de la tester (ou restreindre aux entiers positifs).

- **`EXO-C03-02` — Gravité : CRITIQUE** — `rb-c1-e3 Q3` enseigne une règle Python factuellement fausse sur le format `:.2f`.
  - *Preuves exactes* : `server/exercises/b1-robotique.js:101-152` (Question 3 : *« Qu'affiche le format :.2f appliqué à 22.5 (avec la virgule française, sans unité) ? »*, `expected: "22,50||22.50"`), contredisant le Ch1 (`"13.67"`) et l’interpréteur Python ; `runner.js` rejette `"22,50 s"` (`passed: 0`).
  - *Impact* : Apprend un comportement faux sur les f-strings Python et pénalise l’unité ou le format standard.
  - *Remédiation* : Corriger l’énoncé et `expected` de Q3 pour n’attendre que `"22.50"` (format réel de `f"{22.5:.2f}"`).

- **`EXO-C03-03` — Gravité : ÉLEVÉE** — Défauts de tolérance et de cohérence dans `rb-c5-e3` (casse ignorée en Q3, unité `"position"` refusée en Q6).
  - *Preuves exactes* : `server/exercises/b1-robotique.js:770-826` (`tests[2]` Q3 : `expected: "C||c||lettre C||lettre c"` ; `tests[5]` Q6 : `expected: "1"`). Vérification `runner.js` : `"1 position"` -> `passed: 0`.
  - *Impact* : Q3 valide une faute de casse sur l’exercice même qui vérifie la conservation des majuscules ; Q6 rejette une réponse naturelle exacte.
  - *Remédiation* : Restreindre Q3 aux majuscules (`C||lettre C`) et accepter `"1||1 position||1 rang"` en Q6 (ou préciser « entier seul sans unité »).

- **`LANG-C03-01` — Gravité : ÉLEVÉE** — Décalage entre le cours d’algorithmique/code et l’évaluation exclusivement textuelle (`analyse`), accompagné d’une fausse notice `Entrée du programme` dans `atelier.html`.
  - *Preuves exactes* : 18/18 exercices de `server/exercises/b1-robotique.js` en `language: "analyse"`, `0` dans `grading-evidence.json`, tandis que `pages.js:184` ordonne *« déplie « Entrée du programme » et saisis-les avant d’exécuter »* sur un atelier sans champ `stdin`.
  - *Impact* : L’étudiant en robotique B1 ne rédige et n’exécute jamais la moindre ligne de Python, MicroPython ou C++ Arduino, et reçoit une instruction d’UI impossible à suivre.
  - *Remédiation* : Basculer les exercices algorithmiques (boucles, parité, tri, dichotomie, César, agrégats) sur de vrais tests Python exécutables (`language: "python"`) et supprimer la mention erronée d’`Entrée du programme` en mode `analyse`.

- **`SRC-C03-01` — Gravité : ÉLEVÉE** — Perte des notions cœur des 3 supports bruts (Arduino câblage/capteurs, Karnaugh/De Morgan, multiplexeur/bascule SR) remplacées par des notions non sourcées.
  - *Preuves exactes* : `CLUB DE ROBOTIQUE/seance_tp_club_robotique_v2.pdf` (C5 Multiplexeur, C6 Bascule SR, T1 220 Ω, T2 pull-down 10 kΩ, HC-SR04), `logique.pdf` (De Morgan, Karnaugh, circuit equations Ex 5.1–5.9), `ARDUINO_Exercices d'Applications.pdf` (Fritzing, ADC 10 bits, 7-seg anode/cathode, servo `Servo.h`, LCD 1602A) absents des Ch 1–6 ; ajouts non sourcés en Ch 3 (`primalité`, `rb-c3-e2`), Ch 4 (`dichotomie`, `rb-c4-e3`) et `pages.js` (mécatronique B2/B3).
  - *Impact* : Le cours ne prépare pas aux TP réels du club de robotique ni aux évaluations portant sur les fiches Arduino et l’algèbre de Boole.
  - *Remédiation* : Intégrer Karnaugh/De Morgan dans le Ch 5, les montages capteurs/actionneurs Arduino essentiels (ADC, PWM, pull-up/pull-down, 7-seg cathode/anode) dans le Ch 6, et retirer les ajouts non sourcés.

- **`PED-C03-03` — Gravité : MOYENNE** — Biais fort dans les QCM de chapitres (« l’option la plus longue est correcte ») + transition brute vers `ALERTE SEC` dans `rb-c3-e3`.
  - *Preuves exactes* : 17/36 QCM (47 %) ont la bonne réponse strictement la plus longue et 22/36 (61 %) ex-æquo (4/6 en Ch1, 5/6 ex-æquo en Ch4) ; `rb-c3-e3` (`server/exercises/b1-robotique.js:438`) porte sur le freinage anti-collision mais bascule en Q5 sur `ALERTE SEC` pour une sonde d’humidité `h = 25`.
  - *Impact* : Permet de deviner la moitié des QCM à la longueur sans comprendre le contenu ; la Q5 de `rb-c3-e3` surprend dans un énoncé de freinage.
  - *Remédiation* : Équilibrer la longueur des distracteurs sur les 36 QCM et harmoniser la Q5 de `rb-c3-e3` avec le scénario du robot aspirateur (ou du Ch 6).
