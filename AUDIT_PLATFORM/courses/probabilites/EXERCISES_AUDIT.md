# Audit du cours : probabilites — Probabilités B2 (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `probabilites`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/probabilites/chapitre1.js` à `chapitre6.js`)

> Remarque globale : **18/18 exercices** sont de type `analyse` (validation locale sans Python) et **18/18 solutions passent 100 % des tests**. Par contre, `server/exercises/index.js:117-118` supprime `expected` des `examples` pour `language === 'analyse'` : pour `pb2-c1-e3` à `pb2-c6-e3` le problème est contourné en rédigeant l’exemple *et sa réponse* dans `stdin`, alors que **`pb2-c1-e1` et `pb2-c1-e2` ont conservé un `stdin` brut (`6\n3` et `0.5\n0.4\n0.2`) qui cache la sortie attendue à l’étudiant !**

| ID | Chap | Niv | Enseigné avant ? | Clarté énoncé | Format attendu explicite | Starter cohérent | Indices sans fuite / registre | Exemple réaliste | Tests pertinents (cas limites) | Alignement B2 | Exécution (`runAnalyse`) |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `pb2-c1-e1` | 1 | n1 | Oui | **NON** (`# Données : 8` / `# Données : 2` ne nomment ni `n` ni `k` dans le starter !) | **Partiel** (`0/1` et `1/1` exigés en `fraction_reduite`, sans exemple affiché !) | **Cassé** (reste de grille stdin Python non convertie) | OK | **Incomplet** (`expected` `"1/2"` masqué par `toClient()`) | 5 tests (`cas:1..5`, `0/1`, `1/1`) | B1+ | OK (5/5) |
| `pb2-c1-e2` | 1 | n1 | Oui | **NON** (`# Données : 0.3 / 0.3 / 0.1` sans nom de variable dans le starter) | Oui (`4 décimales`, mais tolérance exacte `0.5000` si `eq` strict ? Non, `runAnalyse` compare numériquement `0.5 == 0.5000`) | **Cassé** (reste de grille stdin non convertie) | OK | **Incomplet** (`expected` `"0.7000"` masqué par `toClient()`) | 3 tests (`cas:1..3`) | B1+ | OK (3/3) |
| `pb2-c1-e3` | 1 | n2 | Oui | Oui (scénario support IT) | Oui (`oui`/`non`, décimal/fraction) | Oui | OK | Oui (exemple complet dans `stdin`) | 5 tests (`0,25`, `0,4`, `oui`, `0,55`, `oui`) | Oui | OK (5/5) |
| `pb2-c2-e1` | 2 | n1 | Oui (multiplicatif, avec/sans répétition, C vs A) | Oui (séminaire PME) | Oui (`entier` ou `oui/non`) | Oui | OK | Oui | 5 tests (`24`, `125`, `60`, `oui`, `15`) | Oui | OK (5/5) |
| `pb2-c2-e2` | 2 | n2 | Oui (combinaisons) | Oui (contrôle qualité) | Oui | Oui | Brief contient `lève` (3e pers. « prélève », OK) | Oui | 5 tests (`120`, `36`, `3/10`, `20`, `1/6`) | Oui | OK (5/5) |
| `pb2-c2-e3` | 2 | n3 | Oui (anagrammes répétition) | Oui (Wi-Fi / mots de passe) | Oui | Oui | OK | Oui | 5 tests (`30`, `24`, `2/5`, `1/5`, `1/2`) | Oui | OK (5/5) |
| `pb2-c3-e1` | 3 | n1 | Oui (loi discrète, $E(X)$) | Oui (roue de fête) | Oui | Oui | Indice contient `te` (vérif : « perte » / « coûte ») | Oui | 5 tests | Oui | OK (5/5) |
| `pb2-c3-e2` | 3 | n2 | **Partiel** ($V(aX+b)=a^2 V(X)$ non enseignée en Ch3) | Oui (ticket à gratter) | Oui (décimal exact) | Oui | OK | Oui | 6 tests (`4`, `20`, `4`, `2`, `8`, `16`) | Oui | OK (6/6) |
| `pb2-c3-e3` | 3 | n2 | Oui ($F(x)$ discrète) | Oui (serveur/interventions) | Oui | Oui | OK | Oui | 6 tests | Oui | OK (6/6) |
| `pb2-c4-e1` | 4 | n2 | Oui (binomiale) | Oui (QCM entretien) | Oui | Oui | OK | Oui | 6 tests | Oui | OK (6/6) |
| `pb2-c4-e2` | 4 | n2 | Oui ($E, V, \sigma$ binomiale) | Oui (embouteillage) | Oui | Oui | OK | Oui | 6 tests | Oui | OK (6/6) |
| `pb2-c4-e3` | 4 | n3 | Oui (Poisson) | Oui (SAV appels) | **ERREUR starter** : dit « un mot pour les questions 1, 2 et 6 » mais Q1=`2`, Q2=`20` (nombres !) | **Contradictoire** (`un mot` vs nombres en Q1/Q2) | OK (indice 3 guide bien) | Oui | 6 tests (`0,325||0,323` tolère arrondi intermédiaire vs exact) | Oui | OK (6/6) |
| `pb2-c5-e1` | 5 | n2 | Oui (uniforme) | Oui (navette) | Oui | Oui | OK | Oui | 6 tests | Oui | OK (6/6) |
| `pb2-c5-e2` | 5 | n2 | Oui (exponentielle, sans mémoire) | Oui (disques durs) | Oui | Oui | OK | Oui | 6 tests | Oui | OK (6/6) |
| `pb2-c5-e3` | 5 | n3 | Oui (normale, 68/95/99,7) | Oui (enquête satisfaction) | Oui (`Z` signé, prob ou `%`) | Oui | OK | Oui | 6 tests (`+1`, `-2`, `0,5`, `68`, `95`, `16`) | Oui | OK (6/6) |
| `pb2-c6-e1` | 6 | n2 | Oui (Markov) | Oui (budget marketing) | Légère imprécision starter (« un entier ou un mot sinon » quand Q6 = `majorant`) | Oui | OK | Oui | 6 tests | Oui | OK (6/6) |
| `pb2-c6-e2` | 6 | n2 | **Partiel** (Q4 minorant $1 - V/\varepsilon^2$ non montré en Ch6) | Oui (pesage colis) | Oui | Oui | OK | Oui | 6 tests | Oui | OK (6/6) |
| `pb2-c6-e3` | 6 | n3 | **Partiel** ($\sigma(F)=\sigma/\sqrt{n}$ donné dans le brief seul) | Oui (taux conversion) | Oui | Oui | OK | Oui | 6 tests | Oui | OK (6/6) |

### Critique détaillée des exercices problématiques
1. **`pb2-c1-e1` (`server/exercises/probabilites/chapitre1.js:9-63`) et `pb2-c1-e2` (`L65-104`)** :
   - **Preuve exacte (`probabilites/chapitres/chapitre1.html`)** : contrairement aux 16 autres exercices rédigés sous forme d’études de cas contextualisées (`pb2-c1-e3`..`pb2-c6-e3`), ces deux premiers exercices restent de vieux squelettes à format `stdin` de l’époque Python.
   - Dans le starter de `pb2-c1-e1`, l’apprenant voit :
     ```
     [Cas 1 — Deux sur huit]
     # Données : 8
     # Données : 2
     A_COMPLETER
     ```
     Sans lire attentivement l’ordre dans le `brief` (« deux entiers : `n` puis `k` »), rien dans le starter n’indique si `8` est $n$ ou $k$. Pis encore : pour `Cas 4 — Aucun cas favorable` (`0/1`) et `Cas 5 — Toutes les issues favorables` (`1/1`), l’énoncé demande `p/q` « y compris lorsque la probabilité est un nombre entier ou nul » sans montrer un seul exemple de sortie `0/1` ou `1/1`, **et `toClient()` (`server/exercises/index.js:117-118`) masque `expected: "1/2"` dans `Cas d'exemple`**, si bien que la page HTML n’affiche que `<pre>6\n3</pre>` !
2. **`pb2-c4-e3` (`server/exercises/probabilites/chapitre4.js:123-178`)** :
   - Starter ligne 131 : `# Réponse attendue : la valeur seule (décimal au millième) ; un mot pour les questions 1, 2 et 6.`
   - Or les tests (`L145-154`) attendent **`"2||2,0"` pour Q1** et **`"20||20 appels"` pour Q2** (seule Q6 attend le mot `"moins"`). Un étudiant qui suit littéralement la ligne 131 écrit `"deux"` et `"vingt"` et se fait rejeter ! (Notons toutefois positivement que Q4 accepte à la fois `0,325` issu des valeurs arrondies données et `0,323` issu de $e^{-2}$ exact).

### Audit de `atelier.html` et `exercices/exercices.html`
- **`atelier.html` (`server/content/probabilites/pages/accueil.js:116-180`)** :
  - Page cohérente avec le mode `analyse` (« Atelier d’analyse mathématique », exemple `[Cas 1 — Exemple de calcul]` → `3/8`). Totalement alignée avec les exercices `analyse` — ce qui accentue d’autant plus l’incohérence avec les sections **« Labo Python appliqué »** des chapitres 3, 5 et 6 et `probabilites.js:43` !
- **`exercices/exercices.html` (`server/content/probabilites/pages/examens-exercices.js:138-228`)** :
  - **Incohérence numérique à `L180-192` (Raisonnement)** : la liste des énoncés (`L182-185`) contient **4 questions**, alors que le bloc `Corrections & résolutions détaillées` (`L187-191`) contient **5 réponses** (le n°5 « Indépendance : $A$ et $B$ sont indépendants ssi $P(A\cap B)=P(A)\cdot P(B)$ » n’a pas d’énoncé correspondant !).
  - De plus, `mastery` QCM (`L83-94`) place **8/10 bonnes réponses à l’index 0** (`[8, 2, 0]`) et **9/10 questions sont des redites directes** des QCM de chapitres.

---
