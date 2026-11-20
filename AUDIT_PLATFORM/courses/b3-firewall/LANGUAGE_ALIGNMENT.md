# Audit du cours : `b3-firewall` — Firewall & Sécurité Réseau B3 (B3) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-firewall`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Dimension | Attendu Pédagogique (B3 Firewall & Netfilter) | Implémentation actuelle | Verdict |
| :--- | :--- | :--- | :--- |
| **Langage d'exercice** | Soit écriture de vraies commandes `iptables` / `nftables` / scripts d'audit en Python/Bash, soit études de cas `[Question N]` | 18 grilles de texte statiques `analyse` au format `[Cas N]` | **DÉGRADATION PÉDAGOGIQUE** |
| **Cohérence des indices (`hints`)** | Conseils méthodologiques d'analyse réseau | Indices prescrivant d'utiliser `chain.lower()`, `set`, `dictionnaires`, `regex` (`server/exercises/b3-firewall.js:34,238,655,695,736`) | **VESTIGES PYTHON** |
| **Annonces de `examens-exercices.js`** | Vocabulaire aligné sur des grilles d'analyse | `server/content/b3-firewall/pages/examens-exercices.js:158,217` annonce encore *« Exercices de programmation »* / *« 18 exercices de programmation de manière méthodique »* | **INCOHÉRENCE D'INTERFACE** |

---
