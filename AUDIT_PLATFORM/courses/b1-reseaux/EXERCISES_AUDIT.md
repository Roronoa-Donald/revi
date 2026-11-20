# Audit du cours : `b1-reseaux` — Architecture des réseaux (`B1`) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-reseaux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/b1-reseaux.js`)

*(Rappel plateforme : sur TOUS les exercices `analyse`, `server/exercises/index.js:117-119` supprime `examples[].expected` avant envoi au navigateur, `scripts/generate-code-labs.js:125` n'injecte pas `Sortie attendue` dans le HTML, et `server/routes/exercises.js:266-267` masque `test.hint` en retournant un message générique unique sur échec. Ce défaut structurel affecte critique­ment les 15 exercices au format `[Cas N]`.)*

| ID | Ch | Format / Lang | Titre | Objectif / Préparation | Consigne / Contexte | Entrées / Sortie | Contraintes / Exemple | Correction (`runner.js`) / Feedback | Difficulté | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| `re-c1-e1` | 1 | `[Cas N]` / `analyse` | LAN ou WAN | Clair (`n1`), préparé Ch1 | Sec, grille Bash convertie (`reseau portee`), peu contextualisé | `# Données : 1` (compteur `n` résiduel de `read`) ; format strict `reseau : LAN` + compteurs `lan :`/`wan :` | Contraintes strictes sans exemples de sortie visibles | Solution passe ; feedback générique sans indice | Facile | **PROBLÉMATIQUE** (format masqué + `# Données : n`) |
| `re-c1-e2` | 1 | `[Cas N]` / `analyse` | Poste-à-poste ou client-serveur | Clair (`n1`), préparé Ch1 | Sec (`pairapair`/`centralise`), grille rigide | `# Données : 1` ; sortie exacte `workgroup`/`client-serveur` + `centralises : oui/non` | `expected` masqué au client (`workgroup` vs `poste-a-poste` facile à rater) | Solution passe ; feedback générique | Facile | **PROBLÉMATIQUE** (format masqué + `# Données : n`) |
| `re-c1-e3` | 1 | `[Cas N]` / `analyse` | Les cinq types de réseaux | Clair (`n3`), préparé Ch1 | Sec, codage artificiel à 1 lettre (`p,l,w,m,g`) | `# Données : 1`..`5` ; sortie `nom : TYPE` + `wlan : X/n` | `expected` masqué ; format exact `wlan : X/n` deviné à l'aveugle | Solution passe ; feedback générique | Facile–Moyen | **PROBLÉMATIQUE** (format masqué + `# Données : n`) |
| `re-c2-e1` | 2 | `[Cas N]` / `analyse` | Bus, anneau, étoile | Clair (`n1`), préparé Ch2 | Descriptif mais format rigide (`fragile`, `boucle`, `centralise`) | `# Données : 1`..`3` ; sortie `etoiles : X/n` | `expected` masqué ; lexique imposé difficile à déduire | Solution passe ; `hints` sans Bash explicite mais grille Bash résiduelle | Facile | **PROBLÉMATIQUE** (format masqué + `# Données : n`) |
| `re-c2-e2` | 2 | `[Cas N]` / `analyse` | Choisir le support | Confus (`n2`), Ch2 enseigne `10Base2` coaxial | Consigne écrase UTP/STP/fibre sous le même mot `conseille` et rejette `coaxial 10Base2` en `support inconnu` | `# Données : 1`..`4` ; sortie `blindes : X/n` | `expected` masqué ; contradiction avec Ch2 sur coaxial | Solution passe MAIS **typo `cities : conseille` dans `solution`** | Moyen (piège artificiel) | **PROBLÉMATIQUE** (typo solution + coaxial renié + format masqué) |
| `re-c2-e3` | 2 | `[Cas N]` / `analyse` | La panne de câble | Clair (`n3`), préparé Ch2 | Grille abstraite (`topo panne`) | `# Données : 1`..`4` ; `bascule anneau secondaire`, `reseau hors service` | `expected` masqué ; chaînes exactes impossibles à deviner sans modèle visible | Solution passe ; **indice Bash explicite** (`if`, `case`) | Moyen | **PROBLÉMATIQUE** (indice Bash + format masqué) |
| `re-c3-e1` | 3 | `[Cas N]` / `analyse` | Les sept couches OSI | **Fautif (`n1`)** : entrée auto-divulguée et **fausse** | `objet couche` où `couche` (`c1..c7`) **est déjà la réponse** ; Cas 2 dit `trame c1` | `# Données : 2`, `trame c1`, `paquet c3`, `mac c2` | `expected` masqué ; **Cas 2 attend `trame : 1-physique`** | Solution passe avec **erreur factuelle** ; **indice Bash `case`** | Trivial mais faux | **CRITIQUE** (`trame = 1-physique`, réponses dans l'entrée, indice Bash) |
| `re-c3-e2` | 3 | `[Question N]` / `analyse` | L'inventaire du local réseau de l'agence | Bon (`n2`), préparé Ch3 | Récit structuré en 6 questions réalistes | Questions numérotées `q:1..q:6` | Variantes `||` tolérantes ; `examples[0].stdin` aide sans divulgation de sortie | Solution passe ; feedback générique | Adapté | **Globalement bon** (variantes perfectibles, pas de feedback ciblé) |
| `re-c3-e3` | 3 | `[Cas N]` / `analyse` | Le dépannage par couches | Clair (`n3`), préparé Ch3 | Grille rigide (`incident c1..c7`) contenant déjà l'indice de couche | `# Données : 1`..`4` ; `verifier les cables` + `physiques : X/n` | `expected` masqué ; phrases exactes sans accents imposées | Solution passe ; **indice Bash `case`** | Facile | **PROBLÉMATIQUE** (indice Bash + format masqué) |
| `re-c4-e1` | 4 | `[Cas N]` / `analyse` | Les quatre couches TCP/IP | Clair (`n1`), préparé Ch4 | Grille technique, traits d'union obligatoires (`acces-reseau`) | `# Données : 1`..`4` ; `transport : X/n` | `expected` masqué ; tiret dans `acces-reseau` facile à oublier | Solution passe ; format caché | Moyen | **PROBLÉMATIQUE** (format masqué + `# Données : n`) |
| `re-c4-e2` | 4 | `[Question N]` / `analyse` | Le three-way handshake de la banque en ligne | Bon (`n2`), préparé Ch4 | Scénario réaliste en 5 questions sur numéros de séquence | Questions `q:1..q:5` ; réponses numériques ou courtes | Variantes `||` présentes ; `examples[0]` montre un exemple résolu complet | Solution passe ; feedback générique | Adapté | **Globalement bon** |
| `re-c4-e3` | 4 | `[Cas N]` / `analyse` | TCP contre UDP | Clair (`n3`), préparé Ch4 | Grille `flux : fiable` / `rapide` + `fiables : X/n` | `# Données : 1`..`3` | `expected` masqué | Solution passe ; format caché | Facile | **PROBLÉMATIQUE** (format masqué + `# Données : n`) |
| `re-c5-e1` | 5 | `[Cas N]` / `analyse` | Lire une adresse MAC | Clair (`n1`), préparé Ch5 | Grille syntaxique (`srv 001A2B3C4D5E`) | `# Données : 1`..`3` ; `mac valide`/`mac invalide` + `invalides : X/n` | `expected` masqué ; exemples valides/invalides lisibles | Solution passe ; **indice Bash `[0-9a-fA-F]` `case`** | Facile | **PROBLÉMATIQUE** (indice Bash + format masqué) |
| `re-c5-e2` | 5 | `[Question N]` / `analyse` | Réseau ou hôte : le masque du bureau Nuit et Jour | Bon (`n2`), préparé Ch5 | Scénario concret IP + masque `/24` + ARP/routeur | Questions `q:1..q:5` | Variantes `||` bien couvertes | Solution passe | Adapté | **Globalement bon** |
| `re-c5-e3` | 5 | `[Cas N]` / `analyse` | La classe de l'adresse | **Contradictoire (`n3`)** | Grille `adresse premieroctet` | `# Données : 1`..`4` ; attend `boucle locale`, `classe D`, `classe E`, `reservee`, `speciales : X/n` | `expected` masqué ; **hint 3 contredit `brief` et `tests`** | Solution passe mais **indice 3 faux + indice 1 Bash (`if/elif -le -ge`)** | Moyen | **CRITIQUE** (indice faux + Bash + format masqué) |
| `re-c6-e1` | 6 | `[Cas N]` / `analyse` | Emprunter des bits | Clair (`n1`), préparé Ch6 | Grille `reseau emprunt` ; `/31` exclu | `# Données : 1`..`3` ; `/27 (8 sous-reseaux, 30 hotes)` | `expected` masqué ; format parenthèses/virgules introuvable à l'aveugle | Solution passe ; format rigide caché | Moyen | **PROBLÉMATIQUE** (format masqué + `# Données : n`) |
| `re-c6-e2` | 6 | `[Cas N]` / `analyse` | Le nouveau masque | Clair (`n2`), préparé Ch6 | Grille `reseau emprunt` ; attend `255.255.255.128 (/25)` + `slash28 : X/n` | `# Données : 1`..`3` | `expected` masqué | Solution passe ; **indice Bash `1 << (8 - emprunt)`** | Moyen | **PROBLÉMATIQUE** (indice Bash bit-shift + format masqué) |
| `re-c6-e3` | 6 | `[Cas N]` / `analyse` | Le plan d'adressage VLSM | Clair (`n3`), préparé Ch6 | Grille `site hotes` ; attend `liaisons : X/n` | `# Données : 1`..`4` | `expected` masqué ; impossible de deviner la syntaxe exacte sans exemple visible | Solution passe ; **indice Bash `boucle while`** | Moyen | **PROBLÉMATIQUE** (indice Bash `while` + format masqué) |

### Analyse détaillée des exercices problématiques

1. **`re-c3-e1` (« Les sept couches OSI », `server/exercises/b1-reseaux.js:248-287`) — CRITIQUE** :
   - `brief` : *« Analysez chaque ligne proposée « objet couche » : couche vaut `c1` à `c7`. Pour chaque ligne, indiquez `objet : N-nom` »*.
   - `starter` :
     ```text
     [Cas 1 — Un seul c3]
     # Données : 1
     # Données : paquet c3
     A_COMPLETER
     [Cas 2 — Couche 2]
     # Données : 2
     # Données : trame c1
     # Données : mac c2
     ```
   - `tests[1]` (`cas:2`) : `expected: "trame : 1-physique\nmac : 2-liaison\nrouteurs : 0/2"`.
   - `hints[0]` : *"Un case à sept valeurs, chaque valeur donnant « N-nom »."*
   - **Problèmes** : (a) L'entrée contient déjà la couche (`paquet c3`, `mac c2`, `a c7`), rendant toute réflexion réseau nulle ; (b) `trame c1` force la réponse scientifiquement fausse `trame : 1-physique` alors que le Ch3 et le Ch4 définissent la trame en couche 2 ; (c) `# Données : 1` / `2` hérite du `read n` Bash ; (d) `hints[0]` parle de `case` Bash.

2. **`re-c5-e3` (« La classe de l'adresse », `server/exercises/b1-reseaux.js:609-648`) — CRITIQUE** :
   - `brief` définit : `classe A` (1–126), `classe B` (128–191), `classe C` (192–223), `classe D` (224–239), `classe E` (240–254), `boucle locale` (127), `reservee` (0 ou 255).
   - `tests[0]` (`cas:1`) : `expected: "localhost : boucle locale\nspeciales : 1/1"`.
   - `hints[0]` : *"Une suite de if/elif avec -le et -ge évite le case : les tranches sont numériques."* (syntaxe Bash).
   - `hints[2]` : *"Lisez uniquement le premier octet : 1-126 -> classe A, 128-191 -> classe B, 192-223 -> classe C, >=224 ou 127 -> reservee."* (**Faux** : contredit frontalement le `brief`, les `tests` et le Ch5 où 127 = boucle locale, 224–239 = classe D, 240–254 = classe E !).

3. **`re-c2-e2` (« Choisir le support », `server/exercises/b1-reseaux.js:168-207`) — ÉLEVÉE** :
   - `solution` ligne 204 : contient la coquille `"cities : conseille"` (invalide si copié, même si les `tests` ont le bon mot).
   - `hints[0]` : *"Distinguez [...] et le coaxial hors référentiel (« support inconnu »)."* — or le Chapitre 2 enseigne explicitement le coaxial `10Base2` (`chapitres-1-3.js:222`). Et UTP, STP et fibre optique doivent tous répondre uniformément `conseille`, ce qui ne vérifie pas si l'étudiant sait distinguer les supports.

4. **Système global `[Cas N]` sur 15 exercices (`re-c1-e1..e3`, `re-c2-e1..e3`, `re-c3-e1`, `re-c3-e3`, `re-c4-e1`, `re-c4-e3`, `re-c5-e1`, `re-c5-e3`, `re-c6-e1..e3`) — CRITIQUE** :
   - Tous conservent `# Données : <entier>` en première ligne (`starter` hérité du `stdin` de `read n` Bash), non expliqué dans l'énoncé.
   - Tous ont `examples[0].expected` filtré côté client par `server/exercises/index.js:117-119` et omis par `scripts/generate-code-labs.js:125`. L'étudiant ne voit aucun exemple du format exact exigé (ex. `agence : /27 (8 sous-reseaux, 30 hotes)`, `res1 : 255.255.255.128 (/25)`, `acces-reseau`, `bascule anneau secondaire`, `speciales : X/n`).
   - Six d'entre eux (`re-c2-e3`, `re-c3-e1`, `re-c3-e3`, `re-c5-e1`, `re-c5-e3`, `re-c6-e2`, `re-c6-e3`) donnent des instructions de programmation Bash (`case`, `if/elif -le -ge`, `1 << (8 - emprunt)`, `boucle while`, `[0-9a-fA-F]`) dans leurs indices.

---
