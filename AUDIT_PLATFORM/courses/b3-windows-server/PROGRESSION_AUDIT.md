# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-windows-server` — Audit de la Progression Pédagogique
> **Navigation Cours `b3-windows-server`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 2: PROGRESSION_AUDIT

### 2.1 Cohérence de la Progression sur les 6 Chapitres
La progression des 6 chapitres couvre méthodiquement les 3 modules du support officiel tout en les enrichissant :
1. **Ch.1 (Architecture Système, DHCP/DNS & Licences par Cœur)** : Couvre le Module 1 du support (rôles admin, noyau NT Ring 0/Ring 3, Server Core vs Desktop Experience, DHCP DORA/étendues/exclusions/réservations, DNS zones directes/inverses et enregistrements A/CNAME/MX/SRV, modèle de licences par cœur physique Standard vs Datacenter).
2. **Ch.2 (Active Directory AD DS, Rôles FSMO & Gouvernance AGDLP)** : Couvre la première moitié du Module 2 (forêt, arbre, domaine, OU, les 5 rôles FSMO et la distinction transfert vs saisie *seize*, l'imbrication AGDLP/AGUDLP, et l'audit des comptes via les Event IDs 4720, 4726, 4728).
3. **Ch.3 (Stratégies de Groupe GPO, Modèle LSDOU & Gouvernance de Parc)** : Couvre la seconde moitié du Module 2 (architecture GPC dans AD vs GPT dans SYSVOL, ordre d'application LSDOU, arbitrage `Block Inheritance` vs `Enforced`, filtrage de sécurité et requêtes WMI, politiques de mots de passe).
4. **Ch.4 (Services de Fichiers, Permissions NTFS vs SMB & Storage Spaces)** : Approfondit le stockage et les partages (NTFS vs ReFS, croisement Partage SMB × NTFS selon la règle du plus restrictif, hiérarchie DACL : Refus explicite > Autorisation explicite > Refus hérité > Autorisation héritée > Refus implicite, et calcul de capacité utile des pools Storage Spaces Simple, Miroir double, Miroir triple, Parité).
5. **Ch.5 (Virtualisation Hyper-V, Commutateurs Virtuels & Haute Disponibilité)** : Couvre le Module 3 du support (architecture Hyper-V Type 1 Root/Child Partitions & VMBus, VM Gen 1 vs Gen 2, vSwitches Externe/Interne/Privé, mémoire dynamique avec tampon *Memory Buffer*, chaînes de disques différentiels `.vhdx`/`.avhdx` et fusion de checkpoints).
6. **Ch.6 (Administration Avancée PowerShell, Sauvegardes VSS & Clustering WSFC)** : Conclut sur l'automatisation et la résilience (cmdlets AD PowerShell `New-ADUser`, `Add-ADGroupMember`, `Set-ADUser`, PowerShell Remoting WinRM 5985/5986, architecture VSS Requestor/Writer/Provider et dimensionnement de sauvegardes hebdomadaires, calcul de majorité de quorum WSFC $\lfloor N/2 \rfloor + 1$).

### 2.2 Écarts entre Théorie Enseignée et Compétences Évaluées
- **Parfaite correspondance des règles métier** : Toutes les règles numériques et logiques évaluées dans les 18 exercices (`ws3-c1-e1` à `ws3-c6-e3`) sont explicitement enseignées dans les sections correspondantes du cours et rappelées dans les énoncés.
- **Sous-évaluation de la compétence CLI PowerShell au Ch.6** : Alors que le Chapitre 6 enseigne la syntaxe complète des cmdlets Active Directory et de `Invoke-Command`, l'exercice `ws3-c6-e1` donne le script PowerShell déjà écrit dans l'énoncé et demande seulement de recopier le nom nu de la cmdlet ou du paramètre (`New-ADUser`, `Path`, `Enabled`, `Add-ADGroupMember`, `Identity`, `Set-ADUser`). Pour un niveau B3, ne jamais demander d'écrire une seule ligne complète de commande PowerShell est trop passif.

---
