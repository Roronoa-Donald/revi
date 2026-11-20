# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-hacking` — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-hacking`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 5: LANGUAGE_ALIGNMENT

### Matrice d'alignement Langage & Environnement

| Dimension | Ce qui est enseigné / promis | Ce qui est configuré dans le produit | Constat d'alignement |
|---|---|---|---|
| **Langage / Outil enseigné dans le cours** | Commandes d'audit et outils offensifs (**`nmap`**, **`dig axfr`**, **`find / -perm -4000`**, **`sudo -l`**, **`ssh -L/-R/-D`**, payloads SQL/XSS/LFI, règles YARA/Sigma). | `atelier.html` s'intitule **`Atelier de Code Interactif — Hacking Éthique & Pentest B3`** (`accueil.js:161`) et sa meta-description (`L181`) promet une **`Console interactive Python 3 pour concevoir et tester des scripts de sécurité offensive, audit de vulnérabilités et parsing réseau`**. | **RUPTURE CRITIQUE (`LANG-C17-03`)** : Ni Python 3 ni Bash/Nmap ne sont disponibles dans l'atelier, qui est un simple éditeur de texte `data-language="analyse"`. |
| **Langage évalué dans les 18 exercices** | `b3-hacking.js:42` : `18 exercices interactifs de code de manière méthodique` ; `accueil.js:41` : `18 Exercices de code exécutables` ; `examens-exercices.js:219` : `Répertoire des 18 exercices de code`. | `"language": "analyse"` sur les **18/18 exercices** ([server/exercises/b3-hacking.js](file:///home/rd/Desktop/proba/server/exercises/b3-hacking.js)). | **PROMESSE MENSONGÈRE (`LANG-C17-03`)** : Aucun code n'est exécuté dans les 18 exercices. |
| **Configuration Monaco Editor & Runtime** | `atelier.html` injecte `data-stdin="CVSS_CALC AV=N AC=L PR=N UI=N C=H I=H A=H"` ([accueil.js:169](file:///home/rd/Desktop/proba/server/content/b3-hacking/pages/accueil.js#L169)) et `chapitres/formules.html` mentionne Bash. | `data-language="analyse"` dans `atelier.html` et dans les 6 chapitres. | **VESTIGE DE MIGRATION PYTHON → ANALYSE** : Le `data-stdin="CVSS_CALC..."` et la meta-description Python 3 de `atelier.html` sont des vestiges d'une version antérieure où l'étudiant codait un calculateur CVSS en Python. |

---
