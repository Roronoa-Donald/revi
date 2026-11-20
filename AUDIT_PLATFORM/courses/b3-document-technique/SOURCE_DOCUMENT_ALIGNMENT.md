# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-document-technique` (Élaboration de Document Technique B3) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-document-technique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## 6. SOURCE_DOCUMENT_ALIGNMENT

- **Deux fichiers bruts identifiés dans `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/`** :
  1. `Document_technique/document_technique.docx` (902 079 octets, 4 787 car.) :
     - Intitulé *« Guide Utilisateur – Logiciel Git pour Windows »*, portant la mention :
       `Rédigé par : WILSON-BAHUN tete Barnabe, DEGNO Maurice, KABORE Fatima Koya Ashley Hillary, KANAZA Parfait, KODAH Alexia Rolande`.
     - **C'est un devoir de groupe d'étudiants B3** (répondant d'ailleurs à l'atelier de la slide 10 du cours de Yan NYAKU !), et non un support de cours enseignant. Pourtant, `server/content/b3-document-technique.js:35` cite `document_technique.docx` comme source officielle du cours !
  2. `Linux/Support_Elaboration Document Technique.pdf` (45 slides, 20 937 car., **Yan NYAKU**, Novembre 2025 — classé par erreur dans le sous-dossier `Linux/` de l'archive brute) :
     - **Partie 1 — Contexte : Compréhension des termes** (slides 5–8 : définitions, cibles, document normal vs document technique, objectifs/SAV). $\rightarrow$ Couvert au Ch. 1.
     - **Partie 2 — Les types de document technique** (slides 9–10 : SFD, STD, Documentation d'exploitation/installation/maintenance, Document de projet, Document d'interfaçage/API + Atelier fiche projet). $\rightarrow$ Couvert aux Ch. 1, 2, 3, 4.
     - **Partie 3 — Organisation et structuration** (slides 11–18 : plan type d'un document technique de Dev en 8 points, plan d'un Guide d'utilisation en 8 points, plan d'un Cahier des charges, structure d'un README.md, documentation du code, génération automatique de code, gestion des versions). $\rightarrow$ Couvert aux Ch. 2, 3, 4, 5 (note : le plan détaillé d'un **Cahier des charges** avec benchmark, charte graphique et budget — slide 12 — est peu développé dans le cours qui se concentre sur SFD/STD).
     - **Partie 4 — Méthodologie** (slides 19–28 : QQOQCP, analyse du public cible, collecte de l'information, structuration, rédaction claire/concise, illustrations/schémas, relecture et validation). $\rightarrow$ Couvert aux Ch. 1 et 6.
     - **Partie 5 — Les bonnes pratiques, outils et maintenance** (slides 29–45 : Markdown, Git, Wiki/Confluence, Sphinx, Docusaurus, MkDocs, Swagger/OpenAPI, JSDoc/Javadoc, mise à jour continue). $\rightarrow$ Couvert aux Ch. 4, 5 et 6.

---
