# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `docker` (Docker B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `docker`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT
- **Exécution technique des 18 solutions** :
  - Les 18 exercices (`dk2-c1-e1` à `dk2-c6-e3`) ont `lang: 'shell'`. Exécutées directement via `/bin/bash`, **18/18 solutions officielles passent 100 % des cas de test** (108 tests unitaires au total), et **0/18 starter vide ne passe**.
- **Problème majeur n°1 — Piège structurel du starter `input_data="$(cat)"` face aux solutions 100 % `awk`** :
  - Dans les 18 exercices, le code starter fourni à l'étudiant contient (`server/exercises/docker/chapitre1.js:34`, etc.) :
    ```bash
    #!/usr/bin/env bash
    input_data="$(cat)"
    # Écrivez votre traitement Bash ci-dessous (affichage attendu sur stdout)
    ```
  - Or **les 18 solutions officielles suppriment `input_data="$(cat)"` et invoquent directement `awk '...'`** sur le flux `stdin` ! Si un étudiant conserve la ligne `input_data="$(cat)"` pré-écrite dans le starter et écrit une boucle `while read -r line` ou une commande `awk`/`sed`/`grep` en dessous sans préfixer par `printf '%s\n' "$input_data" | ...`, l'entrée standard `stdin` est déjà intégralement consommée par `$(cat)` et son script n'affiche rien.
- **Problème majeur n°2 — Complexité algorithmique hors-sujet en Bash/AWK (vestiges de la version Python)** :
  - **`dk2-c1-e2` (`server/exercises/docker/chapitre1.js:66-125`)** : pour un simple calcul de multiplication $N \times (\text{Disque} + \text{OS})$ de niveau Ch.1 (`n2`), le test caché n°4 (`L96`) s'intitule `"Entiers décimaux au-delà de 2^53"` avec `stdin: "1 9007199254740995 9\n11 5"`. En Python, les entiers sont en précision arbitraire nativement ; mais lors de la traduction automatique en Bash/AWK, l'auteur a dû écrire **45 lignes d'algorithme de multiplication BigInt par découpage de chaînes décimales en tranches de $10^7$ avec propagation de retenue (`add_decimal`, `multiply_decimal`) en AWK** ! Aucun étudiant B2 en cours de Docker ne peut ni ne doit coder une bibliothèque BigInt en AWK pour passer un exercice sur l'empreinte mémoire d'un conteneur.
  - **`dk2-c5-e2` (`server/exercises/docker/chapitre5.js:61-120`)** : demande d'implémenter en Bash/AWK un **algorithme de Kahn (tri topologique avec détection de cycles et file de priorité alphabétique)** sur un graphe de dépendances `depends_on`. Cet exercice d'algorithmique des graphes en AWK (50 lignes de tableaux associatifs multidimensionnels AWK) dépasse totalement les compétences Bash d'un étudiant B2.
  - **`dk2-c3-e1` (`server/exercises/docker/chapitre3.js:5-64`)** et **`dk2-c5-e3` (`server/exercises/docker/chapitre5.js:122-180`)** : exigent des parseurs multi-lignes avec continuation `\` ou remplacement par expressions régulières `match(remaining, /\$\{[A-Za-z_][A-Za-z0-9_]*(:-[^}]*)?\}/)` en AWK.
- **Problème n°3 — Indices (`hints`) rédigés pour Python et paires `$` dans `dk2-c5-e3`** :
  - Les indices de `dk2-c1-e1` (`L51` : *« Utiliser un dictionnaire associant chaque code à son type »*), `dk2-c2-e1` (`L51` : *« Garder un dictionnaire des couches uniques (id_couche -> taille) »*) et `dk2-c4-e2` (`L94` : *« Gérer un dictionnaire associant (port) ou (ip, port) au conteneur propriétaire »*) utilisent la terminologie Python (`dict`, tuple `(ip, port)`).
  - Dans `dk2-c5-e3` (`server/exercises/docker/chapitre5.js:167`), le 3e indice contient deux signes `$` sur la même ligne (`repérer les ${VAR} et ${VAR:-defaut}`), susceptible d'être interprété comme une paire mathématique LaTeX `$...$`.

---
