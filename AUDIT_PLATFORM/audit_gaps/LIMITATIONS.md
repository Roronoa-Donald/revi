# Limites Méthodologiques et Contraintes d'Environnement de l'Audit (`audit_gaps/LIMITATIONS.md`)

> [!IMPORTANT]
> **Objectif** : Exposer en toute transparence les contraintes réglementaires, techniques et environnementales dans lesquelles cet audit a été conduit, ainsi que les mesures compensatoires mises en œuvre pour garantir une couverture à 100 % du code, des 71 cours et des 1 268 exercices.

---

## 1. Contraintes Liées à la Règle Absolue de Lecture Seule (Section 2)

Conformément à la règle cardinale de la mission (**« RÈGLE ABSOLUE : NE MODIFIER AUCUN CODE »**) :
1. **Aucune régénération ni compilation corrective n'a été exécutée sur le dépôt** :
   - Les commandes modifiant les fichiers suivis ou générés (`npm run build`, `npm run courses`, `node scripts/generate-code-labs.js` sans `--check`, `node scripts/sync-courses.js` sans `--check`) n'ont volontairement **pas** été exécutées, afin de préserver l'état exact du dépôt et du dossier `dist/` existant (qui constitue lui-même une preuve matérielle de l'absence de 35 cours dans le dernier build — `ARCH-002`).
2. **Aucune installation de paquets ou de compilateurs système supplémentaires** :
   - Aucun paquet `apt` ou `npm` n'a été installé pour ajouter `javac` (JDK), `pwsh` (PowerShell) ou `dotnet`/`mono` (C#). Les 72 exercices correspondants (`rd_java`, `rd_winserver`, `admin-vm`, `csharp`) ont fait l'objet d'une inspection statique intégrale de leur code source, de leurs tests et de leurs solutions (`audit_gaps/MISSING_TESTS.md`).
3. **Aucune écriture en base de données PostgreSQL de production** :
   - Les tests des routes d'authentification, d'administration et de préparation Web ont été exécutés via des doubles de test en mémoire (`Fastify.inject`) et par analyse statique de [server/db.js](file:///home/rd/Desktop/proba/server/db.js), sans altérer aucune base de données externe.

---

## 2. Contraintes Liées aux Quotas LLM et à l'Architecture Multi-Agents en Vagues (Section 3)

1. **Exécution séquencée par vagues de $\le 3$ sous-agents simultanés** :
   - Compte tenu de l'ampleur du dépôt (**71 cours**, **1 268 exercices**, **900+ pages HTML**, **10 487 fichiers d'archives** dans `/home/rd/Desktop/proba_archives_raw/`), l'audit a mobilisé **40 sous-agents réels** répartis en 3 niveaux hiérarchiques strictement indépendants :
     - **Niveau 1 (Executors)** : 18 sous-agents de clusters pédagogiques couvrant les 71 cours + 10 sous-agents d'exécution spécialisés (`exec_A` à `exec_I`, dont `G1` et `G2`) ;
     - **Niveau 2 (Reviewers & Second Reviewers)** : 5 Reviewers de domaine (`T1`, `T2`, `T3`, `P1`, `P2`) + 2 Second Reviewers d'arbitrage contradictoire (`S1` technique, `S2` pédagogique) ;
     - **Niveau 3 (Validators)** : 2 Validators finaux (`V1` technique, `V2` pédagogique).
2. **Détection et correction des biais d'outillage interne de Niveau 1 par les Niveaux 2 et 3** :
   - L'architecture à 3 niveaux a prouvé son efficacité en interceptant et corrigeant **deux artefacts de scripts préparatoires de Niveau 1** et **deux faux positifs de Niveau 2** :
     - Le script initial `scratch/build_briefings.js` de Niveau 1 ne lisait que la clé `c.qcm` (`correct`) et ignorait `c.quiz` (`answer`), produisant un faux score de biais QCM de `0/48` sur 7 cours des Clusters 12 et 14 (`ccna`, `uml`, `uiux`, `b3-etude-quantitative`, `b3-firewall`, `b3-github`, `b3-linux`), et tronquait l'aperçu de `lead` à 120 caractères (ce qui avait induit en erreur 4 fiches B3 sur un prétendu bogue `leadParts`). Le Niveau 2 (`Reviewer P1`, `Reviewer P2`, `Second Reviewer S2`) et le Niveau 3 (`Validator V2`) ont recalculé les métriques exactes sur les fichiers sources et rectifié les 71 fiches de cours dans `/home/rd/Desktop/proba/AUDIT_PLATFORM/courses/`.
     - De même, deux nouveaux constats de Niveau 2 (`REV-P1-06` / `PED-024` sur `b1-python` Ch.1 Q4 et `REV-P2-04` / `PED-025` sur l'échappement `&lt;PID&gt;` dans `course-kit.js`) ont été vérifiés sur pièces par `Second Reviewer S2` et `Validator V2` et classés **`CONTESTÉ` (Faux positifs réfutés)**, garantissant qu'aucune fausse alerte n'est présentée comme un constat validé.

---

## 3. Périmètre d'Inspection Visuelle Navigateur

- Les vérifications visuelles sous **Chromium Headless** (`1440×900` Desktop et `375×812` Mobile) ont été réalisées sur un échantillon représentatif couvrant chacune des **6 familles d'interfaces** de la plateforme (`index.html`, cours générés B1/B2/B3 dont `Cyber securite B2` au CSS cassé, cours B1 manuels `b1-python` et `b1-algo`, cours `analyse` `b1-droit`, simulateur SQL `b1-sql`, `preparation-web`, `epreuves`, `/_auth/activate.html` et `/_auth/admin/login.html`, soit 13 captures archivées dans [evidence/captures/](file:///home/rd/Desktop/proba/AUDIT_PLATFORM/evidence/captures/)).
- L'inspection structurelle du DOM HTML, des feuilles CSS, des liens internes, des formules KaTeX, des QCM, des flashcards et des labs a quant à elle été exécutée de manière **exhaustive à 100 % sur l'ensemble des 900+ fichiers HTML servis** via des analyseurs Node.js déterministes.
