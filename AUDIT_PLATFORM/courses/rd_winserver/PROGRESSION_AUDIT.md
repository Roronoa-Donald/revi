# Audit du cours : rd_winserver — Windows Server B2 (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `rd_winserver`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

- **Cohérence prérequis et niveau B2** :
  - Aucune entrée `COURSE_PREREQS` pour `rd_winserver` dans `scripts/course-kit.js`.
  - Le cours démarre par la sauvegarde (Ch1), puis haute disponibilité (Ch2), clustering (Ch3), maintenance (Ch4), avant d’enchaîner en Ch5 sur un bloc dense **GPO avancées / réplication AD KCC / 5 rôles FSMO / Hyper-V / VMware ESXi** puis en Ch6 sur **`wbadmin` / VSS / FSRM / WSUS / Event Viewer / Snapshots VM / vMotion / Veeam**.
  - **Rupture thématique B1 → B2** : L’installation et les concepts fondamentaux Windows Server et Active Directory (AD DS, comptes, OU, rôles de base) couverts en `b1-admin-windows` ne sont pas rappelés avant de plonger dans les filtres WMI/Loopback Processing, le KCC intra/inter-sites, le placement du Infrastructure Master hors Catalogue Global ou la restauration autoritative DSRM via `ntdsutil` (`chapitre5.js:36-64`, `chapitre6.js:34-43`). À l’inverse, les chapitres 1 à 4 et la seconde moitié des chapitres 5 et 6 restent purement conceptuels et souvent généralistes (VMware Workstation, VirtualBox, Zabbix/Nagios), sans aucune commande Windows Server pratiquée.
- **Sauts de complexité et rupture leçon → exercices** :
  - Dès `ws2-c1-e1`, l’étudiant doit écrire en PowerShell une boucle `for ($i = 0; $i -lt $n; $i++)`, initialiser un accumulateur `$total = 0`, utiliser `+=` et concaténer avec `Write-Output ("total : " + $total + " Go")`.
  - Dès `ws2-c1-e2`, il doit combiner `-ge`, `-and`, `-eq` dans un `if / else`.
  - En Ch2 et Ch3 (`ws2-c2-e2`, `ws2-c3-e3`), il doit connaître `[int]([math]::Floor(...))` et le modulo `%`.
  - En Ch4 et Ch5 (`ws2-c4-e3`, `ws2-c5-e2`), il doit maîtriser `switch (...) { ... default { ... } }`.
  - Or **aucune de ces constructions PowerShell** (`for`, `if/elseif`, `switch`, `[math]::Floor`, `%`, `-ge`, `-gt`, `-le`, `-eq`, `-ne`, `-and`, `-or`) **n’est enseignée dans les 6 chapitres ni dans le mémo `formules.html`**.
- **Hétérogénéité interne Ch1–4 vs Ch5–6** :
  - Les chapitres 1–4 comptent 8 QCM et 6 flashcards chacun et suivent fidèlement 3 des 4 PPTX sources ; les chapitres 5 et 6 ont été alourdis en tête par de longs pavés techniques AD/Windows Server (10 QCM, 8 flashcards), créant un contraste brutal de densité entre les quatre premiers chapitres très vulgarisés et les deux derniers saturés d’acronymes (WQL, LSDOU, RID Pool, DSRM, BMR, WEF).

---
