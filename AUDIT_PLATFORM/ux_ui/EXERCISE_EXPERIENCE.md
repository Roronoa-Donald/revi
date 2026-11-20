# Audit de l'Expérience Utilisateur des Exercices et des Ateliers de Code (`ux_ui/EXERCISE_EXPERIENCE.md`)

> [!IMPORTANT]
> **Périmètre audité** : Ergonomie cognitive et fonctionnelle du widget Code Lab ([assets/js/code-lab.js](file:///home/rd/Desktop/proba/assets/js/code-lab.js), [assets/css/code-lab.css](file:///home/rd/Desktop/proba/assets/css/code-lab.css)), des pages `atelier.html` (`69` cours), du simulateur SQL ([b1-sql/atelier.html](file:///home/rd/Desktop/proba/b1-sql/atelier.html)) et des 2 modules spéciaux (`preparation-web` et `epreuves`), appuyée par les captures Chromium Headless ([04_b1_python_ch1_lab.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/04_b1_python_ch1_lab.png), [05_b1_droit_ch1_analyse_monaco.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/05_b1_droit_ch1_analyse_monaco.png), [07_b1_sql_simulator.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/07_b1_sql_simulator.png), [09_epreuves_exam_simulator.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/09_epreuves_exam_simulator.png)).
> **Constats consolidés de Niveau 3** : `UX-003`, `UX-004`, `UX-012`, `UX-013`, `UX-018`, `MON-001` à `MON-018`, `EXO-005`, `LANG-002`, `LANG-004`.

---

## 1. Dissonance Cognitive Majeure : Un IDE de Programmation (`Monaco`) Imposé sur `848` Exercices Textuels Non-Code (`UX-003`, `MON-001` — CRITIQUE, CONFIRMÉ)

Sur **47 cours sur 69 (`848 / 1 268` exercices = `66,9 %`)**, l'apprenant qui étudie le Droit, le Français Professionnel, l'Anglais, la Comptabilité ERP, l'Ingénierie du Besoin, l'Apprentissage cognitif ou le Management Agile se retrouve face à **Monaco Editor** (l'éditeur de code de VS Code, pesant ~13 Mo) configuré en `plaintext` avec :
- Numérotation de lignes de code (`1, 2, 3...`), police à chasse fixe `JetBrains Mono`, indentation par tabulations et curseur de code ([05_b1_droit_ch1_analyse_monaco.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/05_b1_droit_ch1_analyse_monaco.png)).
- Des commentaires de code `# [Question 1] ...` suivis de `Réponse : ` qu'il ne doit surtout pas effacer ni décaler sous peine de perturber la correspondance ligne à ligne de `normaliseAnalyse` ([server/exercises/runner.js:53-89](file:///home/rd/Desktop/proba/server/exercises/runner.js#L53-L89)).
- Une console de sortie affichant des onglets techniques (`Sortie`, `Tests`, `Tuteur IA`) hérités d'un compilateur.

### 1.1 Le mensonge d'interface des pages `atelier.html` et `index.html` (`UX-004`, `LANG-002`, `LANG-004` — CRITIQUE / MOYENNE, CONFIRMÉ)

Cette dissonance est aggravée par le fait que les pages entourant l'éditeur promettent explicitement un environnement d'exécution de code :
1. **`41 / 47` cours `analyse` (`87,2 %`)** promettent dans leurs pages (`24` pages `index.html`, `29` `lead`, `accueil.js`, `exercices.html`) un *« Atelier de Code »*, des *« exercices Python 3 »* ou un *« interpréteur en direct »* (`LANG-002`).
2. **`18` pages `atelier.html` en mode `analyse`** affichent au-dessus d'un éditeur purement textuel la consigne : *« Entrée du programme (STDIN) — Saisissez ici les lignes que lira input() / Ctrl + Entrée pour exécuter »* (`LANG-002`).
3. **`20` pages `atelier.html` en mode `analyse`** conservent l'attribut `data-languages="1"` (`LANG-004`), affichant un menu déroulant de sélection de langage de programmation totalement inopérant.
4. Dans les cours B3 (`b3-cryptographie`, `b3-windows-server`, `b3-cloud-aws`, `b3-cloud-azure`, `b3-google-cloud`), `atelier.html` pré-remplit même le champ `data-stdin` avec de fausses commandes CLI (`openssl dgst -sha256...`, `CMD New-ADUser...`, `az group create...`) face à un éditeur `data-language="analyse"` qui n'exécute aucune commande (`SRC-028`).

---

## 2. Friction d'Interaction dans les `3`Exercices par Chapitre (`code-lab.js`)

### 2.1 Instanciation simultanée de 3 à 4 éditeurs Monaco par page (`MON-007`, `UX-012` — ÉLEVÉE, CONFIRMÉ)

Dans chaque page de chapitre (`chapitre1..6.html`), [scripts/generate-code-labs.js](file:///home/rd/Desktop/proba/scripts/generate-code-labs.js) injecte 3 widgets `<div class="lab" data-lab>` empilés verticalement en bas de page. Dès le chargement du chapitre, [assets/js/code-lab.js:684-694](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L684-L694) instancie immédiatement **3 éditeurs Monaco complets en parallèle** (sans `IntersectionObserver` ni chargement différé), consommant ~45 à 60 Mo de mémoire DOM/JS avant même que l'apprenant ait commencé à lire la leçon.

### 2.2 Piège du défilement vertical (Scroll-Trapping) et hauteur fixe de 260 px (`MON-008`, `UX-013` — MOYENNE, CONFIRMÉ)

1. Dans [assets/css/code-lab.css:98-105](file:///home/rd/Desktop/proba/assets/css/code-lab.css#L98-L105), la zone d'édition `.lab__editor` est contrainte à une hauteur étroite (`min-height: 240px; height: 260px`) sans poignée de redimensionnement (`resize: vertical` absent). Pour un starter de 25 à 35 lignes (comme les 6 questions + énoncés d'un exercice `analyse` ou une classe Java/C#), l'étudiant ne voit qu'un tiers du texte à la fois.
2. Dans [assets/js/code-lab.js:206-222](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L206-L222), Monaco est créé sans `scrollbar: { alwaysConsumeMouseWheel: false }`. Lorsque l'étudiant fait défiler la page du chapitre à la molette ou au pavé tactile et que son curseur survole l'un des 3 éditeurs Monaco, l'éditeur capture l'événement `wheel` et bloque le défilement de la page.

### 2.3 Réinitialisation destructive sans confirmation (`MON-012` / `UX-018` — FAIBLE, CONFIRMÉ)

Le clic sur le bouton **« Réinitialiser »** ([assets/js/code-lab.js:304-312](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L304-L312)) écrase immédiatement le code de l'apprenant par `starter` et supprime le brouillon `localStorage` sans aucune boîte de dialogue de confirmation (`confirm()`) ni possibilité d'annulation après rechargement.

---

## 3. Expérience de l'Atelier Libre (`atelier.html`) : Promesse d'Exécution vs Panne 503 (`MON-004`, `MON-009` — CRITIQUE, CONFIRMÉ)

Sur les **69 pages `atelier.html`** (hors `b1-sql/atelier.html` qui dispose de son propre simulateur SQLite `sql.js`), l'apprenant qui clique sur **« Exécuter le code »** :
- S'il est dans l'un des **47 cours `analyse`**, le bouton « Exécuter » est masqué ou inopérant puisqu'il n'y a aucun test rattaché à l'atelier libre (`data-exercise-id` absent sur `atelier.html`) ! Or dans `code-lab.js`, le mode `analyse` ne fait que comparer la saisie aux `tests` d'un exercice : sur un `atelier.html` sans `data-exercise-id`, un éditeur `data-language="analyse"` ne peut littéralement rien faire (`MON-009` — ÉLEVÉE, CONFIRMÉ).
- S'il est dans l'un des **19 cours de code serveur** (`python`, `shell`, `javascript`, `php`, `c`, `cpp`, `java`, `powershell`, `csharp`) et que Piston/Oanor n'est pas configuré, le clic renvoie systématiquement une erreur **HTTP 503 (`Service d'exécution indisponible`)** ([04_b1_python_ch1_lab.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/04_b1_python_ch1_lab.png)).

---

## 4. Synthèse des Constats Validés (`EXERCISE_EXPERIENCE`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Preuve Visuelle / Fichier |
|---|---|---|---|---|---|
| **`UX-003`** | `UX-003` / `MON-001` | Imposition de Monaco Editor (`plaintext`) pour **848 exercices textuels (`66,9 %`)** de Droit, Français, Anglais, Gestion, etc. | **CRITIQUE** | **CONFIRMÉ** | [05_b1_droit_ch1_analyse_monaco.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/05_b1_droit_ch1_analyse_monaco.png) |
| **`UX-004`** | `UX-004` / `LANG-002` | Promesses trompeuses d'atelier Python/code et consignes STDIN sur **41/47 cours `analyse`** et **18 `atelier.html`** | **CRITIQUE** | **CONFIRMÉ** | `server/content/*/pages/accueil.js` |
| **`MON-009`** | `MON-009` | Atelier libre (`atelier.html`) inutilisable sur les 47 cours `analyse` (absence de `data-exercise-id` et de moteur d'exécution) | **ÉLEVÉE** | **CONFIRMÉ** | [assets/js/code-lab.js:440-485](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L440-L485) |
| **`UX-012`** | `UX-012` / `MON-007` | Instanciation simultanée au chargement de 3 éditeurs Monaco par chapitre (sans lazy-loading) | **ÉLEVÉE** | **CONFIRMÉ** | [assets/js/code-lab.js:684-694](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L684-L694) |
| **`UX-013`** | `UX-013` / `MON-008` | Hauteur fixe étroite (`260px`) sans redimensionnement et capture de la molette de défilement (`alwaysConsumeMouseWheel`) | **MOYENNE** | **CONFIRMÉ** | [assets/css/code-lab.css:98-105](file:///home/rd/Desktop/proba/assets/css/code-lab.css#L98-L105), [assets/js/code-lab.js:206-222](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L206-L222) |
| **`UX-018`** | `UX-018` / `MON-012` | Bouton « Réinitialiser » écrasant le code et le `localStorage` sans demande de confirmation | **FAIBLE** | **CONFIRMÉ** | [assets/js/code-lab.js:304-312](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L304-L312) |
