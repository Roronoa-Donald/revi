# Audit du cours : b1-cyber — Cybersécurité B1 — protéger, détecter, répondre (B1)
> **Navigation Cours `b1-cyber`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-cyber` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **27/48 (56.3 % strict)**, **31/48 (64.6 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **25** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **100** tests (`[Cas N]` : 2, `[Question N]` : 16, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant & titre exact** : `b1-cyber` — « Cybersécurité B1 — protéger, détecter, répondre » (`server/content/b1-cyber.js:1-61`, `description` vérifiée).
- **Domaine & niveau visé** : Introduction à la cybersécurité (risque, menaces/malwares, authentification/chiffrement/pare-feu, sécurité applicative & IAM, détection/SIEM/ICER/PCA-PRA, conformité RGPD/NIS2/3-2-1), niveau **B1** (`1re année`).
- **Mode de publication** : Cours généré (`scripts/generate-courses.js`) — 12 pages HTML principales (`index.html`, `atelier.html`, `chapitres/chapitre1..6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`, `exercices/exercices.html`) + `sommaire.html`.
- **Prérequis déclarés vs prérequis réels** :
  - *Déclarés* : Aucun prérequis bloquant dans `server/content/b1-cyber.js` (cours d’introduction B1).
  - *Réels* : Compréhension des bases réseau (ports 22/23/443, TCP/IP, HTTPS/SSH, Wi-Fi), notion élémentaire de dénombrement combinatoire ($10^4$, $26^3$ exigé dans `cy-c3-e2` sans explication en leçon), lecture de requêtes SQL/HTML (`Robert');--`, XSS dans `cy-c4-e2`) et connaissance de commandes/scripts Bash évoqués à tort (`declare -A` en `formules.html`, descriptions « scripté en Bash »).
- **Objectifs annoncés** : Distinguer cybersécurité et sécurité informatique, évaluer un risque, classer les menaces selon la triade CIA, comprendre authentification et cryptographie, appliquer les modèles de contrôle d’accès, gérer les correctifs, répondre aux incidents et respecter les référentiels.
- **Statistiques exactes vérifiées** :
  - Chapitres : **6** (Chapitre 1 gratuit `free: true`, Chapitres 2–6 protégés).
  - QCM : **48** questions de chapitres (8 par chapitre ; clés `stem`/`opts`/`correct`/`exp` ; biais « réponse la plus longue est correcte » : **27/48 [56 %]** strictement la plus longue et **31/48 [65 %]** la plus longue ou ex-æquo, atteignant **6/8 [75 %]** strict et **7/8 [88 %]** ex-æquo en Ch5 !) + **10** questions dans `simulateur-examen.html` = **58 QCM**.
  - Flashcards : **25** cartes mémoire (5 en Ch1 — dont 1 corrompue — et 4 par chapitre en Ch2–Ch6).
  - Exercices interactifs : **18** (`cy-c1-e1` à `cy-c6-e3`, 3 par chapitre ; difficulté : 6 `n1`, 6 `n2`, 6 `n3`), **100 % en `language: "analyse"`** (16 au format `[Question N]` et 2 au format hérité `[Cas N]` : `cy-c1-e1`, `cy-c1-e2` ; **0 exercice dans `grading-evidence.json`**).
  - Langages affichés vs exécutés : La présentation annonce *« Chaque mécanisme est scripté en Bash et réellement exécuté dans la page »*, et `pages.js:342` mentionne `declare -A`, mais **0 exercice n’exécute de Bash** (`18/18` sont `analyse`).
- **Appréciation structurée justifiée** :
  **Qualité médiocre / Fragile (refonte ciblée indispensable)**. Sur le fond disciplinaire, le cours restitue fidèlement une grande partie du support original d’Alex Nadjak Kan’Sam (`Introduction à la Cyber Sécurité B1 IT 2024 - 2025 (1).pdf`), avec des scénarios professionnels crédibles (Mediafiche, Agrifournil, Kabiloo, Transport Lemoine). En revanche, l’exécution pédagogique et technique présente des ruptures graves :
  1. **Fuite inter-cours** : l’exercice `cy-c3-e1` évalue le **chiffre de César** (`B+3=E`, `Y+3=B`, `NDG->K`, 25 clés), notion totalement **absente des 6 chapitres de `b1-cyber` ET absente du PDF source de cybersécurité** (importée du cours `b1-robotique`).
  2. **Contradictions internes sur les règles et barèmes** : `cy-c1-e1` utilise une somme additive à 2 indices (`<=3 Faible`, `<=5 Moyenne`, `6 Critique`) contredisant Ch1 et `simulateur-examen` (`Risque = Menace × Vulnérabilité × Impact = 27`) ; `cy-c4-e1` évalue une grille `30 / 31–90 / >90` jamais enseignée dans Ch4 et contredite par `formules.html:331` (`45 jours, sinon 90`).
  3. **Ruptures de terminologie et coquilles** : flashcard du Ch5 collée dans le Ch1 (`log d'authentification`), rejet par `runner.js` du terme officiel du PDF (`récupération` rejeté au profit de `retablir` dans `cy-c5-e2 Q4`), mentions résiduelles de Bash/`declare -A`/`Entrée du programme` absentes de l’outil `analyse`, et biais QCM de 56 %–65 %.

---


---

## CONSTATS_PROVISOIRES

- **`EXO-C03-04` — Gravité : CRITIQUE** — `cy-c3-e1` évalue le chiffrement de César, totalement absent du cours et du support brut.
  - *Preuves exactes* : `server/exercises/b1-cyber.js:311-367` (Codes promo à la César) vs `server/content/b1-cyber/chapitres-1-3.js:425-447` (aucune occurrence de César) et `Introduction à la Cyber Sécurité B1 IT 2024 - 2025 (1).pdf` (0 occurrence).
  - *Impact* : Échec assuré de tout étudiant B1 n’ayant suivi que le cours `b1-cyber` sur le premier exercice du Chapitre 3.
  - *Remédiation* : Remplacer `cy-c3-e1` par un exercice aligné sur la cryptographie réellement enseignée au Ch 3 (symétrique AES vs asymétrique RSA / échange de clé vs hachage SHA-256).

- **`EXO-C03-05` — Gravité : CRITIQUE** — `cy-c1-e1` et `cy-c1-e2` au format `[Cas N]` hérité, avec `expected` masqué, `# Données :` issu de STDIN et barème contradictoire.
  - *Preuves exactes* : `server/exercises/b1-cyber.js:8-87` (`# Données : 2`, `# Données : 3` ; `cy-c1-e1` utilise somme 2 indices contredisant Ch1 `M×V×I` et `pages.js:374` ; `cy-c1-e2` cache le format exact `bilan : composantes=... incidents=...` et force `"vol"` en `C` seul).
  - *Impact* : Deux exercices sur trois du Chapitre 1 (le seul chapitre public `free: true` !) bloquent l’utilisateur sur des formats non montrés et une définition fausse du risque.
  - *Remédiation* : Refondre `cy-c1-e1` autour de `Risque = Menace × Vulnérabilité × Impact` et migrer les deux exercices vers le format `[Question N]` explicite.

- **`PED-C03-04` — Gravité : ÉLEVÉE** — Flashcard du Chapitre 5 collée par erreur dans le Chapitre 1 (`log d'authentification` / SIEM).
  - *Preuves exactes* : `server/content/b1-cyber/chapitres-1-3.js:181` reproduit mot pour mot `chapitres-4-6.js:191` (*« Le SIEM réveille l'équipe à 3 h : 300 échecs de connexion... »*).
  - *Impact* : Désoriente l’apprenant dès la révision du Chapitre 1 avec un acronyme (`SIEM`) non introduit avant le Chapitre 5.
  - *Remédiation* : Remplacer `chapitres-1-3.js:181` par une carte de révision propre au Chapitre 1 (ex. différence cybersécurité / sécurité de l’information ou définition de vulnérabilité).

- **`PED-C03-05` — Gravité : ÉLEVÉE** — Ruptures cours ↔ exercices/pages sur la combinatoire (`cy-c3-e2`), les délais de correctifs (`cy-c4-e1` vs `formules.html`) et `exercices.html` (`salage`, `Kill Chain`).
  - *Preuves exactes* : `server/exercises/b1-cyber.js:368-424` (`10^4`, `26^3` absents de `chapitres-1-3.js:382-407`) ; `b1-cyber.js:482-538` (`<=30 conforme / 31-90 vulnérable / >90 critique`) vs `chapitres-4-6.js:78-96` (`>90` seul) vs `pages.js:331` (`45 jours, sinon 90`) ; `pages.js:522, 529`.
  - *Impact* : Informations contradictoires entre les fiches de révision et les exercices ; notions évaluées sans explication préalable.
  - *Remédiation* : Uniformiser une seule grille de délais dans Ch4 et `formules.html`, intégrer un encadré de calcul combinatoire dans Ch3, et recadrer `exercices.html`.

- **`LANG-C03-02` — Gravité : ÉLEVÉE** — Promesses Bash / `declare -A` / `Entrée du programme` mensongères face à 18 exercices `analyse`.
  - *Preuves exactes* : `server/content/b1-cyber.js` (`Chaque mécanisme est scripté en Bash et réellement exécuté`), `pages.js:185` (`Entrée du programme`), `pages.js:342` (`declare -A`), `pages.js:410` (`tableau associatif`) vs `18/18` en `language: "analyse"`.
  - *Impact* : Promet du scripting Bash absent du parcours et donne des consignes d’UI inexistantes.
  - *Remédiation* : Aligner le discours du cours sur l’analyse cybersécurité (ou proposer de vrais exercices Bash exécutables dans Piston) et retirer la notice `Entrée du programme`.

- **`EXO-C03-06` — Gravité : ÉLEVÉE** — Rejet rigide de termes valides ou issus du PDF source dans `cy-c5-e2 Q4` et `cy-c1-e3 Q3`.
  - *Preuves exactes* : `server/exercises/b1-cyber.js:705-761` (`q:4` rejette `"récupération"` au profit de `"retablir"`, vérifié `passed: 0` avec `runner.js`) ; `b1-cyber.js:88-144` (`q:3` rejette `"ver-ransomware"`, vérifié `passed: 0`).
  - *Impact* : Pénalise un étudiant qui connaît le vocabulaire exact du support de cours ou qui ajoute un trait d’union normal.
  - *Remédiation* : Ajouter `récupération||recuperation` dans `cy-c5-e2` Q4 et `ver-ransomware` dans `cy-c1-e3` Q3.

- **`PED-C03-06` — Gravité : MOYENNE** — Biais fort dans les QCM de chapitres et nombreuses coquilles rédactionnelles.
  - *Preuves exactes* : **27/48 (56 %)** QCM strictement les plus longs et **31/48 (65 %)** ex-æquo (Ch5 : 6/8 strict, 7/8 ex-æquo) ; coquilles dans `chapitres-1-3.js:113` (`Internet,.failles`), `355` (`votre générique`), `103/136/142/175/323` (`violee`), `chapitres-4-6.js:148` (`Blind er`), `211` (`corréle`), `395` (`industri`), `pages.js:273` (`l'habillé`).
  - *Impact* : Auto-évaluation biaisée et baisse de crédibilité éditoriale.
  - *Remédiation* : Rééquilibrer les options de QCM (surtout Ch3, Ch5, Ch6) et passer un correcteur orthographique complet sur les sources JS.

- **`SRC-C03-02` — Gravité : FAIBLE** — Omissions ciblées du support PDF d’Alex Nadjak Kan’Sam.
  - *Preuves exactes* : Manquent les types de pare-feux et protocoles VPN (P124–130), SDL et chiffrement BDD (P148–158), et le cadre NIST CSF complet (P190–192) de `Introduction à la Cyber Sécurité B1 IT 2024 - 2025 (1).pdf`.
  - *Impact* : Légère perte de complétude technique en réseau et gouvernance, acceptable en B1 mais à signaler.
  - *Remédiation* : Ajouter un tableau comparatif des types de pare-feux/VPN au Ch3 et mentionner les 5 fonctions NIST CSF au Ch6.
