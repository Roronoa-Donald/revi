# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-document-technique` (Élaboration de Document Technique B3) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-document-technique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT

### Chapitre 1 — *Typologies, Cibles & Enjeux Stratégiques de la Documentation IT* (`server/content/b3-document-technique/chapitre1.js`)
- **Structure** : 4 sections (`1 290`, `1 900`, `1 531` et `1 085` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Expose clairement la différence entre document général et document technique, la grille QQOQCP (5W1H), le tableau des livrables (SFD, STD, DAT, DEX, API, Guide utilisateur) et l'adaptation du registre au lecteur.
- **QCM Ch. 1** : **Biais de longueur critique : `7/8` (87,5 %) strict et `8/8` (100 %) ex-aequo** !

### Chapitre 2 — *Spécifications Fonctionnelles (SFD) & Techniques (STD)* (`server/content/b3-document-technique/chapitre2.js`)
- **Structure** : 3 sections (`1 945`, `1 563` et `1 467` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Distingue le *Quoi* (SFD : acteurs, préconditions, scénario nominal, exceptions, postconditions) du *Comment* (STD : schéma BDD, matrice de flux pare-feu source/destination/protocole/port) et présente la matrice de traçabilité RTM.
- **Anomalie de rendu (`leadParts`)** : Dans `pitfalls` (`server/content/b3-document-technique/chapitre2.js`), 3 items sur 4 contiennent des abréviations avec point ou deux-points (`"Autoriser des flux de pare-feu trop permissifs (ex. ANY -> ANY)..."`) qui déclenchent la regex `leadParts` et tronquent le segment en gras au milieu de `(ex.`.
- **QCM Ch. 2** : **Biais de longueur critique : `7/8` (87,5 %) strict et `7/8` (87,5 %) ex-aequo**.

### Chapitre 3 — *Architecture & Documentation Système (DAT & DEX)* (`server/content/b3-document-technique/chapitre3.js`)
- **Structure** : 3 sections (`1 183`, `1 656` et `1 801` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Bonne distinction entre le DAT (vision d'architecture, dimensionnement, haute disponibilité) et le DEX / Runbook (procédures d'exploitation pas-à-pas, ordre de démarrage/arrêt des couches, indicateurs RTO et RPO).
- **QCM Ch. 3** : **Biais de longueur très élevé : `6/8` (75 %) strict et `6/8` (75 %) ex-aequo**.

### Chapitre 4 — *Documentation d'API & Référence Technique (OpenAPI / Swagger)* (`server/content/b3-document-technique/chapitre4.js`)
- **Structure** : 3 sections (`1 286`, `3 078` et `1 199` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Très bonne section 4.2 (3 078 car.) avec exemple complet de contrat OpenAPI 3.0 (`openapi: 3.0.3`, `paths`, `components/schemas`, codes 200/201/400/401/404/500) et section 4.3 sur les docstrings normalisées (Google, Sphinx, JSDoc).
- **QCM Ch. 4** : Biais de longueur de **`5/8` (62,5 %) strict et `5/8` (62,5 %) ex-aequo**.

### Chapitre 5 — *L'Approche Docs-as-Code, Markdown & Générateurs Statiques* (`server/content/b3-document-technique/chapitre5.js`)
- **Structure** : 5 sections (`1 480`, `1 346`, `1 471`, `1 965` et `1 345` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Chapitre très complet couvrant le workflow Git/PR pour la documentation, Markdown GFM, les diagrammes textuels Mermaid (`flowchart TD`, `sequenceDiagram`), MkDocs (`mkdocs.yml`) / Docusaurus et le déploiement CI/CD.
- **Anomalie de rendu (`leadParts`)** : Dans `checklist` (`chapitre5.js`), `"La documentation réside-t-elle dans le même dépôt Git que le code dans un sous-dossier dédié (ex. : \`docs/\`) ?"` est coupé en gras au milieu de `(ex.` à cause de ` : `.
- **QCM Ch. 5** : **Biais de longueur critique : `7/8` (87,5 %) strict et `7/8` (87,5 %) ex-aequo**.

### Chapitre 6 — *Qualité, Validation Automatisée & Cycle de Vie du Document Technique* (`server/content/b3-document-technique/chapitre6.js`)
- **Structure** : 4 sections (`1 457`, `1 049`, `1 312` et `1 330` car.), 6 objectifs, 4 pièges, 6 étapes méthode, 6 flashcards, 8 QCM.
- **Qualité pédagogique** : Aborde la concision rédactionnelle (ASL), la vérification automatisée des hyperliens/ancres, la détection de la dette documentaire (*Stale Docs*) et l'intégration de la documentation dans la *Definition of Done* (DoD) Agile.
- **QCM Ch. 6** : **Biais de longueur critique : `7/8` (87,5 %) strict et `7/8` (87,5 %) ex-aequo**.

---
