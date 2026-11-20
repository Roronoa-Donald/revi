# Audit Pédagogique, Exercices et Alignement : `b3-agile` (Méthodes Agiles B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-agile`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT
- **Catalogue** : 18 exercices (`ag3-c1-e1` à `ag3-c6-e3`, 3 par chapitre : `n1`, `n2`, `n3`) définis dans `server/exercises/b3-agile/chapitre1.js` à `chapitre6.js`.
- **Exécution & Robustesse** :
  - **18/18 solutions officielles passent** tous les tests (`solution=PASS`).
  - **0/18 starter ne valide à vide** (`starter_vide_passe=0`) : chaque bloc contient `A_COMPLETER`.
  - **Homogénéité du format** : 18/18 exercices utilisent le format `[Question N — Libellé]` avec validation tolérante multi-variantes (`expected: "72000||72 000"`, acceptant nombres seuls ou avec unités, avec ou sans article/accent).
- **Qualité pédagogique des énoncés** :
  - Contrairement à d'autres cours B3 qui utilisent des pseudo-logs abstraits `[Cas N]`, les 18 exercices de `b3-agile` sont de **véritables études de cas métier contextualisées en français** (Textilia ERP, TransVoyages PERT, Novacode, BankPlus Sprint 12, AssuranceDirect MoSCoW, MediaStream timeboxes, Cloudia Kanban, Crédit Urbain Lead/Cycle Time, Vitalia Loi de Little, ColisTrack User Stories, Pylône Planning Poker, ShopFast Gherkin, Orion vélocité, Atlas burn-down, Fluxo fourchette de release, Vega Program Board SAFe, StreamLine Spotify, NordicBank radar agile).
  - Chaque énoncé rappelle clairement la règle ou formule attendue, fournit un exemple intégralement résolu sur des données distinctes, et indique dans le starter le format exact de réponse (nombre seul, `oui`/`non`, identifiant `ST-04`, etc.).
- **Défauts mineurs relevés sur les exercices** :
  - Dans `ag3-c4-e1` (`server/exercises/b3-agile/chapitre4.js:9`), les questions 4 et 6 imposent de répondre par « l'adjectif anglais » (`testable`, `valuable`) sans accepter les équivalents français (`valorisable` / `apportant de la valeur`), bien que la consigne du starter (`# Questions 4 et 6 : l'adjectif anglais`) prévienne explicitement l'étudiant.

---
