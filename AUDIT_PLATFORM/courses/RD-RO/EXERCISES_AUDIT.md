# Audit du cours : RD-RO — Recherche Opérationnelle B2 (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `RD-RO`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT
Tous les 20 exercices de `server/exercises/RD-RO.js` sont en `language: "analyse"` (évaluation via `local-runner.js:174-277` et `runner.js:152-275`, affichée comme vérification formative sans note). Lors de la vérification technique avec `runTests`, `20/20` corrigés passent `3/3` et `20/20` passent `examples[0]` — **mais cette réussite technique masque de graves défauts d'énoncés rendant 15 à 20 exercices injouables ou piégeux pour un vrai apprenant** :

| ID | Ch | Nv | Lang | Sol | Ex0 | Défauts constatés (12 critères) |
|---|---|---|---|---|---|---|
| `ro2-c1-e1` | 1 | n1 | analyse | 3/3 | OK | `examples[0].stdin` = `"ex:1"` : le navigateur affiche `Cas d'exemple: ex:1` sans données ni `expected` (`chapitre1.html:248`). |
| `ro2-c1-e2` | 1 | n2 | analyse | 3/3 | OK | Même défaut : `Cas d'exemple: ex:1` sans données ni exemple de sortie `REALISABLE s1=2 s2=1`. |
| `ro2-c1-e3` | 1 | n3 | analyse | 3/3 | OK | `Cas d'exemple: ex:1` opaque ; le cours Ch.1 ne donne aucun exemple chiffré de problème de mélange (`MIN`). |
| `ro2-c1-e4` | 1 | n2 | analyse | 3/3 | OK | `Cas d'exemple: ex:1` opaque (contrainte banc de test masquée) ; contrainte `=` non illustrée numériquement en Ch.1. |
| `ro2-c1-e5` | 1 | n3 | analyse | 3/3 | OK | `Cas d'exemple: ex:1` opaque ; format `NOTION: <mot-clé>` bien spécifié dans le brief mais sans exemple visible. |
| `ro2-c2-e1` | 2 | n1 | analyse | 3/3 | OK | **Énoncé mutilé (`L231`)** : `Analysez les paramètres du problème pour chaque cas. <code>1</code>, <code>2</code>) ;` — champ `num` tronqué, impossible de comprendre `# Données : 2;2,5;LE;30`. **Indices Python (`L234-235`)** : `Découpez la ligne par ";"`, `SENS == "LE"`. |
| `ro2-c2-e2` | 2 | n2 | analyse | 3/3 | OK | **Énoncé incomplet (`L272`)** : ne décrit pas l'ordre des 6 nombres `# Données : 3,1,15;1,2,10` ; tutoiement (`applique`). **Indices Python (`L275-276`)** : `abs(delta) < 1e-6, affiche...`. Aucun exemple Cramer en Ch.2. |
| `ro2-c2-e3` | 2 | n3 | analyse | 3/3 | OK | **Énoncé mutilé + HTML cassé (`L313`)** : `...cas...</code> contenant :`. **Indices Python (`L316-317`)** : `Parse les contraintes dans une liste de tuples`, `marge EPS`. |
| `ro2-c3-e1` | 3 | n1 | analyse | 3/3 | OK | **Énoncé mutilé + HTML cassé (`L354`)** : `...cas...</code>.`. **Indices Python (`L357`)** : `Découpez par virgule puis chaque couple par deux-points`. |
| `ro2-c3-e2` | 3 | n2 | analyse | 3/3 | OK | **Énoncé mutilé + HTML cassé (`L395`)** : `...cas...;a1k,a2k,...</code>.` + tutoiement (`choisis`). **Indices Python (`L398`)** : `aik <= 0`. |
| `ro2-c3-e3` | 3 | n3 | analyse | 3/3 | OK | **Énoncé mutilé + HTML cassé (`L436`)** : `...cas...|L2_coeff1,...</code>`. **Indices Python (`L439-440`)** : `indices 0-indexés (r-1, c-1)`. **Bug `runner.js`** : rejette `0.33, 1.00, 3.00 | 1.67, 0.00, 5.00` (espace après virgule) ! |
| `ro2-c4-e1` | 4 | n1 | analyse | 3/3 | OK | **Énoncé incomplet (`L477`)** : ne spécifie pas le format `# Données : 4,6;2,1,10;1,3,15` (`c1,c2;a11,a12,b1;a21,a22,b2`), mélange `Génère et Indiquez`. |
| `ro2-c4-e2` | 4 | n2 | analyse | 3/3 | OK | **Énoncé incomplet (`L518`)** : ne spécifie pas l'ordre des 4 paires dans `3,5;7,2;16,11;0.333333,2.333333`. **Indice Python (`L522`)** : `abs(w - z) < 1e-5`. |
| `ro2-c4-e3` | 4 | n3 | analyse | 3/3 | OK | **Énoncé mutilé + HTML cassé (`L559`)** : `...cas...;y1,y2,...</code>` + tutoiement (`vérifie`, `liste`). **Indices Python (`L562-563`)**. |
| `ro2-c5-e1` | 5 | n1 | analyse | 3/3 | OK | **Énoncé mutilé + HTML cassé (`L600`)** : `...cas...;d1,d2,...</code>` (manque les offres `o1,o2,...`). |
| `ro2-c5-e2` | 5 | n2 | analyse | 3/3 | OK | **Énoncé incomplet (`L641`)** : ne spécifie pas le format `# Données : 30,20;25,25;4,2|3,5` (`offres;demandes;coûts`). **Indices Python (`L644-645`)**. |
| `ro2-c5-e3` | 5 | n3 | analyse | 3/3 | OK | **Énoncé incomplet (`L682`)** : ne spécifie pas la matrice `4,8,9|6,3,7|8,5,2` (lignes = personnes, colonnes = tâches), tutoiement (`Effectue`, `trouve`). Remarque : le brief demande d'évaluer les 6 permutations, contournant la couverture des zéros du Hongrois. |
| `ro2-c6-e1` | 6 | n1 | analyse | 3/3 | OK | **Énoncé mutilé + HTML cassé (`L723`)** : `...cas...</code>` (format `Tache:preds,duree` supprimé). **Indice Python (`L726`)** : `Parse chaque tâche dans un dictionnaire`. |
| `ro2-c6-e2` | 6 | n2 | analyse | 3/3 | OK | **Énoncé mutilé + HTML cassé (`L764`)** : `...cas...</code>.` (format `Tache:ES,LF,duree` supprimé). **Indice (`L769`)** parle de passe arrière alors que `LF` est déjà fourni ! **Bug `runner.js`** : rejette `MARGES: A=0, B=0, C=0 CRITIQUES: A-B-C` (espace après virgule). |
| `ro2-c6-e3` | 6 | n3 | analyse | 3/3 | OK | **Énoncé mutilé + HTML cassé (`L805`)** : `...cas... ; CHAINE: ...</code>.` (format `u-v:cap,flot` supprimé). **Indice Python (`L808`)** : `Découpez par ";"`. |

### Analyses détaillées d'exercices critiques (preuves exactes)
1. **`ro2-c2-e1` (`server/exercises/RD-RO.js:231-237`, rendu dans `RD-RO/chapitres/chapitre2.html:202`)** :
   - *Brief exact* : `Analysez les paramètres du problème pour chaque cas. <code>1</code>, <code>2</code>) ;<br>- <code>a1,a2</code> sont les coefficients de $x_1$ et $x_2$...`
   - *Starter* : `[Cas 1 — Contrainte <= standard]\n# Données : 2;2,5;LE;30` → *Expected* : `2*x1 + 5*x2 + s2 = 30`.
   - *Starter Cas 3* : `# Données : 3;0.5,1.5;LE;12` → *Expected* : `0.5*x1 + 1.5*x2 + s3 = 12`.
   - *Hints* : `["Découpez la ligne par \";\".", "Selon que SENS == \"LE\" ou \"GE\", choisis \"+ s{num}\" ou \"- e{num}\"." ...]`
   - *Problème* : Un script de conversion automatique a remplacé le début du paragraphe décrivant `stdin` (`L'entrée standard contient <num>;<a1>,<a2>;<SENS>;<b> où num est... (`) par `Analysez les paramètres du problème pour chaque cas.`, coupant le mot `num` et la parenthèse ouvrante. L'apprenant voit `2;2,5;LE;30` sans savoir que le `2` initial désigne l'indice `s2` de la variable d'écart. De plus, `examples[0].expected` (`3*x1 + 4*x2 + s1 = 24`) est masqué côté client (`scripts/generate-code-labs.js:125`).
2. **`ro2-c3-e3` (`server/exercises/RD-RO.js:436-455`)** :
   - *Brief exact* : `Analysez les paramètres du problème pour chaque cas...|L2_coeff1,L2_coeff2,...|...</code><br>où $r, c$ sont les indices 1-indexés...`
   - *Starter Cas 1* : `# Données : 1,2;1,3,9|2,1,8`. *Expected* : `0.33,1.00,3.00 | 1.67,0.00,5.00`.
   - *Problème double* : (a) la balise `</code>` orpheline s'affiche littéralement comme texte `&lt;/code&gt;` dans `chapitre3.html` ; (b) la règle `runner.js:124-149` (`freeFormAnalyse` remplace `,\s+` par espace mais `0.33,1.00` n'a pas d'espace, tandis que `cleanAnalyse` remplace `,` par `.` sans supprimer l'espace après virgule) **rejette** une saisie pourtant naturelle `0.33, 1.00, 3.00 | 1.67, 0.00, 5.00` (`matchOutputs` retourne `false`), et rejette aussi `1/3,1,3 | 5/3,0,5`.
3. **`ro2-c1-e1`..`ro2-c1-e5` (`RD-RO/chapitres/chapitre1.html:248,297,349,398,447`)** :
   - *Exemple visible HTML* : `<div class="lab__sample-part"><b>Cas d’exemple</b><pre>ex:1</pre></div>` sans bloc `Sortie attendue`. `ex:1` est une clé interne inopérante côté élève, et `server/exercises/index.js:117-119` dépouille `expected` et `note` de `toClient()`, privant l'étudiant de tout modèle de formatage visuel.
