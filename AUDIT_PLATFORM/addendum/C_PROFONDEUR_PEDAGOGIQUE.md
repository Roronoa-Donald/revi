# Section C — Audit de profondeur pédagogique réel (6 cours, 40 chapitres, 321 notions)

> **Périmètre** : Audit qualitatif de contenu réel (lecture intégrale ligne à ligne des sources de cours, QCM et catalogues d'exercices — **jamais** au nombre de caractères) sur les **6 cours échantillons** : `b1-linux`, `b1-algo`, `b1-python`, `b1-droit`, `docker`, `b3-linux` (**40 chapitres**, **322 QCM de chapitres**, **120 exercices interactifs**, **321 lignes de matrice Notion → Cycle pédagogique**).
>
> **Décisions non négociables du propriétaire appliquées** :
> 1. **Décision 1** : *Le cours dicte l'exercice, jamais l'inverse — un exercice ne peut utiliser qu'un langage, une syntaxe ou une commande déjà enseignés par son cours.*
> 2. **Décision 2 (`b1-algo`)** : *Pseudo-code UNIQUEMENT (ni Pascal, ni Python). La notation du cours (`←`, tableaux indexés à partir de 1, `Échanger`) fait foi : c'est `pseudo-code-engine.js` et la coloration Monaco qui doivent s'adapter au cours, pas l'inverse.*

---

## 1. Index des 6 dossiers détaillés chapitre par chapitre

Chaque cours dispose de son audit exhaustif (grille des **8 critères** par chapitre avec extraits verbatim `fichier:ligne`, verdict motivé par chapitre, et **matrice complète `Notion → Introduite / Expliquée / Illustrée / Pratiquée / Évaluée`** par chapitre) :

| # | Cours | Niveau | Chapitres | QCM ch. | Exos | Lignes matrice Notion | Verdict global | Dossier détaillé |
|---:|---|---:|---:|---:|---:|---:|---|---|
| 1 | `b1-linux` | B1 | 6 | 56 | 18 (`shell`) | **61** | **FRAGILE** *(non conforme Déc. 1)* | [C1_b1-linux.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C1_b1-linux.md) |
| 2 | `b1-algo` | B1 | 10 | 61 | 30 (`algo` ; atelier `python`) | **77** | **FRAGILE** *(non conforme Déc. 1 & 2)* | [C2_b1-algo.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C2_b1-algo.md) |
| 3 | `b1-python` | B1 | 6 | 61 | 18 (`python`) | **56** | **ACCEPTABLE AVEC LACUNES** | [C3_b1-python.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C3_b1-python.md) |
| 4 | `b1-droit` | B1 | 6 | 48 | 18 (`analyse`) | **44** | **FRAGILE** *(Ch.2 & `pages.js` : INSUFFISANT)* | [C4_b1-droit.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C4_b1-droit.md) |
| 5 | `docker` | B2 | 6 | 48 | 18 (`shell`/`awk`) | **45** | **FRAGILE** *(non conforme Déc. 1)* | [C5_docker.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C5_docker.md) |
| 6 | `b3-linux` | B3 | 6 | 48 | 18 (`shell`/`awk`) | **38** | **INSUFFISANT** *(non conforme Déc. 1)* | [C6_b3-linux.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C6_b3-linux.md) |
| **Total** | **6 cours** | **B1–B3** | **40** | **322** | **120** | **321** | **0 SOLIDE · 1 ACCEPTABLE · 4 FRAGILE · 1 INSUFFISANT** | **6 dossiers complets (`C1`–`C6`)** |

---

## 2. Tableau transversal des 8 critères sur les 40 chapitres

Légende : **`O`** = `Oui` · **`P`** = `Partiel` · **`N`** = `Non`.

| Cours (Ch.) | 1. Prérequis annoncés | 2. Notion expliquée avant usage | 3. Exemples résolus pas à pas | 4. Erreurs fréquentes | 5. Analogie | 6. Mnémotechnique | 7. Récapitulatif | 8. QCM compréhension + réfutation distracteurs |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **`b1-linux`** (6) | 0O / 1P / 5N | 0O / 2P / 4N | 0O / 4P / 2N | 6O / 0P / 0N | 3O / 1P / 2N | 4O / 2P / 0N | 6O / 0P / 0N | 0O / 3P / 3N |
| **`b1-algo`** (10) | 0O / 0P / 10N | 0O / 3P / 7N | 3O / 2P / 5N | 10O / 0P / 0N | 7O / 2P / 1N | 2O / 1P / 7N | 10O / 0P / 0N | 0O / 7P / 3N |
| **`b1-python`** (6) | 0O / 1P / 5N | 0O / 1P / 5N | 1O / 5P / 0N | 6O / 0P / 0N | 3O / 1P / 2N | 1O / 2P / 3N | 6O / 0P / 0N | 1O / 3P / 2N |
| **`b1-droit`** (6) | 0O / 1P / 5N | 0O / 1P / 5N | 0O / 6P / 0N | 6O / 0P / 0N | 0O / 0P / 6N | 6O / 0P / 0N | 6O / 0P / 0N | 0O / 0P / 6N |
| **`docker`** (6) | 0O / 0P / 6N | 0O / 4P / 2N | 0O / 5P / 1N | 6O / 0P / 0N | 1O / 0P / 5N | 0O / 0P / 6N | 6O / 0P / 0N | 0O / 1P / 5N |
| **`b3-linux`** (6) | 0O / 0P / 6N | 0O / 4P / 2N | 0O / 3P / 3N | 6O / 0P / 0N | 0O / 1P / 5N | 0O / 0P / 6N | 6O / 0P / 0N | 0O / 0P / 6N |
| **TOTAL (40 ch.)** | **0O / 3P / 37N** *(0 %)* | **0O / 15P / 25N** *(0 %)* | **4O / 25P / 11N** *(10 %)* | **40O / 0P / 0N** *(100 %)* | **14O / 5P / 21N** *(35 %)* | **13O / 5P / 22N** *(32,5 %)* | **40O / 0P / 0N** *(100 %)* | **1O / 14P / 25N** *(2,5 %)* |

---

## 3. Répartition des verdicts sur les 40 chapitres

| Cours | Ch.1 | Ch.2 | Ch.3 | Ch.4 | Ch.5 | Ch.6 | Ch.7 | Ch.8 | Ch.9 | Ch.10 |
|---|---|---|---|---|---|---|---|---|---|---|
| **`b1-linux`** | FRAGILE | **INSUFFISANT** | FRAGILE | **INSUFFISANT** | ACCEPTABLE | ACCEPTABLE | — | — | — | — |
| **`b1-algo`** | ACCEPTABLE | FRAGILE | ACCEPTABLE | FRAGILE | ACCEPTABLE | FRAGILE | **INSUFFISANT** | **INSUFFISANT** | ACCEPTABLE | ACCEPTABLE |
| **`b1-python`** | ACCEPTABLE | FRAGILE | FRAGILE | FRAGILE | **INSUFFISANT** | ACCEPTABLE | — | — | — | — |
| **`b1-droit`** | FRAGILE | **INSUFFISANT** | FRAGILE | FRAGILE | ACCEPTABLE | FRAGILE | — | — | — | — |
| **`docker`** | ACCEPTABLE / FRAGILE* | FRAGILE | ACCEPTABLE / FRAGILE* | **INSUFFISANT** | FRAGILE | ACCEPTABLE / FRAGILE* | — | — | — | — |
| **`b3-linux`** | **INSUFFISANT** | **INSUFFISANT** | FRAGILE | ACCEPTABLE / FRAGILE* | FRAGILE | FRAGILE | — | — | — | — |

*\*Notation `ACCEPTABLE / FRAGILE` : cours théorique acceptable avec lacunes, mais dégradé en `FRAGILE` dès l'inclusion des exercices non conformes à la Décision 1.*
- **Bilan sur 40 chapitres** : **0 `SOLIDE`**, **10 `ACCEPTABLE AVEC LACUNES`** (+ 4 cours théoriques `ACCEPTABLE` rétrogradés `FRAGILE` par leurs exercices), **20 `FRAGILE`** (ou 16 + 4 hybrides), **10 `INSUFFISANT`**.

---

## 4. Cinq enseignements pédagogiques majeurs (prouvés sur pièces)

1. **Conformité de surface vs profondeur didactique réelle** : les deux seuls critères à 100 % (`40/40`) sont **Erreurs fréquentes** et **Récapitulatif**, parce qu'ils sont imposés mécaniquement par le gabarit (`course-kit.js` / boîtes HTML). En revanche, dès qu'un critère exige une véritable ingénierie didactique — **prérequis explicites (`0/40`)**, **explication de chaque notion avant son usage (`0/40`)**, **exemples déroulés pas à pas (`4/40`)**, **QCM expliquant pourquoi les distracteurs sont faux (`1/40`, uniquement `b1-python` Ch.1 gratuit !)** — l'effondrement est massif.
2. **Inversion systématique « l'exercice dicte le cours » (Violation généralisée de la Décision 1)** :
   - **`b1-linux`** : le catalogue d'exercices est décalé de 1 à 4 chapitres par rapport aux leçons (`chmod`/`ls -l` au Ch.2 et au Ch.4 alors qu'enseignés au Ch.6 ; `/etc/passwd` au Ch.3 avant le Ch.5 ; **0 exercice sur Debian 12 au Ch.4**), obligeant les chapitres 1 et 3 à greffer des sections-rustines (`chapitres-1-3.js:131-146,511-533`), pendant que `lx-c2-e3` et `lx-c5-e2` exigent `declare -A` (jamais enseigné) et `lx-c6-e3` traite d'un parc automobile (`TOYOTA HYBRIDE`, `b1-linux.js:1088-1150`).
   - **`docker` et `b3-linux`** : **36 exercices sur 36 (`100 %`)** violent la Décision 1. Les deux cours promettent Python 3 dans leurs métadonnées (`docker.js:47`, `b3-linux.js:42`), livrent des starters Bash piégés par `input_data="$(cat)"` qui vide `stdin`, laissent des indices Python (`int(val, 16)`, `//`, `dictionnaire`), et corrigent tout via des parseurs **`awk`** jamais enseignés (jusqu'à un tri topologique de Kahn en `dk2-c5-e2` et de l'arithmétique 64 bits en `dk2-c1-e2`/`lx3-c1-e2`), sans **aucune** pratique réelle de `docker`, `Dockerfile`, `systemctl`, `mdadm` ou `iproute2`.
   - **`b1-python`** : le cours le plus sain de l'échantillon viole pourtant la Décision 1 dès Ch.1 (`def`/`return` en encadré-rustine `chapitre1.html:285-297`, `pass` avant Ch.2), Ch.3 (`try/except` avant Ch.6, `.append()` avant Ch.4), Ch.4 (`.split()` avant Ch.5) et surtout Ch.5 (`py-c5-e3` exige `import json`, `json.dump`, `json.load`, `dict.values()`, **jamais enseignés** dans tout le cours, `b1-python.js:625-671`).
   - **`b1-droit`** : `dr-c1-e1` (`b1-droit.js:9-47`) reste au format Bash avec la coquille bloquante `arrrete` (`l.16, 42`), des notions du Ch.2 avant le Ch.2 et une contradiction avec la leçon (`chapitres-1-3.js:82`) ; le Ch.2 évalue l'`abrogation` (enseignée au Ch.5) en Q4, checklist et flashcards ; et `pages.js:518-566` bascule sans prévenir du droit togolais (`C-C-O-C`, Cour Suprême) vers le droit français post-2016 (`art. 1217 C. civ.`, `RGPD`/`CNIL 72 h`, `Cour de cassation`).
3. **Rupture frontale de la Décision 2 dans `b1-algo` (cours tri-langage vs moteur et Monaco inadaptés)** :
   - Le cours `b1-algo` mélange encore Pseudo-code, Pascal et Python (avec des sections **100 % Python** aux Ch.4 §3, Ch.6 §2, Ch.7 §2–4, Ch.8 §2–4, Ch.9 §1 & §4, Ch.10 §3–4, `atelier.html` en `data-language="python"`, et 11/61 QCM testant Pascal/Python).
   - Par exécution directe de `PseudoCodeEngine.execute()`, **9 constructions verbatim du cours échouent dans `assets/js/engines/pseudo-code-engine.js`** : `←`, `×`, `≤`, `≥`, `≠`, `−` (lexifiés en `IDENTIFIER` à `pseudo-code-engine.js:97`), tableaux indexés à partir de 1 (`1..n`), `T[i, j]`, `Échanger a et b`, `Sinon Si`, `Selon ... FinSelon`, `Procédure ... FinProcédure`. De même, la regex Monarch de `assets/js/code-lab.js:315-316` rate `Début`, `Écrire`, `à`, `←`, `Échanger`, `Selon`, `Procédure`. Conformément à la **Décision 2**, c'est le moteur et Monaco qui doivent être adaptés au cours (et Pascal/Python intégralement purgés du cours).
4. **Trous d'enseignement sévères dans les leçons elles-mêmes (avant même les exercices)** :
   - `b3-linux` Ch.2 n'affiche **aucun fichier `.service`** et n'explique ni `[Unit]`/`[Service]`/`[Install]`, ni `ExecStart=`, ni `WantedBy=`, ni `systemctl daemon-reload` dans ses 4 sections (`chapitre2.js:25-97`), tout en les évaluant dans 4 QCM sur 8 ; Ch.1 omet `/sys` (pourtant dans le titre) et les états `R/S/D/Z/T`.
   - `docker` Ch.4 omet `-p` (port mapping/NAT) et `:ro` de ses 4 sections (`chapitre4.js:38-180`) tout en les évaluant en Q4/Q7 ; Ch.5–6 omettent les politiques `restart`.
   - `b1-droit` est réduit à 2 courtes sections par chapitre sans aucun exemple résolu dans le corps de leçon ni aucune analogie (`0/6`).
5. **Asymétrie qualité gratuit vs payant & indigence des explications QCM** : sur **322 QCM de chapitres** inspectés, seuls **23 questions (~7,1 %)** réfutent complètement leurs distracteurs — et dans `b1-python`, le taux passe de **10/10 (100 %) au Chapitre 1 gratuit** à **2/51 (3,9 %) sur les Chapitres 2 à 6 payants**. Dans `docker` (`1/48`) et `b3-linux` (`0/48`), les distracteurs sont en outre fréquemment caricaturaux (*miner des cryptomonnaies*, *BIOS*, *Photoshop*, *VLC*, *webcam*, *gzip*).

---

*Voir les 6 dossiers détaillés [C1_b1-linux.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C1_b1-linux.md), [C2_b1-algo.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C2_b1-algo.md), [C3_b1-python.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C3_b1-python.md), [C4_b1-droit.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C4_b1-droit.md), [C5_docker.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C5_docker.md) et [C6_b3-linux.md](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/addendum/C6_b3-linux.md) pour les grilles exhaustives chapitre par chapitre, les extraits `fichier:ligne` et les 321 lignes de matrice Notion.*
