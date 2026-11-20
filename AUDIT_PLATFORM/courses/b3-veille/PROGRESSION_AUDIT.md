# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-veille` — Audit de la Progression Pédagogique
> **Navigation Cours `b3-veille`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 2: PROGRESSION_AUDIT

### 2.1 Cohérence de la Progression sur les 6 Chapitres
La progression pédagogique suit le cycle réel de l'intelligence économique et technologique :
1. **Ch.1 (Fondements & Typologie AFNOR)** : Pose les définitions (veille vs recherche ponctuelle, norme XP Z74-501), les 5 domaines sectoriels (Technologique, Concurrentielle, Commerciale, Juridique, Sociétale), les 3 fréquences (Ponctuelle, Périodique, Permanente), les 3 postures (Passive, Active, Proactive) et les indicateurs financiers ($\text{ROI}$, $\text{BCR}$).
2. **Ch.2 (Cycle du Renseignement, Sourcing, Booléen & Signaux Faibles)** : Opérationnalise la démarche en 5 phases (Cadrage, Sourcing, Collecte, Analyse, Diffusion), introduit les équations booléennes / Google Dorks (`site:`, `filetype:`, `intitle:`), la grille pondérée de fiabilité des sources (Autorité 30 %, Neutralité 25 %, Traçabilité 20 %, Croisement 15 %, Fraîcheur 10 %) et la qualification mathématique des signaux faibles.
3. **Ch.3 (Acquisition Push/Pull, Syndication XML RSS/Atom & Déduplication)** : Passe à l'ingénierie de collecte automatisée : architecture Pull vs Push (WebSub/Webhooks, en-têtes `ETag` / `If-Modified-Since` / `304`), anatomie XML d'un flux RSS 2.0, canonisation d'URL (retrait des `utm_*`) et déduplication par indice de Jaccard $J(A,B) = \frac{|A \cap B|}{|A \cup B|}$, puis ordonnancement sous plafond de débit (Rate Limiting / `429`).
4. **Ch.4 (Traitement NLP, TF-IDF & Filtrage Naive Bayes)** : Traite l'infobésité par le traitement automatique du langage : tokenisation, casse, stopwords, pondération fréquentielle $\text{TF-IDF}$ avec $\text{IDF}(t) = \ln\left(\frac{N+1}{\text{DF}(t)+1}\right)+1$, et filtrage probabiliste bayésien naïf anti-bruit.
5. **Ch.5 (Prospective, TRL 1–9, Gartner Hype Cycle & SWOT/PESTEL)** : Évalue la maturité et l'opportunité stratégique des innovations détectées via l'échelle NASA/UE TRL 1 à 9, les 5 phases du Gartner Hype Cycle, la matrice SWOT/PESTEL et le dilemme de l'innovateur (Christensen).
6. **Ch.6 (Restitution, Tech Radar ThoughtWorks, Kanban & Droit)** : Conclut sur l'aide à la décision : livrables (Flash Note, Curated Digest, Dossier prospectif), Tech Radar (4 quadrants, 4 anneaux `ADOPT`/`TRIAL`/`ASSESS`/`HOLD`), pilotage Kanban (WIP, Lead Time, goulot d'étranglement) et cadre juridique (courte citation, `robots.txt`, secret des affaires, NIS 2).

### 2.2 Sauts Conceptuels et Écarts Théorie / Exercices
- **Alignement formules cours $\leftrightarrow$ exercices** : Contrairement à d'autres cours où les exercices inventent des règles absentes de la leçon, ici chaque formule ou barème utilisé dans les 18 exercices (`ROI`/`BCR` au Ch.1, grille de fiabilité sur 100 et seuils d'accélération des signaux faibles au Ch.2, Jaccard à $0{,}60$ au Ch.3, $\text{IDF}$ lissé au Ch.4, barème en points des anneaux du Tech Radar `100/75/50/25` au Ch.6) est explicitement présenté dans le cours ET rappelé dans l'énoncé (`brief`) de l'exercice.
- **Saut d'outillage (Théorie Python/XML vs Pratique Texte)** : Les chapitres 3 et 4 montrent de nombreux blocs de code XML RSS et d'algorithmique Python/NLP, et la page d'accueil promet d'expérimenter des scripts de parsing RSS et de calcul TF-IDF (`server/content/b3-veille/pages/accueil.js:106`). En réalité, l'étudiant ne code jamais : il remplit des réponses textuelles et arithmétiques (`[Question 1]` à `[Question 6]`).

---
