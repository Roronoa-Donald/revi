# Audit Pédagogique, Exercices et Alignement : `b3-reseau-lan` (Réseau LAN Avancé B3)
> **Navigation Cours `b3-reseau-lan`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-reseau-lan` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **27/48 (56.3 % strict)**, **34/48 (70.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **36** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **83** tests (`[Cas N]` : 4, `[Question N]` : 14, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## 1. OVERVIEW
- **Slug & Niveau** : `b3-reseau-lan` — Niveau Bachelor 3 (`b3`, préfixe d'exercices `lan3`).
- **Titre affiché** : « Réseau LAN Avancé B3 — Commutation de Campus, STP/RSTP/MSTP, EtherChannel LACP, Redondance FHRP, OSPFv2, Sécurité de Couche 2 & QoS » (`server/content/b3-reseau-lan.js:31`).
- **Architecture des fichiers** :
  - Contenu serveur : `server/content/b3-reseau-lan.js`, `server/content/b3-reseau-lan/chapitre1.js` à `chapitre6.js` (agrégés par `chapitres-1-3.js` et `chapitres-4-6.js`), et pages transverses dans `server/content/b3-reseau-lan/pages/` (`accueil.js`, `cartes-formules.js`, `examens-exercices.js`, `helpers.js`).
  - Pages HTML générées (`b3-reseau-lan/`) : 13 pages au gabarit standard (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html`).
  - Catalogue d'exercices : `server/exercises/b3-reseau-lan.js` (fichier monolithique de 900 lignes contenant les 18 exercices en `language: 'analyse'`, mais avec un **format hybride disparate : 14 exercices en `[Question N]` et 4 exercices en `[Cas N]`**).
- **Volumétrie & Évaluations** :
  - 6 chapitres de ~40 Ko à 45 Ko HTML chacun (total ~256 Ko sur les 6 chapitres).
  - 48 questions QCM (8 par chapitre), distribution parfaitement équilibrée `[12, 12, 12, 12]` (`[2, 2, 2, 2]` par chapitre), mais affectées d'un **biais de longueur de 27/48 (56,3 %) strict** et **34/48 (70,8 %) ex-aequo inclus** (atteignant 8/8 ex-aequo au Chapitre 6).
  - 36 flashcards (6 par chapitre) + pages `cartes.html` et `formules.html`.
- **Verdict synthétique** : Cours d'ingénierie réseau campus (niveau CCNP ENCOR) remarquablement structuré et progressif par rapport à `b1-reseaux`, `b1-ccna1` et `ccna` (B2). Néanmoins, 3 anomalies majeures sont constatées :
  1. **Rupture d'alignement avec le support enseignant B3** (`CDP_COURS Réseaux Informatiques Réseaux LAN-WAN et Interconnexion.pptx`, 86 slides), dont le Chapitre III sur les réseaux WAN **Metro Ethernet (E-Line, E-LAN, E-Tree, 100BASE-LX10/1000BASE-LX)** a été intégralement omis.
  2. **Migration partielle des exercices (14 `[Question N]` vs 4 `[Cas N]`)** : 4 exercices (`lan3-c1-e1`, `lan3-c4-e1`, `lan3-c5-e1`, `lan3-c5-e3`) sont restés sous l'ancien format `[Cas N]` `KEY=VALUE` avec des indices Python (`max(1, ref_bw // bw)`, `tuple (total_prio, mac_norm)`), et `accueil.js:65` promet encore « 18 Ateliers Pratiques Python ».
  3. **Biais de longueur QCM** (56,3 % strict / 70,8 % ex-aequo).

---


---

## 7. CONSTATS_PROVISOIRES

- **`SRC-C15-03` (Majeur — Omission intégrale du Chapitre III du support original : WAN Metro Ethernet `E-Line`, `E-LAN`, `E-Tree` et fibres `100BASE-LX10`/`1000BASE-LX`)** : Les diapositives 72 à 86 du support officiel `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Reseau_Lan/CDP_COURS Réseaux Informatiques  Réseaux LAN-WAN et Interconnexion.pptx` (ainsi que les topologies SOHO / 2-Tier / 3-Tier des diapos 65-71) ne sont couvertes dans aucun des 6 chapitres de `b3-reseau-lan`.
- **`EXO-C15-03` (Majeur — Hétérogénéité du catalogue d'exercices : 4 exercices `[Cas N]` non migrés vers `[Question N]` avec reliquats Python)** : Alors que 14/18 exercices de `server/exercises/b3-reseau-lan.js` sont au format pédagogique `[Question N]`, 4 exercices (`lan3-c1-e1` L5, `lan3-c4-e1` L467, `lan3-c5-e1` L612, `lan3-c5-e3` L705) sont restés sous l'ancien format `[Cas N]` `KEY=VALUE` avec des formules et indices Python (`max(1, ref_bw // bw)`, `tuple (total_prio, mac_norm)`).
- **`LANG-C15-03` (Majeur — Promesse trompeuse « 18 Ateliers Pratiques Python » sur la page d'accueil)** : `server/content/b3-reseau-lan/pages/accueil.js:65` affiche `<h3>18 Ateliers Pratiques Python</h3>` (et `18 Exercices de code exécutables` L41), alors que les 18 exercices tournent sous le moteur textuel `analyse`.
- **`PED-C15-05` (Moyen — Biais de longueur QCM de 56,3 % strict / 70,8 % ex-aequo)** : Sur les 48 questions QCM de `b3-reseau-lan`, **27/48 (56,3 %)** ont la bonne réponse strictement la plus longue (**34/48 soit 70,8 %** avec ex-aequo, dont 8/8 au Chapitre 6).
- **`PED-C15-06` (Mineur — `methodTitle` vide sur les 6 chapitres)** : Dans `server/content/b3-reseau-lan/chapitre1.js` à `chapitre6.js`, la propriété `methodTitle` est absente/vide, contrairement à `b3-agile` qui titre explicitement chaque méthode d'ingénierie.
