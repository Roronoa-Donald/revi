# Audit du cours : `masterclass-apprendre` — Masterclass Apprendre à apprendre (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `masterclass-apprendre`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/masterclass-apprendre.js`)

| ID | Ch. | Niv. | Lang. | Format | Titre | Sol. passe | Verdict pédagogique |
| :--- | :-: | :-: | :-: | :---: | :--- | :-: | :--- |
| `mc2-c1-e1` | 1 | `n1` | `analyse` | `[Cas N]` (3) | Typologie des mémoires | 3/3 | Moyen (grille `[Cas N]` basique à 3 étiquettes) |
| `mc2-c1-e2` | 1 | `n2` | `analyse` | `[Cas N]` (3) | Simulation arithmétique d'un seuil fictif | 3/3 | **Médiocre** (calcul `S = I + E` déclaré sans valeur scientifique dans l'énoncé) |
| `mc2-c1-e3` | 1 | `n3` | `analyse` | `[Cas N]` (3) | Regroupement de chiffres selon une règle fictive | 3/3 | **Médiocre** (formatage de tirets tous les 3 chiffres sans intérêt cognitif) |
| `mc2-c2-e1` | 2 | `n1` | `analyse` | `[Cas N]` (3) | Rappel actif vs Révision passive | 3/3 | Moyen (classification simple en 3 cas) |
| `mc2-c2-e2` | 2 | `n2` | `analyse` | `[Cas N]` (3) | Mesure de l'illusion de compétence | 3/3 | Moyen (soustraction `Note_Predite - Note_Reelle`, énoncé *« Lit une ligne »*) |
| `mc2-c2-e3` | 2 | `n3` | `analyse` | `[Cas N]` (3) | Audit de clarté Feynman | 3/3 | **Inadapté** (compter à la main les mots de $>8$ lettres et calculer `round(complexes / total * 100, 1)` sous `[Cas N]`) |
| `mc2-c3-e1` | 3 | `n1` | `analyse` | `[Cas N]` (3) | Courbe de l'oubli d'Ebbinghaus | 3/3 | Moyen (calcul d'exponentielle $e^{-t/S}$, indice Python `round(R * 100, 1)`) |
| `mc2-c3-e2` | 3 | `n2` | `analyse` | `[Cas N]` (3) | Simulateur de boîtes de Leitner | 3/3 | Correct (règle de transition de boîte claire, mais énoncé *« Lit une ligne »*) |
| `mc2-c3-e3` | 3 | `n3` | `analyse` | `[Cas N]` (3) | Calculateur du facteur d'aisance SM-2 | 3/3 | Moyen (calcul SM-2 + seuils de difficulté, indice Python `max(1.3, EF + delta)`) |
| `mc2-c4-e1` | 4 | `n1` | `analyse` | `[Cas N]` (3) | Théorie du double codage de Paivio | 3/3 | Moyen (pondération arbitraire $1 \times \text{mots} + 3 \times \text{schémas} + 2 \times \text{liens}$) |
| `mc2-c4-e2` | 4 | `n2` | `analyse` | `[Cas N]` (3) | Aplatisseur de carte mentale (Mind Map) | 3/3 | Moyen (exercice de parsing d'arbre indenté converti en copie manuelle `[Cas N]`) |
| `mc2-c4-e3` | 4 | `n3` | `analyse` | `[Cas N]` (3) | Le Palais de la mémoire (Méthode des Loci) | 3/3 | Moyen (recherche clé/valeur dans une chaîne `1:hall:valise;...`) |
| `mc2-c5-e1` | 5 | `n1` | `analyse` | `[Cas N]` (3) | Générateur de session entrelacée (Interleaving) | 3/3 | Moyen (répétition cyclique de matières `A -> B -> C`) |
| `mc2-c5-e2` | 5 | `n2` | `analyse` | `[Cas N]` (3) | Typologie des erreurs cognitives | 3/3 | Moyen (recopie mot pour mot d'une phrase de remède selon le code `ENC`/`REC`/`TRA`) |
| `mc2-c5-e3` | 5 | `n3` | `analyse` | `[Cas N]` (3) | Calcul d'un taux et classement dans des bandes fictives | 3/3 | **Médiocre** (simple division `100 * reussis / total` avec désaveu dans l'énoncé) |
| `mc2-c6-e1` | 6 | `n1` | `analyse` | `[Cas N]` (3) | Planificateur de cycles Pomodoro | 3/3 | **Bugué** (l'indice 3 `cycles = minutes // 25` donne 5 cycles pour `140` au lieu des 4 attendus !) |
| `mc2-c6-e2` | 6 | `n2` | `analyse` | `[Cas N]` (3) | Indice de calibration métacognitive (Score de Brier) | 3/3 | Moyen (calcul pertinent du score de Brier à 3 décimales, mais format `[Cas N]` rigide) |
| `mc2-c6-e3` | 6 | `n3` | `analyse` | `[Cas N]` (3) | Rétroplanning de révision espacée avant examen | 3/3 | Moyen (addition $J_0 + 1, +3, +7, +14$, énoncé *« Lit une ligne »*) |

### Analyse détaillée des exercices problématiques
1. **`mc2-c6-e1` (`server/exercises/masterclass-apprendre.js:623-663`) — Indice 3 mathématiquement faux** :
   - L'indice 3 affirme : *« `1. cycles = minutes // 25. 2. Chaque cycle ajoute 25 min de travail. 3. Pause de 5 min par cycle, sauf 20 min pour le quatrième.` »*
   - Dans le Cas 2 (`# Données : 140`), si l'étudiant applique `140 // 25`, il obtient **5 cycles** (`125 min` de travail). Or la solution officielle et le test 2 attendent **`Cycles complets: 4 | Temps de travail: 100 min | Temps de pause: 35 min`** (car 4 cycles avec leurs pauses durent $3 \times (25+5) + (25+20) = 135\text{ min} \le 140\text{ min}$). L'indice 3 induit donc directement l'étudiant en erreur.
2. **`mc2-c1-e2`, `mc2-c1-e3`, `mc2-c5-e3` — Exercices « désavoués » sans valeur pédagogique** :
   - Au lieu de remplacer ces 3 exercices par de vraies études de cas cognitives (comme dans `erp-si` et `ingenierie-besoin`), un correctif antérieur a simplement ajouté un avertissement expliquant que les formules demandées sont fictives et arbitraires (*« Simulation arithmétique d’un seuil fictif »*, *« Regroupement de chiffres selon une règle fictive »*, *« Calcul d’un taux et classement dans des bandes fictives »*). Demander à un étudiant de B2 de calculer à la main une formule que l'énoncé qualifie lui-même d'arbitraire et sans fondement scientifique n'a aucun sens pédagogique.

---
