# Audit du cours : b1-cyber — Cybersécurité B1 — protéger, détecter, répondre (B1) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `b1-cyber`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — `Fondements : risque, menaces, vulnérabilités` (`server/content/b1-cyber/chapitres-1-3.js:21-191`)
- **A. Intro (`situation`, L27-41)** : Mise en situation concrète autour de la gestion du risque et de la disponibilité/confidentialité.
- **B. Explication (4 sections, L42-127)** :
  - L42-66 : Distinction cybersécurité / sécurité de l’information claire.
  - L67-87 : Définition de menace, vulnérabilité, risque (`Risque = Menace × Vulnérabilité × Impact`).
  - L88-106 : Triade CIA (Confidentialité, Intégrité, Disponibilité) + coquilles récurrentes `violee` sans accent (L103, 136, 142, 175).
  - L107-127 : Frise historique des incidents (`Ver Morris`, `ILOVEYOU`, `CryptoLocker`, `WannaCry`, `Log4Shell`). **Coquille typographique à L113** : `premier ver Internet,.failles Unix` (virgule suivie d’un point). Note : `Log4Shell` et l’année exacte `2013` pour CryptoLocker sont ajoutés par rapport au support brut.
- **C. Exemples** : Pertinents mais désynchronisés de `cy-c1-e1` (barème additif à 2 facteurs au lieu de multiplicatif à 3).
- **D. Mémorisation (`flashcards`, L180-191)** : 5 cartes. **Défaut grave à L181** : `{ q: "Qu’est-ce que « log d'authentification » ?", a: "log d'authentification : Le SIEM réveille l'équipe à 3 h : 300 échecs de connexion..." }` — la situation d’ouverture du Chapitre 5 (`chapitres-4-6.js:191`) a été collée par erreur comme flashcard du Chapitre 1, avant même toute définition du SIEM ou des logs !
- **E. Vérification / QCM (`questions`, L128-179)** : 8 questions (**5/8 [63 %]** ont la bonne réponse la plus longue). Manque de rigueur orthographique (`violee` à L136, L142, L175).

### Chapitre 2 — `Menaces et attaques : malwares, phishing, réseau` (`server/content/b1-cyber/chapitres-1-3.js:192-362`)
- **A. Intro (`situation`, L197-210)** : Scénario d’alerte réseau et infection virale bien posé.
- **B. Explication (4 sections, L211-300)** : Virus, ver, cheval de Troie, ransomware, spyware ; phishing et leviers d’ingénierie sociale (urgence, autorité) ; attaques actives vs passives ; Rogue AP, Evil Twin, MitM. Clair et progressif.
- **C. Exemples** : Cas d’e-mails frauduleux et d’écoute passive lisibles.
- **D. Mémorisation (`flashcards`, L352-362)** : 4 cartes pertinentes (coquille `votre générique` au lieu de `ton générique` à L355).
- **E. Vérification / QCM (`questions`, L301-351)** : 8 questions (2/8 strictement plus longues, 3/8 ex-æquo — chapitre le mieux équilibré en QCM ; coquille `violee` à L323).

### Chapitre 3 — `Authentification, cryptographie, pare-feu` (`server/content/b1-cyber/chapitres-1-3.js:363-524`)
- **A. Intro (`situation`, L368-381)** : Sécurisation des comptes et flux réseau.
- **B. Explication (4 sections, L382-464)** :
  - L382-407 : Robustesse des mots de passe, 3 facteurs (connaissance, possession, inhérence) et 2FA. **Manque critique** : n’enseigne pas le calcul combinatoire d’espace de clés ($10^4$, $26^3$), pourtant testé dans `cy-c3-e2`.
  - L408-424 : IAM (identité, authentification, autorisation, traçabilité).
  - L425-447 : Cryptographie symétrique, asymétrique et hachage. **Manque critique** : **aucune mention du chiffre de César ni du chiffrement par décalage**, alors que `cy-c3-e1` y est entièrement consacré !
  - L448-464 : Pare-feu, VPN, protocoles sécurisés (`HTTPS/443`, `SSH/22` vs `Telnet/23`). Condense sans lister les types de pare-feux ni les protocoles VPN (`IPSec`, `OpenVPN`, `WireGuard`) du support original.
- **C. Exemples** : Bons sur les facteurs et flux pare-feu, totalement absents pour César et la combinatoire.
- **D. Mémorisation (`flashcards`, L517-524)** : 4 cartes cohérentes sur les notions du chapitre.
- **E. Vérification / QCM (`questions`, L465-516)** : 8 questions (**5/8 [63 %]** strictement plus longues, **6/8 [75 %]** ex-æquo — biais important).

### Chapitre 4 — `Sécurité des systèmes et des applications` (`server/content/b1-cyber/chapitres-4-6.js:20-185`)
- **A. Intro (`situation`, L25-38)** : Administration de droits, retards de correctifs et failles web.
- **B. Explication (4 sections, L39-122)** :
  - L39-77 : Permissions et 5 modèles (DAC, MAC, RBAC, ABAC, ACL) bien différenciés.
  - L78-96 (`La gestion des correctifs`) : Ne donne **que** la mention `> 90 jours critique`, sans poser de seuils intermédiaires (`<=30 conforme`, `31–90 vulnérable`), créant un trou pédagogique exploité par `cy-c4-e1` et contredit par `pages.js:331` (`critique 45 jours, sinon 90`).
  - L97-122 : Injection SQL et XSS bien vulgarisées (`requêtes paramétrées`, échappement, OWASP).
- **C. Exemples** : Tableau/illustration SQLi/XSS clair mais exemple de payload `Robert');--` ajouté sans référence source.
- **D. Mémorisation (`flashcards`, L175-185)** : 4 cartes. Coquille à L148 dans les QCM/explications (`Blind er`).
- **E. Vérification / QCM (`questions`, L123-174)** : 8 questions (4/8 strictement plus longues, 5/8 ex-æquo).

### Chapitre 5 — `Détection et réponse aux incidents` (`server/content/b1-cyber/chapitres-4-6.js:186-350`)
- **A. Intro (`situation`, L191-204)** : Scénario d’alerte SIEM à 3 h du matin (300 échecs de connexion) — par ailleurs dupliqué par erreur dans la flashcard #1 du Ch1 (`chapitres-1-3.js:181`).
- **B. Explication (4 sections, L205-287)** :
  - L205-243 : Rôle de corrélation du SIEM (coquille `corréle` à L211) et analyse de logs / mémoire vive RAM.
  - L244-265 : Les 4 étapes de réponse à incident nommées **ICER** (`Identifier, Contenir, Éradiquer, Rétablir`), alors que le support PDF d’origine emploie *« identification, confinement, éradication, récupération »*.
  - L266-287 : PCA, PRA, RTO, RPO bien articulés.
- **C. Exemples** : Cas de calcul RTO/RPO très clairs pour des B1.
- **D. Mémorisation (`flashcards`, L340-350)** : 4 cartes utiles sur SIEM, ICER, RTO/RPO.
- **E. Vérification / QCM (`questions`, L288-339)** : 8 questions — **pire biais QCM du cours : 6/8 (75 %) strictement la plus longue, 7/8 (87,5 %) ex-æquo** ! Un étudiant peut réussir quasi tout le quiz Ch5 uniquement à la longueur de l’option.

### Chapitre 6 — `Conformité et bonnes pratiques` (`server/content/b1-cyber/chapitres-4-6.js:351-508`)
- **A. Intro (`situation`, L356-369)** : Audit RGPD/NIS2 et sinistre comptable.
- **B. Explication (4 sections, L370-448)** : RGPD (20 M€ ou 4 % du CA mondial, 6 principes, mai 2018), NIS2, PCI-DSS, ISO 27001, HIPAA (coquille `industri` à L395), politique de mots de passe et règle de sauvegarde **3-2-1** / 3-2-1-1-0.
- **C. Exemples** : Cas numériques RGPD et sauvegarde clairs.
- **D. Mémorisation (`flashcards`, L501-508)** : 4 cartes efficaces.
- **E. Vérification / QCM (`questions`, L449-500)** : 8 questions (5/8 [63 %] la plus longue).

### Pages transverses (`server/content/b1-cyber/pages.js:1-607`)
- **`atelier.html` (L185)** : Instruction erronée *« Cinq lignes attendues : déplie « Entrée du programme » et saisis-les avant d’exécuter »* sur un widget `analyse` sans `Entrée du programme`.
- **`formules.html` (L273, L331, L342)** : Coquille grave L273 (`seul l'habillé accède` au lieu de `l'habilité`) ; seuil contradictoire L331 (`correctifs critique 45 jours, sinon 90`) ; instruction Bash hors-sujet L342 (`Compter les échecs par IP sans declare -A : les cumuls s'écrasent`).
- **`simulateur-examen.html` (L374, L410)** : `sol` de L374 parle encore de `(somme maximale des trois termes)` sous une multiplication `3 × 3 × 3 = 27` ; Examen 2 Ex 2 (L410) évoque un `tableau associatif` Bash non enseigné dans le cours.
- **`exercices/exercices.html` (L522, L529)** : Exige de calculer l’entropie d’un mot de passe, d’expliquer le salage (`bcrypt`, `Argon2`) et la **Cyber Kill Chain** — concepts absents des 6 chapitres.

---
