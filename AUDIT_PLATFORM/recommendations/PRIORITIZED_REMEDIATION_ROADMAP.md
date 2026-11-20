# Feuille de Route de Remédiation Priorisée (`recommendations/PRIORITIZED_REMEDIATION_ROADMAP.md`)

> [!IMPORTANT]
> **Objectif** : Ordonnancer la résolution des **188 constats canoniques** (**50 `CRITIQUE`**, **73 `ÉLEVÉE`**, **42 `MOYENNE`**, **14 `FAIBLE`** confirmés/partiels, hors constats réfutés) en **4 vagues séquentielles (`P0` $\to$ `P1` $\to$ `P2` $\to$ `P3`)**, où chaque vague débloque la suivante et se termine par des critères de vérification automatisables.

---

## 1. Architecture Temporelle et Dépendances des 4 Vagues

```mermaid
flowchart TD
    subgraph P0["VAGUE P0 — Urgences Bloquantes, Sécurité & Intégrité (Semaine 1)"]
        P0_1["P0.1 Sécurité & Accès : decodeURIComponent (%20 SEC-001), rank.b3=3 Edge (ARCH-003), device_id /api/verify (SEC-005)"]
        P0_2["P0.2 Build & Rendu : 71 cours + assets/js dans build.js (ARCH-002), CSS Cyber securite B2 (PED-019), SyntaxError .split (PED-021)"]
        P0_3["P0.3 Évaluations Cassées : regex qcm.js 48/272 (DATA-001), lx-c6-e3 (QA-001), 54 starters $(cat) (EXO-006), epreuves +10/20 (EXO-010)"]
        P0_4["P0.4 Vérité Scientifique : correction des 11 erreurs factuelles (PED-004) et des corruptions de code (PED-006)"]
    end

    subgraph P1["VAGUE P1 — Refonte des Exercices, Équité & Alignement Langage (Semaines 2–3)"]
        P1_1["P1.1 Démasquage de examples[0].expected sur les 310 [Cas N] (EXO-005) et réécriture des 67 brief mutilés (EXO-011)"]
        P1_2["P1.2 Remplacement des 15+ exercices analyse infaisables à la main (SHA-256, RSA, gamma 2.4 — EXO-004) et des 15 starters validant à vide"]
        P1_3["P1.3 Durcissement de freeFormAnalyse / matchOutputs (unités, virgules, variantes vides — EVAL-005..008)"]
        P1_4["P1.4 Purge des promesses mensongères Python/Code sur 41/47 cours analyse + 3 shell + 1 algo (LANG-002..004)"]
    end

    subgraph P2["VAGUE P2 — Réalignement Curriculaire B1/B2/B3 & Psychométrie QCM (Semaines 4–6)"]
        P2_1["P2.1 Réalignement sur les supports sources officiels (b1-projet, b1-php XML/AJAX, admin-vm Proxmox, b1-algo ↔ b3-algo, SPSS/Excel B3)"]
        P2_2["P2.2 Rééquilibrage psychométrique des 3 199 QCM (longueur <= 35 %, mélange qcm-100.html et 28 examens — PED-012/013)"]
        P2_3["P2.3 Enrichissement des chapitres squelettiques (< 2 600 car.), schémas SVG (infographie, architecture) et tableaux résolus (RD-RO)"]
        P2_4["P2.4 Réparation des 12 flashcards PHP ($var), reclassement Ch.1 et corrigés des 16 dossiers B1 (PED-009/010)"]
    end

    subgraph P3["VAGUE P3 — Architecture Cible LMS, Composant Analyse & Exécution Hybride (Semaines 7–8)"]
        P3_1["P3.1 Remplacement de Monaco par un composant de formulaire structuré sur les 47 cours analyse (MON-001 / UX-003)"]
        P3_2["P3.2 Harnais de tests métier pour React (JSX), Flask, C# (POO) et Prog Web (DOM) + Pyodide/Piston (LANG-001/005)"]
        P3_3["P3.3 Persistance PostgreSQL de la progression étudiante (table user_progress) et validation serveur des 932 exos locaux (EVAL-001/002)"]
        P3_4["P3.4 Unification du thème clair/sombre, navigation mobile (menu burger) et conformité WCAG 2.1 AA (UX-015..023)"]
    end

    P0 --> P1 --> P2 --> P3
```

---

## 2. Détail Opérationnel de la Vague P0 (Bloquants Absolus — Semaine 1)

| Lot P0 | Constats résolus | Fichiers exacts à modifier en Phase 2 | Critère d'acceptation automatisable |
|---|---|---|---|
| **P0.1 — Sécurité & Contrôle d'Accès** | `SEC-001`, `SEC-002`, `SEC-003`, `SEC-005`, `ARCH-001`, `ARCH-003`, `DATA-002`, `DATA-003` | [server.js:158,196](file:///home/rd/Desktop/proba/server.js#L158-L196), [middleware.js:116,231](file:///home/rd/Desktop/proba/middleware.js#L116-L231), [server/middleware/access-control.js](file:///home/rd/Desktop/proba/server/middleware/access-control.js), [server/routes/auth.js:126-165](file:///home/rd/Desktop/proba/server/routes/auth.js#L126-L165), [server/db.js:18-45](file:///home/rd/Desktop/proba/server/db.js#L18-L45) | • `GET /Cyber%20securite%20B2/chapitres/chapitre2.html` sans cookie retourne `302` vers `/_auth/activate.html`.<br/>• `middleware.js` contient `b3: 3` et autorise une clé `b3` sur `/b3-algo/chapitres/chapitre2.html`.<br/>• `/api/verify` vérifie `device_id` en base PostgreSQL. |
| **P0.2 — Build Statique & Intégrité CSS/JS** | `ARCH-002`, `UX-001` (`PED-019`), `PED-021` (`REV-P1-03`), `PED-016` (`UX-008`, `UX-009`), `QA-010` | [scripts/build.js:17-60,109-125](file:///home/rd/Desktop/proba/scripts/build.js#L17-L125), [scripts/course-kit.js:18-26,88-115](file:///home/rd/Desktop/proba/scripts/course-kit.js#L18-L115), [server/content/b1-prog-web/pages.js:170,422,731](file:///home/rd/Desktop/proba/server/content/b1-prog-web/pages.js#L170-L731), [server/content/react/pages/accueil.js:140](file:///home/rd/Desktop/proba/server/content/react/pages/accueil.js#L140) | • `scripts/build.js` dérive `COURSE_DIRS` de `server/courses.js` (71/71 cours) et copie `assets/js/`.<br/>• `Cyber securite B2/assets/css/cours.css` utilise `--cyber-securite-b2` sans espaces.<br/>• `0` `SyntaxError` JS au chargement des 900+ pages HTML. |
| **P0.3 — Réparation des Évaluations Cassées** | `DATA-001` (`PED-013`), `QA-001`, `EXO-006` (`REV-P2-01`), `EXO-007`, `EXO-010` (`EVAL-010`, `EVAL-011`) | [server/routes/qcm.js:120-136](file:///home/rd/Desktop/proba/server/routes/qcm.js#L120-L136), [server/exercises/b1-linux.js:702](file:///home/rd/Desktop/proba/server/exercises/b1-linux.js#L702), `server/exercises/{docker,b3-github,b3-linux}/*`, [epreuves/index.html:741-1806](file:///home/rd/Desktop/proba/epreuves/index.html#L741-L1806), [server/routes/preparation.js:513-552](file:///home/rd/Desktop/proba/server/routes/preparation.js#L513-L552) | • `npm test` passe à **100 % (`0 FAIL`)**.<br/>• `0 / 272` question d'examen tronquée sur `/api/qcm/:course`.<br/>• `0 / 108` starter `shell` contenant `input_data="$(cat)"`.<br/>• Une copie blanche sur `epreuves/index.html` obtient `0 / 20` (et non `10 / 20`). |
| **P0.4 — Correction des 11 Erreurs Factuelles & Corruptions de Code** | `PED-004`, `PED-006`, `PED-008` | `server/content/{b1-fr-pro,b1-stats,linux,php,rd_java,rd_winserver,api-rest-flask,b1-prog-web,b1-algebre,b1-linux,b3-voip,b1-robotique,b3-anglais,ingenierie-besoin,b3-document-technique}` | • Les 11 erreurs factuelles confirmées sont corrigées.<br/>• `0` occurrence de `l’extraction des champs`, `de manière méthodique` ou `donnees_capteur` dans les blocs de code et catalogues. |

---

## 3. Détail Opérationnel de la Vague P1 (Exercices, Équité & Alignement — Semaines 2–3)

| Lot P1 | Constats résolus | Actions principales | Critère d'acceptation automatisable |
|---|---|---|---|
| **P1.1 — Clarté des Consignes & Exemples Attendus** | `EXO-005`, `EXO-011` (`REV-P2-02`), `EXO-018` (`REV-P1-05`), `LANG-003`, `LANG-008` | • Exposer `examples[0].expected` dans `toClient()` ([server/exercises/index.js:117](file:///home/rd/Desktop/proba/server/exercises/index.js#L117)) et l'afficher dans `scripts/generate-code-labs.js`.<br/>• Réécrire les **67 `brief` mutilés** sur les 18 cours.<br/>• Purger les **43+ `hints` Python** des cours `analyse`/`shell` et les **6 résidus STDIN**. | • `310 / 310` exercices `[Cas N]` affichent un exemple complet d'entrée et de sortie attendue.<br/>• Test unitaire vérifiant `0` balise `</code>` ou `</strong>` orpheline dans `brief`. |
| **P1.2 — Faisabilité Humaine & Starters Loyaux** | `EXO-004`, `EXO-006`, `EXO-007`, `QA-004` | • Remplacer ou rebasculer en Python exécutable les exercices `analyse` exigeant SHA-256 (`cs2-c5-e1`, `cr3-c6-e2`), RSA (`cs2-c2-e3`), $\log_2$, gamma $2{,}4$ (`ux2-c6-e1`) et sommes sur entrées tronquées (`vrt3-c6-e3`).<br/>• Corriger les **15 starters locaux** validant $\ge 1$ test sans modification et les variables omises (`en-c6-e3`, `ux2-c5-e1`). | • Test unitaire `exercise-solutions.test.js` vérifiant que pour **1 268 / 1 268 exercices**, `runTests(ex, ex.starter)` échoue sur **100 % des tests (`0` test validé à vide)**. |
| **P1.3 — Moteur de Comparaison & Feedback** | `EVAL-005`, `EVAL-006`, `EVAL-007` (`EXO-008`), `EVAL-009`, `EVAL-017` | • Unifier `runner.js` et `local-runner.js` via un module partagé.<br/>• Corriger `normToken` (ne pas transformer `12,5` en `"12 5"`, supporter toutes les unités `Hz`, `kWh`, `Go`, filtrer les variantes vides `||;||`).<br/>• Vérifier chaque `[Question k]` séparément avec un feedback ciblé par question et formater proprement `a||b||c`. | • Suite de tests unitaires `tests/local-runner.test.js` couvrant les nombres décimaux français, les unités accolées (`6800Hz`), l'ordre des questions et les négations. |
| **P1.4 — Vérité des Métadonnées & Ateliers** | `LANG-002` (`REV-P2-03`), `LANG-004`, `MON-009`, `PED-020` (`REV-P1-02`), `UX-002`, `UX-006` | • Retirer les promesses d'*« Atelier Python / Code »* sur les **41/47 cours `analyse`**, les **3 cours `shell`** et `b1-algo`.<br/>• Retirer `data-languages="1"` et le champ STDIN des 20 `atelier.html` en `analyse`.<br/>• Retirer `#i-lock` du Chapitre 1 gratuit sur les **32 `index.html`** B1/B2 et corriger `lockLabel` sur `b3-sql`, `b3-veille`, `b3-windows-server`.<br/>• Ajouter le lien `Exercices` / `Atelier` dans la navbar des 4 cours B1 manuels. | • `0` mention de Python ou STDIN sur les pages des 47 cours `analyse`.<br/>• `0` icône `#i-lock` sur `chapitres/chapitre1.html` dans les 71 cours. |

---

## 4. Détail Opérationnel des Vagues P2 (Semaines 4–6) et P3 (Semaines 7–8)

### Vague P2 — Réalignement Curriculaire, Psychométrie QCM & Enrichissement Éditorial
1. **P2.1 — Réalignement sur les archives sources (`SRC-001` à `SRC-036`, `PED-001` à `PED-003`, `PED-007`)** :
   - Permuter les chapitres/exercices inversés (`b1-linux` Ch.4 $\leftrightarrow$ Ch.6, `b3-cryptographie` Ch.1 $\leftrightarrow$ Ch.4, `b3-supervision` Ch.3 $\leftrightarrow$ Ch.6) ;
   - Restituer les listes/piles/files et les 8 TD de M. Ajavon à `b3-algo`, aligner `b1-algo` sur l'indiçage `0..n-1` (ou adapter `pseudo-code-engine.js`), intégrer `malloc`/`free` en `b1-c-cpp` Ch.6, XML/AJAX en `b1-php`, les figures de style en `b1-fr-pro`, Bayes/couples $(X,Y)$ en `probabilites`, Linux/Proxmox/PBS en `admin-vm`, la Loi togolaise `2018-026`/ANCy/Port-Security en `Cyber securite B2`, SPSS 29/Excel en `b3-etude-quantitative`, et reconstruire `b3-document-technique` sur `Support_Elaboration Document Technique.pdf`.
2. **P2.2 — Psychométrie des 3 199 QCM et 2 597 Flashcards (`PED-010`, `PED-012`, `PED-013`, `PED-014`)** :
   - Étoffer les distracteurs trop courts pour ramener le biais de longueur strict sous **35 %** dans chacun des 69 cours ;
   - Compléter à 48 QCM les 5 cours déficitaires (`csharp`, `Cyber securite B2`, `sql`, `b3-google-cloud`, `b3-cryptographie`) et remélanger `admin-vm/qcm-100.html` (`99/100 A`) et `rd_winserver/chapitres/qcm-100.html` (`72/100 B`) ;
   - Restaurer les variables `$var` des **12 flashcards de `b1-php/chapitres/cartes.html:54-109`** et dynamiser le compteur des **10 `cartes.html`** affichant `36` à tort.
3. **P2.3 — Densité éditoriale, Schémas SVG et Corrigés B1 (`PED-005`, `PED-009`, `EXO-001`, `EXO-002`)** :
   - Porter chaque chapitre de `rd_java`, `b1-bureautique`, `b1-anglais`, `php` et `admin-vm` à $\ge 6\,000$ caractères avec exemples commentés ;
   - Créer les schémas SVG vectoriels pour `infographie` et `b1-architecture`, dérouler les tableaux numériques du Simplexe/Transport/Hongrois dans `RD-RO`, et ajouter les corrigés des 16 dossiers B1 dans `exercices/exercices.html` ;
   - Porter les **203 exercices exécutables** ayant $\le 3$ tests à **$\ge 5$ tests** et réécrire les **130 `takeaway` mécaniques**.

### Vague P3 — Transformation Architecturale LMS (Composant `analyse`, Exécution Hybride & Persistance DB)
1. **P3.1 — Composant d'exercice structuré sans Monaco pour les 47 cours `analyse` (`MON-001`, `UX-003`, `UX-020`)** :
   - Remplacer Monaco Editor en mode `analyse` par un composant HTML/CSS natif affichant un champ de réponse dédié par question/cas, supprimant 13 Mo de JS inutile et rétablissant l'ergonomie mobile et clavier.
2. **P3.2 — Exécution locale Pyodide/WASM et harnais unitaires métier (`LANG-001`, `LANG-005`, `MON-002` à `MON-007`)** :
   - Exécuter Python dans le navigateur via Pyodide (zéro 503, zéro quota serveur), enregistrer un tokenizer Monarch pour `algo` et `powershell`, activer le chargement différé (`IntersectionObserver`) des éditeurs Monaco, et évaluer React/Flask/C#/Prog Web via de vrais harnais unitaires.
3. **P3.3 — Validation serveur et synchronisation PostgreSQL (`EVAL-001`, `EVAL-002`, `DATA-006`)** :
   - Supprimer l'endpoint `GET /api/exercise/tests` (qui divulgue les réponses des 932 exercices locaux), valider les soumissions côté serveur et sauvegarder la progression dans une table PostgreSQL `user_progress`.
