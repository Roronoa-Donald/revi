# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-cloud-aws` — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-cloud-aws`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 5: LANGUAGE_ALIGNMENT

### Matrice d'alignement Langage & Environnement

| Dimension | Ce qui est enseigné / promis | Ce qui est configuré dans le produit | Constat d'alignement |
|---|---|---|---|
| **Langage / Outil enseigné dans le cours** | Politiques **IAM JSON**, commandes **AWS CLI v2** (`aws s3 ls`, `aws ec2 describe-instances`, `aws sts get-caller-identity`), templates **CloudFormation YAML/JSON** et **AWS CDK**. | `b3-cloud-aws.js:42` annonce honnêtement `18 études de cas pratiques et méthodologiques`, et `atelier.html` (`accueil.js:163`) s'intitule `Atelier d’analyse — Services Cloud AWS`. | **Partiellement assaini**, mais `accueil.js:35` promet encore un bouton **`Bac à sable AWS CLI & Études de Cas`**. |
| **Langage évalué dans les 18 exercices** | `accueil.js:41` : **`18 Exercices de code exécutables`** ; `examens-exercices.js:190` : **`Catalogue des 18 Ateliers de Code Interactifs`** ; `examens-exercices.js:203` : **`Inventaire des 18 ateliers de code interactifs Python 3 du cours Services Cloud AWS B3`**. | `"language": "analyse"` sur les **18/18 exercices** (`server/exercises/b3-cloud-aws/chapitre1.js` à `chapitre6.js`). | **PROMESSES RÉSIDUELLES FAUSSES (`LANG-C17-04`)** : Il n'y a ni code exécutable ni Python 3 dans ce cours. |
| **Configuration Monaco Editor & Runtime** | `atelier.html` et les 6 chapitres chargent l'éditeur Monaco avec une grille `[Question N]` (et `[Cas N]` pour `aws3-c4-e1`). | `data-language="analyse"` partout. `runner.js` valide les réponses par comparaison de texte normalisé. | **Cohérent côté widget `atelier.html`**, mais en contradiction avec les libellés « Exercices de code exécutables » et « Python 3 » laissés dans `index.html` et `exercices.html`. |

---
