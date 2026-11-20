# Audit du cours : b1-cyber — Cybersécurité B1 — protéger, détecter, répondre (B1) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b1-cyber`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

**Légende des 12 critères** : 1. **Obj.** · 2. **Prép.** · 3. **Cons.** · 4. **Ctx.** · 5. **Entr.** · 6. **Sortie** · 7. **Contr.** · 8. **Ex.** · 9. **Format** (`analyse` vs Bash/Python) · 10. **Corr.** · 11. **Fdbk** (tous `⚠` en `analyse` car `expected` est masqué et le message d’erreur générique) · 12. **Diff.**

| ID | Titre (Ch / Niv) | Obj. | Prép. | Cons. | Ctx. | Entr. | Sortie | Contr. | Ex. | Format | Corr. | Fdbk | Diff. | Verdict synthétique |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `cy-c1-e1` | Calculateur de risque (C1/n1) | OK | KO | KO | ⚠ | KO | KO | KO | KO | ⚠ | KO | ⚠ | OK | **Critique** : barème additif inventé contredisant Ch1 ; format `[Cas]` hérité opaque. |
| `cy-c1-e2` | Police de la triade CIA (C1/n1) | OK | OK | KO | ⚠ | KO | KO | KO | KO | ⚠ | KO | ⚠ | OK | **Critique** : format `[Cas]` hérité ; `"vol"` forcé `C` seul ; sortie non montrée. |
| `cy-c1-e3` | Le quiz « L'histoire apprend » de la ville de Saint-Amont (C1/n2) | OK | OK | OK | OK | OK | ⚠ | OK | OK | OK | KO | ⚠ | OK | `Q3` rejette `"ver-ransomware"` (tiret) ; `Log4Shell` absent du PDF. |
| `cy-c2-e1` | Trois tickets pour un lundi matin chez Mediafiche (C2/n1) | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | Bon exercice d’analyse contextuelle adapté à `analyse`. |
| `cy-c2-e2` | Le courriel de la banque qui n'en était pas une (C2/n2) | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | Étude de cas phishing réaliste et bien balisée. |
| `cy-c2-e3` | La nuit noire de Kabiloo, marchand en ligne (C2/n3) | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | Cas d’attaques réseau pertinent et progressif. |
| `cy-c3-e1` | Les codes promo chiffrés à la César de la librairie Page 17 (C3/n1) | OK | **KO** | OK | ⚠ | OK | OK | OK | ⚠ | ⚠ | OK | ⚠ | OK | **Critique** : chiffre de César jamais enseigné en Ch3 ni présent dans le PDF ! |
| `cy-c3-e2` | L'entropie des mots de passe du service comptable de Bâtiplus (C3/n2) | OK | **KO** | OK | OK | OK | OK | OK | OK | ⚠ | OK | ⚠ | ⚠ | **Élevée** : combinatoire ($10^4$, $26^3$) absente de la leçon Ch3. |
| `cy-c3-e3` | Les règles du pare-feu du lycée des Fontaines (C3/n3) | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | Bon exercice de lecture de table pare-feu et ports 443/23/22. |
| `cy-c4-e1` | Les correctifs en retard au garage Relais 7 (C4/n1) | OK | **KO** | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | **Élevée** : grille `<=30 / 31–90 / >90` absente de Ch4 et contredite par `formules.html`. |
| `cy-c4-e2` | Le formulaire piégé du site de l'école de musique (C4/n2) | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | Cas SQLi/XSS clair (bien que `Robert');--` soit hors PDF). |
| `cy-c4-e3` | L'inventaire des accès de la mairie de Villefroid (C4/n3) | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | Pertinent sur les 5 modèles DAC/MAC/RBAC/ABAC/ACL. |
| `cy-c5-e1` | Le journal de la nuit chez Transport Lemoine (C5/n1) | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | ⚠ | OK | Pertinent en `analyse`, mais la page d’accueil promettait du Bash. |
| `cy-c5-e2` | Le SIEM sonne à trois heures du matin (C5/n2) | OK | OK | OK | OK | OK | ⚠ | OK | OK | OK | **KO** | ⚠ | OK | **Élevée** : `Q4` rejette `"récupération"` (terme exact du PDF source). |
| `cy-c5-e3` | Le plan de reprise de la chocolaterie Aubry (C5/n3) | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | Bon cas chiffré sur PCA/PRA/RTO/RPO. |
| `cy-c6-e1` | Le plafond d'amende RGPD de la marketplace Artizan (C6/n1) | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | Application claire du plafond 20 M€ / 4 % CA. |
| `cy-c6-e2` | L'audit de conformité de la mairie de Beauvoir-sur-Marne (C6/n2) | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | Cohérent sur RGPD, NIS2, PCI-DSS, ISO 27001, HIPAA. |
| `cy-c6-e3` | La sauvegarde 3-2-1 de l'étude notariale Maret et Filles (C6/n3) | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | ⚠ | OK | Bon audit de sauvegarde 3-2-1-1-0. |

### Analyses détaillées des exercices problématiques

1. **`cy-c3-e1` — Les codes promo chiffrés à la César de la librairie Page 17 (`server/exercises/b1-cyber.js:311-367`) — CRITIQUE**
   - **Citations exactes** :
     - `brief` : *« Le stagiaire les « protège » avec un **chiffrement de César**... »*
     - `tests` : `q:1 => E` (`B+3`), `q:2 => B` (`Y+3`), `q:3 => P`, `q:4 => K` (`NDG` déchiffré), `q:5 => 25||vingt-cinq`, `q:6 => symetrique||chiffrement symetrique`.
   - **Problème** : Rupture totale cours ↔ exercice : le Chapitre 3 de `b1-cyber` (`chapitres-1-3.js:425-447`) explique uniquement la distinction symétrique / asymétrique / hachage sans **jamais** présenter le chiffre de César ni la règle de décalage circulaire de 26 lettres. L’exercice est un transfuge manifeste de `b1-robotique` (`rb-c5-e3`).

2. **`cy-c1-e1` — Calculateur de risque (`server/exercises/b1-cyber.js:8-47`) — CRITIQUE**
   - **Citations exactes** :
     - `goal` : *« Appliquer à des actifs un barème fictif fondé sur la somme de deux indices. »*
     - `brief` : *« La première donnée donne le nombre d’actifs. Pour chacun, deux entiers de 1 à 3 représentent des indices de menace et de vulnérabilité... »*
     - `starter` : `# Grille d'analyse (cy-c1-e1)` avec `# Données :` (`[Cas 1 — Série A]`, `[Cas 2 — Quatre actifs mixtes]`, `[Cas 3 — Cinq actifs]`).
     - `tests` : `cas:1 => "actif 1 : Faible\nactif 2 : Moyenne"` (somme `<=3 Faible`, `<=5 Moyenne`, `6 Critique`).
   - **Problèmes** :
     - Contredit frontalement le Chapitre 1 (`chapitres-1-3.js:67-87`) et `simulateur-examen.html` (`pages.js:374`) qui enseignent la formule multiplicative à 3 facteurs `Risque = Menace × Vulnérabilité × Impact` ; `hints[2]` désigne même ces entiers comme `gravité et probabilité`.
     - Format `[Cas N]` hérité avec `# Données :` (ligne 1 = nombre d’actifs issu de l’ancien `stdin` Bash), dont l’exemple de sortie (`actif 1 : ...`) est masqué côté client en mode `analyse`.

3. **`cy-c1-e2` — Police de la triade CIA (`server/exercises/b1-cyber.js:48-87`) — CRITIQUE**
   - **Citations exactes** :
     - `brief` : *« La première ligne indique le nombre d’incidents... format `bilan : composantes=<nombre...> incidents=<nombre...>` »*.
     - `starter` : `# Données :` (`[Cas 1 — Une seule menace]`, `[Cas 2 — Série B]`).
     - `tests` : `cas:1 => "C : ecoute\nbilan : composantes=1 incidents=1"` ; `cas:2 => "C : vol\nC : vol\nI : altération\nbilan : composantes=2 incidents=3"`.
   - **Problèmes** :
     - Format `[Cas N]` avec compteur de lignes `# Données : 3` résiduel et `examples[0].expected` masqué côté client.
     - Ambiguïté conceptuelle : dans `cas:2`, `"vol"` est imposé uniquement en `C` (Confidentialité), alors que le vol d’un équipement ou de disques affecte également la Disponibilité (`D`).

4. **`cy-c4-e1` — Les correctifs en retard au garage Relais 7 (`server/exercises/b1-cyber.js:482-538`) — ÉLEVÉE**
   - **Citations exactes** :
     - `goal` : *« Statuer sur le retard de correctifs avec la grille du cours... »*
     - `tests` : `q:1 => critique` (>90 j), `q:2 => vulnerable` (31–90 j), `q:3 => conforme` (<=30 j), `q:4 => 60||60 jours`.
   - **Problème** : La « grille du cours » (`<=30 conforme ; 31 à 90 vulnérable ; >90 critique`) est **absente du Chapitre 4** (`chapitres-4-6.js:78-96`, qui ne mentionne que `>90 jours critique`) et **contredite par `pages.js:331`** (`formules.html` : `correctifs critique 45 jours, sinon 90`).

5. **`cy-c5-e2` (`L705-761`) & `cy-c1-e3` (`L88-144`) & `cy-c3-e2` (`L368-424`) — ÉLEVÉE**
   - **`cy-c5-e2 Q4`** : `tests[3]` attend exclusivement `expected: "retablir"`. Vérification `runner.js` : saisir `"récupération"` (terme exact de la diapositive 169 du PDF source) retourne `passed: 0`.
   - **`cy-c1-e3 Q3`** : `tests[2]` attend `"ver ransomware||un ver ransomware||ransomware"`. Vérification `runner.js` : saisir `"ver-ransomware"` (avec trait d’union) retourne `passed: 0`.
   - **`cy-c3-e2`** : Evalue le calcul combinatoire ($10^4 = 10\,000$, $26^3 = 17\,576$) qui n’est expliqué nulle part dans le Chapitre 3 (uniquement montré dans l’exemple résolu de l’exercice).

---
