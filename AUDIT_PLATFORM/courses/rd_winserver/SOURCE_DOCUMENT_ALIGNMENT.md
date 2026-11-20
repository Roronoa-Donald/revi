# Audit du cours : rd_winserver — Windows Server B2 (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `rd_winserver`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

- **Sources brutes trouvées et inspectées** :
  - Dans `/home/rd/Desktop/proba/rd_winserver/` (présentes en double dans le dossier public !) :
    - `la Sauvegarde des donnes.pptx` (19 slides, titre `"DATA BACKUP AND DESEASTER RECOVERY CDP 2024"`) + copie identique `la Sauvegarde des donnes (1).pptx` (`md5 57c86b79...`). → Base fidèle du **Chapitre 1**.
    - `Haute_disponibilit_et_reprise_aprs_sinistre_en_environnement.pptx` (21 slides, BOUKLINAM ABALO) + copie identique `Haute disponibilit et reprise aprs sinistre en environnement.pptx` (`md5 7e63e410...`). → Base des **Chapitres 2 et 3**. Note : la slide 3 du PPTX comportait l’erreur mathématique `99,99% -> 4,38 heures/an`, **corrigée dans `chapitre2.js:73`** (`52 min 34 s`).
    - `MAINTENANCE DE WINDOWS SERVER.pptx` (15 slides) + copie identique `MAINTENANCE DE WINDOWS SERVER (1).pptx` (`md5 b1cc57a5...`). → Base du **Chapitre 4**, y compris la table imparfaite des températures (`Normal 30-60`, `Chaud 60-80`, `Danger > 85`, `Critique > 95`).
    - `snapshot vm.pptx` (11 slides, incluant TP VirtualBox/VMware sur VM Linux Debian/Ubuntu en slide 11). → Base partielle de **Ch5 §4-6 et Ch6 §3-6**, mais le TP pratique VirtualBox/Linux a été supprimé.
    - `EVALUATION DE CONNAISSANCE.pdf` (questions ouvertes sur HA/clustering) et `Histoire HAUTE DISPONIBILITE.pdf` (cas narratif *TechNova* sur redondance/basculement/load balancing — non repris dans le cours).
  - Dans `/home/rd/Desktop/proba_archives_raw/cours windows/` : transcriptions `.txt` des PPTX ci-dessus.
  - Dans `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/Windows_server/` : 3 PDF L3-IT (Introduction, Utilisateurs/groupes, Hyper-V — *AGOUTOCO-POKO Caleb Benaja*).
- **Écarts majeurs constatés** :
  - **Ajouts non sourcés aux Ch5–6** : ni les PPTX B2 ni les 3 PDF B3 de `Windows_server/` ne contiennent les développements sur `LSDOU/Enforced/WMI/Loopback`, `KCC/Site Links`, les `5 rôles FSMO` détaillés, `wbadmin/BMR/VSS/DSRM`, `FSRM`, `WSUS` ou `Event Viewer IDs 4624/4625/4720/4740/1102`. Ils ont été ajoutés directement dans `chapitre5.js` et `chapitre6.js` sans mise à niveau corrélative des exercices.
  - **Omission de l’histoire *TechNova* (`Histoire HAUTE DISPONIBILITE.pdf`)** et du **TP pratique VirtualBox/VMware (`snapshot vm.pptx` slide 11)**.
  - **Hygiène dépôt critique** : 4 PPTX doublons, 2 PDF, 4 photos `WhatsApp Image *.jpeg` et `extract_pptx.py` sont exposés directement sous `rd_winserver/`.

---
