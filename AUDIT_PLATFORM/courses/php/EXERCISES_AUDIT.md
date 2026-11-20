# Audit du cours : php — PHP POO B2 (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `php`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/php.js`)

> Remarque globale : sans `PISTON_URL`/`OANOR_API_KEY`, les 18 exercices retournent HTTP 503 côté plateforme. Localement avec `tools/php-cli/php` (PHP 8.5.8), **18/18 solutions passent 100 % des tests cachés**. Toutefois, **0/18 exercices** n’utilise le typage de propriétés PHP 7.4+/8.x (`private int $x;`).

| ID | Chap | Niv | Enseigné avant ? | Clarté énoncé | Format attendu explicite | Starter cohérent | Indices sans fuite / registre | Exemple réaliste | Tests pertinents (cas limites) | Alignement B2 | Exécution locale (`php`) |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `php2-c1-e1` | 1 | n1 | Oui | Oui | Oui (`(x, y)`) | Oui (propriétés non typées) | Brief tutoie (`Instancie`, `affiche`) | Oui | 3 tests (`0,0`, négatifs) | Oui (base POO B2) | OK (3/3) |
| `php2-c1-e2` | 1 | n2 | **Partiel** (`return $this` fluide n’est enseigné qu’en Ch2 `L50`, pas en Ch1!) | Oui | Oui (`total : X`) | Oui | Brief tutoie (`affiche`) | Oui | 3 tests (`n=1,2,4`, `0`) | Oui | OK (3/3) |
| `php2-c1-e3` | 1 | n2 | Oui | Oui | Oui (`age : X`) | Oui | OK | Oui | 3 tests (`-5`, `0`, `120`) | Oui | OK (3/3) |
| `php2-c2-e1` | 2 | n2 | Oui | Oui | Oui (`solde : X`) | Oui | OK (`Ajoutez` dans brief) | Oui | 4 tests (`-30` refusé, cumul) | Oui | OK (4/4) |
| `php2-c2-e2` | 2 | n2 | Oui (`const TVA = 18`, `self::TVA`, `intdiv`) | **Partiel** (`intdiv` utilisé en solution/hint, non vu en Ch2) | Oui (`ttc : X`) | Oui | OK | Oui | 3 tests (`0`, `50`, `200`) | Oui | OK (3/3) |
| `php2-c2-e3` | 2 | n1 | Oui (`static`) | Oui | Oui (`pair : oui/non`) | Oui | OK | Oui | 3 tests (`0`, `7`, `13`) | Un peu simple pour B2 (n1) | OK (3/3) |
| `php2-c3-e1` | 3 | n2 | Oui (`abstract`) | Oui | Oui (`aire : X`) | Oui | OK | Oui | 3 tests (`0`, `1`, `10`) | Oui | OK (3/3) |
| `php2-c3-e2` | 3 | n3 | Oui (polymorphisme) | Oui | Oui (`total : X`) | Oui | OK | Oui | 3 tests (`rectangle`, `carre`) | Oui | OK (3/3) |
| `php2-c3-e3` | 3 | n2 | Oui (`interface`, `implements`) | Oui | Oui (`Nom (Prix EUR)`) | Oui | OK | Oui | 3 tests (`0`, `9`, `249`) | Oui | OK (3/3) |
| `php2-c4-e1` | 4 | n2 | Oui (`trait`, `use`) | Oui | Oui (`Bonjour Nom`) | Oui | OK | Oui | 3 tests | Oui | OK (3/3) |
| `php2-c4-e2` | 4 | n2 | Oui (`namespace`) | Oui | Oui (`utilisateur : x`) | Oui | **Tutoiement** (`Déclare`, `instancie-la`, `affiche`) | Oui | 3 tests (`ada`, `root`, `x`) | Oui (mais 1 seul fichier PHP, donc `namespace` factice) | OK (3/3) |
| `php2-c4-e3` | 4 | n3 | Oui (`namespace`, `use ... as`) | Oui | Oui (`double : X`) | Oui | **Tutoiement** (`Déclare`, `affiche`) | Oui | 3 tests (`0`, `-4`, `100`) | Oui (multi-namespace dans 1 fichier) | OK (3/3) |
| `php2-c5-e1` | 5 | n2 | Oui (`try/catch`, `intdiv`) | Oui | Oui (`erreur : ...` / `resultat : ...`) | Oui | **Tutoiement** (`lève`) | Oui | 3 tests (`b=0`, `3/9`, `100/4`) | Oui | OK (3/3) |
| `php2-c5-e2` | 5 | n2 | Oui (`extends Exception`) | Oui | Oui (`erreur : solde insuffisant` / `reste : X`) | Oui | **Tutoiement** (`Déclare`, `lève`) | Oui | 3 tests (`50<80`, `40/40`, `10/1`) | Oui | OK (3/3) |
| `php2-c5-e3` | 5 | n3 | Oui (`catch (A\|B)`, `finally`) | Oui | Oui (2 lignes) | **Trop guidé** (`try/catch/finally` déjà écrit en entier dans le starter !) | **Tutoiement** (`lève`, `Attrape`, `affiche`) | Oui | 3 tests (`abc`, `-3`, `0`) | **Faible** (starter donne déjà tout le `catch (InvalidArgumentException \| RangeException)` et `finally`) | OK (3/3) |
| `php2-c6-e1` | 6 | n2 | **Partiel** (`exec`, `query`, `fetchColumn` absents de la leçon Ch6) | Oui | Oui (`contact : nom`) | Oui | Indice tutoie (`te`) | Oui | 3 tests (`root`, `x`, `Zoe` — aucun test d’injection avec apostrophe ex. `O'Reilly` !) | Oui | OK (3/3) |
| `php2-c6-e2` | 6 | n2 | Oui (mais dépôt en mémoire `[]`, sans PDO) | Oui | Oui (`somme : X`) | Oui | Brief tutoie (`affiche`) | Oui | 3 tests (positifs et négatifs) | Moyen (aucun SQL/PDO) | OK (3/3) |
| `php2-c6-e3` | 6 | n3 | Oui (couches/ToDo) | Oui | Oui (`1. tache`) | Oui | OK | Oui | 3 tests (`n=1,2,3`, accent) | **Faible pour fin B2** (aucune persistance PDO, aucune exception, juste une boucle sur un tableau) | OK (3/3) |

### Critique détaillée des exercices problématiques
1. **`php2-c1-e2` (`server/exercises/php.js:83-140`)** :
   - Demande de faire renvoyer `$this` par une méthode `ajouter()` pour enchaîner `$p->ajouter($v)` (interface fluide). Or **l’interface fluide et `return $this` ne sont enseignés qu’au chapitre 2** (`server/content/php/chapitre2.js:50-51, 87, 135`), pas au chapitre 1 !
2. **`php2-c5-e3` (`server/exercises/php.js:766-818`)** :
   - Classé `n3` (Raisonnement), mais le `starter` (`L779-793`) contient déjà toute la structure `try { ... } catch (InvalidArgumentException | RangeException $e) { echo "saisie invalide\n"; } finally { echo "controle termine\n"; }`. L’apprenant n’a qu’à écrire deux `if (...) throw new ...` dans `verifier()`. L’apprentissage réel du multi-catch et de `finally` est contourné par l’échafaudage excessif.
3. **`php2-c6-e1` (`server/exercises/php.js:819-861`)** :
   - L’objectif vise la protection contre l’injection SQL et la lecture PDO, mais :
     1. Le cours Ch6 (`chapitre6.js`) n’a pas enseigné `$pdo->exec('CREATE TABLE ...')` ni `$pdo->query(...)->fetchColumn()`.
     2. Les 3 tests (`root`, `x`, `Zoe`) ne testent **aucune chaîne contenant `'` ou caractères SQL** (`O'Connor`, `' OR '1'='1`), si bien qu’une solution vulnérable par concaténation passe en apparence les 3 tests (sauf contrôle sémantique statique s’il existe).
4. **Rupture `tutoiement` / `vouvoiement` dans les énoncés** :
   - Mélange fréquent jusque dans une même phrase : ex. `php2-c4-e2` (`php.js:566`) : `Déclare un namespace...` ; `php2-c5-e3` (`php.js:772`) : `lève... Attrape...` ; `php2-c6-e1` (`php.js:825`) : `Ouvrez une connexion...` (vous) puis hint (tutoiement `te`).

### Audit de `atelier.html` et `exercices/exercices.html`
- **`atelier.html` (`server/content/php/pages/accueil.js:120-228`)** :
  - `L177` & `L186` : tutoiement explicite (`ajoute une validation`, `remplace`, `Déplie « Entrée du programme » et saisis le prénom`).
  - L’exemple du starter (`L150-151`) écrit encore `private $nom; private $role;` sans types.
- **`exercices/exercices.html` (`server/content/php/pages/examens-exercices.js:138-328`)** :
  - **Incohérence flagrante énoncé/corrigé à `L218` vs `L223-228` (Raisonnement item 1)** : l’énoncé demande `Hiérarchie Forme → Cercle, Carre avec aire() redéfinie : afficher l’aire de chaque forme.`, mais le corrigé (`L223-228`) ne définit **que `Forme` et `Carre`** (`Cercle` est oublié, et aucun affichage d’aire n’est écrit !).
  - **Application item 3 (`L186`)** : typo de casse (`Créer une classe facture` au lieu de `Facture`).
  - **Raisonnement item 4 (`L245-249`)** : le `Depot` est en mémoire sans PDO, ni affichage, ni exemple d’utilisation.

---
