# Zones Non Vérifiables avec les Moyens Disponibles (`audit_gaps/UNVERIFIED_AREAS.md`)

> [!IMPORTANT]
> **Règle d'honnêteté épistémique de l'audit** : Conformément à la Section 11 et à la Section 15 de la mission, un auditeur ne doit jamais présenter une hypothèse comme un fait prouvé lorsqu'un support original, un service externe ou une base de données de production est absent ou illisible. Ce document recense exhaustivement l'ensemble des éléments ayant reçu le statut officiel **`NON VÉRIFIABLE AVEC LES MOYENS DISPONIBLES`** au Niveau 3 (`val_tech.md` et `val_pedagogy.md`).

---

## 1. Les `15` Cours (et `preparation-web`) Dépourvus de Support de Cours Original dans les Archives (`SRC-008`, `SRC-030`)

Alors que **55 cours sur 71** possèdent des supports de cours originaux exploitables dans `/home/rd/Desktop/proba_archives_raw/` ou dans les sous-dossiers du dépôt, **15 cours** (+ le module `preparation-web`) ne disposent d'aucun support de cours magistral original permettant d'auditer leur fidélité au syllabus officiel de l'établissement :

### 1.1 Dix cours B2 (+ `preparation-web`) sans aucun fichier d'archive (`SRC-008` — Statut : `NON VÉRIFIABLE AVEC LES MOYENS DISPONIBLES`)
Aucun fichier PDF, PPTX, DOCX ou image de cours ni d'examen n'existe dans `/home/rd/Desktop/proba_archives_raw/` ni dans le dépôt pour :
1. **`linux`** (*Administration Linux B2*)
2. **`react`** (*React B2*)
3. **`api-rest-flask`** (*API REST avec Flask B2*)
4. **`erp-si`** (*ERP & Systèmes d'Information B2*)
5. **`ingenierie-besoin`** (*Ingénierie du besoin B2*)
6. **`masterclass-apprendre`** (*Masterclass Apprendre à apprendre B2*)
7. **`sql`** (*SQL Avancé B2*)
8. **`docker`** (*Docker & Conteneurisation B2*)
9. **`infographie`** (*Infographie B2*)
10. **`preparation-web`** (*Préparation Web B2*)

*(Note : la qualité intrinsèque de leurs leçons, de leurs QCM et de leurs 18 exercices a été intégralement auditée et validée dans `courses/<slug>/*.md`, seule leur conformité à un support professoral original inexistant est non vérifiable).*

### 1.2 Trois cours B2 ne disposant que d'un sujet d'examen dans `old_exam/` sans support de cours (`SRC-008`)
11. **`rd_java`** (*Java POO B2*) : seule l'épreuve `old_exam/` (2 pages scannées) est disponible ; aucun support de cours magistral n'est archivé.
12. **`csharp`** (*C# .NET B2*) : seule l'épreuve `old_exam/` (2 pages scannées) est disponible.
13. **`ccna`** (*CCNA Réseau B2*) : seul le QCM d'examen CCNA2 (`old_exam/`) est disponible.

### 1.3 Deux cours B3 sans support de cours dédié dans `COURS_B3/` (`SRC-030` — Statut : `NON VÉRIFIABLE AVEC LES MOYENS DISPONIBLES`)
14. **`b3-github`** (*Git & GitHub Enterprise B3*) : aucun dossier Git/GitHub n'existe dans `COURS_B3/SEMESTRE I` ou `Semestre II` (seul un rapport de TP d'étudiants sur Git pour Windows figure dans `Document_technique/document_technique.docx`).
15. **`b3-pfsense`** (*Administration pfSense B3*) : aucun cours magistral pfSense dédié n'existe dans `COURS_B3/` (pfSense n'apparaît que dans deux fascicules de TP rangés dans `COURS_B3/SEMESTRE I/firwall/`).

---

## 2. Les Fichiers Sources Physiquement Corrompus, Vides (`0` octet / `0x00`), Scannés Sans OCR ou Manquants (`SRC-022`, `SRC-024`, `SRC-018`)

L'audit octet par octet des archives dans `/home/rd/Desktop/proba_archives_raw/` et dans le dépôt a identifié **7 groupes de fichiers sources originaux dont le contenu interne est physiquement irrécupérable** :

| Cours concerné | Chemin exact du fichier source corrompu ou manquant | Taille / État physique mesuré | Conséquence sur le périmètre vérifiable |
|---|---|---|---|
| **`b3-firewall`** (`SRC-024`) | `/home/rd/Desktop/proba_archives_raw/COURS_B3/SEMESTRE I/firwall/Support de cours Module 2 .pdf` | **4 065 380 octets** constitués à **100 % d'octets nuls (`0x00`)** (`hexdump` vérifié). | Le programme original du Module 2 de Firewall B3 est **non vérifiable** (le cours publié ne cite d'ailleurs que les Modules 1 et 3). |
| **`Cyber securite B2`** (`SRC-022`) | `/home/rd/Desktop/proba/Cyber securite B2/sujet cybersecurite principale (2).pdf` | **0 octet** (fichier vide). | Le sujet principal n° 2 est **non vérifiable** (les 6 autres PDFs du dossier ont été audités). |
| **`Cyber securite B2`** (`SRC-022`) | `/home/rd/Desktop/proba/Cyber securite B2/TP_Module6.pdf` | Table XRef PDF corrompue / flux compressé tronqué. | Extraction partielle uniquement. |
| **`b1-algo`** (`SRC-022`) | `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Algorithmique/EXO ALGORITHMIQUE/nombre_premier.pas` & `EXO.py` | **0 octet** chacun (fichiers vides). | Le code original de ces deux exercices est **non vérifiable**. |
| **`b1-robotique`** (`SRC-013`, `SRC-022`) | `/home/rd/Desktop/proba_archives_raw/cours B1 IT/Robotique/ARDUINO_Exercices d'Applications.pdf` | **3,2 Mo (20 pages)** scannées en images bitmap sans couche texte OCR (`pdftotext` n'extrait que 233 caractères d'en-tête). | Non extractible par voie textuelle (nécessiterait un OCR complet des 20 planches). |
| **`b3-voip`** (`SRC-031`) | `/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/Telephonie_voix_IP/ Examen...pdf` (2 PDFs d'examens de l'Université de Tiaret, M1) | Scans bitmap sans couche texte OCR (`0` octet de texte extractible). | Contenu exact des deux sujets scannés **non vérifiable** par extraction texte. |
| **`uiux` (B2)** (`SRC-018`, `SRC-022`) | `/home/rd/Desktop/proba/uiux/1 (2).jpeg` à `1 (8).jpeg` | **7 photographies absentes** du système de fichiers (la numérotation saute directement de `1 (1).jpeg` à `1 (9).jpeg` jusqu'à `1 (24).jpeg`). | Le contenu des pages 2 à 8 du cahier manuscrit pris en photo est **non vérifiable**. |

---

## 3. Infrastructures Externes Non Connectées en Environnement Local d'Audit

1. **Instances de production Piston (`PISTON_URL`), Oanor (`OANOR_API_KEY`) et OpenRouter (`OPENROUTER_API_KEY`)** :
   - Conformément aux règles de sécurité et d'isolation de l'environnement local, aucune clé API externe ni URL de cluster Piston de production n'est injectée. Le comportement des adaptateurs [server/services/execution/piston.js](file:///home/rd/Desktop/proba/server/services/execution/piston.js), [oanor.js](file:///home/rd/Desktop/proba/server/services/execution/oanor.js) et des routes `/api/ai-chat` / `/api/code-help` a été intégralement audité par lecture du code source et exécution des suites de tests avec mocks HTTP (`tests/execute.test.js`, `tests/ai-chat.test.js`, `tests/code-help.test.js`), mais la latence réelle et les versions exactes des runtimes installés sur le serveur Piston distant de production ne sont pas observables depuis le dépôt local.
2. **État des données de la base PostgreSQL de production (`DATABASE_URL` distant)** :
   - Le schéma SQL, les migrations et les requêtes de [server/db.js](file:///home/rd/Desktop/proba/server/db.js) ont été intégralement audités (`DATA-002` à `DATA-012`, `SEC-002` à `SEC-012`), mais le contenu en direct de la base PostgreSQL de production (nombre de clés actives, collisions existantes) est par nature extérieur au dépôt.
