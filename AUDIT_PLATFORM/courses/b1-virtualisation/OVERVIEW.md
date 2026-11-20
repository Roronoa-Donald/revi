# Audit du cours : b1-virtualisation — Virtualisation des serveurs : le serveur fainéant et les machines ambitieuses (B1)
> **Navigation Cours `b1-virtualisation`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `b1-virtualisation` (Niveau **B1**, type : `generated`) |
| **Chapitres & Accès** | **6** chapitres (1 gratuit / 5 protégés — badge Ch. 2 : `Réservé B1 et plus`) |
| **QCM de chapitre** | **48** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **28/48 (58.3 % strict)**, **33/48 (68.8 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[16, 16, 16, 0]` |
| **Flashcards** | **30** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **18** exercices (analyse: 18) totalisant **106** tests (`[Cas N]` : 0, `[Question N]` : 18, starters passant à vide : 18) |
| **Atelier & Promesses** | Langage atelier : `analyse` · Sélecteur `data-languages="1"` cohérent : **OUI** · Promesse code sur `analyse` : **OUI (trompeur)** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## OVERVIEW

- **Identifiant / dossier** : `b1-virtualisation` (`server/courses.js`, `server/content/b1-virtualisation.js`, `server/content/b1-virtualisation/enrichissements.js`, `server/exercises/b1-virtualisation.js`)
- **Niveau** : B1 (Licence 1 / Bachelor 1 IT)
- **Pages HTML générées** : 13 pages (`index.html`, `sommaire.html`, `atelier.html`, `exercices/exercices.html`, `chapitres/chapitre1.html` à `chapitre6.html`, `chapitres/cartes.html`, `chapitres/formules.html`, `chapitres/simulateur-examen.html`), toutes synchronisées (`node scripts/generate-courses.js --check b1-virtualisation` sans écart) et sans `undefined` ni lien cassé.
- **Chapitres** : 6 chapitres (Ch.1 gratuit : *Le serveur fainéant : le constat* ; Ch.2–6 protégés et enrichis par `enrichissements.js` : *La virtualisation et le partage des ressources*, *Les services virtualisés de l’histoire*, *Rentabilisation et dimensionnement*, *Les risques de la surcharge*, *Convaincre le responsable informatique*).
- **Évaluations et activités** :
  - **18 exercices** (`vt-c1-e1` à `vt-c6-e3`, tous en `language: "analyse"`, 3 par chapitre, 5 à 6 questions `[Question N]` par exercice). `18/18` solutions passent via `runTests` (`execution.execute`), `0/18` starters passent.
  - **Zone libre** (`atelier.html`, `data-language="analyse"`, `data-languages="1"`, sans `data-exercise`).
  - **QCM de chapitres** : 58 questions (`8` en Ch.1, `10 × 5` en Ch.2–6 grâce aux `2 × 5 = 10` questions ajoutées par `enrichissements.js`, `data-correct` présent dans le DOM HTML).
  - **Flashcards** (`chapitres/cartes.html`) : 40 cartes (30 d'origine + 10 ajoutées par `enrichissements.js`) avec barre Leitner.
  - **Examens blancs** (`chapitres/simulateur-examen.html`) : 2 sujets écrits (2 h, `/20`) + **QCM final** de 10 questions (`data-secure="1"`).
  - **Page `exercices/exercices.html`** : 3 blocs (*Acquisition*, *Application*, *Raisonnement*) avec corrigés + section *Dossier de synthèse — Consolidation & Architecture de Virtualisation*.
- **Source archivée correspondante** (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/Virtualisation des serveurs/`) : `Le serveur fainéant et les machines ambitieuses histoire.docx` (20 paragraphes : une fable de 9 paragraphes + 9 questions de compréhension, techniques et de réflexion).
- **Verdict synthétique** : Cours souffrant d'une **schizophrénie pédagogique et technique majeure résultant de 4 couches superposées jamais harmonisées** : (1) le support d'origine est une minuscule fable de 20 paragraphes sans données techniques ni calculs ; (2) le cours a d'abord été conçu autour de scripts **Bash** sur des règles arithmétiques ludiques inventées (`48 min`, seuil `70 %`, plafond de division, `90/90/500`, `v/e/s`, capacité `200`) ; (3) l'atelier et les 18 exercices ont ensuite été migrés en `analyse` (« études de cas »), mais **le fichier maître `b1-virtualisation.js`, les chapitres, `atelier.html` et ses pièges STDIN continuent d'affirmer explicitement que tout se code et s'exécute en Bash** sur un serveur distant ; (4) l'ajout ultérieur `enrichissements.js` (hyperviseurs Type 1/2, VT-x/AMD-V, vCPU/overcommit, formats VDI/VMDK/VHDX/QCOW2, modes réseau, snapshots/OVA, TP `VBoxManage` Debian) apporte enfin du vrai contenu B1 pertinent, mais reste totalement isolé des exercices arithmétiques de la fable, absent du `Mémo`, des 2 examens blancs et du QCM final, tandis que `exercices/exercices.html` saute brusquement à du B2/B3 (`Proxmox VE`, `SAN iSCSI/NFS`, `vMotion`, `HA N+1`, `VLANs`, `Docker/LXC`, `RPO/RTO`) et laisse le *Dossier de synthèse* complètement vide.

---


---

## CONSTATS_PROVISOIRES

- **LANG-C06-04 [CRITIQUE]** — **Contradiction frontale et généralisée entre un cours écrit pour être « codé en Bash » et des exercices/atelier en mode `analyse`**
  - *Preuve* : `server/content/b1-virtualisation.js:11-16, 50-51, 57` (*« Six chapitres qui s'exercent tous en Bash... Chaque règle est scriptée en Bash et réellement exécutée dans la page »*), `chapitres-1-3.js:101, 258`, `chapitres-4-6.js:111, 410`, `pages.js:148, 171-216` (`atelier.html` : exemple STDIN Bash `3\n08h 55...`, pièges `Case incomplet` / `Compteur dans la boucle`, note `Entrée du programme`, `data-languages="1"` sur `data-language="analyse"`) vs `pages.js:56-61` et `server/exercises/b1-virtualisation.js` (`18/18` exercices en `language: "analyse"`).
  - *Impact* : l'apprenant lit partout qu'il va programmer des scripts Bash dans la console, arrive sur des formulaires `[Question N]` sans bouton `Exécuter` ni console, et trouve dans l'atelier un exemple STDIN inutilisable.
  - *Remédiation* : purger intégralement toutes les mentions de Bash, scripts, boucles, STDIN, console et exécution distante dans `b1-virtualisation.js`, `chapitres-1-3.js`, `chapitres-4-6.js` et `pages.js` (y compris retirer `data-languages="1"` et remplacer l'exemple STDIN de `atelier.html` par un vrai cas d'analyse).

- **PED-C06-09 [CRITIQUE]** — **Déconnexion entre les notions techniques réelles de virtualisation (`enrichissements.js`) et les évaluations/exercices/mémo/examens centrés sur la fable**
  - *Preuve* : `server/content/b1-virtualisation/enrichissements.js` introduit Type 1/2, VT-x/AMD-V, vCPU/RAM/overcommit, VDI/VMDK/VHDX/QCOW2, NAT/pont/interne/host-only, snapshots/clones/OVA et `VBoxManage` Debian ; en face, `pages.js:270-456` (`formules.html`, 2 examens blancs, 10 QCM d'examen) contient **0 %** de ces notions, et `server/exercises/b1-virtualisation.js` consacre la grande majorité des 18 exercices à l'arithmétique fictive de la fable (`48 min`, `ceil`, `90/90/500`, `v/e/s`).
  - *Impact* : un étudiant peut obtenir `18/18` aux exercices et `100 %` aux examens blancs sans jamais savoir configurer une carte réseau VirtualBox, distinguer `QCOW2` de `VHDX`, activer VT-x ou manipuler `VBoxManage`.
  - *Remédiation* : rééquilibrer les 18 exercices (surtout Ch.2–Ch.6), `formules.html` et `simulateur-examen.html` pour évaluer réellement les notions techniques d'`enrichissements.js` (modes réseau, VT-x, disques `thin`/`thick`, snapshots/OVA, commandes `VBoxManage`).

- **PED-C06-10 [ÉLEVÉE]** — **Saut brutal B1 → B2/B3 sur `exercices/exercices.html` et *Dossier de synthèse* vide**
  - *Preuve* : `server/content/b1-virtualisation/pages.js:526-576` introduit sans cours préalable `Proxmox VE`, `SAN iSCSI / NFS`, `vMotion`, `HA N+1`, `heartbeat`, `VLANs`, `Docker / LXC`, `RPO / RTO` et affiche un Dossier de synthèse (30 serveurs physiques) réduit à 2 boîtes sans inventaire, sans questions ni corrigé.
  - *Impact* : rupture totale de niveau en fin de parcours et impossibilité de réaliser le projet de synthèse.
  - *Remédiation* : réaligner `exercices/exercices.html` sur le programme B1 réel (Type 1/2, dimensionnement vCPU/RAM/disque, réseau VirtualBox, TP `VBoxManage`) et rédiger un vrai dossier de synthèse complet avec données et corrigé.

- **EXO-C06-07 [ÉLEVÉE]** — **Rejet systématique d'unités naturelles (`Go`, `kWh`, `fcfa`) et de la notation ratio `1.5:1` enseignée dans le cours**
  - *Preuve* : `server/exercises/runner.js:122` (`ANALYSE_UNIT_SUFFIX` omet `go`, `kwh`, `fcfa`, `vcpu`) ; vérifications `node -e` : `vt-c1-e3` `576 kWh -> 0/5 FAIL`, `vt-c2-e2` `8 Go -> 0/6 FAIL` & `150 Go -> 4/6 FAIL`, `vt-c5-e3` `1.5:1 -> 1/6 FAIL` (alors que `enrichissements.js:123` enseigne `2:1, 4:1`), `vt-c6-e3` `le plan est impossible -> 5/6 FAIL`.
  - *Impact* : des réponses rigoureusement exactes et conformes aux unités demandées entre parenthèses dans l'intitulé de la question sont sanctionnées à tort.
  - *Remédiation* : ajouter `go`, `ko`, `mo`, `to`, `kwh`, `wh`, `fcfa`, `vcpu` dans `ANALYSE_UNIT_SUFFIX` (ou dans les variantes `||`), accepter `1,5:1` / `1.5:1` en `vt-c5-e3`, et tolérer `le plan est impossible` en `vt-c6-e3`.

- **PED-C06-11 [FAIBLE]** — **Champ parasite `a:` dans QCM Ch.6 Q3**
  - *Preuve* : `server/content/b1-virtualisation/chapitres-4-6.js:418` (`{ q: 'Les trois lignes du bilan ?', a: 'Réveillés, moyenne avant, moyenne après.', opts: [...] }`).
  - *Remédiation* : supprimer la propriété parasite `a:` inutilisée par le moteur QCM.

- **SRC-C06-03 [FAIBLE]** — **Disproportion entre la source brute (fable de 20 paragraphes) et les règles chiffrées présentées comme « du support »**
  - *Preuve* : `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Virtualisation des serveurs/Le serveur fainéant et les machines ambitieuses histoire.docx` (20 paragraphes qualitatifs) vs `server/content/b1-virtualisation.js:8-16` et `chapitres-1-3.js..chapitres-4-6.js`.
  - *Remédiation* : clarifier honnêtement dans les chapitres que les grilles chiffrées (`48 min`, `70 %`, `90/90/500`, `v/e/s`) sont des scénarios d'entraînement pédagogiques du cours et non des normes issues de la fable ou de l'industrie.
