# Audit Pédagogique, Exercices et Alignement : `b3-pfsense` (pfSense & Routage B3) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-pfsense`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## 6. SOURCE_DOCUMENT_ALIGNMENT
- **Supports bruts dans `/home/rd/Desktop/proba_archives_raw/COURS_B3/`** :
  - **Aucun dossier dédié à `pfSense` n'existe dans `COURS_B3/`** (0 fichier mappé dans le manifeste).
  - En inspectant l'intégralité de l'archive `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/firwall/`, on trouve 3 fichiers de M. AGOUTOCO-POKO Caleb Benaja (`Classes : L3-ASI, Année 2025/2026`) :
    - `Support de cours Module 1 .pdf` (5 943 car.) : *Introduction aux Firewalls* (définition, types de firewalls, architectures). Mentionne `pfSense` 3 fois comme exemple de pare-feu open source avec `OPNsense` et `iptables`.
    - `Support de cours Module 2 .pdf` : fichier binaire corrompu rempli d'octets nuls (`\x00`).
    - `Support de cours Module 3 .pdf` (5 128 car.) : *Règles et Stratégies de Filtrage des Firewalls* (politiques Default Deny/Allow, règles d'entrée/sortie, bonnes pratiques). Mentionne `pfSense` 2 fois dans les études de cas générales.
- **Évaluation de la fidélité** :
  - Ces supports `firwall/` sont déjà rattachés au cours `b3-firewall`. Le cours `b3-pfsense` a donc été **créé de toutes pièces sans support archive brut propre**, en s'appuyant sur la documentation officielle Netgate pfSense, FreeBSD `pf.conf(5)`, la RFC 5798 (CARP/VRRP), la RFC 7296 (IKEv2) et les guides ANSSI.
  - Le contenu créé est techniquement pertinent et très formateur pour un cursus B3 ASR/Cybersécurité, et sa démarcation vis-à-vis de `b3-firewall` est clairement documentée dès le Chapitre 1.

---
