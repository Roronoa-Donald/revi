# Audit du cours : b1-admin-windows — Administration Windows (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-admin-windows`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Évaluation transversale sur les 12 critères
1. **Objectif** : Explicite dans chaque fiche (`goal`), fidèle au chapitre.
2. **Préparation** : Théorie couverte en amont, **sauf** `aw-c6-e3` Q6 sur le *profil itinérant* (mentionné très brièvement sans définition complète des profils locaux/itinérants) et la syntaxe PowerShell en `aw-c3-e3`.
3. **Consigne** : Claire sur le fond, mais **extrêmement sur-guidée** : dans ~14 exercices sur 18, un paragraphe « Rappel du cours » dans `brief` cite littéralement les termes attendus quelques lignes avant les questions.
4. **Contexte** : Réaliste et contextualisé en PME/entreprises francophones (Sahel Distribution, TransitRapide, Le Relais, ForêtVert, CotonTchad, Baobab).
5. **Entrées (`starter`)** : Tous les 18 exercices utilisent des blocs `[Question N — ...]` bien libellés ; cependant, l’interface `analyse` cache la zone `Entrée du programme` et l’exemple n’apparaît qu’en `Cas d’exemple` sans attendu visible (`server/exercises/index.js:117-119`).
6. **Sortie attendue / Format** : Souvent fragile dès qu’un étudiant ajoute un mot ou une ponctuation non listée dans `||` (`aw-c3-e2` Q1 exige `"domaine prive public"` exact — `"domaine, prive, public"` ou `"domaine / prive / public"` passe via `freeFormAnalyse`, mais pas s’il écrit `"les trois profils sont..."`), ou écrit une commande complète alors qu’on attend un mot-clé (`aw-c3-e3` Q3–Q5).
7. **Contraintes** : Souvent indiquées (*« Répondez par le nom exact »*, *« vrai ou faux »*), mais ignorées par l’exemple lui-même dans `aw-c3-e3` !
8. **Exemple (`examples[0]`)** : `toClient()` (`server/exercises/index.js:117-118`) **supprime `expected` et `note`** pour `language: "analyse"`. Heureusement, tous les `examples[0].stdin` de `b1-admin-windows.js` rédigent la mini-réponse directement dans `stdin`. Mais dans `aw-c3-e3`, l’exemple rédige une **commande PowerShell complète** là où les tests exigent le **cmdlet seul** !
9. **Format technique (`analyse`)** : Pas d’exécution de commandes PowerShell/Windows Server réelle — simple correspondance de chaînes normalisées.
10. **Correction (`tests` & `solution`)** : 18/18 solutions passent `runTests` (`runner.js`), mais `aw-c1-e1` tests 4–5 contiennent des variantes dupliquées inutiles (`"materiel||materiel||..."`, `"securite||securite"`), `aw-c5-e2` Q3 refuse `"2012R2"` sans espace (alors que `pages.js:749` écrit `"2012R2"` !).
11. **Feedback (`takeaway` + `/api/exercise/submit`)** : Les `takeaway` sont très complets (expliquant Q1..Q6 + contrôle) ; en revanche, en cas d’échec sur `analyse`, le message serveur révèle le cas défaillant sans expliquer *pourquoi* (par exemple pourquoi `New-NetIPAddress -InterfaceIndex 12 ...` échoue sur Q3 d’`aw-c3-e3`).
12. **Difficulté** : Sous-calibrée globalement (`n1`/`n2` triviaux par recopie du Rappel du cours ; même certains `n3` comme `aw-c4-e3` ou `aw-c5-e3` restent du repérage ou du tri élémentaire).

### Tableau exhaustif des 18 exercices de chapitre (`server/exercises/b1-admin-windows.js`)

| ID | Ch | Niv | Titre | Mode / Tests | Verdicts sur les 12 critères & défauts précis |
| :--- | :-: | :-: | :--- | :---: | :--- |
| `aw-c1-e1` | 1 | n1 | La matinée d’Aïcha au support de Sahel Distribution | `[Question 1..5]` (5) | **Sur-guidé** : le Rappel (`:12`) donne mot pour mot `comptes`, `materiel`, `logiciels`, `securite`, `assistance`. **Doublons tests** Q4/Q5 (`materiel\|\|materiel`, `securite\|\|securite`, `:45,50`). |
| `aw-c1-e2` | 1 | n1 | Trois périmètres pour l’administrateur de TransitRapide | `[Question 1..6]` (6) | **Sur-guidé** : Rappel + tableau rendent Q1–Q6 immédiats. Correct mécaniquement. |
| `aw-c1-e3` | 1 | n2 | L’entretien d’embauche de l’hôpital privé Le Relais | `[Question 1..6]` (6) | Q1–Q3 sont du recopiage de définitions fournies en haut ; Q5 (`administrateur systeme et reseau`) bien ciblée ; Q6 vérifie le rôle du `Gestionnaire de l’ordinateur`. |
| `aw-c2-e1` | 2 | n1 | Quatre clients, quatre éditions chez InformatiquePlus | `[Question 1..5]` (5) | Bon cas concret de choix d’édition ; le Rappel (`:177`) résume déjà les limites exactes (15/25/2 VM/illimité) juste avant le tableau, abaissant la difficulté réelle à `n1`. |
| `aw-c2-e2` | 2 | n2 | Le parc de la menuiserie Duval face à la config requise | `[Question 1..6]` (6) | Q1–Q3 donnent les chiffres (`2 Go`, `8 Go`, `60 Go`) dans le Rappel de l’énoncé (`:233`), puis demandent ces mêmes chiffres ! Q4–Q6 pertinentes sur la conformité. |
| `aw-c2-e3` | 2 | n3 | Trois écritures pour une session chez Delta Confection | `[Question 1..6]` (6) | Meilleur exercice du module (UPN vs NetBIOS vs SAM local). Seule Q4 (`sam`) et Q5 (`arobase`) sont un peu trop guidées par le rappel. |
| `aw-c3-e1` | 3 | n1 | Premier tour du Gestionnaire de serveur chez BâtirPlus | `[Question 1..5]` (5) | Q1–Q4 recopient les descriptions littérales du Rappel ; cohérent pour un niveau d’acquisition `n1`. |
| `aw-c3-e2` | 3 | n2 | Le pare-feu à trois profils du serveur du ComptoirNiger | `[Question 1..5]` (5) | **Défaillant** : Q1 (`:414`) `expected: "domaine prive public"` n’accepte pas d’autres ordres (`prive public domaine`) ! Q2 force l’étiquetage `Prive` sur « portable connecté en déplacement » alors que l’exemple parle de Wi-Fi public. |
| `aw-c3-e3` | 3 | n3 | Une identité fixe pour le serveur de la scierie ForêtVert | `[Question 1..6]` (6) | **DÉFAILLANT (ÉLEVÉ)** : `examples[0].stdin` (`:457`) montre `New-NetIPAddress -InterfaceIndex 14 -IPAddress ...`, alors que Q3/Q4/Q5 (`:476-486`) rejettent la commande complète et n’acceptent que le nom nu `new-netipaddress` ! Vérifié en test : échoue si l’apprenant écrit la commande complète. |
| `aw-c4-e1` | 4 | n1 | L’annuaire de l’organisme de formation FormAction | `[Question 1..5]` (5) | **Sur-guidé** : le Rappel (`:505`) donne littéralement *« espace de nom contigu »*, *« entité logique »*, *« arbre »*, et Q2–Q4 redemandent ces mots exacts. |
| `aw-c4-e2` | 4 | n2 | Le rachat qui fait grandir la forêt de Vernis-Sud | `[Question 1..6]` (6) | Bon scénario de compréhension (rachat, arbres disjoints vs sous-domaine), logique vérifiée. |
| `aw-c4-e3` | 4 | n3 | Dessiner la forêt de ProtecSécurité | `[Question 1..6]` (6) | Bon exercice de comptage de domaines/arbres/niveaux sur une table hiérarchique ; bien calibré. |
| `aw-c5-e1` | 5 | n1 | Le premier contrôleur de domaine de la Menuiserie Bois d’Or | `[Question 1..5]` (5) | **Sur-guidé** : le Rappel (`:671`) cite mot pour mot `AD DS`, `Promouvoir ce serveur`, `Ajouter une nouvelle forêt`, `Install-ADDSForest` avant Q1/Q3/Q4/Q5. |
| `aw-c5-e2` | 5 | n2 | La fiche de préparation d’ImprimaLocal | `[Question 1..6]` (6) | **Format fragile** : Q3 (`:751`) `expected: "windows server 2012 r2\|\|2012 r2"` rejette `"2012R2"` (pourtant utilisé dans `pages.js:749`). Q4–Q6 (`NTDS.dit`, `SYSVOL`, `DSRM`) directement soufflés dans le Rappel. |
| `aw-c5-e3` | 5 | n3 | Remettre l’assistant AD DS en ordre chez VulcanMéca | `[Question 1..6]` (6) | Bon exercice de remise en ordre chronologique (B → A → C) + `DNS`, `GPO`, `C:\Windows`. |
| `aw-c6-e1` | 6 | n1 | Le domaine Transit-Ouaga se peuple | `[Question 1..5]` (5) | Correct pour `n1` ; le Rappel cite déjà `Utilisateurs et ordinateurs Active Directory`, `unité d’organisation`, `groupe de sécurité` juste avant les questions. |
| `aw-c6-e2` | 6 | n2 | Les comptes de CotonTchad : UPN et options | `[Question 1..6]` (6) | **Sur-guidé** : Rappel (`:889`) donne `onglet Compte`, `horaires d’accès`, `New-ADUser`, `Get-ADUser`, repris en Q3–Q6. |
| `aw-c6-e3` | 6 | n3 | Groupes et jointure au domaine chez Assurances Baobab | `[Question 1..6]` (6) | **Préparation incomplète + sur-guidé** : Rappel (`:946`) donne `sécurité`, `distribution`, `Globale`, `profil itinérant`, alors que *profil itinérant* n’a pas fait l’objet d’une explication dédiée en Ch. 6. |

### Détail des exercices problématiques majeurs (preuves exactes)
- **`aw-c3-e3` — Contradiction bloquante Exemple vs Tests** ([server/exercises/b1-admin-windows.js:441-497](file:///home/rd/Desktop/proba/server/exercises/b1-admin-windows.js#L441-L497)) :
  - *Exemple visible* (`stdin`, `:457`) : `"3) Ajouter l'IP fixe : New-NetIPAddress -InterfaceIndex 14 -IPAddress 192.168.50.5 -PrefixLength 24."` (tandis que `expected` `:458` vaut `"get-netadapter — netdom ... — new-netipaddress"`, mais est **masqué** à l’apprenant par `server/exercises/index.js:117-118`).
  - *Test Q3* (`:476`) : `expected: "new-netipaddress"`.
  - *Conséquence vérifiée par test réel* : Un apprenant qui imite l’exemple visible et répond `New-NetIPAddress -InterfaceIndex 12 -IPAddress 172.16.5.10 -PrefixLength 24 -DefaultGateway 172.16.5.1` obtient `ok: false` sur Q3 !
- **`atelier.html` (`pages.js:154-209`, `atelier.html:73-124`) — Atelier Bash piégé dans un conteneur `analyse` inerte** :
  - Le starter (`atelier.html:78-99`) contient un script Bash (`read -r n`, `for ((i=0; i<n; i++))`, `case "$edition" in ...`) accompagné de la consigne : *« Exécuter vérifie votre grille d’analyse sur le cas d’exemple... Trois lignes attendues : déplie « Entrée du programme » et saisis-les avant d’exécuter. »* (`atelier.html:63,115`).
  - En réalité, `data-language="analyse"` (`atelier.html:74`) déclenche dans `assets/js/code-lab.js:601-603,685` le masquage total de l’entrée `stdin`, de la console de sortie et du bouton **Exécuter** !
- **`exercices/exercices.html` (`pages.js:559-885`, `exercices.html:58-300+`) — Exercices Bash hors-sujet et syntaxe cassée** :
  - L’intro (`pages.js:559`) prétend : *« Les résolutions utilisent des grilles d’analyse structurées, comme à l’atelier. »*
  - Les corrigés sont tous en **Bash** (`read -r tache famille`, `read -r poste ram disque`, `declare -A compte`), et le projet intégrateur (Raisonnement Ex. 1 et Projet final, `pages.js:674-682` → `exercices.html:179-187`) contient du Bash cassé par double échappement : `if [ -z "\${compte[$uo]+x}" ]; then` et `echo "$uo : \${compte[$uo]} objets"`.
  - Le `<title>` (`pages.js:891` → `exercices.html:6,9`) est doublement échappé : `Exercices &amp;amp; projet intégrateur`.
- **`simulateur-examen.html` (`pages.js:419-513`)** : Les 2 sujets blancs /20 (4 exercices chacun : 4+6+5+5 et 5+5+5+5 = 20) et le QCM final de 10 questions sont cohérents avec le cours, bien structurés et sans Bash parasite, contrastant fortement avec `exercices.html` et `atelier.html`.

---
