# Audit du cours : b1-admin-windows — Administration Windows (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-admin-windows`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Administration système : bases et outils Windows ([chapitre1.html](file:///home/rd/Desktop/proba/b1-admin-windows/chapitres/chapitre1.html), [chapitres-1-3.js:19-197](file:///home/rd/Desktop/proba/server/content/b1-admin-windows/chapitres-1-3.js#L19-L197))
- **A. Intro / Situation** : Bonne contextualisation sur le parc hétérogène d’une entreprise (postes, serveur, switchs) et définition claire de l’administration système.
- **B. Explication** :
  - *Erreur de cohérence interne* (`chapitres-1-3.js:110-117,165` → `chapitre1.html:145-147,462`) : Le §3 annonce et la checklist répète **« les quatre outils d’administration de Windows »** (`chapitre1.html:462`), mais la liste en énumère **5** (`Gestionnaire des tâches`, `Gestionnaire de l’ordinateur`, `Analyseur de performance`, `Observateur d’événements`, `PowerShell`), en omettant le `Gestionnaire de sécurité` du support PDF (slide 8) alors même que `Observateur d’événements` est déjà un sous-composant du `Gestionnaire de l’ordinateur` et que [formules.html:83](file:///home/rd/Desktop/proba/b1-admin-windows/chapitres/formules.html#L83) conserve encore `Gestionnaire de securite` !
  - *Coquille grammaticale* (`chapitres-1-3.js:164` → `chapitre1.html:461`) : `« Je distinguez les trois qualités »` (mélange 1re/2e personne).
- **C. Exemples** : Tableau net des 3 périmètres (poste, serveurs, réseau) et des 5 familles de tâches.
- **D. Mémorisation** : Mnémotechnique R-B-T (Rigueur, Bon sens, Technicité), résumé, 8 notions clés, 5 flashcards.
- **E. Vérification / QCM** : 8 questions pertinentes ; la QCM sur l’Observateur d’événements (`chapitres-1-3.js:136`, `chapitre1.html:393`) confirme explicitement qu’il se trouve *« dans le Gestionnaire de l’ordinateur »*, contredisant sa séparation au même niveau que les 4 outils principaux à la ligne 147.

### Chapitre 2 — Windows Server 2012 : historique, éditions et installation ([chapitre2.html](file:///home/rd/Desktop/proba/b1-admin-windows/chapitres/chapitre2.html), [chapitres-1-3.js:200-370](file:///home/rd/Desktop/proba/server/content/b1-admin-windows/chapitres-1-3.js#L200-L370))
- **A. Intro / Situation** : Encadré d’actualité EOL (`chapitres-1-3.js:219-220`, `chapitre2.html:82-84`) pertinent pour isoler les TP de 2012 R2, mais son titre `« & Équivalence Server 2022 / 2025 »` est mensonger : aucune table ni explication d’équivalence avec Windows Server 2022 ou 2025 n’est donnée dans le texte (seulement un renvoi générique vers la doc Microsoft).
- **B. Explication** : Chronologie 1985 → NT → 2003 → 2022 fidèle au support. Tableau comparatif des 4 éditions très lisible. Distinction GUI / Core claire avec mention de `Uninstall-WindowsFeature` et `DISM.EXE` (ajout utile non textualisé dans le PDF brut). Distinction SAM (`SRV-LOCAL\admin`) vs AD (`DOMAINE\user`, `user@domaine.local`) très pédagogique.
- **C. Exemples** : Exemples concrets sur `cdp.local\iziti` et `iziti@cdp.local`.
- **D. Mémorisation** : Mnémotechnique F-E-S-D et 5 flashcards bien calibrées.
- **E. Vérification / QCM** : 8 questions couvrant éditions, Core/GUI, RAM min/rec (2 Go / 8 Go), disque (60 Go), formes de session. Cohérence totale avec le texte.

### Chapitre 3 — Configuration initiale d’un serveur Windows ([chapitre3.html](file:///home/rd/Desktop/proba/b1-admin-windows/chapitres/chapitre3.html), [chapitres-1-3.js:375-556](file:///home/rd/Desktop/proba/server/content/b1-admin-windows/chapitres-1-3.js#L375-L556))
- **A. Intro / Situation** : Cas concret d’un serveur fraîchement installé dont l’IP dynamique et le pare-feu bloquent le partage réseau.
- **B. Explication** :
  - Gestionnaire de serveur bien découpé (4 zones).
  - Pare-feu : 3 profils + commandes `netsh advfirewall` et PowerShell `Set-NetFirewallProfile`.
  - Renommage (`netdom renamecomputer`) et IP statique (`Get-NetAdapter`, `New-NetIPAddress`, `Remove-NetIPAddress`, `Set-DnsClientServerAddress`, `-PolicyStore PersistentStore`).
  - *Déficit de préparation PowerShell* : L’exemple `New-NetIPAddress` (`chapitre3.html:126`) utilise l’opérateur de continuation backtick `` ` `` et la syntaxe PowerShell de paramètres nommés sans aucune note expliquant comment lire ou adapter la commande (notamment `-InterfaceIndex` ou `-DefaultGateway`).
- **C. Exemples** : Commandes réelles illustrées avec IP/préfixe/passerelle/DNS.
- **D. Mémorisation** : Mnémotechnique des 5 chantiers (Pare-feu, Nom, IP, Activation, Accès distant), 8 notions, 5 flashcards.
- **E. Vérification / QCM** : 8 questions exactes sur `ifIndex`, `PersistentStore`, profils pare-feu, groupe de serveurs.

### Chapitre 4 — Introduction à Active Directory et annuaire AD DS ([chapitre4.html](file:///home/rd/Desktop/proba/b1-admin-windows/chapitres/chapitre4.html), [chapitres-4-6.js:18-174](file:///home/rd/Desktop/proba/server/content/b1-admin-windows/chapitres-4-6.js#L18-L174))
- **A. Intro / Situation** : Problème d’administration non centralisée à 300 postes -> motivation directe de l’annuaire.
- **B. Explication** : Définition des objets, attributs, UO, domaines, arbres (noms contigus), forêts (arbres indépendants), schéma, catalogue global, réplication multimaître.
- **C. Exemples** : Schéma arborescent `cdp.org` / `it.cdp.org` / `fr.cdp.org` repris du support avec mise en évidence de la contiguïté DNS.
- **D. Mémorisation** : Mnémotechnique O-U-D-A-F claire et efficace.
- **E. Vérification / QCM** : 8 questions solides testant les relations d’approbation bidirectionnelles, le catalogue global et la contiguïté des noms.

### Chapitre 5 — Installation du rôle AD DS et promotion du contrôleur de domaine ([chapitre5.html](file:///home/rd/Desktop/proba/b1-admin-windows/chapitres/chapitre5.js), [chapitres-4-6.js:176-346](file:///home/rd/Desktop/proba/server/content/b1-admin-windows/chapitres-4-6.js#L176-L346))
- **A. Intro / Situation** : Transition claire de l’annuaire théorique vers l’installation pratique sur serveur.
- **B. Explication** : Séparation stricte des 2 temps : installation des binaires (`Install-WindowsFeature AD-Domain-Services -IncludeManagementTools`) puis promotion (`Install-ADDSForest`), explication de chaque écran de l’assistant (3 scénarios, niveaux fonctionnels, DNS, NetBIOS, `NTDS` / `SYSVOL` dans `C:\Windows`, DSRM).
- **C. Exemples** : Bloc PowerShell complet `Install-WindowsFeature` + `Install-ADDSForest` avec tous ses paramètres clés.
- **D. Mémorisation** : Résumé net, 8 notions, 5 flashcards fidèles.
- **E. Vérification / QCM** : 8 questions précises (distinction rôle vs promotion, DSRM, niveau fonctionnel, `NTDS.dit`).

### Chapitre 6 — Gestion des Unités d’Organisation, comptes utilisateurs et groupes ([chapitre6.html](file:///home/rd/Desktop/proba/b1-admin-windows/chapitres/chapitre6.html), [chapitres-4-6.js:348-514](file:///home/rd/Desktop/proba/server/content/b1-admin-windows/chapitres-4-6.js#L348-L514))
- **A. Intro / Situation** : Arrivée d’un nouveau salarié (compte, horaires, groupe, poste) — très concrète.
- **B. Explication** :
  - Console `dsa.msc` (`Utilisateurs et ordinateurs Active Directory`), création d’UO, création de comptes (UPN vs SAM, 4 options mot de passe, onglet Compte : horaires d’accès, postes autorisés), cmdlets `New-ADUser` / `Set-ADUser` / `Get-ADUser`.
  - *Omission conceptuelle* : Seule l’étendue `Globale` est expliquée (`chapitres-4-6.js:422`), passant sous silence `Domaine local` et `Universelle` qui figurent dans le support brut (`Chap. 3.pptx` slide 30).
  - *Coquille grammaticale* (`chapitres-4-6.js:483` → `chapitre6.html:435`) : `« Je distinguez les deux formes de session »` (même erreur qu’au Ch. 1).
- **C. Exemples** : Exemples concrets (`iziti@ntic.ci`, `NTIC\iziti`) repris des captures du support.
- **D. Mémorisation** : Mnémotechnique U-C-G-O claire, 5 flashcards.
- **E. Vérification / QCM** : 8 questions correctes sur UPN, `dsa.msc`, sécurité vs distribution, étendue Globale, jonction au domaine et dépendance au DNS.

---
