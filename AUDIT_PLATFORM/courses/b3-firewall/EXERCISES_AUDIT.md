# Audit du cours : `b3-firewall` — Firewall & Sécurité Réseau B3 (B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-firewall`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/b3-firewall.js`)

| ID | Ch. | Niv. | Langage | Titre | Format | Tests | Exécution Solution | Starter vide | Anomalies détectées |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| `fw3-c1-e1` | 1 | `n1` | `analyse` | Classificateur de génération et d’architecture de pare-feu | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | Hint 2 vestige code : *« Extraire les arguments par découpage ou regex »* |
| `fw3-c1-e2` | 1 | `n2` | `analyse` | Auditeur de séparation des zones de confiance réseau | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | RAS |
| `fw3-c1-e3` | 1 | `n3` | `analyse` | Moteur de filtrage de paquets sans état (Stateless Packet Filter) | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | RAS |
| `fw3-c2-e1` | 2 | `n1` | `analyse` | Machine à états TCP conntrack (NEW, ESTABLISHED, INVALID) | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | Cas 3 exige 6 lignes `CONNTRACK id=... state=...` sur sessions entrelacées |
| `fw3-c2-e2` | 2 | `n2` | `analyse` | Purge et gestion des délais d’expiration (Timeouts) conntrack | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | RAS |
| `fw3-c2-e3` | 2 | `n3` | `analyse` | Détecteur de balayages furtifs (Scans Xmas, Null, FIN & Syn-Fin) | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | Hint 1 vestige Python : *« Découper la chaîne flags par virgule et manipuler un set de flags »* |
| `fw3-c3-e1` | 3 | `n1` | `analyse` | Moteur d’évaluation d’ACL First-Match-Wins avec Default DROP | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | Hint 1 vestige code : *« Stocker les règles dans une liste ordonnée »* |
| `fw3-c3-e2` | 3 | `n2` | `analyse` | Détecteur d’anomalies et masquage de règles (Rule Shadowing) | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | Hint 1 vestige boucle : *« Parcourir chaque règle i et vérifier si une règle j antérieure (j < i)... »* |
| `fw3-c3-e3` | 3 | `n3` | `analyse` | Simulateur de translation d’adresses NAT (SNAT Masquerade & DNAT) | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | Hint 1 vestige code : *« Gérer un compteur incrémental pour les ports SNAT dynamiques »* |
| `fw3-c4-e1` | 4 | `n1` | `analyse` | Contrôleur de conformité des flux de sécurité DMZ | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | RAS |
| `fw3-c4-e2` | 4 | `n2` | `analyse` | Évaluateur d’architectures et topologies pare-feu | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | RAS |
| `fw3-c4-e3` | 4 | `n3` | `analyse` | Passerelle d’administration sécurisée et Bastion SSH / Jump Host | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | RAS |
| `fw3-c5-e1` | 5 | `n1` | `analyse` | Filtrage de domaines DNS & inspection du Server Name Indication (SNI TLS) | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | Hint 1 vestige code : *« Convertir l’hôte en minuscules avant l’analyse »* |
| `fw3-c5-e2` | 5 | `n2` | `analyse` | Limiteur de débit et protection anti-DoS par fenêtre glissante | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | Trace manuelle de 4 à 5 lignes horodatées par cas |
| `fw3-c5-e3` | 5 | `n3` | `analyse` | Moteur Deep Packet Inspection (DPI) et détection de signatures L7 | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | Hint 1 vestige code : *« Normaliser la charge utile en minuscules »* |
| `fw3-c6-e1` | 6 | `n1` | `analyse` | Compilateur de règles vers les syntaxes iptables et nftables | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | **Hint 3 vestige Python explicite** : *« Convertir en minuscules pour nftables (ex: chain.lower(), target.lower()) »* |
| `fw3-c6-e2` | 6 | `n2` | `analyse` | Parseur et agrégateur statistique de journaux de pare-feu (Logs) | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | **Hint 1 vestige Python** : *« Utiliser des dictionnaires pour compter les occurrences de SRC et DPT »* |
| `fw3-c6-e3` | 6 | `n3` | `analyse` | Détecteur de force brute et bannissement dynamique (Fail2ban SIEM) | `[Cas N]` | 3 | PASS (3/3) | Rejeté (0/3) | **Hint 1 vestige Python** : *« Garder la trace des IPs déjà bannies dans un ensemble (set) »* |

### Analyse de la conversion Python → `analyse` (`[Cas N]`)
- Contrairement à `Cyber securite B2` (où deux exercices demandaient de calculer des hash SHA-256 impossibles à la main), les 18 exercices de `b3-firewall` **restent tous résolubles à la main** par un étudiant attentif car les calculs portent sur des listes de 2 à 6 paquets/règles.
- Toutefois, la conversion mécanique de ces 18 exercices depuis Python vers `language: "analyse"` a laissé :
  1. **Des indices (`hints`) qui parlent encore d'écrire un script Python** (`chain.lower()`, `target.lower()` dans `fw3-c6-e1` L655, `dictionnaires` dans `fw3-c6-e2` L695, `ensemble (set)` dans `fw3-c2-e3` L238 et `fw3-c6-e3` L736, `regex` dans `fw3-c1-e1` L34).
  2. **Une lourdeur de saisie syntaxique** dans les grilles `[Cas N]` où la moindre erreur d'espacement ou de casse sur des chaînes comme `NAT dir=OUTBOUND in=192.168.1.10:4500->8.8.8.8:53 out=198.51.100.1:50000->8.8.8.8:53` (`fw3-c3-e3`) invalide le cas.

---
