# Audit Technique de Monaco Editor — Coloration Syntaxique, Monarch et Thèmes (`SYNTAX_HIGHLIGHTING`)

> **Navigation** : [← README Principal](../README.md) · [Intégration Monaco](MONACO_INTEGRATION_AUDIT.md) · [Configuration des Langages](LANGUAGE_CONFIGURATION.md) · **Coloration Syntaxique & Thèmes** · [Pertinence d’Usage & Adéquation Pédagogique](EDITOR_USAGE_RELEVANCE.md)

---

## 1. Défaillance du Tokenizer Monarch `pseudocode` sur les Mots-Clés Accentués (`MON-011` — ÉLEVÉE)

Dans [`assets/js/code-lab.js:311-321`](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L311-L321), la coloration syntaxique du pseudo-code francophone (`b1-algo`, 30 exercices) est définie par une grammaire Monarch personnalisée réduite à 8 règles :

```javascript
monaco.languages.setMonarchTokensProvider('pseudocode', {
  ignoreCase: true,
  tokenizer: {
    root: [
      [/\/\/.*$/, 'comment'],
      [/#.*$/, 'comment'],
      [/"([^"\\]|\\.)*"/, 'string'],
      [/'([^'\\]|\\.)*'/, 'string'],
      [/\b(algorithme|variables?|constantes?|debut|fin|si|alors|sinon|finsi|pour|de|à|a|allant|jusqu'a|jusqua|faire|finpour|tantque|tant|que|fintantque|repeter|répéter|jusqu|fonction|retourner|finfonction|lire|ecrire|écrire|afficher|et|ou|non|vrai|faux|div|mod|entier|reel|réel|chaine|chaîne|booleen|booléen|tableau)\b/i, 'keyword'],
      [/\b\d+(\.\d+)?\b/, 'number'],
      [/<-|<=|>=|<>|!=|==|[+\-*/=<>]/, 'operator']
    ]
  }
});
```

### 1.1 Trois bogues cumulés dans l’expression régulière des mots-clés (`code-lab.js:315`)
La vérification directe de cette `RegExp` en Node.js (`V1-10` dans `val_tech.md`) démontre trois défauts distincts :
1. **Échec des limites de mot ASCII `\b` sur les mots commençant ou finissant par une lettre accentuée (`à`, `Écrire`, `Jusqu'à`)** :
   - En JavaScript standard, `\b` repose sur `\w = [A-Za-z0-9_]`. Tout caractère accentué (`à`, `É`, `é`) est considéré comme un caractère **non-mot (`\W`)**.
   - Par conséquent, un mot-clé qui commence par un accent (`Écrire`, `à`) ou finit par un accent (`à`, `Jusqu'à`) précédé ou suivi d’un espace (`\W`) **ne possède pas de frontière `\b`** !
   - Test direct : `/\b(...)\b/i.exec("Écrire(x)")` retourne **`null`** ; `/\b(...)\b/i.exec("Pour i de 1 à 10")` retourne **`null`** sur `à` ; `/\b(...)\b/i.exec("Jusqu'à")` ne colore que **`"Jusqu"`** et laisse `'à` non coloré.
   - *(Note de précision Niveau 3 : `Répéter` matche en revanche `\b` car ses première et dernière lettres `R` et `r` sont ASCII).*
2. **Omission pure et simple de la forme accentuée `Début` et des mots-clés du moteur `PseudoCodeEngine`** :
   - L’alternance de la ligne 315 contient `debut` (sans accent), mais **omet `début`** (avec accent) ! Or les 30 starters de `server/exercises/b1-algo.js` écrivent tous `Début` avec un accent aigu (`/\b(...)\b/i.exec("Début") === null`).
   - De même, les types et fonctions intrinsèques utilisés dans les 30 exercices (`Entiers`, `Réels`, `Chaînes`, `Booléens` au pluriel, `Longueur`, `Formater`, `Abs`, `Racine`, `Arrondi`, `Alea`) sont absents de la liste.
3. **Absence des opérateurs Unicode dans la règle `operator` (`:317`)** :
   - La règle `/<-|<=|>=|<>|!=|==|[+\-*/=<>]/` ignore `←`, `≤`, `≥`, `≠`, `×`, `−`.

---

## 2. Absence ou Perte de Coloration Syntaxique sur `haskell` et `bash` (`MON-011`)

1. **`haskell` listé dans `MONACO_LANGUAGE` et le sélecteur d’atelier, mais absent du dossier vendored** :
   - [`assets/js/code-lab.js:306`](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L306) mappe `haskell: 'haskell'` et le sélecteur multi-langages des ateliers propose `Haskell`.
   - Or [`scripts/vendor-monaco.js:34-46`](file:///home/rd/Desktop/proba/scripts/vendor-monaco.js#L34-L46) (`KEEP_LANGS`) supprime `basic-languages/haskell/` lors du vendoring pour économiser de l’espace disque. Choisir `Haskell` échoue silencieusement à charger le tokenizer.
2. **`data-language="bash"` non reconnu dans `epreuves/index.html:1079`** :
   - Le sujet n° 4 du simulateur d’épreuves ([`epreuves/index.html:1079`](file:///home/rd/Desktop/proba/epreuves/index.html#L1079), *Administration des Machines Virtuelles*) déclare `<div class="lab" data-lab data-language="bash" ...>`.
   - Or `MONACO_LANGUAGE` (`code-lab.js:294-309`) ne connaît que la clé `'shell'` (et non `'bash'`). La fonction `monacoLanguageFor('bash')` tombe donc dans le fallback **`'plaintext'`** : le script Bash de 18 lignes est affiché en texte monochrome sans aucune coloration syntaxique.

---

## 3. Rupture du Thème Sombre (`rd-dark` vs `rd-light`) dans Monaco Editor (`MON-005` — ÉLEVÉE)

L’inspection conjointe de [`assets/js/code-lab.js:323-352,370,379`](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L323-L379), [`assets/js/theme.js:26-43`](file:///home/rd/Desktop/proba/assets/js/theme.js#L26-L43) et [`assets/css/code-lab.css:12,162-164,569,595`](file:///home/rd/Desktop/proba/assets/css/code-lab.css#L12-L595) met en évidence un grave défaut de lisibilité en mode sombre :

1. **Thème figé à `'rd-light'` sans jamais définir ni appliquer de thème sombre Monaco** :
   - `registerThemes(monaco)` (`code-lab.js:323-352`) ne définit qu’un seul thème `monaco.editor.defineTheme('rd-light', { base: 'vs', inherit: true, ... })` avec un fond clair `#fafaf7` et des couleurs de jetons sombres (`#141414`, `#7c2d12`, `#1e3a8a`), puis verrouille `themeReady = true`.
   - Lors de la création de chaque éditeur (`:1525`), `theme: 'rd-light'` est codé en dur.
   - Le gestionnaire de thème global [`assets/js/theme.js`](file:///home/rd/Desktop/proba/assets/js/theme.js) bascule l’attribut `document.documentElement.setAttribute('data-theme', 'dark')` sans émettre d’événement ni appeler `monaco.editor.setTheme(...)`.
2. **Collision CSS rendant le code sombre illisible sur fond sombre (`assets/css/code-lab.css:162-164`)** :
   - Alors que Monaco conserve ses jetons du thème clair `rd-light` (texte principal `#141414`, numéros de lignes `#8a8a82`), la feuille CSS [`assets/css/code-lab.css:12,162-164`](file:///home/rd/Desktop/proba/assets/css/code-lab.css#L12-L164) surcharge en mode sombre la variable `--lab-editor-bg: #18181d` et force `.lab__editor .monaco-editor, .lab__editor .monaco-editor-background { background-color: var(--lab-editor-bg); }` !
   - **Conséquence visuelle** : En mode sombre (`[data-theme="dark"]`), les identifiants et ponctuations de Monaco (`#141414`) se retrouvent dessinés sur un fond `#18181d` (ratio de contraste **1,04:1**, totalement invisible !).
3. **Encadré du tuteur IA (`.lab__tutor`) illisible en mode sombre (`assets/css/code-lab.css:569,595`)** :
   - `.lab__tutor` bascule son fond sur `#14141a` en mode sombre, mais conserve des couleurs codées en dur `#312e81` (titre, contraste **1,98:1**) et `#4338ca` (étiquette, contraste **2,65:1**) sans surcharge `[data-theme="dark"]`.
