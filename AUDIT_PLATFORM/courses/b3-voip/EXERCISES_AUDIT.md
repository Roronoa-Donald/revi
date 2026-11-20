# Audit Pédagogique, Exercices, Langage & Sources — `b3-voip` (Téléphonie VoIP B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-voip`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 4: EXERCISES_AUDIT

### Évaluation sur les 12 critères pédagogiques & techniques (`server/exercises/b3-voip/b3-voip.js`)
1. **Alignement avec la leçon** : Bon sur le plan thématique (chaque triplet cible les notions clés du module), mais `vo3-c1-e1` introduit un débit Opus variable simplifié et la syntaxe `int(...)` de Python non abordée en cours.
2. **Progression intra-chapitre (`n1 → n2 → n3`)** : Cohérente en difficulté conceptuelle (Ch.2, Ch.3, Ch.4, Ch.6), mais cassée sur le plan formel en Ch.1 (`n1` en grille `[Cas N]` très stricte suivi de `n2/n3` en `[Question N]` guidé) et Ch.5 (`n1/n2` en `[Question N]` suivis de `n3` en grille `[Cas N]`).
3. **Clarté des consignes** : Correcte dans les 16 `[Question N]` (rappel du cours + consignes de longueur), mais ambiguë sur les unités acceptées et les formulations libres ; `vo3-c1-e1` et `vo3-c5-e3` utilisent des spécifications de script CLI (`Chaque ligne contient...`, `affichez...`).
4. **Format de réponse explicite** : Explicite dans les `[Cas N]` et plutôt guidé dans les `[Question N]`, mais **piégeux** : `vo3-c3-e2` `Example[0]` affiche `"8 000 octets/s"` alors que le test Q4 rejette `"8000 octets/s"` (`expected="8000||8 000||8000 octets"`).
5. **Cohérence Starter / Exemple / Tests** : Dans `vo3-c1-e1` et `vo3-c5-e3`, `Example[0]` utilise un format `stdin`/`expected` multi-lignes brut tandis que le `starter` ne contient que `[Cas 1]` et `[Cas 2]` (la solution officielle inclut `[Exemple]` mais `runner.js` l'ignore sans pénalité : `noEx=2/2 PASS`). Dans les 16 `[Question N]`, `Example[0]` illustre bien le raisonnement sur une autre entreprise.
6. **Faisabilité humaine & robustesse du correcteur (`runner.js`)** : **Problématique** — Nos tests directs via `runner.runTests` démontrent plusieurs **faux négatifs sur des réponses humaines exactes** :
   - `vo3-c1-e1` : `"PAYLOAD:160 B"` (espace avant `B`) ou `"PER_CALL:80kbps"` (sans `.0`) → **`0/2 FAIL`**.
   - `vo3-c1-e3` : `"6800 Hz"` / `"8000 Hz"` (pourtant la question demande *"en Hz"*) → **`0/6 FAIL`** (`hz` absent de `ANALYSE_UNIT_SUFFIX` dans `runner.js:122`). `"125 us"` échoue également (`µs` seul listé).
   - `vo3-c3-e2` Q4 : `"8000 octets/s"` (copié du format de `Example[0]`) → **échoue (`3/5`)**.
   - `vo3-c5-e2` Q1 : `"Expedited Forwarding (EF)"` (formule exacte du `Takeaway`) → **`0/6 FAIL`**.
   - `vo3-c6-e2` Q1–Q3 : `"99€"` sans espace avant `€` → **`0/5 FAIL`**.
7. **Qualité des indices (`hints`)** : Bon étayage en 3 niveaux (`méthode → astuce → quasi-corrigé`) sur les 16 `[Question N]` ; plus sommaire sur `vo3-c1-e1` et `vo3-c5-e3`. **0 tutoiement** vérifié dans les hints.
8. **Qualité des `takeaway`** : Les 16 `[Question N]` ont des corrigés pas-à-pas détaillés avec ligne `Contrôle :` ; en revanche, `vo3-c1-e1` et `vo3-c5-e3` ont des gabarits génériques vides (`"À retenir : <goal>. Repère : Cas d'usage nominal."`).
9. **Exécution technique (`solution` vs `empty starter`)** : **`18/18` solutions passent (`100%`)**, **`0/18` starters passent à vide (`0%`)** (vérifié par exécution réelle sous `runner.js`).
10. **Fuites de tests / solutions côté client** : Aucune fuite (`toClient()` retire `tests` et `solution` et les `expected` d'exemples `analyse`). `ex0EqualsAnyTest = false` partout.
11. **Authenticité métier B3** : Les scénarios télécoms (Alpacom, BioMédia, Vergnet & Associés, UrgenceFuite, Solidia, AssurPharma, Saint-Roch, Delicealim) sont réalistes et pertinents, mais restent cantonnés à la lecture/calcul papier faute de vrai moteur Asterisk/Linux.
12. **Accessibilité / Registre** : Vouvoiement respecté à 100 % dans les énoncés, starters et indices.

### Tableau exhaustif des 18 exercices (`b3-voip`)

| ID | Ch | Titre | Lang. | Format | Clarté | Faisabilité humaine & pièges `runner.js` | Solution PASS / Empty | Verdict |
|---|---|---|---|---|---|---|---|---|
| `vo3-c1-e1` | 1 (`n1`) | Calculateur de Débit Voix & Bande Passante Réseau | `analyse` | `[Cas N]` (2 cas) | Moyenne (syntaxe Python `int(...)` dans brief ; takeaway générique) | **Fragile** : `160 B` ou `80kbps` (sans `.0`) → `0/2 FAIL` | **2/2 PASS** / 0/2 | **À revoir** |
| `vo3-c1-e2` | 1 (`n2`) | Le diagnostic qualité des liaisons ToIP de Norvia Logistique | `analyse` | `[Question N]` (5 Q) | Bonne | **Bonne** (accepte variantes `1\|\|une`, `nantes-lyon...`) | **5/5 PASS** / 0/5 | **Bon** |
| `vo3-c1-e3` | 1 (`n3`) | La numérisation vocale du standard de l'opérateur TéléSud | `analyse` | `[Question N]` (6 Q) | Bonne | **Piégeux** : `"6800 Hz"` → `0/6 FAIL` ; `"125 us"` → FAIL | **6/6 PASS** / 0/6 | **Problématique** |
| `vo3-c2-e1` | 2 (`n1`) | Le premier appel SIP de l'entreprise Alpacom | `analyse` | `[Question N]` (6 Q) | Bonne | **Bonne** (accepte `8\|\|8 secondes\|\|8 s`, `INVITE` insensible casse) | **6/6 PASS** / 0/6 | **Bon** |
| `vo3-c2-e2` | 2 (`n2`) | La négociation SDP de la visioconférence BioMédia | `analyse` | `[Question N]` (6 Q) | Bonne | **Bonne** (variantes `PCMA\|\|g.711 a-law`, `c=\|\|la ligne c=`) | **6/6 PASS** / 0/6 | **Bon** |
| `vo3-c2-e3` | 2 (`n3`) | La capture RTP du webinaire du Cnam Pays de la Loire | `analyse` | `[Question N]` (6 Q) | Bonne | **Correcte** (Q4 accepte `12 octets`, pas `12 o` / `12 B`) | **6/6 PASS** / 0/6 | **Bon** |
| `vo3-c3-e1` | 3 (`n1`) | Les postes du cabinet Vergnet & Associés | `analyse` | `[Question N]` (5 Q) | Bonne | **Bonne** (`host=dynamic\|\|dynamic`, `friend\|\|type=friend`) | **5/5 PASS** / 0/5 | **Bon** |
| `vo3-c3-e2` | 3 (`n2`) | La messagerie vocale du cabinet Vergnet | `analyse` | `[Question N]` (5 Q) | Contradictoire avec Exemple | **Piégeux** : Q4 `"8000 octets/s"` (format d'`Example[0]`) → **FAIL** (`3/5`) | **5/5 PASS** / 0/5 | **Problématique** |
| `vo3-c3-e3` | 3 (`n3`) | Les enregistrements SIP du serveur de Vergnet & Associés | `analyse` | `[Question N]` (6 Q) | Bonne | **Bonne** (`08:50\|\|8:50\|\|08h50`, `200 OK\|\|200`) | **6/6 PASS** / 0/6 | **Bon** |
| `vo3-c4-e1` | 4 (`n1`) | Le menu vocal du standard d'UrgenceFuite | `analyse` | `[Question N]` (5 Q) | Bonne | **Correcte** (Q2/Q5 acceptent 5 formulations courtes ; phrase différente échoue) | **5/5 PASS** / 0/5 | **Bon** |
| `vo3-c4-e2` | 4 (`n2`) | Les masques de numérotation de la mutuelle Solidia | `analyse` | `[Question N]` (6 Q) | Bonne | **Bonne** (`A\|\|la règle A`, Q3 5 variantes) | **6/6 PASS** / 0/6 | **Bon** |
| `vo3-c4-e3` | 4 (`n3`) | La navigation dans le SVI d'AssurPharma | `analyse` | `[Question N]` (6 Q) | Bonne | **Bonne** (Q6 accepte 6 formulations, Q5 `120\|\|120 s`) | **6/6 PASS** / 0/6 | **Bon** |
| `vo3-c5-e1` | 5 (`n1`) | Le dimensionnement du standard de la clinique Saint-Roch | `analyse` | `[Question N]` (5 Q) | Bonne | **Bonne** (`3.0 Erlangs` et `5.2%` passent) | **5/5 PASS** / 0/5 | **Bon** |
| `vo3-c5-e2` | 5 (`n2`) | L'audit QoS du lycée technique Vercors | `analyse` | `[Question N]` (6 Q) | Bonne | **Piégeux** : Q1 `"Expedited Forwarding (EF)"` → **`0/6 FAIL`** | **6/6 PASS** / 0/6 | **Problématique** |
| `vo3-c5-e3` | 5 (`n3`) | Observer les mappages STUN avant les vérifications ICE | `analyse` | `[Cas N]` (2 cas) | Moyenne (rupture format en Ch.5 ; takeaway générique) | **Rigide** (format exact `LOCAL:... \| SUITE:VERIFIER_ICE` ; exercice de pure comparaison visuelle) | **2/2 PASS** / 0/2 | **À revoir** |
| `vo3-c6-e1` | 6 (`n1`) | La file d'attente du support d'Informatique Plus | `analyse` | `[Question N]` (5 Q) | Bonne | **Bonne** (`leastrecent`, `301\|\|SIP/301`, `queues.conf`) | **5/5 PASS** / 0/5 | **Bon** |
| `vo3-c6-e2` | 6 (`n2`) | Le choix du trunk SIP pour le traiteur Delicealim | `analyse` | `[Question N]` (5 Q) | Bonne | **Piégeux** : `"99€"` sans espace → **`0/5 FAIL`** | **5/5 PASS** / 0/5 | **Problématique** |
| `vo3-c6-e3` | 6 (`n3`) | L'attaque brute-force sur l'IPBX de Delicealim | `analyse` | `[Question N]` (6 Q) | Bonne | **Bonne** (`5060\|\|5060/UDP`, `brute-force\|\|force brute`) | **6/6 PASS** / 0/6 | **Bon** |

---
