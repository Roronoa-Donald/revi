# Audit du cours : `droit` — Droit Informatique (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `droit`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
L'inspection directe des 5 PDF de `/home/rd/Desktop/proba_archives_raw/droitb2/droitb2/` révèle :
1. **`Droit_Informatique_CDP_B2 IT_MILILA_2026_vf.pdf` (763 lignes, M. Pawilam-Lon MILILA, Collège de Paris Supérieur Togo)** :
   - Le cours en ligne reprend très fidèlement les 6 parties du support : définitions, données personnelles/sensibles, affaire Cambridge Analytica & addictions numériques (nomophobie, FOMO, selfitisme, vibrations fantômes), sources nationales (où M. MILILA cite effectivement en exemple historique la loi française de 1978, l'art. 9 du Code civil et l'art. 29 de la loi de 1881 avant la loi togolaise 2019-014), RGPD européen (20 M€ / 4 %) et Loi togolaise n° 2019-014 (IPDCP art. 55 et 68, sanctions pénales art. 79, 86, 87, 93).
2. **`QUESTIONS_DROIT INFORMATIQUE.pdf` (86 lignes)** :
   - Contient le questionnaire officiel de révision de M. MILILA (Partie A : 10 QCM à choix multiples ; Partie B : 14 questions ouvertes de cours, dont les questions 11 à 14 sur l'IPDCP et les peines encourues au Togo). Toutes ces questions sont intégrées dans le cours et dans `server/content/droit/pages/examens-exercices.js`.
3. **`TPE_DROIT INFORMATIQUE_B2 IT A.pdf` (61 lignes)** :
   - Liste les 8 groupes d'étudiants de B2 IT A et les 8 thèmes d'exposés (10 slides max, échéance 04 avril 2026). La section 4 du Chapitre 6 (*Préparer le TPE*, `server/content/droit/chapitre6.js`) reprend les 8 thèmes et les consignes méthodologiques sans exposer les noms personnels des étudiants dans les chapitres du kit, **MAIS** le fichier orphelin `droit/tp-exposes.html` est encore présent dans le dossier servi !
4. **`RGPD TOGO.pdf` et `RGPD UNION EUROPEENE.pdf`** :
   - Textes intégraux de la loi togolaise n° 2019-014 et du Règlement (UE) 2016/679, également présents sous forme HTML orpheline dans `droit/annexes/rgpd-togo.html` et `droit/annexes/rgpd-ue.html`.

---
