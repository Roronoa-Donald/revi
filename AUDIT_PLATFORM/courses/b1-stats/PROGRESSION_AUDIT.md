# Audit du cours : b1-stats — Statistique descriptive — décrire une population (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-stats`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Architecture générale** : Progression classique de statistique descriptive univariée puis bivariée sur 6 chapitres :
  1. **Ch.1** — Terminologie (`population`, `individu`, `caractère`, `modalité`), typologie des variables, séries brutes/ordonnées, mise en classes.
  2. **Ch.2** — Tableaux statistiques, effectifs $n_i$, fréquences $f_i$, pourcentages, ECC, ECD.
  3. **Ch.3** — Tendance centrale : moyenne simple, moyenne pondérée / par centres de classes, médiane & quartiles (règle $r = (n+1)p$), mode.
  4. **Ch.4** — Dispersion : étendue, écart interquartile $EI = Q_3 - Q_1$, variance (division par $N$), formule de König, écart-type $\sigma$, coefficient de variation $CV$, puis *Labo Python appliqué*.
  5. **Ch.5** — Représentations graphiques (bâtons/barres, secteurs, histogramme + densité à amplitudes inégales, boîte à moustaches et barrières de Tukey), puis *Labo Python appliqué*.
  6. **Ch.6** — Série double, point moyen, covariance, corrélation linéaire $r$, droite des moindres carrés ($a = \operatorname{cov}(X,Y)/V(X)$, $b = \bar{y} - a\bar{x}$), puis *Labo Python appliqué*.
- **Ruptures et sauts dans la progression** :
  - **Rupture complète de format et de niveau entre `st-c2-e1`/`st-c2-e3` et `st-c2-e2` + Ch.3–6** : les 5 exercices réécrits (`st-c1-e1`, `st-c1-e2`, `st-c1-e3`, `st-c2-e1`, `st-c2-e3`) proposent de véritables situations B1 contextualisées (magasin de sport, trajet, recrutement, location de vélos, standard SAV) avec `[Question N]` et exemples résolus complets. Brutalement, `st-c2-e2` puis tous les exercices des chapitres 3 à 6 (`st-c3-e1` à `st-c6-e3`) basculent dans d'anciens exercices algorithmiques secs à données anonymes (`# Données : 5 / 1 / 2 / 2 / 3 / 3`) issus d'un atelier Python disparu.
  - **Rupture linguistique Python vs calcul manuel** : le cours ne comporte **aucun module d'initiation à Python**, mais les Ch.4, Ch.5 et Ch.6 insèrent des encarts *Labo Python appliqué* (`statistics`, `zip`, compréhensions, formatage `%`), l'accueil promet des *exercices Python exécutés dans la page*, et plusieurs indices d'exercices renvoient à des fonctions Python (`f"{valeur:.2f}"`, `int()`, `math`, `quantile(valeurs, p)`).
  - **Saut dans le *Projet intégrateur*** (`server/content/b1-stats/pages.js:557-568`) : évoque le *coefficient de détermination $R^2 = r^2$* (absent des 6 chapitres) et annonce une analyse sur jeu de données réel sans fournir ni données ni questions.
  - **Renvois cassés dans tous les chapitres** : les barèmes de maîtrise des 6 chapitres (`chapitres-1-3.js:184, 344, 519`, `chapitres-4-6.js:183, 359, 545`) enjoignent à l'apprenant de *« Refaire les exercices de niveau X de l'atelier du chapitre Y »*, alors que `atelier.html` ne contient aucune banque graduée par niveau, seulement une *Zone libre* unique non corrigée (`pages.js:154-184`).

---
