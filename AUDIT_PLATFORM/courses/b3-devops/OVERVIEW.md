# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-devops` (DevOps B3)
> **Navigation Cours `b3-devops`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-devops` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **35/48 (72.9 % strict)**, **38/48 (79.2 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **99** tests (`[Cas N]` : 1, `[Question N]` : 17, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (PARTIELLEMENT CONFIRMÉ) : L’anomalie `do3-c1-e2` (DORA au Ch. 1, barème fictif du 30 octobre 2026) et le biais QCM (`38/48 = 79,2 %`) sont confirmés ; en revanche, l’allégation de troncature `leadParts` sur `COPY . .` à `b3-devops/chapitres/chapitre3.html:474` est **réfutée** (phrase 100 % intacte dans le HTML servi).

---

## 1. OVERVIEW

| Champ | Valeur vérifiée | Preuve / Fichier |
|---|---|---|
| **Slug / Niveau** | `b3-devops` / Bachelor 3 (`b3`) | `server/courses.js`, `server/content/b3-devops.js:18-19` |
| **Titre affiché** | *DevOps B3 — Lean, Intégration Continue, Docker, Déploiements, Métriques DORA & SRE* | `server/content/b3-devops.js:31` |
| **Gabarit / Pages HTML** | Kit généré (`scripts/course-kit.js`), 13 pages HTML générées (`index`, `sommaire`, `atelier`, 6 chapitres, `cartes`, `formules`, `examens`, `exercices`) | `b3-devops/*.html`, `b3-devops/chapitres/*.html` |
| **Volume de cours** | 6 chapitres, 22 sections (`4+4+4+3+3+4`), 36 objectifs (6/ch), 24 pièges (4/ch), 36 items checklist (6/ch), 18 bandes `mastery` (3/ch) | `server/content/b3-devops/chapitre1.js` à `chapitre6.js` |
| **Évaluations intégrées** | 48 questions QCM (8/chapitre, distribution `[2,2,2,2]`), 36 flashcards (6/chapitre), 4 sujets d'examen | `server/content/b3-devops/chapitre*.js`, `pages/examens-exercices.js` |
| **Biais de longueur QCM** | **35/48 (72,9 %)** strictement les plus longues ; **38/48 (79,2 %)** avec ex-aequo (pic à **8/8 = 100 % strict** au Ch. 4 et **7/8 = 87,5 %** aux Ch. 1 et Ch. 3) | `server/content/b3-devops/chapitre1.js`, `chapitre3.js`, `chapitre4.js` |
| **Catalogue d'exercices** | 18 exercices (`do3-c1-e1` à `do3-c6-e3`), langage déclaré `analyse` (**17 au format `[Question N]` et 1 au format `[Cas N]`**) | `server/exercises/b3-devops/chapitre1.js` à `chapitre6.js` |
| **Exécution des solutions** | **18/18 PASS** via le runner `analyse` (`0/18` starter vide passe) | `server/exercises/b3-devops/*.js` |
| **Support brut mappé** | 1 DOCX : `CC_Devops.docx` (456 468 octets, 12 188 car.) — **copie de Contrôle Continu d'une étudiante B3_ASI (`KODAH Alexia Rolande`, 20/01/2026) !** | `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Devops/CC_Devops.docx` |

**Verdict synthétique** : Le cours `b3-devops` est techniquement riche et bien structuré autour des standards de l'industrie (Lean/CALMS, CI/SemVer/Trunk-Based, Docker/OverlayFS/IaC, CD Blue-Green/Canary/Feature Flags, DORA/MTBF/MTTR, SRE SLI/SLO/Error Budgets). Cependant, l'audit révèle **quatre anomalies majeures** :
1. **Usurpation / confusion de source académique (`CC_Devops.docx`)** : le seul fichier présent dans l'archive brute (`COURS_B3/SEMESTRE I/Devops/CC_Devops.docx`) n'est **pas un support de cours enseignant**, mais la copie de **Contrôle Continu (CC)** rendue le `20/01/2026` par l'étudiante **`KODAH Alexia Rolande` (`NIVEAU : B3_ASI`)** répondant à 4 questions (modèle en cascade, origines du DevOps, 6 étapes d'un build Docker, Virtualisation vs Conteneurisation). Or `server/content/b3-devops.js:35` et `pages/accueil.js` citent officiellement *« le cours CC_Devops.docx »* comme source académique du module !
2. **Biais de longueur QCM massif (`72,9 %` strict, `79,2 %` ex-aequo)** : un étudiant qui coche systématiquement la réponse la plus longue obtient **100 % (8/8)** au Chapitre 4 et **87,5 % (7/8)** aux Chapitres 1 et 3 sans lire les questions.
3. **Incohérence de format sur l'exercice `do3-c1-e2`** : alors que 17 des 18 exercices de `b3-devops` ont été refondus au format pédagogique `[Question N]` avec tolérances multiples (`||`), l'exercice `do3-c1-e2` (*Barème pédagogique fictif : quatre mesures de livraison*) est resté au format rigide `[Cas N]` exigeant une chaîne machine (`BAREME_PEDAGOGIQUE: CLASSE=B | DF=0.50 dep/j | LT=8.0h | CFR=10.0% | MTTR=4.0h | CINQUIEME=NON_MESURE`) assortie d'un avertissement absurde (*« Ce barème pédagogique fictif du 30 octobre 2026... »*).
4. **Troncature `leadParts` sur `COPY . .`** au Chapitre 3 (`pitfalls`) et double échappement `&amp;amp;` dans `index.html`, `formules.html` et `examens.html`.

---


---

## 7. CONSTATS_PROVISOIRES

- **`SRC-C13-01` (Majeur — Provenance documentaire erronée)** : Le fichier brut `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Devops/CC_Devops.docx` est une copie de Contrôle Continu d'étudiante (*KODAH Alexia Rolande, B3_ASI, 20/01/2026*), mais est cité comme support de cours officiel dans `server/content/b3-devops.js:35` et `server/content/b3-devops/pages/accueil.js`.
- **`PED-C13-07` (Critique — QCM Biais de longueur massif)** : Biais de longueur QCM de **72,9 % strict (35/48)** et **79,2 % ex-aequo (38/48)** sur l'ensemble du cours, avec **100 % strict (8/8)** au Chapitre 4 et **87,5 % strict (7/8)** aux Chapitres 1 et 3.
- **`EX-C13-04` (Moyen — Rupture de format et de chapitre sur `do3-c1-e2`)** : L'exercice `do3-c1-e2` (*Barème pédagogique fictif : quatre mesures de livraison*) est le seul des 18 exercices de `b3-devops` resté au format rigide `[Cas N]` machine (`BAREME_PEDAGOGIQUE: CLASSE=B | ... | CINQUIEME=NON_MESURE`), contient un disclaimer anachronique (*« barème pédagogique fictif du 30 octobre 2026 »*) et anticipe les métriques DORA du Chapitre 5 au lieu d'évaluer la VSM / Flow Efficiency du Chapitre 1.
- **`PED-C13-08` (Mineur — Troncature `leadParts` sur `COPY . .` et `&amp;amp;`)** : Dans `server/content/b3-devops/chapitre3.js` (`pitfalls`), `"Placer l’instruction COPY . . avant..."` est tronqué par `leadParts` sur le premier point de `COPY . .` ; double échappement `&amp;amp;` dans `index.html`, `formules.html` et `examens.html`.
- **`LANG-C13-02` (Mineur — Reliquat `data-stdin` et `[Cas 1]` dans `atelier.html`)** : `b3-devops/atelier.html:68-69` (`server/content/b3-devops/pages/accueil.js:160-161`) contient un attribut `data-stdin` inutile en mode `analyse` et un starter `[Cas 1]` discordant avec les 17 exercices `[Question N]`.
