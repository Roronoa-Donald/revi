# Audit du cours : b1-admin-windows — Administration Windows (B1) — Audit de la Progression Pédagogique
> **Navigation Cours `b1-admin-windows`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT

### Chaîne pédagogique chapitre par chapitre
1. **Ch. 1 — Administration système : bases et outils Windows** *(Accès libre)* : Définition, 3 types (poste/serveur/réseau), 3 qualités (rigueur, bon sens, technicité), 5 tâches, 4 outils natifs.
2. **Ch. 2 — Windows Server 2012 : historique, éditions et installation** : Lignée Windows/NT/Server, 4 éditions (Foundation, Essential, Standard, Datacenter), prérequis matériels, GUI vs Server Core, sessions `machine\user`, `DOMAINE\user`, `user@domaine`.
3. **Ch. 3 — Configuration initiale d’un serveur Windows** : Gestionnaire de serveur (Dashboard, Serveur local, Outils, Notifications), pare-feu (3 profils + `netsh` / `Set-NetFirewallProfile`), renommage (`netdom`), IP statique (`Get-NetAdapter` + `New-NetIPAddress` + `Set-DnsClientServerAddress`), activation, RDP.
4. **Ch. 4 — Introduction à Active Directory et annuaire AD DS** : Rôle de l’annuaire, objets et UO, arbre (noms contigus), forêt (arbres indépendants), composants (schéma, catalogue global, réplication).
5. **Ch. 5 — Installation du rôle AD DS et promotion du contrôleur de domaine** : Installation du rôle + fonctionnalités (`Install-WindowsFeature`), promotion (`Install-ADDSForest`), choix forêt/domaine racine, niveaux fonctionnels, DNS, NetBIOS, chemins `NTDS.dit`/`SYSVOL`, mot de passe DSRM.
6. **Ch. 6 — Gestion des Unités d’Organisation, comptes utilisateurs et groupes** : Console `dsa.msc`, création/déplacement d’UO, création de comptes (UPN + SAM, options mot de passe, horaires, postes autorisés), `New-ADUser` / `Get-ADUser`, groupes (Sécurité vs Distribution, étendue Globale), jonction d’un client au domaine.

### Diagnostic de progression
- **Points positifs** : Progression linéaire excellente et fidèle au cours en présentiel : Fondamentaux admin → Installation OS serveur → Configuration réseau/nommage de base → Concepts logiques AD → Promotion DC → Exploitation (UO, comptes, groupes, jonction). Aucun saut conceptuel majeur entre chapitres 1→2→3 et 4→5→6.
- **Ruptures et asymétries relevées** :
  - **Rupture Ch. 3 → Ch. 5 sur le DNS et l’adressage IPv4** : Le Ch. 3 demande de fixer le DNS avec `Set-DnsClientServerAddress -ServerAddresses ("192.168.1.2")` sans expliquer pourquoi un futur contrôleur de domaine doit pointer vers lui-même (`127.0.0.1` ou son IP fixe), ce qui n’est mentionné qu’en Ch. 5 et en exercice (`aw-c6-e3` Q5).
  - **Trou pédagogique sur PowerShell** : Le Ch. 1 (`chapitres-1-3.js:116`) liste PowerShell comme outil d’administration, mais aucun chapitre n’enseigne la syntaxe PowerShell (`Verbe-Nom`, `-Paramètre`, backtick `` ` `` de continuation de ligne utilisé sans explication en Ch. 3 `chapitre3.html:126` et Ch. 5 `chapitres-4-6.js:281`).
  - **Trou pédagogique en Ch. 6 sur les étendues de groupes et profils** : Le support brut (`Chap. 3.pptx` slide 30) présente les 3 étendues de groupes (`Domaine local`, `Globale`, `Universelle`), alors que Ch. 6 (`chapitres-4-6.js:422`) ne présente que `Globale` et laisse les 2 autres dans l’ombre tout en testant `globale` en QCM et exercice. De même, le *profil itinérant* est évalué dans `aw-c6-e3` Q6 sans avoir été expliqué en détail en section de cours.
  - **Rupture transversale avec `atelier.html` et `exercices/exercices.html`** : Un étudiant B1 suivant la progression suggérée (`sommaire.html:45` : *« atelier pour manipuler librement »*) tombe sur des scripts Bash Linux inconnus du cursus Administration Windows (`read -r`, `declare -A`, `case "$edition"`) et incompatibles avec le moteur `analyse` de la plateforme.

---
