# Audit du cours : b1-robotique — Club de Robotique — programmer, simuler, contrôler (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-robotique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

| # | Chapitre | Thème central | Transition vers le suivant | Rupture / Anomalie constatée |
|---|----------|---------------|----------------------------|------------------------------|
| 1 | `Premier contact : un programme, une carte` (`free: true`) | Structure séquentielle, `setup`/`loop`, entrées/sorties, calculs entiers, formatage `f-string` | Prépare les variables et le moniteur série pour répéter des actions au Ch 2. | Mélange Arduino (`setup`/`loop`) et pseudo-Python corrompu (`donnees_capteur`, `l’extraction des champs`) sans jamais faire exécuter un programme. |
| 2 | `Boucles et temporisations` | Boucle `for _ in range(k)`, comptage conditionnel, cadence multi-états (feu tricolore), pluriels | Introduit les itérations nécessaires pour parcourir des séries ou tests au Ch 3. | Reste uniquement sur du déroulé sur papier (`analyse`) sans notion de temporisation matérielle réelle (`delay` / `time.sleep`). |
| 3 | `Conditions et fonctions` | Fonctions booléennes (`EstPair`), comptage 2 branches, primalité ($\sqrt{x}$), seuils stricts | Prépare la logique de test avant les algorithmes sur tableaux du Ch 4. | **Rupture thématique** : le test de primalité jusqu’à $\sqrt{x}$ (`rb-c3-e2`) est de l’algorithmique mathématique générale absente des 3 PDF sources de robotique. |
| 4 | `Tableaux et algorithmes` | Tri à bulles, comptage de comparaisons, enregistrements/dictionnaires (`min`/`max`), recherche dichotomique | Passe abruptement aux portes logiques au Ch 5 sans transition matérielle. | **Saut conceptuel et rupture de niveau** : enchaîne `donnees_actionneur` + `l’extraction des champs` (syntaxe cassée) avec la recherche dichotomique (`rb-c4-e3`), absente des PDF bruts. |
| 5 | `Portes logiques et chiffrement` | Portes AND/OR/NOT/NAND/XOR, additionneur complet (`S`, `Cout`), chiffre de César | Prépare… très artificiellement les capteurs/7-segments du Ch 6. | **Rupture thématique** : associer logique combinatoire (`S`, `Cout`, portes) et chiffre de César dans le même chapitre provient d’une juxtaposition brute de deux parties de `seance_tp_club_robotique_v2.pdf`, sans multiplexeur ni bascule SR. |
| 6 | `Capteurs, seuils et régulation` | Table d’afficheur 7 segments, classification 3 états par seuils, format `:g`, bilan `min`/moyenne entière | Fin du cours (devrait mener aux projets d’examen/exercices). | **Rupture vers `pages.js`** : l’apprenant passe d’une simple moyenne entière et table 7-segments à un dossier d’examen sur $P = C\omega$, MGD 2-DOF, PID Ziegler-Nichols et AMDEC (`exercices/exercices.html`, `simulateur-examen.html`). |

---
