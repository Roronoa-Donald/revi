# Audit de l'Équité et de la Faisabilité des Évaluations (`exercises/ASSESSMENT_FAIRNESS.md`)

> [!IMPORTANT]
> **Périmètre audité** : Équité docimologique des **1 268 exercices** et des **20 activités spéciales** (`preparation-web`, `epreuves`) : faisabilité humaine des calculs demandés sans interpréteur, loyauté des `starter` fournis, exactitude des réponses attendues (`expected`) et absence de pénalisation arbitraire d'un apprenant compétent.
> **Constats consolidés de Niveau 3** : `EXO-004`, `EXO-006` (`REV-P2-01`), `EXO-007`, `EXO-008`, `EXO-009`, `EXO-010`, `EXO-013`, `PED-007`.

---

## 1. Exercices Humainement Infaisables à la Main en Mode Textuel `analyse` (`EXO-004` — CRITIQUE, CONFIRMÉ)

Dans un exercice configuré en `language: "analyse"`, l'éditeur Monaco **n'exécute aucun code** : l'apprenant doit rédiger directement les valeurs finales de sortie pour 3 à 4 cas consécutifs (`[Cas 1]` à `[Cas 4]`). Or, la conversion mécanique d'anciens exercices Python en mode `analyse` a laissé dans les catalogues des calculs qu'aucun être humain (ni aucune calculatrice standard) ne peut effectuer à la main :

| Exercice | Cours (`slug`) | Calcul exigé de l'étudiant en mode texte pur (`analyse`) | Preuve de l'impossibilité humaine (`server/exercises/`) |
|---|---|---|---|
| **`cs2-c5-e1`** | `Cyber securite B2` | Calculer à la main **1 à 5 itérations successives de condensats cryptographiques SHA-256 salés** et fournir les préfixes hexadécimaux exacts ! | [server/exercises/cyber-securite-b2/chapitre5.js:15-48](file:///home/rd/Desktop/proba/server/exercises/cyber-securite-b2/chapitre5.js#L15-L48) : la `solution` de référence exécute `hashlib.sha256(...).hexdigest()[:16]` en boucle en Python ! |
| **`cr3-c6-e2`** | `b3-cryptographie` | Calculer à la main le préfixe **SHA-256 à 16 caractères hexadécimaux** de chaînes telles que `"NONE:NONE:none"`. | [server/exercises/b3-cryptographie/chapitre6.js:55-90](file:///home/rd/Desktop/proba/server/exercises/b3-cryptographie/chapitre6.js#L55-L90) : exige `882e45d0b744de68` en texte statique. |
| **`cs2-c2-e3`** & **`cr3-c1-e3`** | `Cyber securite B2` / `b3-cryptographie` | Calculer de tête l'exponentiation modulaire RSA **$2745^{17} \bmod 3233$** sur plusieurs blocs pour 4 cas consécutifs. | [server/exercises/cyber-securite-b2/chapitre2.js](file:///home/rd/Desktop/proba/server/exercises/cyber-securite-b2/chapitre2.js). |
| **`ux2-c6-e1`** | `uiux` (UI/UX Design B2) | Calculer la luminance relative WCAG 2.1 par linéarisation sRGB **`((c / 255 + 0.055) / 1.055) ** 2.4`** sur les 3 canaux R, G, B de deux couleurs hexadécimales avec arrondi au centième — **et le Cas 4 contredit mathématiquement sa propre formule** ! | [server/exercises/uiux/chapitre6.js:1-60](file:///home/rd/Desktop/proba/server/exercises/uiux/chapitre6.js#L1-L60) : au Cas 4, la formule exacte donne `4.54:1` et `7.12:1`, mais `expected` exige `7.00:1` et `12.63:1` ! |
| **`ux2-c3-e1`**, **`ux2-c3-e2`**, **`ux2-c4-e3`** | `uiux` | Calculer la loi de Fitts et de Hick avec **$\log_2(D/W + 1)$** et des puissances **$1{,}618^4$** arrondies à 2 décimales sans interpréteur. | `server/exercises/uiux/chapitre3.js`, `chapitre4.js`. |
| **`vrt3-c6-e3`** | `b3-virtualisation` | Somme de sauvegardes incrémentales où l'énoncé affiche **`INC:30.7GB`** dans le starter, mais où `expected` a été calculé avec la valeur non arrondie `30.72 * 29` (**`1914.9GB`** attendu alors que $30{,}7 \times 29 + 1024 = 1914{,}3\text{ GB}$) ! | [server/exercises/b3-virtualisation/chapitre6.js:87-125](file:///home/rd/Desktop/proba/server/exercises/b3-virtualisation/chapitre6.js#L87-L125) : un étudiant qui additionne exactement les nombres affichés à l'écran échoue ! |
| **`dt3-c1-e3`** & **`dt3-c6-e1`** | `b3-document-technique` | Reproduire au caractère près un paragraphe ou un arbre documentaire de **43 mots** sans connaître la formulation exacte choisie par l'auteur. | `server/exercises/b3-document-technique/chapitre1.js`, `chapitre6.js`. |

---

## 2. Le Piège `input_data="$(cat)"` dans `54 / 108` Starters `shell` (`EXO-006` / `REV-P2-01` — CRITIQUE, CONFIRMÉ)

Dans **50,0 % de tous les exercices Bash (`shell`) de la plateforme** — soit l'intégralité des 18 exercices de **`docker`**, des 18 exercices de **`b3-github`** et des 18 exercices de **`b3-linux`** (**54 exercices sur 108**) —, le code de départ (`starter`) pré-rempli dans Monaco est :

```bash
#!/usr/bin/env bash
input_data="$(cat)"

# Écrivez votre traitement Bash ci-dessous
```

- **Pourquoi ce starter piège l'étudiant** : En Bash, `$(cat)` lit l'intégralité du descripteur `stdin` (FD 0) jusqu'à `EOF`. Lorsque l'étudiant écrit en dessous la commande enseignée dans le chapitre (`while IFS= read -r line; do ... done`, `awk -F: '...'`, `grep -E '...'`, `sort | uniq -c`), cette commande lit un **`stdin` déjà vide** et ne produit aucune sortie !
- Pour que son code fonctionne sans supprimer la ligne 2 fournie par le professeur, l'étudiant devrait deviner qu'il faut injecter `printf '%s\n' "$input_data" | ...`, convention qui n'est expliquée dans aucune consigne.
- À cela s'ajoutent les starters où une variable essentielle de l'énoncé a été oubliée lors de la génération du `[Cas 1]` :
  - **`en-c6-e3`** ([server/exercises/b1-anglais.js:763](file:///home/rd/Desktop/proba/server/exercises/b1-anglais.js#L763)) : la variable **`seuil`** nécessaire pour trancher le cas n'apparaît pas dans le `starter` ;
  - **`ux2-c5-e1`** ([server/exercises/uiux/chapitre5.js:18](file:///home/rd/Desktop/proba/server/exercises/uiux/chapitre5.js#L18)) : la largeur **`639`** du Cas 1 a été omise du `starter`.

---

## 3. Inéquité des Tests Cachés et Solutions de Référence Invalides (`EXO-007`, `EXO-008`, `QA-001` — CRITIQUE / ÉLEVÉE, CONFIRMÉ)

Un apprenant qui maîtrise parfaitement le cours est injustement mis en échec dans les situations suivantes, toutes reproduites sur le moteur `runner.js` :

1. **Pénalisation de l'orthographe et de la grammaire françaises correctes (`PED-004`, `PED-008`, `EXO-007`)** :
   - Dans **`fr-c4-e1` et `fr-c4-e2`** (`b1-fr-pro`), l'étudiant qui écrit la formule grammaticalement correcte *« je vous saurai gré »* est rejeté par le test qui exige la faute ***« je vous serai gré »***.
   - Dans **`dr-c1-e1`** ([server/exercises/b1-droit.js:39](file:///home/rd/Desktop/proba/server/exercises/b1-droit.js#L39)), l'attendu contient la faute de frappe ***`"arrrete"`*** (3 `r`) et ***`"1 prerogatives"`*** (accord fautif).
2. **Pénalisation de l'écriture scientifique avec unités ou virgule décimale française (`EXO-008` / `EVAL-007`)** :
   - Écrire `"6800Hz"`, `"576kWh"`, `"8Go"`, ou écrire `"12,5"` (avec une virgule française, que `normToken` transforme en `"12 5"`) provoque un échec face à `"6800"`, `"576"`, `"8"` et `"12.5"`.
   - Dans **`vo3-c3-e2`** ([server/exercises/b3-voip/chapitre3.js:74,97](file:///home/rd/Desktop/proba/server/exercises/b3-voip/chapitre3.js#L74-L97)), écrire `"8 000"` avec une espace séparatrice de milliers (comme dans le cours) échoue face à `"8000"`, et la Question 4 demande le pourcentage de signalisation SIP (`4,8 %`) mais valide le pourcentage RTP (`95,2 %`).
   - Dans **`ux2-c5-e2`** (`uiux`), le test exige littéralement **`"-0px"`** (zéro négatif produit par `-0` en JS).
3. **Tests cachés violant le contrat d'entrée de l'énoncé (`EXO-007`)** :
   - Dans **`fl2-c5-e2`** ([server/exercises/api-rest-flask/chapitre5.js:119-120](file:///home/rd/Desktop/proba/server/exercises/api-rest-flask/chapitre5.js#L119-L120)), l'énoncé garantit des paires `nom:type`, mais le **Test 4 (`index 3`)** envoie `meta:tag:str` (deux `:`), faisant planter `nom, t = s.split(':')`.
   - Dans **`web-c6-e3`** ([server/exercises/b1-prog-web.js](file:///home/rd/Desktop/proba/server/exercises/b1-prog-web.js), `REV-P1-05`), le **Test 3** annonce `2` actions en première ligne mais en fournit `3` (`"2\nclick\nclick\nreset"`).
   - Dans **`dk2-c1-e2`** (`docker`), le test caché injecte `9223372036854775807` ($> 2^{53}$), provoquant un arrondi flottant IEEE-754 en AWK (`9223372036854775808`).

---

## 4. Synthèse des Constats Validés (`ASSESSMENT_FAIRNESS`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`EXO-004`** | `EXO-E04` | Calculs SHA-256 (`cs2-c5-e1`, `cr3-c6-e2`), RSA (`cs2-c2-e3`), $\log_2$, gamma $2{,}4$ (`ux2-c6-e1`) et sommes sur entrées tronquées (`vrt3-c6-e3`) en mode `analyse` | **CRITIQUE** | **CONFIRMÉ** | `server/exercises/{cyber-securite-b2,b3-cryptographie,uiux,b3-virtualisation}` |
| **`EXO-006`** | `EXO-E06` / `REV-P2-01` | **54 / 108 starters `shell`** piégés par `input_data="$(cat)"`, variables omises (`en-c6-e3`, `ux2-c5-e1`) et **15 starters locaux** validant $\ge 1$ test à vide | **CRITIQUE** | **CONFIRMÉ** | `server/exercises/{docker,b3-github,b3-linux,b1-anglais,uiux}` |
| **`EXO-007`** | `EXO-E07` | Tests cachés bogués (`fl2-c5-e2` Test 4, `dk2-c1-e2`, `vo3-c3-e2`, `mr-c1-e2` Q5, `dr-c1-e1` `arrrete`, `fr-c4-e1/e2` `serai gré`, `ux2-c5-e2` `-0px`) et solution `csb2-c1-e2` de 144 lignes | **CRITIQUE** | **PARTIELLEMENT CONFIRMÉ** | [server/exercises/api-rest-flask/chapitre5.js:119](file:///home/rd/Desktop/proba/server/exercises/api-rest-flask/chapitre5.js#L119), [server/exercises/csharp.js:38-181](file:///home/rd/Desktop/proba/server/exercises/csharp.js#L38-L181) |
| **`EXO-010`** | `PED-E21` / `EXO-E10` | Notation `+ 10/20` en dur et 8/8 solutions pré-remplies dans `epreuves/index.html` ; validation regex et `qcmScore` client dans `preparation-web` | **CRITIQUE** | **PARTIELLEMENT CONFIRMÉ** | [epreuves/index.html:741-1632,1799,1805](file:///home/rd/Desktop/proba/epreuves/index.html#L1799-L1806), [server/routes/preparation.js:177-303,545](file:///home/rd/Desktop/proba/server/routes/preparation.js#L177-L546) |
| **`EXO-008`** | `EXO-E08` | Faux négatifs de `freeFormAnalyse` sur les unités (`Hz`, `kWh`, `Go`), les virgules décimales françaises (`12,5`) et les apostrophes | **ÉLEVÉE** | **CONFIRMÉ** | [server/exercises/runner.js:40-149](file:///home/rd/Desktop/proba/server/exercises/runner.js#L40-L149) |
