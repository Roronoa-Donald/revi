# Audit du cours : `Cyber securite B2` — Cybersécurité B2 (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `Cyber securite B2`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/cyber-securite-b2/chapitre1.js` à `chapitre6.js`)

| ID | Ch. | Niv. | Langage | Titre | Format | Tests | Exécution Solution | Starter vide | Anomalies détectées |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| `cs2-c1-e1` | 1 | `n1` | `analyse` | Évaluation quantitative du niveau de risque informatique | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Labels génériques `Test de validation 1..4` |
| `cs2-c1-e2` | 1 | `n2` | `analyse` | Classification d'incidents selon la triade CIA | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Labels génériques `Test de validation 1..4` |
| `cs2-c1-e3` | 1 | `n3` | `analyse` | Contrôles ciblés des mots de passe selon le NIST | `[Cas N]` | 7 | PASS (7/7) | Rejeté (0/7) | RAS (très bon alignement NIST SP 800-63B-4) |
| `cs2-c2-e1` | 2 | `n1` | `analyse` | Chiffrement symétrique par masque jetable XOR (Vernam) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Calcul manuel fastidieux de XOR octet par octet en ASCII/Hex |
| `cs2-c2-e2` | 2 | `n2` | `analyse` | Comparaison SHA-256 et fiabilité de la référence | `[Cas N]` | 6 | PASS (6/6) | Rejeté (0/6) | **IMPOSSIBLE SANS OUTIL** : exige de calculer le SHA-256 de 6 textes |
| `cs2-c2-e3` | 2 | `n3` | `analyse` | Vérification de signature numérique asymétrique RSA | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Exige de calculer $2746^{17} \pmod{3233}$ à la main en mode `analyse` ! |
| `cs2-c3-e1` | 3 | `n1` | `analyse` | Moteur de filtrage de paquets de pare-feu stateless | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS (analyse First-Match très pertinente) |
| `cs2-c3-e2` | 3 | `n2` | `analyse` | Audit de rapport de scan Nmap et détection de services en clair | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Mentionne encore *« Votre programme analyse... »* dans le brief |
| `cs2-c3-e3` | 3 | `n3` | `analyse` | Détecteur d'attaque par empoisonnement de table ARP | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS (comparaison table ARP / paquet `is-at`) |
| `cs2-c4-e1` | 4 | `n1` | `analyse` | Détecteur de motifs d'injection SQL (SQLi) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Mentionne *« Votre programme analyse... »* + espace obligatoire `' or ` |
| `cs2-c4-e2` | 4 | `n2` | `analyse` | Encodage pédagogique de texte HTML | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `cs2-c4-e3` | 4 | `n3` | `analyse` | Contrôleur d'accès contre les failles IDOR | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `cs2-c5-e1` | 5 | `n1` | `analyse` | Dérivation itérative de mot de passe avec sel (Key Stretching) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | **IMPOSSIBLE HUMAINEMENT** : calculer 5 SHA-256 itératifs de tête ! |
| `cs2-c5-e2` | 5 | `n2` | `analyse` | Validateur de jeton JWT et détection de faille alg=none | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Exige de décoder du Base64URL à la main dans une grille texte |
| `cs2-c5-e3` | 5 | `n3` | `analyse` | Moteur de contrôle d'accès basé sur les rôles (RBAC) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `cs2-c6-e1` | 6 | `n1` | `analyse` | Moteur de détection de signature NIDS (Format Snort) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS (corrélation règle Snort / paquet capturé) |
| `cs2-c6-e2` | 6 | `n2` | `analyse` | Détection d'attaque par force brute dans les journaux | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `cs2-c6-e3` | 6 | `n3` | `analyse` | Analyseur de compromission et corrélation d'IoC | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS |

### Zoom sur les exercices humainement insolubles en mode `analyse` (`cs2-c5-e1`, `cs2-c2-e2`, `cs2-c2-e3`)
1. **`cs2-c5-e1` (`server/exercises/cyber-securite-b2/chapitre5.js:5-49`)** :
   - Cet exercice a été conçu initialement pour être résolu en Python avec `hashlib.sha256`. Converti mécaniquement en grille de texte `language: "analyse"`, il demande à l'étudiant de remplir sous `[Cas 2 — Test de validation 2]` (`# Données : SuperSecret2026;salt99;5`) la ligne :
     `Cle: dc26d5c32ca6d0b33b2bd8b1e17136cd7acc6d5b454432b97d21c3e0cd8d2614 | Sel: salt99 | Iterations: 5`.
   - Aucun être humain ne peut calculer 5 tours de SHA-256 à la main dans une zone de texte statique !
2. **`cs2-c2-e2` (`server/exercises/cyber-securite-b2/chapitre2.js:51-105`)** :
   - Demande à l'étudiant d'écrire `SHA256=6b120e5d190c04b00f51804bdd3daa3cfe22d81210f31321f69794f879c513bf | COMPARAISON=DIFFERENTE | CONCLUSION=DIFFERENCE_DETECTEE` à partir de `# Données : fiable;Transfert de 500 EUR;0000...`, sans fournir l'empreinte SHA-256 calculée du message dans les données du cas !
3. **`cs2-c2-e3` (`server/exercises/cyber-securite-b2/chapitre2.js:107-152`)** :
   - Demande de calculer en grille texte $2746^{17} \pmod{3233}$ (Cas 2) et $2745^{17} \pmod{3233} = 2464$ (Cas 3) sans interpréteur Python.

---
