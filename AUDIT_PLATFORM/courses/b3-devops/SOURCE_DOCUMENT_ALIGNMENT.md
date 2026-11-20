# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-devops` (DevOps B3) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-devops`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## 6. SOURCE_DOCUMENT_ALIGNMENT

- **Inspection du fichier brut `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Devops/CC_Devops.docx` (456 468 octets)** :
  - L'extraction XML (`word/document.xml`, 12 188 caractères) révèle l'en-tête suivant :
    ```
    20/01/2026
    NOM : KODAH | PRENOM : Alexia Rolande | NIVEAU : B3_ASI
    Contrôle Continu Devops
    ```
  - **Il ne s'agit PAS d'un support de cours magistral**, mais de la copie d'examen (Contrôle Continu) d'une étudiante de B3_ASI répondant à 4 questions :
    1. *Description du schéma (Processus de développement en cascade : Analyse, Conception, Implémentation, Test, Exploitation et boucles de vérification)* ;
    2. *Pourquoi a-t-on besoin du DevOps ?* (5 problèmes du modèle traditionnel : lenteur, silos, qualité, déploiements risqués, manque de feedback ; origines 2007–2013 Patrick Debois / DevOpsDays Gand 2009 / *The Phoenix Project* 2013 ; influences Lean Toyota, Agile, IaC) ;
    3. *Les 6 étapes du workflow Docker* (1. Code source $\rightarrow$ 2. Dockerfile $\rightarrow$ 3. Build et système de couches/cache $\rightarrow$ 4. Image immuable $\rightarrow$ 5. Push vers registre $\rightarrow$ 6. Run conteneur) ;
    4. *Comparaison architecturale Virtualisation (Hyperviseur + OS complet par VM) vs Conteneurisation (Container Runtime + noyau de l'OS hôte partagé)*.
- **Conséquence sur le cours `b3-devops`** :
  - Le cours `b3-devops` couvre intégralement les 4 sujets présents dans `CC_Devops.docx` (aux Chapitres 1 et 3), et complète les 4 autres chapitres (Ch. 2 CI/GitFlow/SemVer, Ch. 4 CD Blue-Green/Canary, Ch. 5 DORA/MTBF/MTTR, Ch. 6 SRE/SLO/Prometheus) à partir des ouvrages standards (*The Phoenix Project*, *Accelerate*, *Google SRE*).
  - **En revanche, citer `"le cours CC_Devops.docx"` comme source officielle dans `server/content/b3-devops.js:35` et `pages/accueil.js` est une erreur de provenance documentaire** : une copie d'étudiante ne doit pas être présentée comme une source académique officielle.

---
