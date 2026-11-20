# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `epreuves` (Examens & Épreuves B2 2024/2025)
> **Navigation Cours `epreuves`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · **1. Vue d’ensemble** · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## Métriques Vérifiées par Script Indépendant (Ground-Truth Niveau 3)

| Indicateur vérifié sur disque | Valeur mesurée |
|---|---|
| **Identifiant / Dossier** | `epreuves` (Niveau **B2**, type : `special_epreuves`) |
| **Chapitres & Accès** | **8** chapitres (0 gratuit / 0 protégés — badge Ch. 2 : `N/A`) |
| **QCM de chapitre** | **23** questions (annoncé accueil : `non affiché`) — Biais bonne réponse la plus longue : **0/23 (0 % strict)**, **0/23 (0 % ex-æquo inclus)** — Distribution `[A,B,C,D]` : `[0, 0, 0, 0]` |
| **Flashcards** | **0** cartes (annoncé accueil : `non affiché`) |
| **Exercices & Tests** | **0** exercices (Aucun catalogue (`server/exercises/`)) totalisant **0** tests (`[Cas N]` : 0, `[Question N]` : 0, starters passant à vide : 0) |
| **Atelier & Promesses** | Langage atelier : `N/A` · Sélecteur `data-languages="1"` cohérent : **NON (cassé)** · Promesse code sur `analyse` : **NON** · Promesse Python sur non-Python : **NON** · Double échappement `&amp;amp;` dans `index.html` : **0** |

---

## 1. OVERVIEW
- **Identifiant & Niveau** : `epreuves` — *Examens & Épreuves — Session 2024/2025 (Bachelor 2)* (rattaché au portail `b2` dans `server/courses.js`).
- **Architecture du module** :
  - Module spécial hors gabarit `course-kit` (`gen=False`, 0 fichier dans `server/content/`, 0 exercice enregistré dans `server/exercises/`).
  - Composé de 2 fichiers dans `epreuves/` :
    1. `epreuves/index.html` (1 871 lignes, page autonome écrite à la main combinant deux vues : **Vue 1 — Simulateur Interactif** avec 8 onglets matières, 23 questions QCM, 8 éditeurs Monaco `<div class="lab" data-lab>`, un chronomètre de 2h et un relevé de notes récapitulatif ; **Vue 2 — Recueil PDF Original** embarquant le PDF en `<iframe>` avec bouton de téléchargement).
    2. `epreuves/Recueil_Epreuves_2024_2025.pdf` (33 621 octets, 21 pages compilant la transcription propre des sujets d'examen officiels de février 2025 du Collège de Paris Supérieur pour les classes B2 IT A & B).
- **Matières couvertes (8 épreuves de la 1re Session Normale Février 2025)** :
  1. Probabilités (Durée 2h, Coeff 2) — 4 QCM + 1 atelier Python.
  2. Recherche Opérationnelle & Simplexe (Durée 3h, Coeff 3) — 3 QCM + 1 atelier Python.
  3. Réseau Informatique CCNA 2 (Durée 2h, Coeff 2) — 4 QCM + 1 atelier Python.
  4. Administration des Machines Virtuelles (Durée 2h, Coeff 2, M. BOUKLINAM) — 3 QCM + 1 atelier Bash.
  5. Programmation C# & POO (Durée 3h, Coeff 3, Mme AGBEGNAN) — 2 QCM + 1 atelier C#.
  6. Programmation Orientée Objet en PHP (Durée 2h, Coeff 2) — 2 QCM + 1 atelier PHP.
  7. Modélisation UML & Diagrammes de Classes (Durée 2h, Coeff 2) — 2 QCM + 1 atelier Python.
  8. Programmation Orientée Objet et Java (Durée 2h, Coeff 3) — 3 QCM + 1 atelier Java.
- **Verdict global** : **SIMULATEUR D'EXAMEN FACTICE DONT LES 8 ÉDITEURS MONACO CONTIENNENT DÉJÀ 100 % DE LA SOLUTION PRÉ-REMPLIE DANS LE STARTER, DONT LA NOTE DE CODE `+10/20` EST ACCORDÉE EN DUR SANS AUCUNE EXÉCUTION (RENDANT TOUT ÉCHEC `< 10/20` MATHÉMATIQUEMENT IMPOSSIBLE), ET DONT LE PDF OFFICIEL EST COPIÉ DANS `dist/epreuves/` EN CONTRADICTION AVEC `AGENTS.md`**.

---


---

## 7. CONSTATS_PROVISOIRES

| ID | Sévérité | Catégorie | Localisation (`fichier:ligne`) | Description factuelle & Preuve |
|---|---|---|---|---|
| `EX-C12-08` | **CRITIQUE** | Solutions pré-remplies à 100 % dans les starters Monaco | `epreuves/index.html:741-758, 854-879, 998-1021, 1120-1138, 1215-1255, 1326-1364, 1438-1479, 1569-1632` | Les 8 éditeurs Monaco (`data-lab-starter`) contiennent directement le corrigé complet fonctionnel et les assertions finales. L'étudiant n'a aucun code à écrire et aucun test serveur (`data-exercise`) n'existe. |
| `EX-C12-09` | **CRITIQUE** | Note `+10/20` codée en dur rendant l'échec impossible | `epreuves/index.html:1656-1663, 1798-1807` | Le tableau `#releveBody` affiche `"Validé"` en dur dès le chargement pour les 8 épreuves de code, et `renderScores()` calcule `((state.correct / sub.qTotal) * 10 + 10)`. Même avec **0/4 au QCM** et sans exécuter de code, l'étudiant obtient **10/20 et le statut `"Admis"`**. |
| `PED-C12-06` | **HAUTE** | Réponses divulguées dans les libellés QCM & Couverture partielle | `epreuves/index.html:665,683,700,715,916,1399,1415,1512-1544` | Seulement 23 questions QCM au total pour 8 matières (2 à 4 par examen). Les bonnes options incluent la formule justificative entre parenthèses dans le bouton même, et les 3 questions du QCM Java ont toutes leur bonne réponse en position `A`. |
| `SRC-C12-01` | **MOYENNE** | Exposition de `dist/epreuves/Recueil_Epreuves_2024_2025.pdf` vs `AGENTS.md` | `dist/epreuves/Recueil_Epreuves_2024_2025.pdf`, `epreuves/index.html:1683,1688` | Contrairement à `AGENTS.md` qui affirme que `epreuves/` est exclu de `dist/`, le dossier `dist/epreuves/` et le fichier `Recueil_Epreuves_2024_2025.pdf` sont générés dans le build statique. |
| `LANG-C12-03` | **BASSE** | Décalage langage CCNA 2 / UML & Chronomètre unique 2h | `epreuves/index.html:997,1437,1825` | Les épreuves pratiques de Réseaux CCNA 2 et d'UML sont remplacées par des scripts Python pré-remplis, et le chronomètre unique est fixé à 2h alors que les épreuves de RO et C# durent 3h et que la session cumule 18h d'examen. |
