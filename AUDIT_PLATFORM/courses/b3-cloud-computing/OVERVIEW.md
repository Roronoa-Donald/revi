# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-cloud-computing` (Cloud Computing B3)
> **Navigation Cours `b3-cloud-computing`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-cloud-computing` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **24/48 (50 % strict)**, **30/48 (62.5 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **55** tests (`[Cas N]` : 18, `[Question N]` : 0, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## 1. OVERVIEW

| Champ | Valeur vérifiée | Preuve / Fichier |
|---|---|---|
| **Slug / Niveau** | `b3-cloud-computing` / Bachelor 3 (`b3`) | `server/courses.js`, `server/content/b3-cloud-computing.js:18-19` |
| **Titre affiché** | *Cloud Computing B3 — Modèles NIST, Hyperscalers, Virtualisation, Green IT, Souveraineté & FinOps* | `server/content/b3-cloud-computing.js:31` |
| **Gabarit / Pages HTML** | Kit généré (`scripts/course-kit.js`), 13 pages HTML générées (`index`, `sommaire`, `atelier`, 6 chapitres, `cartes`, `formules`, `examens`, `exercices`) | `b3-cloud-computing/*.html`, `b3-cloud-computing/chapitres/*.html` |
| **Volume de cours** | 6 chapitres, 19 sections (`4+3+3+3+3+3`), 36 objectifs (6/ch), 24 pièges (4/ch), 36 items checklist (6/ch), 18 bandes `mastery` (3/ch) | `server/content/b3-cloud-computing/chapitre1.js` à `chapitre6.js` |
| **Évaluations intégrées** | 48 questions QCM (8/chapitre, distribution `[2,2,2,2]`), 36 flashcards (6/chapitre), 4 sujets d'examen | `server/content/b3-cloud-computing/chapitre*.js`, `pages/examens-exercices.js` |
| **Biais de longueur QCM** | **24/48 (50,0 %)** strictement les plus longues ; **30/48 (62,5 %)** avec ex-aequo (pic à **6/8 = 75 % strict** au Ch. 2) | `server/content/b3-cloud-computing/chapitre2.js` |
| **Catalogue d'exercices** | 18 exercices (`cc3-c1-e1` à `cc3-c6-e3`), langage déclaré `analyse` (format `[Cas N]` + `# Données :`) | `server/exercises/b3-cloud-computing/chapitre1.js` à `chapitre6.js` |
| **Exécution des solutions** | **18/18 PASS** via le runner `analyse` (`0/18` starter vide passe) | `server/exercises/b3-cloud-computing/*.js` |
| **Support brut mappé** | 1 PDF : `COURS CLOUD COMPUTING CDPS ITB3.pdf` (1 022 114 octets, 36 pages, *« Les fondamentaux du Cloud Computing »*) | `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Cloud_computer/COURS CLOUD COMPUTING CDPS ITB3.pdf` |

**Verdict synthétique** : Le cours `b3-cloud-computing` suit fidèlement le plan en 6 chapitres du support original `COURS CLOUD COMPUTING CDPS ITB3.pdf` tout en modernisant avec pertinence des références datées de 2011–2012. Toutefois, l'audit met en évidence **quatre problèmes significatifs** :
1. **Omission de deux pans entiers du support PDF original** : les **6 solutions Open Source de Cloud IaaS** (Eucalyptus, OpenNebula, Nimbus, OpenStack, CloudStack, OpenQRM — Ch. I §IV, p. 11–14 du PDF) et les **normes d'interopérabilité Cloud** (Open Cloud Consortium, DMTF/OVF, SNIA/CDMI, IEEE P2301/P2302 — Ch. V, p. 32–34 du PDF) ont été remplacées par du CSPM S3 et du FinOps sans conserver les standards d'interopérabilité étudiés en cours.
2. **Conversion mécanique Python $\rightarrow$ `analyse` (`[Cas N]`) laissant des consignes de programmation et des calculs flottants manuels** : les 18 exercices demandent de produire à la main des chaînes formatées au caractère près (`SLA: MODE=SERIE -> DISPONIBILITE=99.8401% | INDISPONIBILITE=840.62 min/an`), avec des reliquats d'énoncés Python (*« Le script enregistre d'abord une série d'endpoints »*, *« Stocker le tableau sous forme d'un dictionnaire indexé par catégorie »*).
3. **Avertissements méta-juridiques absurdes dans 3 exercices (`cc3-c1-e3`, `cc3-c3-e3`, `cc3-c5-e3`)** : des clauses de déni artificielles (*« Appliquer une classification fictive sans inférer une isolation réelle »*, *« Conformité toujours NON_EVALUEE »*) dénaturent l'objectif pédagogique.
4. **Biais de longueur QCM de 50,0 % strict (62,5 % ex-aequo)**.

---


---

## 7. CONSTATS_PROVISOIRES

- **`PED-C13-05` (Moyen — Couverture support PDF)** : Omission dans `b3-cloud-computing` de deux parties explicites du support `COURS CLOUD COMPUTING CDPS ITB3.pdf` : les **6 solutions Open Source de Cloud IaaS** (Eucalyptus, OpenNebula, Nimbus, OpenStack, CloudStack, OpenQRM — Ch. I §IV, p. 11–14) et les **normes techniques d'interopérabilité Cloud** (DMTF/OVF, SNIA/CDMI, Open Cloud Consortium, IEEE P2301/P2302 — Ch. V, p. 32–34).
- **`PED-C13-06` (Majeur — QCM Biais de longueur)** : Biais de longueur global de **50,0 % strict (24/48)** et **62,5 % ex-aequo (30/48)**, atteignant **75 % strict (6/8) et 87,5 % ex-aequo (7/8)** au Chapitre 2, et 62,5 % strict (5/8) aux Chapitres 4 et 5.
- **`EX-C13-03` (Majeur — Conversion Python $\rightarrow$ `[Cas N]` incomplète et punitive)** : Les 18 exercices `analyse` (`cc3-c1-e1` à `cc3-c6-e3`) imposent de saisir manuellement des lignes de logs machine avec calculs flottants à 4 décimales (`DISPONIBILITE=99.8401% | INDISPONIBILITE=840.62 min/an` dans `cc3-c2-e2`), contiennent encore des consignes de code Python dans leurs énoncés/indices (`"Stocker le tableau sous forme d'un dictionnaire"` dans `cc3-c2-e1:29`, `"Le script enregistre d'abord une série d'endpoints"` dans `cc3-c2-e3:93`), et dénaturent 3 exercices (`cc3-c1-e3`, `cc3-c3-e3`, `cc3-c5-e3`) par des clauses méta-juridiques (`CONFORMITE=NON_EVALUEE`).
- **`LANG-C13-01` (Mineur — Reliquat `data-stdin` dans `atelier.html`)** : `b3-cloud-computing/atelier.html:68` (`server/content/b3-cloud-computing/pages/accueil.js`) conserve un attribut `data-stdin` inopérant avec `data-language="analyse"`.
