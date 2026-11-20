# Audit du cours : `assembleur` — Architecture & Programmation en Assembleur (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `assembleur`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
L'inspection avec `pdftotext` des 5 PDF présents dans `/home/rd/Desktop/proba/assembleur/` montre un excellent alignement thématique du cours mais un **problème critique d'exposition de fichiers bruts** :
1. **`CC_2024_2025_CdP_B2A_.pdf` (265 lignes), `CC_2024_2025_CdP_B2B_.pdf` (260 lignes) et `EF_Architecture_Programmation_Assembleur_2024_2025_CdP_B2A_B_ (1).pdf` (422 lignes)** :
   - Il s'agit des sujets officiels de Contrôle Continu et d'Examen Final 2024-2025 du Collège de Paris Supérieur (2h, crédit 2, B2 IT). Ils évaluent : conversions binaire/hexa/complément à 2, architecture Von Neumann vs Harvard, mémoires Flash/SRAM/EEPROM de l'ATmega328P, registres `DDRB`/`PORTB`, sections ELF, toolchain GCC et instructions assembleur.
   - Le cours `server/content/assembleur/` et la page `examens-exercices.js` couvrent 100 % des questions de ces épreuves.
   - **MAIS** ces 3 PDF d'examen, les 2 PDF de cours (`Architecture et Programmation en Assembleur.pdf` 6 Mo, `main.pdf` 4,9 Mo) et une photo privée `WhatsApp Image 2026-04-21 at 09.35.03.jpeg` sont stockés à la racine du dossier servi `assembleur/` !
2. **Fichiers HTML/JS legacy en doublon dans `assembleur/`** :
   - `assembleur/chapitres/examens.html` et `assembleur/chapitres/exercices.html` (anciennes pages non générées par le kit) coexistent avec `assembleur/chapitres/simulateur-examen.html` et `assembleur/exercices/exercices.html`, aux côtés de `assembleur/qcm-100.js`.

---
