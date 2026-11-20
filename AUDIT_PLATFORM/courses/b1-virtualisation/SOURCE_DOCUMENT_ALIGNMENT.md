# Audit du cours : b1-virtualisation — Virtualisation des serveurs : le serveur fainéant et les machines ambitieuses (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-virtualisation`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

Source brute unique archivée : `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Virtualisation des serveurs/Le serveur fainéant et les machines ambitieuses histoire.docx` (20 paragraphes au total).
- **Contenu exact du document source** :
  - Paragraphes 1–9 : la fable (*1 serveur physique puissant mais paresseux*, *80 % du temps à ne rien faire*, l'ingénieur propose la virtualisation, le serveur s'exclame *« QUOI ?! ... »*, les VM répondent *« on va se partager ta mémoire, ton processeur et même ton disque dur ! Et on ne prendra chacun que ce dont on a besoin »*, il se retrouve *rentabilisé à 100 %* avec *base de données, site web, pare-feu virtuel, serveur de test*).
  - Paragraphes 10–20 : 3 questions de compréhension/analyse, 3 questions techniques (concept illustré, avantages, risques si trop de VM) et 3 questions de réflexion/débat (cas réel de gaspillage, équilibre efficacité/surcharge, convaincre un responsable de « réveiller » ses vieux serveurs).
- **Comparaison de fidélité et dérives** :
  - **Fidélité littérale excessive puis sur-mathématisation artificielle** : toute la trame de base (`chapitres-1-3.js`, `chapitres-4-6.js`) conserve la fable et ses 9 questions, mais y greffe tout un ensemble de micro-algorithmes chiffrés inventés (`48 minutes`, `70 %` strict, `<30 % → >=80 %`, `ceil`, `90/90/500`, `v/e/s`, capacité `200`) initialement écrits pour en faire 18 exercices de programmation Bash.
  - **Apport technique légitime (`enrichissements.js`)** : indispensable pour hisser une fable de 2 pages au niveau d'un véritable cours B1 IT (hyperviseurs Type 1/2, VT-x/AMD-V, vCPU, disques, réseaux, snapshots/OVA, TP VirtualBox Debian), mais resté un corps étranger vis-à-vis des exercices, du `Mémo` et des examens.
  - **Dérive B2/B3 sur `exercices/exercices.html`** : `pages.js:526-579` reprend un gabarit d'administration avancée (`SAN`, `HA`, `vMotion`, `Docker/LXC`, `RPO/RTO`, 30 serveurs physiques) totalement déconnecté aussi bien du DOCX B1 que des 6 chapitres.

---
