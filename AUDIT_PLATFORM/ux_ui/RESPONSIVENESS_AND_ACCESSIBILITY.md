# Audit du Responsive Mobile et de l'Accessibilité WCAG 2.1 (`ux_ui/RESPONSIVENESS_AND_ACCESSIBILITY.md`)

> [!IMPORTANT]
> **Périmètre audité** : Comportement responsive sur mobile (`375×812`) et tablette (`768×1024`), navigation au clavier, attributs ARIA, contrastes de couleurs WCAG 2.1 AA et gestion du focus sur le portail [index.html](file:///home/rd/Desktop/proba/index.html), le template [scripts/templates/cours.css](file:///home/rd/Desktop/proba/scripts/templates/cours.css) / [cours.js](file:///home/rd/Desktop/proba/scripts/templates/cours.js), le widget [assets/js/code-lab.js](file:///home/rd/Desktop/proba/assets/js/code-lab.js), le chat [rd-ai-chat.js](file:///home/rd/Desktop/proba/rd-ai-chat.js) et l'overlay [public/js/auth-check.js](file:///home/rd/Desktop/proba/public/js/auth-check.js).
> **Constats consolidés de Niveau 3** : `UX-019` à `UX-023`, `MON-013`.

---

## 1. Comportement Responsive Mobile (`375×812`)

Les tests en navigateur réel Chromium Headless à la résolution mobile standard `375×812` ([02_home_mobile.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/02_home_mobile.png), [13_mobile_chapter_responsive.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/13_mobile_chapter_responsive.png)) mettent en évidence trois problèmes d'ergonomie mobile :

### 1.1 Débordement et encombrement de la barre de navigation des cours sur mobile (`UX-019` — MOYENNE, CONFIRMÉ)

Dans [scripts/templates/cours.css:70-125](file:///home/rd/Desktop/proba/scripts/templates/cours.css#L70-L125) :
- La barre de navigation supérieure (`.<slug>nav`) contient jusqu'à **8 liens horizontaux** (`Accueil`, `Chapitres`, `Atelier`, `Exercices`, `Formules`, `Cartes`, `Examens`, `Épreuves`) plus le sélecteur de thème et le bouton d'accueil global, sans menu burger repliable (`hamburger menu`) sur écran étroit (`375px`).
- Les éléments se replient sur 3 à 4 lignes ou débordent horizontalement, occupant jusqu'à **25 % de la hauteur utile de l'écran mobile** en position `sticky` (`top: 0`) ([13_mobile_chapter_responsive.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/13_mobile_chapter_responsive.png)).

### 1.2 Inutilisabilité de Monaco Editor et du Split-Pane de `preparation-web` sur écran tactile (`UX-020`, `MON-013` — ÉLEVÉE, CONFIRMÉ)

1. **Monaco Editor sur smartphone (`375px`)** : La gouttière de numéros de lignes (`lineNumbers: "on"`, ~48 px) et les marges internes réduisent la largeur d'écriture utile à moins de **280 px** (~32 caractères par ligne), et le clavier virtuel iOS/Android entre en conflit avec l'élément `<textarea class="inputarea">` caché de Monaco. Sur les **848 exercices textuels en mode `analyse`**, un simple `<textarea>` natif HTML offrirait une saisie mobile fluide avec correction orthographique native.
2. **Module `preparation-web` ([preparation-web/assets/css/style.css](file:///home/rd/Desktop/proba/preparation-web/assets/css/style.css))** : L'interface à 3 panneaux (barre latérale des 12 projets + éditeur CodeMirror 3 onglets + `<iframe>` de prévisualisation + panneau QCM) est conçue pour un écran desktop large et devient difficilement praticable sous `768px`.

### 1.3 Collision de boutons flottants en bas à droite de l'écran (`UX-021` — FAIBLE, CONFIRMÉ)

Le bouton flottant du chat IA **RD-AI** injecté par [rd-ai-chat.js](file:///home/rd/Desktop/proba/rd-ai-chat.js) (`position: fixed; bottom: 24px; right: 24px; z-index: 99999`) se superpose aux boutons d'action ou au pied de page des barres d'outils fixes sur petit écran.

---

## 2. Audit d'Accessibilité WCAG 2.1 (Clavier, Lecteurs d'Écran et Contrastes)

### 2.1 Piège de focus clavier (`Ctrl+M` non désactivé) dans les 3 à 4 instances Monaco par page (`MON-013` — MOYENNE, CONFIRMÉ)

Par défaut, Monaco Editor capture la touche **`Tab`** pour insérer des espaces d'indentation au lieu de déplacer le focus vers l'élément interactif suivant de la page.
- Un utilisateur naviguant au clavier qui tabule à travers un chapitre de cours reste **piégé dans le premier des 3 éditeurs Monaco** (à moins de connaître le raccourci obscur `Ctrl+M` / `Ctrl+Shift+M` de VS Code, qui n'est mentionné nulle part dans l'interface).
- L'option `tabFocusMode: true` n'est pas activée, pas même sur les **848 exercices `analyse`** où l'apprenant rédige du français et n'a aucun besoin d'indenter du code avec `Tab`.

### 2.2 Déficits sémantiques ARIA sur les composants interactifs (`UX-022` — MOYENNE, CONFIRMÉ)

1. **Flashcards ([scripts/templates/cours.js:65-114](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L65-L114))** :
   - Les **2 597 flashcards** (`.fcard`) sont des `<div>` cliquables qui basculent la classe `.flipped` au clic souris, mais nombre d'entre elles dans les cours manuels ou générés ne gèrent pas systématiquement `aria-expanded` ni l'annonce vocale du verso après retournement.
2. **Boutons d'options QCM (`.opt`)** :
   - Lorsqu'un utilisateur clique sur une option de QCM ([scripts/templates/cours.js:116-152](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L116-L152)), l'état correct/incorrect est communiqué uniquement par l'ajout des classes visuelles `.correct` (vert) ou `.wrong` (rouge) sans attribut `aria-pressed` ni `aria-invalid`, et la zone d'explication (`.qexp`) n'a pas d'attribut `aria-live="polite"`.
3. **Modale de verrouillage injectée par [public/js/auth-check.js:110-195](file:///home/rd/Desktop/proba/public/js/auth-check.js#L110-L195)** :
   - L'overlay plein écran qui bloque les chapitres 2 à 6 côté client ne définit ni `role="dialog"`, ni `aria-modal="true"`, et ne piège pas le focus clavier (`focus trap` absent) : un utilisateur peut tabuler derrière l'overlay flouté.

### 2.3 Insuffisances de contraste WCAG AA en mode sombre et sur certains thèmes de cours (`UX-023` — FAIBLE, CONFIRMÉ)

Dans [scripts/templates/cours.css:15-55](file:///home/rd/Desktop/proba/scripts/templates/cours.css#L15-L55), chaque cours généré utilise une palette chromatique spécifique (`--<slug>`, `--<slug>-soft`, `--<slug>-bd`). En mode sombre (`[data-theme="dark"]`), certains badges et textes secondaires (`--muted: #64748b` sur fond `#0f172a` ou `#1e293b`) tombent sous le ratio minimal WCAG AA de **4,5:1** (~3,7:1).

---

## 3. Synthèse des Constats Validés (`RESPONSIVENESS_AND_ACCESSIBILITY`)

| ID Canonique | Ancien ID | Intitulé | Gravité | Statut Niveau 3 | Référence Principale |
|---|---|---|---|---|---|
| **`UX-020`** | `UX-020` | Inadéquation tactile de Monaco Editor sur mobile (`375px`) pour les 848 exercices textuels `analyse` et du split-pane `preparation-web` | **ÉLEVÉE** | **CONFIRMÉ** | [13_mobile_chapter_responsive.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/13_mobile_chapter_responsive.png), [assets/js/code-lab.js:206-222](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L206-L222) |
| **`UX-019`** | `UX-019` | Barre de navigation `.nav` à 8 liens sans menu burger sur mobile (`375px`), occupant ~25 % du viewport | **MOYENNE** | **CONFIRMÉ** | [scripts/templates/cours.css:70-125](file:///home/rd/Desktop/proba/scripts/templates/cours.css#L70-L125), [13_mobile_chapter_responsive.png](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/13_mobile_chapter_responsive.png) |
| **`MON-013`** | `MON-013` | Piège de focus clavier (`Tab` capturé par les 3 éditeurs Monaco sans indication `Ctrl+M` ni `tabFocusMode`) | **MOYENNE** | **CONFIRMÉ** | [assets/js/code-lab.js:206-222](file:///home/rd/Desktop/proba/assets/js/code-lab.js#L206-L222) |
| **`UX-022`** | `UX-022` | Attributs ARIA manquants sur les QCM (`aria-live`, `aria-pressed`), flashcards et modale `auth-check.js` (`role="dialog"`, focus trap) | **MOYENNE** | **CONFIRMÉ** | [scripts/templates/cours.js:65-152](file:///home/rd/Desktop/proba/scripts/templates/cours.js#L65-L152), [public/js/auth-check.js:110-195](file:///home/rd/Desktop/proba/public/js/auth-check.js#L110-L195) |
| **`UX-021`** | `UX-021` | Superposition du bouton flottant `rd-ai-chat.js` avec les contrôles de bas de page sur mobile | **FAIBLE** | **CONFIRMÉ** | [rd-ai-chat.js](file:///home/rd/Desktop/proba/rd-ai-chat.js) |
| **`UX-023`** | `UX-023` | Contrastes inférieurs à 4,5:1 (WCAG AA) sur les textes `--muted` et badges en mode sombre | **FAIBLE** | **CONFIRMÉ** | [scripts/templates/cours.css:15-55](file:///home/rd/Desktop/proba/scripts/templates/cours.css#L15-L55) |
