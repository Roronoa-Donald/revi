# Audit du cours : `b1-architecture` — Circuit logique & architecture des ordinateurs (`B1`) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-architecture`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/b1-architecture.js`)

| ID | Ch | Format / Lang | Titre | Objectif / Préparation | Consigne / Contexte | Entrées / Sortie | Contraintes / Exemple | Correction (`runner.js`) / Feedback | Difficulté | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| `ar-c1-e1` | 1 | `[Question N]` / `analyse` | L'inventaire du labo du lycée technique | Clair (`n1`), préparé Ch1 | Scénario 5 questions réaliste (hardware/software, 4 familles, MS-DOS) | `q:1..q:5` ; `ex[0]` complet | Rappel dans `brief` légèrement spoiler | Solution passe ; feedback générique | Facile | **Bon** |
| `ar-c1-e2` | 1 | `[Cas N]` / `analyse` | Convertir Ko, Mo et Go | **Contradictoire (`n1`)** : réutilise `1 mo = 1024 ko` après Ch1 IEC | Grille abstraite `valeur unite` | `# Données : 4` (`1024 ko`, `1 ko`) ; `conversions : X` | `expected` masqué au client ; **Cas 2 exige `1 ko : 0.0009765625 mo`** (10 décimales exactes !) | Solution passe | **Excessif / piège décimal** | **CRITIQUE** (conflit IEC/binaire + 10 décimales exactes + format caché) |
| `ar-c1-e3` | 1 | `[Question N]` / `analyse` | Le débit du lien fibre de l'internat | Clair (`n2`), préparé Ch1 | 5 questions (facteur 8, 80 Mbps → Mo/s, 10 Mo/s → Mbps, temps 400 Mo) | `q:1..q:5` ; rappel formule dans `brief` | `ex[0]` complet | Solution passe | Adapté | **Très bon** |
| `ar-c2-e1` | 2 | `[Cas N]` / `analyse` | Du binaire au decimal | Clair (`n1`), préparé Ch2 | Grille brute sans scénario | `# Données : 5` (`1`, `1011`...) ; `1 : decimal=1` + `conversions : 5` | `expected` caché (`decimal=` sans accent ni espace autour de `=`) | Solution passe | Facile | **PROBLÉMATIQUE** (format masqué + `# Données : n`) |
| `ar-c2-e2` | 2 | `[Question N]` / `analyse` | Les codes de l'automate de la chaîne d'embouteillage | Clair (`n2`), préparé Ch2 | 6 questions (8 bits, hexa, octal, BCD, ASCII `A`) | `q:1..q:6` | `ex[0]` utile | Solution passe | Moyen | **Très bon** |
| `ar-c2-e3` | 2 | `[Question N]` / `analyse` | La balance et le lecteur du laboratoire d'analyses | Clair (`n3`), préparé Ch2 | 5 questions (`0,625`, MSB, quartets, hexa) | `q:1..q:5` | `ex[0]` clair | Solution passe | Moyen | **Très bon** |
| `ar-c3-e1` | 3 | `[Question N]` / `analyse` | Le régulateur d'humidité du magasin de semences | Clair (`n1`), préparé Ch3 | 5 questions (SVA `-53`, double zéro, C1) | `q:1..q:5` | `ex[0]` clair | Solution passe | Facile–Moyen | **Très bon** |
| `ar-c3-e2` | 3 | `[Question N]` / `analyse` | Les écarts de température du grossiste TogoFroid | Clair (`n2`), préparé Ch3 | 5 questions (C2 `-5`, lecture négatif, bornes 8 bits) | `q:1..q:5` | `ex[0]` clair | Solution passe | Moyen | **Très bon** |
| `ar-c3-e3` | 3 | `[Question N]` / `analyse` | La caisse électronique du marché de Kara | Clair (`n3`), préparé Ch3 | 6 questions (addition 8 bits, overflow signé, décalage gauche) | `q:1..q:6` | `ex[0]` utile | Solution passe | Moyen | **Très bon** |
| `ar-c4-e1` | 4 | `[Question N]` / `analyse` | Les portes logiques du portail du lycée | Clair (`n1`), préparé Ch4 | 5 questions (XOR, AND, NAND, nb lignes $2^3$) | `q:1..q:5` | `ex[0]` clair | Solution passe | Facile | **Très bon** |
| `ar-c4-e2` | 4 | `[Question N]` / `analyse` | L'additionneur complet du totalisateur de l'atelier | Clair (`n2`), préparé Ch4 | 5 questions (additionneur 1 bit, cascade 8 bits) | `q:1..q:5` | `ex[0]` clair | Solution passe | Moyen | **Très bon** |
| `ar-c4-e3` | 4 | `[Cas N]` / `analyse` | Decodeur 2 vers 4 | Confus (`n3`) : bits inversés `a b` → `ba` | Grille `a b` (LSB d'abord !), format rigide | `# Données : 4` (`0 1`...) ; `0 1 : Y3Y2Y1Y0 = 0100` + `decodages : 4` | `expected` masqué ; **hint 2 Bash (`if imbrique ou un case`)** | Solution passe | Moyen (piège syntaxique) | **PROBLÉMATIQUE** (format caché + indice Bash + ordre `a b` contre-intuitif) |
| `ar-c5-e1` | 5 | `[Question N]` / `analyse` | La bascule D de la barrière du parking du lycée | Clair (`n1`), préparé Ch5 | 5 questions front par front | `q:1..q:5` | Variantes nettes | Solution passe | Facile–Moyen | **Très bon** |
| `ar-c5-e2` | 5 | `[Cas N]` / `analyse` | Bascule JK | Clair (`n2`), préparé Ch5 | Grille `n`, `Q_initial`, puis paires `J K` | `# Données : 5`, `# Données : 0`, `# Données : 1 1`... | `expected` masqué (`front 1 : Q=1` + `etat final : Q=0` impossible à deviner sans exemple visible) | Solution passe | Moyen | **PROBLÉMATIQUE** (format masqué + `# Données : n` ambigu) |
| `ar-c5-e3` | 5 | `[Question N]` / `analyse` | Le compteur modulo 8 de la banque de quartier | Clair (`n3`), préparé Ch5 | 5 questions (compteur 3 bits, diviseur de fréquence) | `q:1..q:5` | `ex[0]` utile | Solution passe | Moyen | **Très bon** |
| `ar-c6-e1` | 6 | `[Question N]` / `analyse` | Les périphériques du poste de la bibliothèque | Clair (`n1`), préparé Ch6 | 5 questions (classification E / S / E-S) | `q:1..q:5` | `ex[0]` clair | Solution passe | Facile | **Très bon** |
| `ar-c6-e2` | 6 | `[Question N]` / `analyse` | Les blocs de von Neumann du poste de comptabilité | Clair (`n2`), préparé Ch6 | 5 questions (UAL, UC, RAM/ROM, E/S) | `q:1..q:5` | `ex[0]` clair | Solution passe | Facile–Moyen | **Très bon** |
| `ar-c6-e3` | 6 | `[Question N]` / `analyse` | Qualifier les postes de la salle multimédia | Clair (`n3`), préparé Ch6 | 5 questions (seuils fréquence/RAM + 4 critères CPU) | `q:1..q:5` | `ex[0]` utile | Solution passe | Moyen | **Très bon** |

### Analyse détaillée des exercices problématiques

1. **`ar-c1-e2` (« Convertir Ko, Mo et Go », `server/exercises/b1-architecture.js:60-99`) — CRITIQUE** :
   - `brief` : *« Dans cet exercice, ces codes historiques désignent respectivement le kio (`2^10` octets), le Mio (`2^20` octets) et le Gio (`2^30` octets), avec `1 mo = 1024 ko` et `1 go = 1024 mo`. »*
   - `starter` : `# Données : 4` / `# Données : 1024 ko` ...
   - `hints[1]` : *« Conservez toutes les décimales nécessaires : 1 ko correspond à `0.0009765625` mo. »*
   - **Problèmes** : (a) **Rupture avec Ch1** qui martèle de ne pas confondre `ko = 1000` (SI) et `Kio = 1024` (IEC), avant d'imposer immédiatement `1024 ko : 1 mo` en minuscules ; (b) exige de calculer `1 / 1024 = 0.0009765625` à **10 décimales exactes** (sans calculatrice ni tolérance `0.001`) ; (c) `expected` masqué côté client (`index.js:117-119`).

2. **`ar-c4-e3` (« Decodeur 2 vers 4 », `server/exercises/b1-architecture.js:566-605`) — ÉLEVÉE** :
   - `starter` : `# Données : 4` / `# Données : 0 1` ...
   - `tests[0]` : `expected: "0 1 : Y3Y2Y1Y0 = 0100\n1 1 : Y3Y2Y1Y0 = 1000\n0 0 : Y3Y2Y1Y0 = 0001\n1 0 : Y3Y2Y1Y0 = 0010\ndecodages : 4"`.
   - `hints[1]` : *« Un if imbrique ou un case sur les deux bits donne le mot de 4 caractères. »* (**indice Bash**).
   - **Problèmes** : Convention inversée `a b` (LSB puis MSB → `ba`) source d'erreur gratuite, format exact `a b : Y3Y2Y1Y0 = XXXX` + `decodages : n` invisible au client, et indice `case`/`if imbrique`.

3. **`ar-c5-e2` (« Bascule JK », `server/exercises/b1-architecture.js:658-697`) — ÉLEVÉE** :
   - `starter` :
     ```text
     [Cas 1 — Basculements en serie]
     # Données : 5
     # Données : 0
     # Données : 1 1
     ```
   - `tests[0]` : `expected: "front 1 : Q=1\n...\netat final : Q=0"`.
   - **Problèmes** : Les deux premiers `# Données :` (`5` = nb de fronts, `0` = `Q_initial`) ne sont même pas étiquetés dans le `starter`, et `expected` (`front k : Q=X`, `etat final : Q=X`) est masqué côté client.

4. **`ar-c2-e1` (« Du binaire au decimal », `server/exercises/b1-architecture.js:152-191`) — MOYENNE** :
   - Grille `# Données : 5` / `1011 : decimal=11` / `conversions : 5` : format caché côté client (`decimal=` sans accent), contrastant avec l'excellente qualité des 14 exercices `[Question N]`.

---
