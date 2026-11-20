# Audit du cours : `droit` — Droit Informatique (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `droit`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Notions générales du droit de l'informatique (`server/content/droit/chapitre1.js`, 162 lignes)
- **Structure** : 4 objectifs, 4 sections (*Le droit et l'informatique*, *Le droit de l'informatique ou droit du numérique*, *Les fondements du droit de l'informatique*, *Les droits numériques*), 5 pièges (`pitfalls`), 1 méthode, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Synthèse claire des définitions du cours MILILA, mais ajout artificiel d'encadrés sur la clause pénale, le dol et l'arbitrage SARL/SAS uniquement pour justifier les 3 exercices `dr2-c1-e1` à `e3`.
- **Audit QCM Ch.1** : 8 questions (3 options par question, distribution `[3, 3, 2]`). **Biais de longueur critique : 7/8 (87,5 %)** des bonnes réponses sont strictement les plus longues.

### Chapitre 2 — Données personnelles et données sensibles (`server/content/droit/chapitre2.js`, 155 lignes)
- **Structure** : 4 objectifs, 4 sections (*Qu'est-ce qu'une donnée personnelle*, *Les données sensibles*, *Le traitement des données personnelles*, *Pourquoi protéger les données*), 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Très bonne distinction entre identification directe, indirecte et par croisement, et liste exacte des opérations de traitement (collecte, enregistrement, conservation, modification, cession, destruction).
- **Audit QCM Ch.2** : 8 questions (`dist=[2, 2, 4]`), biais de longueur strict **4/8 (50,0 %)**.

### Chapitre 3 — Défis et enjeux du droit du numérique (`server/content/droit/chapitre3.js`, 155 lignes)
- **Structure** : 4 objectifs, 4 sections (*L'affaire Cambridge Analytica*, *Réguler les contenus numériques*, *Identification et libertés*, *Dépendance et addictions*), 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Restitue fidèlement l'étude de cas Cambridge Analytica (Aleksandr Kogan, 270 000 répondants, 87 millions de profils, révélations de mars 2018, amende FTC de 5 milliards $) ainsi que la typologie des cyber-dépendances du support MILILA.
- **Audit QCM Ch.3** : 8 questions (`dist=[3, 3, 2]`). **Biais de longueur critique : 7/8 (87,5 % strict, 8/8 = 100 % ex-aequo)**.

### Chapitre 4 — Sources du droit du numérique (`server/content/droit/chapitre4.js`, 156 lignes)
- **Structure** : 4 objectifs, 4 sections (*Les sources normatives*, *Les sources nationales*, *Les sources supranationales*, *Repères chronologiques*), 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Explique pourquoi le support juxtapose des textes français historiques (Loi sur la presse de 1881 art. 29, Code civil art. 9, Loi Informatique et Libertés n° 78-17 du 6 janvier 1978), des textes supranationaux (CEDH 1950 art. 8 et 10, Traités Internet OMPI de 1996, RGPD UE 2018) et la loi togolaise n° 2019-014 d'octobre 2019. Toutefois, le cours présente l'article 29 de la loi française de 1881 et l'article 9 du Code civil français comme les « sources nationales » applicables à un litige à Lomé (`dr2-c4-e1`), sans mentionner le Code de la presse et de la communication du Togo ni le Code pénal togolais.
- **Audit QCM Ch.4** : 8 questions (`dist=[3, 3, 2]`), biais de longueur strict **2/8 (25,0 %)**.

### Chapitre 5 — Le RGPD : principes, droits et sanctions (`server/content/droit/chapitre5.js`, 151 lignes)
- **Structure** : 4 objectifs, 4 sections (*But et entrée en vigueur*, *Les principes*, *L'intérêt pour les entreprises*, *Les sanctions en Europe*), 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Couvre bien les 5 principes retenus dans le support (consentement, transparence, minimisation, responsabilité/accountability, droits des personnes) et le double plafond de sanction (20 M€ ou 4 % du CA mondial). En revanche, l'encadré sur le licenciement pour faute grave (barème français d'un quart de mois de salaire par an pour `dr2-c5-e1`) est hors-sujet par rapport au chapitre sur le RGPD.
- **Audit QCM Ch.5** : 8 questions (`dist=[2, 3, 3]`), biais de longueur strict **4/8 (50,0 %)**.

### Chapitre 6 — Cadre institutionnel et sanctions au Togo (`server/content/droit/chapitre6.js`, 165 lignes)
- **Structure** : 4 objectifs, 4 sections (*L'autorité de contrôle : l'IPDCP*, *Les dispositions pénales (articles 79 et 86)*, *Les dispositions pénales (articles 87 et 93)*, *Préparer le TPE*), 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Excellente précision sur la loi togolaise n° 2019-014 du 29 octobre 2019 relative à la protection des données à caractère personnel : création de l'IPDCP (art. 55), pouvoirs d'investigation (art. 68), traitement sans formalités préalables (art. 79 : 1 à 5 ans et 1 à 10 M FCFA ; par négligence : 1 à 3 ans et 500 000 à 5 M FCFA), données sensibles sans consentement exprès (art. 86), infractions et condamnations (art. 87), entrave à l'IPDCP (art. 93 : 6 mois à 2 ans et 1 à 10 M FCFA).
- **Audit QCM Ch.6** : 8 questions (`dist=[3, 2, 3]`), biais de longueur strict **5/8 (62,5 %)**.

### Pages transversales (`pages.js`, `accueil.js`, `cartes-formules.js`, `examens-exercices.js`)
- `droit/chapitres/formules.html` regroupe les 36 flashcards (6 par chapitre) et les synthèses d'articles.
- `droit/chapitres/simulateur-examen.html` et `droit/exercices/exercices.html` sont fonctionnels, mais cohabitent dans `droit/` avec `qcm-autonome.html` et `tp-exposes.html` (anciennes pages hors kit).

---
