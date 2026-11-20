# Audit du cours : b1-admin-windows — Administration Windows (B1)
> **Navigation Cours `b1-admin-windows`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-admin-windows` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **23/48 (47.9 % strict)**, **26/48 (54.2 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **30** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **101** tests (`[Cas N]` : 0, `[Question N]` : 18, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant du cours** : `b1-admin-windows` ([server/courses.js](file:///home/rd/Desktop/proba/server/courses.js), [server/content/b1-admin-windows.js](file:///home/rd/Desktop/proba/server/content/b1-admin-windows.js))
- **Domaine & Niveau** : Administration système et Active Directory sous Windows Server (Windows Server 2012 R2 / repère 2022–2025), **Bachelor 1 (B1)**.
- **Architecture éditoriale** : Cours **généré** par `scripts/generate-courses.js` depuis `server/content/b1-admin-windows.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, et `server/exercises/b1-admin-windows.js`.
- **Statistiques exactes observées** :
  - **6 chapitres** (`chapitres/chapitre1.html` à `chapitre6.html`), dont **1** en accès libre (Ch. 1) et **5** protégés (« B1 et plus »).
  - **48 questions de QCM de chapitre** (8 questions par chapitre × 6) + **10 questions au QCM final** du simulateur d’examen ([simulateur-examen.html](file:///home/rd/Desktop/proba/b1-admin-windows/chapitres/simulateur-examen.html)), soit **58 QCM** au total, plus **8 sujets d’exercices papier** répartis en 2 examens blancs (4 exercices × 2).
  - **30 flashcards** (5 cartes par chapitre × 6) sur [cartes.html](file:///home/rd/Desktop/proba/b1-admin-windows/chapitres/cartes.html).
  - **18 exercices interactifs de chapitre** (`aw-c1-e1` à `aw-c6-e3`, 3 par chapitre), tous en mode `language: "analyse"` (format `[Question N — ...]`, correction formative côté serveur sur réponses textuelles courtes). Techniquement, les **18 corrigés de référence passent à 18/18** dans `runTests`.
  - **1 atelier bac à sable** ([atelier.html](file:///home/rd/Desktop/proba/b1-admin-windows/atelier.html)) et **1 page d’exercices supplémentaires + projet intégrateur** ([exercices/exercices.html](file:///home/rd/Desktop/proba/b1-admin-windows/exercices/exercices.html)) contenant 12 mini-problèmes (niveaux Acquisition / Application / Raisonnement) et 1 projet intégrateur en Bash.
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Aucun prérequis formel affiché sur `index.html` ou `chapitre1.html` ; le cours se présente comme une entrée « depuis zéro » (`« poser les bases depuis zéro »`, `chapitres-1-3.js`).
  - *Réels* : Utilisation quotidienne d’un OS Windows (notion de compte, disque, processus), notions élémentaires de réseau IPv4 (adresse IP, masque `/24`, passerelle, DNS, pare-feu — supposés connus dès le Ch. 3) et compréhension de l’arborescence DNS dès le Ch. 4 (`cdp.org`, NetBIOS). Un étudiant B1 qui n’a jamais manipulé l’adressage IPv4 subit une marche en Ch. 3 et Ch. 5.
- **Objectifs annoncés** (`server/content/b1-admin-windows/pages.js` / `b1-admin-windows/index.html`) :
  - Définir l’administration système, situer les outils natifs de Windows, choisir une édition de Windows Server 2012 R2, effectuer la configuration initiale (nom, IP, pare-feu, bureau à distance), modéliser l’arborescence AD DS (objet, UO, domaine, arbre, forêt), promouvoir un contrôleur de domaine (`AD DS`, `NTDS.dit`, `SYSVOL`, DSRM) et administrer comptes et groupes AD.
- **Verdict critique global** : **INCOHÉRENT / À REMANIER PARTIELLEMENT (cohésion outil-atelier cassée et exercices de chapitre trop guidés)**.
  - **Points solides** : Le corps des 6 chapitres est fidèlement réaligné sur les supports canoniques de B1 du Dr Abasse Kpegouni (`ADMIN_WINDOWS/`), clair, progressif et adapté à des débutants B1. Les 18 exercices de chapitre utilisent tous le format `[Question N]` avec mises en situation réalistes (Sahel Distribution, TransitRapide, ForêtVert, CotonTchad, etc.).
  - **Défaillances rédhibitoires** :
    1. **Schizophrénie Bash vs Analyse** : `server/content/b1-admin-windows.js:50` (`index.html:7`) affirme *« Chaque règle est scriptée en Bash et réellement exécutée dans la page »* ; `atelier.html:73-124` embarque un **script Bash complet** (`read -r n`, `for ((i=0; i<n; i++))`, `case "$edition"`) dans un widget `data-language="analyse"` qui **désactive la console, cache l’entrée standard et supprime le bouton Exécuter** (`assets/js/code-lab.js:601-603,685`). Ce script est littéralement inexécutable dans la page.
    2. **`exercices/exercices.html` incohérent et syntaxiquement cassé** : Tous les corrigés d’exercices supplémentaires et du projet intégrateur sont écrits en **Bash** (`read -r`, tableaux associatifs `declare -A`) malgré l’intro affirmant l’usage de grilles d’analyse (`pages.js:559`), et 4 lignes de Bash (`pages.js:674,678,681,682` → `exercices.html:179,183,186,187`) contiennent un échappement double littéral `\${compte[$uo]}` rendant le code Bash invalide.
    3. **Contradiction exemple/test dans `aw-c3-e3`** : L’exemple visible enseigne la syntaxe complète `New-NetIPAddress -InterfaceIndex 14 ...`, alors que les tests cachés Q3/Q4/Q5 n’acceptent que le nom nu du cmdlet (`new-netipaddress`).
    4. **Sur-guidage généralisé des 18 exercices** : Presque chaque `brief` inclut un *« Rappel du cours »* qui contient mot pour mot les réponses attendues aux questions, transformant la résolution en copie mécanique.

---


---

## CONSTATS_PROVISOIRES

### Constats critiques et élevés

- **`LANG-C01-01` — Gravité : `CRITIQUE` — Atelier interactif Bash non exécutable dans un conteneur `analyse`**
  - **Preuves** : [server/content/b1-admin-windows.js:50](file:///home/rd/Desktop/proba/server/content/b1-admin-windows.js#L50) (`index.html:7`) promet *« Chaque règle est scriptée en Bash et réellement exécutée dans la page »* ; [atelier.html:73-124](file:///home/rd/Desktop/proba/b1-admin-windows/atelier.html#L73-L124) (`pages.js:154-209`) déclare `data-language="analyse"` tout en fournissant un script Bash (`read -r n`, `case "$edition"`) et en invitant l’étudiant à cliquer sur **Exécuter** et à déplier **Entrée du programme** — deux contrôles supprimés par `assets/js/code-lab.js:601-603,685` pour le mode `analyse`.
  - **Impact** : L’atelier bac à sable est inutilisable et trompe l’apprenant B1 sur l’outil réel du cours (Windows Server / AD vs Bash Linux).
  - **Remédiation** : Réécrire `b1-admin-windows.js:50` et `atelier.html` (`pages.js:136-247`) en étude de cas méthodologique 100 % `analyse` (`[Question N]` sur un scénario d’édition/IP/AD ou un simulateur de fiche de déploiement), sans mention de Bash, de `read`, ni de bouton `Exécuter`.

- **`LANG-C01-02` — Gravité : `CRITIQUE` — Page `exercices/exercices.html` hors programme (scripts Bash) et syntaxiquement corrompue**
  - **Preuves** : [b1-admin-windows/exercices/exercices.html:70-293](file:///home/rd/Desktop/proba/b1-admin-windows/exercices/exercices.html#L70-L293) (`pages.js:559-885`) prétend corriger par *« grilles d’analyse structurées »* mais fournit 12 exercices + 1 projet intégrateur en **Bash**, contenant en outre des variables cassées par double échappement `\${compte[$uo]}` (`pages.js:674,678,681,682` → `exercices.html:179-187`) et un titre doublement échappé `&amp;amp;` (`exercices.html:6,9`).
  - **Impact** : Rupture complète de langage et de compétence (Bash inexistant au programme) + code invalide non exécutable + crédibilité commerciale dégradée.
  - **Remédiation** : Remplacer intégralement les corrigés Bash de `pages.js:555-885` par des études de cas d’administration Windows réelles (tableaux d’adressage, commandes PowerShell/`netsh`/`netdom` vérifiées, conception d’arborescence AD et UO inspirée du TP slide 28 du support) et passer `'Exercices & projet intégrateur'` sans `&amp;` dans le titre passé à `kit.page`.

- **`EXO-C01-01` — Gravité : `ÉLEVÉE` — Contradiction directe entre l’exemple visible et les tests cachés dans `aw-c3-e3`**
  - **Preuves** : [server/exercises/b1-admin-windows.js:457,476-486](file:///home/rd/Desktop/proba/server/exercises/b1-admin-windows.js#L457) (`chapitre3.html:315`). L’exemple visible affiche `3) Ajouter l'IP fixe : New-NetIPAddress -InterfaceIndex 14 -IPAddress 192.168.50.5 -PrefixLength 24.` (et l’attendu d’exemple `expected` est masqué par `toClient()`), tandis que les tests Q3/Q4/Q5 n’acceptent que `new-netipaddress`, `remove-netipaddress`, `set-dnsclientserveraddress` sans paramètres. Vérifié par exécution : répondre la commande complète comme dans l’exemple échoue sur Q3 (`ok: false`).
  - **Impact** : Pénalisation injuste d’un apprenant attentif qui reproduit exactement le format illustré dans l’exemple.
  - **Remédiation** : Harmoniser consigne, exemple visible et tests : soit accepter aussi les commandes complètes en variante/préfixe (ou exiger explicitement *« uniquement le nom du cmdlet, sans paramètres »* à la fois dans les questions 3–5 ET dans l’exemple visible `examples[0].stdin`).

- **`PED-C01-01` — Gravité : `ÉLEVÉE` — Incohérence interne sur le nombre d’outils Windows en Chapitre 1 (4 annoncés vs 5 listés vs `formules.html`)**
  - **Preuves** : [chapitres-1-3.js:110-117,136,165](file:///home/rd/Desktop/proba/server/content/b1-admin-windows/chapitres-1-3.js#L110-L165) (`chapitre1.html:145-147,393,462`), [formules.html:83](file:///home/rd/Desktop/proba/b1-admin-windows/chapitres/formules.html#L83), `Chap. 1_Intro_Admin_Windows.pdf` slide 8. La checklist annonce *« les quatre outils »*, le §3 en liste 5 en extrayant l’*Observateur d’événements* hors du *Gestionnaire de l’ordinateur* et en supprimant le *Gestionnaire de sécurité* toujours présent dans `formules.html` et le PDF.
  - **Impact** : Confusion conceptuelle immédiate au Ch. 1 (notamment face au QCM demandant où se trouve l’Observateur d’événements).
  - **Remédiation** : Restaurer fidèlement les 4 outils du support dans `chapitres-1-3.js` (ou présenter PowerShell dans une sous-section dédiée comme interface CLI transverse) et aligner `formules.html` et la checklist.

- **`EXO-C01-02` — Gravité : `MOYENNE` — Effet « copie-colle » dû aux rappels de cours dans les énoncés + tolérances rigides (`aw-c3-e2`, `aw-c5-e2`, `aw-c1-e1`)**
  - **Preuves** : Dans [server/exercises/b1-admin-windows.js](file:///home/rd/Desktop/proba/server/exercises/b1-admin-windows.js) (`aw-c1-e1:12`, `aw-c2-e2:233`, `aw-c4-e1:505`, `aw-c5-e1:671`, `aw-c6-e2:889`, `aw-c6-e3:946`), les paragraphes « Rappel du cours » donnent verbatim les réponses aux questions suivantes. En outre : `aw-c3-e2:414` impose `"domaine prive public"` dans cet ordre exact ; `aw-c5-e2:751` rejette `"2012R2"` ; `aw-c1-e1:45,50` duplique des variantes (`materiel||materiel`, `securite||securite`).
  - **Impact** : Validation factice qui teste la lecture immédiate plutôt que la mémorisation/compréhension ; rejets injustifiés sur variantes orthographiques valides (`2012R2`).
  - **Remédiation** : Retirer les réponses littérales des rappels (ne laisser que la règle générale), ajouter les variantes d’ordre/casse (`2012R2`, ordres des 3 profils), nettoyer les variantes dupliquées.

- **`SRC-C01-01` — Gravité : `MOYENNE` — Omissions du support Ch. 3 (`Domaine local`/`Universelle`, complexité MDP) et promesse non tenue en Ch. 2 (`Équivalence Server 2022 / 2025`)**
  - **Preuves** : [chapitres-1-3.js:219-220](file:///home/rd/Desktop/proba/server/content/b1-admin-windows/chapitres-1-3.js#L219-L220) (titre promettant des équivalences 2022/2025 absentes du contenu) ; [chapitres-4-6.js:420-423](file:///home/rd/Desktop/proba/server/content/b1-admin-windows/chapitres-4-6.js#L420-L423) (omission des étendues `Domaine local` et `Universelle`, de la règle de complexité MDP de `Chap. 3.pptx` slide 13, et du profil itinérant pourtant testé dans `aw-c6-e3` Q6).
  - **Impact** : Lacunes d’examen sur les étendues de groupes AD et les profils utilisateurs.
  - **Remédiation** : Compléter Ch. 2 avec un tableau succinct des éditions/changements 2012 R2 → 2022/2025 (ou ajuster le titre), et ajouter en Ch. 6 les 3 étendues de groupes, la complexité par défaut AD, et la définition du profil itinérant.

- **`PED-C01-02` — Gravité : `FAIBLE` — Fautes d’orthographe et badge `Accès libre` absent de `index.html`**
  - **Preuves** : `"Je distinguez"` en `chapitres-1-3.js:164` (`chapitre1.html:461`) et `chapitres-4-6.js:483` (`chapitre6.html:435`) ; `b1-admin-windows/index.html:97` affiche une icône cadenas et « Chapitre » sur le Ch. 1 au lieu de « Accès libre » visible sur `sommaire.html:69`.
  - **Impact** : Défaut de finition éditoriale et mauvaise indication de la gratuité du Ch. 1 sur la page d’accueil.
  - **Remédiation** : Corriger `"Je distingue"` et homogénéiser le badge du Ch. 1 entre `index.html` et `sommaire.html`.
