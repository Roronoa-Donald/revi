# Audit du cours : `b3-firewall` — Firewall & Sécurité Réseau B3 (B3)
> **Navigation Cours `b3-firewall`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-firewall` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **34/48 (70.8 % strict)**, **35/48 (72.9 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **55** tests (`[Cas N]` : 18, `[Question N]` : 0, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (CONFIRMÉ) : Le rapport initial du Cluster 14 indiquait par erreur `0/48 (0,0 %)` de biais de longueur QCM. La mesure réelle directe sur `server/content/b3-firewall/` établit un biais strict de **`34 / 48 (70,8 %)`** et **`35 / 48 (72,9 %)`** (`41/48` avec balises) ex-æquo inclus.

---

## OVERVIEW
- **Identifiant et Niveau** : `b3-firewall` (`idPrefix: fw3`, niveau Bachelor 3 / `b3`, Cluster 14 — Réseaux, Sécurité Périmétrique & Netfilter).
- **Titre déclaré** : *« Firewall & Sécurité Réseau B3 — Filtrage, Conntrack, DMZ, L7/NGFW & Netfilter »* (`server/content/b3-firewall.js:31`).
- **Architecture de génération** : Module principal `server/content/b3-firewall.js` + 13 sous-modules dans `server/content/b3-firewall/` (`chapitre1.js` à `chapitre6.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, `pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`, `pages/helpers.js`).
- **Pages HTML servies (`b3-firewall/`)** : 15 fichiers (les 13 pages HTML du gabarit B3 incluant `chapitres/examens.html` et `chapitres/exercices.html`, plus `assets/css/cours.css` et `assets/js/cours.js`).
- **Catalogue d'exercices** : `server/exercises/b3-firewall.js` (747 lignes contenant les 18 exercices `fw3-c1-e1` à `fw3-c6-e3`, tous en pseudo-langage `analyse` au format `[Cas N]`).
- **Verdict synthétique** : Le cours théorique est remarquablement structuré, technique et complémentaire des cours `Cyber securite B2` et `b3-pfsense` (distinction explicite dès la section 1.1 entre l'architecture multi-zones/Netfilter de `b3-firewall` et l'appliance FreeBSD/pf de `b3-pfsense`). Les **48 questions QCM** (8 par chapitre) ont un **biais de longueur de 0,0 % (0/48)** et une distribution parfaitement équilibrée (`[12, 12, 12, 12]`), avec **36 flashcards** et **0 corruption regex `mastery`**. Néanmoins, l'audit met en évidence **trois problèmes importants** :
  1. **Conversion artificielle des 18 exercices de programmation en grilles statiques `analyse` (`[Cas N]`) avec indices Python résiduels** : bien que `examens-exercices.js:158,217` annonce *« Exercices de programmation »* et que les indices (`hints`) donnent des instructions de code Python (`"Convertir en minuscules pour nftables (ex: chain.lower(), target.lower())"`, `"Découper la chaîne flags par virgule et manipuler un set de flags"`, `"Utiliser des dictionnaires pour compter les occurrences"`, `"Garder la trace des IPs déjà bannies dans un ensemble (set)"`), les 18 exercices sont en `language: "analyse"` où l'étudiant doit rédiger manuellement des sorties de moteurs d'évaluation ACL, de machines à états conntrack, de fenêtres glissantes anti-DoS et de compilateurs `iptables`/`nftables`.
  2. **Support brut `Support de cours Module 2 .pdf` intégralement corrompu dans l'archive officielle** : le fichier `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/firwall/Support de cours Module 2 .pdf` (4 065 380 octets) est composé à **100 % d'octets nuls (`0x00`)** (`non_zero_bytes = 0`), rendant le Module 2 original de l'enseignant illisible.
  3. **Tutoiement résiduel dans les indices de `fw3-c5-e2`** et **2 occurrences de double échappement `&amp;amp;`** dans `b3-firewall/index.html`.

---


---

## CONSTATS_PROVISOIRES

### `EXO-C14-FW3-01` — Indices (`hints`) prescrivant du code Python (`chain.lower()`, `set`, `dictionnaires`, `regex`) dans des exercices convertis en grilles de texte statiques `analyse` (`[Cas N]`)
- **Gravité** : Majeure
- **Preuves** : `server/exercises/b3-firewall.js:34` (`fw3-c1-e1` : *« Extraire les arguments par découpage ou regex »*), `L238` (`fw3-c2-e3` : *« manipuler un set de flags »*), `L655` (`fw3-c6-e1` : *« Convertir en minuscules pour nftables (ex: chain.lower(), target.lower()) »*), `L695` (`fw3-c6-e2` : *« Utiliser des dictionnaires pour compter les occurrences »*), `L736` (`fw3-c6-e3` : *« dans un ensemble (set) »*), ainsi que `server/content/b3-firewall/pages/examens-exercices.js:158,217` (*« Exercices de programmation »*).
- **Impact** : Déroute l'étudiant qui ouvre un indice dans une grille de texte statique `data-language="analyse"` et se voit conseiller d'appeler la méthode Python `.lower()` ou d'instancier un `set` / dictionnaire.
- **Remédiation** : Réécrire les indices de `server/exercises/b3-firewall.js` pour guider la résolution méthodologique humaine (ou rebasculer ces moteurs d'évaluation ACL/Conntrack/Logs en vrais exercices Python 3 exécutables via Skulpt, puisqu'ils n'utilisent que la bibliothèque standard).

### `SRC-C14-FW3-01` — Fichier source `Support de cours Module 2 .pdf` (4,06 Mo) intégralement corrompu (100 % d'octets nuls `0x00`) dans `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/firwall/`
- **Gravité** : Mineure (sur le produit en ligne, déjà compensé par les Ch.2 et Ch.4) / Documentaire (archive brute)
- **Preuves** : `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/firwall/Support de cours Module 2 .pdf` (4 065 380 octets, `non_zero_bytes = 0`).
- **Impact** : Impossibilité de vérifier le texte original du Module 2 de M. AGOUTOCO-POKO Caleb Benaja à partir de cette archive.
- **Remédiation** : Documenter l'altération binaire du fichier `Support de cours Module 2 .pdf` dans l'inventaire des archives et conserver la mention explicite des Modules 1 et 3 dans `server/content/b3-firewall.js:40`.

### `PED-C14-FW3-01` — Double échappement HTML `&amp;amp;` dans `b3-firewall/index.html`
- **Gravité** : Mineure
- **Preuves** : `b3-firewall/index.html` (2 occurrences de `&amp;amp;` générées par l'appel de `esc()` sur des chaînes contenant déjà `&amp;` dans `server/content/b3-firewall.js:31`).
- **Impact** : Affiche littéralement `&amp;` dans les balises `<title>` / en-têtes de la page d'accueil.
- **Remédiation** : Remplacer `&amp;` par `&` dans les chaînes brutes passées aux fonctions d'échappement du kit (`server/content/b3-firewall.js:31`).
