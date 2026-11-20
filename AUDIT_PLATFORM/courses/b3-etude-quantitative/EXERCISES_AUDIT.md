# Audit du cours : `b3-etude-quantitative` — Étude Quantitative & Qualitative B3 (B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-etude-quantitative`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/b3-etude-quantitative/chapitre1.js` à `chapitre6.js`)

| ID | Ch. | Niv. | Langage | Titre | Format | Tests | Exécution Solution | Starter vide | Anomalies détectées |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| `eq3-c1-e1` | 1 | `n1` | `analyse` | Le cadrage du mémoire de Nadia sur l'absentéisme | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS (6 questions à réponse courte très claires) |
| `eq3-c1-e2` | 1 | `n2` | `analyse` | Le design mixte de l'étude DevOps chez CloudHarbor | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS |
| `eq3-c1-e3` | 1 | `n3` | `analyse` | L'audit de maturité DevOps du groupe Vitalis | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | Starter indique *« la question 4 attend un nombre »* alors que Q4 attend `abductif` et Q6 un nombre (`65`) |
| `eq3-c2-e1` | 2 | `n1` | `analyse` | Le baromètre annuel de la ville de Sainte-Rose | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS |
| `eq3-c2-e2` | 2 | `n2` | `analyse` | Échantillonnage stratifié proportionnel | `[Cas N]` | 6 | PASS (6/6) | Rejeté (0/6) | **VESTIGE `[Cas N]`** : exige 5 lignes multi-colonnes `STRATIFICATION: ... -> n_sonde=...` au caractère près |
| `eq3-c2-e3` | 2 | `n3` | `analyse` | Contrôleur de conformité des quotas | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | **VESTIGE `[Cas N]`** : format rigide `AUDIT_QUOTAS: ... -> TOTAL_OBS=... \| ECART_MAX=...` |
| `eq3-c3-e1` | 3 | `n1` | `analyse` | Le questionnaire de l'application de covoiturage MobiliX | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS |
| `eq3-c3-e2` | 3 | `n2` | `analyse` | Les questions piégées de l'enquête du portail de Porte-Verte | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS |
| `eq3-c3-e3` | 3 | `n3` | `analyse` | La mesure de la satisfaction du support de Logilane | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS |
| `eq3-c4-e1` | 4 | `n1` | `analyse` | Le guide d'entretien de Yasmine sur la migration Kubernetes | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS |
| `eq3-c4-e2` | 4 | `n2` | `analyse` | Le focus group sur l'outil collaboratif TeamSphere | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS |
| `eq3-c4-e3` | 4 | `n3` | `analyse` | Grille d’observation comportementale et accord inter-observateurs | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | **VESTIGE `[Cas N]`** : format rigide `ACCORD_OBSERVATEURS: S2 -> ACCORDS=8/10 (80.0%) \| PE=58.0% \| KAPPA=0.524` |
| `eq3-c5-e1` | 5 | `n1` | `analyse` | Les temps de chargement de la boutique Alizéa | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS |
| `eq3-c5-e2` | 5 | `n2` | `analyse` | Formation sécurité et charte des mots de passe : le Chi-deux chez Orion SI | `[Question N]` | 7 | PASS (7/7) | Rejeté (0/7) | RAS (excellent guidage en 7 étapes du test $\chi^2$) |
| `eq3-c5-e3` | 5 | `n3` | `analyse` | Expérience et résolution d'incidents au Noc de TéliaNet | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS |
| `eq3-c6-e1` | 6 | `n1` | `analyse` | Le codage des entretiens de Thomas sur le télétravail | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | RAS |
| `eq3-c6-e2` | 6 | `n2` | `analyse` | Les co-occurrences du corpus de l'ONG DigitalSahel | `[Question N]` | 6 | PASS (6/6) | Rejeté (0/6) | Starter indique *« la question 4 à deux décimales »* (Q4=`0,25`), clair et cohérent |
| `eq3-c6-e3` | 6 | `n3` | `analyse` | La structure du mémoire de Sarah pour Vertex Advisory | `[Question N]` | 7 | PASS (7/7) | Rejeté (0/7) | RAS |

### Analyse de la rupture de format sur `eq3-c2-e2`, `eq3-c2-e3` et `eq3-c4-e3`
- Alors que 15 des 18 exercices utilisent le format ergonomique `[Question 1 — ...]` avec tolérance orthographique (`||` dans `expected`, ex: `75||75 %`, `chi-deux||khi-deux||chi2`), les 3 exercices `eq3-c2-e2` (`chapitre2.js:66`), `eq3-c2-e3` (`chapitre2.js:122`) et `eq3-c4-e3` (`chapitre4.js:123`) n'ont pas été convertis au format `[Question N]`.
- En particulier, `eq3-c2-e2` impose de rédiger pour 6 cas successifs un bloc multi-lignes indenté de deux espaces exactement comme :
  ```text
  STRATIFICATION: CampusTech (N_TOTAL=1000, n_CIBLE=150)
    - INFO: N_pop=600 (W=60.0%) -> n_sonde=90 (60.0%)
    - RESEAUX: N_pop=300 (W=30.0%) -> n_sonde=45 (30.0%)
    - CYBER: N_pop=100 (W=10.0%) -> n_sonde=15 (10.0%)
  ```
  ainsi que l'algorithme d'allocation sous contraintes de planchers minimaux et de plus forts restes (Cas 2, 3, 4), très fastidieux et piégeux en saisie manuelle.
- Par ailleurs, dans `eq3-c1-e3` (`server/exercises/b3-etude-quantitative/chapitre1.js:146`), le commentaire du starter indique `# Répondez par des termes courts du cours ; la question 4 attend un nombre.` alors que la Question 4 demande le *Mode de raisonnement* (`abductif`) et c'est la Question 6 qui attend un nombre (`65`).

---
