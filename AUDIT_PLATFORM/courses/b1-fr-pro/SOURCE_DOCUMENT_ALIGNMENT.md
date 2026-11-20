# Audit du cours : b1-fr-pro — Français professionnel B1 — communication, registres, lettre de motivation (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-fr-pro`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

Inventaire complet inspecté dans `/home/rd/Desktop/proba_archives_raw/cours B1 IT/FR pro/` (plus de 15 fichiers) :
- 2 archives ZIP (`CDPS, 2026 (1)_Séance 1.zip` et `CDPS, 2026 (1)_Séance 2.zip`, contenant les mêmes fichiers que leurs dossiers décompressés)
- 7 fichiers verrou MS Office vides (`~$*`, 162–165 octets chacun, non exploitables par nature)
- 2 doublons à la racine (`Vocabulaire carriÃ¨re_Sujet.pdf` et `fiche-aff-b1-rediger-lettre-motivation-apprenant.pdf`)
- **Séance 1 (9 PDF)** : `DEVOIR_EXPOSE.pdf`, `©CDPS_Notions_communication.pdf`, `©Cours_0001_01_Les pléonasmes.pdf`, `02_Les barbarismes.pdf`, `03_Les solécismes.pdf`, `04_10 erreurs à éviter.pdf`, `04_Fautes de français_au bureau.pdf`, `05_10 fautes de français à éviter dans un mail.pdf`, `06_10 erreurs fréquentes.pdf`.
- **Séance 2 (12 PDF)** : `CC_B1_ IT (C).pdf`, `CC_B1_ IT (C) - Correction.pdf`, `EXAMEN_B1_ IT (C) - Rattrapage.pdf`, `Français professionnel.pdf`, `Vocabulaire carrière_Sujet.pdf`, `fiche-aff-b1-rediger-lettre-motivation-apprenant.pdf`, `fle-ce-travail-lettre-motivation-2.pdf`, `©Cours_0002_01_Exercice sur les figures de styles (1).pdf` et `(2).pdf`, `©Cours_0002_06_Les figures de styles.pdf` (11 pages), `©Cours_0003_01_Les registres de langue.pdf` (8 pages), `©Participe_passé_1.pdf`.

| Comparaison | Éléments précis constatés |
|---|---|
| **Manquants majeurs** | • **Les figures de style (100 % omis)** : `©Cours_0002_06_Les figures de styles.pdf` (11 pages : analogie, opposition, amplification, atténuation, rupture), les 2 PDF d’exercices (`Exercice (1)`, `Exercice (2)`) et 5/20 points du `CC_B1_ IT (C).pdf` sont **totalement absents** des 6 chapitres.<br>• **Série Séance 1 complète** : `©Cours_0001_04_10 erreurs à éviter.pdf`, `05_10 fautes de français à éviter dans un mail.pdf`, `06_10 erreurs fréquentes.pdf` et `DEVOIR_EXPOSE.pdf` sont quasi absents.<br>• **Séance 2** : `©Participe_passé_1.pdf` (notamment l’accord avec **`avoir` et COD antéposé**, pourtant testé dans `fr-c6-e2` !) et `Vocabulaire carrière_Sujet.pdf` (vocabulaire RH/carrière) ; du **`CC_B1_ IT (C).pdf` / `EXAMEN_B1`** manquent les connecteurs de style administratif, la méthode **SPRI**, et les paronymes (`adhérence/adhésion`, `voie/voix`, `entretien/entretient`, `vu/vue`). |
| **Ajouts non sourcés** | • **`exercices/exercices.html` (`pages.js:550-599`)** : méthode **QQOQCP**, **pyramide inversée**, note d’opportunité, communication de crise, `commit / pull request`, non présents dans le corpus `FR pro/` (seul `SPRI` figure dans `CC_B1_ IT (C).pdf`).<br>• Flashcards déplacées dans Ch 1 (`Si d'hypothèse`, `L'esprit de`, `Maison d'être`) anticipant des chapitres ultérieurs sans justification. |
| **Déformations graves** | • **`©Cours_0001_02_Les barbarismes.pdf` (p. 2)** : lecture en colonnes inversées lors de l’extraction produisant **`je vous saurai gré → je vous serai gré`** (`chapitres-4-6.js:77` et `fr-c4-e2` `L567-568`), contredisant directement `©Cours_0001_05_10 fautes...pdf` (p. 4 : *« L’expression est bel et bien : savoir gré, en savoir gré. Gré n’étant pas un adjectif attribut, on ne peut donc pas dire être gré »*).<br>• **`©Cours_0003_01_Les registres de langue.pdf`** : importe l’erreur du polycopié `être mort de froid` en registre soutenu tout en corrigeant partiellement `rosser` en `maltraiter`. |

---
