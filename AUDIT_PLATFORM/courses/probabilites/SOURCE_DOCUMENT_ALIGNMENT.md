# Audit du cours : probabilites — Probabilités B2 (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `probabilites`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

- **Supports originaux disponibles** :
  - `probabilites/cours/Prépa_Cours_Probabilites.pdf` (et `.docx`) — Dr AGBOKOU K. Fomestein.
  - `probabilites/cours/Prépa_Cours_VADiscretes-1.pdf` (et `Prepa_Cours_VADiscretes-1.docx`).
  - `probabilites/cours/Prépa_Cours_VAContinues.pdf` (et `Prepa_Cours_VAContinues.docx`).
  - `probabilites/exos/TD_1.pdf`, `TD_1-1.pdf` à `TD_1-6.pdf` (25 exercices).
  - `epreuves/Recueil_Epreuves_2024_2025.pdf` (pp. 1–3 : `PROBABILITES`, 8 exercices) et son doublon OCR `proba_archives_raw/old_exam/deepseek_json_20260221_7a0a51.json` (docs `1 (1).jpeg`, `1 (3).jpeg`).
- **Comparaison directe (Supports officiels vs Plateforme)** :
  1. **`Prépa_Cours_Probabilites.pdf` → Ch1 & Ch2** : le PDF enseigne en profondeur **les arbres pondérés conditionnels**, les **tableaux d’effectifs à double entrée** et la **formule des probabilités totales** ($P(A)=P_B(A)P(B)+P_{\bar B}(A)P(\bar B)$), qui servent directement dans **5 exercices sur 8** de l’épreuve officielle 2024/2025 (Ex 2 IUT de Digne, Ex 5 dépistage $M_1/M_2$, Ex 6 alcooltest, Ex 7 options $A_1/A_2/A_3$, Ex 8 Joconde / Bayes !). **La plateforme omet totalement la formule des probabilités totales, la formule de Bayes et les tableaux de contingence**, rendant l’étudiant incapable de traiter l’épreuve réelle B2 à l’aide du seul cours en ligne !
  2. **`Prépa_Cours_VADiscretes-1.pdf` → Ch3 & Ch4** : le PDF contient tout un chapitre II sur les **couples de variables aléatoires $(X, Y)$**, lois marginales, indépendance des VA et loi de $X+Y$ / $X-Y$ (repris en `TD_1-4.pdf` Ex 18 et `TD_1-5.pdf` Ex 21). **Ce pan entier est absent de `chapitre3.js` et `chapitre4.js`.** (Notons à l’inverse que la plateforme évite les coquilles du PDF original « 1964 » pour 1654 et « Bernouilli »).
  3. **`Prépa_Cours_VAContinues.pdf` → Ch5** : le PDF enseigne l’intégrale de densité, le calcul intégral d’espérance/variance ($E(X)=\int_{-\infty}^{+\infty} xf(x)dx$, $V(X)=\int (x-E)^2 f(x)dx$, repris dans `TD_1-6.pdf` Ex 24), la table de la loi normale $\Pi$ et les **opérations sur lois normales** ($aX+b \sim \mathcal{N}(am+b, |a|\sigma)$, $X \pm Y \sim \mathcal{N}(m\pm m', \sqrt{\sigma^2+\sigma'^2})$). La plateforme supprime le calcul intégral d’espérance/variance et les opérations sur lois normales, mais introduit en revanche la **loi uniforme** et la **loi exponentielle** absentes du PDF source.
  4. **Chapitre 6 (`chapitre6.js`)** : Markov, Bienaymé-Tchebychev, LGN et TCL sont absents des 3 PDF de cours et des 7 TD (`TD_1*.pdf`), ainsi que de l’épreuve 2024/2025 ; ils enrichissent pertinemment le niveau B2 mais restent hors corpus d’origine.
  5. **Hygiène du dossier servi** : les PDF/DOCX sources (`cours/`, `exos/`), `robots.txt`, `sitemap.xml` et `update_chapters.py` résident encore directement dans `/home/rd/Desktop/proba/probabilites/`.

---
