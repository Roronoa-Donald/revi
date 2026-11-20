# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-veille` — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-veille`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 4: EXERCISES_AUDIT

### 4.1 Évaluation Globale des 18 Exercices (`server/exercises/b3-veille.js`)
- **Exécution technique** : **18/18 solutions passent (`PASS`)**, **0/18 starter vide ne passe**.
- **Format** : **18/18 au format `[Question N]`** (de 5 à 6 questions par exercice), avec `language: "analyse"`.
- **Contextualisation** : Excellente variété de cas métiers français réalistes (Fromagerie du Val, Mairie de Saint-Rémy, Banque Sud Crédit, Startup AgriSense, Banque Filia, Bureau d'études Bois & Habitat, Compagnie TransAéro, Portail Villes & Mobilités, Association Aurevie, Équipementier LumenOptic, Laboratoire Galiena, Constructeur Astra Mobil, Mutuelle Prévia, Coopérative Prairies & Montagnes, Agglomération Grand Lac, La Dépêche du Matin, Éditions Boréal).
- **Tolérance des tests (`expected`)** : Chaque test accepte plusieurs variantes séparées par `||` (avec ou sans unité, majuscules/minuscules, virgule ou point décimal, ex. `"1,29||1.29"`, `"85||85 points"`).
- **Défaut relevé (`EX-C16-01`)** : Dans `vt3-c4-e2` (TF-IDF), la Question 1 demande de calculer $\text{IDF}(\text{verre}) = \ln((3+1)/(2+1)) + 1 = \ln(4/3) + 1 \approx 1{,}29$. Un humain sans calculatrice scientifique ne connaît pas $\ln(4/3) \approx 0{,}28768$, bien que la formule soit aidée par les indices.

### 4.2 Tableau Exhaustif des 18 Exercices

| ID | Ch. | Niv. | Titre | Langage | Format | Contexte & Clarté | Faisabilité humaine & Pertinence B3 | Test Solution | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| `vt3-c1-e1` | 1 | `n1` | Les brèves du lundi de la fromagerie du Val | `analyse` | `[Question 1..6]` | Clair, 5 brèves de presse à classer | Très faisable, bonne appropriation AFNOR | PASS (6/6) | **CONFORME** |
| `vt3-c1-e2` | 1 | `n2` | Le score de maturité des dispositifs de veille de la mairie de Saint-Rémy | `analyse` | `[Question 1..6]` | Clair, grille Push/Pull + fréquence + alertes | Sommes et moyenne simples ($85, 45, 100 \rightarrow 77$) | PASS (6/6) | **CONFORME** |
| `vt3-c1-e3` | 1 | `n3` | Le retour sur investissement des cellules de veille de la banque Sud Crédit | `analyse` | `[Question 1..6]` | Clair, tableau financier 2 cellules | Calculs exacts ($\text{ROI}=100\%$, $90\%$, $\text{BCR}=1{,}90$) | PASS (6/6) | **CONFORME** |
| `vt3-c2-e1` | 2 | `n1` | La requête booléenne du veilleur de la startup AgriSense | `analyse` | `[Question 1..6]` | Très progressif (fragments Q1–Q5 puis assemblage Q6) | Très pertinent pour le sourcing OSINT/Dorks | PASS (6/6) | **CONFORME** |
| `vt3-c2-e2` | 2 | `n2` | La fiabilité des sources de la chargée de veille juridique de la banque Filia | `analyse` | `[Question 1..6]` | Clair, grille pondérée 5 critères | Calculs entiers propres ($490/5=98$, $185/5=37$) | PASS (6/6) | **CONFORME** |
| `vt3-c2-e3` | 2 | `n3` | Le signal faible du bureau d'études Bois & Habitat | `analyse` | `[Question 1..6]` | Clair, séries trimestrielles T1–T4 | Accélération $(16-8)/8 = +100\%$, bonne logique métier | PASS (6/6) | **CONFORME** |
| `vt3-c3-e1` | 3 | `n1` | Le flux RSS de la compagnie aérienne TransAéro | `analyse` | `[Question 1..5]` | Extrait XML RSS 2.0 réaliste à 3 `<item>` | Repérage de `guid`, `pubDate` et mode `PUSH` | PASS (5/5) | **CONFORME** |
| `vt3-c3-e2` | 3 | `n2` | Le dédoublonnage du portail Villes & Mobilités | `analyse` | `[Question 1..6]` | Clair, 3 titres + 1 URL avec `utm_source` | Jaccard $6/9=0{,}67$ et $3/14=0{,}21$, nettoyage URL | PASS (6/6) | **CONFORME** |
| `vt3-c3-e3` | 3 | `n3` | Le plan de collecte du robot de l'association Aurevie | `analyse` | `[Question 1..6]` | Clair, 3 groupes de flux avec fréquences | Calcul de pic horaire ($60+20+10=90 \le 100$, puis $150$) | PASS (6/6) | **CONFORME** |
| `vt3-c4-e1` | 4 | `n1` | L'index de recherche du service communication de la mairie | `analyse` | `[Question 1..5]` | Phrase de 13 mots + liste de stopwords | Tokenisation et filtrage manuels aisés | PASS (5/5) | **CONFORME** |
| `vt3-c4-e2` | 4 | `n2` | Le classement des notices de brevets par TF-IDF | `analyse` | `[Question 1..6]` | Corpus de 3 notices ($N=3$), 2 termes | Exige $\ln(4/3)+1 \approx 1{,}29$ (calculatrice requise pour Q1) | PASS (6/6) | **PARTIEL** (`EX-C16-01`) |
| `vt3-c4-e3` | 4 | `n3` | Le filtre anti-bruit de la cellule de veille du laboratoire Galiena | `analyse` | `[Question 1..6]` | 40 alertes (24 pertinentes, 16 bruits) | Multiplications entières ($24 \times 12 \times 3 = 864$ vs $768$) | PASS (6/6) | **CONFORME** |
| `vt3-c5-e1` | 5 | `n1` | La feuille de route TRL du constructeur Astra Mobil | `analyse` | `[Question 1..6]` | 4 technologies automobiles avec leur TRL | Lecture et classification macro-phases TRL | PASS (6/6) | **CONFORME** |
| `vt3-c5-e2` | 5 | `n2` | Le cycle du hype des technologies de la mutuelle Prévia | `analyse` | `[Question 1..6]` | 5 technologies notées sur intérêt et adoption | Arbre de décision vers les 5 phases Gartner | PASS (6/6) | **CONFORME** |
| `vt3-c5-e3` | 5 | `n3` | La lecture PESTEL de la coopérative Prairies & Montagnes | `analyse` | `[Question 1..6]` | 6 facteurs macro-environnementaux | Classification PESTEL et décompte opportunités/menaces | PASS (6/6) | **CONFORME** |
| `vt3-c6-e1` | 6 | `n1` | Le digest hebdomadaire de la communauté d'agglomération Grand Lac | `analyse` | `[Question 1..6]` | 4 brèves (CERT-FR, blog, préfecture, INSEE) | Choix Flash Note vs Digest et pyramide inversée | PASS (6/6) | **CONFORME** |
| `vt3-c6-e2` | 6 | `n2` | Le radar technologique du groupe de presse La Dépêche du Matin | `analyse` | `[Question 1..6]` | 5 technos sur les 4 quadrants / 4 anneaux | Moyenne $(75+100+50+25+100)/5 = 70$, gain $+5$ | PASS (6/6) | **CONFORME** |
| `vt3-c6-e3` | 6 | `n3` | Le tableau Kanban de la cellule de veille de la maison d'édition Boréal | `analyse` | `[Question 1..6]` | 5 dossiers sur 4 colonnes Kanban | Lead time, détection du goulot Analyse (30 h) | PASS (6/6) | **CONFORME** |

---
