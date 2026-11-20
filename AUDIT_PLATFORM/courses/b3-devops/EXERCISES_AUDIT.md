# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-devops` (DevOps B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-devops`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT

- **17 exercices sur 18 excellents au format `[Question N]`** :
  - `do3-c1-e1`, `do3-c1-e3` et tous les exercices des Chapitres 2 à 6 (`do3-c2-e1` à `do3-c6-e3`) utilisent le format `[Question 1 — ...]` à `[Question 5/6 — ...]`, avec un contexte d'entreprise réaliste (*NovaLog*, *MobileBank*, *MétéoLive*, *PayShop*, *VisioTeam*, *Resto'Kit*, *CloudCatalogue*, *Meetup'Pro*, *AssuranceDirecte*, *VenteEnLigne*, *RésaPlus*, *LivraisonExpress*, *SantéConnect*, *Studia*, *VidéoStream*, *FlotteBank*, *GreenMarket*), un exemple résolu de bout en bout et des réponses attendues souples acceptant les variantes (`80||80%||80 %`, `rollback||un rollback||retour arriere`).
- **Anomalie flagrante sur `do3-c1-e2` (`server/exercises/b3-devops/chapitre1.js:57`)** :
  - Seul au milieu des 17 exercices `[Question N]`, l'exercice `do3-c1-e2` (*Barème pédagogique fictif : quatre mesures de livraison*) a été laissé dans l'ancien format `[Cas N]` issu d'un patch de conformité DORA daté du *« 30 octobre 2026 »* !
  - Il oblige l'étudiant à saisir à la main :
    `BAREME_PEDAGOGIQUE: CLASSE=B | DF=0.50 dep/j | LT=8.0h | CFR=10.0% | MTTR=4.0h | CINQUIEME=NON_MESURE`
  - De plus, `do3-c1-e2` porte sur les métriques DORA au **Chapitre 1** (alors que les métriques DORA sont enseignées au **Chapitre 5** et font déjà l'objet de `do3-c5-e1` !), tandis qu'aucun exercice du Chapitre 1 n'évalue le calcul d'efficience de flux VSM ($\text{Flow Efficiency} = \text{Process Time} / \text{Lead Time}$) pourtant enseigné en section 1.4.

---
