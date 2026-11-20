# Audit du cours : `Cyber securite B2` — Cybersécurité B2 (B2)
> **Navigation Cours `Cyber securite B2`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `Cyber securite B2` (Niveau **B2**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B2 et plus`) |
| **QCM de chapitre** | **27** questions (annoncé accueil : `48`) — Biais bonne réponse la plus longue : **16/27 (59.3 % strict)**, **17/27 (63 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[7, 6, 7, 7]` |
| **Flashcards** | **78** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **77** tests (`[Cas N]` : 18, `[Question N]` : 0, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **2** |

> [!IMPORTANT]
> **Arbitrage de Contre-Expertise (Niveau 2 Reviewer & Niveau 3 Validator)** :
> Contre-expertise Tier 2/3 (CONFIRMÉ — CRITIQUE) : (1) Contrairement à une mention de `exec_G1`, ce cours est bien généré via `server/content/Cyber securite B2.js`. (2) **`REV-P1-01` [CRITIQUE]** : L’identifiant avec espaces `Cyber securite B2` est injecté dans `Cyber securite B2/assets/css/cours.css:15-96` (`--Cyber securite B2`, `.Cyber securite B2nav`), cassant totalement la feuille CSS et la mise en page du cours.

---

## OVERVIEW
- **Identifiant et Niveau** : `Cyber securite B2` (`idPrefix: cs2`, niveau Bachelor 2 / `b2`, Cluster 10 — Cybersécurité).
- **Titre déclaré** : *« Cybersécurité B2 — Défense en Profondeur, Cryptographie & Réponse aux Incidents »* (`server/content/Cyber securite B2.js:31`).
- **Architecture de génération** : Module principal `server/content/Cyber securite B2.js` + 13 sous-modules dans `server/content/cyber-securite-b2/` (`chapitre1.js` à `chapitre6.js`, `chapitres-1-3.js`, `chapitres-4-6.js`, `pages.js`, `pages/accueil.js`, `pages/cartes-formules.js`, `pages/examens-exercices.js`, `pages/helpers.js`).
- **Pages HTML servies (`Cyber securite B2/`)** : 36 fichiers au total, soit les 13 pages du kit **plus 23 fichiers bruts/orphelins laissés en vrac dans le dossier public** : 15 fichiers PDF (dont 1 fichier corrompu de 0 octet `sujet cybersecurite principale (2).pdf` et 1 fichier appartenant au cours de Droit `QUESTIONS_DROIT INFORMATIQUE.pdf`), 1 présentation PowerPoint (`État des lieux de la cybercriminalité au Togo.pptx`), 1 photo WhatsApp (`WhatsApp Image 2026-04-02 at 14.08.06.jpeg`), 1 fichier texte (`checksum.txt`), et 5 fichiers HTML/JS/CSS legacy (`chapitres/examens.html`, `chapitres/exercices.html`, `qcm-100.js`, `assets/css/style.css`, `assets/js/main.js`).
- **Catalogue d'exercices** : `server/exercises/cyber-securite-b2.js` agrégeant `server/exercises/cyber-securite-b2/chapitre1.js` à `chapitre6.js` (18 exercices, `cs2-c1-e1` à `cs2-c6-e3`, tous en pseudo-langage `analyse` au format `[Cas N]`).
- **Verdict synthétique** : Le cours théorique est dense, rigoureux, à jour des référentiels récents (NIST SP 800-63B-4, NIST SP 800-61 r3 2025, OWASP Top 10, RFC 6238 TOTP, RFC 7519 JWT, Argon2id, Snort, Nmap) et doté de **78 flashcards** (12 à 14 par chapitre). Cependant, l'audit met en évidence **quatre problèmes majeurs** :
  1. **Impossibilité humaine de résoudre les exercices `cs2-c2-e2` et `cs2-c5-e1` en mode `analyse`** : suite à la conversion mécanique des exercices de `python` vers `analyse` (grille statique sans interpréteur), l'exercice `cs2-c5-e1` demande à l'étudiant de calculer **5 itérations successives de SHA-256 salé** (`sha256(sha256(...) + "salt99")`) et d'écrire de tête l'empreinte hexadécimale de 64 caractères `dc26d5c32ca6d0b33b2bd8b1e17136cd7acc6d5b454432b97d21c3e0cd8d2614` ! De même, `cs2-c2-e2` demande de calculer le SHA-256 exact de 6 chaînes dans une simple zone de texte !
  2. **Volume insuffisant de QCM (27 questions au total)** et **biais de longueur élevé (59,3 % strict, 100 % au Ch.5)** + déséquilibre total des réponses au Ch.5 (`dist=[0, 0, 2, 2]`, aucune réponse A ni B).
  3. **Pollution massive du dossier servi `Cyber securite B2/` par 23 fichiers bruts/orphelins** (~11,5 Mo de PDF, PPTX, JPEG WhatsApp, PDF de 0 octet et PDF de Droit égaré).
  4. **Double échappement `&amp;amp;` sur 4 pages HTML servies** (`index.html`, `atelier.html`, `formules.html`, `examens.html`).

---


---

## CONSTATS_PROVISOIRES

### `EXO-C10-CYBER-01` — Exercices `cs2-c5-e1`, `cs2-c2-e2` et `cs2-c2-e3` humainement insolubles en mode grille texte `analyse` (calculs SHA-256 itératifs et exponentiation modulaire RSA sans interpréteur)
- **Gravité** : Critique
- **Preuves** : `server/exercises/cyber-securite-b2/chapitre5.js:5-49` (`cs2-c5-e1` exigeant 5 tours de SHA-256 à la main), `server/exercises/cyber-securite-b2/chapitre2.js:51-105` (`cs2-c2-e2` exigeant le SHA-256 de 6 chaînes sans fournir l'empreinte calculée), `chapitre2.js:107-152` (`cs2-c2-e3` exigeant $2745^{17} \pmod{3233} = 2464$ sans console).
- **Impact** : L'étudiant est bloqué devant une grille texte où il est impossible de trouver les 64 caractères hexadécimaux du SHA-256 sans ouvrir un terminal externe ou inspecter le réseau.
- **Remédiation** : Soit fournir l'empreinte `sha256_calcule` dans `# Données :` pour que l'étudiant se concentre sur l'analyse de sécurité (fiabilité de la référence, conformité du nombre d'itérations et du sel), soit basculer ces 3 exercices en `language: "python"` avec `hashlib` (puisque `hashlib` est supporté par Skulpt et Python standard).

### `SRC-C10-CYBER-01` — 23 fichiers bruts/orphelins dans `Cyber securite B2/` dont un PDF de 0 octet, un PDF de Droit Informatique égaré et une photo WhatsApp
- **Gravité** : Majeure
- **Preuves** : `Cyber securite B2/sujet cybersecurite principale (2).pdf` (0 octet), `Cyber securite B2/QUESTIONS_DROIT INFORMATIQUE.pdf` (hors-sujet Droit), `Cyber securite B2/WhatsApp Image 2026-04-02 at 14.08.06.jpeg`, `checksum.txt`, 13 autres PDF/PPTX bruts et 5 fichiers HTML/JS/CSS legacy (`chapitres/examens.html`, `chapitres/exercices.html`, `qcm-100.js`).
- **Impact** : Pollue le dossier public servi en production, expose des fichiers corrompus (0 octet) ou hors-sujet (Droit), et alourdit le déploiement de plus de 11 Mo.
- **Remédiation** : Archiver tous les PDF, PPTX, JPEG et fichiers legacy dans `/home/rd/Desktop/proba_archives_raw/` pour ne conserver dans `Cyber securite B2/` que les 13 pages et les 3 assets générés par le kit.

### `PED-C10-CYBER-01` — Faible volume de QCM (27 questions, 4 par chapitre sur Ch.3–5) et biais de longueur de 100 % + absence d'options A/B au Chapitre 5
- **Gravité** : Moyenne
- **Preuves** : `server/content/cyber-securite-b2/chapitre3.js`, `chapitre4.js`, `chapitre5.js` (4 questions chacun ; au Ch.5, `dist=[0, 0, 2, 2]` et 4/4 = 100 % des bonnes réponses sont les plus longues ; au Ch.6, 4/5 = 80 %).
- **Impact** : Évaluation formative trop courte (27 questions contre 48 en Assembleur ou Droit) et prédictible au Ch.5 et Ch.6.
- **Remédiation** : Porter chaque chapitre à 8 questions QCM avec distribution équilibrée `[2, 2, 2, 2]` et distracteurs de longueur homogène.
