# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `epreuves` (Examens & Épreuves B2 2024/2025) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `epreuves`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## 6. SOURCE_DOCUMENT_ALIGNMENT
- **Inventaire des supports originaux inspectés (26 fichiers)** :
  - `epreuves/Recueil_Epreuves_2024_2025.pdf` (33 621 octets, 706 lignes extraites, identique à `/home/rd/Desktop/proba_archives_raw/root_clutter/Recueil_Epreuves_2024_2025.pdf`).
  - `/home/rd/Desktop/proba_archives_raw/old_exam/1 (1).jpeg` à `1 (21).jpeg` (21 clichés photographiques des feuilles d'examen papier de février 2025) et `/home/rd/Desktop/proba_archives_raw/root_clutter/Epreuves_Groupées.pdf` (1 147 013 octets, scan PDF image).
  - `/home/rd/Desktop/proba_archives_raw/old_exam/deepseek_json_20260221_7a0a51.json` (32 276 octets, transcription OCR Markdown complète des 21 pages) et `exam_content.json` (5 308 octets).
- **Fidélité par rapport aux sujets papier originaux de Février 2025** :
  - Le fichier `Recueil_Epreuves_2024_2025.pdf` intégré dans la Vue 2 de `epreuves/index.html` restitue proprement l'intégralité des sujets photographiés dans `old_exam/`.
  - En revanche, **la Vue 1 (Simulateur Interactif) ne couvre qu'environ 15 à 25 % du volume de chaque épreuve officielle** :
    - *CCNA 2* : 4 questions dans le simulateur contre 20 questions QCM + questions ouvertes et adressage réseau dans le sujet papier du Mardi 11 Février 2025.
    - *Admin VM (M. BOUKLINAM)* : 3 questions QCM dans le simulateur contre un sujet complet comprenant l'étude de cas *« L'Aventure de Max dans le Monde des Machines Virtuelles »*, 10 questions QCM (VMDK, templates, HA cluster, CPU Ready Time) et des questions d'architecture.
    - *C# (Mme AGBEGNAN), PHP, Java, UML, RO* : seulement 2 à 3 questions QCM par matière dans le simulateur.
- **Divergence critique entre `AGENTS.md` et le build statique `dist/epreuves/`** :
  - `AGENTS.md` indique : *« Note: `epreuves/` is not in the build's `COURSE_DIRS`, so it is only served in local/Render mode, not in the static `dist/` build. »*
  - Or l'inspection du disque montre que **`dist/epreuves/index.html` et `dist/epreuves/Recueil_Epreuves_2024_2025.pdf` sont bel et bien générés et présents dans `dist/epreuves/`** (car `scripts/build.js` dérive désormais `COURSE_DIRS` de `server/courses.js` où figure `epreuves`). Si `dist/` est déployé sur un CDN statique, il faut impérativement vérifier que le middleware Edge protège aussi l'accès direct à `/epreuves/Recueil_Epreuves_2024_2025.pdf`.

---
