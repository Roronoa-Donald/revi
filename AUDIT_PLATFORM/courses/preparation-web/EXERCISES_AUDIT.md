# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `preparation-web` (Preparation Web B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `preparation-web`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT
- **Faille critique n°1 — Validation des 12 projets purement statique par expressions régulières (`server/routes/preparation.js:177-303`)** :
  - Lorsqu'un étudiant clique sur « Valider » (`POST /api/preparation/validate`, `L449-495`), le serveur n'analyse ni l'arbre DOM réel (pas de parseur HTML/AST) ni l'exécution runtime du code JavaScript !
  - La fonction `validateSubmission(projectId, htmlCode, jsCode)` (`L262-303`) se contente d'appliquer des expressions régulières sur les chaînes brutes `htmlCode` et `jsCode` :
    - `hasTag(html, tag)` (`L177-179`) vérifie `/<\s*${tag}(\s|>|\/)/i` sans vérifier la fermeture des balises ni leur imbrication hiérarchique.
    - `hasExactClass(html, className)` (`L181-189`) vérifie uniquement qu'un attribut `class="..."` contient le nom de la classe, peu importe sur quelle balise elle est posée !
    - `hasJsName(js, name)` (`L195-202`) et `testJsPattern(check, js)` (`L235-239`) testent de simples regex (`/messageText/i`, `/textContent/i`, `/addEventListener/i`, `/createElement\(['"]li['"]\)/i`, `/Math\.random/i`) sur le texte du script JS sans supprimer les commentaires ni exécuter le code !
  - **Preuve d'exploitabilité pédagogique** : pour le Projet 6, un script JS contenant uniquement `function changeMessage() {} const messageText = 1; // changeMessageBtn textContent addEventListener` passe 100 % des contrôles de `VALIDATION_RULES["6"]` et `BEHAVIOR_RULES["6"]` (`server/preparation-content.js:134-144, 229-251`) alors que le bouton de l'interface ne fonctionne absolument pas !
- **Faille critique n°2 — Aucune correction serveur des QCM et score `quizXp` forgé par le client (`server/routes/preparation.js:539-575`)** :
  - La banque de 60 questions QCM (`preparation-web/assets/data/preparation-quiz.json`, 5 questions par projet) est chargée intégralement côté client (`app.js:201-209`) avec l'index de la bonne réponse (`answer`) en clair. Sur ces 60 questions, le biais de longueur strict est modéré (**19/60 = 31,7 %**).
  - En revanche, la route `POST /api/preparation/quiz` (`server/routes/preparation.js:539-575`) **ne vérifie aucune réponse de l'étudiant** : elle lit directement le score envoyé par le navigateur (`const score = Number(body.score || 0); const total = Number(body.total || 1);`, `L545-546`) et calcule `quizXp = Math.round(Math.max(0, Math.min(score, total)) * 20 / Math.max(total, 1))` (`L557`) avant de créditer les XP sur le classement officiel B2 (`db.recordPreparationQuiz`, `L558-562`).
- **Faille n°3 — Contournement de la règle des 2 échecs pour débloquer la solution (`server/routes/preparation.js:497-537`)** :
  - L'interface annonce (`preparation-web/index.html:282`) : *« La solution apparait apres au moins deux echecs »*.
  - Or, dans `POST /api/preparation/solution` (`server/routes/preparation.js:513-516`), le serveur calcule le nombre de tentatives via :
    `const attempts = Math.max(Number(body.attempts || 0), Number(current && current.attempts || 0));`
    En acceptant `body.attempts` fourni par le client dans `Math.max(...)`, n'importe quel appel envoyant `{"projectId": 1, "attempts": 2}` débloque immédiatement `SOLUTIONS[projectId]` sans qu'aucun échec n'ait été enregistré en base.

---
