# Audit du cours : b1-anglais — Anglais des affaires (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-anglais`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

### Inventaire des supports bruts (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/Anglais des affaires/`)
Dossier contenant **4 fichiers PDF** (<= 15) de Dorcas Tchogoue (*Collège de Paris Supérieur*, `dtchogoue@collegedeparissuperieur.fr`) :
1. `Session 1 - B1 IT.pdf` (320 lignes extraites) : *« The Mysterious Email »*, *Business or Not?*, 15 mots/expressions (général + IT + email `attached/forward/reply all` + *circle back / I'll take action / could you elaborate?*), faux amis (*actually/eventually/library*), rôle *Bad Business English* & corrections, *Mini-Glossary*.
2. `Session 2 - B1 IT.pdf` (265 lignes extraites) : *« The Reply All Disaster »*, 5 parties d’email, *Subject lines make or break*, salutations formel/semi-formel, méthode **CLEAR** (email *Budget Approval Needed for Server Upgrade*), closings, signatures, *Formal vs. Semi-Formal*, *3 Disaster Emails*.
3. `Session 3 - B1 IT.pdf` (198 lignes extraites) : *« The Presentation Panic »* (M. Tanaka), règle *Tell them, tell them, tell them*, *Opening (Hook + Roadmap)*, *Body* sans jargon (*Grandma Rule* + tableau de traduction *deployment/CI-CD/configuration mismatch*), *Closing (Summarize + Call to Action)*, transitions, langage corporel, Q&A poli.
4. `Session 4 - B1 IT.pdf` (227 lignes extraites) : *« The Final Test »*, tableau récapitulatif de Leo sur les 4 sessions, 5 sons problématiques francophones (`/θ/`, `/ð/`, `/h/`, *silent -e*, `-ed`), *Word stress*, *Sentence stress*, *Thought groups*, *Linking*, *Intonation*, *Reductions (gonna/wanna/gotta)*, *Recording Lab*, *Fluency vs Perfection*, Quiz 4 questions, bibliographie (*English Pronunciation in Use*, etc.).

### Comparaison Sources vs Cours publié
- **Fidélité remarquable du cœur du cours (Ch. 1–6)** : Toutes les scènes narratives (*Clara/Leo/Zoe*, *M. Tanaka*, *The Final Test*), exemples exacts (`Server Upgrade` CLEAR, `deployment failed because of CI/CD...`, `I didn't delete the file`, `Not at all → No-ta-tall`), et exercices des 4 PDFs sont fidèlement intégrés et structurés.
- **Écarts / Omissions / Ajouts** :
  - **Réorganisation en 6 chapitres** : Session 4 découpée en Ch. 4 (prononciation) + Ch. 5 (registres/réductions/fluidité) ; le rôle *Bad Business English* de Session 1 déplacé et enrichi en Ch. 6 avec l’**accord sujet-verbe** (`the server works / the servers work`, ajout pédagogique pertinent non explicité en Session 1) et une modélisation du test final.
  - **Omission Ch. 1** : Le texte promet *« 15 mots »* (`chapitres-1-3.js:115`) comme le PDF slide 15–16, mais n’en explicite que 10 principaux en §1 et omet les expressions de réunion du PDF (`Let's circle back to that`, `I'll take action on that`, `Could you elaborate?`).
  - **Ajouts hors-sources incohérents** : Toute la couche **Bash** (`b1-anglais.js:10-13,45-46`, `atelier.html`) et tout le contenu technique B2/C1 de **`exercices/exercices.html`** sont totalement absents des 4 supports de Dorcas Tchogoue et contredisent même le contenu des sessions.

---
