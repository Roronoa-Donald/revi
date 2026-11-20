# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `b3-document-technique` (Élaboration de Document Technique B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-document-technique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT

- **18 exercices en format `analyse` (`[Cas N]`) : `18/18 PASS`** (`server/exercises/b3-document-technique/chapitre1.js` à `chapitre6.js`).
- **Défaut majeur — Aucun exercice de rédaction documentaire : 18 simulations manuelles d'algorithmes de parsing Python !**
  - Initialement conçus comme des scripts Python de traitement de chaînes, les 18 exercices ont été convertis en grilles `[Cas N]` sans changer la tâche sous-jacente :
    - Dans `dt3-c1-e3` (*Évaluateur d'adéquation du registre lexical*), l'étudiant doit nettoyer manuellement la ponctuation d'une phrase, compter 13 mots au total, repérer 5 mots appartenant à une liste de 17 mots-clés (`token`, `json`, `endpoint`, `api`, `tls`), calculer $5/13 = 38,5\%$ et écrire :
      `LEXICAL_DIAGNOSTIC: CIBLE=GRAND_PUBLIC -> JARGON=5/13 (38.5%) | VERDICT=INADAPTE_TROP_TECHNIQUE (VULGARISATION_REQUISE)` !
    - Dans `dt3-c6-e1` (*Calculateur de longueur moyenne de phrase*), l'étudiant doit compter à la main les **43 mots** d'une phrase dans `# Données : READABILITY_INPUT texte=...`, diviser par le nombre de phrases et écrire :
      `READABILITY_METRIC: MOTS=43 PHRASES=1 -> ASL=43.0 mots/phrase | VERDICT=TROP_COMPLEXE_PHRASES_TROP_LONGUES (SCINDER_REQUIS)` !
    - Dans `dt3-c5-e3` (*Générateur d'arborescence de navigation MkDocs*), au lieu d'écrire une vraie section YAML `nav:` de `mkdocs.yml`, l'étudiant doit trier alphabétiquement 4 noms de fichiers et produire un format inventé :
      `NAV_OUTPUT: - Exploitation: [alertes.md, backup.md, monitoring.md, runbook.md] (TOTAL=4)`.
  - Même les indices (`hints`) donnent encore des consignes de manipulation de chaînes Python : *"Nettoyez le texte en remplaçant la ponctuation par des espaces, découpez-le en mots"* (`dt3-c1-e3`), *"Pour chaque titre, comptez les dièses initiaux pour obtenir son niveau, et retenez le niveau précédent pour comparer"* (`dt3-c5-e1`).

---
