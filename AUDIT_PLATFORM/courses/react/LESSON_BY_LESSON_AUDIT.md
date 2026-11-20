# Audit du cours : `react` — React (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `react`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Penser en composants & l'écosystème JSX / Vite (`server/content/react/chapitre1.js`, 189 lignes)
- **Structure** : 5 objectifs, 5 sections, 5 pièges (`pitfalls`), 1 méthode, 6 flashcards, 9 questions QCM.
- **Qualité pédagogique** : Explique avec justesse la différence entre la transformation JSX classique (`React.createElement`) et le runtime automatique moderne (`react/jsx-runtime`), ainsi que l'abandon de Create React App au profit de Vite.
- **Audit QCM Ch.1** : 9 questions (`dist=[3, 3, 3]`), biais de longueur strict **5/9 (55,6 %)**, ex-aequo **6/9 (66,7 %)**.

### Chapitre 2 — Composants fonctionnels & transmission de props (`server/content/react/chapitre2.js`, 141 lignes)
- **Structure** : 5 objectifs, 4 sections, 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Très clair sur la pureté des composants, l'interdiction de muter les `props` (lecture seule) et le pattern de composition avec `children` pour éviter le *prop drilling*.
- **Audit QCM Ch.2** : 8 questions (`dist=[2, 3, 3]`), biais de longueur strict **5/8 (62,5 %)**, ex-aequo **6/8 (75,0 %)**.

### Chapitre 3 — État local (useState) & formulaires contrôlés (`server/content/react/chapitre3.js`, 142 lignes)
- **Structure** : 5 objectifs, 4 sections, 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Insiste à juste titre sur le caractère asynchrone/planifié des mises à jour d'état (batching), la forme fonctionnelle `setState(prev => ...)` et la création de nouvelles références mémoire (`[...items, newItem]`, `.filter()`) pour déclencher le re-rendu.
- **Audit QCM Ch.3** : 8 questions (`dist=[3, 2, 3]`), biais de longueur strict **5/8 (62,5 %)**.

### Chapitre 4 — Rendu conditionnel, listes & clés dynamiques (`server/content/react/chapitre4.js`, 140 lignes)
- **Structure** : 5 objectifs, 4 sections, 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Le piège classique `items.length && <List />` qui affiche le chiffre `0` dans le DOM lorsque la liste est vide est explicitement documenté et corrigé (`items.length > 0 && <List />`). La justification des clés stables (`id` métier plutôt qu'index de tableau) est bien illustrée.
- **Audit QCM Ch.4** : 8 questions (`dist=[3, 3, 2]`). **Biais de longueur élevé : 6/8 (75,0 % strict, 7/8 = 87,5 % ex-aequo)**.

### Chapitre 5 — Effets de bord (useEffect) & requêtes asynchrones (`server/content/react/chapitre5.js`, 145 lignes)
- **Structure** : 5 objectifs, 4 sections, 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Explique pourquoi la callback de `useEffect` ne doit jamais être déclarée directement `async` (car elle retournerait une `Promise` au lieu d'une fonction de nettoyage) et montre le pattern avec fonction `async` interne et `cleanup`.
- **Audit QCM Ch.5** : 8 questions (`dist=[3, 2, 3]`). **Biais de longueur critique : 7/8 (87,5 % strict et ex-aequo)**.

### Chapitre 6 — Navigation avec React Router & architecture globale (`server/content/react/chapitre6.js`, 168 lignes)
- **Structure** : 6 objectifs, 5 sections, 6 pièges, 6 flashcards, 9 questions QCM.
- **Qualité pédagogique** : Bonne mise en garde de sécurité : une route privée côté client (`<Navigate to="/login" replace />`) n'est qu'une garde ergonomique d'interface et ne remplace jamais le contrôle d'authentification et d'autorisation côté serveur API.
- **Audit QCM Ch.6** : 9 questions (`dist=[3, 4, 2]`), biais de longueur strict **4/9 (44,4 %)**.

---
