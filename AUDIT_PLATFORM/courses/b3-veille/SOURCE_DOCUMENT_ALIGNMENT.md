# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-veille` — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-veille`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SECTION 6: SOURCE_DOCUMENT_ALIGNMENT

### 6.1 Support Original Inspecté
- **Fichier source** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/veille technologique/VEILLE TECHNOLOGIQUE.pdf` (1 700 823 octets, **27 pages**, auteur : **Yan NYAKU**, Décembre 2025).
- **Contenu réel du PDF source** :
  - **Pages 1–3** : Titre, objectifs pédagogiques, sommaire en 4 parties (*Introduction*, *Méthodologie*, *Outils*, *Analyse*).
  - **Pages 4–13 (Introduction)** : Étymologie et définitions de la veille (dont norme AFNOR), objectifs et enjeux (p.5–6), acteurs (p.7), veille passive vs veille active (p.8), fréquences temporelles : ponctuelle, périodique, permanente (p.9), **matrice croisée Passive/Active × Ponctuelle/Périodique/Permanente (p.10–11)**, et types de veille sectorielle avec dimensions réactive/proactive (p.12–13).
  - **Pages 14–19 (Méthodologie)** : Déterminer les objectifs / besoins internes (p.15), sélection des sources d'information (p.16), outils du web (p.17), tri/stockage/organisation (p.18), diffusion interne (p.19).
  - **Pages 20–25 (Outils)** : Technique Pull et Push (p.20–22), Flux RSS (p.23), Newsletters (p.24), Réseaux sociaux (p.25).
  - **Page 26 (Analyse)** : Donner un sens stratégique aux informations (dynamique sectorielle, menaces, opportunités, lancement R&D, investissements).
  - **Page 27 (Travail Pratique / Projet d'évaluation officiel)** : *« MISE EN PLACE DU DISPOSITIF DE VEILLE — Énoncé : Le collège de Paris vous sollicite pour assister à un forum sur les dernières innovations technologiques en matière de IA et présenter une innovation de votre choix qui a été lancé cette année 2024. Vous faites partie d'une équipe de 6 personnes qui aura pour responsabilité, de présenter le collège de paris, présenter les dernières innovations technologiques à des jeunes lycéens en filière informatique et préparer le prochain séminaire qui aura lieu dans 2 ans sur la même thématique. »*

### 6.2 Fidélité et Écarts (`SRC-C16-01`)
1. **Ce qui est fidèlement repris et enrichi** : Les Chapitres 1, 2 et 3 reprennent l'intégralité des notions des pages 1 à 26 du PDF de Yan Nyaku (AFNOR, Passive/Active, Ponctuelle/Périodique/Permanente, veille sectorielle, méthodologie en 5 étapes, Push/Pull, RSS, newsletters) et les approfondissent intelligemment pour un niveau B3 ingénierie (opérateurs booléens/Dorks, déduplication Jaccard, TF-IDF au Ch.4, TRL/Gartner/PESTEL au Ch.5, Tech Radar/Kanban au Ch.6).
2. **Omission du tableau croisé des pages 10–11** : Dans le PDF de Yan Nyaku (p.10–11), un exercice/tableau croise *Veille Passive / Active* et *Veille Ponctuelle / Périodique / Permanente* (montrant que la veille ponctuelle est active, tandis que la périodique et la permanente peuvent être passives ou actives). Cette matrice spécifique n'est pas reproduite telle quelle au Chapitre 1.
3. **Omission totale du projet officiel de la page 27 (`SRC-C16-01`)** : L'unique énoncé d'exercice/projet du support original (le cas du **Forum IA du Collège de Paris en équipe de 6 personnes pour des lycéens en filière informatique avec préparation du séminaire à 2 ans**) est totalement absent du cours, des 18 exercices et des 2 examens blancs (`examens-exercices.js`). Il devrait impérativement figurer comme étude de cas fil rouge ou sujet d'examen blanc n° 1.
