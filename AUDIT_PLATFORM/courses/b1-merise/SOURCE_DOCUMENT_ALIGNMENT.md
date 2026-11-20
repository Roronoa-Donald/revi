# Audit du cours : b1-merise — Modélisation (MERISE) (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-merise`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

Dossier brut inspecté : `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Modélisation (MERISE)/` (4 fichiers complets : `SUPPORT_CONCEPTION_MEDELISATION_SI.pdf` 83 p. par Simon Pierre EDOH, `AnalyseSI-0.80.jar`, `AnalyseSI.pdf`, `TUTO-AnalyseSI.pdf`).

| Support brut | Contenu réel | Reprise dans `b1-merise` | Écarts / Manquants / Améliorations |
|---|---|---|---|
| `SUPPORT_CONCEPTION_MEDELISATION_SI.pdf` Ch. 1–2 (p. 1–42) | SI, donnée/info/connaissance, entreprise système, schéma directeur, cycle projet, MERISE, MCD, dictionnaire, DF, DFE, DF directe, matrice des DF, CIF | **Forte** (Ch. 1–4) | **Amélioration** : corrige la coquille du PDF (`MOT/MOpT des Données` p. 15 → `Traitements`) et clarifie les définitions. Le détail des méthodes non-MERISE et le schéma directeur détaillé sont résumés. |
| `SUPPORT_CONCEPTION_MEDELISATION_SI.pdf` Ch. 3 (p. 43–54) | MLD, 3 règles de passage, **Extensions du MCD** (identification relative `CINEMA`/`SALLE`, associations réflexives `[n,n]`/`[1,n]`/`[1,1]` et leur traduction, pseudo-entité/agrégation) | **Partielle** (Ch. 5 : règles de passage seulement) | **Omission majeure** : toutes les extensions du MCD (p. 50–54) ont été supprimées, alors qu’une question d’`exercices.html` demande de traiter les associations réflexives. |
| `SUPPORT_CONCEPTION_MEDELISATION_SI.pdf` Ch. 4 (p. 55–57+) | Normalisation du MLD (anomalies, 1FN, 2FN, 3FN) | **Forte** (Ch. 6) | Fidèle et enrichi en exemples et QCM. |
| `SUPPORT_CONCEPTION_MEDELISATION_SI.pdf` Ch. 6 (p. 58–83, **25 pages**) | **La modélisation des flux d’information** : découpage en domaine, effet silo, gestion par processus, diagramme des flux niveau 0 & 1 (`Clean Auto`, `DIGICOM`), **MCT** (événement déclencheur, événement-temps, synchronisation ET/OU, règles d’émission, cycles, événements consommables, cas `Équivalences` et `Cartes bleues`) | **Absente des 6 chapitres** | **Omission critique (~30 % du PDF source)** : tout le module Traitements/Flux/MCT est absent des chapitres 1–6, tout en restant exigé par `exercices/exercices.html` (Application #3, Raisonnement #3, Dossier de synthèse) ! |
| `AnalyseSI-0.80.jar` (2369 entrées), `AnalyseSI.pdf`, `TUTO-AnalyseSI.pdf` | Outil Java de modélisation Merise (dictionnaire, dessin MCD, vérification, génération MPD/MLD/SQL) + guides pas-à-pas (`Gestion de commandes`) | **Mention uniquement** (`atelier.html`, disclaimers) | **Omission pratique** : aucun guide pas-à-pas d’installation (`java -jar`) ou de prise en main d’`AnalyseSI` n’est fourni à l’apprenant. |

---
