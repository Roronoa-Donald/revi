# Audit du cours : b1-projet — Projet (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-projet`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Cadrage, 4 fichiers, prérequis Python/Tkinter/PG | Ch. 1 | Oui | Oui | `pr-c1-e1..e3` (`analyse`) | QCM Ch. 1 + Exam 1 Ex. 1 | **Contradiction** : Ch. 1 promet Bash (`version -ge 37`) |
| PostgreSQL `CREATE TABLE`, `Database`, CRUD | Ch. 2 | Oui | Contradictoire (**SQLite `stock.db`** `:85`) | `pr-c2-e1..e3` (`analyse`) | QCM Ch. 2 + Exam 1 Ex. 2–3 | `analyse` texte (aucun SQL/Python exécuté) |
| Interface Tkinter, `grid/pack`, `messagebox`, `ValueError` | Ch. 3 | Oui | Boguée (**pas de `float()` ni `try`** `:155-156`) | `pr-c3-e1..e3` (`analyse`) | QCM Ch. 3 + Exam 1 Ex. 4 | `analyse` texte (`self.conn` ≠ `self.connection`) |
| CRUD complet + mouvements de stock | Ch. 4 | Oui | Oui | `pr-c4-e1..e2` + **`pr-c4-e3` `[Cas N]`** | QCM Ch. 4 + Exam 2 Ex. 1 | `pr-c4-e3` sans sortie d’exemple visible |
| Alertes seuils, valeur stock, maximum, recherche | Ch. 5 | Oui | Mélangée (indices **Bash** `-eq 0`, `-lt seuil`) | **`pr-c5-e1` `[Cas N]`** + `pr-c5-e2..e3` | QCM Ch. 5 + Exam 2 Ex. 2–3 | **Rupture** : Bash cité dans Python/analyse |
| Pannes déploiement, CSV `;`, tableau de bord | Ch. 6 | Oui | Oui | `pr-c6-e1..e3` (`analyse`) | QCM Ch. 6 + Exam 2 Ex. 4 | `analyse` texte |
| **Management projet (WBS, RACI, Gantt, Scrum, EVM)** | **Absent des 6 chapitres** | **Non** | **Non** | **`exercices/exercices.html`** uniquement | Non | Page hors sujet vs cours Python/PG |
| **Monitoring réseau (Nagios, Zabbix, SNMP, ICMP)** | **Absent (0 %)** | **Non** | **Non** | **Non** | **Non** | Support brut officiel `Proje/` ignoré |

---
