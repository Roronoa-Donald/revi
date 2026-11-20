# Audit Global de l'Expérience Utilisateur et du Design System (`ux_ui/GLOBAL_UX_AUDIT.md`)

> [!IMPORTANT]
> **Périmètre audité** : Cohérence visuelle et fonctionnelle de l'écosystème éducatif à travers les **6 familles d'interfaces** de la plateforme (`index.html` portail, `65` cours générés par `course-kit.js`, `4` cours B1 HTML manuels, `b1-sql` avec simulateur SQLite, `preparation-web`, `epreuves` et `/_auth/*`), inspectées dans le code CSS/HTML/JS et vérifiées visuellement via Chromium Headless (`1440×900` et `375×812`) dans [evidence/captures/](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/).
> **Constats consolidés de Niveau 3** : `UX-001` à `UX-023` *(hors `UX-014` fusionné dans `ARCH-003`)*, `PED-019` (`REV-P1-01`), `PED-020` (`REV-P1-02`).

---

## 1. Cartographie des 6 Silos Visuels et Rupture d'Unité Produit (`UX-015`, `UX-016` — MOYENNE, CONFIRMÉ)

L'apprenant ne navigue pas dans un LMS unifié mais traverse **6 architectures d'interfaces hétérogènes** qui ne partagent ni feuille de style commune, ni barre de navigation globale, ni persistance de thème :

| Silo d'interface | Périmètre | Technologie CSS / Police | Stockage du thème (`localStorage`) | Anomalies majeures d'expérience |
|---|---|---|---|---|
| **1. Portail d'accueil ([index.html](file:///home/rd/Desktop/proba/index.html))** | 1 page (`71` cartes de cours) | CSS inline (`<style>` de 1 200+ lignes), `Plus Jakarta Sans` + `Fraunces` | Clé `rd-theme` (`dark` par défaut) | Absence de recherche textuelle, absence d'indicateurs de progression par cours, filtres B1/B2/B3 sans persistance URL. |
| **2. Kit de cours généré ([scripts/templates/cours.css](file:///home/rd/Desktop/proba/scripts/templates/cours.css))** | **65 cours** (`20 B1 + 22 B2 + 23 B3`, 845 pages) | `assets/css/cours.css` par cours (65 copies), `Source Serif 4` + `Inter` + `JetBrains Mono` | Clé `<slug>-theme` (65 clés distinctes !) | **Perte du mode sombre** à chaque changement de cours (`UX-015`) ; **CSS 100 % cassé** sur `Cyber securite B2` (`UX-001`/`PED-019`). |
| **3. Cours B1 manuels (`b1-python`, `b1-c-cpp`, `b1-algo`, `b1-php`)** | **4 cours** (54 pages) | Feuilles `assets/css/cours.css` manuelles propres à chaque cours | Clés locales `<prefix>-theme` | **Absence totale de lien vers les exercices (`exercices.html` / `atelier.html`)** dans la barre de navigation principale (`UX-002`). |
| **4. Module `preparation-web`** | [preparation-web/index.html](file:///home/rd/Desktop/proba/preparation-web/index.html) | `preparation-web/assets/css/style.css` + CodeMirror 5 (`material-darker`) | Thème sombre fixe | Double verrouillage opaque (clé B2 + mot de passe de section séparé sans explication claire). |
| **5. Module `epreuves`** | [epreuves/index.html](file:///home/rd/Desktop/proba/epreuves/index.html) | CSS inline monolithique, Monaco Editor | Thème dépendant | Lié depuis tous les cours B1/B2/B3 mais verrouillé `b2` et limité à 8 sujets B2 (`SRC-029`). |
| **6. Pages d'authentification (`/_auth/*`)** | [public/activate.html](file:///home/rd/Desktop/proba/public/activate.html), `admin/*` | CSS inline séparé | Sombre fixe | Modale d'activation plein écran injectée dynamiquement par `public/js/auth-check.js` avec `z-index: 999999`. |

---

## 2. Les Quatre Défaillances Critiques et Élevées de l'Expérience Globale

### 2.1 Effondrement visuel complet du cours `Cyber securite B2` (`UX-001` / `PED-019` / `REV-P1-01` — CRITIQUE, CONFIRMÉ)

Dans [server/content/Cyber securite B2.js:18-19](file:///home/rd/Desktop/proba/server/content/Cyber%20securite%20B2.js#L18-L19), l'identifiant du cours contient des espaces (`Cyber securite B2`). Le générateur [scripts/course-kit.js](file:///home/rd/Desktop/proba/scripts/course-kit.js) injecte directement cet identifiant sans sanitisation comme préfixe des variables CSS et des sélecteurs de classes dans [Cyber securite B2/assets/css/cours.css:15-18,70-96](file:///home/rd/Desktop/proba/Cyber%20securite%20B2/assets/css/cours.css#L15-L96) :

```css
/* Cyber securite B2/assets/css/cours.css:15-18, 70 */
:root {
  --Cyber securite B2: #0e7490;
  --Cyber securite B2-deep: #155e75;
  --Cyber securite B2-soft: #ecfeff;
  --Cyber securite B2-bd: #a5f3fc;
}
.Cyber securite B2nav { ... }
```

En CSS standard, `--Cyber securite B2` est une déclaration syntaxiquement invalide et `.Cyber securite B2nav` est interprété comme un sélecteur de descendant cherchant une balise `<securite>` puis `<B2nav>` à l'intérieur de `.Cyber` !
- **Preuve visuelle capturée** : [03_cyber_securite_b2_index_broken_css.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/03_cyber_securite_b2_index_broken_css.png) démontre que les 13 pages de `Cyber securite B2` s'affichent sans grille, sans barre de navigation stylée, avec des icônes SVG géantes non contraintes et des couleurs d'accentuation absentes.

### 2.2 Impasse de navigation vers la pratique dans les 4 cours B1 manuels (`UX-002` — ÉLEVÉE, CONFIRMÉ)

Dans les 4 cours phares de programmation de Bachelor 1 ([b1-python/index.html:46-57](file:///home/rd/Desktop/proba/b1-python/index.html#L46-L57), [b1-c-cpp/index.html:46-57](file:///home/rd/Desktop/proba/b1-c-cpp/index.html#L46-L57), [b1-algo/index.html:46-59](file:///home/rd/Desktop/proba/b1-algo/index.html#L46-L59), [b1-php/index.html:46-57](file:///home/rd/Desktop/proba/b1-php/index.html#L46-L57)) et l'ensemble de leurs chapitres, la barre de navigation supérieure (`.pynav`, `.cnav`, `.algonav`, `.phpnav`) ne contient aucun lien vers `exercices/exercices.html` ni vers `atelier.html`, contrairement aux 65 cours générés par `course-kit.js`.

### 2.3 Signalétique trompeuse d'accès : Cadenas `#i-lock` sur le Chapitre 1 gratuit (`UX-005` / `PED-020` / `REV-P1-02` — ÉLEVÉE, PARTIELLEMENT CONFIRMÉ) et badges `Réservé B1 et plus` sur 3 cours B3 (`UX-006` / `PED-017` — MOYENNE, CONFIRMÉ)

1. **Cadenas `#i-lock` sur le Chapitre 1 pourtant en accès libre (`32` cours B1/B2)** :
   - Dans **20 cours B1 générés** (ex. [b1-admin-windows/index.html:92-98](file:///home/rd/Desktop/proba/b1-admin-windows/index.html#L92-L98)) et **12 cours B2 générés** (`linux`, `php`, `probabilites`, `rd_java`, `rd_winserver`, `admin-vm`, `droit`, `react`, `api-rest-flask`, `erp-si`, `ingenierie-besoin`, `masterclass-apprendre`), la liste des chapitres de la page d'accueil affiche l'icône de cadenas `<use href="/assets/img/ui-icons.svg#i-lock"></use>` devant le **Chapitre 1**, alors que la politique d'accès ([server/middleware/access-control.js:126-143](file:///home/rd/Desktop/proba/server/middleware/access-control.js#L126-L143)) rend le Chapitre 1 gratuit pour tous les visiteurs. *(Note d'arbitrage Niveau 3 : `RD-RO` et `assembleur` utilisent un composant `<article class="card">` affichant correctement `Accès libre`, soit **32 cours** impactés).*
2. **Badges `Réservé B1 et plus` sur 3 cours de Bachelor 3** :
   - Parce que [scripts/course-kit.js:1060](file:///home/rd/Desktop/proba/scripts/course-kit.js#L1060) définit `'Réservé B1 et plus'` comme valeur par défaut de `lockLabel`, les chapitres 2 à 6 de **`b3-sql`**, **`b3-veille`** et **`b3-windows-server`** affichent `Réservé B1 et plus` alors que le serveur exige une clé **B3** (`level: 'b3'` dans `server/courses.js`).

### 2.4 Cloisonnement de l'état de thème et de progression (`UX-015`, `DATA-006` — MOYENNE / ÉLEVÉE, CONFIRMÉ)

Dans [scripts/templates/cours.js:6-36](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L6-L36), chaque cours généré préfixe ses clés `localStorage` par son propre identifiant (`<slug>-theme`, `<slug>-done-chapters`, `<slug>-notes`).
- Un étudiant qui active le mode sombre sur `b1-algebre` retombe en mode clair dès qu'il ouvre `b1-stats` ou revient au portail `index.html` (`rd-theme`).
- Aucune progression agrégée n'est visible sur le portail principal ([01_home_desktop.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/01_home_desktop.png)), et tout changement de navigateur ou vidage de cache efface 100 % des chapitres lus, des notes personnelles et des exercices validés.

---

## 3. Synthèse des Constats Validés (`GLOBAL_UX_AUDIT`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Preuve Visuelle / Fichier |
|---|---|---|---|---|---|
| **`UX-001`** | `UX-001` / `PED-019` | Rupture totale du CSS de `Cyber securite B2` due aux espaces non échappés dans `--Cyber securite B2` et `.Cyber securite B2nav` | **CRITIQUE** | **CONFIRMÉ** | [03_cyber_securite_b2_index_broken_css.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/03_cyber_securite_b2_index_broken_css.png), [Cyber securite B2/assets/css/cours.css:15-96](file:///home/rd/Desktop/proba/Cyber%20securite%20B2/assets/css/cours.css#L15-L96) |
| **`UX-002`** | `UX-002` | Absence de lien vers `exercices.html` et `atelier.html` dans la navbar des 4 cours B1 manuels (`b1-python`, `b1-c-cpp`, `b1-algo`, `b1-php`) | **ÉLEVÉE** | **CONFIRMÉ** | [b1-python/index.html:46-57](file:///home/rd/Desktop/proba/b1-python/index.html#L46-L57) |
| **`UX-005`** | `UX-005` / `PED-020` | Cadenas `#i-lock` affiché à tort sur le Chapitre 1 gratuit dans **32 pages `index.html`** B1/B2 | **ÉLEVÉE** | **PARTIELLEMENT CONFIRMÉ** | [b1-admin-windows/index.html:92-98](file:///home/rd/Desktop/proba/b1-admin-windows/index.html#L92-L98) |
| **`UX-006`** | `UX-006` / `PED-017` | Badge trompeur `Réservé B1 et plus` sur les chapitres 2–6 de `b3-sql`, `b3-veille` et `b3-windows-server` | **MOYENNE** | **CONFIRMÉ** | [scripts/course-kit.js:1060](file:///home/rd/Desktop/proba/scripts/course-kit.js#L1060) |
| **`UX-015`** | `UX-015` | Silotage du thème clair/sombre dans `70` clés `localStorage` distinctes (`<slug>-theme` vs `rd-theme`) | **MOYENNE** | **CONFIRMÉ** | [scripts/templates/cours.js:6-18](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L6-L18) |
| **`UX-016`** | `UX-016` | Absence de barre de recherche et de suivi de progression sur le portail `index.html` (71 cours) | **MOYENNE** | **CONFIRMÉ** | [index.html](file:///home/rd/Desktop/proba/index.html), [01_home_desktop.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/01_home_desktop.png) |
