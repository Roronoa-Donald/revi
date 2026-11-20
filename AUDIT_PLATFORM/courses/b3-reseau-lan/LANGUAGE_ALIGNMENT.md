# Audit Pédagogique, Exercices et Alignement : `b3-reseau-lan` (Réseau LAN Avancé B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-reseau-lan`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 5. LANGUAGE_ALIGNMENT
- **Moteur d'exécution** : `language: 'analyse'` sur les 18 exercices et sur `b3-reseau-lan/atelier.html`.
- **Contradictions et fuites Python résiduelles** :
  1. **Page d'accueil (`server/content/b3-reseau-lan/pages/accueil.js`)** :
     - Ligne 41 : annonce `18 Exercices de code exécutables`.
     - Ligne 65 : annonce `<h3>18 Ateliers Pratiques Python</h3>` (« Résolvez 18 problèmes d'ingénierie réseau : élection du Root Bridge STP, hachage EtherChannel LACP, basculement HSRP/VRRP, algorithme SPF OSPF... »).
  2. **Objectifs des chapitres 1 à 6 (`server/content/b3-reseau-lan/chapitre1.js:22`, `chapitre2.js:22`, etc.)** :
     - Promettent de « concevoir et résoudre des grilles d’analyse simulant l’élection du Root Bridge... », mais les 4 exercices `[Cas N]` non convertis en `[Question N]` ont gardé des **indices de code Python** (`tuple (total_prio, mac_norm)` dans `lan3-c1-e1`, `max(1, ref_bw // bw)` avec opérateur Python `//` dans `lan3-c4-e1` et jusque dans l'énoncé `b3-reseau-lan.js:471`).

---
