# Audit du cours : b1-admin-windows — Administration Windows (B1) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b1-admin-windows`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion / Compétence | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Rôles & périmètres admin système | Ch. 1 (`chapitres-1-3.js:44-86`) | Oui | Tableau | `aw-c1-e1`, `e2`, `e3` | QCM Ch. 1 + Exam 1 | Français (`analyse`) |
| Outils Windows natifs (`taskmgr`, `compmgmt.msc`, `perfmon`, `eventvwr`) | Ch. 1 (`chapitres-1-3.js:110-117`) | Oui (incohérence 4 vs 5 outils) | Noms commandes | `aw-c1-e3` Q6 | QCM Ch. 1 | Français (`analyse`) + noms `.msc` |
| Éditions & config requise WS 2012 R2 | Ch. 2 (`chapitres-1-3.js:243-294`) | Oui | Tableau + GUI/Core | `aw-c2-e1`, `e2` | QCM Ch. 2 + Exam 1 | Français (`analyse`) |
| Désinstallation GUI (`Uninstall-WindowsFeature`, `DISM.EXE`) | Ch. 2 (`chapitres-1-3.js:301-306`) | Oui (brève) | Bloc commande | Non pratiquée en lab | QCM Ch. 2 (1 item) | PowerShell / DISM |
| Formats session (`SRV\u`, `DOM\u`, `u@dom`) | Ch. 2 (`chapitres-1-3.js:321-334`) | Oui | Exemples `cdp.local` | `aw-c2-e3` | QCM Ch. 2 | Syntaxe Windows / UPN |
| Pare-feu (`netsh advfirewall`, `Set-NetFirewallProfile`) | Ch. 3 (`chapitres-1-3.js:420-439`) | Oui | 2 blocs commande | `aw-c3-e2` | QCM Ch. 3 + Exam 1 | `netsh` + PowerShell |
| Nommage & IP (`netdom`, `Get-NetAdapter`, `New-NetIPAddress`, `Set-DnsClientServerAddress`) | Ch. 3 (`chapitres-1-3.js:445-470`) | Oui (backtick non expliqué) | Bloc commande | `aw-c3-e3` (cassé sur Q3!) | QCM Ch. 3 | `netdom` + PowerShell |
| Annuaire AD DS (UO, domaine, arbre, forêt, schéma, GC) | Ch. 4 (`chapitres-4-6.js:44-112`) | Oui | Arbre `cdp.org` | `aw-c4-e1`, `e2`, `e3` | QCM Ch. 4 + Exam 2 | Français (`analyse`) |
| Promotion DC (`Install-WindowsFeature`, `Install-ADDSForest`, DSRM, `NTDS.dit`) | Ch. 5 (`chapitres-4-6.js:210-290`) | Oui | Bloc PowerShell | `aw-c5-e1`, `e2`, `e3` | QCM Ch. 5 + Exam 2 | PowerShell + Assistant |
| UO, comptes & groupes (`dsa.msc`, `New-ADUser`, `Get-ADUser`, étendues) | Ch. 6 (`chapitres-4-6.js:370-445`) | Partielle (étendue Globale seule) | Exemples + PowerShell | `aw-c6-e1`, `e2`, `e3` | QCM Ch. 6 + Exam 2 | `dsa.msc` + PowerShell |
| **Scripting Bash (`read -r`, `case`, `declare -A`)** | **JAMAIS introduit en cours** | **Non** | **Non** | **`atelier.html` + `exercices.html`** | Non évalué en QCM | **Bash (hors-sujet et non exécutable)** |

### Ruptures de langage identifiées
1. **Rupture majeure `b1-admin-windows.js` / `atelier.html` / `exercices.html` vs le cours et `code-lab.js`** : Le cours enseigne Windows Server (GUI + `cmd`/`netsh`/`netdom` + PowerShell), les chapitres exercent via grilles `analyse` en français, mais la description SEO du cours (`index.html:7`), l’atelier (`atelier.html:78-99`) et tous les exercices supplémentaires (`exercices.html:70-293`) sont restés bloqués dans un ancien moule **Bash**, qui plus est logé dans un composant `data-language="analyse"` qui interdit toute exécution !
2. **Rupture `index.html` (`chrow__pill`) vs `sommaire.html` (`locknote`)** : Sur `index.html:92-133`, tous les chapitres (y compris Ch. 1 pourtant gratuit `free: true`) affichent un cadenas et le libellé `Chapitre`, alors que `sommaire.html:69` affiche `Accès libre` pour le Ch. 1 (`pages.js:29` omet le libellé de gratuité).

---
