# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-windows-server` — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b3-windows-server`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 3: LESSON_BY_LESSON_AUDIT

### 3.1 Audit Détaillé des 6 Chapitres

#### Chapitre 1 — *Architecture Système, Services d'Infrastructure Réseau & Modèle de Licence par Cœur* (`server/content/b3-windows-server/chapitre1.js`, 312 lignes, `free: true`)
- **Contenu** :
  - **S1 (L26-52)** : *Architecture Interne du Système d'Exploitation Windows Server* (User Mode Ring 3 vs Kernel Mode Ring 0, Executive, Kernel, HAL, `Server Core` vs `Server with Desktop Experience`).
  - **S2 (L54-79)** : *Services Réseau Fondamentaux : DHCP & Résolution DNS d'Infrastructure* (cycle DORA, calcul de plage attribuable = étendue $-$ exclusions $-$ réservations, enregistrements DNS `A`, `AAAA`, `CNAME`, `MX`, `PTR`, `SRV` `_ldap._tcp.dc._msdcs.<Domaine>`).
  - **S3 (L81-125)** : *Modèle Officiel Microsoft de Licences par Cœur Physique* (règles des 8 cœurs min/socket, 16 cœurs min/serveur, packs de 2 cœurs, Standard = 2 OSE/VMs par passage vs Datacenter = VMs illimitées, formules de coût et seuil de rentabilité).
- **Audit QCM Ch.1 (L181-269, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 4/8 (50 %) strict, 5/8 (62,5 %) ex-aequo** (`Q2`: 83c vs 70c, `Q5`: 105c vs 83c, `Q7`: 78c vs 76c, `Q8`: 87c vs 82c).
- **Flashcards Ch.1 (L271-309)** : 6 cartes claires.

#### Chapitre 2 — *Annuaire d'Entreprise Active Directory (AD DS), Gouvernance AGDLP & Rôles FSMO* (`server/content/b3-windows-server/chapitre2.js`, 310 lignes, `free: false`, `lockLabel` manquant)
- **Contenu** :
  - **S1 (L26-52)** : *Architecture Hiérarchique d'Active Directory Domain Services (AD DS)* (base `NTDS.DIT` ESE, Forêt, Arbre, Domaine, OU, Sites AD, réplication multi-maîtres).
  - **S2 (L54-78)** : *Les 5 Rôles FSMO (Flexible Single Master Operations)* (2 rôles de forêt : *Schema Master*, *Domain Naming Master* ; 3 rôles de domaine : *PDC Emulator*, *RID Master*, *Infrastructure Master* ; impact d'une panne de contrôleur et différence entre *Transfer* et *Seize*).
  - **S3 (L80-123)** : *Gouvernance des Identités : Méthodologie Standard AGDLP / AGUDLP* (Accounts $\rightarrow$ Global $\rightarrow$ [Universal] $\rightarrow$ Domain Local $\rightarrow$ Permissions, et audit du journal Sécurité : Event IDs `4720` création, `4726` suppression, `4728` ajout à un groupe global sécurisé).
- **Audit QCM Ch.2 (L179-267, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 0/8 (0 %) strict, 2/8 (25 %) ex-aequo** — excellent équilibrage des distracteurs sur ce chapitre.
- **Flashcards Ch.2 (L269-307)** : 6 cartes.

#### Chapitre 3 — *Stratégies de Groupe (GPO), Modèle LSDOU & Gouvernance de Parc* (`server/content/b3-windows-server/chapitre3.js`, 306 lignes, `free: false`, `lockLabel` manquant)
- **Contenu** :
  - **S1 (L26-48)** : *Architecture Interne et Composants d'une GPO (GPC vs GPT)* (Group Policy Container dans AD vs Group Policy Template dans `\\<Domaine>\SYSVOL`, Central Store ADMX/ADML).
  - **S2 (L50-75)** : *Cycle d'Évaluation et Ordre de Précédence LSDOU* (`Local → Site → Domaine → OU`, rafraîchissement toutes les 90 min + offset aléatoire 30 min, `gpupdate /force`, `gpresult /r`).
  - **S3 (L77-119)** : *Arbitrage Avancé : Enforced, Block Inheritance & Filtres WMI* (`Block Inheritance` sur l'OU vs `Enforced` sur le lien GPO qui prime toujours ; politiques de mots de passe du domaine : complexité 3 catégories sur 4, longueur, historique, âge min/max).
- **Audit QCM Ch.3 (L175-263, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 7/8 (87,5 %) strict !** Presque toutes les questions trahissent la bonne réponse par sa longueur (`Q1`: 59c vs 44c, `Q2`: 67c vs 45c, `Q3`: 78c vs 55c, `Q5`: 82c vs 68c, `Q6`: 104c vs 94c, `Q7`: 56c vs 49c, `Q8`: 24c vs 17c).
- **Flashcards Ch.3 (L265-303)** : 6 cartes.

#### Chapitre 4 — *Services de Fichiers, Permissions NTFS vs Partage SMB & Espaces de Stockage* (`server/content/b3-windows-server/chapitre4.js`, 315 lignes, `free: false`, `lockLabel` manquant)
- **Contenu** :
  - **S1 (L26-48)** : *Systèmes de Fichiers d'Entreprise : NTFS vs ReFS* (journalisation, ACL, quotas, EFS, BitLocker, auto-réparation ReFS par sommes de contrôle).
  - **S2 (L50-80)** : *Sécurité d'Accès Réseau : Règle du Plus Restrictif & Hiérarchie DACL* (Combinaison Partage SMB $\cap$ NTFS = le plus restrictif des deux ; ordre de priorité DACL NTFS : `Explicit Deny > Explicit Allow > Inherited Deny > Inherited Allow > Implicit Deny`).
  - **S3 (L82-128)** : *Stockage Moderne d'Entreprise : Espaces de Stockage (Storage Spaces)* (comparatif des layouts : *Simple* = $100\%$ brute / 0 panne ; *Two-Way Mirror* = $50\%$ brute / 1 panne / 2 disques min ; *Three-Way Mirror* = $33{,}3\%$ brute / 2 pannes / 5 disques min ; *Single Parity* = $\frac{N-1}{N}$ brute / 1 panne / 3 disques min).
- **Audit QCM Ch.4 (L184-272, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 3/8 (37,5 %) strict, 5/8 (62,5 %) ex-aequo**.
- **Flashcards Ch.4 (L274-312)** : 6 cartes.

#### Chapitre 5 — *Virtualisation d'Entreprise Hyper-V, Commutateurs Virtuels & Haute Disponibilité* (`server/content/b3-windows-server/chapitre5.js`, 313 lignes, `free: false`, `lockLabel` manquant)
- **Contenu** :
  - **S1 (L26-53)** : *Architecture Interne de l'Hyperviseur Microsoft Hyper-V* (Hyperviseur Type 1 bare-metal, *Root Partition* vs *Child Partitions*, bus *VMBus*, VM Génération 1 BIOS/IDE vs Génération 2 UEFI/SCSI/Secure Boot).
  - **S2 (L55-77)** : *Commutateurs Réseau Virtuels (Virtual Switches)* (*External* : VMs + Hôte + LAN physique ; *Internal* : VMs + Hôte uniquement ; *Private* : VMs entre elles uniquement).
  - **S3 (L79-126)** : *Mémoire Dynamique, Disques VHDX & Points de Contrôle* (formule $\text{Cible} = \text{Demande} \times (1 + \text{Tampon})$ bornée par $[\text{Min}, \text{Max}]$ ; chaîne de disques `.vhdx` et différentiels `.avhdx` ; fusion d'un checkpoint dans son parent immédiat sans changer la taille cumulée sur disque).
- **Audit QCM Ch.5 (L182-270, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 5/8 (62,5 %) strict, 7/8 (87,5 %) ex-aequo** (`Q1`: 73c vs 63c, `Q4`: 88c vs 54c, `Q5`: 105c vs 63c, `Q6`: 92c vs 85c, `Q7`: 98c vs 82c).
- **Flashcards Ch.5 (L272-310)** : 6 cartes.

#### Chapitre 6 — *Administration Avancée PowerShell, Sauvegardes VSS & Tolérance aux Pannes* (`server/content/b3-windows-server/chapitre6.js`, 315 lignes, `free: false`, `lockLabel` manquant)
- **Contenu** :
  - **S1 (L26-53)** : *Automatisation Système et Administration à Distance (WinRM)* (cmdlets Verbe-Nom `New-ADUser`, `Add-ADGroupMember`, `Set-ADUser`, PowerShell Remoting sur WinRM HTTP 5985 / HTTPS 5986, `Enter-PSSession` 1:1 et `Invoke-Command` 1:N).
  - **S2 (L55-78)** : *Sauvegardes d'Entreprise et Architecture VSS (Volume Shadow Copy)* (trio *VSS Requestor* / *VSS Writer* / *VSS Provider*, gel cohérent des transactions, calcul de volumétrie hebdomadaire Complète + 6 Incrémentales + réserve VSS).
  - **S3 (L80-128)** : *Clustering de Basculement (WSFC) & Formules de Quorum* (nœuds voteurs + témoin *Disk/File Share/Cloud Witness*, majorité absolue $\text{Quorum} = \lfloor \frac{\text{Total Voix}}{2} \rfloor + 1$, prévention du *Split-Brain*).
- **Audit QCM Ch.6 (L184-272, 8 questions)** : Distribution `[2,2,2,2]`. **Biais de longueur : 1/8 (12,5 %) strict, 3/8 (37,5 %) ex-aequo**.
- **Flashcards Ch.6 (L274-312)** : 6 cartes.

### 3.2 Pages Transversales (`accueil.js`, `cartes-formules.js`, `examens-exercices.js`)
- **`server/content/b3-windows-server/pages/accueil.js` (208 lignes)** :
  - L35 : Bouton `Laboratoire PowerShell & Système` vers `atelier.html`.
  - L116 : Carte sommaire *« Laboratoire d'Architecture — Testez vos règles de pare-feu, vos calculs de quorum, vos chaînes de disques VHDX et vos scripts PowerShell dans l'atelier interactif »*.
  - L147-162 (`atelier.html`) : Affiche `<h1>Laboratoire Interactif — Administration Windows Server &amp; Études de Cas</h1>` et configure `<div class="lab" data-lab data-language="analyse" data-stdin="CMD New-ADUser -Name Alice -Department IT\nCMD New-ADGroup -Name GRP_IT -Scope Global\nCMD Add-ADGroupMember -Identity GRP_IT -Members Alice\nAUDIT">`. Ce `data-stdin` est un reliquat d'un ancien simulateur Python/DSL qui n'existe plus : l'étudiant voit de fausses commandes `CMD New-ADUser...` dans un éditeur `analyse` inerte (`LANG-C16-02`).
- **`server/content/b3-windows-server/pages/examens-exercices.js` (227 lignes)** : 2 sujets d'examens blancs complets et pertinents (Épreuve 1 : Contrôle Continu 1h30 sur DHCP/DNS, Licences par Cœur, AD DS/AGDLP & GPO ; Épreuve 2 : Examen Terminal 2h00 sur Permissions SMB/NTFS, Storage Spaces, Hyper-V & Quorum WSFC).

---
