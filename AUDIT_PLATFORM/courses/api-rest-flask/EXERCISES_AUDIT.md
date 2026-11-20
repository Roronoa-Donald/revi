# Audit du cours : `api-rest-flask` — API REST avec Flask (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `api-rest-flask`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/api-rest-flask/chapitre1.js` à `chapitre6.js`)

| ID | Ch. | Niv. | Lang. | Titre | Utilise Flask ? | Modules stdlib | Verdict |
| :--- | :-: | :-: | :-: | :--- | :-: | :--- | :--- |
| `fl2-c1-e1` | 1 | `n1` | `python` | Ligne de requête HTTP | Non | — | OK (Python pur, mélange *« Lit »/« affiche »*) |
| `fl2-c1-e2` | 1 | `n2` | `python` | Extraction de la Query String | Non | `urllib.parse` | Problématique (crash sous Skulpt si fallback navigateur ; mélange *« Lit / Extrayez / affiche »*) |
| `fl2-c1-e3` | 1 | `n3` | `python` | Validation des en-têtes HTTP JSON | Non | `sys.stdin` | Moyen (Python pur, mélange *« Sépare / Convertissez »* dans hints) |
| `fl2-c2-e1` | 2 | `n1` | `python` | Normalisation d'un chemin REST | Non | — | Moyen (mélange *« Lit / Nettoie / Convertissez / Remplacer / Affichez »*) |
| `fl2-c2-e2` | 2 | `n2` | `python` | Choix du verbe HTTP canonique | Non | — | OK (simple dictionnaire de correspondance) |
| `fl2-c2-e3` | 2 | `n3` | `python` | Structure d'URI : Collection vs Ressource | Non | — | Moyen (règle simpliste `isdigit()` sur le dernier segment) |
| `fl2-c3-e1` | 3 | `n1` | `python` | Convertisseurs de route Flask | Non | — | **Défectueux** (`takeaway` tronqué : `Flask ( , , )` ; mélange *« Pour tester un float : essaye »*) |
| `fl2-c3-e2` | 3 | `n2` | `python` | Simulateur de dispatch de route | Non | — | Moyen (réinvente le routeur Flask en `split('/')` ; hint 3 tutoie *« Repère... extrais... valide »*) |
| `fl2-c3-e3` | 3 | `n3` | `python` | Filtrage de méthodes HTTP Flask | Non | — | Moyen (hint 1 et 3 tutoient *« Nettoie et passe »*, *« trie... et joins-les »*) |
| `fl2-c4-e1` | 4 | `n1` | `python` | Codes d'état HTTP REST | Non | — | Moyen (le brief omet de préciser le fallback `500 Internal Server Error` exigé par l'indice 3 et la solution) |
| `fl2-c4-e2` | 4 | `n2` | `python` | Payload d'erreur JSON standardisé | Non | `json` | Moyen (brief mélange *« Lit »* et *« Construis... et affiche »*) |
| `fl2-c4-e3` | 4 | `n3` | `python` | Enveloppe paginée de collection | Non | `json` | Moyen (le `goal` et le `takeaway` parlent de la clé `items`, mais l'énoncé et les tests exigent la clé `"data"`) |
| `fl2-c5-e1` | 5 | `n1` | `python` | Validation des champs obligatoires | Non | `json` | OK (Python `json.loads`) |
| `fl2-c5-e2` | 5 | `n2` | `python` | Validation des types JSON | Non | `json` | **Bugué** (le test 4 `"Champ avec deux-points dans la clé"` teste `meta:tag:str` mais attend le résultat bugué de `split(':', 1)`) |
| `fl2-c5-e3` | 5 | `n3` | `python` | Filtrage de propriétés (Whitelisting) | Non | `json` | OK (compréhension de dictionnaire + `json.dumps`) |
| `fl2-c6-e1` | 6 | `n1` | `python` | Filtrage de collection en mémoire | Non | `json` | Moyen (hint 2 `str(elem.get(cle)) == val` échoue sur le test 3 booléen `true` en JSON $\to$ `"True"` en Python !) |
| `fl2-c6-e2` | 6 | `n2` | `python` | Création avec ID auto-incrémenté | Non | `json` | OK (`max(id) + 1` + `json.dumps`) |
| `fl2-c6-e3` | 6 | `n3` | `python` | Gestion des mutations (UPDATE & DELETE) | Non | `json` | Moyen (utilise un verbe inventé `UPDATE` au lieu de `PATCH` ou `PUT` pourtant enseignés dans tout le cours !) |

### Analyse détaillée des exercices problématiques

1. **`fl2-c5-e2` (`server/exercises/api-rest-flask/chapitre5.js:6`) — Test 4 contradictoire et bugué** :
   - Le test 4 s'intitule `"Champ avec deux-points dans la clé"` avec `stdin = "meta:tag:str\n{\"meta:tag\": \"ok\"}"`.
   - L'intention du cas de test est d'avoir un champ nommé `"meta:tag"` de type `"str"`, présent et valide dans `{"meta:tag": "ok"}`.
   - Or la solution officielle fait `champ, t_attendu = item.split(':', 1)` (découpage sur le **premier** `:` au lieu du dernier via `rsplit(':', 1)`), ce qui extrait `champ = "meta"` et `t_attendu = "tag:str"`, ne trouve pas `"meta"` et affiche `"Erreur type: champ meta attendu tag:str"` (un type `"tag:str"` qui n'existe même pas !). Ce résultat absurde a été figé dans `expected`. Un étudiant qui découpe proprement sur le dernier deux-points (`rsplit(':', 1)`) et affiche `"Validation reussie"` échoue au test caché !
2. **`fl2-c6-e1` (`server/exercises/api-rest-flask/chapitre6.js:5`) — Indice 2 trompeur qui fait échouer le test 3** :
   - L'indice 2 conseille : *« Comparez `str(elem.get(cle)) == val`. »*
   - Or le test 3 envoie `[{"id": 1, "actif": true}, {"id": 2, "actif": false}]` avec le critère `actif=true`. En Python, `json.loads` transforme `true` en `True`, et `str(True)` vaut `"True"` (avec majuscule), ce qui est différent de `"true"`. La solution officielle contourne le problème avec un `if isinstance(v, bool): if str(v).lower() == val_str:`, mais un étudiant qui suit l'indice 2 échoue sur le test 3.
3. **`fl2-c3-e1` (`server/exercises/api-rest-flask/chapitre3.js:5`) — `takeaway` corrompu** :
   - Le message à retenir affiché est : *« Les convertisseurs Flask ( , , ) typent et filtrent les paramètres directement au niveau du routeur. »* Les balises `<int>`, `<float>`, `<path>` non échappées ont été avalées au rendu HTML.
4. **`fl2-c4-e3` (`server/exercises/api-rest-flask/chapitre4.js:7`) — Incohérence `items` vs `data`** :
   - Le `goal` et le `takeaway` demandent de renvoyer `{total, page, limit, items}`, alors que le `brief` et les `tests` exigent la clé `"data"`.
5. **`fl2-c6-e3` (`server/exercises/api-rest-flask/chapitre6.js:7`) — Anti-pattern REST `UPDATE`** :
   - Après 6 chapitres insistant sur le fait qu'en HTTP/REST les verbes de modification sont `PUT` et `PATCH` (et non `UPDATE` qui est du SQL), le dernier exercice du cours fait parser une commande `UPDATE 5 {"ville": "Lyon"}` !

---
