# Audit du cours : b1-admin-windows — Administration Windows (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-admin-windows`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

### Inventaire complet des supports bruts (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/ADMIN_WINDOWS/`)
Dossier contenant **3 fichiers** (<= 15) :
1. `Chap. 1_Intro_Admin_Windows.pdf` — 58 diapositives (Dr Abasse Kpegouni, Collège de Paris Supérieur), texte extrait + **70 objets images** (`pdfimages -list`).
2. `Chap. 2_Installation_Serveur_AD DS.pdf` — 24 diapositives, texte extrait + **34 objets images** (`pdfimages -list`).
3. `Chap. 3_Gestion_Unite_Organisation_Compte_Utilisateur.pptx` — 34 diapositives, texte XML extrait + **30 fichiers médias** (`ppt/media/image1..30` en `.png` et `.emf`, dont captures d’interfaces ADUC et de commandes).

*Limite d’inspection documentée* : Les commandes PowerShell/DS et écrans de configuration présents sous forme de captures d’écran (`.png`/`.emf` dans le `.pptx` slides 7–10, 18–24 notamment, et images embarquées dans les PDFs Ch. 1–2) n’ont pas été OCRisées ; tout le texte natif des diapositives a été inspecté intégralement.

### Comparaison détaillée Sources vs Cours publié

| Support brut | Contenu du support | Couverture dans le cours | Écarts, omissions, ajouts et distorsions |
| :--- | :--- | :--- | :--- |
| **Chap. 1_Intro_Admin_Windows.pdf** (slides 1–58) | Définition admin sys (slides 4–7), 4 outils natifs (slide 8 : *Gestionnaire de tâche, Gestionnaire de l’ordinateur, Analyseur de performance, Gestionnaire de sécurité*), 3 types, 3 qualités, 5 tâches (slides 9–13), Windows Server historique & 4 éditions (14–22), Core vs GUI / `Uninstall-WindowsFeature` / `DISM` (23–25), config matérielle (26–28), sessions (29–30), Gestionnaire de serveur (31–33), pare-feu, nommage, IPv4, WINS, `netdom`, PowerShell `Get-NetAdapter`/`New-NetIPAddress`/`Set-NetIPInterface` (34–58). | **Ch. 1, Ch. 2 et Ch. 3** (découpage pertinent en 3 chapitres). | **Distorsion outils Ch. 1** : PDF slide 8 liste `Gestionnaire de sécurité` ; `chapitres-1-3.js:115` le remplace par `Observateur d’événements` (créant 5 items au lieu de 4 !), alors que `formules.html:83` garde `Gestionnaire de securite`. **Omissions** : liste des applications disponibles sous Server Core (slide 16), onglet WINS (slide 41), `Set-NetIPInterface` DHCP (slide 44). **Correction utile** : l’erreur du PDF slide 51 (*« 4 groupes de X »* pour IPv4) est corrigée en 5 groupes dans le cours ; l’encadré EOL 2012 R2 est ajouté en Ch. 2 (mais le titre promet à tort des équivalences 2022/2025 absentes du contenu). |
| **Chap. 2_Installation_Serveur_AD DS.pdf** (slides 1–24) | Introduction AD DS (slides 2–4 : objets, UO, domaine, arbre `cdp.org`, forêt), installation rôle + promotion (`NTDS`, `SYSVOL`, DSRM, niveaux fonctionnels, DNS, NetBIOS) (slides 5–24). | **Ch. 4 et Ch. 5** (découpage clair concepts vs mise en œuvre). | **Ajouts pertinents** : Scripts PowerShell complets (`Install-WindowsFeature`, `Install-ADDSForest`) qui complètent les captures de l’assistant graphique du PDF ; correction de la coquille PDF slide 17 `C:Windows` en `C:\Windows`. **Fidélité très élevée** sur la nomenclature `cdp.org` et les chemins. |
| **Chap. 3_Gestion_Unite_Organisation_Compte_Utilisateur.pptx** (slides 1–34) | Console ADUC (`dsa.msc`), création/déplacement UO (slides 2–8), commande DS (`dsadd` ?, slides 9–10 en image), création compte utilisateur, UPN/SAM `iziti@ntic.ci`, options mot de passe & complexité (min 7 caractères, 3 catégories sur 4, slide 13), onglet Compte/horaires/stations (slides 14–16), création/gestion PowerShell (slides 18–24 en image), TP Devoir de maison Collège Paris Supérieur (slide 28), groupes Sécurité vs Distribution & **3 étendues (Domaine local, Globale, Universelle)** (slides 29–31), jonction domaine (slides 32–34). | **Ch. 6**. | **Omissions notables** : 1) Étendues `Domaine local` et `Universelle` (slide 30) absentes de Ch. 6 (`chapitres-4-6.js:422` ne retient que `Globale`) ; 2) Règle de complexité des mots de passe AD (slide 13 : 7 caractères, 3/4 classes) absente de Ch. 6 ; 3) Commandes `DS*` (`dsadd` / `dsmod`, slides 9–10) omises au profit du seul PowerShell ; 4) TP complet de la slide 28 non repris (remplacé hors-sujet par des exercices Bash dans `exercices.html`). |

---
