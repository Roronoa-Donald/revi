# Vague 2 — rapport de fin de cours : `b1-python` (migration générateur + Ch.1 à 6 + Skulpt VFS/JSON)

Branche locale `vague-0` (aucun push, aucune fusion dans `main`).

## Préalables exécutés (Tâches 1 & 2)
- **Tâche 1 — Vérifications de clôture manquantes sur `b1-algo` (signalées sans les refaire)** : d’après `RAPPORT_b1-algo.md` et l’historique `vague-0` (`de7a5aa6`), manquent : (1) relecture indépendante du `git diff` des tests modifiés, (2) contrôle dédié `git diff --stat` de `scripts/course-kit.js` et `server/exercises/method-check.js` confirmant qu’aucune autre page n’a changé, (3) `npm run build`, (4) `leak_check` dédié, (5) scan d’émojis dédié, (6) captures de contraste de `b1-algo`.
- **Tâche 2 — Contrôle anti-fuite (`scripts/check-test-leaks.js`, commit `5daaf960`)** : 163 exercices inspectés sur `b1-linux` (Ch.1–6) et `b1-algo` (Ch.1–10) ; 15 constats HIGH détectés et corrigés (`lx-c2-e5`, `lx-c2-e7`, `lx-c2-e9`, `lx-c4-e10`, `lx-c4-e12`, `lx-c5-e6`, `lx-c5-e7`, `lx-c6-e4`, `lx-c6-e10`, `lx-c6-e13`, `algo-c1-e5`, `algo-c2-e4`, `algo-c5-e4`, `algo-c7-e5`) → `0 HIGH`, preuves et pages régénérées.

## Livré (`b1-python`)
- **Migration vers le générateur (`scripts/generate-courses.js`)** : `server/content/b1-python.js`, `server/content/b1-python/pages.js`, `chapitre1.js..chapitre6.js`, `chapitre1-exercices.js..chapitre6-exercices.js`, `notions.json` (`migrated["1".."6"] = true`, `review.status: "a-relire-par-un-humain"`). Les 13 pages HTML et `cours.css` sont 100 % générées (et `b1-python` passe en `slug: 'al'` pour la parité `<header class="alnav">`).
- **Exécution locale Skulpt étendue (`assets/js/engines/skulpt-vfs.js` + `skulpt-worker.js` + `tests/skulpt-vfs-json.test.js`)** : avant intervention, Skulpt échouait sur `open(..., "w"/"a", encoding="utf-8")` et `import json` (tous les exercices du Ch.5 plantaient localement). Ajout d’un système de fichiers virtuel isolé en RAM par exécution (`open` modes `r`/`w`/`a`/`x`, `encoding`, `with`, itération, `FileNotFoundError`) et du module `json` (`dumps`, `loads`, `dump`, `load`, `JSONDecodeError`). Les 37 exercices Python passent 100 % à l’identique dans **CPython 3** et **Skulpt**.
- **Chapitres 1 à 6 au gabarit V2 (48 exercices = 37 Python + 11 grilles guidées `analyse`, 60 QCM réfutés)** :
  - **Identifiants historiques tous conservés (0 retrait, 0 migration de base)** : `py-c1-e1..e3` à `py-c6-e1..e3`. `py-c1-e1` reste au Ch.1 (gratuit) sans `def` ; `py-c3-e1` (`calcul_statistiques` sur listes) déplacé au Ch.4 via `idChapter: 3` ; `py-c3-e2` résolu par garde `if b == 0` (sans `try`) ; `py-c3-e3` sans ternaire ; **`json` enseigné au Ch.5 Bloc 4 avant `py-c5-e3`** ; `UnboundLocalError` réellement enseigné au Ch.3 et aucun `**kwargs` promis à tort.
  - **Exigences d’audit préservées** : F32, F85 (voyelles `Bonjour Python` → 5, `Été` → 0, `BONJOUR` → 3), F86 (`int("Jean, 15\n".split(",")[1])` = 15, `rstrip`, `Résumé essentiel`), F87 (QCM boucles `-2` et `6`), F88 (`prix_ht * 1,18` → tuple), F89 (`-3 // 2`, `7.0 // 2`), F90 (`Valeur par défaut mutable` + `is None`), T3 (métaphore boîte étiquetée avant référence mémoire), 10/10 réponses QCM Ch.1 (`python-qcm-chapitre1-lot3`).
- **Outil de contrôle** : `scripts/check-python-chapter.js` (contrat V2, porte G8 QCM, double exécution CPython 3 + Skulpt VFS/JSON des solutions et starters, 0 émoji).

## Vérifié (commandes exécutées, dernière passe)
| Contrôle | Sortie exacte |
|---|---|
| `node scripts/generate-grading-evidence.js --verify` | `VÉRIFIÉ : 0 suspendu / 1413 exercices actifs, 484/484 empreintes et preuves runtime à jour` (`python`: `73/73 passed, 0 failed`, exit 0) |
| `npm run courses:check` | `[ok] cours à jour (875 pages, 67 cours)` (exit 0) |
| `npm run labs:check` | `[ok] ateliers à jour (1413 exercices, 69 cours)` (exit 0) |
| `node scripts/check-python-chapter.js all` | 6/6 chapitres `[OK]` (4 blocs, 10 QCM G8, 8 exercices CPython + Skulpt, starters rejetés, 0 émoji, exit 0) |
| `node scripts/check-test-leaks.js --course b1-python` | `48 exercice(s) inspecté(s), HIGH (bloquants) : 0` (exit 0) |
| `node scripts/lint-course-dictates-exercise.js --course b1-python` | `37 exercice(s) contrôlé(s), 0 constat(s) dont 0 bloquant(s), 0 erreur(s)` (exit 0) |
| Scan d’émojis (`b1-python/` + `server/content/b1-python/` + Skulpt) | `33 fichier(s) scanné(s), 0 émoji(s)` (exit 0) |
| `npm run build` | `1478 fichiers copiés, 937 HTML avec auth injectée` (exit 0) |
| `node scripts/smoke-code-lab.js b1-python` | 7/7 pages OK (`atelier.html` + `chapitre1..6.html`, `8 éditeur(s), 24 panneaux, repli 0, tuteur oui`, exit 0) |
| `npm test` | `tests 11613, suites 37, pass 11610, fail 0, skipped 3` (exit 0) |

## Non vérifié / limites de la preuve
- **Revue visuelle humaine & captures A4/contraste** : aucune capture d’écran manuelle ni validation visuelle humaine effectuée sur `b1-python` (contraste CSS tokens/accent et chargement Monaco/grilles en Chromium vérifiés automatiquement par `accessibility-ui.test.js` et `smoke-code-lab.js`).
- **Base PostgreSQL réelle / exécution production** : hors périmètre de cette reconstruction locale.
- **`py-c6-e3` (`racine(n)`)** : en Python, `math.sqrt(-4)` lève déjà nativement `ValueError` ; le starter a été passé à `pass` (0 test caché validé), mais une solution qui écrirait uniquement `return math.sqrt(n)` sans `raise ValueError` explicite passerait les tests fonctionnels (noté par le relecteur Ch.6).

## Coût mesuré (transcriptions JSONL d’Antigravity : session principale `47805ead-...` jusqu’au step 384 + 6 relecteurs)
| Poste | Appels LLM | Sortie (`output_tokens`) | Entrée non cachée (`input_tokens`) | Cache lu (`cache_read_tokens`) |
|---|---:|---:|---:|---:|
| Session principale — Tâche 2 anti-fuite `b1-linux`/`b1-algo` (≈) | 20 | 15 379 | — | — |
| Session principale — Skulpt VFS/JSON (`skulpt-vfs.js` + tests, ≈) | 11 | 25 138 | — | — |
| Session principale — Ch.1–6 rédaction + 1 cycle de correction (≈) | 17 | 132 836 | — | — |
| Session principale — migration, transverses, vérifications (≈) | 66 | 48 330 | — | — |
| **Sous-total session principale (relevé avant rapport/commit)** | **114** | **221 683** | **557 433** | **31 085 019** |
| **6 relecteurs indépendants A.6 (`code-reviewer`, Ch.1–6)** | **18** | **116 436** | **329 614** | **321 336** |
| **TOTAL session (y compris Tâche 2)** | **132** | **338 119** | **887 047** | **31 406 355** |
| **TOTAL `b1-python` seul (hors Tâche 2 anti-fuite)** | **112** | **322 740** | — | — |

- **Moyenne tout compris par chapitre (`b1-python` seul, 6 chapitres, Skulpt VFS + migration + transverses + vérifications inclus)** : **53 790 jetons de sortie / chapitre** (`322 740 / 6`, cible propriétaire ≤ 100 000 / chapitre).
- Ventilation par chapitre (sortie principale ≈ + relecteur exact) : Ch.1 `31 371 + 21 800 = 53 171` (4 P1, 4 P2, 1 cycle) · Ch.2 `20 493 + 20 512 = 41 005` (4 P1, 5 P2, 1 cycle) · Ch.3 `19 701 + 20 141 = 39 842` (2 P1, 5 P2, 1 cycle) · Ch.4 `17 483 + 20 795 = 38 278` (2 P1, 4 P2, 1 cycle) · Ch.5 `22 311 + 16 765 = 39 076` (3 P1, 5 P2, 1 cycle) · Ch.6 `21 477 + 16 423 = 37 900` (3 P1, 3 P2, 1 cycle).

## Décisions / validations qui reviennent au propriétaire
1. **Déplacement de `py-c3-e1` (`calcul_statistiques`) au Ch.4 (`idChapter: 3`)** et **retrait de `def` dans `py-c1-e1`** : identifiants et progression préservés (zéro migration de base), conformément à « le cours dicte l’exercice ». À valider.
2. **Extension locale Skulpt (`assets/js/engines/skulpt-vfs.js`)** : système de fichiers virtuel en RAM + module `json` pour permettre d’exécuter le Ch.5 et `py-c6-e6` dans le navigateur sans serveur. À valider.
3. **`notions.json` de `b1-python`** : conservé au statut `a-relire-par-un-humain` pour validation humaine.
4. **Tests modifiés (aucune exigence relâchée, raison écrite en commentaire)** : compteurs catalogue (`465→484` code, `918→929` grilles, `298→304` chapitres, `49→50` cours à grilles) dans `grading-prelot3`, `grilles-confidentialite-lot1-partie3`, `code-lab-formative-lot1-partie3` ; renforcements `qcm-refutation-citations` (+6 pages `b1-python`) et `smoke-code-lab` (7 pages `b1-python`) ; adaptation `course-dictates-exercise` acceptation 2 (0 constat sur `b1-python` + fixture synthétique `json`) et `python-lot2` F222 (vérifie l’absence de `def` en Ch.1 et son enseignement avant `py-c3-e6` en Ch.3).
5. **Suite du chantier** : arrêt ici comme demandé. En attente de ton accord écrit pour engager **`b1-droit`** (Vague 2).
