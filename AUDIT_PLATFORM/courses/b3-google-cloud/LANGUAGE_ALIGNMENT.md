# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-google-cloud` — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-google-cloud`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 5: LANGUAGE_ALIGNMENT

### Matrice d'alignement Langage & Environnement

| Dimension | Ce qui est enseigné / promis | Ce qui est configuré dans le produit | Constat d'alignement |
|---|---|---|---|
| **Langage / Outil enseigné dans le cours** | Commandes CLI **`gcloud`** (`gcloud auth login`, `gcloud config set project`, `gcloud config configurations activate`, `gcloud compute instances create`, `gcloud storage ls`), expressions IAM CEL et manifestes **Terraform HCL**. | La page d'accueil ([accueil.js:35](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/pages/accueil.js#L35)) promet un bouton **`Bac à sable CLI gcloud & Études de Cas`** et `atelier.html` (`L149`) affiche **`Atelier de Code — Bac à Sable Google Cloud`**. | **RUPTURE (`LANG-C17-02`)** : Le cours enseigne `gcloud` et Terraform, mais l'atelier intitulé « Atelier de Code — Bac à Sable Google Cloud » n'interprète ni `gcloud` ni HCL. |
| **Langage évalué dans les 18 exercices** | `b3-google-cloud.js:42` : `18 exercices interactifs de code de manière méthodique` ; `accueil.js:41` : `18 Exercices de code exécutables` ; `examens-exercices.js:203` : `18 exercices de code lab`. | `"language": "analyse"` sur les **18/18 exercices** ([server/exercises/b3-google-cloud.js](file:///home/rd/Desktop/proba/server/exercises/b3-google-cloud.js)). Seules 3 questions sur l'ensemble des 18 exercices demandent d'écrire une commande CLI (`gcloud config configurations activate prod-norvelia` dans `gcp3-c1-e3` Q6 ; `terraform plan` et `terraform apply` dans `gcp3-c6-e3` Q1-Q2). | **PROMESSE MENSONGÈRE (`LANG-C17-02`)** : Il s'agit de 18 études de cas textuelles (`analyse`) et non d'exercices de code exécutables. |
| **Configuration Monaco Editor & Runtime** | `atelier.html` injecte `data-stdin="gcloud compute instances list\ngcloud iam service-accounts list\ngcloud storage buckets list"` ([accueil.js:158](file:///home/rd/Desktop/proba/server/content/b3-google-cloud/pages/accueil.js#L158)). | `data-language="analyse"` partout. Le moteur `runner.js` vérifie uniquement des paires `[Question N]` / `[Cas N]` par correspondance de chaînes. | **FAUX `data-stdin` CLI** : Les 3 commandes `gcloud` injectées dans `data-stdin` de `atelier.html` ne sont jamais lues ni exécutées. |

---
