# Audit du cours : `droit` — Droit Informatique (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `droit`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT
- **Architecture spiralaire et découpage** : Les 6 chapitres suivent exactement le plan du support de M. Pawilam-Lon MILILA (`Droit_Informatique_CDP_B2 IT_MILILA_2026_vf.pdf`, 763 lignes extraites) :
  - Ch.1 : Notions générales du droit de l'informatique (définitions, 4 fondements, 3 droits numériques).
  - Ch.2 : Données personnelles et données sensibles (identification directe/indirecte, catégories sensibles, cycle de traitement).
  - Ch.3 : Défis et enjeux du droit du numérique (Cambridge Analytica, modération/liberté d'expression, anonymat, addictions numériques : nomophobie, FOMO, selfitisme, vibrations fantômes).
  - Ch.4 : Sources du droit du numérique (sources nationales et supranationales, frise 1950–2019).
  - Ch.5 : Le RGPD européen (principes, accountability, droits d'accès/rectification/effacement, plafond 20 M€ ou 4 % du CA).
  - Ch.6 : Cadre institutionnel et sanctions au Togo (Loi n° 2019-014 du 29 octobre 2019, IPDCP art. 55 et 68, sanctions pénales art. 79, 86, 87, 93 et méthodologie du TPE).
- **Rupture pédagogique B1 → B2** :
  - En B1 (`b1-droit`), l'étudiant étudie déjà l'introduction au droit du numérique, la propriété intellectuelle, la responsabilité et les contrats. Or le Chapitre 1 de `droit` B2 repart de zéro sur *« Qu'est-ce que le droit ? Qu'est-ce que l'informatique ? »* tout en parachutant dans les exercices (`dr2-c1-e1`, `dr2-c1-e2`, `dr2-c1-e3`, `dr2-c5-e1`) des règles de droit civil/commercial/social français (clause pénale, dol, SARL vs SAS, indemnité de licenciement à 1/4 de mois de salaire par année d'ancienneté) qui ne figurent pas dans le support de M. MILILA et contredisent le droit positif togolais (Code du travail togolais et Acte uniforme OHADA relatif au droit des sociétés commerciales).
- **Contrôle d'accès (`free`)** : `chapitre1.js` déclare `free: true`, tandis que `chapitre2.js` à `chapitre6.js` omettent la clé `free` (`undefined`, interprété comme non-gratuit par le kit). Il est préférable d'expliciter `free: false`.

---
