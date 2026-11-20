# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-veille` — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-veille`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 3: LESSON_BY_LESSON_AUDIT

### 3.1 Audit Détaillé des 6 Chapitres

#### Chapitre 1 — *Introduction, Définitions & Typologie de la Veille Stratégique* (`server/content/b3-veille/chapitre1.js`, 275 lignes, `free: true`)
- **Structure & Contenu** :
  - `situation` (L15) : Mise en contexte pertinente sur la mutation IA/Cloud/NIS 2 et le risque d'obsolescence.
  - `objectives` (L16-23, 6 objectifs) et 3 sections :
    - **S1 (L26-52)** : *Qu'est-ce que la Veille ? Définitions, Objectifs & Enjeux Stratégiques* (distinction recherche documentaire réactive vs veille continue anticipative, norme AFNOR XP Z74-501, triangle Anticipation / Réduction des risques / Innovation).
    - **S2 (L54-77)** : *Typologie Sectorielle de la Veille Stratégique* (les 5 piliers : Technologique/Scientifique, Concurrentielle, Commerciale/Fournisseurs, Juridique/Réglementaire, Sociétale/Environnementale).
    - **S3 (L79-103)** : *Fréquences Temporelles & Postures Opérationnelles de Veille* (Ponctuelle, Périodique, Permanente ; Passive, Active, Proactive) + boîte `tip` (L100-102) donnant les formules exactes : $\text{Bénéfice Total} = \text{Pertes Évitées} + \text{Gains d'Opportunités}$, $\text{ROI (\%)} = \frac{\text{Bénéfice Total} - \text{Coût}}{\text{Coût}} \times 100$ et $\text{BCR} = \frac{\text{Bénéfice Total}}{\text{Coût}}$.
  - `method` (L104-111), `summary` (L112-117), `pitfalls` (L138-143, 4 pièges pertinents).
- **Audit QCM Ch.1 (L144-232, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 4/8 (50 %) strict** (`Q2`: 108c vs 67c, `Q5`: 16c vs 10c, `Q6`: 96c vs 82c, `Q7`: 32c vs 20c). Aucune troncature `leadParts`.
- **Flashcards Ch.1 (L234-272)** : 6 cartes claires et exactes.

#### Chapitre 2 — *Méthodologie du Cycle de Veille, Requêtes Booléennes & Signaux Faibles* (`server/content/b3-veille/chapitre2.js`, 279 lignes, `free: false`, `lockLabel` manquant)
- **Structure & Contenu** :
  - **S1 (L26-50)** : *Le Cycle du Renseignement Technologique* (5 étapes : Expression/Cadrage, Sourcing primaires/secondaires/tertiaires, Collecte, Traitement/Analyse, Diffusion/Exploitation).
  - **S2 (L52-77)** : *Équations Booléennes & Opérateurs de Recherche Avancée (Google Dorks)* (`AND`, `OR`, `NOT`/`-`, guillemets `""`, parenthèses, `site:`, `filetype:`, `intitle:`, `inurl:`), avec 1 bloc de code d'exemple d'équation normalisée.
  - **S3 (L79-107)** : *Qualification des Sources & Détection Mathématique des Signaux Faibles* (grille pondérée sur 5 axes : Autorité 30 %, Neutralité 25 %, Traçabilité 20 %, Croisement 15 %, Fraîcheur 10 % ; seuils `FIABLE` $\ge 80$, `A_CONFIRMER` $50\text{–}79$, `NON_FIABLE` $<50$ ; distinction Tendance lourde / Signal faible / Bruit de fond avec formule d'accélération $\frac{T_4 - T_3}{T_3}$) + boîte `danger` (L104-106) sur le biais de confirmation.
- **Audit QCM Ch.2 (L148-236, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 4/8 (50 %) strict, 6/8 (75 %) ex-aequo** (`Q2`: 64c vs 46c, `Q5`: 94c vs 74c, `Q6`: 110c vs 95c, `Q8`: 24c vs 20c).
- **Flashcards Ch.2 (L238-276)** : 6 cartes pertinentes.

#### Chapitre 3 — *Outils & Protocoles d'Acquisition : Mécanismes Push/Pull, RSS & Déduplication* (`server/content/b3-veille/chapitre3.js`, 271 lignes, `free: false`, `lockLabel` manquant)
- **Structure & Contenu** :
  - **S1 (L26-54)** : *Mécanismes Push vs Pull & Formats de Syndication (RSS 2.0 / Atom)* (Polling HTTP, en-têtes `ETag` et `If-Modified-Since` renvoyant `304 Not Modified`, WebSub/Webhooks, structure XML `<rss><channel><item><title><link><pubDate><guid>`).
  - **S2 (L56-76)** : *Nettoyage des URLs & Déduplication par Similarité de Jaccard* (3 extraits de code : suppression des paramètres `utm_source`, `utm_medium`, `utm_campaign`, `fbclid`, `gclid` en conservant les paramètres métier ; calcul de l'indice de Jaccard $J(A,B) = \frac{|A \cap B|}{|A \cup B|}$ avec seuil de doublon à $0{,}60$).
  - **S3 (L78-99)** : *Ordonnancement de Collecte & Régulation de Débit (Rate Limiting)* (calcul de charge horaire $\sum N_i \times f_i$, code HTTP `429 Too Many Requests`, Exponential Backoff) + boîte `tip` (L96-98) sur `robots.txt` et le User-Agent.
- **Audit QCM Ch.3 (L140-228, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 4/8 (50 %) strict** (`Q1`: 25c vs 23c, `Q3`: 61c vs 41c, `Q5`: 26c vs 20c, `Q8`: 118c vs 89c).
- **Flashcards Ch.3 (L230-268)** : 6 cartes.

#### Chapitre 4 — *Traitement, Qualification de l'Information, Indexation TF-IDF & Filtrage Algorithmique* (`server/content/b3-veille/chapitre4.js`, 269 lignes, `free: false`, `lockLabel` manquant)
- **Structure & Contenu** :
  - **S1 (L26-47)** : *Prétraitement Textuel NLP : Tokenisation, Normalisation & Stopwords* (découpage lexical, passage en minuscules, retrait des mots vides français/anglais, lemmatisation/stemming).
  - **S2 (L49-73)** : *Modèle Vectoriel & Pondération TF-IDF* (formules $\text{TF}(t,d) = \frac{\text{occurrences}(t,d)}{\text{total\_mots}(d)}$, $\text{IDF}(t) = \ln\left(\frac{N+1}{\text{DF}(t)+1}\right)+1$, et $\text{TF-IDF}(t,d) = \text{TF} \times \text{IDF}$).
  - **S3 (L75-97)** : *Classification Probabiliste Naive Bayes pour le Filtrage Anti-Bruit* (calcul du score proportionnel $P(C) \times \prod P(w_i \mid C)$ ou en effectifs non normalisés pour classer une alerte en `PERTINENT` vs `BRUIT`).
- **Audit QCM Ch.4 (L138-226, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 8/8 (100 %) strict !** Toutes les bonnes réponses du chapitre sont systématiquement l'option la plus longue (`Q1`: 101c vs 75c, `Q2`: 99c vs 83c, `Q3`: 30c vs 17c, `Q4`: 52c vs 39c, `Q5`: 119c vs 95c, `Q6`: 69c vs 46c, `Q7`: 68c vs 54c, `Q8`: 86c vs 73c). Un étudiant obtient 8/8 sans lire les questions.
- **Flashcards Ch.4 (L228-266)** : 6 cartes.

#### Chapitre 5 — *Analyse Prospective, Échelle TRL 1 à 9 & Modèle Gartner Hype Cycle* (`server/content/b3-veille/chapitre5.js`, 288 lignes, `free: false`, `lockLabel` manquant)
- **Structure & Contenu** :
  - **S1 (L26-57)** : *L'Échelle de Maturité Technologique TRL (Technology Readiness Level)* (détail des 9 niveaux NASA / Horizon Europe regroupés en 3 macro-phases : Recherche amont TRL 1–3, Développement technologique TRL 4–6, Industrialisation et déploiement TRL 7–9).
  - **S2 (L59-85)** : *La Courbe de Maturité Gartner Hype Cycle* (les 5 phases : *Innovation Trigger*, *Peak of Inflated Expectations*, *Trough of Disillusionment*, *Slope of Enlightenment*, *Plateau of Productivity*, et règles de décision d'investissement).
  - **S3 (L87-116)** : *Matrice Croisée SWOT / PESTEL & Innovations de Rupture* (les 6 axes Politique, Économique, Sociologique, Technologique, Écologique, Légal) + boîte `danger` (L113-115) sur le dilemme de l'innovateur de Clayton Christensen (*Sustaining* vs *Disruptive Innovation*).
- **Audit QCM Ch.5 (L157-245, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 2/8 (25 %) strict, 3/8 (37,5 %) ex-aequo** (`Q4`: 116c vs 87c, `Q7`: 112c vs 83c). C'est le seul chapitre bien équilibré du cours.
- **Flashcards Ch.5 (L247-285)** : 6 cartes.

#### Chapitre 6 — *Restitution Stratégique, Tech Radar ThoughtWorks & Workflow Kanban* (`server/content/b3-veille/chapitre6.js`, 322 lignes, `free: false`, `lockLabel` manquant)
- **Structure & Contenu** :
  - **S1 (L26-55)** : *Typologie et Conception des Livrables de Veille Stratégique* (Pyramide inversée / BLUF, 4 formats : *Flash Note* d'alerte critique temps réel, *Curated Digest* hebdomadaire limité à 3–5 faits, *Dossier de Synthèse Prospective*, *Dashboard Dynamique*).
  - **S2 (L57-85)** : *Cartographie et Arbitrage : Le Tech Radar ThoughtWorks* (4 quadrants : *Techniques*, *Tools*, *Platforms*, *Languages & Frameworks* ; 4 anneaux : `ADOPT` = 100 pts, `TRIAL` = 75 pts, `ASSESS` = 50 pts, `HOLD` = 25 pts).
  - **S3 (L87-132)** : *Organisation Agile d'une Cellule de Veille & Cadre Éthico-Juridique* (workflow Kanban `Collecte → Analyse → Validation → Diffusion`, calcul du Lead Time et identification du goulot d'étranglement ; droit d'auteur, exception de courte citation art. L122-5 CPI, secret des affaires, RGPD et directive NIS 2).
- **Audit QCM Ch.6 (L191-279, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 8/8 (100 %) strict !** Comme au Ch.4, 100 % des bonnes réponses sont les plus longues (`Q1`: 103c vs 79c, `Q2`: 85c vs 68c, `Q3`: 54c vs 42c, `Q4`: 86c vs 64c, `Q5`: 10c vs 9c, `Q6`: 82c vs 56c, `Q7`: 89c vs 70c, `Q8`: 103c vs 71c).
- **Flashcards Ch.6 (L281-319)** : 6 cartes.

### 3.2 Pages Transversales (`accueil.js`, `cartes-formules.js`, `examens-exercices.js`)
- **`server/content/b3-veille/pages/accueil.js` (185 lignes)** :
  - L35 : Bouton `Laboratoire de Veille Interactif` pointant vers `atelier.html`.
  - L106 : Promesse trompeuse dans le sommaire : *« Expérimentez librement vos scripts de parsing RSS, calcul de TF-IDF et modélisation TRL dans l'atelier d'étude de cas »*.
  - L138-175 (`atelier.html`) : Configure un `<div class="lab" data-lab data-language="analyse" ...>` qui ne permet d'exécuter aucun script RSS ou TF-IDF.
- **`server/content/b3-veille/pages/cartes-formules.js` (147 lignes)** : Récapitule proprement les 36 flashcards et un mémento des formules clés ($\text{ROI}$, $\text{BCR}$, score de fiabilité, accélération des signaux faibles, Jaccard, $\text{TF-IDF}$, Naive Bayes, Tech Radar, Lead Time Kanban).
- **`server/content/b3-veille/pages/examens-exercices.js` (210 lignes)** : Contient 2 sujets d'examens blancs complets et bien construits (Épreuve 1 : Contrôle Continu 1h30 sur Cadrage AFNOR, Équations Booléennes & Déduplication RSS ; Épreuve 2 : Examen Terminal 2h00 sur Pipeline TF-IDF, Maturité TRL/Gartner & Tech Radar), avec barèmes sur 20 et corrigés détaillés.

---
