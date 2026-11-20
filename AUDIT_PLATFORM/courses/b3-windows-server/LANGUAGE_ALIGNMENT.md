# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-windows-server` — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-windows-server`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 5: LANGUAGE_ALIGNMENT

### 5.1 Matrice d'Alignement Langage / Runtime

| Composant | Langage déclaré / affiché | Comportement réel | Alignement |
|---|---|---|---|
| `server/content/b3-windows-server.js:42` (`lead`) | *« 18 ateliers de code interactifs de manière méthodique »* | 18 exercices d'analyse textuelle (`language: "analyse"`) | **NON CONFORME (`LANG-C16-02`)** |
| `server/content/b3-windows-server/pages/accueil.js:35,116` | Bouton *« Laboratoire PowerShell & Système »* et *« Testez ... vos scripts PowerShell dans l'atelier interactif »* | Le bac à sable `atelier.html` est en `data-language="analyse"` et ne peut exécuter aucun script PowerShell | **NON CONFORME (`LANG-C16-02`)** |
| `b3-windows-server/atelier.html` (`accueil.js:152-154`) | `data-language="analyse"` avec `data-stdin="CMD New-ADUser -Name Alice -Department IT..."` | Reliquat d'un pseudo-DSL (`CMD ... / AUDIT`) injecté en entrée d'un évaluateur `analyse` qui ne traite pas `stdin` | **CRITIQUE (`LANG-C16-02`)** |
| `server/exercises/b3-windows-server/` (18 exercices) | `language: "analyse"` | Questionnaires `[Question 1..6]` évalués par `runner.js` | **COHÉRENT EN INTERNE**, mais contredit la promesse de laboratoire PowerShell |

*Remarque d'infrastructure* : Dans `server/services/execution/languages.js`, PowerShell n'est exécutable que via un serveur distant Piston/Oanor (et renvoie `503` en local si non configuré), ce qui explique le choix de `"language": "analyse"` pour éviter les pannes d'exécution, mais les textes d'interface (`b3-windows-server.js:42` et `accueil.js:35,116,154`) n'ont pas été nettoyés de leurs promesses d'exécution PowerShell.

---
