# Audit du cours : b1-robotique — Club de Robotique — programmer, simuler, contrôler (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-robotique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — `Premier contact : un programme, une carte` (`server/content/b1-robotique/chapitres-1-3.js:15-181`)
- **A. Intro (`situation`, L21-35)** : Contexte club de robotique clair (carte branchée sur port série, capteur/décision/action), mais corrompu dès L25 : *« On écrit ce premier programme de manière méthodique, parce que MicroPython — la variante… »* (`de manière méthodique` a remplacé « en Python »).
- **B. Explication (5 sections, L37-120)** :
  - L45 : *« En simulation Python, on l’écrit explicitement : l’étude de cas comporte, décide, agit »* (`l’étude de cas comporte` a remplacé « le programme lit »).
  - L60-61 : `x = donnees_capteur` et `n = int(donnees_capteur)` présentés comme syntaxe Python réelle alors que `donnees_capteur` n’est ni un mot-clé Python ni une fonction définie.
  - L92-98 : encadré `box('tech', 'de manière méthodique', 'terminal', ...)` affichant un bloc de code invalide : `a, b = (int(x) for x in l’extraction des champs)` — la phrase française `l’extraction des champs` a écrasé `input().split()`.
- **C. Exemples** : Les exemples de f-strings (`f"{moyenne:.2f}" → "13.67"`, point décimal) contredisent directement l’exercice `rb-c1-e3` Q3 qui attend `"22,50"` (« avec la virgule française »).
- **D. Mémorisation (`flashcards`, L171-181)** : 4 cartes ; L173 enseigne la fausse syntaxe `donnees_capteur` et `int(donnees_capteur)`, L174 écrit *« Différence entre / et // de manière méthodique ? »*.
- **E. Vérification / QCM (`questions`, L121-170)** : 6 questions (4/6 ont la bonne réponse la plus longue, stricte et ex-æquo). QCM L125 demande : *« Que lit exactement donnees_capteur ? »* — évaluation sur un identifiant inexistant issu d’un bug d’édition.

### Chapitre 2 — `Boucles et temporisations` (`server/content/b1-robotique/chapitres-1-3.js:182-340`)
- **A. Intro (`situation`, L187-202)** : Bonne accroche (LED qui clignote 5 fois, feu tricolore).
- **B. Explication (4 sections, L203-279)** : Explication claire de `for _ in range(k)`, placement de l’initialisation avant la boucle vs bilan après la boucle, et accord du pluriel dans les bilans. Toutefois aucune vraie temporisation Arduino (`delay(ms)`) ou MicroPython (`time.sleep`) n’est exécutée.
- **C. Exemples** : Séquences pas à pas cohérentes avec `rb-c2-e1..e3`.
- **D. Mémorisation (`flashcards`, L330-340)** : 4 cartes pertinentes sur le rôle de la boucle et du compteur.
- **E. Vérification / QCM (`questions`, L280-329)** : 6 questions (3/6 strictement plus longues, 4/6 ex-æquo). Pas de piège factuel majeur, mais centré sur le déroulé abstrait de boucles.

### Chapitre 3 — `Conditions et fonctions` (`server/content/b1-robotique/chapitres-1-3.js:341-491`)
- **A. Intro (`situation`, L346-361)** : Allées paires d’entrepôt et freinage sous seuil.
- **B. Explication (4 sections, L362-433)** : `EstPair` (booléen), comptage de deux branches, primalité jusqu’à $\sqrt{x}$, et seuils stricts (`<` vs `<=`). Le passage de la robotique vers le crible/primalité jusqu’à $\sqrt{n}$ (`Tester la primalité`, L397) est plaqué artificiellement (« caisses à numéro premier »).
- **C. Exemples** : Les exemples chiffrés préparent bien `rb-c3-e1..e3`, sauf que `rb-c3-e3` Q5 teste la sonde d’humidité `ALERTE SEC` alors que la section sur les seuils reste générique.
- **D. Mémorisation (`flashcards`, L484-491)** : 4 cartes ; L486 demande *« Comment teste-t-on la parité de manière méthodique ? »* (`de manière méthodique` résiduel).
- **E. Vérification / QCM (`questions`, L434-483)** : 6 questions (2/6 plus longues). Cohérentes sur le chapitre, hors corruption stylistique.

### Chapitre 4 — `Tableaux et algorithmes` (`server/content/b1-robotique/chapitres-4-6.js:15-179`)
- **A. Intro (`situation`, L20-34)** : Tri de mesures, registre d’entretien, recherche dans un catalogue trié.
- **B. Explication (4 sections, L35-118)** :
  - L35-76 : Tri à bulles et formule des comparaisons $n(n-1)/2$ correctement exposés.
  - L77-96 (`Structurer avec des dictionnaires`) : Nouvelle corruption grave à L83 (`parties = l’extraction des champs`) et L92 (`l’extraction des champs la découpe en deux morceaux de texte`). Enseigne du code Python illisible/inexécutable.
  - L97-118 (`Chercher par dichotomie`) : Bonne explication conceptuelle de `gauche`, `droite`, `milieu = (gauche + droite) // 2`, mais sans lien avec les PDF sources du club de robotique.
- **C. Exemples** : Déroulés manuels corrects mais lourds pour un début B1 (tri à bulles + dichotomie dans un même chapitre sans pouvoir exécuter le code).
- **D. Mémorisation (`flashcards`, L169-179)** : 4 cartes ; L170+ reprend le biais `l’extraction des champs` dans L149.
- **E. Vérification / QCM (`questions`, L119-168)** : 6 questions (**5/6 ex-æquo les plus longues**, 4/6 strictement plus longues). **L124 est gravement corrompue** : *« Une ligne "Awa 22" arrive de donnees_actionneur. Que vaut parties après l’extraction des champs ? »* — mêle deux artefacts textuels non-Python (`donnees_actionneur` et `l’extraction des champs`) et porte sur un exemple « Awa 22 » étranger au robot.

### Chapitre 5 — `Portes logiques et chiffrement` (`server/content/b1-robotique/chapitres-4-6.js:180-331`)
- **A. Intro (`situation`, L185-200)** : Sécurisation du départ d’un suiveur de ligne et chiffrement du journal de bord.
- **B. Explication (3 sections, L201-270)** :
  - L201 : Titre corrompu : `Les cinq portes de manière méthodique` !
  - L212, L228, L237 : Multiples occurrences de `de manière méthodique : a and b`, `de manière méthodique, la puissance se note **`.
  - Contenu de portes (`AND`, `OR`, `NOT`, `NAND`, `XOR`) et additionneur complet (`S`, `Cout`) juste sur le plan logique, mais réduit par rapport à `logique.pdf` (aucune loi de De Morgan, aucune simplification algébrique, aucune table de Karnaugh) et à `seance_tp_club_robotique_v2.pdf` (multiplexeur C5 et bascule SR C6 omis).
  - Chiffre de César expliqué mécaniquement (`(pos + d) % 26`) sans l’attaque par force brute demandée dans le TP d’origine.
- **C. Exemples** : Additionneur complet et décalage de César bien illustrés arithmétiquement.
- **D. Mémorisation (`flashcards`, L321-331)** : 4 cartes ; L322 demande *« Comment se note XOR de manière méthodique ? »*.
- **E. Vérification / QCM (`questions`, L271-320)** : 6 questions (2/6 strictement plus longues, 4/6 ex-æquo). **L275** contient l’intitulé absurde *« Que vaut 2 ^ 3 de manière méthodique ? »*.

### Chapitre 6 — `Capteurs, seuils et régulation` (`server/content/b1-robotique/chapitres-4-6.js:332-483`)
- **A. Intro (`situation`, L337-352)** : Afficheur 7 segments et régulateur de distance.
- **B. Explication (4 sections, L353-425)** :
  - L353 : Table 7 segments présentée purement comme correspondance de lettres `a..g`, sans cathode/anode commune ni câblage broche/résistance (pourtant centraux dans `ARDUINO_Exercices d'Applications.pdf`).
  - L376-425 : Seuils 3 états, format `:g` (suppression des zéros inutiles), minimum et moyenne entière `//`. Aucune boucle de régulation réelle (hystérésis, consigne, erreur, commande moteur).
- **C. Exemples** : Purement arithmétiques et rédactionnels.
- **D. Mémorisation (`flashcards`, L476-483)** : 4 cartes fonctionnelles sur les 7 segments et `:g`.
- **E. Vérification / QCM (`questions`, L426-475)** : 6 questions (2/6 strictement plus longues, 3/6 ex-æquo).

### Pages transverses (`server/content/b1-robotique/pages.js:1-598`)
- **`atelier.html` (L184, 196)** : Annonce *« Six lignes attendues : déplie « Entrée du programme » et saisis-les avant d’exécuter »* et *« l’étude de cas comporte le relevé avant le seuil »* alors que la page est en `data-language="analyse"` et `data-stdin=""` sans champ `Entrée du programme`.
- **`formules.html` (L276, 291)** : Injecte à deux reprises une phrase hors-programme sans rapport avec la section : *« Analyse cinématique et modélisation géométrique des degrés de liberté du manipulateur. »*
- **`simulateur-examen.html` (L353-435)** : 10 QCM (dont L435 *« Que vaut 2 ^ 3 de manière méthodique ? »*), mais surtout **Examen 1 Ex 3** calcule la puissance mécanique $P = C \cdot \omega$ ($120\text{ tr/min} \to 25{,}13\text{ W}$) et le hacheur — totalement hors-programme des 6 chapitres.
- **`exercices/exercices.html` (L498-555)** : Capteurs proprioceptifs/exteroceptifs, codeur optique 1024 impulsions, $v = R\omega$, FSM, PWM servo $1\text{–}2\text{ ms}$, MGD manipulateur 2-DOF ($L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2)$), singularités, PID Ziegler-Nichols (L527, L532), Safe Torque Off, AMDEC (L545) — niveau L3/Ingénieur hors-sol par rapport aux chapitres B1.

---
