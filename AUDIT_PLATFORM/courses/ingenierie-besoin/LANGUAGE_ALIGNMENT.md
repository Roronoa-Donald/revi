# Audit du cours : `ingenierie-besoin` — Ingénierie du besoin (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `ingenierie-besoin`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Fichier / Composant | Langage promis / affiché | Langage réel exécuté | Rupture constatée |
| :--- | :--- | :--- | :--- |
| `server/content/ingenierie-besoin/pages.js:27` | *« exercices Python exécutables »* | `analyse` | **Oui** (métadonnées HTML erronées sur les 6 chapitres) |
| `server/content/ingenierie-besoin/pages/accueil.js:40,90,110` | *« trois exercices interactifs de manière méthodique »* / *« exercices Python interactifs »* | `analyse` | **Oui** (remplacement textuel cassé + meta description Python) |
| `ingenierie-besoin/atelier.html` (`accueil.js:122-162`) | *« Atelier pratique Python / Analyse d’Exigences »*, *« relié au moteur d’exécution Python »* | `data-language="analyse"`, starter `# Grille d’analyse libre` | **Critique** : l'interface promet Python et affiche un exemple d'entrée/sortie JSON WSJF qui ne correspond pas du tout au starter `# Grille d'analyse libre` ! |
| `ingenierie-besoin/exercices/exercices.html` (`examens-exercices.js:148-161`) | *« 18 ateliers de programmation Python »* + ancien catalogue (RACI, Yamane...) | 18 exercices `analyse` (dont 15 études de cas) | **Critique** : annonce du Python et cite des exercices qui ont été remplacés (vérificateur RACI, calculateur Yamane). |
| Exercices `ib2-c1-e3`, `ib2-c4-e2`, `ib2-c5-e3` | Indices Python (`json.dumps`, listes/dicts Python) | `analyse` (`[Cas 1..3]`) | **Critique** : un script Python soumis dans l'éditeur échoue systématiquement. |

---
