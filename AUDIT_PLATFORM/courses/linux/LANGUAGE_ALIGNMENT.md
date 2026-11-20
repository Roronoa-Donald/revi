# Audit du cours : linux — Administration Linux B2 (B2) — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `linux`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LANGUAGE_ALIGNMENT

| Notion | Introduite dans la leçon | Expliquée | Illustrée | Pratiquée | Évaluée | Langage / format |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Arborescence FHS & chemins (`pwd`, `/etc`, `/var`) | Oui (Ch1, `chapitres-1-3.js:71-111`) | Oui | Oui | Oui (`lx2-c1-e1..e3` via chaînes) | Oui (Ch1 QCM 1-5, Exam Q1) | Bash / QCM |
| `cp`, `mv`, `rm`, liens durs/symboliques, `find`, `grep` | Oui (Ch2, `chapitres-1-3.js:218-282`) | Oui | Oui | Partiellement (`lx2-c2-e1..e3` sur `stdin`) | Oui (Ch2 QCM 1-8) | Bash / QCM |
| Droits symboliques/octaux (`chmod`, `rwx`), comptes | Oui (Ch3, `chapitres-1-3.js:370-444`) | Oui (coquille `773` `L470`) | Oui | Partiellement (`lx2-c3-e1..e3` conversion texte) | Oui (Ch3 QCM 1-8, Exam Q2/3/6/10) | Bash / QCM |
| IPv4, plages privées, passerelle, SSH | Oui (Ch4, `chapitres-4-6.js:36-85`) | Oui | Oui | Partiellement (`lx2-c4-e1..e3` validation texte) | Oui (Ch4 QCM 1-8, Exam Q4/5) | Bash / QCM |
| **LVM (`pvcreate`, `vgcreate`, `lvcreate`, `lvextend`)** | Oui (Ch4, `chapitres-4-6.js:87-93`) | **Non** (4 lignes de commandes sans concept) | 1 bloc minimal | **Non** (0 exercice) | **Non** (0 QCM, 0 carte, 0 exam) | Shell non pratiqué |
| **Réseau avancé (`nmcli`, `ip route`)** | Oui (Ch4, `chapitres-4-6.js:94-100`) | **Non** (3 lignes de commandes) | 1 bloc minimal | **Non** (0 exercice) | **Non** (0 QCM, 0 carte, 0 exam) | Shell non pratiqué |
| Boucles Bash (`for (( ))`, `while`), `read -r`, `case` | **Tardivement** (Ch5, `chapitres-4-6.js:188-238`) | Oui (à partir de Ch5) | Oui (à partir de Ch5) | **Dès Ch1** (`lx2-c1-e1`) jusqu’à Ch6 | Oui (Ch5 QCM, Exam Q9) | Bash |
| **`cut -c`, `cut -d`, `awk -F`, `printf`, `declare -A`, `${var:i:n}`** | **NON** (absents de Ch1–6 et `formules.html`) | **NON** | **NON** | **Oui** (`lx2-c3-e1/2`, `c4-e1/3`, `exercices.html`) | **Non** | Bash (rupture) |
| `systemctl`, `ps`, `kill`, `crontab`, `journalctl -u` | Oui (Ch6, `chapitres-4-6.js:343-400`) | Oui | Oui | Simulé par `case` (`lx2-c6-e1..e3`) | Oui (Ch6 QCM 1-8, Exam Q7/8) | Bash / QCM |
| **Unités `.service`/`.timer`, `sshd_config`, `fail2ban`** | Oui (Ch6, `chapitres-4-6.js:402-422`) | **Superficielle** (20 lignes groupées) | 2 blocs | **Non** (0 exercice) | **Non** (0 QCM, 0 carte, 0 exam) | Config admin non évaluée |

**Explication des ruptures** :
1. **Rupture outil / langue (`cut`, `awk`, `printf`, `${...}`, `declare -A`)** : le cours enseigne des commandes interactives et du Bash minimal au chapitre 5, tandis que les exercices et `exercices.html` demandent du traitement de chaînes/champs à l’aide de `cut`, `awk`, `printf`, `${var:pos:len}` et de tableaux associatifs jamais présentés dans le cours ni le mémo.
2. **Rupture promesse B2 / évaluation** : les seules notions authentiquement B2 du cours (LVM, `nmcli`, `.service`/`.timer`, `sshd_config`, `fail2ban`) sont cantonnées à deux sous-sections finales de chapitres (Ch4 §4 et Ch6 §5) et ne sont ni récapitulées dans les flashcards/mémo, ni évaluées dans les 58 QCM ou les 18 exercices.
3. **Rupture séquentielle (`read`/`for`/`case` en Ch5 vs exercices Ch1–Ch4)** : l’apprenant doit écrire des boucles `for` et du `case` dès `lx2-c1-e1`, quatre chapitres avant leur enseignement au chapitre 5.
4. **Surface KaTeX (`course-kit.js:655-659`)** : `auto-render` active `$...$` sur `document.body` (excluant `<code>`/`<pre>`), exposant `$#`, `$@`, `$0`, `$1` dans les QCM/cartes de `linux/chapitres/{cartes,chapitre2,chapitre5,chapitre6}.html` ; par simple hasard de séparation par nœuds texte HTML, aucune paire de `$` ne figure aujourd’hui dans un même nœud texte contigu (0 collision active détectée sur les 13 fichiers HTML).

---
