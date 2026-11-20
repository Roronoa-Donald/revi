# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-windows-server`
> **Navigation Cours `b3-windows-server`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-windows-server` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **20/48 (41.7 % strict)**, **29/48 (60.4 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **108** tests (`[Cas N]` : 0, `[Question N]` : 18, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## SECTION 1: OVERVIEW

### 1.1 Identité et Architecture du Cours
- **Slug & Dossier** : `b3-windows-server` (`/home/rd/Desktop/proba/b3-windows-server/`)
- **Titre officiel (`server/content/b3-windows-server.js:31`)** : *Windows Server B3 — Architecture Système, Active Directory DS, Modèle AGDLP, Stratégies GPO, Permissions NTFS/SMB, Hyper-V & Clustering Haute Disponibilité*
- **Domaine & Niveau** : Administration système Windows Server 2019/2022/2025, services réseau (DHCP/DNS), Active Directory Domain Services (AD DS), GPO, stockage NTFS/ReFS/Storage Spaces, virtualisation Hyper-V, PowerShell, sauvegardes VSS et Failover Clustering (WSFC) — **Bachelor 3 (B3)**.
- **Prérequis implicites et réels** : Adressage IPv4 / sous-réseaux CIDR (`/24`), notions de base d'administration système (vues en `b1-admin-windows` et `rd_winserver` B2), arithmétique élémentaire.
- **Objectifs annoncés** : Maîtriser l'architecture noyau NT (Ring 0 / Ring 3, Server Core vs Desktop Experience), le dimensionnement DHCP/DNS et le modèle de licences par cœur physique Microsoft, l'architecture AD DS multi-domaines, les 5 rôles FSMO, la gouvernance AGDLP/AGUDLP, l'audit de sécurité (Event IDs 4720, 4726, 4728), les GPO (GPC/GPT, ordre LSDOU, Enforced vs Block Inheritance, filtres WMI), les permissions partages SMB vs NTFS (règle du plus restrictif et hiérarchie DACL), Storage Spaces, Hyper-V (vSwitches, Dynamic Memory, chaînes VHDX/AVHDX) et l'administration avancée (PowerShell Remoting WinRM, sauvegardes VSS `wbadmin`, calcul de quorum WSFC).
- **Architecture de génération (`scripts/generate-courses.js` + `scripts/course-kit.js`)** :
  - **13 pages HTML générées** : `index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html`.
  - **6 chapitres** dans `server/content/b3-windows-server/chapitre1.js` à `chapitre6.js`.
  - **48 questions de QCM** (8 par chapitre, distribution `[2,2,2,2]`).
  - **36 flashcards** (6 par chapitre).
  - **18 exercices** dans `server/exercises/b3-windows-server/chapitre1.js` à `chapitre6.js` (idPrefix `ws3`, 3 par chapitre : `n1`, `n2`, `n3`), tous en `"language": "analyse"` au format `[Question N]`.
  - **2 examens blancs corrigés** dans `server/content/b3-windows-server/pages/examens-exercices.js`.
- **Anomalie de Gating (`lockLabel`)** : Comme pour `b3-veille`, aucun des fichiers `chapitre2.js` à `chapitre6.js` de `b3-windows-server` ne définit `lockLabel: 'Réservé B3 et plus'`. Les pages générées `b3-windows-server/chapitres/chapitre2.html` à `chapitre6.html` affichent donc **« Réservé B1 et plus »** au lieu de « Réservé B3 et plus ».

### 1.2 Verdict Global
**Verdict : `PARTIELLEMENT CONFORME`**

Sur le plan théorique et méthodologique, le cours `b3-windows-server` est très solide, structuré et nettement différencié du cours B1 (`b1-admin-windows`) grâce à l'approfondissement des rôles FSMO, de l'arbitrage GPO (`Enforced` vs `Block Inheritance`), de la hiérarchie DACL NTFS, des layouts Storage Spaces, de la mémoire dynamique Hyper-V et du quorum WSFC. Les 18 exercices au format `[Question N]` testent de vrais raisonnements d'administrateur système (calcul d'étendue DHCP, audit d'Event IDs, conflit GPO, fusion de checkpoints `.avhdx`, quorum de cluster). En revanche, **l'alignement langage/atelier est gravement trompeur** (`b3-windows-server.js:42` promet *« 18 ateliers de code interactifs »* et `accueil.js:35,147-159` présente un *« Laboratoire PowerShell & Système »* avec de fausses commandes `CMD New-ADUser...` injectées dans `data-stdin` sous `data-language="analyse"`), **aucun script PowerShell n'est réellement écrit ni exécuté par l'étudiant**, le **biais de longueur QCM atteint 41,7 % strict (60,4 % ex-aequo, 87,5 % au Ch.3)**, et le badge de verrouillage affiche **« Réservé B1 et plus »**.

### 1.3 Top Constats Critiques et Majeurs (`*-C16-*`)

| ID | Axe | Sévérité | Constat synthétique | Preuve principale |
|---|---|---|---|---|
| **LANG-C16-02** | Langage & Atelier | **CRITIQUE** | Faux laboratoire PowerShell : `accueil.js:35,147-159` affiche « Laboratoire PowerShell & Système » et pré-remplit `data-stdin` avec `CMD New-ADUser -Name Alice -Department IT...` alors que le widget est en `data-language="analyse"` (aucun moteur PowerShell ni sur le client ni en local où PowerShell n'est d'ailleurs pas dans l'allowlist locale sans Piston). | `server/content/b3-windows-server/pages/accueil.js:35,147-159`, `server/content/b3-windows-server.js:42` |
| **PED-C16-03** | Évaluation QCM | **MAJEUR** | Biais de longueur marqué sur les QCM : **20/48 (41,7 %) strictement les plus longs** et **29/48 (60,4 %) ex-aequo**, avec **7/8 (87,5 %)** au Chapitre 3 (GPO) et **5/8 (62,5 %, 7/8 ex-aequo)** au Chapitre 5 (Hyper-V). | `server/content/b3-windows-server/chapitre3.js:175-263`, `chapitre5.js:182-270` |
| **SRC-C16-02** | Alignement Source | **MAJEUR** | Transformation des 15 Travaux Pratiques opérationnels des 3 PDF de Caleb AGOUTOCO-POKO (installation Windows Server, IP/DHCP/DNS/RDS, AD DS/GPO/Audit, installation Hyper-V/vSwitch/VM/Checkpoints/Export-Import) en 18 questionnaires statiques `[Question N]`, sans même un seul exercice d'écriture de commande PowerShell complète. | `COURS_B3/SEMESTRE I/Windows_server/Support de cours Module 1..3.pdf` vs `server/exercises/b3-windows-server/` |
| **PED-C16-04** | Gating | **MINEUR** | Omission de `lockLabel: 'Réservé B3 et plus'` dans `chapitre2.js` à `chapitre6.js`, générant le badge erroné « Réservé B1 et plus » sur les chapitres 2 à 6. | `b3-windows-server/chapitres/chapitre2.html` |

---
