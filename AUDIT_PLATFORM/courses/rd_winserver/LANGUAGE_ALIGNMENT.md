# Audit du cours : rd_winserver — Windows Server B2 (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `rd_winserver`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Sauvegarde (complète/incrémentielle/différentielle, 3-2-1, PCA/PRA) | Oui (Ch1, `chapitre1.js:34-103`) | Oui | Oui (tableau + encart) | Partiellement (`ws2-c1-e1..e3` calculs/seuils) | Oui (Ch1 QCM 1-8, Exam Q1-2) | PowerShell STDIN / QCM |
| HA, SLA, redondance, failover, supervision | Oui (Ch2, `chapitre2.js:30-92`) | Oui | Oui (tableau SLA corrigé) | Partiellement (`ws2-c2-e1..e3` arithmétique) | Oui (Ch2 QCM 1-8, Exam Q3-4) | PowerShell STDIN / QCM |
| Clustering (5 types, quorum) | Oui (Ch3, `chapitre3.js:30-90`) | Oui | Oui (tableau comparatif) | Partiellement (`ws2-c3-e1..e3` quorum/divmod) | Oui (Ch3 QCM 1-8, Exam Q5) | PowerShell STDIN / QCM |
| Maintenance (préventive/corrective/évolutive, températures) | Oui (Ch4, `chapitre4.js:30-94`) | Oui (table trouée `80-85`) | Oui | Contredite (`ws2-c4-e2` autre barème) | Oui (Ch4 QCM 1-8, Exam Q6) | PowerShell STDIN / QCM |
| **GPO avancées (LSDOU, Enforced, WMI, Loopback)** | Oui (Ch5, `chapitre5.js:34-45`) | Oui (dense) | Oui (cmds statiques) | **NON (0 exercice)** | 1 QCM (Ch5 Q9), 1 carte, **0 Exam** | Non pratiqué |
| **Réplication AD multi-sites (KCC) & 5 FSMO** | Oui (Ch5, `chapitre5.js:48-65`) | Oui (dense) | Oui (cmds statiques) | **NON (0 exercice)** | 1 QCM (Ch5 Q10), 1 carte, **0 Exam** | Non pratiqué |
| **Hyper-V / VMware ESXi / vSwitch / réseaux VM / vCPU** | Oui (Ch5, `chapitre5.js:68-141`) | Oui | Oui | Oui (`ws2-c5-e1..e3` hyperviseur/NAT/vCPU) | Oui (Ch5 Q1-8, Exam Q7-8) | PowerShell STDIN / QCM |
| **`wbadmin`, BMR, DSRM, VSS, FSRM, WSUS, Event Viewer** | Oui (Ch6, `chapitre6.js:34-56`) | Compacte (1 tableau) | Oui (cmds statiques) | **NON (0 exercice)** | 2 QCM (Ch6 Q9-10), 2 cartes, **0 Exam** | Non pratiqué |
| Snapshots / Checkpoints Hyper-V, clones, templates, vMotion, Veeam | Oui (Ch6, `chapitre6.js:59-131`) | Oui | Oui | Oui (`ws2-c6-e1..e3`) | Oui (Ch6 Q1-8, Exam Q9-10) | PowerShell STDIN / QCM |
| **Syntaxe PowerShell requise (`for`, `if/elseif`, `switch`, `[math]::Floor`, `%`, `-and/-or/-ge`)** | **NON** (Ch1 `L31` ne montre que `ReadLine` et `Write-Output`) | **NON** | **NON** | **Oui sur 18/18 exercices et `exercices.html`** | Non évaluée directement | PowerShell (rupture) |

**Explication des ruptures** :
1. **Rupture langage PowerShell** : un seul encart au Ch1 (`L31`, avec `[Console]::ReadLine()`) prétend suffire pour 18 exercices exigeant boucles `for`, conditions composées (`-and`, `-or`), `switch`, modulo `%` et `[math]::Floor` + `[Console]::In.ReadLine()`.
2. **Rupture exécution** : `pwsh` est absent localement et `localRunner` retourne 503 pour `powershell` ; sans Piston/Oanor distant, tout le labo est inopérant.
3. **Rupture contenu → exercices sur Ch5–6** : la moitiéWindows Server entreprise (GPO, FSMO, KCC, `wbadmin`, VSS, FSRM, WSUS) est purement livresque et contournée par les exercices.
4. **Surface KaTeX (`course-kit.js:655-659`)** : aucune collision active détectée hors `<code>`/`<pre>` dans les HTML générés (`katexReport: 0`), les variables `$...` de PowerShell étant contenues dans `<script type="text/plain">` ou `<code>`/`<pre>`.

---
