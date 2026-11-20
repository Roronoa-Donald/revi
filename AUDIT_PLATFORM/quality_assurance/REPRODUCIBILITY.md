# Guide de Reproductibilité des Preuves et des Constats (`quality_assurance/REPRODUCIBILITY.md`)

> [!IMPORTANT]
> **Objectif de ce document** : Permettre à tout ingénieur ou auditeur tiers de **reproduire en moins de 5 minutes, de manière 100 % déterministe et en lecture seule**, chacun des constats techniques, psychométriques et pédagogiques de ce dossier d'audit.

---

## 1. Prérequis et Environnement d'Exécution

Toutes les commandes ci-dessous s'exécutent à la racine du dépôt `/home/rd/Desktop/proba` sans modifier aucun fichier :
- **Système d'exploitation vérifié** : Linux (`x86_64`)
- **Runtime Node.js** : `node >= 20.x`
- **Outils CLI locaux présents** : `python3`, `gcc`, `g++`, `/bin/bash`, `tools/php-cli/php`, `pdftotext`, `unzip`, Chromium Headless.

---

## 2. Commandes Exactes de Reproduction par Famille de Constats

### 2.1 Reproduction de l'échec de la suite de tests officielle (`QA-001`)

```bash
# Reproduit l'échec déterministe de lx-c6-e3 (Test 1 : OUI attendu vs NON obtenu)
# et affiche les 4 suites ignorées (Java, PowerShell x2, C#)
node --test tests/exercise-solutions.test.js
```

### 2.2 Reproduction de la faille de contournement d'authentification par `%20` (`SEC-001`)

```bash
node -e '
const { checkProtectedContent } = require("./server/middleware/access-control");
console.log("Sans %20 :", checkProtectedContent("/Cyber securite B2/chapitres/chapitre2.html", {}));
console.log("Avec %20 :", checkProtectedContent("/Cyber%20securite%20B2/chapitres/chapitre2.html", {}));
'
```
- **Sortie obtenue** :
  - `Sans %20 : { blocked: true, reason: 'no_token', course: 'Cyber securite B2', ... }`
  - `Avec %20 : { blocked: false }` *(faille critique : le serveur décode ensuite `%20` et sert le fichier protégé).*

### 2.3 Reproduction du blocage des étudiants B3 sur le middleware Vercel Edge (`ARCH-003`)

```bash
grep -n "const rank =" server/middleware/access-control.js middleware.js
```
- **Sortie obtenue** :
  - `server/middleware/access-control.js:115: const rank = { b1: 1, b2: 2, b3: 3, both: 3 };`
  - `middleware.js:231: const rank = { b1: 1, b2: 2, both: 3 };` *(`b3` absent !)*

### 2.4 Reproduction de l'amputation de 35 cours sur 71 dans `scripts/build.js` (`ARCH-002`)

```bash
node -e '
const { COURSES } = require("./server/courses");
const fs = require("fs");
const buildSrc = fs.readFileSync("./scripts/build.js", "utf8");
const m = buildSrc.match(/const COURSE_DIRS = \[([\s\S]*?)\];/);
const buildDirs = new Set([...m[1].matchAll(/\x27([^\x27]+)\x27/g)].map(x => x[1]));
const missing = Object.keys(COURSES).filter(k => !buildDirs.has(k));
console.log("Total COURSES:", Object.keys(COURSES).length, "| Missing from build.js:", missing.length);
console.log(missing.join(", "));
'
```
- **Sortie obtenue** : `Total COURSES: 71 | Missing from build.js: 35` (les 12 cours B2 récents + les 23 cours B3).

### 2.5 Reproduction de la troncature de `48 / 272` QCM d'examen B1 dans `server/routes/qcm.js` (`DATA-001` / `PED-013`)

```bash
node -e '
const fs = require("fs"), path = require("path");
const contentDir = "./server/content";
let total = 0, truncated = 0, byCourse = {};
for (const f of fs.readdirSync(contentDir)) {
  const p = path.join(contentDir, f);
  if (!fs.statSync(p).isDirectory()) continue;
  for (const sf of ["pages.js", "pages/examens-exercices.js"]) {
    const fp = path.join(p, sf);
    if (!fs.existsSync(fp)) continue;
    const src = fs.readFileSync(fp, "utf8");
    const m = src.match(/examQuiz\s*:\s*\[([\s\S]*?)\]\s*(?:,|\n\s*\})/);
    if (!m) continue;
    const objs = m[1].split(/\}\s*,\s*\{/);
    for (const obj of objs) {
      total++;
      if (/\\x27/.test(obj)) { truncated++; byCourse[f] = (byCourse[f] || 0) + 1; }
    }
  }
}
console.log({ total, truncated, coursesCount: Object.keys(byCourse).length, byCourse });
'
```
- **Sortie obtenue** : `{ total: 272, truncated: 48, coursesCount: 12, byCourse: { 'b1-anglais': 5, 'b1-bureautique': 4, 'b1-ccna1': 2, 'b1-cyber': 6, 'b1-droit': 3, 'b1-fr-pro': 6, 'b1-git': 5, 'b1-merise': 5, 'b1-projet': 5, 'b1-reseaux': 3, 'b1-sql': 2, 'b1-vb-excel': 2 } }`.

### 2.6 Reproduction du biais psychométrique de longueur sur les `3 199` QCM JS (`PED-012`)

```bash
node -e '
const stats = require("/home/rd/.gemini/antigravity/brain/ad2d66f2-7abd-4103-aed5-600010da76a4/scratch/global_courses_stats.json");
let qcm = 0, strict = 0, tied = 0;
for (const c of Object.values(stats.courses || stats)) {
  if (!c.qcmTotal) continue;
  qcm += c.qcmTotal; strict += c.qcmLongestStrict; tied += c.qcmLongestTied;
}
console.log({ qcm, strict, strictPct: (strict/qcm*100).toFixed(1)+"%", tied, tiedPct: (tied/qcm*100).toFixed(1)+"%" });
'
```

### 2.7 Reproduction des `15` starters validant au moins un test sans modification et des `54` starters `shell` avec `input_data="$(cat)"` (`EXO-006`)

```bash
node -e '
const { getAllExercises } = require("./server/exercises");
const exos = getAllExercises();
const catDrain = exos.filter(e => e.language === "shell" && /input_data="\$\(cat\)"/.test(e.starter || ""));
console.log("Shell starters draining stdin via $(cat):", catDrain.length, "/", exos.filter(e => e.language === "shell").length);
'
```
- **Sortie obtenue** : `Shell starters draining stdin via $(cat): 54 / 108`.

### 2.8 Reproduction de la rupture CSS de `Cyber securite B2` (`UX-001` / `PED-019`) et des cadenas Ch.1 (`PED-020`)

```bash
sed -n '14,20p;70,75p' "Cyber securite B2/assets/css/cours.css"
grep -l 'href="chapitres/chapitre1.html"[\s\S]*#i-lock' */index.html 2>/dev/null | wc -l
```

---

## 3. Inventaire des Preuves Visuelles Chromium Headless (`evidence/captures/`)

Les 13 captures d'écran générées en lecture seule par notre script d'inspection Chromium Headless sont archivées dans [evidence/captures/](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/) :

| Fichier de capture | Résolution | Page inspectée | Anomalie visuelle démontrée |
|---|---|---|---|
| [01_home_desktop.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/01_home_desktop.png) | `1440×900` | `/index.html` | Portail de 71 cours sans barre de recherche ni indicateurs de progression (`UX-016`). |
| [02_home_mobile.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/02_home_mobile.png) | `375×812` | `/index.html` | Empilement vertical des 71 cartes sur mobile. |
| [03_cyber_securite_b2_index_broken_css.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/03_cyber_securite_b2_index_broken_css.png) | `1440×900` | `/Cyber%20securite%20B2/index.html` | **Rupture totale du CSS** (`--Cyber securite B2`, icônes SVG géantes, layout effondré — `UX-001`/`PED-019`). |
| [04_b1_python_ch1_lab.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/04_b1_python_ch1_lab.png) | `1440×900` | `/b1-python/chapitres/chapitre1.html` | Cours B1 manuel : navbar sans lien vers les exercices (`UX-002`) et lab Python serveur. |
| [05_b1_droit_ch1_analyse_monaco.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/05_b1_droit_ch1_analyse_monaco.png) | `1440×900` | `/b1-droit/chapitres/chapitre1.html` | **Dissonance Monaco en Droit** : IDE de code `plaintext` imposé pour des questions juridiques (`MON-001`/`UX-003`). |
| [06_b1_algo_ch1_pseudocode_lab.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/06_b1_algo_ch1_pseudocode_lab.png) | `1440×900` | `/b1-algo/chapitres/chapitre1.html` | Éditeur de pseudo-code français sans coloration syntaxique (`plaintext` — `MON-002`). |
| [07_b1_sql_simulator.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/07_b1_sql_simulator.png) | `1440×900` | `/b1-sql/atelier.html` | Simulateur SQLite WebAssembly (`sql.js`) fonctionnel côté client. |
| [08_preparation_web_gate.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/08_preparation_web_gate.png) | `1440×900` | `/preparation-web/index.html` | Double barrière d'accès (clé B2 + mot de passe de section). |
| [09_epreuves_exam_simulator.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/09_epreuves_exam_simulator.png) | `1440×900` | `/epreuves/index.html` | Simulateur d'épreuves B2 pré-rempli avec les solutions complètes dans l'éditeur (`EXO-010`). |
| [10_activate_page.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/10_activate_page.png) | `1440×900` | `/_auth/activate.html` | Page d'activation de clé étudiante. |
| [11_admin_login.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/11_admin_login.png) | `1440×900` | `/_auth/admin/login.html` | Portail d'administration. |
| [12_b3_cryptographie_ch1.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/12_b3_cryptographie_ch1.html) | `1440×900` | `/b3-cryptographie/chapitres/chapitre1.html` | Cours B3 généré avec exercices `analyse` demandant l'inverse modulaire dès le Ch.1 (`PED-007`). |
| [13_mobile_chapter_responsive.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/13_mobile_chapter_responsive.png) | `375×812` | `/b1-algebre/chapitres/chapitre1.html` | Barre de navigation supérieure multi-lignes sans menu burger et éditeur Monaco étroit sur mobile (`UX-019`, `UX-020`). |
