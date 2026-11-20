# Audit Pédagogique, Exercices et Alignement : `b3-pfsense` (pfSense & Routage B3)
> **Navigation Cours `b3-pfsense`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b3-pfsense` (Niveau **B3**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B3 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **23/48 (47.9 % strict)**, **28/48 (58.3 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[12, 12, 12, 12]` |
| **Flashcards** | **38** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **59** tests (`[Cas N]` : 18, `[Question N]` : 0, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## 1. OVERVIEW
- **Slug & Niveau** : `b3-pfsense` — Niveau Bachelor 3 (`b3`, préfixe d'exercices `pf3`).
- **Titre affiché** : « pfSense & Routage B3 — Pare-Feu Stateful pf, NAT, Multi-WAN, VLANs 802.1Q, VPNs & Haute Disponibilité CARP » (`server/content/b3-pfsense.js:31`).
- **Architecture des fichiers** :
  - Contenu serveur : `server/content/b3-pfsense.js`, `server/content/b3-pfsense/chapitre1.js` à `chapitre6.js` (agrégés par `chapitres-1-3.js` et `chapitres-4-6.js`), et pages transverses dans `server/content/b3-pfsense/pages/` (`accueil.js`, `cartes-formules.js`, `examens-exercices.js`, `helpers.js`).
  - Pages HTML générées (`b3-pfsense/`) : 13 pages au gabarit standard (`index.html`, `sommaire.html`, `atelier.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/examens.html`, `chapitres/exercices.html`).
  - Catalogue d'exercices : `server/exercises/b3-pfsense.js` ré-exportant `server/exercises/b3-pfsense/chapitre1.js` à `chapitre6.js` (18 exercices en `language: 'analyse'`, format `[Cas N]`).
- **Volumétrie & Évaluations** :
  - 6 chapitres de ~39 Ko à 45 Ko HTML chacun (total ~248 Ko sur les 6 chapitres).
  - 48 questions QCM (8 par chapitre), distribution parfaitement équilibrée `[12, 12, 12, 12]` (`[2, 2, 2, 2]` par chapitre), mais présentant un **biais de longueur de 23/48 (47,9 %) strict** et **28/48 (58,3 %) ex-aequo inclus** (contre 25 % attendus).
  - 38 flashcards (8 au Ch.1, 6 aux Ch.2 à 6) + pages `cartes.html` et `formules.html`.
- **Verdict synthétique** : Le contenu théorique et technique sur pfSense / FreeBSD `pf` est très solide, bien articulé avec `b3-firewall`, et a fait l'objet d'un durcissement technique visible (précisions RFC 3021 `/31`, limites des modèles pédagogiques d'états `pfctl`, CRL OpenVPN et groupes DH IKEv2). En revanche, **l'alignement langage des exercices est gravement défaillant** : `accueil.js:65` promet « 18 Ateliers Pratiques Python », les 18 exercices ont été convertis de Python vers des grilles statiques `[Cas N]` à recopier manuellement au format `CLE=VALEUR`, et les indices (`hints`) ont conservé les consignes de programmation Python (`set()`, `ip in net`, dictionnaires, tuples) qui n'ont aucun sens dans une grille texte !

---


---

## 7. CONSTATS_PROVISOIRES

- **`LANG-C15-02` (Critique — Rupture langage : accueil promettant « 18 Ateliers Pratiques Python » et indices Python dans des exercices statiques `analyse` `[Cas N]`)** : `server/content/b3-pfsense/pages/accueil.js:65` annonce `<h3>18 Ateliers Pratiques Python</h3>` (et `Exercices de code exécutables` L41), tandis que les 18 exercices de `server/exercises/b3-pfsense/chapitre1.js` à `chapitre6.js` sont en mode texte statique `analyse` (`[Cas N]`), mais conservent des indices de programmation Python (`set()`, dictionnaires, boucles, tuples, `ip in net`).
- **`EXO-C15-01` (Majeur — Indice corrompu par remplacement regex et backticks bruts dans `pf3-c5-e3`)** : Dans `server/exercises/b3-pfsense/chapitre5.js:304`, le premier indice de `pf3-c5-e3` affiche *« Utiliser la notation CIDR du réseau et la notation CIDR du réseau. »* (vestige d'une substitution automatique de `ipaddress.ip_network` et `ipaddress.ip_address`) et le second indice affiche ``Vérifier `ip in net` pour tester l'appartenance au sous-réseau`` avec des backticks bruts.
- **`EXO-C15-02` (Moyen — Format `[Cas N]` `KEY=VALUE` artificiel sur les 18 exercices)** : Au lieu de demander des réponses métier/techniques ciblées (`[Question N]`) comme dans `b3-reseau-lan` ou `b3-agile`, les 18 exercices de `b3-pfsense` imposent de dactylographier à la main de longues lignes de pseudo-logs (`IFACE_REPORT`, `DHCP_AUDIT`, `OPENVPN_PKI`, `CARP_ELECTION` avec calcul flottant `advskew/256` à 3 décimales) au caractère près.
- **`PED-C15-04` (Moyen — Biais de longueur QCM sur `b3-pfsense`)** : Sur les 48 questions QCM, **23/48 (47,9 %)** ont la bonne réponse strictement la plus longue (**28/48 soit 58,3 %** ex-aequo inclus), avec un pic à **5/8 (62,5 %)** sur les chapitres 3 et 4.
- **`SRC-C15-02` (Info — Cours sans support archive brut dédié)** : Aucun support PDF/PPTX dédié à pfSense ne figure dans `/home/rd/Desktop/proba_archives_raw/COURS_B3/` (les PDF de `SEMESTRE I/firwall/` ne citent pfSense qu'en exemple générique et alimentent `b3-firewall`).
