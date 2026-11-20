# Audit du cours : rd_java — Java B2 (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `rd_java`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Bases du langage Java (`server/content/rd_java/chapitre1.js:1-135`)
- **A. Intro** : `L16-26`. Bonne mise en contexte de la compilation typée en Java. **Anglicisme à `L24`** : `'formatter un décimal'` (deux `t`, alors que `L70` écrit `'formater'`).
- **B. Explication** : `L30-73`. Claire sur `main`, `int`/`double`/`boolean`/`char`, division entière `7/2`, concaténation `+` vs `(a+b)`, `Scanner`, `String.format(Locale.US, ...)`. Manque l’`import java.util.Locale;` dans l’extrait `L69` (si l’apprenant copie-colle, `Locale` ne compile pas sans import). Aucune explication du rôle de la JVM / `.java` → `.class` (bytecode).
- **C. Exemples** : `L35`, `L47`, `L59`, `L69`. Lisibles et directement exploitables, bien que niveau grand débutant B1.
- **D. Mémorisation** : `L87-134`. **Tutoiement dans `mastery` (`L121` : `Réécris`, `L124` : `passe`)**.
- **E. Vérification / QCM** : `L76-85` (8 QCM). Exactes.
- **Verdict chapitre** : **Clair mais niveau B1 ; anglicisme `formatter` (`L24`) et `import java.util.Locale` omis (`L69`).**

### Chapitre 2 — Conditions et boucles (`server/content/rd_java/chapitre2.js:1-134`)
- **A. Intro** : `L16-25`. Claire.
- **B. Explication** : `L29-72`. `if`/`else`, ternaire, `switch`/`break`, `for`/`while`, `break`/`continue`, construction de Fibonacci avec `StringBuilder`. `StringBuilder` est utilisé dans le code (`L67`) sans avoir jamais été introduit ni expliqué auparavant (pourquoi `StringBuilder` plutôt que `String +=`). Aucune mention des boucles `do-while` ou du `switch` moderne Java 14+.
- **C. Exemples** : `L34`, `L45`, `L57`, `L67`. Exacts.
- **D. Mémorisation** : `L86-133`. **Tutoiement `mastery` (`L120` : `Réécris`, `L123` : `passe`)**.
- **E. Vérification / QCM** : `L75-84` (8 QCM). Propres.
- **Verdict chapitre** : **Solide sur le contrôle de flux élémentaire, mais niveau B1 ; `StringBuilder` non introduit.**

### Chapitre 3 — Tableaux, ArrayList et méthodes (`server/content/rd_java/chapitre3.js:1-134`)
- **A. Intro** : `L16-25`. Claire.
- **B. Explication** : `L29-72`. Tableaux à taille fixe (`length`), `ArrayList<Integer>` (autoboxing mentionné sans le nommer), méthodes `static`, maximum initialisé à `valeurs[0]`. Mélange déjà `ArrayList` avec le chapitre 5 (`List`, `Set`, `Map`).
- **C. Exemples** : `L33`, `L45`, `L55`, `L66`. Exacts.
- **D. Mémorisation** : `L86-133`. **Coquille de grammaire dans `mastery` (`L122`)** : `'vous choisissez la bonne structure et vous la parcours.'` (« la parcours » au lieu de « la parcourez ») + **tutoiement (`L120` `Réécris`, `L123` `passe`)**.
- **E. Vérification / QCM** : `L75-84` (8 QCM). Exactes.
- **Verdict chapitre** : **Clair mais niveau B1 ; faute `'vous la parcours'` (`L122`).**

### Chapitre 4 — Classes, objets et encapsulation (`server/content/rd_java/chapitre4.js:1-135`)
- **A. Intro** : `L16-26`. Bonne transition depuis les tableaux.
- **B. Explication** : `L30-73`. Déclaration de classe, constructeur, `this`, visibilité `public`/`private`/`protected`, getter/setter validant (`IllegalArgumentException`), `@Override toString()`, `final` sur attributs.
  - **Omissions importantes pour Java B2** : aucune mention de la **surcharge de constructeurs** (multiple constructors), aucune section sur les **attributs/méthodes `static`**, ni sur les modificateurs d’accès par défaut (*package-private*, justement utilisés dans les extraits `L34` et `L67` sans jamais nommer l’absence de mot-clé `public`!).
- **C. Exemples** : `L34`, `L47`, `L58`, `L67`. Propres.
- **D. Mémorisation** : `L87-134`. **Tutoiement `mastery` (`L121` `Réécris`, `L124` `passe`)**.
- **E. Vérification / QCM** : `L76-85` (8 QCM). Exactes (`C4Q4`, `C4Q8`).
- **Verdict chapitre** : **Bon noyau POO, mais ignore surcharge, `static` et portée package-private pourtant présente dans ses propres extraits.**

### Chapitre 5 — Collections, héritage et polymorphisme (`server/content/rd_java/chapitre5.js:1-134`)
- **A. Intro** : `L16-26`. Claire.
- **B. Explication** : `L30-72`. `List`/`Set`/`Map` (`ArrayList`, `HashSet`, `HashMap`), `extends`/`super(...)`, `@Override`, polymorphisme, classe abstraite.
  - **Surcharge thématique** : entasser en un seul chapitre `Collections (List/Set/Map)` + `Héritage` + `Polymorphisme` + `Classes abstraites` laisse **0 place aux `interface` Java**, aux génériques, à `Comparable`/`Collections.sort` (pourtant demandé dans `exercices.html` L229/253!), ni à `equals`/`hashCode` (pourtant fondamental dès qu’on met des objets dans un `HashSet` ou une `HashMap`!).
- **C. Exemples** : `L35`, `L45`, `L58`, `L67`. Note : `L35` n’illustre ni `Set` ni `Map` avec une boucle ou recherche, seulement `ages.put("Ada", 36);`.
- **D. Mémorisation** : `L86-133`. **Tutoiement `mastery` (`L120` `Revois`, `L123` `passe`)**.
- **E. Vérification / QCM** : `L75-84` (8 QCM). **Défaut dans `C5Q7` (`L82`)** : `'Peut-on instancier une classe abstraite ?'`, options `['Oui', 'Non', 'Seulement à midi']` — **distracteur humoristique absurde (`Seulement à midi`)** qui n’a pas sa place dans une évaluation B2 sérieuse.
- **Verdict chapitre** : **Trop condensé (zappe `interface`, `equals`/`hashCode`, `Comparable`), distracteur ridicule `« Seulement à midi »` (`L82`).**

### Chapitre 6 — Exceptions et robustesse (`server/content/rd_java/chapitre6.js:1-137`)
- **A. Intro** : `L16-26`. Claire.
- **B. Explication** : `L30-75`. `try`/`catch`/`finally`, `ArithmeticException`, `NumberFormatException`, checked (`Exception`) vs unchecked (`RuntimeException`), exception personnalisée `SoldeInsuffisant extends Exception`, `throw` vs `throws`, `IllegalArgumentException`.
  - Remarque : explique très bien la différence checked/unchecked (`L46-50`). Manque `try-with-resources` (Java 7+, standard B2 pour `Scanner`/fichiers) et multi-catch `catch (A | B e)`.
- **C. Exemples** : `L34`, `L45`, `L58`, `L69`. Exacts (`L58` montre `throws SoldeInsuffisant`, qui compile en Java même sans `public` en classe interne/package).
- **D. Mémorisation** : `L89-136`. **Coquille de conjugaison à `L90` (`pitfalls`)** : `'Avale une exception avec un catch vide.'` (infinitif `'Avaler'` attendu, comme tous les autres items `'Attraper'`, `'Oublier'`, `'Confondre'`, `'Laisser'`). **Tutoiement `mastery` (`L123` `Revois`).**
- **E. Vérification / QCM** : `L78-87` (8 QCM). Propres.
- **Verdict chapitre** : **Le chapitre le mieux calibré techniquement du cours, entaché par `Avale` (`L90`).**

---
