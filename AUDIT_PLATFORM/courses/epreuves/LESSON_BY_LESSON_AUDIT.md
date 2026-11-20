# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `epreuves` (Examens & Épreuves B2 2024/2025) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `epreuves`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT (AUDIT ÉPREUVE PAR ÉPREUVE)

### Épreuve 1 — Probabilités (`epreuves/index.html:637-761`)
- **QCM (4 questions : `p1` à `p4`)** : reprend fidèlement les Exercices 1 (machines $M_1, M_2$ en panne : $0{,}01 \times 0{,}4 = 0{,}004$ et $1 - 0{,}004 = 0{,}996$), 2 (Bayes à l'IUT de Digne : $0{,}36$) et 3 (enquête tabagisme sur 1 000 personnes : non-indépendance $0{,}075 \ne 0{,}1485$) du sujet officiel.
- **Défaut majeur des options QCM** : la bonne réponse contient la formule ou la justification entre parenthèses directement dans le bouton de choix avant clic (`L665` : `B. 0,004 (P(M1 ∩ M2) = P(M1) × P(M2|M1))` ; `L683` : `C. 0,996 (événement contraire de « deux en panne »)` ; `L700` : `C. 0,360 (36 % via Théorème de Bayes)` ; `L715` : `A. Non : P(A ∩ B) = 0,075 ≠ P(A) × P(B) = 0,495 × 0,30 = 0,1485`), trahissant immédiatement la réponse.

### Épreuve 2 — Recherche Opérationnelle & Simplexe (`epreuves/index.html:766-883`)
- **QCM (3 questions : `ro1` à `ro3`)** : définition d'une solution de base ($n-m$ variables hors base nulles), critère d'optimalité du Simplexe ($C_j - Z_j \le 0$ en maximisation), et règle du ratio minimal $\min(b_i / a_{ir})$ pour $a_{ir} > 0$.
- **Atelier Python (`L853-880`)** : problème $\max Z = 30 x_1 + 40 x_2$ sous contraintes $2 x_1 + x_2 \le 100$ et $x_1 + 2 x_2 \le 80$. Le starter contient déjà les 4 sommets pré-calculés `sommets = [(0, 0), (50, 0), (0, 40), (40, 20)]` et la boucle trouvant $(40, 20) \mapsto Z^* = 2000\text{ €}$.

### Épreuve 3 — Réseau Informatique CCNA 2 (`epreuves/index.html:888-1025`)
- **QCM (4 questions : `cc1` à `cc4`)** : 7 couches OSI (option C `L916` trahie par la liste des 7 couches entre parenthèses), rôle des VLANs, routage couche 3, séquence DHCP DORA.
- **Atelier Python (`L997-1022`)** : plan d'adressage VLSM `192.168.10.0/24` découpé en 4 sous-réseaux `/26`. Le starter Python contient déjà le tableau `subnets` intégralement rempli avec toutes les adresses réseau, première/dernière IP et broadcast des VLAN 10, 20, 30 et 99.

### Épreuve 4 — Administration des Machines Virtuelles (`epreuves/index.html:1030-1142`)
- **QCM (3 questions : `vm1` à `vm3`)** : hyperviseur Type 1 vs Type 2 (*L'Aventure de Max*), danger des snapshots utilisés comme sauvegardes, prérequis de stockage partagé (SAN/NAS/iSCSI/NFS) pour la migration à chaud vMotion.
- **Atelier Bash (`L1119-1139`)** : script `shell` affichant `nproc`, `free -m` et `df -h /`, intégralement pré-écrit dans le starter.

### Épreuve 5 — Programmation C# & POO (`epreuves/index.html:1147-1259`)
- **QCM (2 questions : `cs1`, `cs2`)** : syntaxe d'héritage `: base(...)` (`class Ordinateur : Produit`) et polymorphisme `virtual` / `override`.
- **Atelier C# (`L1214-1256`)** : classes `Produit`, `Ordinateur` et `Program.Main` intégralement codées dans `data-lab-starter`.

### Épreuve 6 — POO en PHP (`epreuves/index.html:1264-1367`)
- **QCM (2 questions : `ph1`, `ph2`)** : constructeur `__construct()` et visibilité `protected` dans une hiérarchie d'héritage.
- **Atelier PHP (`L1325-1365`)** : classes `Livre`, `LivreNumerique extends Livre` et bloc `try/catch (InvalidArgumentException)` intégralement codés dans `data-lab-starter`.

### Épreuve 7 — Modélisation UML & Diagrammes de Classes (`epreuves/index.html:1372-1482`)
- **QCM (2 questions : `um1`, `um2`)** : composition forte (losange plein) `Ecole`–`Departement` et classe d'association pour `valeurNote` entre `Etudiant` (`1..*`) et `Matiere` (`1..*`).
- **Atelier Python (`L1437-1480`)** : classes Python `Matiere`, `Etudiant`, `InscriptionNote` et calcul de moyenne `14.25` intégralement codés dans `data-lab-starter`.

### Épreuve 8 — Programmation Orientée Objet et Java (`epreuves/index.html:1487-1635`)
- **QCM (3 questions : `jv1` à `jv3`)** : surcharge de constructeurs, conventions PascalCase/camelCase, méthodes `static` (Note : **100 % des bonnes réponses du QCM Java sont sur l'option A**, et ce sont toutes les options les plus longues !).
- **Atelier Java (`L1568-1633`)** : classes `CompteBancaire`, `CompteEpargne extends CompteBancaire` et `Main` intégralement codées dans `data-lab-starter`.

---
