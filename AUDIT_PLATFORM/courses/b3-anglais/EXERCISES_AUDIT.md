# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-anglais` — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-anglais`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 4: EXERCISES_AUDIT

### 4.1 Évaluation Globale des 18 Exercices (`server/exercises/b3-anglais/chapitre1..6.js`)
- **Exécution technique** : **18/18 solutions passent (`PASS`)**, **0/18 starter vide ne passe**.
- **Format** : **18/18 au format `[Cas 1..4]` (`# Données : ...`)**, `language: "analyse"`, **0/18 au format `[Question N]`**.
- **Inadéquation pédagogique critique (`EX-C16-02` & `EX-C16-03`)** :
  1. **Simulation humaine d'un programme Python** : Les 18 exercices demandent de produire des chaînes de sortie formatées au caractère près comme le ferait un script d'automatisation (`LINT_RESULT: ORIGINAL="..." | REVISED="..." | FLAGS=2`, `ENDPOINT_STATUS: FETCH api/v1/invalid\path -> INVALID | ISSUES=INVALID_METHOD,INVALID_PATH_FORMAT`, `SLA_EVAL: BankCorp -> STATUS=SLA_BREACHED | ACTUAL=50.00m | ALLOWED=43.20m | PENALTY=600 USD`).
  2. **Reliquats de consignes Python dans 10 exercices sur 18** : Les indices (`hints`) donnent des instructions de code Python (`Stocker les correspondances dans un dictionnaire`, `Utiliser re.search avec \b`, `Trier la liste des anomalies avec sorted()`, `Construire le slug avec re.sub(r"[^a-z0-9]+", "-", texte.lower()).strip("-")`, `Extraire les paramètres via des regex : r"(\w+)=([^\s]+)"`, `Utiliser math.ceil`, `Formater les nombres à virgule avec :.2f`) alors que l'étudiant tape du texte statique dans un éditeur non exécutable.

### 4.2 Tableau Exhaustif des 18 Exercices

| ID | Ch. | Niv. | Titre | Langage | Format | Reliquats Python dans Hints | Faisabilité humaine & Pertinence Anglais B3 | Test Solution | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| `an3-c1-e1` | 1 | `n1` | Analyseur et expanseur d'acronymes IT critiques | `analyse` | `[Cas 1..4]` | `dictionnaire` | Formatage rigide `EXPAND: <CODE> -> FULL="..." \| DOMAIN=...` | PASS (4/4) | **NON CONFORME** (`EX-C16-02/03`) |
| `an3-c1-e2` | 1 | `n2` | Linter de précision terminologique technique en anglais | `analyse` | `[Cas 1..4]` | `expressions régulières avec \b` | Utile sur le vocabulaire, mais format `LINT_RESULT: ORIGINAL=... \| REVISED=... \| FLAGS=N` | PASS (4/4) | **PARTIEL** (`EX-C16-02`) |
| `an3-c1-e3` | 1 | `n3` | Classificateur de modèle Cloud (IaaS vs PaaS vs SaaS) | `analyse` | `[Cas 1..4]` | `ensemble (set)` | Formatage de constantes `CLOUD_EVAL: ... -> MODEL=PaaS \| CLIENT_RESPONSIBILITY=...` | PASS (4/4) | **NON CONFORME** (`EX-C16-02`) |
| `an3-c2-e1` | 2 | `n1` | Analyseur et auditeur de conformité RFC 2119 | `analyse` | `[Cas 1..4]` | `re.search avec \b` | Formatage `RFC_AUDIT: REQ-102 -> LEVEL=ABSOLUTE_PROHIBITION \| PRIORITY=P1_CRITICAL` | PASS (4/4) | **PARTIEL** (`EX-C16-03`) |
| `an3-c2-e2` | 2 | `n2` | Linter de documentation d'endpoints REST & OpenAPI | `analyse` | `[Cas 1..4]` | `^/[a-zA-Z0-9/_{}-]+$`, `sorted()` | Exercice d'API/regex, non d'anglais ; exige le tri alphabétique des constantes d'erreur | PASS (4/4) | **NON CONFORME** (`EX-C16-02/03`) |
| `an3-c2-e3` | 2 | `n3` | Générateur de sommaire technique Markdown et slugification | `analyse` | `[Cas 1..4]` | `re.sub(r"[^a-z0-9]+", "-", texte.lower()).strip("-")` | Algorithmique de slugification Markdown, aucun apprentissage de l'anglais | PASS (4/4) | **NON CONFORME** (`EX-C16-02/03`) |
| `an3-c3-e1` | 3 | `n1` | Analyseur de registre et tonalité d'emails IT | `analyse` | `[Cas 1..4]` | `dictionnaire`, `re.search(r"\b...\b", body, re.IGNORECASE)` | L'étudiant ne réécrit même pas l'e-mail malade : il affiche `ISSUES=INFORMAL_GREETING,...` | PASS (4/4) | **NON CONFORME** (`EX-C16-02/03`) |
| `an3-c3-e2` | 3 | `n2` | Validateur de structure de rapport de bug technique | `analyse` | `[Cas 1..4]` | `dictionnaire` | L'étudiant ne rédige aucun bug report : il liste les clés manquantes triées | PASS (4/4) | **NON CONFORME** (`EX-C16-02/03`) |
| `an3-c3-e3` | 3 | `n3` | Générateur d'alerte d'escalade d'incident pour le management | `analyse` | `[Cas 1..4]` | `regex : r"(\w+)=([^\s]+)"`, `entiers` | Remplissage d'un gabarit `--- INCIDENT BROADCAST ---` de 7 lignes par cas | PASS (4/4) | **PARTIEL** (`EX-C16-03`) |
| `an3-c4-e1` | 4 | `n1` | Parseur de compte-rendu de Stand-up Meeting Agile | `analyse` | `[Cas 1..4]` | `expressions régulières` | Reformatage mécanique `STANDUP_REPORT: Bob -> STATUS=BLOCKED \| YESTERDAY=...` | PASS (4/4) | **NON CONFORME** (`EX-C16-02/03`) |
| `an3-c4-e2` | 4 | `n2` | Calculateur de conformité SLA, Uptime et pénalités | `analyse` | `[Cas 1..4]` | `math.ceil`, `:.2f` | Calcul mathématique pur (`ALLOWED=4.32m`, `22.32m`, `43.20m`) sans rapport avec la langue anglaise | PASS (4/4) | **NON CONFORME** (`EX-C16-02/03`) |
| `an3-c4-e3` | 4 | `n3` | Extracteur de rétrospective agile : Sentiments et plan d'action | `analyse` | `[Cas 1..4]` | `liste dédiée` | Comptage `POSITIVE=2 \| CHALLENGES=1 \| ACTIONS=2` et copie des actions | PASS (4/4) | **NON CONFORME** (`EX-C16-02`) |
| `an3-c5-e1` | 5 | `n1` | Choisir un message de support clair et prudent | `analyse` | `[Cas 1..4]` | Aucun | Choix pertinent parmi 6 messages A–F (`SUPPORT_MESSAGE: [...] -> B`) | PASS (4/4) | **CONFORME** |
| `an3-c5-e2` | 5 | `n2` | Matrice de sévérité d'incident et calcul de SLA de réponse | `analyse` | `[Cas 1..4]` | `Normaliser ... en majuscules` | Table de correspondance ITIL `IMPACT × URGENCY -> SEV-1..4` | PASS (4/4) | **PARTIEL** (`EX-C16-02`) |
| `an3-c5-e3` | 5 | `n3` | Validateur de Post-Mortem Blameless et chaîne des 5 Pourquoi | `analyse` | `[Cas 1..4]` | `dictionnaire extrait` | Détection de blâme, de chaîne incomplète ou de remédiation non systémique | PASS (4/4) | **PARTIEL** (`EX-C16-03`) |
| `an3-c6-e1` | 6 | `n1` | Validateur de structure de réponse d'entretien STAR | `analyse` | `[Cas 1..4]` | `dictionnaire` | Diagnostic des défauts d'une réponse STAR (`ACTION_LACKS_FIRST_PERSON_OWNERSHIP`, etc.) | PASS (4/4) | **PARTIEL** (`EX-C16-03`) |
| `an3-c6-e2` | 6 | `n2` | Analyseur de balisage verbal de présentation technique | `analyse` | `[Cas 1..4]` | `sous-chaînes` | Repérage des 5 catégories de *Signposts* dans un discours | PASS (4/4) | **PARTIEL** (`EX-C16-02`) |
| `an3-c6-e3` | 6 | `n3` | Évaluateur de CV technique : Verbes d'action et mots-clés ATS | `analyse` | `[Cas 1..4]` | `extraction des champs[1]` | Comptage de mots-clés et de verbes forts/faibles (`ATS_AUDIT: ...`) | PASS (4/4) | **PARTIEL** (`EX-C16-03`) |

---
