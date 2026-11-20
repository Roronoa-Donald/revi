# Audit du cours : b1-git — Git B1 — versionner, brancher, collaborer (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-git`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

Dossier brut inspecté : `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Git/` (8 fichiers complets).

| Support brut | Contenu réel | Reprise dans `b1-git` | Écarts / Manquants / Améliorations |
|---|---|---|---|
| `TP1.docx` (49 §) | Création dépôt local projet Python, `git init`, `config`, `.gitignore` (`__pycache__/`, `venv/`), `status`, `add`, `commit`, `log` | **Forte** (Ch. 1, 2, 3, 6 : mêmes exemples et pièges) | Le TP1 se fait en projet Python réel, pas en simulateur Bash |
| `TP2.docx` (75 §) | Binôme GitHub, `push -u origin main`, `clone`, conflit simultané et résolution | **Forte** (Ch. 5, projet intégrateur, QCM Ch. 5 q8) | Remplace le vrai binôme GitHub par des dépôts locaux `--bare` |
| `TP3.docx` (84 §) | Workflow branches (`branch`, `checkout -b`, `merge`, `branch -d`) | **Forte** (Ch. 4, `gt-c4-e1..e3`) | Fidèle |
| `TP4.docx` (70 §) | Dépôt distant GitHub + `README.md` + GitHub Pages (`Settings → Pages`) | **Forte** (Ch. 5 & Ch. 6 + QCM examen q10) | Fidèle |
| `TP5.docx` (69 §) | Simulation de conflit Git et résolution guidée | **Forte** (Ch. 4 & Ch. 5 + `gt-c4-e3`) | Fidèle |
| `git_quotidien.pdf` (492 l.) | Support ENSICAEN 2013 : espaces, `add -A`/`.`/`-u`, `reset`, `revert`, `stash`, `rebase`, `cherry-pick`, `clean`, réduction dépôt | **Partielle** (Ch. 2–6) | **Amélioration** : tableau `git add .` actualisé pour Git 2.x (inclut suppressions) et branche `main` au lieu de `master`. **Régression** : `git pull --rebase=preserve` copié tel quel alors qu’il est obsolète. **Omissions** : `cherry-pick`, `rebase -i`, `git clean`, `HEAD` détachée, réduction de taille d’historique. |
| `github-git-aide-mémoire.pdf` (124 l.) | Aide-mémoire officiel GitHub : installation, config, branches, inspection, réécriture | **Bonne** (Ch. 1–6 & `formules.html`) | Manque `git mv` et quelques options d’inspection avancées |
| `Projet Git-Github-vscode.docx` (410 §) | Projet complet **BiblioCampus** (application Python de gestion de bibliothèque universitaire à **3 contributeurs** sous **VSCode** : interface Git VSCode, Pull Requests, revues, issues) | **Absente** | **Omission totale** : ni le projet BiblioCampus à 3 rôles, ni l’interface graphique Git de **VSCode**, ni les **Pull Requests** / revues de code du projet source ne figurent dans le cours publié. |

---
