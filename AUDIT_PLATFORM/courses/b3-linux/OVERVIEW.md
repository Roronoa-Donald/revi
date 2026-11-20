# Audit du cours : `b3-linux` — Linux Avancé B3 (B3)
> **Navigation Cours `b3-linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-linux` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **27/48 (56.3 % strict)**, **35/48 (72.9 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (shell: 18) totalisant **84** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `shell` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **OUI (trompeur)** · Double échappement `&amp;amp;` dans `index.html` : **2** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (PARTIELLEMENT CONFIRMÉ) : (1) Le rapport initial du Cluster 14 indiquait par erreur `0/48 (0,0 %)` de biais de longueur QCM ; la mesure réelle directe établit **`27 / 48 (56,3 % JS)` / `28 / 48 (58,3 % HTML)`** strict. (2) **`REV-P2-01` [CRITIQUE]** : Les **18/18 starters Bash** (`lx3-c1-e1..c6-e3`) commencent par `input_data="$(cat)"`. (3) **Réfutation** : L’allégation de troncature `mastery-card__formula` à `chapitre2.html:470-505` est un faux positif dû au `.slice(0, 120)` du script de pré-briefing (`chapitre2.html` est intact), et `<PID>`/`<commande>` en Ch. 4 Q3 sont bien échappés en `&lt;PID&gt;` dans `chapitre4.html:334`.

---

## OVERVIEW
- **Identifiant et Niveau** : `b3-linux` (`idPrefix: lx3`, niveau Bachelor 3 / `b3`, Cluster 14 — Ingénierie Système, Noyau Linux, Conteneurisation & Durcissement).
- **Titre déclaré** : *« Linux Avancé B3 — Noyau Linux, Systemd, Stockage LVM/RAID, Conteneurs Cgroups v2 & Durcissement Sécuritaire »* (`server/content/b3-linux.js:31`).
- **Architecture de génération** : Module principal `server/content/b3-linux.js` + 13 sous-modules dans `server/content/b3-linux/` (`chapitre1.js` à `chapitre6.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, `pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`, `pages/helpers.js`).
- **Pages HTML servies (`b3-linux/`)** : 15 fichiers (les 13 pages HTML du gabarit B3 incluant `chapitres/examens.html` et `chapitres/exercices.html`, plus `assets/css/cours.css` et `assets/js/cours.js`).
- **Catalogue d'exercices** : `server/exercises/b3-linux.js` agrégeant `server/exercises/b3-linux/chapitre1.js` à `chapitre6.js` (18 exercices, `lx3-c1-e1` à `lx3-c6-e3`, tous déclarés en `language: "shell"` / Bash).
- **Verdict synthétique** : Le cours théorique constitue une excellente synthèse d'ingénierie système Linux de niveau B3 (`/proc` & `strace`, `systemd` & `journald`, `LVM`/`mdadm`/inodes, `namespaces` & `cgroups v2` & `OOM Killer`, `veth`/`bridge`/`ip rule` PBR/`nsswitch.conf`, `sysctl`/PAM/`auditd`), dotée de **48 questions QCM** sans aucun biais de longueur (**0/48 = 0,0 %**, distribution `[12, 12, 12, 12]`) et de **36 flashcards**. Toutefois, l'audit met au jour **quatre problèmes majeurs** :
  1. **Traduction Python → Bash inachevée dans les énoncés et indices des 18 exercices (`shell`) + blocage HTTP 503 sans Piston/Oanor** : les exercices ont été basculés de Python vers `language: "shell"` (avec des solutions officielles toutes générées sous forme d'un parseur `awk` de 35 lignes encapsulé dans Bash), mais **les énoncés (`brief`) et indices (`hints`) donnent toujours des instructions de syntaxe Python** incompatibles avec Bash : `int(val, 16)` (`lx3-c1-e2`), `{nom: requires} dans un dictionnaire` (`lx3-c2-e2`), opérateur Python de division entière `//` (`(total_pv_gb * 1024) // pe_size_mb` dans `lx3-c3-e1`), `int(cpu_quota) / int(cpu_period)` (`lx3-c4-e2`), `split(",")` (`lx3-c5-e3`) ! De plus, `shell` échoue à **0/18 (HTTP 503)** dès que `PISTON_URL` et `OANOR_API_KEY` ne sont pas configurés.
  2. **Contradiction Python 3 vs Bash sur les pages d'accueil, sommaire et catalogue d'exercices** : `pages/accueil.js:110` annonce une *« Console Python 3 avec éditeur intégré pour simuler les métriques du noyau... »* et `pages/examens-exercices.js:211` annonce *« 18 exercices de programmation en Python 3 du cours Linux Avancé B3 »* alors que tous les labs sont en `shell` (Bash).
  3. **Divergence avec le support brut présentiel `Gestion des utilisateurs - L3.pptx` et erreur de classement d'archive** : le dossier `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Linux/` contient `Gestion des utilisateurs - L3.pptx` (14 diapositives sur `useradd`, `usermod -aG`, `/etc/passwd`, `/etc/shadow`, `chage -M 90`, `visudo`, `getent passwd`, `awk -F:`), sujet non traité en tant que tel dans `b3-linux` (qui le considère acquis en B1/B2), ainsi qu'un PDF égaré `Support_Elaboration Document Technique.pdf` appartenant au cours `b3-document-technique`.
  4. **Corruption d'affichage de la carte `mastery` au Chapitre 2** par la regex de `scripts/templates/qcm.js:124-135` sur `Requires= et After=`.

---


---

## CONSTATS_PROVISOIRES

### `EXO-C14-LX3-01` — Indices et énoncés rédigés en syntaxe Python (`int(val, 16)`, `//`, `split(",")`, dictionnaires) dans des exercices Bash (`language: "shell"`), tests cachés piégeux (clés désordonnées et guillemets) et échec HTTP 503 sans Piston/Oanor
- **Gravité** : Critique
- **Preuves** : `server/exercises/b3-linux/chapitre1.js:103` (`lx3-c1-e2` : `int(val, 16)` et soustraction hexadécimale 64 bits hors précision `awk`), `chapitre2.js:90` (`lx3-c2-e2` : `{nom: requires}`), `chapitre3.js:14,45` (`lx3-c3-e1` : opérateur Python `//`), `chapitre4.js:90` (`lx3-c4-e2` : `int(cpu_quota)`), `chapitre5.js:140` (`lx3-c5-e3` : `split(",")`).
- **Impact** : L'étudiant qui code en Bash est induit en erreur par des indices donnant de la syntaxe Python invalide en Bash, se heurte à des tests cachés qui permutent l'ordre des champs `key=value` par rapport à l'exemple visible, et reçoit une erreur HTTP 503 dès que `PISTON_URL` / `OANOR_API_KEY` ne sont pas configurés.
- **Remédiation** : Soit rebasculer ces 18 exercices de parsing/simulation système en **Python 3** (ce qui rend les indices `int(val, 16)`, `//`, `split(",")` et les annonces de `accueil.js:110` 100 % exacts et permet l'exécution navigateur autonome via Skulpt), soit adapter tous les énoncés/indices à la syntaxe Bash/`awk` réelle et garantir que l'ordre des champs dans les tests cachés respecte celui de l'exemple visible.

### `LANG-C14-LX3-01` — Contradiction entre `accueil.js` / `examens-exercices.js` (qui annoncent une « Console Python 3 » et « 18 exercices en Python 3 ») et les ateliers réellement en Bash (`shell`)
- **Gravité** : Moyenne
- **Preuves** : `server/content/b3-linux/pages/accueil.js:110` (*« Console Python 3 avec éditeur intégré pour simuler les métriques du noyau, valider les unités Systemd et auditer les quotas Cgroups v2. »*) et `server/content/b3-linux/pages/examens-exercices.js:211` (`description: 'Répertoire complet des 18 exercices de programmation en Python 3 du cours Linux Avancé B3.'`), face à `b3-linux/atelier.html` (`data-language="shell"`).
- **Impact** : Incohérence directe entre la page d'accueil/sommaire et l'éditeur de code des chapitres.
- **Remédiation** : Aligner `pages/accueil.js:110` et `pages/examens-exercices.js:211` sur le langage effectif des exercices, et corriger les 2 occurrences de `&amp;amp;` dans `b3-linux/index.html`.

### `PED-C14-LX3-01` — Corruption de la carte `mastery` du Chapitre 2 par la regex d'extraction de formules (`qcm.js:124-135`) et omission d'un rappel sur `chage`/`usermod`/`visudo` du support L3
- **Gravité** : Mineure
- **Preuves** : `server/content/b3-linux/chapitre2.js:264` (`"Difficultés à distinguer Requires= et After= ou écriture de chemins relatifs dans les unités de service."` capturé comme formule mathématique par `scripts/templates/qcm.js:124-135`) et `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx` (14 diapositives).
- **Impact** : Affichage dégradé de la bande d'auto-évaluation au Chapitre 2 et absence des commandes `chage -M 90` / `visudo` présentes dans le diaporama L3 de l'enseignant.
- **Remédiation** : Reformuler `chapitre2.js:264` sans le caractère `=` (ex: *« Difficultés à distinguer les directives Requires et After... »*) et ajouter au Chapitre 6 (Section 6.2 PAM ou 6.4 Durcissement) un rappel synthétique sur `chage -M 90`, `passwd -l/-e` et `visudo` issus du support `Gestion des utilisateurs - L3.pptx`.
