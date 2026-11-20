# Audit du cours : `b1-bureautique` — Bureautique (`B1`) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-bureautique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
|---|---|---|---|---|---|---|
| Interface Word (Ruban, modes, sélection, enregistrement) | Ch1 (`chapitres-1-3.js:46-115`) | Oui (base Office 2007) | Oui | `bu-c1-e1..e3` (`[Question N]`) | Ch1 QCM + Mastery M1–M2 | Cours FR / Exos `analyse` narratifs (spoilers fréquents) |
| Mise en forme & mise en page Word | Ch2 (`chapitres-1-3.js:187-248`) | Oui (base Office 2007) | Oui | `bu-c2-e1..e3` (`[Question N]`) | Ch2 QCM + Mastery M3 | Cours FR / Exos `analyse` ; styles & sections absents mais testés en `exercices.html` |
| Feuille Excel, barres, formats, alignement | Ch3 (`chapitres-1-3.js:320-379`) | Oui (base Excel 2007) | Oui | `bu-c3-e1..e3` (`[Question N]`) | Ch3 QCM + Mastery M4 | Cours FR / Exos `analyse` ; références `$A$1` absentes mais testées en `exercices.html` |
| Formules statistiques & texte Excel | Ch4 (`chapitres-4-6.js:44-101`) | Oui | Oui | `bu-c4-e1..e3` (`[Question N]`) | Ch4 QCM + Mastery M5–M7 | Cours FR / Exos `analyse` (écriture de vraies formules `=SOMME`, `=NB`) |
| `SI`, `SI` imbriqué, `NB.SI`/`SOMME.SI`/`MOYENNE.SI`/`RANG` | Ch5 (`chapitres-4-6.js:174-227`) | Oui, mais intrusion **`if/elif/else`** (`:169`) | Oui | `bu-c5-e1..e2` (`[Question N]`) + **`bu-c5-e3` (`[Cas N]`)** | Ch5 QCM + Mastery M8–M9 (M9 cassé `qcm.js:128`) | RUPTURE : `formules.html` et Ch5 parlent de **`bash : if / elif / else`** ; `bu-c5-e3` teste un format texte non-Excel |
| PowerPoint (modes, modèles, thèmes, minutage) | Ch6 (`chapitres-4-6.js:300-362`) | Oui (base PPT 2007) | Oui | `bu-c6-e1..e3` (`[Question N]`) | Ch6 QCM + Mastery M10 | Cours FR / Exos `analyse` |

- **Synthèse des ruptures langage/compétence** :
  1. Le cours se présente à tort comme un module **Bash** (`b1-bureautique.js`, `atelier.html`, `chapitres-4-6.js:169`, `formules.html` `pages.js:329`), créant une fracture grotesque entre la bureautique (Word/Excel/PowerPoint) et des références à `if/elif/else` et `read`.
  2. La majorité des questions pratiques Word/PowerPoint consistent à **répondre textuellement** sur des manipulations graphiques (boutons, clics droits) faute de simulateur bureautique réel — acceptable en `analyse` uniquement pour les formules Excel (`bu-c4-*`, `bu-c5-e1/e2`), à condition d'éliminer les spoilers et la grille Bash `bu-c5-e3`.
  3. **`exercices/exercices.html`** appartient à un tout autre cours d'Excel avancé (TCD, `RECHERCHEV`, macros).

---
