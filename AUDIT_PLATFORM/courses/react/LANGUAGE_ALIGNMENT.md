# Audit du cours : `react` — React (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `react`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Dimension | Attendu Pédagogique (B2 React) | Implémentation actuelle | Verdict |
| :--- | :--- | :--- | :--- |
| **Langage d'exécution** | Composants JavaScript / JSX (`function MyComponent(props)`) ou fonctions pures de hooks/reducers | Scripts CLI Node.js (`fs.readFileSync(0, 'utf8')` + `console.log`) | **DÉSALIGNEMENT MAJEUR** |
| **Compétence évaluée** | Écriture de JSX (`className`, `{expr}`), déstructuration d'objets `props`, hooks React (`useState`, `useEffect`, `useParams`, `useReducer`) | Découpage de chaînes `stdin` avec `.split(' ')` et concaténation de balises HTML en chaînes de caractères | **RUPTURE COMPÉTENCE** |
| **Cohérence cours ↔ exercices** | Le cours interdit `class=` en JSX et interdit la mutation directe d'état | `rx2-c2-e2` et `rx2-c4-e3` exigent `class=` ; `rx2-c3-e1` et `rx2-c6-e3` mutent `let count` / `let total` | **CONTRADICTION PÉDAGOGIQUE** |

---
