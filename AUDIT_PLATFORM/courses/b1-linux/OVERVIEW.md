# Audit du cours : b1-linux — Linux B1 — arborescence, droits, comptes et scripts (B1)
> **Navigation Cours `b1-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-linux` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **56** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **32/56 (57.1 % strict)**, **43/56 (76.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[19, 19, 18, 0]` |
| **Flashcards** | **28** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (shell: 18) totalisant **71** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `shell` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant & titre** : `b1-linux` — « Linux B1 — arborescence, droits, comptes et scripts » (`server/content/b1-linux/pages.js:80`).
- **Niveau & mode** : `B1`, mode **généré** (`server/content/b1-linux*.js` → `scripts/generate-courses.js` → `b1-linux/**/*.html`).
- **Domaine & langage d’exercice** : Administration système **GNU/Linux** (Debian 12, arborescence, permissions, comptes) pratiquée en **Bash (`shell`)** dans `server/exercises/b1-linux.js`.
- **Volumétrie vérifiée** :
  - 6 chapitres (`chapitre1.html` à `chapitre6.html`), 13 pages HTML générées (`index.html`, `sommaire.html`, `chapitre1..6.html`, `cartes.html`, `formules.html`, `simulateur-examen.html`, `exercices/exercices.html`, `atelier.html`).
  - **56 QCM de chapitres** (Ch. 1 : 8 ; Ch. 2 : 10 ; Ch. 3 : 10 ; Ch. 4 : 8 ; Ch. 5 : 10 ; Ch. 6 : 10) + **10 QCM d’examen sécurisés** (`data-mastery="1" data-secure="1"`, issus de `server/content/b1-linux/pages.js`).
  - **29 cartes de révision** (`b1-linux/chapitres/cartes.html`).
  - **18 exercices codés** (`lx-c1-e1` à `lx-c6-e3`, 3 par chapitre, niveaux `n1` à `n4`, tous en `shell`) + 2 examens blancs (8 exercices) + 3 blocs d’exercices supplémentaires et 1 projet intégrateur (« Audit de sécurité d’un parc ») dans `exercices/exercices.html`.
- **Prérequis déclarés vs réels** :
  - *Déclarés* : débutant Linux B1 ; la syntaxe de script Bash est formellement annoncée comme enseignée au **Chapitre 6 §4** (`chapitres-1-3.js:145`, `chapitres-4-6.js:454`).
  - *Réels* : dès les **Chapitres 1, 2 et 3**, l’apprenant doit écrire des algorithmes Bash non triviaux (tableaux indexés `lx-c1-e3`, tableaux associatifs `declare -A` en `lx-c2-e3`, tri de tableau + conversion Kio/Mio en entiers 64 bits `9223372036854775807` + protection `10#$n` en `lx-c3-e2`).
- **Appréciation globale** : **Bon contenu théorique sur l’administration Linux (qui corrige même plusieurs erreurs techniques des PDF sources sur `ctime`, MD5 et `UID_MIN`), mais gravement désorganisé côté pratique : les exercices de `chmod` (enseignés au Ch. 6) sont placés au Ch. 4 (*Installer Debian 12*), les exercices du Ch. 6 dérivent sur un script de flotte automobile (`TOYOTA HYBRIDE`) sans lien avec Linux et ont des `takeaway` faux, Bash est exigé 5 chapitres avant d’être enseigné, des backticks Markdown bruts apparaissent dans 5 indices HTML, et le projet intégrateur comporte un bug critique d’indice (`${droits:8:1}` au lieu de `7`).**

---


---

## CONSTATS_PROVISOIRES

| ID | Gravité | Catégorie | Preuves exactes | Impact | Remédiation |
|---|---|---|---|---|---|
| `PED-C04-10` | **CRITIQUE** | Désalignement chapitres ↔ exercices (`chmod` au Ch. 4, voiture au Ch. 6) | `server/content/b1-linux/chapitres-4-6.js:19-180` (Ch. 4 = *Installer Debian 12*) vs `server/exercises/b1-linux.js:576-780` (`lx-c4-e1..e3` = `chmod` / droits) ; `lx-c2-e1..e2` testent déjà `rwx`/octal au Ch. 2 ; `lx-c6-e3` (`L1088`) = flotte automobile `TOYOTA HYBRIDE`. | L’apprenant est évalué au Ch. 2 et au Ch. 4 sur des notions non enseignées avant le Ch. 6, et termine le TP Linux sur un exercice automobile hors-sujet. | Déplacer `lx-c4-e1..e3` vers le Ch. 6 (et déplacer les droits `lx-c2-e1..e2` après leur enseignement), créer 3 vrais exercices Debian/APT/fichiers de config pour le Ch. 4, et remplacer `lx-c6-e3` par un vrai script d’administration (logs/droits/services). |
| `EXO-C04-12` | **CRITIQUE** | Bug off-by-one dans le projet intégrateur (`${droits:8:1}`) | `server/content/b1-linux/pages.js:714, 723, 765` : `droits` fait 9 caractères (`rwxr-x---`), et le corrigé teste `if [ "${droits:8:1}" = "w" ]; then`. | L’indice 8 (0-based) est `x` des autres, pas `w` (indice 7) ! La détection de permission dangereuse échoue sur 100 % des entrées. | Corriger `pages.js:723` et `L765` en indice `7` (`${droits:7:1}`) et expliciter le comptage `0..8`. |
| `LANG-C04-05` | **CRITIQUE** | Rupture Bash avancé exigé avant Ch. 6 §4 | `chapitres-1-3.js:145` & `chapitres-4-6.js:454` (Bash formellement enseigné en Ch. 6 §4) vs `server/exercises/b1-linux.js:122, 269, 419` (`lx-c1-e3` tableaux, `lx-c2-e3` `declare -A`, `lx-c3-e2` tri + `10#$n` + 64 bits). | Un débutant B1 bloque sur la programmation Bash (`declare -A`, `10#`, `-n` avec `echo`, tri) dès les chapitres 1 à 3 alors qu’il apprend Linux. | Enseigner Bash plus tôt (ou fournir des squelettes guidés avec lecture/boucle/tableaux déjà structurés aux Ch. 1–5) et retirer `declare -A` de `lx-c2-e3`. |
| `EXO-C04-13` | **ÉLEVÉE** | Backticks Markdown bruts & collisions KaTeX `$ ... $` dans les indices et Ch. 5 | `b1-linux/chapitres/chapitre1.html` (`lx-c1-e1` hint `$` + backtick), `chapitre2.html` (`lx-c2-e1`, `lx-c2-e3`), `chapitre3.html` (`lx-c3-e1`), `chapitre4.html` (`lx-c4-e1`), `chapitre5.html` (`lx-c5-e3` + `$6$` dans le cours `3` paires `$...$` hors `<code>`). | Affiche des backticks littéraux non interprétés à l’élève et expose les expressions `$...$` au rendu LaTeX KaTeX. | Remplacer tous les backticks `` `...` `` des `hints` par `<code>...</code>` (sans Markdown brut) et isoler les `$var`/`$6$` dans `<code>`. |
| `EXO-C04-14` | **MOYENNE** | `takeaway` faux en Ch. 6 + starter typo + règle `//bin` omise du `brief` (`lx-c1-e1`) | `server/exercises/b1-linux.js:1030-1151` (`lx-c6-e2` et `lx-c6-e3` citent `while IFS= read -r` et `IFS=";"` absents des exercices) ; `lx-c6-e3` starter `# À complémenter` ; `lx-c1-e1` (`L24-75`) omet la concaténation brute `//bin` du `brief`. | Enseigne de faux bilans en fin d’exercice (`lx-c6-e2/e3`) et fait échouer un apprenant qui normalise `/ + bin` en `/bin` dans `lx-c1-e1`. | Réécrire les `takeaway` de `lx-c6-e2` et `lx-c6-e3`, corriger `# À compléter`, et mentionner explicitement `//bin` (ou normaliser) dans le `brief` de `lx-c1-e1`. |
| `EXO-C04-15` | **MOYENNE** | Contradiction et code fragile dans `exercices.html` (`pages.js`) | `server/content/b1-linux/pages.js:690-697, 727` (`declare -A` dans le corrigé de Raisonnement vs « pas de tableaux associatifs » demandé ensuite ; `#4` incomplet ; `L528` `"Salut, "` non demandé). | Modèles incohérents et sortie non triée dans `for type in "${!effectifs[@]}"`. | Aligner énoncés et corrigés dans `exercices.html` sans `declare -A`. |
| `PED-C04-11` | **MOYENNE** | Anticipations transversales Ch. 3 §6 & `lx-c3-e3` | `chapitres-1-3.js:511` (`Motifs Bash, unités binaires et /etc/passwd pour l'atelier` en fin de Ch. 3) + `lx-c3-e3` (`/etc/passwd` testé au Ch. 3 avant le Ch. 5). | Fragmentation artificielle du cours pour coller a posteriori à des exercices mal placés. | Rapatrier `/etc/passwd` uniquement au Ch. 5 (`lx-c5-*`) et recentrer `lx-c3-e3` sur `find`/redirections/liens. |
| `PED-C04-12` | **FAIBLE** | Fautes de français et mélange tu/vous | `chapitres-4-6.js:159` (`Je distinguez`), `L457` (`quel interpréteur exécuter`), `chapitres-1-3.js:540` (`suffisent`), `L587` (`la installation`), `L380` (`passe au`). | Défauts linguistiques visibles dans les chapitres 3, 4 et 6. | Corriger les 4 coquilles et passer les `bandrow` au vouvoiement. |
| `SRC-C04-05` | **ÉLEVÉE** | Omission de « Gérer les processus » (`Chap.1_Systeme_Linux.pdf`) | `/home/rd/Desktop/proba_archives_raw/cours B1 IT/LINUX/Chap.1_Systeme_Linux.pdf` (« Gérer les processus » dans les objectifs généraux) vs `server/content/b1-linux/` (absent des 6 chapitres). | Compétence fondamentale d’administration Linux B1 (`ps`, `top`, `kill`, signaux) annoncée dans le support officiel mais absente. | Ajouter une section (ou un module/atelier) sur la supervision et l’arrêt des processus (`ps`, `top`, `kill`). |
| `SRC-C04-06` | **FAIBLE** | Omissions mineures des PDF (`testing`/`unstable`, `full-upgrade`, `which`) — compensées par d’excellentes corrections | `Chap.3_Installation_Debian_12.pdf` (`Trixie`/`Sid`, `apt full-upgrade`), `Chap.4_Commandes_de_Base_Unix.pdf` (`which`/`witch`). En positif, corrections exactes de `-ctime`, hash `/etc/shadow` et `UID_MIN`. | Impact mineur ; travail d’assainissement scientifique très appréciable sur Ch. 3 et Ch. 5. | Mentionner `which` / `command -v` et `apt full-upgrade` en encadré rapide. |
