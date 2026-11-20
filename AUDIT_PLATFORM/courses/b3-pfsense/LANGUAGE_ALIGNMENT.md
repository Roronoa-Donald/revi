# Audit Pédagogique, Exercices et Alignement : `b3-pfsense` (pfSense & Routage B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-pfsense`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 5. LANGUAGE_ALIGNMENT
- **Contradiction frontale entre `accueil.js`, les chapitres, les indices et le runner** :
  1. **Page d'accueil (`server/content/b3-pfsense/pages/accueil.js`)** :
     - Ligne 41 : affiche `18 Exercices de code exécutables`.
     - Ligne 65 : affiche `<h3>18 Ateliers Pratiques Python</h3>` (« Résolvez 18 problèmes d'ingénierie pfSense : calculateur de sous-réseaux CIDR, convertisseur de règles pf.conf, moteur d'évaluation First-Match... »).
  2. **Objectifs des chapitres (`server/content/b3-pfsense/chapitre2.js` à `chapitre6.js`)** :
     - `chapitre2.js:22` : *« concevoir et résoudre des grilles d’analyse simulant des moteurs de résolution d’Aliases... »* (corrigé en « grilles d'analyse »).
  3. **Exécuteur réel (`server/exercises/b3-pfsense/*.js` et `b3-pfsense/atelier.html`)** :
     - Déclaré en `language: 'analyse'` (comparaison statique de texte par blocs `[Cas N]`).
  4. **Indices (`hints`) des exercices** :
     - Restés en **Python** (`set()`, `dict`, tuples, `ip in net`, boucles), y compris une phrase corrompue par remplacement regex dans `pf3-c5-e3` (*« Utiliser la notation CIDR du réseau et la notation CIDR du réseau »*).
- **Diagnostic** : Soit ce cours assume des exercices de script d'automatisation réseau en Python (mais il faut alors le moteur `python`), soit il utilise le mode `analyse` pour faire écrire de vraies directives `pf.conf` ou répondre à des questions d'architecture `[Question N]` comme dans `b3-reseau-lan`, mais l'état hybride actuel (promesse Python + indices Python + grille statique `[Cas N]` `KEY=VALUE`) est incohérent.

---
