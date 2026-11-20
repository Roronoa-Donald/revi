# Recommandations Globales de Transformation Produit (`recommendations/GLOBAL_RECOMMENDATIONS.md`)

> [!IMPORTANT]
> **Objectif** : Synthétiser la stratégie directrice permettant de transformer la plateforme actuelle — d'un assemblage de 71 modules hétérogènes affectés de 188 constats (dont **50 `CRITIQUE`** et **73 `ÉLEVÉE`**) — en un **produit éducatif rigoureux, fiable, équitable et commercialement exploitable**.
> **Règle d'audit respectée** : Aucune modification n'a été apportée au dépôt pendant cette phase ; ce document prépare la Phase 2 (Remédiation & Refonte).

---

## 1. Les Cinq Principes Directeurs de la Refonte (Phase 2)

```mermaid
flowchart LR
    P1["1. Intégrité & Sécurité d'Accès<br/>(SEC-001, ARCH-002/003, DATA-001)<br/>Zéro contournement %20, build 71/71,<br/>B3 débloqué sur Edge, QCM AST"]
    P2["2. Vérité Scientifique & Curriculaire<br/>(PED-001, PED-004, PED-007, SRC-*)<br/>Correction des 11 erreurs factuelles,<br/>réalignement B1↔B2↔B3 & supports"]
    P3["3. Fin de l'Illusion Monaco en 'analyse'<br/>(MON-001, UX-003, EXO-004/005)<br/>Composants dédiés par question/cas,<br/>exemples visibles, zéro SHA-256 à la main"]
    P4["4. Exécutabilité Locale & Harnais Métier<br/>(LANG-001/005, EXO-006/007)<br/>Pyodide/WASM + runner local dev,<br/>vrais tests POO/React/Flask, purge $(cat)"]
    P5["5. Évaluation Certificative & Persistance<br/>(EVAL-001/002/010, PED-012/013)<br/>Rééquilibrage QCM, correction serveur,<br/>suivi de progression en base PostgreSQL"]
    P1 --> P2 --> P3 --> P4 --> P5
```

### Principe 1 — Rétablir l'intégrité technique, la sécurité d'accès et la parité de build (Urgence P0)
Avant toute amélioration pédagogique, la plateforme doit cesser de :
1. Laisser les chapitres payants accessibles sans clé via l'encodage URL `%20` (`SEC-001`) ;
2. Bloquer les étudiants munis d'une clé B3 légitime sur le middleware Edge Vercel (`ARCH-003` : `b3: 3` manquant dans `middleware.js:231`) ;
3. Omettre **35 cours sur 71 (`49,3 %`)** et le dossier `assets/js/` dans le build statique `dist/` (`ARCH-002`) ;
4. Tronquer **48 / 272 questions d'examen B1** à cause du parseur regex de `server/routes/qcm.js:122-136` (`DATA-001` / `PED-013`) ;
5. Casser 100 % du CSS de `Cyber securite B2` à cause des espaces dans `--Cyber securite B2` (`UX-001` / `PED-019`) et lever des `SyntaxError` JS sur `.split("\n")` dans `b1-prog-web` et `react` (`PED-021`).

### Principe 2 — Corriger sans délai les erreurs factuelles et restaurer les programmes officiels de l'école
Un produit éducatif perd toute crédibilité dès lors qu'il enseigne et impose aux examens des erreurs scientifiques ou grammaticales :
1. **Éradiquer les 11 erreurs factuelles confirmées (`PED-004`)** : rétablir *« je vous saurai gré »* en `b1-fr-pro`, corriger la table de fréquences de `b1-stats` (`Total : 0,50` vs `1,00`), l'indiçage `${droits:9:1}` de `b1-linux` (`QA-001`), `Throwable` et `PDO::ERRMODE_EXCEPTION` en `php`, `IllegalArgumentException` en `rd_java`, la fonction anti-XSS `echapper()` en `b1-prog-web`, les deux `IndentationError` en `api-rest-flask` et le calcul d'Erlang B ($0{,}0084$) en `b3-voip` *(tout en conservant la RFC 9846 en `b3-cryptographie`, validée comme exacte au Niveau 3)*.
2. **Purger les corruptions par remplacement automatique (`PED-006`)** : supprimer les locutions parasites `l’extraction des champs`, `de manière méthodique` et `donnees_capteur` injectées dans les exemples de code Python et la prose de 30+ cours.
3. **Réaligner les cours trahissant leurs supports officiels (`SRC-001` à `SRC-034`)** : restituer les listes/piles/files et les 8 TD de M. Ajavon à `b3-algo` (et retirer les chapitres B3 greffés en `b1-algo`), intégrer XML/AJAX/MySQLi en `b1-php`, basculer `admin-vm` de PowerShell vers Linux/Proxmox VE/PBS, purger les 4 photos WhatsApp VMware de `rd_winserver`, intégrer SPSS 29 et le TP Excel en `b3-etude-quantitative`, et remplacer les 2 copies d'étudiants (`b3-devops`, `b3-document-technique`) par les supports professoraux officiels (dont `Support_Elaboration Document Technique.pdf` retrouvé dans `Linux/`).

### Principe 3 — Abandonner Monaco Editor pour les 848 exercices non-programmation (`analyse`)
Utiliser un IDE de programmation (`Monaco Editor` en `plaintext`) pour répondre à des questions de Droit, de Français, d'Anglais, de Comptabilité ou de Management est la plus grande erreur UX et pédagogique de la plateforme (`MON-001`, `UX-003`) :
1. Remplacer Monaco Editor sur les **47 cours `analyse`** par un **composant natif de questionnaire structuré et d'étude de cas** (champs de saisie dédiés par question `[Question 1]`..`[Question 6]` ou par cas `[Cas 1]`..`[Cas 4]`, avec unité pré-affichée à droite du champ, validation granulaire question par question et accessibilité mobile/clavier native).
2. Purger les **41/47 cours `analyse`** (plus `b3-linux`, `b3-github`, `docker`, `b1-algo`) de toute promesse mensongère d'*« Atelier Python 3 »* et des consignes STDIN (`LANG-002`, `LANG-004`).

### Principe 4 — Rendre les 420 exercices de code réellement exécutables et fidèles au métier
1. **Résoudre la panne HTTP 503 (`LANG-005` / `MON-004`)** : embarquer Pyodide (WebAssembly) côté client pour les exercices Python standard, ajouter un adaptateur d'exécution locale sécurisé en mode développement (`node`, `bash`, `python3`, `gcc`, `tools/php-cli/php`), et configurer une instance Piston conteneurisée en production.
2. **Supprimer le piège `input_data="$(cat)"` sur les 54 exercices `shell`** (`docker`, `b3-github`, `b3-linux` — `EXO-006`) et remplacer les simulacres STDIN de `react`, `api-rest-flask`, `csharp` et `b1-prog-web` par des **harnais de test unitaires** évaluant de vrais composants JSX, de vraies routes Flask, de vraies classes C# et du vrai HTML/CSS/DOM (`LANG-001`).

### Principe 5 — Réhabiliter la valeur docimologique des QCM, d'`epreuves` et du suivi étudiant
1. **Équilibrer la longueur des options sur les 3 199 QCM** (`PED-012` : ramener le taux où la bonne réponse est la plus longue de **57,0 %** vers la cible aléatoire de **25 % ± 5 %**) et remélanger les banques `admin-vm/qcm-100.html` (`99/100 A`) et les 28 examens (`93 % A/B`).
2. **Refondre `epreuves/index.html` (`EXO-010`)** : retirer les 8 solutions des `data-lab-starter`, supprimer le bonus automatique `+ 10/20`, corriger les 6 erreurs de transcription du PDF d'annales (`SRC-034`) et ajouter les annales B1 et B3 (`SRC-029`).
3. **Persister la progression en base PostgreSQL (`DATA-006`, `EVAL-001`)** : créer une table `user_progress` synchronisant les chapitres terminés, les exercices résolus, les scores QCM et les flashcards entre tous les appareils de l'apprenant.

---

## 2. Vue d'Ensemble des Documents du Pôle Recommandations

- [PRIORITIZED_REMEDIATION_ROADMAP.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/recommendations/PRIORITIZED_REMEDIATION_ROADMAP.md) : Feuille de route opérationnelle découpée en **4 phases (`P0`, `P1`, `P2`, `P3`)** avec critères d'acceptation vérifiables.
- [PEDAGOGICAL_REDESIGN.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/recommendations/PEDAGOGICAL_REDESIGN.md) : Plan de refonte curriculaire B1/B2/B3, corrections exactes des 11 erreurs factuelles et réalignement sur les archives sources.
- [EXERCISE_SYSTEM_REDESIGN.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/recommendations/EXERCISE_SYSTEM_REDESIGN.md) : Spécification du nouveau système d'exercices (composant structuré `analyse`, harnais de code, correction des tests et starters).
- [TECHNICAL_REDESIGN.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/recommendations/TECHNICAL_REDESIGN.md) : Architecture cible (unification du contrôle d'accès, build 71/71, persistance PostgreSQL, sécurité des sessions et pipeline CI).
