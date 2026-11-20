# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `infographie` (Infographie B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `infographie`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Colorimétrie, Espaces de Couleur & Formats Graphiques (`server/content/infographie/chapitre1.js`, `free: true`)
- **Structure & Pédagogie** : 3 sections claires avec tableaux comparatifs RVB vs CMJN, sRVB vs RVB linéaire, et SVG/PNG/JPEG/WebP. Méthode en 6 étapes, 4 pièges, 6 flashcards.
- **Audit QCM Ch.1** : 8 questions, distribution `[2, 2, 2, 2]`. **Biais de longueur = 5/8 strict (62,5 %), 6/8 ex-aequo (75,0 %)**.

### Chapitre 2 — Traitement d’Image, Calques & Tracés Vectoriels (`server/content/infographie/chapitre2.js`, `free: false`)
- **Structure & Pédagogie** : 3 sections couvrant les formules *Multiply* / *Screen* / *Overlay*, l'étirement d'histogramme (*Levels*) et l'équation de Bézier cubique $B(t) = (1-t)^3 P_0 + 3(1-t)^2 t P_1 + 3(1-t)t^2 P_2 + t^3 P_3$.
- **Audit QCM Ch.2** : 8 questions, distribution `[2, 2, 2, 2]`. **Biais de longueur = 4/8 strict (50,0 %), 5/8 ex-aequo (62,5 %)**.

### Chapitre 3 — Texturing, Espace UV & Cartographie de Relief (`server/content/infographie/chapitre3.js`, `free: false`)
- **Structure & Pédagogie** : 3 sections bien structurées sur les coordonnées UV, la règle POT, le découpage d'atlas de textures et l'encodage RVB des *Normal Maps* en espace tangent.
- **Audit QCM Ch.3** : 8 questions, distribution `[2, 2, 2, 2]`. **Biais de longueur = 6/8 strict (75,0 %)**.

### Chapitre 4 — Modélisation 3D, Maillages Polygonaux & Transformations TRS (`server/content/infographie/chapitre4.js`, `free: false`)
- **Structure & Pédagogie** : 3 sections sur la triangulation, le *Winding Order CCW*, le produit vectoriel de normale, l'ordre de composition TRS et les niveaux de détail LOD.
- **Audit QCM Ch.4** : 8 questions, distribution `[2, 2, 2, 2]`. **Biais de longueur = 6/8 strict (75,0 %)**.

### Chapitre 5 — Éclairage, Shaders Programmables & Rendu PBR (`server/content/infographie/chapitre5.js`, `free: false`)
- **Structure & Pédagogie** : 3 sections présentant le pipeline Vertex/Fragment shader, Lambert et Phong, puis le modèle métallique/rugosité PBR et la formule de Schlick $F(\theta) = F_0 + (1 - F_0)(1 - \cos\theta)^5$.
- **Audit QCM Ch.5** : 8 questions, distribution `[2, 2, 2, 2]`. **Biais de longueur critique = 7/8 strict (87,5 %)**.

### Chapitre 6 — Optimisation Graphique, Compression GPU & Pipeline Temps Réel (`server/content/infographie/chapitre6.js`, `free: false`)
- **Structure & Pédagogie** : 3 sections expliquant le diagnostic CPU-Bound vs GPU-Bound, la différence entre compression disque (PNG/JPEG décompressés en RGBA8 en VRAM) et compression matérielle GPU par blocs (BC1/BC3/BC7/ASTC), le *Static Batching* et la série géométrique des Mipmaps ($4/3$).
- **Audit QCM Ch.6** : 8 questions, distribution `[2, 2, 2, 2]`. **Biais de longueur = 6/8 strict (75,0 %), 7/8 ex-aequo (87,5 %)**.

---
